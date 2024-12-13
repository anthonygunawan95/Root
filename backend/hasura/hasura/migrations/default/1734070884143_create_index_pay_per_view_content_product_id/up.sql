CREATE UNIQUE INDEX "pay_per_view_content_product_id" on
  "content"."pay_per_view_content" using btree ("productID");
