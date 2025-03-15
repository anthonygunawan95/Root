alter table "profile"."user_profiles" drop constraint "user_profiles_userID_key";
alter table "profile"."user_profiles" alter column "userID" drop not null;
