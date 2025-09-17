-- profile
-- name: GetUserSocialLinks :many
SELECT *
FROM profile.social_links
WHERE "userID" = $1;

-- name: GetSocialLink :one
SELECT *
FROM profile.social_links
WHERE "ID" = $1;

-- name: CreateSocialLink :exec
INSERT INTO profile.social_links ("userID", "platform", "username", "url", "isVerified", "isActive")
VALUES ($1, $2, $3, $4, $5, $6);

-- name: UpdateSocialLink :exec
UPDATE profile.social_links
SET "username" = $2, "url" = $3, "isVerified" = $4, "isActive" = $5
WHERE "ID" = $1;

-- name: CreateServiceFee :exec
INSERT INTO profile.service_fees ("userID", "productType", "feeTaker")
VALUES ($1, $2, $3);

-- name: UpdateServiceFee :exec
UPDATE profile.service_fees
SET "productType" = $2, "feeTaker" = $3
WHERE "ID" = $1;

-- name: GetUserProfileByUsername :one
SELECT *
FROM profile.user_profiles
WHERE "username" = $1;

-- name: CreateUserProfile :exec
INSERT INTO profile.user_profiles ("userID", "username", "gender", "birthdate", "phoneNumber", "avatarURL", "website", "bio")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8);

-- name: UpdateUserAvatar :exec
UPDATE profile.user_profiles
SET "avatarURL" = $1
WHERE "userID" = $2;

-- name: CreateWhatsapp :one
INSERT INTO profile.whatsapp ("userID", "number", "countryCode", "isVerified", "label", "isActive")
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: UpdateWhatsapp :one
UPDATE profile.whatsapp
SET "number" = $2, "countryCode" = $3, "isVerified" = $4, "label" = $5, "isActive" = $6
WHERE "ID" = $1
RETURNING *;

-- name: CreateEmail :one
INSERT INTO profile.email ("userID", "email", "isVerified", "label", "isActive")
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: UpdateEmail :one
UPDATE profile.email
SET "email" = $2, "isVerified" = $3, "label" = $4, "isActive" = $5
WHERE "ID" = $1
RETURNING *;

-- name: CreateDiscord :one
INSERT INTO profile.discord ("userID", "url", "isVerified", "isActive", "label")
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: UpdateDiscord :one
UPDATE profile.discord
SET "url" = $2, "isVerified" = $3, "isActive" = $4, "label" = $5
WHERE "ID" = $1
RETURNING *;