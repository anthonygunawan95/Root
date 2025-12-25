ALTER TABLE tips.tips
ADD COLUMN "paymentOrderID" uuid;

CREATE UNIQUE INDEX tips_tips_payment_order_id_uq
ON tips.tips("paymentOrderID")
WHERE "paymentOrderID" IS NOT NULL;
