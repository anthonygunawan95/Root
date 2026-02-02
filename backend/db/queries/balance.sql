-- balance
-- name: GetUserBalance :one
SELECT *
FROM balance.user_balance
WHERE "user_id" = $1;

-- name: UpsertUserBalance :one
INSERT INTO balance.user_balance ("user_id", "amount", "is_withdrawable")
VALUES ($1, $2, $3)
ON CONFLICT ("user_id")
DO UPDATE SET "amount" = EXCLUDED."amount"
RETURNING *;

-- name: CreateBalanceHistory :one
INSERT INTO balance.balance_history ("user_id", "amount", "type", "transaction_type", "reference_id")
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: GetBalanceHistory :many
SELECT *
FROM balance.balance_history
WHERE "user_id" = $1;