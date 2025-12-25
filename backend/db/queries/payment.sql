-- name: CreatePaymentOrder :one
INSERT INTO payments.orders ("productID", "amount", "paymentProvider", "paymentStatus", "paymentDetails", "productType", "creatorID", "userEmail", "metadata")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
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
INSERT INTO payments.bank_accounts ("userID", "accountNumber", "bankCode", "accountHolder")
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: GetBankAccounts :many
SELECT * FROM payments.bank_accounts
WHERE "userID" = $1;

-- name: GetBankAccount :one
SELECT * FROM payments.bank_accounts
WHERE "ID" = $1;

-- name: UpdateBankAccount :one
UPDATE payments.bank_accounts
SET "accountNumber" = $2, "bankCode" = $3, "accountHolder" = $4
WHERE "ID" = $1
RETURNING *;

-- name: DeleteBankAccount :exec
DELETE FROM payments.bank_accounts
WHERE "ID" = $1;

-- name: GetWithdrawal :one
SELECT * FROM payments.withdrawals
WHERE "ID" = $1;

-- name: CreateWithdrawal :one
INSERT INTO payments.withdrawals ("userID", "amount", "status", "bankAccountID")
VALUES ($1, $2, $3, $4)
RETURNING *;

-- name: UpdateWithdrawalStatus :one
UPDATE payments.withdrawals
SET "status" = $2, "reason" = $3
WHERE "ID" = $1
RETURNING *;

-- name: UpdateWithdrawalRawCallback :one
UPDATE payments.withdrawals
SET "rawCallback" = $2
WHERE "ID" = $1
RETURNING *;

-- name: CreateWithdrawalOTP :one
INSERT INTO payments.otps ("userID", "withdrawalRequestID", "otpHash", "isUsed", "attemptCount", "deliveryMethod", "expiresAt")
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: GetWithdrawalOTP :one
SELECT * FROM payments.otps
WHERE "withdrawalRequestID" = $1;

-- name: IncrementWithdrawalOTPAttempt :one
UPDATE payments.otps
SET "attemptCount" = "attemptCount" + 1
WHERE "ID" = $1
RETURNING *;

-- name: MarkWithdrawalOTPUsed :one
UPDATE payments.otps
SET "isUsed" = TRUE
WHERE "ID" = $1
RETURNING *;

-- name: UpdateWithdrawalOTPForResend :one
UPDATE payments.otps
SET
  "otpHash"        = $3,
  "isUsed"         = false,
  "attemptCount"   = 0,
  "deliveryMethod" = $4,
  "createdAt"      = now(),
  "expiresAt"      = $5
WHERE "userID" = $1
  AND "withdrawalRequestID" = $2
RETURNING *;

-- name: CreateAccountInquiry :one
INSERT INTO payments.account_inquiries (
  inquiry_key, bank_code, account_number, status,
  account_holder, is_virtual_account, message, raw, "userID"
) VALUES (
  $1, $2, $3, $4,
  $5, $6, $7, $8, $9
)
RETURNING *;

-- name: UpdateAccountInquiryByKey :one
UPDATE payments.account_inquiries
SET
  status = COALESCE($2, status),
  account_holder = COALESCE($3, account_holder),
  is_virtual_account = COALESCE($4, is_virtual_account),
  message = COALESCE($5, message),
  raw = COALESCE($6, raw),
  updated_at = now()
WHERE inquiry_key = $1
RETURNING *;

-- name: GetAccountInquiryByKey :one
SELECT *
FROM payments.account_inquiries
WHERE inquiry_key = $1
LIMIT 1;