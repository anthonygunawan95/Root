alter table "analytics"."product_views" add constraint "product_views_sessionID_key" unique (sessionID);
alter table "analytics"."product_views" alter column "sessionID" drop not null;
alter table "analytics"."product_views" add column "sessionID" varchar;
