# SQLite playground examples

In Astral SQL, select **Astral playground** and choose **Examples** in the tab bar. Search by topic or use the arrow keys and Enter. The example opens in its own editor. Use **Run query** to execute it. You can also copy the SQL from the files below.

The five examples use the existing demo tables and only read data. The checks below apply to a fresh **browser** playground. The desktop app uses different sample values.

| Question | SQL | Check your result |
| --- | --- | --- |
| How many orders have each status? | [Orders by status](order-status.sql) | The three counts add up to 100. |
| Which products have fewer than 50 units? | [Low stock](low-stock.sql) | Four rows. Stellar monitor comes first with 21 units. |
| Which products sold the most units in completed orders? | [Top products](units-sold.sql) | Atlas USB hub and Voyager backpack each sold 24 units. Product ID breaks the tie. |
| How much had sold by the end of each day? | [Running sales](running-sales.sql) | The last row shows 1,461 for September 5 and 7,791 overall. |
| Which products never appeared in a completed order? | [Never ordered](never-ordered.sql) | Six rows. Stellar monitor comes first. |

The `Never ordered` query uses a correlated `NOT EXISTS` over `products`, `order_items` and `orders`. Filtering by status inside the subquery matters: only a `completed` order counts as a sale, so a product whose orders are still `processing` or `shipped` has no matching row and stays in the result. Do not move the status filter into an outer join condition instead: that would also drop products that have no order lines at all.

## Try a change

In **Low stock**, replace `stock < 50` with `stock < 40` and run the query again. Only Stellar monitor and Solstice speakers remain. Change the comparison to `stock <= 41` to include Celestial lamp.

In **Top products**, compare `SUM(i.quantity)` with `COUNT(*)`. The first counts units and the second counts order lines. A single line can contain several units.

## If your results differ

Check the active connection, the row filter and whether you selected only part of the SQL. The browser remembers changes to the demo database. To try the original data without clearing saved work, open the local playground in a fresh browser profile.

The [contribution guide](../../CONTRIBUTING.md#add-a-playground-example) explains how to add a query and check it against both SQLite engines.
