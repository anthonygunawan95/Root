alter table "profile"."social_links"
  add constraint "social_links_userID_fkey"
  foreign key ("userID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
