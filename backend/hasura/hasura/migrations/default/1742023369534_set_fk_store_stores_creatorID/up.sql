alter table "store"."stores"
  add constraint "stores_creatorID_fkey"
  foreign key ("creatorID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
