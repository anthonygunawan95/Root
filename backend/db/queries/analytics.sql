-- analytics
-- name: CreateStoreView :exec
INSERT INTO analytics.store_views ("storeID", "ipAddress", "userAgent", "creatorID", "referrer", "city", "country", "viewedAt", "date", "region", "mixpanelDeviceID", "os", "browser", "screenHeight", "screenWidth", "device", "referringDomain", "url", "mpInsertID")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19);

-- name: GetStoreViews :many
SELECT * FROM analytics.store_views
WHERE "creatorID" = $1 
AND "viewedAt" >= $2 
AND "viewedAt" <= $3;

-- name: GetProductViews :many
SELECT * FROM analytics.product_views
WHERE "creatorID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3;

-- name: CreateProductView :exec
INSERT INTO analytics.product_views ("productID", "ipAddress", "userAgent", "referrer", "date", "creatorID", "viewedAt", "durationSeconds", "country", "city", "region", "mixpanelDeviceID", "os", "device", "browser", "screenHeight", "screenWidth", "referringDomain", "url", "mpInsertID", "productName", "productType")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22);

-- name: GetProductClicks :many
SELECT * FROM analytics.product_clicks
WHERE "creatorID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3;

-- name: CreateProductClick :exec
INSERT INTO analytics.product_clicks ("productID", "productName", "productType", "creatorID", "country", "city", "region", "mixpanelDeviceID", "os", "device", "browser", "screenHeight", "screenWidth", "referringDomain", "url", "mpInsertID", "viewedAt", "date")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18);

-- name: GetProductPurchases :many
SELECT * FROM analytics.product_purchases
WHERE "creatorID" = $1
AND "createdAt" >= $2
AND "createdAt" <= $3;

-- name: CreateProductPurchase :exec
INSERT INTO analytics.product_purchases ("productID", "productName", "productType", "creatorID", "country", "city", "region", "mixpanelDeviceID", "os", "device", "browser", "screenHeight", "screenWidth", "referringDomain", "url", "mpInsertID", "viewedAt", "date", "amount", "isFree")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20);

-- name: GetLastMixpanelExportJob :one
SELECT "ID", "timestamp"
FROM analytics.mixpanel_export_jobs 
ORDER BY "timestamp" DESC 
LIMIT 1;

-- name: CreateMixpanelExportJob :one
INSERT INTO analytics.mixpanel_export_jobs ("timestamp")
VALUES ($1)
RETURNING "ID", "timestamp";

-- name: UpdateMixpanelExportJob :exec
UPDATE analytics.mixpanel_export_jobs
SET "timestamp" = $1
WHERE "ID" = $2;