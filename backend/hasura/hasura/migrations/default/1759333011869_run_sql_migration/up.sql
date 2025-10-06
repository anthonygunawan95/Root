CREATE TABLE "payments"."account_inquiries" (
  "ID" uuid NOT NULL DEFAULT gen_random_uuid(), 
   "inquiry_key"         text UNIQUE NOT NULL,
  "bank_code"           text NOT NULL,
  "account_number"      text NOT NULL,
  "status"              text NOT NULL,            
  "account_holder"      text,                     
  "is_virtual_account"  boolean,
  "message"             text,                      
  "raw"                 jsonb,                     
  "created_at"          timestamptz NOT NULL DEFAULT now(),
  "updated_at"          timestamptz NOT NULL DEFAULT now(),
  "userID" varchar NOT NULL, 
  PRIMARY KEY ("ID") , 
  FOREIGN KEY ("userID") REFERENCES "oauth"."users"("ID") ON UPDATE restrict ON DELETE restrict, UNIQUE ("ID"));
CREATE EXTENSION IF NOT EXISTS pgcrypto;
