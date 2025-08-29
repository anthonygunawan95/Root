-- referrals
-- name: GetReferrerByCode :one
SELECT * FROM referrals.referrers WHERE "lowercaseCode" = lower($1);

-- name: CreateReferrer :one
INSERT INTO referrals.referrers ("ID", "code", "lowercaseCode") VALUES ($1, $2, lower($2)) RETURNING *;

-- name: CreateReferral :one
INSERT INTO referrals.referrals ("userID", "referrerID", "code", "percentageBips", "expiresAt") VALUES ($1, $2, $3, $4, $5) RETURNING *;

-- name: GetReferralByUserID :one
SELECT * FROM referrals.referrals WHERE "userID" = $1;

-- name: GetReferrerByUserID :one
SELECT * FROM referrals.referrers WHERE "ID" = $1;