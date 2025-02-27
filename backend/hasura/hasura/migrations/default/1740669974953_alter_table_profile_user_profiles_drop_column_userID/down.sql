alter table "profile"."user_profiles" add constraint "user_profiles_userid_key" unique (userID);
alter table "profile"."user_profiles"
  add constraint "user_profiles_userid_fkey"
  foreign key (userID)
  references "oauth"."users"
  (ID) on update no action on delete cascade;
alter table "profile"."user_profiles" alter column "userID" drop not null;
alter table "profile"."user_profiles" add column "userID" uuid;
