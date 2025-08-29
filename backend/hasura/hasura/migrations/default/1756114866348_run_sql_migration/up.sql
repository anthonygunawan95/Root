ALTER TABLE store.products RENAME COLUMN "imageurls" TO "imageURLs";
UPDATE store.products
SET "imageURLs" = array_remove("imageURLs", '')
WHERE '' = ANY ("imageURLs");
