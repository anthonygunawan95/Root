alter table "tips"."tips"
  add constraint "tips_campaignID_fkey"
  foreign key ("productID")
  references "tips"."campaign"
  ("ID") on update restrict on delete restrict;
