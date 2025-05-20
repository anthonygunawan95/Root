CREATE TABLE "profile"."service_fees" (
  "ID" uuid NOT NULL DEFAULT gen_random_uuid(),
  "product_type" product_type NOT NULL,
  "fee_taker" fee_taker NOT NULL,
  "userID" text NOT NULL,
  PRIMARY KEY ("ID"),
  FOREIGN KEY ("userID") REFERENCES "oauth"."users"("ID") ON UPDATE RESTRICT ON DELETE CASCADE
);
