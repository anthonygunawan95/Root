alter table "payments"."orders"
  add constraint "orders_calendarslotid_fkey"
  foreign key ("calendarSlotID")
  references "content"."calendar_slots"
  ("ID") on update no action on delete no action;
