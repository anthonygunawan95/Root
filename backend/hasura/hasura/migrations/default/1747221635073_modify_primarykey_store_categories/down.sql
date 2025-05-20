alter table "store"."categories" drop constraint "categories_pkey";
alter table "store"."categories"
    add constraint "categories_pkey"
    primary key ("ID", "value");
