alter table "store"."store_categories" alter column "others" drop not null;
alter table "store"."store_categories" add column "others" varchar;
