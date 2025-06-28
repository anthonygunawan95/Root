alter table "calendar"."bookings"
  add constraint "bookings_userID_fkey"
  foreign key ("userID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
