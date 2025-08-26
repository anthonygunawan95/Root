package referrals

import (
	"context"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

type Referrals struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetReferrerByCode(ctx context.Context, code string) (db.ReferralsReferrer, error)
	CreateReferral(ctx context.Context, referral db.CreateReferralParams) (db.ReferralsReferral, error)
	GetReferralByUserID(ctx context.Context, userID string) (db.ReferralsReferral, error)
	GetReferrerByUserID(ctx context.Context, userID string) (db.ReferralsReferrer, error)
}

const NormalPercentageBips = 2

// get referrer by code
func (r *Referrals) GetReferrerByCode(ctx context.Context, code string) (db.ReferralsReferrer, error) {
	return r.db.GetReferrerByCode(ctx, code)
}

// create referral
func (r *Referrals) CreateReferral(ctx context.Context, userID string, referrerID string, code string) (*db.ReferralsReferral, error) {
	logger := r.logger.With("userID", userID, "referrerID", referrerID, "code", code)

	defer logger.Info("create referral")

	params := db.CreateReferralParams{
		UserID:         userID,
		ReferrerID:     referrerID,
		Code:           code,
		PercentageBips: dbtype.New(NormalPercentageBips).Numeric(),
		ExpiresAt:      dbtype.New(time.Now().Add(time.Hour * 24 * 90)).Timestamptz(), // valid for 90 days
	}

	referral, err := r.db.CreateReferral(ctx, params)
	if err != nil {
		return nil, err
	}

	return &referral, nil
}

// get referrer by user ID
func (r *Referrals) GetReferrerByUserID(ctx context.Context, userID string) (db.ReferralsReferrer, error) {
	return r.db.GetReferrerByUserID(ctx, userID)
}

// get referral by user ID
func (r *Referrals) GetReferralByUserID(ctx context.Context, userID string) (db.ReferralsReferral, error) {
	return r.db.GetReferralByUserID(ctx, userID)
}

func New(db DB, logger *slog.Logger) *Referrals {
	return &Referrals{
		db:     db,
		logger: logger,
	}
}
