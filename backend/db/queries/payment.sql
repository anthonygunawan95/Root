-- name: CreatePaymentOrder :one
INSERT INTO payments.orders ("userID", "productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails", "paymentLink")
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING "ID", "userID", "productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails", "paymentLink";

-- name: UpdatePaymentOrderStatus :exec
UPDATE payments.orders
SET "paymentStatus" = $2
WHERE "ID" = $1;
