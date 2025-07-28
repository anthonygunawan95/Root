alter table "payments"."bank_accounts"
  add constraint "bank_accounts_userID_fkey"
  foreign key ("userID")
  references "oauth"."users"
  ("ID") on update restrict on delete restrict;
