-- analytics
-- name: CreateStoreView :exec
INSERT INTO analytics.store_views ("storeID", "ipAddress", "userAgent")
VALUES ($1, $2, $3);

-- name: CreateProductView :exec
INSERT INTO analytics.product_views ("productID", "ipAddress", "userAgent")
VALUES ($1, $2, $3);

-- name: GetStoreViews :many
SELECT * FROM analytics.store_views
WHERE "creatorID" = $1;

-- name: GetProductViews :many
SELECT * FROM analytics.product_views
WHERE "creatorID" = $1;