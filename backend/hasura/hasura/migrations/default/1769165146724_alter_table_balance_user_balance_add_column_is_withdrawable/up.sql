alter table "balance"."user_balance" add column "is_withdrawable" boolean
 not null default 'TRUE';
