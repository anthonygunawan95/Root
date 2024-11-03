package social_link

import (
	"context"
	"log/slog"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/darrenmuliawan/setia-monorepo/backend/db/dbtype"
)

type SocialLink struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetUserSocialLinks(ctx context.Context, userID dbtype.UUID) ([]db.ProfileSocialLink, error)
	GetSocialLink(ctx context.Context, id dbtype.UUID) (db.ProfileSocialLink, error)
	CreateSocialLink(ctx context.Context, params db.CreateSocialLinkParams) error
	UpdateSocialLink(ctx context.Context, params db.UpdateSocialLinkParams) error
}

// Get user social links
func (s *SocialLink) GetUserSocialLinks(ctx context.Context, userID string) ([]db.ProfileSocialLink, error) {
	sl := s.logger.With("user_id", userID)

	defer sl.Info("get user social links")

	// get social links from the database.
	socialLinks, err := s.db.GetUserSocialLinks(ctx, dbtype.New(userID).UUID())
	if err != nil {
		*sl = *sl.With("error", err)
		return nil, err
	}
	return socialLinks, nil
}

// Get social link
func (s *SocialLink) GetSocialLink(ctx context.Context, id string) (*db.ProfileSocialLink, error) {
	sl := s.logger.With("id", id)

	defer sl.Info("get social link")

	// get social link from the database.
	socialLink, err := s.db.GetSocialLink(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", err)
		return nil, err
	}
	return &socialLink, nil
}

// Create social link
func (s *SocialLink) CreateSocialLink(ctx context.Context, userID string, platform string, username string, url string, isVerified bool, isActive bool) error {
	sl := s.logger.With("user_id", userID, "platform", platform, "username", username, "url", url, "is_verified", isVerified, "is_active", isActive)

	defer sl.Info("create social link")

	// create social link in the database.
	err := s.db.CreateSocialLink(ctx, db.CreateSocialLinkParams{
		UserID:     dbtype.New(userID).UUID(),
		Platform:   platform,
		Username:   username,
		Url:        url,
		IsVerified: isVerified,
		IsActive:   isActive,
	})
	if err != nil {
		*sl = *sl.With("error", err)
		return err
	}
	return nil
}

// Update social link
func (s *SocialLink) UpdateSocialLink(ctx context.Context, id string, platform string, username string, url string, isVerified bool, isActive bool) error {
	sl := s.logger.With("id", id, "platform", platform, "username", username, "url", url, "is_verified", isVerified, "is_active", isActive)

	defer sl.Info("update social link")

	// update social link in the database.
	err := s.db.UpdateSocialLink(ctx, db.UpdateSocialLinkParams{
		Username:   username,
		Url:        url,
		IsVerified: isVerified,
		IsActive:   isActive,
		ID:         dbtype.New(id).UUID(),
	})
	if err != nil {
		*sl = *sl.With("error", err)
		return err
	}
	return nil
}

func New(db DB, logger *slog.Logger) *SocialLink {
	return &SocialLink{
		db:     db,
		logger: logger,
	}
}
