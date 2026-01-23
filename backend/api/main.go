package main

import (
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"log"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/analytics"
	"github.com/RootCreatorID/monorepo/backend/api/auth"
	"github.com/RootCreatorID/monorepo/backend/api/calendar"
	"github.com/RootCreatorID/monorepo/backend/api/content"
	"github.com/RootCreatorID/monorepo/backend/api/fundraising"
	root_google "github.com/RootCreatorID/monorepo/backend/api/google"
	"github.com/RootCreatorID/monorepo/backend/api/graph"
	"github.com/RootCreatorID/monorepo/backend/api/link"
	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/api/payment"
	"github.com/RootCreatorID/monorepo/backend/api/profile"
	"github.com/RootCreatorID/monorepo/backend/api/qna"
	"github.com/RootCreatorID/monorepo/backend/api/referrals"
	"github.com/RootCreatorID/monorepo/backend/api/scheduler"
	"github.com/RootCreatorID/monorepo/backend/api/social_link"
	"github.com/RootCreatorID/monorepo/backend/api/store"
	"github.com/RootCreatorID/monorepo/backend/api/tips"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/linden/httplog"
	"github.com/robfig/cron/v3"
	"github.com/rs/cors"
)

var (
	// hasura.
	HasuraURL   string
	JWTSecret   string
	PostgresURL string

	// sendgrid
	SendgridSecret                          string
	SendgridOrderStatusTemplateID           string
	SendgridCreatorCalendarInviteTemplateID string
	SendgridCreatorOrderTemplateID          string
	SendgridContentOrderStatusTemplateID    string
	SendgridPaymentSuccessTemplateID        string
	SendgridPaymentFailureTemplateID        string
	SendgridWithdrawalOTPTemplateID         string

	// cloudflare R2
	CloudflareAccountID   string
	CloudflareAccessKey   string
	CloudflareSecretKey   string
	CloudflareBucketName  string
	CloudflarePublicR2URL string
	CloudflareZoneId      string
	CloudflareApiToken    string

	// google
	GoogleProjectID string
	GoogleCredKey   string

	// clerk
	ClerkIssuer string

	// port.
	Port int

	// logging.
	LogMode string

	// Xendit
	XenditApiKey      string
	XenditRedirectUrl string

	// Flip
	FlipBaseURL     string
	FlipAPIKey      string
	FlipToken       string
	FlipRedirectURL string

	// Viewer
	ViewerBaseURL string
)

// maskSecret masks sensitive values for logging, showing only first 4 and last 4 characters
func maskSecret(secret string) string {
	if secret == "" {
		return "<empty>"
	}
	if len(secret) <= 8 {
		return "****"
	}
	return secret[:4] + "****" + secret[len(secret)-4:]
}

func init() {
	// hasura.
	flag.StringVar(&HasuraURL, "hasura-url", "http://localhost:8080/v1/graphql", "our Hasura instance.")
	flag.StringVar(&PostgresURL, "postgres-url", "postgres://postgres:postgres@localhost:5433/postgres", "the database we store our users in.")
	flag.StringVar(&JWTSecret, "jwt-secret", "0f987876650b4a085e64594fae9219e7781b17506bec02489ad061fba8cb22db", "our JWT secret.")

	// google
	flag.StringVar(&GoogleProjectID, "google-project-id", "your-project-id", "Google project ID")
	flag.StringVar(&GoogleCredKey, "google-cred-key", "service-account-key", "Google service account key")

	// cloudflare R2
	flag.StringVar(&CloudflareAccountID, "cloudflare-account-id", "your-cloudflare-account-id", "Cloudflare account ID")
	flag.StringVar(&CloudflareAccessKey, "cloudflare-access-key", "your-cloudflare-access-key", "Cloudflare access key")
	flag.StringVar(&CloudflareSecretKey, "cloudflare-secret-key", "your-cloudflare-secret-key", "Cloudflare secret key")
	flag.StringVar(&CloudflareBucketName, "cloudflare-bucket-name", "your-cloudflare-bucket-name", "Cloudflare bucket name")
	flag.StringVar(&CloudflarePublicR2URL, "cloudflare-public-r2-url", "https://your-cloudflare-account-id.r2.cloudflarestorage.com", "Cloudflare public R2 URL")
	flag.StringVar(&CloudflareZoneId, "cloudflare-zone-id", "your-cloudflare-zone-id", "Cloudflare zone ID")
	flag.StringVar(&CloudflareApiToken, "cloudflare-api-token", "your-cloudflare-api-token", "Cloudflare API token")

	// sendgrid
	flag.StringVar(&SendgridSecret, "sendgrid-secret", "your-sendgrid-secret", "Sendgrid secret")
	flag.StringVar(&SendgridOrderStatusTemplateID, "sendgrid-order-status-template-id", "your-sendgrid-order-status-template-id", "Sendgrid order status template ID")
	flag.StringVar(&SendgridCreatorCalendarInviteTemplateID, "sendgrid-creator-calendar-invite-template-id", "your-sendgrid-creator-calendar-invite-template-id", "Sendgrid creator calendar invite template ID")
	flag.StringVar(&SendgridCreatorOrderTemplateID, "sendgrid-creator-order-template-id", "your-sendgrid-creator-order-template-id", "Sendgrid creator order template ID")
	flag.StringVar(&SendgridContentOrderStatusTemplateID, "sendgrid-content-order-status-template-id", "your-sendgrid-content-order-status-template-id", "Sendgrid content order status template ID")
	flag.StringVar(&SendgridPaymentSuccessTemplateID, "sendgrid-payment-success-template-id", "your-sendgrid-payment-success-template-id", "Sendgrid payment success template ID")
	flag.StringVar(&SendgridPaymentFailureTemplateID, "sendgrid-payment-failure-template-id", "your-sendgrid-payment-failure-template-id", "Sendgrid payment failure template ID")
	flag.StringVar(&SendgridWithdrawalOTPTemplateID, "sendgrid-withdrawal-otp-template-id", "d-773d8aa0944946da82a35e00687d0be5", "Sendgrid withdrawal OTP template ID")

	// clerk
	flag.StringVar(&ClerkIssuer, "clerk-issuer", "your-clerk-issuer", "Clerk issuer")

	// port.
	flag.IntVar(&Port, "port", 9999, "")

	// logging.
	flag.StringVar(&LogMode, "log-mode", "text", "either json or text")
	// xendit
	flag.StringVar(&XenditApiKey, "xendit-api-key", "your-xendit-api-key", "Xendit API Key")
	flag.StringVar(&XenditRedirectUrl, "xendit-redirect-url", "xendit-redirect-url", "Xendit Redirect URL")

	// flip
	flag.StringVar(&FlipBaseURL, "flip-base-url", "https://fm-dev-box.flip.id", "Flip Base URL")
	flag.StringVar(&FlipAPIKey, "flip-api-key", "your-flip-api-key", "Flip API Key")
	flag.StringVar(&FlipToken, "flip-token", "your-flip-token", "Flip Token")

	flag.Parse()

	log.SetFlags(0)
	log.SetPrefix("api: ")

	port := os.Getenv("PORT")

	if port != "" {
		var err error

		Port, err = strconv.Atoi(port)
		if err != nil {
			log.Fatal(err)
		}
	}
}

func main() {
	ctx := context.Background()

	// hasura
	HasuraURL = os.Getenv("HASURA_URL")
	if HasuraURL == "" {
		HasuraURL = "http://localhost:8080/v1/graphql"
	}

	PostgresURL = os.Getenv("POSTGRES_URL")
	if PostgresURL == "" {
		PostgresURL = "postgres://postgres:postgres@localhost:5433/postgres"
	}

	JWTSecret = os.Getenv("JWT_SECRET")
	if JWTSecret == "" {
		JWTSecret = "0f987876650b4a085e64594fae9219e7781b17506bec02489ad061fba8cb22db"
	}

	// google
	GoogleProjectID = os.Getenv("GOOGLE_PROJECT_ID")
	if GoogleProjectID == "" {
		GoogleProjectID = "your-project-id"
	}

	GoogleCredKey = os.Getenv("GOOGLE_CRED_KEY")
	if GoogleCredKey == "" {
		GoogleCredKey = "service-account-key"
	}

	// cloudflare R2
	CloudflareAccountID = os.Getenv("CLOUDFLARE_ACCOUNT_ID")
	if CloudflareAccountID == "" {
		CloudflareAccountID = "your-cloudflare-account-id"
	}

	CloudflareAccessKey = os.Getenv("CLOUDFLARE_ACCESS_KEY")
	if CloudflareAccessKey == "" {
		CloudflareAccessKey = "your-cloudflare-access-key"
	}

	CloudflareSecretKey = os.Getenv("CLOUDFLARE_SECRET_KEY")
	if CloudflareSecretKey == "" {
		CloudflareSecretKey = "your-cloudflare-secret-key"
	}

	CloudflareBucketName = os.Getenv("CLOUDFLARE_BUCKET_NAME")
	if CloudflareBucketName == "" {
		CloudflareBucketName = "your-cloudflare-bucket-name"
	}

	CloudflarePublicR2URL = os.Getenv("CLOUDFLARE_PUBLIC_R2_URL")
	if CloudflarePublicR2URL == "" {
		CloudflarePublicR2URL = "https://your-cloudflare-account-id.r2.cloudflarestorage.com"
	}

	CloudflareZoneId = os.Getenv("CLOUDFLARE_ZONE_ID")
	if CloudflareZoneId == "" {
		CloudflareZoneId = "your-cloudflare-zone-id"
	}

	CloudflareApiToken = os.Getenv("CLOUDFLARE_API_TOKEN")
	if CloudflareApiToken == "" {
		CloudflareApiToken = "your-cloudflare-api-token"
	}

	// sendgrid
	SendgridSecret = os.Getenv("SENDGRID_SECRET")
	if SendgridSecret == "" {
		SendgridSecret = "your-sendgrid-secret"
	}

	SendgridOrderStatusTemplateID = os.Getenv("SENDGRID_ORDER_STATUS_TEMPLATE_ID")
	if SendgridOrderStatusTemplateID == "" {
		SendgridOrderStatusTemplateID = "your-sendgrid-order-status-template-id"
	}

	SendgridCreatorCalendarInviteTemplateID = os.Getenv("SENDGRID_CREATOR_CALENDAR_INVITE_TEMPLATE_ID")
	if SendgridCreatorCalendarInviteTemplateID == "" {
		SendgridCreatorCalendarInviteTemplateID = "your-sendgrid-creator-calendar-invite-template-id"
	}

	SendgridCreatorOrderTemplateID = os.Getenv("SENDGRID_CREATOR_ORDER_TEMPLATE_ID")
	if SendgridCreatorOrderTemplateID == "" {
		SendgridCreatorOrderTemplateID = "your-sendgrid-creator-order-template-id"
	}

	SendgridContentOrderStatusTemplateID = os.Getenv("SENDGRID_CONTENT_ORDER_STATUS_TEMPLATE_ID")
	if SendgridContentOrderStatusTemplateID == "" {
		SendgridContentOrderStatusTemplateID = "your-sendgrid-content-order-status-template-id"
	}

	SendgridPaymentSuccessTemplateID = os.Getenv("SENDGRID_PAYMENT_SUCCESS_TEMPLATE_ID")
	if SendgridPaymentSuccessTemplateID == "" {
		SendgridPaymentSuccessTemplateID = "your-sendgrid-payment-success-template-id"
	}

	SendgridPaymentFailureTemplateID = os.Getenv("SENDGRID_PAYMENT_FAILURE_TEMPLATE_ID")
	if SendgridPaymentFailureTemplateID == "" {
		SendgridPaymentFailureTemplateID = "your-sendgrid-payment-failure-template-id"
	}

	SendgridWithdrawalOTPTemplateID = os.Getenv("SENDGRID_WITHDRAWAL_OTP_TEMPLATE_ID")
	if SendgridWithdrawalOTPTemplateID == "" {
		SendgridWithdrawalOTPTemplateID = "d-773d8aa0944946da82a35e00687d0be5"
	}

	// clerk
	ClerkIssuer = os.Getenv("CLERK_ISSUER")
	if ClerkIssuer == "" {
		ClerkIssuer = "your-clerk-issuer"
	}

	// xendit
	XenditApiKey = os.Getenv("XENDIT_API_KEY")
	if XenditApiKey == "" {
		XenditApiKey = "your-xendit-api-key"
	}

	XenditRedirectUrl = os.Getenv("XENDIT_REDIRECT_URL")
	if XenditRedirectUrl == "" {
		XenditRedirectUrl = "xendit-redirect-url"
	}

	// flip
	FlipBaseURL = os.Getenv("FLIP_BASE_URL")
	if FlipBaseURL == "" {
		FlipBaseURL = "https://fm-dev-box.flip.id"
	}

	FlipAPIKey = os.Getenv("FLIP_API_KEY")
	if FlipAPIKey == "" {
		FlipAPIKey = "your-flip-api-key"
	}

	FlipToken = os.Getenv("FLIP_TOKEN")
	if FlipToken == "" {
		FlipToken = "your-flip-callback-token"
	}

	FlipRedirectURL = os.Getenv("FLIP_REDIRECT_URL")
	if FlipRedirectURL == "" {
		FlipRedirectURL = "https://store.rootnow.online"
	}

	// viewer
	ViewerBaseURL = os.Getenv("VIEWER_BASE_URL")
	if ViewerBaseURL == "" {
		ViewerBaseURL = "https://viewer.rootnow.online"
	}

	// Print all configuration values in local environment
	if os.Getenv("ENVIRONMENT") == "local" {
		fmt.Println("=== CONFIGURATION VALUES (LOCAL ENVIRONMENT) ===")
		fmt.Printf("HASURA_URL: %s\n", HasuraURL)
		fmt.Printf("POSTGRES_URL: %s\n", PostgresURL)
		fmt.Printf("JWT_SECRET: %s\n", maskSecret(JWTSecret))
		fmt.Printf("GOOGLE_PROJECT_ID: %s\n", GoogleProjectID)
		fmt.Printf("GOOGLE_CRED_KEY: %s\n", GoogleCredKey)
		fmt.Printf("SENDGRID_SECRET: %s\n", maskSecret(SendgridSecret))
		fmt.Printf("SENDGRID_PAYMENT_SUCCESS_TEMPLATE_ID: %s\n", SendgridPaymentSuccessTemplateID)
		fmt.Printf("SENDGRID_PAYMENT_FAILURE_TEMPLATE_ID: %s\n", SendgridPaymentFailureTemplateID)
		fmt.Printf("SENDGRID_WITHDRAWAL_OTP_TEMPLATE_ID: %s\n", SendgridWithdrawalOTPTemplateID)
		fmt.Printf("CLOUDFLARE_ACCOUNT_ID: %s\n", CloudflareAccountID)
		fmt.Printf("CLOUDFLARE_SECRET_KEY: %s\n", maskSecret(CloudflareSecretKey))
		fmt.Printf("CLOUDFLARE_BUCKET_NAME: %s\n", CloudflareBucketName)
		fmt.Printf("CLOUDFLARE_PUBLIC_R2_URL: %s\n", CloudflarePublicR2URL)
		fmt.Printf("CLERK_ISSUER: %s\n", ClerkIssuer)
		fmt.Printf("XENDIT_API_KEY: %s\n", maskSecret(XenditApiKey))
		fmt.Printf("XENDIT_REDIRECT_URL: %s\n", XenditRedirectUrl)
		fmt.Printf("FLIP_BASE_URL: %s\n", FlipBaseURL)
		fmt.Printf("FLIP_API_KEY: %s\n", maskSecret(FlipAPIKey))
		fmt.Printf("FLIP_TOKEN: %s\n", maskSecret(FlipToken))
		fmt.Printf("FLIP_REDIRECT_URL: %s\n", FlipRedirectURL)
		fmt.Printf("VIEWER_BASE_URL: %s\n", ViewerBaseURL)
		fmt.Println("=================================================")
		fmt.Println()
	}

	pool, err := pgxpool.New(ctx, PostgresURL)
	if err != nil {
		log.Fatal(err)
	}

	queries := db.New(pool)

	// Initialize router
	mux := http.NewServeMux()

	// Add ping
	mux.HandleFunc("/ping", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("pong"))
	})

	var sh slog.Handler

	// create the log handler.
	if LogMode == "json" {
		// use JSON formatted logging.
		sh = slog.NewJSONHandler(os.Stderr, &slog.HandlerOptions{})
	} else {
		// fallback to text formatted logging.
		sh = slog.NewTextHandler(os.Stderr, &slog.HandlerOptions{})
	}

	// create a new logger.
	sl := slog.New(sh)

	// clerk
	jwksURL := fmt.Sprintf("%s/.well-known/jwks.json", ClerkIssuer)

	// create JWK cache
	auth := auth.New(db.NewPGX[auth.DB](pool), ClerkIssuer)
	jwkCache := auth.NewJWKCache(jwksURL, 12*time.Hour)

	// google
	g := root_google.New(db.NewPGX[root_google.DB](pool), GoogleProjectID, GoogleCredKey, sl)
	err = g.Init(ctx)
	if err != nil {
		log.Fatal(err)
	}

	// mailer
	sg := mailer.NewSendgrid(SendgridSecret)

	// analytics
	a := analytics.New(db.NewPGX[analytics.DB](pool), sl)

	// calendar
	c := calendar.New(db.NewPGX[calendar.DB](pool), g, sg, SendgridOrderStatusTemplateID, SendgridCreatorCalendarInviteTemplateID, sl)

	// content
	cn := content.New(db.NewPGX[content.DB](pool), CloudflareAccountID, CloudflareAccessKey, CloudflareSecretKey, CloudflareBucketName, CloudflarePublicR2URL, CloudflareZoneId, CloudflareApiToken, sg, SendgridCreatorOrderTemplateID, SendgridContentOrderStatusTemplateID, sl, ClerkIssuer)
	mux.HandleFunc("/api/content/upload", cn.HandleUpload)
	mux.HandleFunc("/api/images/upload", cn.HandleUploadImage)
	mux.HandleFunc("/api/avatar/upload", cn.HandleUploadAvatar)
	mux.HandleFunc("/api/rte/upload", cn.HandleUploadRTEImage)

	// store
	s := store.New(db.NewPGX[store.DB](pool), sl)

	// social link
	soc := social_link.New(db.NewPGX[social_link.DB](pool), sl)

	// QnA
	qa := qna.New(db.NewPGX[qna.DB](pool), sg, sl)

	// fundraising
	f := fundraising.New(db.NewPGX[fundraising.DB](pool), sg, sl)

	// tips
	t := tips.New(db.NewPGX[tips.DB](pool), sg, sl)

	// payment - using new layered architecture
	paymentConfig := payment.PaymentConfig{
		FlipBaseURL:                      FlipBaseURL,
		FlipAPIKey:                       FlipAPIKey,
		FlipToken:                        FlipToken,
		FlipRedirectURL:                  FlipRedirectURL,
		SendgridPaymentSuccessTemplateID: SendgridPaymentSuccessTemplateID,
		SendgridPaymentFailureTemplateID: SendgridPaymentFailureTemplateID,
		ViewerBaseURL:                    ViewerBaseURL,
	}

	// http client should be created once and reused across all modules
	httpClient := &http.Client{Timeout: 30 * time.Second}
	p, paymentHandler := payment.NewPaymentComponents(db.NewPGX[payment.DB](pool), s, httpClient, sg, sl, nil, "", &paymentConfig, SendgridWithdrawalOTPTemplateID, f, c, qa, t)

	// link
	l := link.New(db.NewPGX[link.DB](pool), sl)

	// profile
	profile := profile.New(db.NewPGX[profile.DB](pool), sl)

	// referrals
	r := referrals.New(db.NewPGX[referrals.DB](pool), sl)

	// register the graphQL handler
	srv := graph.New(
		s,
		soc,
		c,
		cn,
		qa,
		f,
		t,
		p,
		a,
		l,
		auth,
		profile,
		r,
		sl.WithGroup("graphQL"),
		queries,
		pool,
	)

	http.Handle("/query", srv)

	// Xendit
	// Secret needs to be set in the environment variables
	// xc := xendit.NewClient(XenditApiKey)
	// p := payment.New(db.NewPGX[payment.DB](pool), sg, sl, xc, XenditRedirectUrl)

	// mux.HandleFunc("/api/create-payment", p.CreatePayment)
	// mux.HandleFunc("/api/payment-callback", p.UpdatePaymentOrderStatus)

	mux.Handle("/graphql", HeadersMiddleware(auth.AuthMiddleware(srv, jwkCache)))

	// Payment API endpoints
	mux.HandleFunc("/api/payment/create", paymentHandler.CreatePayment)
	mux.HandleFunc("/api/payment/callback", paymentHandler.PaymentCallback)
	mux.HandleFunc("/api/disbursement/callback", paymentHandler.DisbursementCallback)
	mux.HandleFunc("/api/banks-list", p.GetFlipBanksRaw())
	mux.HandleFunc("/api/account-inquiry", p.InquireAccount())
	mux.HandleFunc("/api/account-inquiry/status", p.InquireAccountStatus())
	mux.HandleFunc("/api/account-inquiry/callback", p.InquireAccountCallback())

	_ = httplog.NewLogger(sl)

	log.Printf("listening on :%d\n", Port)

	middleware := cors.New(cors.Options{
		// allow every origin.
		AllowOriginFunc: func(origin string) bool {
			return true
		},
		// make sure the `Authorization` is kept.
		AllowCredentials: true,
		// allow all headers.
		AllowedHeaders: []string{"*"},
		// AllowedOrigins: []string{"https://setia-store.pages.dev"},
		AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
	})

	// webhooks
	mux.HandleFunc("/webhooks/clerk/registration", auth.HandleRegistration)

	// ip
	mux.HandleFunc("/ip", func(w http.ResponseWriter, r *http.Request) {
		// generate random uuid for sessionID
		ip := getIP(r)
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(ip))
	})

	// tracking
	mux.HandleFunc("/track/link", func(w http.ResponseWriter, r *http.Request) {
		// get slug from body
		var body struct {
			ProductID string `json:"productID"`
		}
		err := json.NewDecoder(r.Body).Decode(&body)
		if err != nil {
			w.WriteHeader(http.StatusTooManyRequests)
			w.Write([]byte(err.Error()))
			return
		}

		// create analytics entry
		err = l.ClickLink(ctx, getIP(r), getUserAgent(r), body.ProductID)
		if err != nil {
			w.WriteHeader(http.StatusTooManyRequests)
			w.Write([]byte(err.Error()))
			return
		}

		// return ok
		w.WriteHeader(http.StatusOK)
		w.Write([]byte("ok"))
	})
	//Test agun

	// cron
	jobs := scheduler.New(ctx, qa, f, c) // qa is your QnA instance

	GracefulShutdown(jobs.Cron)

	err = http.ListenAndServe(fmt.Sprintf(":%d", Port), middleware.Handler(mux))
	if err != nil {
		log.Fatal(err)
	}

}

func GracefulShutdown(c *cron.Cron) {
	go func() {
		sigCh := make(chan os.Signal, 1)
		signal.Notify(sigCh, os.Interrupt)
		<-sigCh
		log.Println("Shutting down...")
		if c != nil {
			c.Stop()
		}
		os.Exit(0)
	}()
}

func getIP(r *http.Request) string {
	// Check for X-Forwarded-For header first (for clients behind proxy/load balancer)
	forwardedFor := r.Header.Get("X-Forwarded-For")
	if forwardedFor != "" {
		// The first IP in the list is the client's IP
		ips := strings.Split(forwardedFor, ",")
		return strings.TrimSpace(ips[0])
	}

	// Check for X-Real-IP header (often set by Nginx)
	realIP := r.Header.Get("X-Real-IP")
	if realIP != "" {
		return realIP
	}

	// Fall back to RemoteAddr if headers aren't present
	// RemoteAddr is in the format "IP:port", so we need to split it
	ip, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		// If SplitHostPort fails, return the whole RemoteAddr
		return r.RemoteAddr
	}

	return ip
}

func HeadersMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()

		// Add headers to context
		ctx = context.WithValue(ctx, "origin", r.Header.Get("X-Forwarded-Origin"))

		// Pass the modified context
		r = r.WithContext(ctx)
		next.ServeHTTP(w, r)
	})
}

func getOriginatingURL(r *http.Request) string {
	// Check the Referer header
	referer := r.Header.Get("Referer")
	if referer != "" {
		return referer
	}

	// If Referer is not available, try Origin header
	// (Origin doesn't include path, only scheme+host)
	origin := r.Header.Get("Origin")
	if origin != "" {
		return origin
	}

	// Neither header is available
	return "Unknown origin"
}

func getUserAgent(r *http.Request) string {
	userAgent := r.Header.Get("User-Agent")

	// TODO: use https://github.com/mssola/useragent to validate which user agent is valid

	return userAgent
}
