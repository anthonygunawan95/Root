alter table "tips"."tips"
  add constraint "tips_creatorID_fkey"
  foreign key ("creatorID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
