alter table "oauth"."users" add column "created_at" timestamptz
 null default now();
