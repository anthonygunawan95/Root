alter table "balance"."user_balance" alter column "reference_id" drop not null;
alter table "balance"."user_balance" add column "reference_id" text;
