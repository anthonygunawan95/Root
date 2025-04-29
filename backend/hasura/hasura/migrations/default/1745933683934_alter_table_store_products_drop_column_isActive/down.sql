alter table "store"."products" alter column "isActive" set default true;
alter table "store"."products" alter column "isActive" drop not null;
alter table "store"."products" add column "isActive" bool;
