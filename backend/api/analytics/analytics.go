package analytics

import (
	"context"
	"log"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mixpanel"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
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
	GetStoreViews(ctx context.Context, params db.GetStoreViewsParams) ([]db.AnalyticsStoreView, error)
	GetProductViews(ctx context.Context, params db.GetProductViewsParams) ([]db.AnalyticsProductView, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	GetLastMixpanelExportJob(ctx context.Context) (db.AnalyticsMixpanelExportJob, error)
	CreateMixpanelExportJob(ctx context.Context, timestamp dbtype.Timestamptz) (db.AnalyticsMixpanelExportJob, error)
	UpdateMixpanelExportJob(ctx context.Context, params db.UpdateMixpanelExportJobParams) error
}

// Get store views
func (a *Analytics) GetStoreViews(ctx context.Context, creatorID string, startDate time.Time, endDate time.Time) ([]db.AnalyticsStoreView, error) {
	return a.db.GetStoreViews(ctx, db.GetStoreViewsParams{
		CreatorID:  creatorID,
		ViewedAt:   dbtype.New(startDate).Timestamptz(),
		ViewedAt_2: dbtype.New(endDate).Timestamptz(),
	})
}

// Get product views
func (a *Analytics) GetProductViews(ctx context.Context, creatorID string, startDate time.Time, endDate time.Time) ([]db.AnalyticsProductView, error) {
	return a.db.GetProductViews(ctx, db.GetProductViewsParams{
		CreatorID:   creatorID,
		CreatedAt:   dbtype.New(startDate).Timestamptz(),
		CreatedAt_2: dbtype.New(endDate).Timestamptz(),
	})
}

// Create store view
func (a *Analytics) CreateStoreView(ctx context.Context, ip string, userAgent string, slug string, referrer string, city string, country string, viewedAt string, date time.Time, region string, mixpanelDeviceID string, os string, browser string, screenHeight int, screenWidth int, device string, creatorID string, referringDomain string, url string, mpInsertID string) error {
	logger := a.logger.With("ip", ip, "userAgent", userAgent, "slug", slug)

	defer logger.Info("create store view")

	// find store id by slug
	store, err := a.db.GetStoreBySlug(ctx, slug)
	if err != nil {
		log.Println("error finding store by slug: ", err, slug)
		*logger = *logger.With("error", err)
		return err
	}

	// create db entry
	sh := pgtype.Int4{
		Int32: int32(screenHeight),
		Valid: true,
	}
	sw := pgtype.Int4{
		Int32: int32(screenWidth),
		Valid: true,
	}
	d := pgtype.Date{
		Time:  date,
		Valid: true,
	}
	err = a.db.CreateStoreView(ctx, db.CreateStoreViewParams{
		IpAddress:        ip,
		UserAgent:        userAgent,
		StoreID:          store.ID,
		CreatorID:        store.CreatorID,
		Referrer:         dbtype.New(referrer).Text(),
		City:             dbtype.New(city).Text(),
		Country:          dbtype.New(country).Text(),
		ViewedAt:         dbtype.New(viewedAt).Timestamptz(),
		Date:             d,
		Region:           dbtype.New(region).Text(),
		MixpanelDeviceID: dbtype.New(mixpanelDeviceID).Text(),
		Os:               dbtype.New(os).Text(),
		Browser:          dbtype.New(browser).Text(),
		ScreenHeight:     sh,
		ScreenWidth:      sw,
		Device:           dbtype.New(device).Text(),
		ReferringDomain:  dbtype.New(referringDomain).Text(),
		Url:              dbtype.New(url).Text(),
		MpInsertID:       dbtype.New(mpInsertID).Text(),
	})
	if err != nil {
		log.Println("error creating store view: ", err)
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

// Create product view
func (a *Analytics) CreateProductView(ctx context.Context, ip string, userAgent string, productID string) error {
	logger := a.logger.With("ip", ip, "userAgent", userAgent, "productID", productID)

	defer logger.Info("create product view")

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

	return nil
}

func (a *Analytics) SaveMixpanelEvents(ctx context.Context, events []mixpanel.MixpanelEvent) error {
	for _, event := range events {
		storeSlug := event.Properties.CreatorSlug

		// find creator id by distinct id
		store, err := a.db.GetStoreBySlug(ctx, storeSlug)
		if err != nil {
			log.Println("error finding store by slug: ", err, storeSlug)
			continue
		}

		// Convert milliseconds to time.Time
		timestamp := time.UnixMilli(int64(event.Properties.Time))
		// Convert to PostgreSQL timestamp with time zone format
		viewed_at := timestamp.Format("2006-01-02 15:04:05.999999999Z07:00")
		date := timestamp

		// create store view
		err = a.CreateStoreView(ctx, "", "", storeSlug, event.Properties.InitialReferrer, event.Properties.City, event.Properties.MPCountryCode, viewed_at, date, event.Properties.Region, event.Properties.DeviceID, event.Properties.OS, event.Properties.Browser, event.Properties.ScreenHeight, event.Properties.ScreenWidth, event.Properties.DeviceID, store.CreatorID, event.Properties.InitialReferringDomain, event.Properties.CurrentURL, event.Properties.InsertID)
		if err != nil {
			log.Println("error creating store view: ", err)
			continue
		}
	}

	return nil
}

func (a *Analytics) SaveMixpanelJobRun(ctx context.Context, timestamp time.Time) (db.AnalyticsMixpanelExportJob, error) {
	return a.db.CreateMixpanelExportJob(ctx, dbtype.New(timestamp).Timestamptz())
}

// GetLastMixpanelExportJob gets the last run timestamp of the Mixpanel export job
func (a *Analytics) GetLastMixpanelExportJob(ctx context.Context) (db.AnalyticsMixpanelExportJob, error) {
	return a.db.GetLastMixpanelExportJob(ctx)
}

// CreateMixpanelExportJob creates a new Mixpanel export job record
func (a *Analytics) CreateMixpanelExportJob(ctx context.Context, timestamp time.Time) (db.AnalyticsMixpanelExportJob, error) {
	return a.db.CreateMixpanelExportJob(ctx, dbtype.New(timestamp).Timestamptz())
}

// UpdateMixpanelExportJob updates the last run timestamp of the Mixpanel export job
func (a *Analytics) UpdateMixpanelExportJob(ctx context.Context, timestamp time.Time, id int32) error {
	return a.db.UpdateMixpanelExportJob(ctx, db.UpdateMixpanelExportJobParams{
		Timestamp: dbtype.New(timestamp).Timestamptz(),
		ID:        id,
	})
}

func New(db DB, logger *slog.Logger) *Analytics {
	return &Analytics{
		db:     db,
		logger: logger,
	}
}
