alter table "store"."products" alter column "type" drop not null;
alter table "store"."products" add column "type" product_type;
