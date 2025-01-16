-- content
-- name: GetPayPerViewContentByProductID :one
SELECT * 
FROM content.pay_per_view_content
WHERE "productID" = $1;

-- name: CreatePayPerViewContent :exec
INSERT INTO content.pay_per_view_content ("productID", "fileURL")
VALUES ($1, $2);

-- name: UpdatePayPerViewContent :exec
UPDATE content.pay_per_view_content
SET "fileURL" = $2
WHERE "productID" = $1;
