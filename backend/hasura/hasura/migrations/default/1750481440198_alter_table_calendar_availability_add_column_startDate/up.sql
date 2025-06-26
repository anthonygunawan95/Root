alter table "calendar"."availability" add column "startDate" timestamptz
 not null default now();
