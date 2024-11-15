alter table "content"."calendar_slots"
  add constraint "calendar_slots_productid_fkey"
  foreign key ("productID")
  references "store"."stores"
  ("ID") on update no action on delete no action;
