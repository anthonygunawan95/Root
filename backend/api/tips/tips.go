package tips

import (
	"context"
	"log/slog"
	"strings"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
)

type Tip struct {
	db       DB
	sendgrid *mailer.Sendgrid
	logger   *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	CreateTip(ctx context.Context, params db.CreateTipParams) error
	GetTips(ctx context.Context, creatorID string) ([]db.TipsTip, error)

	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
}

func (t *Tip) CreateTip(ctx context.Context, userEmail string, amount int, productID string, message string, isAnonymous bool, paymentOrderID *string) error {
	logger := t.logger.With("userEmail", userEmail, "amount", amount, "productID", productID, "message", message, "isAnonymous", isAnonymous)

	defer logger.Info("create tip")

	// get product
	product, err := t.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// get creator id from store
	store, err := t.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	var poUUID pgtype.UUID
	if paymentOrderID != nil && strings.TrimSpace(*paymentOrderID) != "" {
		poUUID = dbtype.New(strings.TrimSpace(*paymentOrderID)).UUID()
	} else {
		poUUID = pgtype.UUID{Valid: false}
	}

	err = t.db.CreateTip(ctx, db.CreateTipParams{
		CreatorID:      store.CreatorID,
		UserEmail:      userEmail,
		Amount:         int32(amount),
		ProductID:      dbtype.New(productID).UUID(),
		Message:        message,
		IsAnonymous:    isAnonymous,
		PaymentOrderID: poUUID,
	})
	if err != nil {
		return err
	}

	return nil
}

func (t *Tip) GetTips(ctx context.Context, creatorID string) ([]db.TipsTip, error) {
	logger := t.logger.With("creatorID", creatorID)

	defer logger.Info("get tips")

	tips, err := t.db.GetTips(ctx, creatorID)
	if err != nil {
		return nil, err
	}
	return tips, nil
}

func New(db DB, sendgrid *mailer.Sendgrid, logger *slog.Logger) *Tip {
	return &Tip{
		db:       db,
		sendgrid: sendgrid,
		logger:   logger,
	}
}
