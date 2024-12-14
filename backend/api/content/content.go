package content

import (
	"context"
	"fmt"
	"log"
	"log/slog"
	"strconv"

	"github.com/darrenmuliawan/setia-monorepo/backend/api/mailer"
	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/darrenmuliawan/setia-monorepo/backend/db/dbtype"
)

type Content struct {
	db                     DB
	r2client               *R2Client
	sendgrid               *mailer.Sendgrid
	orderTemplateID        string
	creatorOrderTemplateID string
	logger                 *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	GetOAuthUser(ctx context.Context, id dbtype.UUID) (db.OauthUser, error)
	GetPayPerViewContentByProductID(ctx context.Context, productID dbtype.UUID) (db.ContentPayPerViewContent, error)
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
		"price":formatIDR((int(price.Int64))),
	}
	err = c.sendgrid.Send(ctx, creator.Email, c.creatorOrderTemplateID, creatorTemplateData)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// send order confirmation email to user
	templateData := mailer.TemplateData{
		"orderID":     fmt.Sprintf("%d", cn.Index),
		"productName": product.Name,
		"price":       formatIDR((int(price.Int64))),
		"creatorName": creator.FullName,
		"downloadURL": cn.FileURL,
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
func (c *Content) Upload(ctx context.Context, creatorID string, productID string, content any) (string, error) {
	// check if the creator is the owner of the product.

	// upload to cloudflare R2

	// save the link to content.pay_per_view_content
	return "", nil
}

func New(db DB, R2AccountID string, R2AccessKey string, R2SecretKey string, R2BucketName string, R2URL string, sendgrid *mailer.Sendgrid, creatorOrderTemplateID string, orderTemplateID string, logger *slog.Logger) *Content {
	r2client, err := NewR2Client(R2AccountID, R2AccessKey, R2SecretKey, R2BucketName)
	if err != nil {
		log.Fatalf("unable to create R2 client: %v", err)
	}

	return &Content{
		db:       db,
		r2client: r2client,
		sendgrid: sendgrid,
		creatorOrderTemplateID: creatorOrderTemplateID,
		orderTemplateID: orderTemplateID,
		logger:   logger,
	}
}
