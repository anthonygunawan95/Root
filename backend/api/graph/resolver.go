//go:generate go run github.com/99designs/gqlgen generate
package graph

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"runtime/debug"
	"strings"
	"time"

	"github.com/99designs/gqlgen/graphql"
	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/RootCreatorID/monorepo/backend/api/analytics"
	"github.com/RootCreatorID/monorepo/backend/api/auth"
	"github.com/RootCreatorID/monorepo/backend/api/calendar"
	"github.com/RootCreatorID/monorepo/backend/api/content"
	"github.com/RootCreatorID/monorepo/backend/api/fundraising"
	"github.com/RootCreatorID/monorepo/backend/api/link"
	"github.com/RootCreatorID/monorepo/backend/api/payment"
	"github.com/RootCreatorID/monorepo/backend/api/profile"
	"github.com/RootCreatorID/monorepo/backend/api/qna"
	"github.com/RootCreatorID/monorepo/backend/api/referrals"
	"github.com/RootCreatorID/monorepo/backend/api/social_link"
	"github.com/RootCreatorID/monorepo/backend/api/store"
	"github.com/RootCreatorID/monorepo/backend/api/tips"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/vektah/gqlparser/v2/gqlerror"
)

const TimeFormat = "2006-01-02T15:04:05"

type Resolver struct {
	store       *store.Store
	social      *social_link.SocialLink
	calendar    *calendar.Calendar
	content     *content.Content
	qna         *qna.QnA
	fundraising *fundraising.Fundraising
	tips        *tips.Tip
	payment     *payment.Payment
	analytics   *analytics.Analytics
	link        *link.Link
	profile     *profile.Profile
	referrals   *referrals.Referrals
	logger      *slog.Logger
	auth        *auth.Auth
	DB          *db.Queries
	ConnPool    *pgxpool.Pool
}

var (
	ErrAuthenticationRequired = errors.New("authentication required")
	ErrInternal               = errors.New("internal error")
)

var SafeErrors = []error{
	calendar.ErrCalendarIsNotAvailable,
}

func New(store *store.Store, social_link *social_link.SocialLink, calendar *calendar.Calendar, content *content.Content, qna *qna.QnA, fundraising *fundraising.Fundraising, tips *tips.Tip, payment *payment.Payment, analytics *analytics.Analytics, link *link.Link, auth *auth.Auth, profile *profile.Profile, referrals *referrals.Referrals, logger *slog.Logger, dbQueries *db.Queries, connPool *pgxpool.Pool) *handler.Server {
	srv := handler.NewDefaultServer(NewExecutableSchema(Config{
		Resolvers: &Resolver{store: store, social: social_link, calendar: calendar, content: content, qna: qna, fundraising: fundraising, tips: tips, payment: payment, analytics: analytics, link: link, auth: auth, profile: profile, referrals: referrals, logger: logger, DB: dbQueries, ConnPool: connPool},
	}))

	srv.AddTransport(&transport.MultipartForm{
		MaxMemory:     32 << 20, // 32MB
		MaxUploadSize: 50 << 20, // 50MB
	})

	srv.SetErrorPresenter(func(ctx context.Context, err error) *gqlerror.Error {
		hide := true

		// check if the error message is safe to return.
		for _, safeErr := range SafeErrors {
			if errors.Is(err, safeErr) {
				hide = false
				break
			}
		}

		logger.Error("error returned", "error", err, "hidden", hide)

		// hide the error message with a vague internal error.
		if hide {
			err = ErrInternal
		}

		return graphql.DefaultErrorPresenter(ctx, err)
	})

	srv.SetRecoverFunc(func(ctx context.Context, err any) error {
		stk := strings.Split(string(debug.Stack()), "\n")

		logger.Error("panic returned", "error", err, "stack", stk)

		// wrap the vauge message, default behavior would be to leak the panic message.
		return gqlerror.Wrap(ErrInternal)
	})

	return srv
}

func UUIDToString(uuid dbtype.UUID) string {
	return fmt.Sprintf("%x-%x-%x-%x-%x", uuid.Bytes[0:4], uuid.Bytes[4:6], uuid.Bytes[6:8], uuid.Bytes[8:10], uuid.Bytes[10:16])
}

func TimestampToString(value pgtype.Timestamptz) string {
	return value.Time.Format(time.RFC3339)
}

func OriginFromContext(ctx context.Context) string {
	if origin := ctx.Value("origin"); origin != nil {
		return origin.(string)
	}
	return ""
}

func IsValidDomain(origin string, allowedDomains []string) bool {
	for _, domain := range allowedDomains {
		if origin == domain {
			return true
		}
	}
	return false
}
