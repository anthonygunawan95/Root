alter table "balance"."user_balance" alter column "type" drop not null;
alter table "balance"."user_balance" add column "type" text;
