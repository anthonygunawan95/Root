alter table "payments"."subscriptions" add constraint "subscription_plans_userid_storeid_key" unique (userID, storeID);
alter table "payments"."subscriptions"
  add constraint "subscription_plans_userid_fkey"
  foreign key (userID)
  references "oauth"."users"
  (ID) on update no action on delete no action;
alter table "payments"."subscriptions" alter column "userID" drop not null;
alter table "payments"."subscriptions" add column "userID" uuid;
