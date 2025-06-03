package fundraising

import (
	"context"
	"log"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
)

type Fundraising struct {
	db       DB
	sendgrid *mailer.Sendgrid
	logger   *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	CreateFundraisingCampaign(ctx context.Context, params db.CreateFundraisingCampaignParams) (db.FundraisingCampaign, error)
	UpdateFundraisingCampaign(ctx context.Context, params db.UpdateFundraisingCampaignParams) (db.FundraisingCampaign, error)
	UpdateFundraisingCampaignStatus(ctx context.Context, params db.UpdateFundraisingCampaignStatusParams) error
	GetFundraisingCampaign(ctx context.Context, id dbtype.UUID) (db.FundraisingCampaign, error)
	CreateFundraisingContribution(ctx context.Context, params db.CreateFundraisingContributionParams) (db.FundraisingContribution, error)
	GetFundraisingContributions(ctx context.Context, campaignID dbtype.UUID) ([]db.FundraisingContribution, error)
	GetFundraisingCampaigns(ctx context.Context, creatorID string) ([]db.FundraisingCampaign, error)
	GetFundraisingCampaignByStatus(ctx context.Context, status db.FundraisingStatus) ([]db.FundraisingCampaign, error)
}

// Create fundraising campaign
func (f *Fundraising) CreateFundraisingCampaign(ctx context.Context, title string, description string, amount int, deadline *time.Time, imageURL string, status string, productID string, creatorID string) (*db.FundraisingCampaign, error) {
	logger := f.logger.With("title", title, "description", description, "amount", amount, "deadline", deadline, "imageURL", imageURL, "status", status, "productID", productID, "creatorID", creatorID)

	defer logger.Info("create fundraising campaign")

	params := db.CreateFundraisingCampaignParams{
		Title:       title,
		Description: description,
		ProductID:   dbtype.New(productID).UUID(),
		CreatorID:   creatorID,
		Amount:      int64(amount),
		ImageURL:    dbtype.New(imageURL).Text(),
		Status:      db.FundraisingStatus(status),
	}

	if deadline != nil {
		params.Deadline = dbtype.New(*deadline).Timestamptz()
	}

	// create campaign
	campaign, err := f.db.CreateFundraisingCampaign(ctx, params)

	if err != nil {
		log.Println("\n\nERROR: ", err, "\n\n")
		logger.Error("failed to create fundraising campaign", "error", err)
		return nil, err
	}

	return &campaign, nil
}

// Update fundraising campaign
func (f *Fundraising) UpdateFundraisingCampaign(ctx context.Context, id string, title string, description string, amount int, deadline *time.Time, imageURL string, status string, productID string, creatorID string) (*db.FundraisingCampaign, error) {

	logger := f.logger.With("id", id, "title", title, "description", description, "amount", amount, "deadline", deadline, "imageURL", imageURL, "status", status, "productID", productID, "creatorID", creatorID)

	defer logger.Info("update fundraising campaign")

	params := db.UpdateFundraisingCampaignParams{
		ID:          dbtype.New(id).UUID(),
		Title:       title,
		Description: description,
		Amount:      int64(amount),
		ImageURL:    dbtype.New(imageURL).Text(),
		CreatorID:   creatorID,
		Status:      db.FundraisingStatus(status),
	}

	if deadline != nil {
		params.Deadline = dbtype.New(*deadline).Timestamptz()
	}

	// update campaign
	campaign, err := f.db.UpdateFundraisingCampaign(ctx, params)
	if err != nil {
		return nil, err
	}

	return &campaign, nil
}

// Update fundraising campaign status
func (f *Fundraising) UpdateFundraisingCampaignStatus(ctx context.Context, id string, creatorID string, status string) error {
	logger := f.logger.With("id", id, "status", status)

	defer logger.Info("update fundraising campaign status")

	// update campaign status
	err := f.db.UpdateFundraisingCampaignStatus(ctx, db.UpdateFundraisingCampaignStatusParams{
		ID:        dbtype.New(id).UUID(),
		Status:    db.FundraisingStatus(status),
		CreatorID: creatorID,
	})
	if err != nil {
		return err
	}

	return nil
}

// Get fundraising campaign
func (f *Fundraising) GetFundraisingCampaign(ctx context.Context, id string) (*db.FundraisingCampaign, error) {
	logger := f.logger.With("id", id)

	defer logger.Info("get fundraising campaign")

	campaign, err := f.db.GetFundraisingCampaign(ctx, dbtype.New(id).UUID())
	if err != nil {
		return nil, err
	}

	return &campaign, nil
}

// Create fundraising contribution
func (f *Fundraising) CreateFundraisingContribution(ctx context.Context, campaignID string, amount int, userEmail string, isAnonymous bool, message string) (*db.FundraisingContribution, error) {
	logger := f.logger.With("campaignID", campaignID, "amount", amount, "userEmail", userEmail, "isAnonymous", isAnonymous, "message", message)

	defer logger.Info("create fundraising contribution")

	contribution, err := f.db.CreateFundraisingContribution(ctx, db.CreateFundraisingContributionParams{
		CampaignID:  dbtype.New(campaignID).UUID(),
		Amount:      int32(amount),
		UserEmail:   userEmail,
		IsAnonymous: isAnonymous,
		Message:     message,
	})
	if err != nil {
		return nil, err
	}

	return &contribution, nil
}

// Get fundraising campaigns
func (f *Fundraising) GetFundraisingCampaigns(ctx context.Context, creatorID string) ([]db.FundraisingCampaign, error) {
	logger := f.logger.With("creatorID", creatorID)

	defer logger.Info("get fundraising campaigns")

	campaigns, err := f.db.GetFundraisingCampaigns(ctx, creatorID)
	if err != nil {
		return nil, err
	}

	return campaigns, nil
}

// Get fundraising contributions
func (f *Fundraising) GetFundraisingContributions(ctx context.Context, campaignID string) ([]db.FundraisingContribution, error) {
	logger := f.logger.With("campaignID", campaignID)

	defer logger.Info("get fundraising contributions")

	contributions, err := f.db.GetFundraisingContributions(ctx, dbtype.New(campaignID).UUID())
	if err != nil {
		return nil, err
	}

	return contributions, nil
}

// UpdateCampaignStatuses updates statuses based on deadline and contributions
func (f *Fundraising) UpdateCampaignStatuses(ctx context.Context) error {
	campaigns, err := f.db.GetFundraisingCampaignByStatus(ctx, db.FundraisingStatusLive)
	if err != nil {
		return err
	}

	now := time.Now()

	for _, campaign := range campaigns {
		// Check deadline
		if campaign.Deadline.Valid && now.After(campaign.Deadline.Time) {
			contributions, err := f.db.GetFundraisingContributions(ctx, campaign.ID)
			if err != nil {
				f.logger.Error("failed to get contributions", "error", err, "campaignID", campaign.ID)
				continue
			}

			var total int32
			for _, c := range contributions {
				total += c.Amount
			}

			newStatus := db.FundraisingStatusFailed
			if int64(total) >= campaign.Amount {
				newStatus = db.FundraisingStatusSucceed
			}

			err = f.db.UpdateFundraisingCampaignStatus(ctx, db.UpdateFundraisingCampaignStatusParams{
				ID:     campaign.ID,
				Status: newStatus,
			})
			if err != nil {
				f.logger.Error("failed to update status", "error", err, "campaignID", campaign.ID)
			}
		}
	}

	return nil
}

func New(db DB, sendgrid *mailer.Sendgrid, logger *slog.Logger) *Fundraising {
	return &Fundraising{
		db:       db,
		sendgrid: sendgrid,
		logger:   logger,
	}
}
