alter table "oauth"."users" alter column "ID" set default gen_random_uuid();
alter table "oauth"."users" alter column "ID" drop not null;
alter table "oauth"."users" add column "ID" uuid;
