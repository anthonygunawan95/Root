CREATE TABLE "store"."categories" ("ID" uuid NOT NULL DEFAULT gen_random_uuid(), "value" varchar NOT NULL, "display_value" varchar NOT NULL, PRIMARY KEY ("ID","value") , UNIQUE ("ID"), UNIQUE ("value"));
CREATE EXTENSION IF NOT EXISTS pgcrypto;
