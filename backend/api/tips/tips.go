package tips

import (
	"context"
	"log/slog"

	"github.com/darrenmuliawan/root-monorepo/backend/api/mailer"
	"github.com/darrenmuliawan/root-monorepo/backend/db"
	"github.com/darrenmuliawan/root-monorepo/backend/db/dbtype"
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
}

func (t *Tip) CreateTip(ctx context.Context, creatorID string, userEmail string, amount int, productID string, message string, youtubeURL string, isAnonymous bool) (bool, error) {
	logger := t.logger.With("creatorID", creatorID, "userEmail", userEmail, "amount", amount, "productID", productID, "message", message, "youtubeURL", youtubeURL, "isAnonymous", isAnonymous)

	defer logger.Info("create tip")

	err := t.db.CreateTip(ctx, db.CreateTipParams{
		CreatorID:   creatorID,
		UserEmail:   userEmail,
		Amount:      int32(amount),
		ProductID:   dbtype.New(productID).UUID(),
		Message:     message,
		YoutubeURL:  youtubeURL,
		IsAnonymous: isAnonymous,
	})
	if err != nil {
		return false, err
	}

	return true, nil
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
