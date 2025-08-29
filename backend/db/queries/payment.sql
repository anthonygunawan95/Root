-- name: CreatePaymentOrder :one
INSERT INTO payments.orders ("productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails", "productType", "creatorID", "userEmail")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *;

-- name: UpdatePaymentOrderStatus :exec
UPDATE payments.orders
SET "paymentStatus" = $2
WHERE "ID" = $1;

-- name: UpdatePaymentOrderWithDetails :exec
UPDATE payments.orders
SET "paymentStatus" = $2, "paymentDetails" = $3
WHERE "ID" = $1;

-- name: GetPaymentOrderByID :one
SELECT * FROM payments.orders
WHERE "ID" = $1;

-- name: GetPaymentOrders :many
SELECT * FROM payments.orders
WHERE "creatorID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3
ORDER BY "createdAt" DESC;

-- name: GetAllPaymentOrders :many
SELECT * FROM payments.orders
WHERE "creatorID" = $1
ORDER BY "createdAt" DESC;

-- name: GetPaymentWithdrawals :many
SELECT * FROM payments.withdrawals
WHERE "userID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3
ORDER BY "createdAt" DESC;

-- name: GetAllPaymentWithdrawals :many
SELECT * FROM payments.withdrawals
WHERE "userID" = $1
ORDER BY "createdAt" DESC;

-- name: CreateBankAccount :one
INSERT INTO payments.bank_accounts ("userID", "accountNumber", "bankCode")
VALUES ($1, $2, $3)
RETURNING *;

-- name: GetBankAccounts :many
SELECT * FROM payments.bank_accounts
WHERE "userID" = $1;

-- name: GetBankAccount :one
SELECT * FROM payments.bank_accounts
WHERE "ID" = $1;

-- name: UpdateBankAccount :one
UPDATE payments.bank_accounts
SET "accountNumber" = $2, "bankCode" = $3
WHERE "ID" = $1
RETURNING *;

-- name: DeleteBankAccount :exec
DELETE FROM payments.bank_accounts
WHERE "ID" = $1;

-- name: CreateWithdrawal :one
INSERT INTO payments.withdrawals ("userID", "amount", "status", "bankAccountID")
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: UpdateWithdrawalStatus :one
UPDATE payments.withdrawals
SET "status" = $2
WHERE "ID" = $1
RETURNING *;