package analytics

import (
	"context"
	"errors"
	"fmt"
	"log"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

type Analytics struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	CreateStoreView(ctx context.Context, params db.CreateStoreViewParams) error
	GetStoreBySlug(ctx context.Context, slug string) (db.StoreStore, error)
	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	CreateProductView(ctx context.Context, params db.CreateProductViewParams) error
	GetStoreViews(ctx context.Context, creatorID string) ([]db.AnalyticsStoreView, error)
	GetProductViews(ctx context.Context, creatorID string) ([]db.AnalyticsProductView, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
}

var cachedStoreViews = map[string]string{}   // key is {ip}-{slug} value is time
var cachedProductViews = map[string]string{} // key is {ip}-{productID} value is time

// Get store views
func (a *Analytics) GetStoreViews(ctx context.Context, creatorID string) ([]db.AnalyticsStoreView, error) {
	return a.db.GetStoreViews(ctx, creatorID)
}

// Get product views
func (a *Analytics) GetProductViews(ctx context.Context, creatorID string) ([]db.AnalyticsProductView, error) {
	return a.db.GetProductViews(ctx, creatorID)
}

// Create store view
func (a *Analytics) CreateStoreView(ctx context.Context, ip string, userAgent string, slug string) error {
	logger := a.logger.With("ip", ip, "userAgent", userAgent, "slug", slug)

	defer logger.Info("create store view")

	key := fmt.Sprintf("%s-%s", ip, slug)

	// check if slug is already in cachedStoreViews
	if _, ok := cachedStoreViews[key]; ok {
		// if yes, check the timestamp
		timestamp, err := time.Parse(time.RFC3339, cachedStoreViews[key])
		if err != nil {
			*logger = *logger.With("error", err)
			return errors.New("failed to parse timestamp")
		}
		if time.Since(timestamp) < 8*time.Hour {
			log.Println("timestamp", timestamp)
			err := errors.New("too many requests")
			*logger = *logger.With("error", err)
			return err
		}
	}

	// find store id by slug
	store, err := a.db.GetStoreBySlug(ctx, slug)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// create db entry
	err = a.db.CreateStoreView(ctx, db.CreateStoreViewParams{
		IpAddress: ip,
		UserAgent: userAgent,
		StoreID:   store.ID,
		CreatorID: store.CreatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// update cache
	cachedStoreViews[key] = time.Now().Format(time.RFC3339)
	log.Println("cachedStoreViews", cachedStoreViews)

	return nil
}

// Create product view
func (a *Analytics) CreateProductView(ctx context.Context, ip string, userAgent string, productID string) error {
	logger := a.logger.With("ip", ip, "userAgent", userAgent, "productID", productID)

	defer logger.Info("create product view")

	// cache key
	key := fmt.Sprintf("%s-%s", ip, productID)

	// check if productID is already in cachedProductViews
	if _, ok := cachedProductViews[key]; ok {
		// if yes, check the timestamp
		timestamp, err := time.Parse(time.RFC3339, cachedProductViews[key])
		if err != nil {
			*logger = *logger.With("error", err)
			return errors.New("failed to parse timestamp")
		}
		if time.Since(timestamp) < 8*time.Hour {
			err := errors.New("too many requests")
			*logger = *logger.With("error", err)
			return err
		}
	}

	// find creator id by product id
	product, err := a.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// find store by product id
	store, err := a.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// create db entry
	err = a.db.CreateProductView(ctx, db.CreateProductViewParams{
		IpAddress: ip,
		UserAgent: userAgent,
		ProductID: product.ID,
		CreatorID: store.CreatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// update cache
	cachedProductViews[key] = time.Now().Format(time.RFC3339)

	return nil
}

func New(db DB, logger *slog.Logger) *Analytics {
	return &Analytics{
		db:     db,
		logger: logger,
	}
}
