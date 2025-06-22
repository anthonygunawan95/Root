-- name: CreatePaymentOrder :one
INSERT INTO payments.orders ("productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails", "productType", "creatorID", "userEmail")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *;

-- name: UpdatePaymentOrderStatus :exec
UPDATE payments.orders
SET "paymentStatus" = $2
WHERE "ID" = $1;

-- name: GetPaymentOrders :many
SELECT * FROM payments.orders
WHERE "creatorID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3;

-- name: GetAllPaymentOrders :many
SELECT * FROM payments.orders
WHERE "creatorID" = $1;

-- name: GetPaymentWithdrawals :many
SELECT * FROM payments.withdrawals
WHERE "userID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3;

-- name: GetAllPaymentWithdrawals :many
SELECT * FROM payments.withdrawals
WHERE "userID" = $1;