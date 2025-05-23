alter table "fundraising"."campaigns" add column "status" fundraising_status
 not null default 'live';
