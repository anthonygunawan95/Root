alter table "oauth"."users" add column "updated_at" timestamptz
 null default now();

CREATE OR REPLACE FUNCTION "oauth"."set_current_timestamp_updated_at"()
RETURNS TRIGGER AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updated_at" = NOW();
  RETURN _new;
END;
$$ LANGUAGE plpgsql;
CREATE TRIGGER "set_oauth_users_updated_at"
BEFORE UPDATE ON "oauth"."users"
FOR EACH ROW
EXECUTE PROCEDURE "oauth"."set_current_timestamp_updated_at"();
COMMENT ON TRIGGER "set_oauth_users_updated_at" ON "oauth"."users"
IS 'trigger to set value of column "updated_at" to current timestamp on row update';
