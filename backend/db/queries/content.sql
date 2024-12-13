-- content
-- name: GetPayPerViewContentByProductID :one
SELECT * 
FROM content.pay_per_view_content
WHERE 'productID' = $1;
