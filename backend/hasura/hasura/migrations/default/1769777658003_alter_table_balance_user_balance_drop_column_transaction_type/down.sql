alter table "balance"."user_balance" alter column "transaction_type" drop not null;
alter table "balance"."user_balance" add column "transaction_type" text;
