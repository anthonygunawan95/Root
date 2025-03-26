-- name: CreatePaymentOrder :one
INSERT INTO payments.orders ("userID", "productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails")
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING "ID", "userID", "productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails";

-- name: UpdatePaymentOrderStatus :exec
UPDATE payments.orders
SET "paymentStatus" = $2
WHERE "ID" = $1;
