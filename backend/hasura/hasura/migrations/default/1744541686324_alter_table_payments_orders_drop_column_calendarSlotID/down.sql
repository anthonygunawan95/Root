alter table "payments"."orders" alter column "calendarSlotID" drop not null;
alter table "payments"."orders" add column "calendarSlotID" uuid;
