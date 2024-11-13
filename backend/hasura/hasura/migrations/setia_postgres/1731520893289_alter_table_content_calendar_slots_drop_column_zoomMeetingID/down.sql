alter table "content"."calendar_slots" alter column "zoomMeetingID" drop not null;
alter table "content"."calendar_slots" add column "zoomMeetingID" varchar;
