package content

import (
	"context"
	"crypto/rsa"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"log/slog"
	"net/http"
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
	// Convert to string first
	priceStr := strconv.Itoa(price)

	// Add dots for every 3 digits from the right
	var result string
	for i := len(priceStr) - 1; i >= 0; i-- {
		if (len(priceStr)-i-1)%3 == 0 && i != len(priceStr)-1 {
			result = "." + result
		}
		result = string(priceStr[i]) + result
	}

	return fmt.Sprintf("Rp %s", result)
}

// Add these new types for the API
type UploadResponse struct {
	FileURL string `json:"fileUrl"`
}

type ErrorResponse struct {
	Error string `json:"error"`
}

// Add this new method to handle file uploads
func (c *Content) HandleUpload(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header

	// Only allow POST method
	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Get product ID from form
	productID := r.FormValue("productID")
	log.Println("productID", productID)
	if productID == "" {
		writeJSONError(w, "Product ID is required", http.StatusBadRequest)
		return
	}

	// Get user ID from Authorization header
	userID := r.FormValue("userID")
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	// 10 MB limit
	r.Body = http.MaxBytesReader(w, r.Body, 10<<20)

	err := r.ParseMultipartForm(10 << 20)
	if err != nil {
		if errors.Is(err, http.ErrMissingFile) {
			writeJSONError(w, "No file uploaded", http.StatusBadRequest)
			return
		}
		writeJSONError(w, "File too large. Maximum size is 10MB", http.StatusRequestEntityTooLarge)
		return
	}

	// file
	file, fileHeader, err := r.FormFile("file")
	if err != nil {
		writeJSONError(w, "Error retrieving file", http.StatusBadRequest)
		return
	}
	defer file.Close()

	// Get original file name
	originalFileName := fileHeader.Filename
	originalFileName = strings.Replace(originalFileName, " ", "%20", -1)

	// Use the existing Upload method
	fileURL, err := c.Upload(r.Context(), userID, productID, file, originalFileName)
	if err != nil {
		c.logger.Error("failed to upload file", "error", err)
		writeJSONError(w, "Failed to upload file", http.StatusInternalServerError)
		return
	}
	log.Println("fileURL", fileURL)

	// Return success response
	writeJSON(w, UploadResponse{
		FileURL: fileURL,
	}, http.StatusOK)
}

// JWKCache caches JWK for better performance
type JWKCache struct {
	keySet   jwk.Set
	expiry   time.Time
	jwksURL  string
	duration time.Duration
}

// ClerkClaims extends jwt.RegisteredClaims with Clerk-specific fields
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

// GetKey gets the RSA public key from JWK
func (c *JWKCache) GetKey(kid string) (*rsa.PublicKey, error) {
	log.Println("GetKey", kid)
	log.Println("c.keyset", c.keySet)
	log.Println("c.expiry", c.expiry)
	// Refresh the key set if needed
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
	// Get the key with the matching kid
	key, found := c.keySet.LookupKeyID(kid)
	if !found {
		return nil, fmt.Errorf("key with ID %q not found", kid)
	}
	log.Println("key", key)

	// Get the raw key
	var rawKey interface{}
	if err := key.Raw(&rawKey); err != nil {
		return nil, err
	}
	log.Println("rawKey", rawKey)
	// Convert to RSA public key
	rsaKey, ok := rawKey.(*rsa.PublicKey)
	if !ok {
		return nil, fmt.Errorf("key is not an RSA public key")
	}
	log.Println("rsaKey", rsaKey)

	return rsaKey, nil
}

func (c *Content) HandleUploadImage(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header

	// Only allow POST method
	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Get product ID from form
	productID := r.FormValue("productID")
	if productID == "" {
		writeJSONError(w, "Product ID is required", http.StatusBadRequest)
		return
	}

	// Get user ID from Authorization header
	userID := r.FormValue("userID")
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	// 5 MB limit
	r.Body = http.MaxBytesReader(w, r.Body, 5<<20)

	err := r.ParseMultipartForm(5 << 20)
	if err != nil {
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

	// Use the existing Upload method
	fileURL, err := c.UploadImage(r.Context(), userID, productID, file)
	if err != nil {
		c.logger.Error("failed to upload file", "error", err)
		writeJSONError(w, "Failed to upload file", http.StatusInternalServerError)
		return
	}
	log.Println("fileURL", fileURL)

	// Return success response
	writeJSON(w, UploadResponse{
		FileURL: fileURL,
	}, http.StatusOK)
}

func (c *Content) HandleUploadAvatar(w http.ResponseWriter, r *http.Request) {
	// TODO: Check Authorization header

	// Only allow POST method
	if r.Method != http.MethodPost {
		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Get user ID from Authorization header
	userID := r.FormValue("userID")
	if userID == "" {
		writeJSONError(w, "Bearer token cannot be empty", http.StatusUnauthorized)
		return
	}

	// 5 MB limit
	r.Body = http.MaxBytesReader(w, r.Body, 5<<20)

	err := r.ParseMultipartForm(5 << 20)
	if err != nil {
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

	// Use the existing Upload method
	fileURL, err := c.UploadAvatarImage(r.Context(), userID, file)
	if err != nil {
		c.logger.Error("failed to upload file", "error", err)
		writeJSONError(w, "Failed to upload file", http.StatusInternalServerError)
		return
	}
	log.Println("fileURL", fileURL)

	// Return success response
	writeJSON(w, UploadResponse{
		FileURL: fileURL,
	}, http.StatusOK)
}

// Helper functions for JSON responses
func writeJSON(w http.ResponseWriter, data interface{}, status int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func writeJSONError(w http.ResponseWriter, message string, status int) {
	writeJSON(w, ErrorResponse{Error: message}, status)
}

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

	// update product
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
		ImageURL:         dbtype.New(fileURL).Text(),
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
