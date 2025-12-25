-- tips
-- name: GetTips :many
SELECT * FROM tips.tips
WHERE "creatorID" = $1;

-- name: CreateTip :exec
INSERT INTO tips.tips
    ("creatorID", "userEmail", "amount", "productID", "message", "youtubeURL", "isAnonymous", "paymentOrderID")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8);