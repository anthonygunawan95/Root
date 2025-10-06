DROP TRIGGER IF EXISTS trg_account_inquiries_updated_at ON payments.account_inquiries;
DROP FUNCTION IF EXISTS payments.set_updated_at();
DROP INDEX IF EXISTS idx_account_inquiries_bank_no;
DROP INDEX IF EXISTS idx_account_inquiries_key;
DROP TABLE IF EXISTS payments.account_inquiries;