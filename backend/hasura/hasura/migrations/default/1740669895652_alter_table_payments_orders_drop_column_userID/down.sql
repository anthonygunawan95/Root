alter table "payments"."orders"
  add constraint "orders_userid_fkey"
  foreign key (userID)
  references "oauth"."users"
  (ID) on update no action on delete no action;
alter table "payments"."orders" alter column "userID" drop not null;
alter table "payments"."orders" add column "userID" uuid;
