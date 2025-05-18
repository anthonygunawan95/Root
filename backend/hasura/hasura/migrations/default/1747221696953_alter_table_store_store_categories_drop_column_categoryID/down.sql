alter table "store"."store_categories" alter column "categoryID" drop not null;
alter table "store"."store_categories" add column "categoryID" uuid;
