alter table "qna"."questions" alter column "userID" set not null;
alter table "qna"."questions" rename column "userID" to "userEmail";
