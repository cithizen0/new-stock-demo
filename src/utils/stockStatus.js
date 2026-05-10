export function getStatusTone(product) {
  if (product.stock === 0 || product.status === "สินค้าหมด") {
    return "danger";
  }

  if (product.status === "เลิกขาย") {
    return "inactive";
  }

  if (product.status === "วัตถุดิบ") {
    return "material";
  }

  if (product.status === "ของแถม" || product.status === "ทดลองขาย") {
    return "accent";
  }

  if (product.status === "Pre Order") {
    return "utility";
  }

  return "available";
}
