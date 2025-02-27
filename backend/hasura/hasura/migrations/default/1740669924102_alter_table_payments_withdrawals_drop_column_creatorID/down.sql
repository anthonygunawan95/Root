alter table "payments"."withdrawals"
  add constraint "withdrawal_requests_creatorid_fkey"
  foreign key (creatorID)
  references "oauth"."users"
  (ID) on update no action on delete no action;
alter table "payments"."withdrawals" alter column "creatorID" drop not null;
alter table "payments"."withdrawals" add column "creatorID" uuid;
