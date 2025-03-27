alter table "tips"."tips"
  add constraint "tips_campaignID_fkey"
  foreign key ("campaignID")
  references "tips"."campaign"
  ("ID") on update restrict on delete restrict;
