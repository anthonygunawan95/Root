INSERT INTO profile.service_fees ("ID", "productType", "feeTaker", "userID")
SELECT gen_random_uuid(), 'content'::product_type, 'supporter'::fee_taker, u."ID"
FROM oauth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM profile.service_fees f
  WHERE f."userID" = u."ID" AND f."productType" = 'content'::product_type
)
UNION ALL
SELECT gen_random_uuid(), 'qa'::product_type, 'supporter'::fee_taker, u."ID"
FROM oauth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM profile.service_fees f
  WHERE f."userID" = u."ID" AND f."productType" = 'qa'::product_type
)
UNION ALL
SELECT gen_random_uuid(), 'fundraising'::product_type, 'supporter'::fee_taker, u."ID"
FROM oauth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM profile.service_fees f
  WHERE f."userID" = u."ID" AND f."productType" = 'fundraising'::product_type
)
UNION ALL
SELECT gen_random_uuid(), 'tips'::product_type, 'supporter'::fee_taker, u."ID"
FROM oauth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM profile.service_fees f
  WHERE f."userID" = u."ID" AND f."productType" = 'tips'::product_type
)
UNION ALL
SELECT gen_random_uuid(), 'calendar'::product_type, 'supporter'::fee_taker, u."ID"
FROM oauth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM profile.service_fees f
  WHERE f."userID" = u."ID" AND f."productType" = 'calendar'::product_type
);
