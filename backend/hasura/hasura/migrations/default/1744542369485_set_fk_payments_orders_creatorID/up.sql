alter table "payments"."orders"
  add constraint "orders_creatorID_fkey"
  foreign key ("creatorID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
