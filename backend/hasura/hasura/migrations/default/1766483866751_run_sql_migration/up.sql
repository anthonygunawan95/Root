ALTER TABLE fundraising.contributions
ADD COLUMN "paymentOrderID" uuid;

CREATE UNIQUE INDEX fundraising_contributions_payment_order_id_uq
ON fundraising.contributions("paymentOrderID")
WHERE "paymentOrderID" IS NOT NULL;
