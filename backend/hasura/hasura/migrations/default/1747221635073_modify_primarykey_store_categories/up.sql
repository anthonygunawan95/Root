BEGIN TRANSACTION;
ALTER TABLE "store"."categories" DROP CONSTRAINT "categories_pkey";

ALTER TABLE "store"."categories"
    ADD CONSTRAINT "categories_pkey" PRIMARY KEY ("value");
COMMIT TRANSACTION;
