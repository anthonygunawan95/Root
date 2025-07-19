ALTER TABLE store.products
DROP COLUMN description;

ALTER TABLE store.products
ADD COLUMN description jsonb;
