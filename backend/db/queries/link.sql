-- link
-- name: CreateLink :exec
INSERT INTO link.details ("productID", "url")
VALUES ($1, $2);

-- name: ClickLink :exec
INSERT INTO link.clicks ("linkID", "ipAddress", "userAgent", "creatorID")
VALUES ($1, $2, $3, $4);

-- name: UpdateLink :exec
UPDATE link.details
SET "url" = $2
WHERE "productID" = $1;

-- name: GetLink :one
SELECT * FROM link.details
WHERE "productID" = $1;
