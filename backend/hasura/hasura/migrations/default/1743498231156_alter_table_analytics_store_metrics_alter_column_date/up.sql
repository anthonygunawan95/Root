ALTER TABLE "analytics"."store_metrics" ALTER COLUMN "date" TYPE timestamptz;
alter table "analytics"."store_metrics" alter column "date" set default now();
alter table "analytics"."store_metrics" rename column "date" to "updatedAt";
