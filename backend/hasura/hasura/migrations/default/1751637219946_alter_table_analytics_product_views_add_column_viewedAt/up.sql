alter table "analytics"."product_views" add column "viewedAt" timestamptz
 null default now();
