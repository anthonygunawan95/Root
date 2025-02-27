BEGIN TRANSACTION;
ALTER TABLE "profile"."user_metrics" DROP CONSTRAINT "user_metrics_pkey";

ALTER TABLE "profile"."user_metrics"
    ADD CONSTRAINT "user_metrics_pkey" PRIMARY KEY ("followersCount");
COMMIT TRANSACTION;
