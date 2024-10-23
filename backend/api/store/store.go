package store

import (
	"log/slog"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
)

type Store struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]
}

func New(db DB, logger *slog.Logger) *Store {
	return &Store{
		db:     db,
		logger: logger,
	}
}
