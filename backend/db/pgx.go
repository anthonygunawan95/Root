package db

import (
	"context"

	pgx "github.com/jackc/pgx/v5"
)

// pgx has both a connection pool and a direct connection system, we support both.
type PGX interface {
	// basic query/exec.
	DBTX

	// can create a transaction.
	BeginTx(context.Context, pgx.TxOptions) (pgx.Tx, error)
}

func NewPGX[T any](conn PGX) *DB[T] {
	// handle commiting a transaction.
	commit := func(ctx context.Context, tx *DB[T]) error {
		// convert back into a pgx transaction.
		ptx := tx.Raw().(pgx.Tx)

		// commit the transaction.
		return ptx.Commit(ctx)
	}

	// handle rollingback a transaction.
	rollback := func(ctx context.Context, tx *DB[T]) error {
		// convert back into a pgx transaction.
		ptx := tx.Raw().(pgx.Tx)

		// rollback the transaction.
		return ptx.Rollback(ctx)
	}

	// create an empty database.
	db := new(DB[T])

	// handle creating a new transaction.
	begin := func(ctx context.Context, mode Mode) (T, error) {
		// fallback to read-only.
		am := pgx.ReadOnly

		if mode == ReadWrite {
			am = pgx.ReadWrite
		}

		// create a new transaction.
		tx, err := conn.BeginTx(ctx, pgx.TxOptions{
			AccessMode: am,
		})
		if err != nil {
			var tnil T
			return tnil, err
		}

		// wrap the transaction.
		return db.NewTX(tx), nil
	}

	// wrap the connection.
	*db = *NewDB(conn, begin, commit, rollback)

	return db
}
