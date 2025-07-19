alter table "fundraising"."campaigns" alter column "description" drop not null;
alter table "fundraising"."campaigns" add column "description" varchar;
