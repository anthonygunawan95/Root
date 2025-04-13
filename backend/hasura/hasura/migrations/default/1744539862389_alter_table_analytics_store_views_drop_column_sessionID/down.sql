alter table "analytics"."store_views" add constraint "store_views_sessionID_key" unique (sessionID);
alter table "analytics"."store_views" alter column "sessionID" drop not null;
alter table "analytics"."store_views" add column "sessionID" varchar;
