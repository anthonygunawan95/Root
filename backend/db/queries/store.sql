-- store
-- name: GetStore :one
SELECT * FROM store.stores WHERE "slug" = $1;

-- name: GetStoreByID :one
SELECT * FROM store.stores WHERE "ID" = $1;

-- name: GetStoreByCreatorID :one
SELECT * FROM store.stores WHERE "creatorID" = $1;

-- name: GetStoreBySlug :one
SELECT * FROM store.stores WHERE "slug" = $1;

-- name: UpdateStore :exec
UPDATE store.stores
SET "name" = $2, "description" = $3, "slug" = $4, "isActive" = $5, "thankyouMessage" = $6, "tagline" = $7
WHERE "ID" = $1;

-- name: CreateStore :one
INSERT INTO store.stores
    ("creatorID", name, description, slug, settings)
VALUES
    ($1, $2, $3, $4, $5)
RETURNING *;

-- name: AddStoreCategory :exec
INSERT INTO store.store_categories
    ("storeID", "category")
VALUES
    ($1, $2);

-- name: CleanStoreCategories :exec
DELETE FROM store.store_categories WHERE "storeID" = $1;

-- name: GetCategories :many
SELECT * FROM store.categories;

-- name: GetStoreCategories :many
SELECT * FROM store.store_categories WHERE "storeID" = $1;

-- name: GetProducts :many
SELECT * FROM store.products WHERE "storeID" = $1;

-- name: GetProduct :one
SELECT * FROM store.products WHERE "ID" = $1;

-- name: CreateProduct :one
INSERT INTO store.products
    ("storeID", name, "shortDescription", description, price, type, metadata, status, "ctaText", "ctaEnabled", "publishedAt", discount)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
RETURNING *;

-- name: UpdateProduct :one
UPDATE store.products
SET name = $2, "shortDescription" = $3, description = $4, price = $5, metadata = $6, status = $7, "ctaText" = $8, "ctaEnabled" = $9, "publishedAt" = $10, discount = $11
WHERE "ID" = $1
RETURNING *;

-- name: UpdateProductStatus :exec
UPDATE store.products
SET status = $2, "publishedAt" = $3
WHERE "ID" = $1;


-- name: UpdateProductImageURLs :exec
UPDATE store.products
SET "imageURLs" = $2
WHERE "ID" = $1;


-- name: GetStoreProductTypeExistence :one
SELECT
  EXISTS (
    SELECT 1
    FROM store.products p
    JOIN store.stores s ON p."storeID" = s."ID"
    WHERE p."storeID" = $1
      AND p."type" = 'qa'
      AND p."status" = 'active'
  ) AS "isQnaExist",
  EXISTS (
    SELECT 1
    FROM store.products p
    JOIN store.stores s ON p."storeID" = s."ID"
    WHERE p."storeID" = $1
      AND p."type" = 'calendar'
      AND p."status" = 'active'
  ) AS "isCalendarExist",
  EXISTS (
    SELECT 1
    FROM store.products p
    JOIN store.stores s ON p."storeID" = s."ID"
    WHERE p."storeID" = $1
      AND p."type" = 'tips'
      AND p."status" = 'active'
  ) AS "isTipsExist";


-- name: DeleteProduct :exec
DELETE FROM store.products WHERE "ID" = $1;

-- name: GetCreatorProductTips :many
SELECT * FROM store.products WHERE "type" = 'tip' AND "storeID" = $1;

-- name: UpdateTheme :exec
UPDATE store.stores
SET "themeID" = $2
WHERE "ID" = $1;