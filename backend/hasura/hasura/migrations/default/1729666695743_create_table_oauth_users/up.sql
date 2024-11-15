CREATE TABLE "oauth"."users" ("ID" uuid NOT NULL DEFAULT gen_random_uuid(), "email" varchar NOT NULL, PRIMARY KEY ("ID") , UNIQUE ("ID"));
CREATE EXTENSION IF NOT EXISTS pgcrypto;
