alter table "store"."stores"
  add constraint "stores_creatorid_fkey"
  foreign key (creatorID)
  references "oauth"."users"
  (ID) on update no action on delete no action;
alter table "store"."stores" alter column "creatorID" drop not null;
alter table "store"."stores" add column "creatorID" uuid;
