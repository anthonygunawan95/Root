alter table "payments"."withdrawals" alter column "bankAccount" drop not null;
alter table "payments"."withdrawals" add column "bankAccount" jsonb;
