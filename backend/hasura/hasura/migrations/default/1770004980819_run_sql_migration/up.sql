INSERT INTO balance.user_balance ("user_id", "amount", "is_withdrawable")
SELECT
  u."ID"::text      AS "user_id",
  0::numeric      AS "amount",
  TRUE            AS "is_withdrawable"
FROM oauth.users u
ON CONFLICT ("user_id") DO NOTHING;
