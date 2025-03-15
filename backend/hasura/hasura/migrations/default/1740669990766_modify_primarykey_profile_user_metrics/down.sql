alter table "profile"."user_metrics" drop constraint "user_metrics_pkey";
alter table "profile"."user_metrics"
    add constraint "user_metrics_pkey"
    primary key ("userID");
