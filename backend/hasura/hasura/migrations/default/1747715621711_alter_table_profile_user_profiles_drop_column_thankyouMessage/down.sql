alter table "profile"."user_profiles" alter column "thankyouMessage" drop not null;
alter table "profile"."user_profiles" add column "thankyouMessage" text;
