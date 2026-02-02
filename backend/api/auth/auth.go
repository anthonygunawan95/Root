package auth

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
)

type Auth struct {
	db        DB
	JWTIssuer string
}

type DB interface {
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
	CreateCreator(ctx context.Context, params db.CreateCreatorParams) error
	CreateSocialLink(ctx context.Context, params db.CreateSocialLinkParams) error
	CreateServiceFee(ctx context.Context, params db.CreateServiceFeeParams) error
	CreateUserProfile(ctx context.Context, params db.CreateUserProfileParams) error
	GetUserProfileByUsername(ctx context.Context, username dbtype.Text) (db.ProfileUserProfile, error)
	CreateReferrer(ctx context.Context, params db.CreateReferrerParams) (db.ReferralsReferrer, error)
	CreateWhatsapp(ctx context.Context, params db.CreateWhatsappParams) (db.ProfileWhatsapp, error)
	CreateEmail(ctx context.Context, params db.CreateEmailParams) (db.ProfileEmail, error)
	CreateDiscord(ctx context.Context, params db.CreateDiscordParams) (db.ProfileDiscord, error)
	GetOAuthMeta(ctx context.Context, userID string) ([]db.OauthMetum, error)
	GetOAuthGoogle(ctx context.Context, userID string) ([]db.OauthGoogle, error)
	GetOAuthTiktok(ctx context.Context, userID string) ([]db.OauthTiktok, error)
	CreateOAuthGoogle(ctx context.Context, params db.CreateOAuthGoogleParams) (db.OauthGoogle, error)
	CreateOAuthMeta(ctx context.Context, params db.CreateOAuthMetaParams) (db.OauthMetum, error)
	CreateOAuthTiktok(ctx context.Context, params db.CreateOAuthTiktokParams) (db.OauthTiktok, error)
	UpdateOAuthGoogle(ctx context.Context, params db.UpdateOAuthGoogleParams) (db.OauthGoogle, error)
	UpdateOAuthMeta(ctx context.Context, params db.UpdateOAuthMetaParams) (db.OauthMetum, error)
	UpdateOAuthTiktok(ctx context.Context, params db.UpdateOAuthTiktokParams) (db.OauthTiktok, error)
	DeleteOAuthGoogle(ctx context.Context, params db.DeleteOAuthGoogleParams) error
	DeleteOAuthMeta(ctx context.Context, params db.DeleteOAuthMetaParams) error
	DeleteOAuthTiktok(ctx context.Context, params db.DeleteOAuthTiktokParams) error

	UpsertUserBalance(ctx context.Context, params db.UpsertUserBalanceParams) (db.BalanceUserBalance, error)
}

type Middleware struct {
	Secret string
}

type User struct {
	ID   string
	Role string
}

// ClerkWebhookEvent represents the structure of the incoming webhook data from Clerk
type ClerkWebhookEvent struct {
	Data struct {
		EmailAddresses []struct {
			EmailAddress string `json:"email_address"`
		} `json:"email_addresses"`
		FirstName string `json:"first_name"`
		LastName  string `json:"last_name"`
		ID        string `json:"id"`
	} `json:"data"`
}

func New(db DB, jwtIssuer string) *Auth {
	return &Auth{
		db:        db,
		JWTIssuer: jwtIssuer,
	}
}

func (a *Auth) HandleRegistration(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "Failed to read request body", http.StatusInternalServerError)
		return
	}

	var event ClerkWebhookEvent
	if err := json.Unmarshal(body, &event); err != nil {
		http.Error(w, "Failed to parse webhook data", http.StatusBadRequest)
		return
	}

	log.Printf("\n\nEvent: %v\n\n", event.Data)
	log.Printf("\n\nEvent: %v\n\n", event.Data.FirstName)
	log.Printf("\n\nEvent: %v\n\n", event.Data.LastName)
	log.Printf("\n\nEvent: %v\n\n", event.Data.EmailAddresses)

	// Extract the required fields
	email := ""
	if len(event.Data.EmailAddresses) > 0 {
		email = event.Data.EmailAddresses[0].EmailAddress
	}
	firstName := event.Data.FirstName
	lastName := event.Data.LastName

	log.Printf("\n\nCreating user: %v %v %v\n\n", email, firstName, lastName)

	// create the user
	err = a.db.CreateCreator(r.Context(), db.CreateCreatorParams{
		ID:       event.Data.ID,
		Email:    email,
		FullName: firstName + " " + lastName,
	})
	if err != nil {
		log.Printf("\n\nFailed to create user: %v\n\n", err)
		http.Error(w, "Failed to create user", http.StatusInternalServerError)
		return
	}

	// create whatsapp entry
	_, err = a.db.CreateWhatsapp(r.Context(), db.CreateWhatsappParams{
		UserID:      event.Data.ID,
		Number:      "",
		CountryCode: "62",
		IsActive:    false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create whatsapp: %v\n\n", err)
	}

	// create email entry
	_, err = a.db.CreateEmail(r.Context(), db.CreateEmailParams{
		UserID:   event.Data.ID,
		Email:    email,
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create email: %v\n\n", err)
	}

	// create discord entry
	_, err = a.db.CreateDiscord(r.Context(), db.CreateDiscordParams{
		UserID:   event.Data.ID,
		Url:      "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create discord: %v\n\n", err)
	}

	// create IG entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "instagram",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create IG social link: %v\n\n", err)
	}

	// create linkedin entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "linkedin",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create LinkedIn social link: %v\n\n", err)
	}

	// create TikTok entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "tiktok",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create TikTok social link: %v\n\n", err)
	}

	// create youtube entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "youtube",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create Youtube social link: %v\n\n", err)
	}

	// create twitter entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "twitter",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create Twitter social link: %v\n\n", err)
	}

	// create personal website entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "personal_website",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create Personal Website social link: %v\n\n", err)
	}

	// create personal website 2 entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "personal_website_2",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create Personal Website 2 social link: %v\n\n", err)
	}

	// create personal website 3 entry
	err = a.db.CreateSocialLink(r.Context(), db.CreateSocialLinkParams{
		UserID:   event.Data.ID,
		Platform: "personal_website_3",
		Username: "",
		IsActive: false,
	})
	if err != nil {
		log.Printf("\n\nFailed to create Personal Website 3 social link: %v\n\n", err)
	}

	// generate randomized code based on user name
	suffixNumber := rand.Intn(9999) + 1 // generate random number between 1 - 9999

	// pad suffix number with 0s
	suffixNumberStr := fmt.Sprintf("%04d", suffixNumber)

	// prefix with first 3 letters of first name
	var namePrefix string
	if len(firstName) < 4 {
		namePrefix = firstName
	} else {
		namePrefix = firstName[:3]
	}
	referrerCode := fmt.Sprintf("%s%s", namePrefix, suffixNumberStr)

	// create referrer entry
	_, err = a.db.CreateReferrer(r.Context(), db.CreateReferrerParams{
		ID:            event.Data.ID,
		Code:          strings.ToUpper(referrerCode),
		LowercaseCode: strings.ToLower(referrerCode),
	})
	if err != nil {
		// TODO: if in rare cases that the referrer code is already taken, we should generate a new one
		// and try again
		suffixNumber := rand.Intn(9999) + 1 // generate random number between 1 - 9999

		// pad suffix number with 0s
		suffixNumberStr := fmt.Sprintf("%04d", suffixNumber)

		// prefix with first 3 letters of first name
		var namePrefix string
		if len(firstName) < 4 {
			namePrefix = firstName
		} else {
			namePrefix = firstName[:3]
		}
		referrerCode := fmt.Sprintf("%s%s", namePrefix, suffixNumberStr)

		// create referrer entry
		_, err = a.db.CreateReferrer(r.Context(), db.CreateReferrerParams{
			ID:            event.Data.ID,
			Code:          strings.ToUpper(referrerCode),
			LowercaseCode: strings.ToLower(referrerCode),
		})
		if err != nil {
			log.Printf("\n\nThis should NOT happen!! Failed to create referrer AGAIN: %v\n\n", err)
		}
	}

	// create service fees
	serviceFees := []db.CreateServiceFeeParams{
		{UserID: event.Data.ID, ProductType: db.ProductType("content"), FeeTaker: db.FeeTaker("supporter")},
		{UserID: event.Data.ID, ProductType: db.ProductType("qa"), FeeTaker: db.FeeTaker("supporter")},
		{UserID: event.Data.ID, ProductType: db.ProductType("fundraising"), FeeTaker: db.FeeTaker("supporter")},
		{UserID: event.Data.ID, ProductType: db.ProductType("tips"), FeeTaker: db.FeeTaker("supporter")},
		{UserID: event.Data.ID, ProductType: db.ProductType("calendar"), FeeTaker: db.FeeTaker("supporter")},
	}

	for _, fee := range serviceFees {
		err := a.db.CreateServiceFee(r.Context(), fee)
		if err != nil {
			log.Printf("Failed to create service fee for productType %s and feeTaker %s: %v\n", fee.ProductType, fee.FeeTaker, err)
		}
	}
	// create user profile
	username := strings.Split(email, "@")[0]

	// check if username is already taken
	_, err = a.db.GetUserProfileByUsername(r.Context(), dbtype.New(username).Text())
	if err != dbtype.ErrNoRows {
		log.Printf("\n\nUsername is already taken: %v\n\n", err)
	} else {
		err = a.db.CreateUserProfile(r.Context(), db.CreateUserProfileParams{
			UserID:   event.Data.ID,
			Username: dbtype.New(username).Text(),
		})
		if err != nil {
			log.Printf("\n\nFailed to create user profile: %v\n\n", err)
		}
	}

	// create user balance
	_, err = a.db.UpsertUserBalance(r.Context(), db.UpsertUserBalanceParams{
		UserID:         event.Data.ID,
		Amount:         0,
		IsWithdrawable: true,
	})
	if err != nil {
		log.Printf("\n\nFailed to create user balance: %v\n\n", err)
	}

	w.WriteHeader(http.StatusOK)
}

func (a *Auth) GetUser(ctx context.Context, id string) (db.OauthUser, error) {
	return a.db.GetOAuthUser(ctx, id)
}

func (a *Auth) CreateOAuthGoogle(ctx context.Context, userID string, accessToken string, expiresAt time.Time) (db.OauthGoogle, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.CreateOAuthGoogle(ctx, db.CreateOAuthGoogleParams{
		UserID:      userID,
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) CreateOAuthMeta(ctx context.Context, userID string, accessToken string, expiresAt time.Time) (db.OauthMetum, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.CreateOAuthMeta(ctx, db.CreateOAuthMetaParams{
		UserID:      userID,
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) CreateOAuthTiktok(ctx context.Context, userID string, accessToken string, expiresAt time.Time) (db.OauthTiktok, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.CreateOAuthTiktok(ctx, db.CreateOAuthTiktokParams{
		UserID:      userID,
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) UpdateOAuthGoogle(ctx context.Context, id string, accessToken string, expiresAt time.Time) (db.OauthGoogle, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.UpdateOAuthGoogle(ctx, db.UpdateOAuthGoogleParams{
		ID:          dbtype.New(id).UUID(),
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) UpdateOAuthMeta(ctx context.Context, id string, accessToken string, expiresAt time.Time) (db.OauthMetum, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.UpdateOAuthMeta(ctx, db.UpdateOAuthMetaParams{
		ID:          dbtype.New(id).UUID(),
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) UpdateOAuthTiktok(ctx context.Context, id string, accessToken string, expiresAt time.Time) (db.OauthTiktok, error) {
	expiresAtPG := pgtype.Timestamptz{
		Time:  expiresAt,
		Valid: true,
	}
	return a.db.UpdateOAuthTiktok(ctx, db.UpdateOAuthTiktokParams{
		ID:          dbtype.New(id).UUID(),
		AccessToken: accessToken,
		ExpiresAt:   expiresAtPG,
	})
}

func (a *Auth) DeleteOAuthGoogle(ctx context.Context, userID string, id string) error {
	return a.db.DeleteOAuthGoogle(ctx, db.DeleteOAuthGoogleParams{
		ID:     dbtype.New(id).UUID(),
		UserID: userID,
	})
}

func (a *Auth) DeleteOAuthMeta(ctx context.Context, userID string, id string) error {
	return a.db.DeleteOAuthMeta(ctx, db.DeleteOAuthMetaParams{
		ID:     dbtype.New(id).UUID(),
		UserID: userID,
	})
}

func (a *Auth) DeleteOAuthTiktok(ctx context.Context, userID string, id string) error {
	return a.db.DeleteOAuthTiktok(ctx, db.DeleteOAuthTiktokParams{
		ID:     dbtype.New(id).UUID(),
		UserID: userID,
	})
}

func (a *Auth) GetOAuthGoogle(ctx context.Context, userID string) ([]db.OauthGoogle, error) {
	return a.db.GetOAuthGoogle(ctx, userID)
}

func (a *Auth) GetOAuthMeta(ctx context.Context, userID string) ([]db.OauthMetum, error) {
	return a.db.GetOAuthMeta(ctx, userID)
}

func (a *Auth) GetOAuthTiktok(ctx context.Context, userID string) ([]db.OauthTiktok, error) {
	return a.db.GetOAuthTiktok(ctx, userID)
}
