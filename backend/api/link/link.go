package link

import (
	"context"
	"log/slog"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

type Link struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	ClickLink(ctx context.Context, params db.ClickLinkParams) error
	GetLink(ctx context.Context, productID dbtype.UUID) (db.LinkDetail, error)
	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
}

func New(db DB, logger *slog.Logger) *Link {
	return &Link{
		db:     db,
		logger: logger,
	}
}

func (l *Link) GetLink(ctx context.Context, productID string) (db.LinkDetail, error) {
	sl := l.logger.With("productID", productID)

	defer sl.Info("get link")

	return l.db.GetLink(ctx, dbtype.New(productID).UUID())
}

// update link moved into store.go

// create link moved into store.go

func (l *Link) ClickLink(ctx context.Context, ipAddress string, userAgent string, productID string) error {
	sl := l.logger.With("productID", productID, "ipAddress", ipAddress, "userAgent", userAgent)

	defer sl.Info("click link")

	// get product
	product, err := l.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		return err
	}

	// get store
	store, err := l.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		return err
	}

	// get link
	link, err := l.db.GetLink(ctx, product.ID)
	if err != nil {
		return err
	}

	return l.db.ClickLink(ctx, db.ClickLinkParams{
		LinkID:    link.ID,
		IpAddress: ipAddress,
		UserAgent: userAgent,
		CreatorID: store.CreatorID,
	})
}
