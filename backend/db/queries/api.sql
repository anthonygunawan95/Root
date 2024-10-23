-- api
-- name: GetOAuthUser :one
SELECT *
FROM oauth.users
WHERE "ID" = $1;