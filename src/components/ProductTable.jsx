import { AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown, Ban, Pencil, Search } from "lucide-react";
import { formatDate, formatNumber, parseDate } from "../utils/formatters";
import { StatusBadge } from "./StatusBadge";

const expirySoonDays = 30;

function getExpiryTone(expiryDate) {
  const date = parseDate(expiryDate);

  if (!date) {
    return "";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((date.getTime() - today.getTime()) / 86400000);

  if (diffDays < 0) {
    return "expired";
  }

  if (diffDays <= expirySoonDays) {
    return "soon";
  }

  return "";
}

function SortIcon({ isActive, direction }) {
  if (!isActive) {
    return <ArrowUpDown size={14} />;
  }

  return direction === "asc" ? <ArrowUp size={14} /> : <ArrowDown size={14} />;
}

export function ProductTable({ onDisableProduct, onEditProduct, onSort, products, sortConfig }) {
  function renderSortHeader(key, label, helperText) {
    const isActive = sortConfig.key === key;

    return (
      <button
        aria-label={`เรียงลำดับตาม${label}`}
        className={isActive ? "sort-header active" : "sort-header"}
        onClick={() => onSort(key)}
        type="button"
      >
        <span>
          {label}
          {helperText && <small>{helperText}</small>}
        </span>
        <SortIcon direction={sortConfig.direction} isActive={isActive} />
      </button>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{renderSortHeader("code", "รหัส / Barcode")}</th>
            <th>สินค้า / Tag</th>
            <th>{renderSortHeader("category", "หมวดหมู่")}</th>
            <th>{renderSortHeader("productType", "ประเภทสินค้า")}</th>
            <th>คงเหลือ</th>
            <th>จุดเตือน</th>
            <th>{renderSortHeader("supplier", "Supplier")}</th>
            <th>ต้นทุน</th>
            <th>ราคาขาย</th>
            <th>{renderSortHeader("expiryDate", "หมดอายุ")}</th>
            <th>จัดเก็บ</th>
            <th>สถานะ</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.stock <= product.reorderPoint;
            const expiryTone = getExpiryTone(product.expiryDate);
            return (
              <tr key={product.code}>
                <td>
                  <strong>{product.code}</strong>
                  <span className="muted">{product.barcode}</span>
                </td>
                <td>
                  <strong>{product.name}</strong>
                  {product.tags?.length > 0 && <span className="muted">{product.tags.join(", ")}</span>}
                </td>
                <td>{product.category}</td>
                <td>{product.productType}</td>
                <td>
                  <span className={isLowStock ? "stock low" : "stock"}>
                    {isLowStock && <AlertTriangle size={15} />}
                    {product.stock} {product.unit}
                  </span>
                </td>
                <td>
                  {product.reorderPoint} {product.unit}
                </td>
                <td>{product.supplier}</td>
                <td>{formatNumber(product.cost, 2)}</td>
                <td>{formatNumber(product.price)}</td>
                <td>
                  <span className={expiryTone ? `expiry ${expiryTone}` : "expiry"}>
                    {formatDate(product.expiryDate)}
                  </span>
                </td>
                <td>{product.location}</td>
                <td>
                  <StatusBadge product={product} />
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      aria-label={`แก้ไข ${product.name}`}
                      className="icon-action"
                      onClick={() => onEditProduct(product)}
                      title="แก้ไข"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      aria-label={`ปิดใช้งาน ${product.name}`}
                      className="icon-action danger"
                      disabled={product.status === "เลิกขาย"}
                      onClick={() => onDisableProduct(product.code)}
                      title="ปิดใช้งาน"
                    >
                      <Ban size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {products.length === 0 && (
        <div className="empty-state">
          <Search size={24} />
          <p>ไม่พบสินค้าที่ตรงกับคำค้นหา</p>
        </div>
      )}
    </div>
  );
}
