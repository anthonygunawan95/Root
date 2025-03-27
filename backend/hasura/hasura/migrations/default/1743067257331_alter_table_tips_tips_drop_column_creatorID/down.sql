alter table "tips"."tips"
  add constraint "tips_creatorID_fkey"
  foreign key (creatorID)
  references "oauth"."users"
  (ID) on update restrict on delete restrict;
alter table "tips"."tips" alter column "creatorID" drop not null;
alter table "tips"."tips" add column "creatorID" varchar;
