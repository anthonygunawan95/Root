alter table "payments"."withdrawals"
  add constraint "withdrawals_bankAccountID_fkey"
  foreign key ("bankAccountID")
  references "payments"."bank_accounts"
  ("ID") on update restrict on delete restrict;
