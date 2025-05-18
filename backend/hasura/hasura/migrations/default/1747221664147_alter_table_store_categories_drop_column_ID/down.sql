alter table "store"."categories" alter column "ID" set default gen_random_uuid();
alter table "store"."categories" add constraint "categories_ID_key" unique (ID);
alter table "store"."categories"
  add constraint "store_categories_categoryID_fkey"
  foreign key (categoryID)
  references "store"."categories"
  (ID) on update restrict on delete restrict;
alter table "store"."categories" alter column "ID" drop not null;
alter table "store"."categories" add column "ID" uuid;
