BEGIN TRANSACTION;
ALTER TABLE "store"."store_categories" DROP CONSTRAINT "store_categories_pkey";

ALTER TABLE "store"."store_categories"
    ADD CONSTRAINT "store_categories_pkey" PRIMARY KEY ("storeID", "category");
COMMIT TRANSACTION;
