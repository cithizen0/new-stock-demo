import { getStatusTone } from "../utils/stockStatus";

export function StatusBadge({ product }) {
  return <span className={`status ${getStatusTone(product)}`}>{product.status}</span>;
}
