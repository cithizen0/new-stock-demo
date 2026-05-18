export function normalizeSupplierList(value) {
  const items = Array.isArray(value)
    ? value
    : String(value || "")
        .split(/\r?\n|,/g)
        .map((item) => item.trim());

  return Array.from(new Set(items.filter(Boolean)));
}

export function supplierListToText(value) {
  return normalizeSupplierList(value).join("\n");
}

export function getSupplierList(product) {
  if (Array.isArray(product?.suppliers) && product.suppliers.length > 0) {
    return normalizeSupplierList(product.suppliers);
  }

  return normalizeSupplierList(product?.supplier);
}

export function getPrimarySupplier(product) {
  return getSupplierList(product)[0] || "";
}
