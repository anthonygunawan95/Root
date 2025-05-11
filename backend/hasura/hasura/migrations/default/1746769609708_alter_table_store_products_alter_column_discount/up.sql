ALTER TABLE "store"."products" ALTER COLUMN "discount" drop default;
alter table "store"."products" alter column "discount" drop not null;
