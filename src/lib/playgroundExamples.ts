import orderStatus from "../../examples/playground/order-status.sql?raw";
import lowStock from "../../examples/playground/low-stock.sql?raw";
import unitsSold from "../../examples/playground/units-sold.sql?raw";
import runningSales from "../../examples/playground/running-sales.sql?raw";
import neverOrdered from "../../examples/playground/never-ordered.sql?raw";

export const playgroundExamples = [
  {
    name: "Orders by status",
    detail: "Group orders and count each status",
    sql: orderStatus,
  },
  {
    name: "Low stock",
    detail: "Find products with fewer than 50 units in stock",
    sql: lowStock,
  },
  {
    name: "Top products",
    detail: "Join three tables to rank units sold in completed orders",
    sql: unitsSold,
  },
  {
    name: "Running sales",
    detail: "Use a window function to track completed sales over time",
    sql: runningSales,
  },
  {
    name: "Never ordered",
    detail: "Use NOT EXISTS to find products missing from completed orders",
    sql: neverOrdered,
  },
];
