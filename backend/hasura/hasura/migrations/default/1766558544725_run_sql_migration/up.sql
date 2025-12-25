ALTER TABLE calendar.bookings
ADD COLUMN "paymentOrderID" uuid;

CREATE UNIQUE INDEX calendar_bookings_payment_order_id_uq
ON calendar.bookings("paymentOrderID")
WHERE "paymentOrderID" IS NOT NULL;
