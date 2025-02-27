alter table "profile"."user_metrics"
  add constraint "user_metrics_userid_fkey"
  foreign key (userID)
  references "oauth"."users"
  (ID) on update no action on delete cascade;
alter table "profile"."user_metrics" alter column "userID" drop not null;
alter table "profile"."user_metrics" add column "userID" uuid;
