CREATE TABLE "oauth"."access" ("ID" uuid NOT NULL DEFAULT gen_random_uuid(), "userID" uuid NOT NULL, "authenticated" boolean NOT NULL, PRIMARY KEY ("ID") , FOREIGN KEY ("userID") REFERENCES "oauth"."users"("ID") ON UPDATE restrict ON DELETE restrict, UNIQUE ("ID"));
CREATE EXTENSION IF NOT EXISTS pgcrypto;
