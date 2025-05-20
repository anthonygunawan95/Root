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
