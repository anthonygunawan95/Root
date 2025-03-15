alter table "profile"."user_profiles" alter column "userID" set not null;
alter table "profile"."user_profiles" add constraint "user_profiles_userID_key" unique ("userID");
