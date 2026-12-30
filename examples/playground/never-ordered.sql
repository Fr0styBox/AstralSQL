SELECT p.name
FROM products AS p
WHERE NOT EXISTS (
  SELECT 1
  FROM order_items AS i
  JOIN orders AS o ON o.id = i.order_id
  WHERE i.product_id = p.id
    AND o.status = 'completed'
)
ORDER BY p.id;
