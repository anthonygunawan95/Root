alter table "profile"."email" drop constraint "email_pkey";
alter table "profile"."email"
    add constraint "email_pkey"
    primary key ("ID", "email");
