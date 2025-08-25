package content

import (
	"context"
	"crypto/rsa"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"log/slog"
	"mime/multipart"
	"net/http"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/golang-jwt/jwt/v4"
	"github.com/lestrrat-go/jwx/jwk"
)

type Content struct {
	db                     DB
	r2client               *R2Client
	sendgrid               *mailer.Sendgrid
	orderTemplateID        string
	creatorOrderTemplateID string
	logger                 *slog.Logger
	jwkCache               *JWKCache
	JWTIssuer              string
}

type DB interface {
	db.TxCreator[DB]

	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
	GetPayPerViewContentByProductID(ctx context.Context, productID dbtype.UUID) (db.ContentPayPerViewContent, error)
	CreatePayPerViewContent(ctx context.Context, content db.CreatePayPerViewContentParams) error
	UpdatePayPerViewContent(ctx context.Context, content db.UpdatePayPerViewContentParams) error
	UpdateProduct(ctx context.Context, product db.UpdateProductParams) (db.StoreProduct, error)

	UpdateProductImageURLs(ctx context.Context, params db.UpdateProductImageURLsParams) error

	UpdateUserAvatar(ctx context.Context, params db.UpdateUserAvatarParams) error
}

func (c *Content) GetPayPerViewContent(ctx context.Context, productID string) (db.ContentPayPerViewContent, error) {
	return c.db.GetPayPerViewContentByProductID(ctx, dbtype.New(productID).UUID())
}

func (c *Content) BuyProduct(ctx context.Context, userEmail string, productID string) error {
	logger := c.logger.With("userEmail", userEmail, "productID", productID)

	defer logger.Info("buy pay-per-view content")

	// get creator ID from product ID
	product, err := c.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// get store
	store, err := c.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	creatorID := store.CreatorID

	// get creator email
	creator, err := c.db.GetOAuthUser(ctx, creatorID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// get content.pay_per_view_content
	cn, err := c.db.GetPayPerViewContentByProductID(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// send email to creator
	price, err := product.Price.Int64Value()
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	creatorTemplateData := mailer.TemplateData{
		"orderID":     fmt.Sprintf("%d", cn.Index),
		"productName": product.Name,
		"userEmail":   userEmail,
		"price":       formatIDR((int(price.Int64))),
	}
	err = c.sendgrid.Send(ctx, creator.Email, c.creatorOrderTemplateID, creatorTemplateData)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// send order confirmation email to user
	downloadURL := strings.Replace(cn.FileURL, " ", "%20", -1)
	templateData := mailer.TemplateData{
		"orderID":         fmt.Sprintf("%d", cn.Index),
		"productName":     product.Name,
		"price":           formatIDR((int(price.Int64))),
		"creatorName":     creator.FullName,
		"downloadURL":     downloadURL,
		"thankyouMessage": store.ThankyouMessage.String,
	}
	err = c.sendgrid.Send(ctx, userEmail, c.orderTemplateID, templateData)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

func formatIDR(price int) string {
	priceStr := strconv.Itoa(price)
	var result string
	for i := len(priceStr) - 1; i >= 0; i-- {
		if (len(priceStr)-i-1)%3 == 0 && i != len(priceStr)-1 {
			result = "." + result
		}
		result = string(priceStr[i]) + result
	}
	return fmt.Sprintf("Rp %s", result)
}

// =========================
// Upload API payload/response
// =========================

type MultiUploadResponse struct {
	FileURLs []string `json:"fileUrls"`
}

type SingleUploadResponse struct {
	FileURL string `json:"fileUrl"`
}

var (
	maxPerFileBytes int64 = 5 << 20 // 5 MB each
	allowedExt            = map[string]bool{".jpg": true, ".jpeg": true, ".png": true}
)

type ErrorResponse struct {
	Error string `json:"error"`
}

// =========================
// Single-file (PPV content) upload (kept as-is)
// =========================

func (c *Content) HandleUpload(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header

	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	productID := r.FormValue("productID")
	log.Println("productID", productID)
	if productID == "" {
		writeJSONError(w, "Product ID is required", http.StatusBadRequest)
		return
	}

	userID := r.FormValue("userID")
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	// 10 MB limit
	r.Body = http.MaxBytesReader(w, r.Body, 10<<20)

	if err := r.ParseMultipartForm(10 << 20); err != nil {
		if errors.Is(err, http.ErrMissingFile) {
			writeJSONError(w, "No file uploaded", http.StatusBadRequest)
			return
		}
		writeJSONError(w, "File too large. Maximum size is 10MB", http.StatusRequestEntityTooLarge)
		return
	}

	file, fileHeader, err := r.FormFile("file")
	if err != nil {
		writeJSONError(w, "Error retrieving file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	originalFileName := strings.Replace(fileHeader.Filename, " ", "%20", -1)

	fileURL, err := c.Upload(r.Context(), userID, productID, file, originalFileName)
	if err != nil {
		c.logger.Error("failed to upload file", "error", err)
		writeJSONError(w, "Failed to upload file", http.StatusInternalServerError)
		return
	}
	log.Println("fileURL", fileURL)

	writeJSON(w, SingleUploadResponse{FileURL: fileURL}, http.StatusOK)
}

// =========================
// Clerk JWK cache (unchanged)
// =========================

type JWKCache struct {
	keySet   jwk.Set
	expiry   time.Time
	jwksURL  string
	duration time.Duration
}

type ClerkClaims struct {
	jwt.RegisteredClaims
	Azp           string   `json:"azp,omitempty"`
	Email         string   `json:"email,omitempty"`
	EmailVerified bool     `json:"email_verified,omitempty"`
	FirstName     string   `json:"given_name,omitempty"`
	LastName      string   `json:"family_name,omitempty"`
	Username      string   `json:"username,omitempty"`
	AuthTime      int64    `json:"auth_time,omitempty"`
	SessionID     string   `json:"sid,omitempty"`
	Permissions   []string `json:"permissions,omitempty"`
	UserID        string   `json:"sub,omitempty"`
}

func (c *JWKCache) GetKey(kid string) (*rsa.PublicKey, error) {
	log.Println("GetKey", kid)
	log.Println("c.keyset", c.keySet)
	log.Println("c.expiry", c.expiry)

	if c.keySet == nil || time.Now().After(c.expiry) {
		keySet, err := jwk.Fetch(context.Background(), c.jwksURL)
		if err != nil {
			log.Println("err", err)
			return nil, err
		}
		log.Println("keySet", keySet)
		c.keySet = keySet
		c.expiry = time.Now().Add(c.duration)
	}
	log.Println("c.keySet", c.keySet)

	key, found := c.keySet.LookupKeyID(kid)
	if !found {
		return nil, fmt.Errorf("key with ID %q not found", kid)
	}
	log.Println("key", key)

	var rawKey interface{}
	if err := key.Raw(&rawKey); err != nil {
		return nil, err
	}
	log.Println("rawKey", rawKey)

	rsaKey, ok := rawKey.(*rsa.PublicKey)
	if !ok {
		return nil, fmt.Errorf("key is not an RSA public key")
	}
	log.Println("rsaKey", rsaKey)

	return rsaKey, nil
}

// =========================
// Multi-image upload (Option B manifest)
// Replaces the previous single-image product endpoint
// FE: POST /api/images/upload with: productID, userID, manifest JSON, and file parts keyed by manifest
// =========================

type manifestItem struct {
	Kind  string `json:"kind"`            // "file" | "url"
	Key   string `json:"key,omitempty"`   // when kind === "file"
	Value string `json:"value,omitempty"` // when kind === "url"
}
type manifestPayload struct {
	Items []manifestItem `json:"items"`
}

func (c *Content) HandleUploadImage(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header (derive userID from JWT instead of form when ready)

	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	productID := strings.TrimSpace(r.FormValue("productID"))
	if productID == "" {
		writeJSONError(w, "Product ID is required", http.StatusBadRequest)
		return
	}

	userID := strings.TrimSpace(r.FormValue("userID"))
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	// Larger cap for multiple images (e.g., 20MB total)
	const maxBytes = 20 << 20
	r.Body = http.MaxBytesReader(w, r.Body, maxBytes)

	if err := r.ParseMultipartForm(maxBytes); err != nil {
		if errors.Is(err, http.ErrMissingFile) {
			// It's fine to have no files if the manifest is empty,
			// so don't fail here solely for missing files.
			// We'll continue and let the manifest logic handle it.
		} else {
			writeJSONError(w, "Payload too large (max 20MB)", http.StatusRequestEntityTooLarge)
			return
		}
	}

	manifestStr := r.FormValue("manifest")
	if strings.TrimSpace(manifestStr) == "" {
		writeJSONError(w, "manifest is required", http.StatusBadRequest)
		return
	}

	var mf manifestPayload
	if err := json.Unmarshal([]byte(manifestStr), &mf); err != nil {
		writeJSONError(w, "invalid manifest JSON", http.StatusBadRequest)
		return
	}

	ctx := r.Context()

	// Authorization: ensure user owns the product
	product, err := c.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		c.logger.Error("failed to get product", "error", err)
		writeJSONError(w, "failed to load product", http.StatusNotFound)
		return
	}
	store, err := c.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		c.logger.Error("failed to get store", "error", err)
		writeJSONError(w, "failed to load store", http.StatusInternalServerError)
		return
	}
	if store.CreatorID != userID {
		writeJSONError(w, "unauthorized", http.StatusForbidden)
		return
	}

	// If manifest is intentionally empty, clear all product images
	if len(mf.Items) == 0 {
		if err := c.db.UpdateProductImageURLs(ctx, db.UpdateProductImageURLsParams{
			ID:        dbtype.New(productID).UUID(),
			ImageURLs: []string{},
		}); err != nil {
			c.logger.Error("failed to clear image urls", "error", err)
			writeJSONError(w, "failed to update product images", http.StatusInternalServerError)
			return
		}
		writeJSON(w, MultiUploadResponse{FileURLs: []string{}}, http.StatusOK)
		return
	}

	// Collect file parts into a map for quick lookup
	filePartMap := map[string]*multipart.FileHeader{}
	if r.MultipartForm != nil {
		for key, headers := range r.MultipartForm.File {
			if len(headers) > 0 {
				filePartMap[key] = headers[0]
			}
		}
	}

	finalURLs := make([]string, 0, len(mf.Items))

	// Process items in the exact order of the manifest
	for i, it := range mf.Items {
		switch it.Kind {
		case "url":
			val := strings.TrimSpace(it.Value)
			if val == "" {
				writeJSONError(w, fmt.Sprintf("manifest: empty url at index %d", i), http.StatusBadRequest)
				return
			}
			finalURLs = append(finalURLs, val)

		case "file":
			if it.Key == "" {
				writeJSONError(w, fmt.Sprintf("manifest: missing file key at index %d", i), http.StatusBadRequest)
				return
			}
			fh, ok := filePartMap[it.Key]
			if !ok {
				writeJSONError(w, fmt.Sprintf("manifest: no file part for key %q", it.Key), http.StatusBadRequest)
				return
			}
			if fh.Size > maxPerFileBytes {
				writeJSONError(w, fmt.Sprintf("file %q too large (max %d bytes)", fh.Filename, maxPerFileBytes), http.StatusRequestEntityTooLarge)
				return
			}

			ext := strings.ToLower(filepath.Ext(fh.Filename))
			if ext == "" {
				ext = ".jpg"
			}
			if !allowedExt[ext] {
				writeJSONError(w, fmt.Sprintf("file %q has unsupported extension %q", fh.Filename, ext), http.StatusBadRequest)
				return
			}

			file, err := fh.Open()
			if err != nil {
				writeJSONError(w, "failed to open uploaded file", http.StatusBadRequest)
				return
			}
			defer file.Close()

			// Index is 1-based for the deterministic key (/1, /2, /3, ...)
			url, err := c.uploadAtIndex(ctx, userID, productID, i+1, ext, file)
			if err != nil {
				c.logger.Error("failed to upload image", "index", i+1, "error", err)
				writeJSONError(w, "failed to upload image", http.StatusInternalServerError)
				return
			}
			finalURLs = append(finalURLs, url)

		default:
			writeJSONError(w, fmt.Sprintf("manifest: invalid kind %q at index %d", it.Kind, i), http.StatusBadRequest)
			return
		}
	}

	// Persist final ordered URLs in one statement
	if err := c.db.UpdateProductImageURLs(ctx, db.UpdateProductImageURLsParams{
		ID:        dbtype.New(productID).UUID(),
		ImageURLs: finalURLs,
	}); err != nil {
		c.logger.Error("failed to update image urls", "error", err)
		writeJSONError(w, "failed to update product images", http.StatusInternalServerError)
		return
	}

	// Success response
	writeJSON(w, MultiUploadResponse{FileURLs: finalURLs}, http.StatusOK)
}

// uploadAtIndex writes the blob to a deterministic key:
//
//	images/<creatorID>/<productID>/<index><ext>
//
// Passing an io.Reader keeps R2 memory usage low.
func (c *Content) uploadAtIndex(
	ctx context.Context,
	creatorID, productID string,
	index int,
	ext string,
	r io.Reader,
) (string, error) {
	logger := c.logger.With(
		"creatorID", creatorID,
		"productID", productID,
		"index", index,
	)

	defer logger.Info("upload image at index")

	key := fmt.Sprintf("images/%s/%s/%d%s", creatorID, productID, index, ext)

	url, err := c.r2client.Upload(ctx, key, r)
	if err != nil {
		logger.Error("failed to upload to R2", "error", err)
		return "", err
	}
	return url, nil
}

// =========================
// Avatar & PPV upload helpers (unchanged logic)
// =========================

func (c *Content) HandleUploadAvatar(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header

	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.FormValue("userID")
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 5<<20)

	if err := r.ParseMultipartForm(5 << 20); err != nil {
		if errors.Is(err, http.ErrMissingFile) {
			writeJSONError(w, "No file uploaded", http.StatusBadRequest)
			return
		}
		writeJSONError(w, "File too large. Maximum size is 10MB", http.StatusRequestEntityTooLarge)
		return
	}

	file, _, err := r.FormFile("file")
	if err != nil {
		writeJSONError(w, "Error retrieving file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	fileURL, err := c.UploadAvatarImage(r.Context(), userID, file)
	if err != nil {
		c.logger.Error("failed to upload file", "error", err)
		writeJSONError(w, "Failed to upload file", http.StatusInternalServerError)
		return
	}
	log.Println("fileURL", fileURL)

	writeJSON(w, SingleUploadResponse{FileURL: fileURL}, http.StatusOK)
}

// JSON helpers
func writeJSON(w http.ResponseWriter, data interface{}, status int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(data)
}

func writeJSONError(w http.ResponseWriter, message string, status int) {
	writeJSON(w, ErrorResponse{Error: message}, status)
}

// =========================
// Existing PPV content uploaders (unchanged)
// =========================

func (c *Content) Upload(ctx context.Context, creatorID string, productID string, content any, filename string) (string, error) {
	logger := c.logger.With("creatorID", creatorID, "productID", productID)

	// Check if the creator is the owner of the product
	product, err := c.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		logger.Error("failed to get product", "error", err)
		return "", fmt.Errorf("failed to get product: %w", err)
	}
	store, err := c.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		logger.Error("failed to get store", "error", err)
		return "", fmt.Errorf("failed to get store: %w", err)
	}
	if store.CreatorID != creatorID {
		return "", fmt.Errorf("unauthorized: creator does not own this product")
	}

	log.Println("user is owner")

	// Upload to Cloudflare R2
	key := fmt.Sprintf("content/%s/%s", creatorID, filename)
	fileURL, err := c.r2client.Upload(ctx, key, content)
	if err != nil {
		logger.Error("failed to upload to R2", "error", err)
		return "", fmt.Errorf("failed to upload content: %w", err)
	}

	log.Println("Uploaded to R2")

	// Check if content.pay_per_view_content already exists
	_, err = c.db.GetPayPerViewContentByProductID(ctx, dbtype.New(productID).UUID())
	if err != nil {
		if err == dbtype.ErrNoRows {
			// create new
			nppv := db.CreatePayPerViewContentParams{
				ProductID: dbtype.New(productID).UUID(),
				FileURL:   fileURL,
			}
			err = c.db.CreatePayPerViewContent(ctx, nppv)
			if err != nil {
				logger.Error("failed to save content record", "error", err)
				return "", fmt.Errorf("failed to save content record: %w", err)
			}
			return fileURL, nil
		}
		logger.Error("failed to get pay per view content", "error", err)
		return "", fmt.Errorf("failed to get pay per view content: %w", err)
	}

	log.Println("Saving content record")

	// if ppv exists, update it
	err = c.db.UpdatePayPerViewContent(ctx, db.UpdatePayPerViewContentParams{
		ProductID: dbtype.New(productID).UUID(),
		FileURL:   fileURL,
	})
	if err != nil {
		logger.Error("failed to update pay per view content", "error", err)
		return "", fmt.Errorf("failed to update pay per view content: %w", err)
	}

	log.Println("Saved content record")

	return fileURL, nil
}

// (Kept for backward-compat uses; not used by the new multi-image route)
func (c *Content) UploadImage(ctx context.Context, creatorID string, productID string, content any) (string, error) {
	logger := c.logger.With("creatorID", creatorID, "productID", productID)

	defer logger.Info("upload image")

	// Check if the creator is the owner of the product
	product, err := c.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		logger.Error("failed to get product", "error", err)
		return "", fmt.Errorf("failed to get product: %w", err)
	}
	store, err := c.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		logger.Error("failed to get store", "error", err)
		return "", fmt.Errorf("failed to get store: %w", err)
	}
	if store.CreatorID != creatorID {
		return "", fmt.Errorf("unauthorized: creator does not own this product")
	}

	log.Println("user is owner")

	// Upload to Cloudflare R2
	key := fmt.Sprintf("images/%s/%s", creatorID, productID)
	fileURL, err := c.r2client.Upload(ctx, key, content)
	if err != nil {
		logger.Error("failed to upload to R2", "error", err)
		return "", fmt.Errorf("failed to upload content: %w", err)
	}

	log.Println("Uploaded to R2")

	// update product (legacy single image)
	_, err = c.db.UpdateProduct(ctx, db.UpdateProductParams{
		ID:               dbtype.New(productID).UUID(),
		Name:             product.Name,
		Description:      product.Description,
		ShortDescription: product.ShortDescription,
		PublishedAt:      product.PublishedAt,
		Discount:         product.Discount,
		Price:            product.Price,
		Metadata:         product.Metadata,
		Status:           product.Status,
		CtaEnabled:       product.CtaEnabled,
		CtaText:          product.CtaText,
	})
	if err != nil {
		logger.Error("failed to update product", "error", err)
		return "", fmt.Errorf("failed to update product: %w", err)
	}

	log.Println("Updated product")

	return fileURL, nil
}

func (c *Content) UploadAvatarImage(ctx context.Context, userID string, content any) (string, error) {
	logger := c.logger.With("userID", userID)

	defer logger.Info("upload avatar image")

	// check if user exists
	user, err := c.db.GetOAuthUser(ctx, userID)
	if err != nil {
		logger.Error("failed to get user", "error", err)
		return "", fmt.Errorf("failed to get user: %w", err)
	}

	// Upload to Cloudflare R2
	key := fmt.Sprintf("avatar/%s", user.ID)
	fileURL, err := c.r2client.Upload(ctx, key, content)
	if err != nil {
		logger.Error("failed to upload to R2", "error", err)
		return "", fmt.Errorf("failed to upload content: %w", err)
	}

	log.Println("Uploaded to R2")

	// update user avatar
	err = c.db.UpdateUserAvatar(ctx, db.UpdateUserAvatarParams{
		AvatarURL: dbtype.New(fileURL).Text(),
		UserID:    user.ID,
	})
	if err != nil {
		logger.Error("failed to update user avatar", "error", err)
		return "", fmt.Errorf("failed to update user avatar: %w", err)
	}

	return fileURL, nil
}

func New(db DB, R2AccountID string, R2AccessKey string, R2SecretKey string, R2BucketName string, R2URL string, R2ZoneId string, R2ApiToken string, sendgrid *mailer.Sendgrid, creatorOrderTemplateID string, orderTemplateID string, logger *slog.Logger, jwtIssuer string) *Content {
	r2client, err := NewR2Client(R2AccountID, R2AccessKey, R2SecretKey, R2BucketName, R2ZoneId, R2ApiToken)
	if err != nil {
		log.Fatalf("unable to create R2 client: %v", err)
	}

	return &Content{
		db:                     db,
		r2client:               r2client,
		sendgrid:               sendgrid,
		creatorOrderTemplateID: creatorOrderTemplateID,
		orderTemplateID:        orderTemplateID,
		logger:                 logger,
		JWTIssuer:              jwtIssuer,
	}
}

func (c *Content) NewJWKCache(jwksURL string, duration time.Duration) *JWKCache {
	return &JWKCache{
		jwksURL:  jwksURL,
		duration: duration,
	}
}
