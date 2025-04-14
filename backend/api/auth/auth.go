package auth

import (
	"context"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"strings"

	"github.com/darrenmuliawan/root-monorepo/backend/db"
	"github.com/darrenmuliawan/root-monorepo/backend/db/dbtype"
)

type Auth struct {
	db        DB
	JWTIssuer string
}

type DB interface {
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
	CreateCreator(ctx context.Context, params db.CreateCreatorParams) error
	CreateSocialLink(ctx context.Context, params db.CreateSocialLinkParams) error
	CreateUserProfile(ctx context.Context, params db.CreateUserProfileParams) error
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

	log.Printf("\n\nCreating user: %v\n\n", email, firstName, lastName)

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

	// create IG entry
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

	// create user profile
	username := strings.Split(email, "@")[0]
	err = a.db.CreateUserProfile(r.Context(), db.CreateUserProfileParams{
		UserID:   event.Data.ID,
		Username: dbtype.New(username).Text(),
	})
	if err != nil {
		log.Printf("\n\nFailed to create user profile: %v\n\n", err)
	}

	w.WriteHeader(http.StatusOK)
}

func (a *Auth) GetUser(ctx context.Context, id string) (db.OauthUser, error) {
	return a.db.GetOAuthUser(ctx, id)
}

// func ParseAuthorization(r *http.Request) (string, error) {
// 	// ensure the authorization header exists.
// 	hd := r.Header.Get("authorization")

// 	if hd == "" {
// 		return "", errors.New("request authorization header not found")
// 	}

// 	// ensure the token is a bearer token and it has a value.
// 	v, found := strings.CutPrefix(hd, "Bearer ")

// 	if !found {
// 		return "", errors.New("Bearer token not found in authorization header")
// 	}

// 	if v == "" {
// 		return "", errors.New("Bearer token cannot be empty")
// 	}

// 	return v, nil
// }

// func (m *Middleware) userID(r *http.Request) (string, string, error) {
// 	h, err := ParseAuthorization(r)
// 	if err != nil {
// 		return "", "", err
// 	}

// 	token, err := jwt.Parse(h, func(token *jwt.Token) (any, error) {
// 		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
// 			return "", fmt.Errorf("unexpected signing method: %s", token.Header["alg"])
// 		}

// 		return []byte(m.Secret), nil
// 	})
// 	if err != nil {
// 		return "", "", err
// 	}

// 	// ensure the token is valid.
// 	if !token.Valid {
// 		return "", "", errors.New("token is invalid")
// 	}

// 	// cast the claims to a `map`.
// 	cmp, ok := token.Claims.(jwt.MapClaims)
// 	if !ok {
// 		return "", "", errors.New("token has no claims")
// 	}

// 	// ensure the hasura claims are founds.
// 	hcms, ok := cmp["https://hasura.io/jwt/claims"]
// 	if !ok {
// 		return "", "", errors.New("token has no hasura claims")
// 	}

// 	// cast the hasura claims to a `map`.
// 	hmp, ok := hcms.(map[string]any)
// 	if !ok {
// 		return "", "", errors.New("hasura claims are invalid")
// 	}

// 	// ensure we have a hasura user ID.
// 	u, ok := hmp["x-hasura-user-id"]
// 	if !ok {
// 		return "", "", errors.New("token has no hasura user ID")
// 	}

// 	// cast the hasura user ID to a `string`.
// 	us, ok := u.(string)
// 	if !ok {
// 		return "", "", errors.New("hasura user ID is invalid")
// 	}

// 	// ensure we have the hasura role.
// 	rl, ok := hmp["x-hasura-default-role"]
// 	if !ok {
// 		return "", "", errors.New("token has no hasura role")
// 	}

// 	// cast the hasura role to a `string`.
// 	rls, ok := rl.(string)
// 	if !ok {
// 		return "", "", errors.New("hasura role is invalid")
// 	}

// 	return us, rls, nil
// }

// func (m *Middleware) mockUserID(r *http.Request) (string, string, error) {
// 	return "fca1c052-efeb-4dcb-8bed-942fa2130b26", "creator", nil
// }

// func (m *Middleware) Handler(next http.Handler) http.HandlerFunc {
// 	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
// 		// get the IP address
// 		ip := getIP(r)

// 		// include IP address in the context
// 		ctx := ContextWithIP(r.Context(), ip)

// 		// parse user
// 		// ID, role, err := m.userID(r)
// 		ID, role, err := m.mockUserID(r)
// 		if err == nil {
// 			u := &User{
// 				ID:   ID,
// 				Role: role,
// 			}

// 			// Create a context based on the request's ctx with an user
// 			// attached.
// 			ctx = ContextWithUser(ctx, u)
// 		}

// 		// Update the request context with the User when present.
// 		r = r.WithContext(ctx)

// 		next.ServeHTTP(w, r)
// 	})
// }

// func getIP(r *http.Request) string {
// 	// Check for X-Forwarded-For and X-Real-IP headers
// 	for _, h := range []string{"X-Forwarded-For", "X-Real-IP"} {
// 		addresses := strings.Split(r.Header.Get(h), ",")
// 		for _, addr := range addresses {
// 			ip := strings.TrimSpace(addr)
// 			if ip != "" {
// 				return ip
// 			}
// 		}
// 	}

// 	// If no headers are present, use RemoteAddr
// 	ip, _, err := net.SplitHostPort(r.RemoteAddr)
// 	if err != nil {
// 		return r.RemoteAddr // return as-is if SplitHostPort fails
// 	}
// 	return ip
// }
