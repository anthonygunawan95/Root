alter table "qna"."questions" rename column "userEmail" to "userID";
alter table "qna"."questions" alter column "userID" drop not null;
