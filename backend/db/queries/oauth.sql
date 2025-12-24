-- oauth
-- name: GetOAuthUser :one
SELECT *
FROM oauth.users
WHERE "ID" = $1;

-- name: CreateCreator :exec
INSERT INTO oauth.users ("ID", email, "fullName", "role")
VALUES ($1, $2, $3, 'creator');

-- name: UpdateCreator :exec
UPDATE oauth.users
SET "fullName" = $2, "phoneNumber" = $3
WHERE "ID" = $1;

-- name: GetOAuthMeta :many
SELECT *
FROM oauth.meta
WHERE "userID" = $1;

-- name: CreateOAuthMeta :one
INSERT INTO oauth.meta ("userID", "accessToken", "expiresAt")
VALUES ($1, $2, $3)
RETURNING *;

-- name: UpdateOAuthMeta :one
UPDATE oauth.meta
SET "accessToken" = $2, "expiresAt" = $3
WHERE "ID" = $1
RETURNING *;

-- name: DeleteOAuthMeta :exec
DELETE FROM oauth.meta
WHERE "ID" = $1 AND "userID" = $2;

-- name: GetOAuthTiktok :many
SELECT *
FROM oauth.tiktok
WHERE "userID" = $1;

-- name: CreateOAuthTiktok :one
INSERT INTO oauth.tiktok ("userID", "accessToken", "expiresAt")
VALUES ($1, $2, $3)
RETURNING *;

-- name: UpdateOAuthTiktok :one
UPDATE oauth.tiktok
SET "accessToken" = $2, "expiresAt" = $3
WHERE "ID" = $1
RETURNING *;

-- name: DeleteOAuthTiktok :exec
DELETE FROM oauth.tiktok
WHERE "ID" = $1 AND "userID" = $2;

-- name: GetOAuthGoogle :many
SELECT *
FROM oauth.google
WHERE "userID" = $1;

-- name: CreateOAuthGoogle :one
INSERT INTO oauth.google ("userID", "accessToken", "expiresAt")
VALUES ($1, $2, $3)
RETURNING *;

-- name: UpdateOAuthGoogle :one
UPDATE oauth.google
SET "accessToken" = $2, "expiresAt" = $3
WHERE "ID" = $1
RETURNING *;

-- name: DeleteOAuthGoogle :exec
DELETE FROM oauth.google
WHERE "ID" = $1 AND "userID" = $2;