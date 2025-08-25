ALTER TABLE store.products ADD COLUMN imageurls text[] NOT NULL DEFAULT '{}';
UPDATE store.products SET imageurls = ARRAY["imageURL"] WHERE "imageURL" IS NOT NULL;
ALTER TABLE store.products DROP COLUMN "imageURL";
