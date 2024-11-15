alter table "profile"."user_metrics" alter column "postscount" set default 0;
alter table "profile"."user_metrics" alter column "postscount" drop not null;
alter table "profile"."user_metrics" add column "postscount" int4;
