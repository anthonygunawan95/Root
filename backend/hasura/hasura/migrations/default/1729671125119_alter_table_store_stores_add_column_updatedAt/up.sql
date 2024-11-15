alter table "store"."stores" add column "updatedAt" timestamptz
 null default now();

CREATE OR REPLACE FUNCTION "store"."set_current_timestamp_updatedAt"()
RETURNS TRIGGER AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updatedAt" = NOW();
  RETURN _new;
END;
$$ LANGUAGE plpgsql;
CREATE TRIGGER "set_store_stores_updatedAt"
BEFORE UPDATE ON "store"."stores"
FOR EACH ROW
EXECUTE PROCEDURE "store"."set_current_timestamp_updatedAt"();
COMMENT ON TRIGGER "set_store_stores_updatedAt" ON "store"."stores"
IS 'trigger to set value of column "updatedAt" to current timestamp on row update';
