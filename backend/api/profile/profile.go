package profile

import (
	"context"
	"log/slog"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

type Profile struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	UpdateServiceFee(ctx context.Context, params db.UpdateServiceFeeParams) error
	UpdateUserAvatar(ctx context.Context, params db.UpdateUserAvatarParams) error
}

func (s *Profile) UpdateServiceFee(ctx context.Context, id string, productType string, feeTaker string) error {

	sl := s.logger.With("id", id, "product_type", productType, "fee_taker", feeTaker)

	defer sl.Info("update service fee")

	// update service fee in the database.
	err := s.db.UpdateServiceFee(ctx, db.UpdateServiceFeeParams{
		ProductType: db.ProductType(productType),
		FeeTaker:    db.FeeTaker(feeTaker),
		ID:          dbtype.New(id).UUID(),
	})
	if err != nil {
		*sl = *sl.With("error", err)
		return err
	}

	return nil
}

func (s *Profile) UpdateUserAvatar(ctx context.Context, userID string, avatarURL *string) error {

	sl := s.logger.With("userID", userID, "avatarURL", avatarURL)

	defer sl.Info("update avatar url")

	// update service fee in the database.

	params := db.UpdateUserAvatarParams{
		UserID: userID,
	}

	if avatarURL != nil {
		params.AvatarURL = dbtype.New(*avatarURL).Text()
	}

	err := s.db.UpdateUserAvatar(ctx, params)

	if err != nil {
		*sl = *sl.With("error", err)
		return err
	}

	return nil
}

func New(db DB, logger *slog.Logger) *Profile {
	return &Profile{
		db:     db,
		logger: logger,
	}
}
