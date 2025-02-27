alter table "oauth"."users" drop constraint "users_pkey";
alter table "oauth"."users"
    add constraint "users_pkey"
    primary key ("email");
