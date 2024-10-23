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
	"github.com/darrenmuliawan/setia-monorepo/backend/api/store"
	"github.com/darrenmuliawan/setia-monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/vektah/gqlparser/v2/gqlerror"
)

type Resolver struct {
	store  *store.Store
	logger *slog.Logger
}

var (
	ErrAuthenticationRequired = errors.New("authentication required")
	ErrInternal               = errors.New("internal error")
)

var SafeErrors = []error{}

func New(store *store.Store, logger *slog.Logger) *handler.Server {
	srv := handler.NewDefaultServer(NewExecutableSchema(Config{
		Resolvers: &Resolver{store: store, logger: logger},
	}))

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
