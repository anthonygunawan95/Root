BEGIN TRANSACTION;
ALTER TABLE "oauth"."users" DROP CONSTRAINT "users_pkey";

ALTER TABLE "oauth"."users"
    ADD CONSTRAINT "users_pkey" PRIMARY KEY ("email");
COMMIT TRANSACTION;
