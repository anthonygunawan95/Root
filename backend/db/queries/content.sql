-- content
-- name: GetPayPerViewContentByProductID :one
SELECT * 
FROM content.pay_per_view_content
WHERE "productID" = $1;

-- name: CreatePayPerViewContent :exec
INSERT INTO content.pay_per_view_content ("productID", "fileURL", "stock")
VALUES ($1, $2, $3);

-- name: UpdatePayPerViewContent :exec
UPDATE content.pay_per_view_content
SET "fileURL" = $2, "stock" = $3
WHERE "productID" = $1;

-- name: DecrementPayPerViewStock :one
UPDATE content.pay_per_view_content
SET "stock" = CASE
                WHEN "stock" IS NULL THEN NULL        -- unlimited: no-op
                WHEN "stock" > 0 THEN "stock" - 1     -- decrement
                ELSE 0                                 -- already 0
              END
WHERE "productID" = $1
RETURNING "stock";