BEGIN;
ALTER TABLE content.pay_per_view_content ADD COLUMN stock integer; 
ALTER TABLE content.pay_per_view_content ADD CONSTRAINT content_stock_nonnegative CHECK (stock IS NULL OR stock >= 0);
COMMIT;
