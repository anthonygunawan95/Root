alter table "analytics"."store_views" add column "date" date
 not null default now();
