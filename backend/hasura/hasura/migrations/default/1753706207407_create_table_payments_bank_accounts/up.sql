CREATE TABLE "payments"."bank_accounts" ("ID" uuid NOT NULL DEFAULT gen_random_uuid(), "accountNumber" varchar NOT NULL, "bankCode" varchar NOT NULL, "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now(), PRIMARY KEY ("ID") , UNIQUE ("ID"));
CREATE EXTENSION IF NOT EXISTS pgcrypto;
