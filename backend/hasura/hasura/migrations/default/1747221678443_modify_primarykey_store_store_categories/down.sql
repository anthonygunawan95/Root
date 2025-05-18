alter table "store"."store_categories" drop constraint "store_categories_pkey";
alter table "store"."store_categories"
    add constraint "store_categories_pkey"
    primary key ("storeID", "categoryID");
