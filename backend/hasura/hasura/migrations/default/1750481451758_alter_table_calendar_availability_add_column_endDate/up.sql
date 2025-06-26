alter table "calendar"."availability" add column "endDate" timestamptz
 not null default now();
