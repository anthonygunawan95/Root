module github.com/darrenmuliawan/setia-monorepo/backend/api

replace github.com/darrenmuliawan/setia-monorepo/backend/db => ../db

go 1.22.5

toolchain go1.22.8

require (
	github.com/99designs/gqlgen v0.17.55
	github.com/darrenmuliawan/setia-monorepo/backend/db v0.0.0-00010101000000-000000000000
	github.com/golang-jwt/jwt/v5 v5.2.1
	github.com/jackc/pgx/v5 v5.6.0
	github.com/linden/httplog v0.0.3
	github.com/rs/cors v1.11.1
	github.com/vektah/gqlparser/v2 v2.5.17
)

require (
	github.com/agnivade/levenshtein v1.1.1 // indirect
	github.com/google/uuid v1.6.0 // indirect
	github.com/gorilla/websocket v1.5.0 // indirect
	github.com/hashicorp/golang-lru/v2 v2.0.7 // indirect
	github.com/jackc/pgpassfile v1.0.0 // indirect
	github.com/jackc/pgservicefile v0.0.0-20221227161230-091c0ba34f0a // indirect
	github.com/jackc/puddle/v2 v2.2.1 // indirect
	github.com/mitchellh/mapstructure v1.5.0 // indirect
	github.com/sosodev/duration v1.3.1 // indirect
	github.com/sqlc-dev/sqlc v1.27.0 // indirect
	golang.org/x/crypto v0.23.0 // indirect
	golang.org/x/sync v0.8.0 // indirect
	golang.org/x/text v0.18.0 // indirect
)
