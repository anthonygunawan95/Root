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
	UpdateWhatsapp(ctx context.Context, params db.UpdateWhatsappParams) (db.ProfileWhatsapp, error)
	UpdateEmail(ctx context.Context, params db.UpdateEmailParams) (db.ProfileEmail, error)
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

func (s *Profile) UpdateWhatsapp(ctx context.Context, ID string, number string, isActive bool) error {

	sl := s.logger.With("ID", ID, "number", number, "isActive", isActive)

	defer sl.Info("update whatsapp")

	// update whatsapp in the database.
	_, err := s.db.UpdateWhatsapp(ctx, db.UpdateWhatsappParams{
		ID:          dbtype.New(ID).UUID(),
		Number:      number,
		CountryCode: "62",
		IsActive:    isActive,
	})

	if err != nil {
		*sl = *sl.With("error", err)
		return err
	}

	return nil
}

func (s *Profile) UpdateEmail(ctx context.Context, ID string, email string, isActive bool) error {

	sl := s.logger.With("ID", ID, "email", email, "isActive", isActive)

	defer sl.Info("update email")

	// update email in the database.

	_, err := s.db.UpdateEmail(ctx, db.UpdateEmailParams{
		ID:       dbtype.New(ID).UUID(),
		Email:    email,
		IsActive: isActive,
	})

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
