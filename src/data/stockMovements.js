import { products } from "./products";

const seedTimestamp = "2026-05-24T00:00:00.000Z";

export const seedStockMovements = products.map((product) => ({
  id: `opening-${product.code}`,
  sku: product.code,
  movementType: "opening_balance",
  qtyIn: Number(product.stock) || 0,
  qtyOut: 0,
  balanceAfter: Number(product.stock) || 0,
  refType: "mock_seed",
  refId: product.code,
  createdBy: "system",
  createdAt: seedTimestamp,
}));
