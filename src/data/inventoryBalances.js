import { products } from "./products";

const seedTimestamp = "2026-05-24T00:00:00.000Z";

export const seedInventoryBalances = products.map((product) => ({
  sku: product.code,
  onHand: Number(product.stock) || 0,
  reserved: 0,
  available: Number(product.stock) || 0,
  updatedAt: seedTimestamp,
  version: 1,
}));

export function createInventoryBalanceFromProduct(product, existingBalance = null) {
  const onHand = Number(product.stock) || 0;
  const reserved = Number(existingBalance?.reserved) || 0;

  return {
    sku: product.code,
    onHand,
    reserved,
    available: Math.max(onHand - reserved, 0),
    updatedAt: existingBalance?.updatedAt || seedTimestamp,
    version: existingBalance?.version || 1,
  };
}

export function hydrateProductsWithBalances(productMasters, inventoryBalances) {
  const balanceBySku = new Map(inventoryBalances.map((balance) => [balance.sku, balance]));

  return productMasters.map((product) => {
    const balance = balanceBySku.get(product.code);
    const onHand = Number(balance?.onHand) || 0;

    return {
      ...product,
      stock: onHand,
      inventoryBalance: balance || createInventoryBalanceFromProduct({ ...product, stock: 0 }),
    };
  });
}
