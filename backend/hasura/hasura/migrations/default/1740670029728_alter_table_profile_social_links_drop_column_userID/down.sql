alter table "profile"."social_links" add constraint "social_links_userid_platform_key" unique (userID, platform);
alter table "profile"."social_links"
  add constraint "social_links_userid_fkey"
  foreign key (userID)
  references "oauth"."users"
  (ID) on update no action on delete cascade;
alter table "profile"."social_links" alter column "userID" drop not null;
alter table "profile"."social_links" add column "userID" uuid;
