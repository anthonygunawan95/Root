alter table "analytics"."store_metrics" rename column "updatedAt" to "date";
ALTER TABLE "analytics"."store_metrics" ALTER COLUMN "date" drop default;
ALTER TABLE "analytics"."store_metrics" ALTER COLUMN "date" TYPE date;
