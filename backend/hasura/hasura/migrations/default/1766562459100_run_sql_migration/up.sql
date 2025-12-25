ALTER TABLE qna.questions
ADD COLUMN "paymentOrderID" uuid;

CREATE UNIQUE INDEX qna_questions_payment_order_id_uq
ON qna.questions("paymentOrderID")
WHERE "paymentOrderID" IS NOT NULL;
