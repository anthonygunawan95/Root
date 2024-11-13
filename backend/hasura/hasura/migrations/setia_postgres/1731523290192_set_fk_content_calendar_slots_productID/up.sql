alter table "content"."calendar_slots"
  add constraint "calendar_slots_productID_fkey"
  foreign key ("productID")
  references "store"."products"
  ("ID") on update restrict on delete restrict;
