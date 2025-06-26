alter table "calendar"."availability" add column "availabilityJson" jsonb
 not null default jsonb_build_object();
