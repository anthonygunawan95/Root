-- qna
-- name: GetQuestions :many
SELECT 
  qna_questions."ID" AS question_id,
  qna_questions."creatorID",
  qna_questions."userEmail",
  qna_questions."productID",
  qna_questions."questionText",
  qna_questions."status",
  qna_questions."isPublic",
  qna_questions."createdAt",
  qna_questions."updatedAt",
  qna_questions."reasonRejected",
  qna_answers."ID" AS answer_id,
  qna_answers."questionID",
  qna_answers."answerText",
  qna_answers."creatorID" AS answer_creator_id,
  qna_answers."createdAt" AS answer_created_at,
  qna_answers."updatedAt" AS answer_updated_at
FROM qna.questions AS qna_questions
LEFT JOIN qna.answers AS qna_answers ON qna_questions."ID" = qna_answers."questionID"
WHERE qna_questions."creatorID" = $1
ORDER BY qna_questions."isPublic" DESC, qna_questions."createdAt" DESC;

-- name: GetQuestionsByStatus :many
SELECT *
FROM qna.questions
WHERE "status" = $1;

-- name: UpdateQuestionStatus :one
UPDATE qna.questions
SET "status" = $2, "updatedAt" = NOW()
WHERE "ID" = $1 AND "creatorID" = $3
RETURNING *;

-- name: UpdateQuestionPublicity :exec
UPDATE qna.questions
SET "isPublic" = $2, "updatedAt" = NOW()
WHERE "ID" = $1 AND "creatorID" = $3;

-- name: GetQuestion :one
SELECT * FROM qna.questions
WHERE "ID" = $1 AND "creatorID" = $2;

-- name: CreateQuestion :one
INSERT INTO qna.questions ("creatorID", "userEmail", "productID", "questionText", "status", "isPublic", "paymentOrderID")
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: RejectQuestion :one
UPDATE qna.questions
SET "status" = $2, "updatedAt" = NOW(), "reasonRejected" = $3
WHERE "ID" = $1 AND "creatorID" = $4
RETURNING *;

-- name: CreateAnswer :one
INSERT INTO qna.answers ("questionID", "answerText", "creatorID")
VALUES ($1, $2, $3)
RETURNING *;
