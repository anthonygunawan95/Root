-- analytics
-- name: CreateStoreView :exec
INSERT INTO analytics.store_views ("storeID", "ipAddress", "userAgent", "creatorID", "referrer", "city", "country", "viewedAt", "date", "region", "mixpanelDeviceID", "os", "browser", "screenHeight", "screenWidth", "device", "referringDomain", "url", "mpInsertID")
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19);

-- name: CreateProductView :exec
INSERT INTO analytics.product_views ("productID", "ipAddress", "userAgent", "creatorID")
VALUES ($1, $2, $3, $4);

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