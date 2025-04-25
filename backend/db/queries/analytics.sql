-- analytics
-- name: CreateStoreView :exec
INSERT INTO analytics.store_views ("storeID", "ipAddress", "userAgent", "creatorID")
VALUES ($1, $2, $3, $4);

-- name: CreateProductView :exec
INSERT INTO analytics.product_views ("productID", "ipAddress", "userAgent", "creatorID")
VALUES ($1, $2, $3, $4);

-- name: GetStoreViews :many
SELECT * FROM analytics.store_views
WHERE "creatorID" = $1;

-- name: GetProductViews :many
SELECT * FROM analytics.product_views
WHERE "creatorID" = $1;