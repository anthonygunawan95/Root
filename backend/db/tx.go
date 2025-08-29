package db

//go:generate pg_dump postgres://postgres:postgres@localhost:5432/postgres --schema-only --file schema.sql
//go:generate sqlc generate

import (
	"context"
	"errors"
)

var (
	ErrDriverDB = errors.New("wrong driver: expected database but got transaction")
	ErrDriverTX = errors.New("wrong driver: expected transaction but got database")
)

type Mode int

const (
	ReadWrite Mode = iota
	Read
)

type TxCreator[T any] interface {
	Begin(context.Context, Mode) (T, error)
	Commit(context.Context) error
	Rollback(context.Context) error

	Update(ctx context.Context, fn func(tx T) error) error
}

type Begin[T any] func(context.Context, Mode) (T, error)
type Commit[T any] func(context.Context, *DB[T]) error
type Rollback[T any] func(context.Context, *DB[T]) error

type DB[T any] struct {
	tx bool

	*Queries

	begin    Begin[T]
	commit   Commit[T]
	rollback Rollback[T]
}

func (db *DB[T]) Begin(ctx context.Context, mode Mode) (T, error) {
	if db.tx {
		var zero T
		return zero, ErrDriverDB
	}

	return db.begin(ctx, mode)
}

func (db *DB[T]) Commit(ctx context.Context) error {
	if !db.tx {
		return ErrDriverTX
	}

	return db.commit(ctx, db)
}

func (db *DB[T]) Rollback(ctx context.Context) error {
	if !db.tx {
		return ErrDriverTX
	}

	return db.rollback(ctx, db)
}

func (db *DB[T]) Raw() DBTX {
	return db.Queries.db
}

func (db *DB[T]) NewTX(dbtx DBTX) T {
	// create the transaction.
	tx := &DB[T]{
		tx:      true,
		Queries: New(dbtx),

		begin:    db.begin,
		commit:   db.commit,
		rollback: db.rollback,
	}

	// cast the transaction to fit the type constraint.
	return any(tx).(T)
}

func (db *DB[T]) Update(ctx context.Context, fn func(tx T) error) error {
	tx, err := db.Begin(ctx, ReadWrite)
	if err != nil {
		return err
	}

	// HACK: convert to a transaction creator.
	c := any(tx).(TxCreator[T])

	defer c.Rollback(ctx)

	err = fn(tx)
	if err != nil {
		return err
	}

	return c.Commit(ctx)
}

func NewDB[T any](db DBTX, begin Begin[T], commit Commit[T], rollback Rollback[T]) *DB[T] {
	return &DB[T]{
		tx: false,

		Queries: New(db),

		begin:    begin,
		commit:   commit,
		rollback: rollback,
	}
}
