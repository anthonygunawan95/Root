-- oauth
-- name: GetOAuthUser :one
SELECT *
FROM oauth.users
WHERE "ID" = $1;

-- name: CreateCreator :exec
INSERT INTO oauth.users ("ID", email, "fullName", "role")
VALUES ($1, $2, $3, 'creator');