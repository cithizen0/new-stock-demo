import { AlertTriangle, Pencil, ArrowDown, ArrowUp, ArrowUpDown, Ban, Search } from "lucide-react";
import { memo, useEffect, useState } from "react";
import { formatDate, formatNumber, parseDate } from "../utils/formatters";
import { StatusBadge } from "./StatusBadge";
import { SupplierCell } from "./SupplierCell";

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

const actionToneMap = {
  เปิดสตอค: "open",
  ตั้งสตอค: "setup",
  ปิดสตอค: "closed",
  พรีออเดอร์: "preorder",
  ไม่ขาย: "not-sale",
  ยังไม่ได้เปิดสตอค: "pending",
  "ตั้งสตอค sale": "sale-setup",
};

const taxToneMap = {
  "รวม VAT": "included",
  "VAT บวกเพิ่ม": "added",
  "ไม่มี VAT": "no-vat",
  "ปลอด VAT": "exempt",
  "-": "unknown",
};

function getStockAction(product) {
  if (product.stockAction) {
    return product.stockAction;
  }

  if (product.status === "เลิกขาย") {
    return "ไม่ขาย";
  }

  if (product.status === "Pre Order") {
    return "พรีออเดอร์";
  }

  if (product.stock <= 0) {
    return "ตั้งสตอค";
  }

  return "เปิดสตอค";
}

function ProductTableView({ editingCode, onDisableProduct, onEditProduct, onSort, products, sortConfig }) {
  const [openMenuCode, setOpenMenuCode] = useState(null);
  const [openSupplierCode, setOpenSupplierCode] = useState(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!openSupplierCode) {
        return;
      }

      if (!event.target.closest(`[data-supplier-code="${openSupplierCode}"]`)) {
        setOpenSupplierCode(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openSupplierCode]);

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
            <th className="sticky-col sticky-code">{renderSortHeader("code", "รหัส / Barcode")}</th>
            <th className="sticky-col sticky-product">{renderSortHeader("name", "สินค้า / Tag")}</th>
            <th className="sticky-col sticky-stock">คงเหลือ</th>
            <th className="compact-text">{renderSortHeader("category", "หมวดหมู่")}</th>
            <th className="compact-text">{renderSortHeader("productType", "ประเภทสินค้า")}</th>
            <th>จุดเตือน</th>
            <th>{renderSortHeader("supplier", "Supplier")}</th>
            <th>ต้นทุน</th>
            <th>ภาษี</th>
            <th>ราคาขาย</th>
            <th>{renderSortHeader("expiryDate", "หมดอายุ")}</th>
            <th className="storage-cell">จัดเก็บ</th>
            <th>สถานะ</th>
            <th>Action</th>
            <th className="manage-cell">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.stock <= product.reorderPoint;
            const expiryTone = getExpiryTone(product.expiryDate);
            const stockAction = getStockAction(product);
            const actionTone = actionToneMap[stockAction] || "open";
            const tagsLine = product.tags?.length > 0 ? product.tags.join(", ") : "";
            return (
              <tr className={editingCode === product.code ? "product-row-editing" : ""} key={product.code}>
                <td className="sticky-col sticky-code">
                  <strong className="product-code-text">{product.code}</strong>
                  <span className="muted">{product.barcode}</span>
                </td>
                <td className="sticky-col sticky-product">
                  <strong className="product-name-text" title={product.name}>
                    {product.name}
                  </strong>
                  {tagsLine && (
                    <span className="muted tag-line" title={tagsLine}>
                      {tagsLine}
                    </span>
                  )}
                </td>
                <td className="sticky-col sticky-stock">
                  <span className={isLowStock ? "stock product-stock-text low" : "stock product-stock-text"}>
                    {isLowStock && <AlertTriangle size={15} />}
                    {product.stock} {product.unit}
                  </span>
                </td>
                <td className="compact-text">{product.category}</td>
                <td className="compact-text">{product.productType}</td>
                <td>
                  {product.reorderPoint}
                </td>
                <td className="supplier-cell" data-supplier-code={product.code}>
                  <SupplierCell
                    onToggleOpen={(nextCode) =>
                      setOpenSupplierCode((current) => (current === nextCode ? null : nextCode))
                    }
                    openSupplierCode={openSupplierCode}
                    product={product}
                  />
                </td>
                <td>{formatNumber(product.cost, 2)}</td>
                <td>
                  <span className={`tax-badge ${taxToneMap[product.tax] || "unknown"}`}>{product.tax || "-"}</span>
                </td>
                <td>{formatNumber(product.price)}</td>
                <td>
                  <span className={expiryTone ? `expiry ${expiryTone}` : "expiry"}>
                    {formatDate(product.expiryDate)}
                  </span>
                </td>
                <td className="storage-cell">{product.location}</td>
                <td>
                  <StatusBadge product={product} />
                </td>
                <td>
                  <span className={`action-badge ${actionTone}`}>{stockAction}</span>
                </td>
                <td className="manage-cell">
                  <details className="manage-dropdown" open={openMenuCode === product.code}>
                    <summary
                      className="manage-button"
                      aria-label={`จัดการ ${product.name}`}
                      onClick={(event) => {
                        event.preventDefault();
                        setOpenMenuCode((current) => (current === product.code ? null : product.code));
                      }}
                    >
                      <Pencil size={14} />
                    </summary>

                    <div className="manage-menu" role="menu" aria-label={`จัดการ ${product.name}`}>
                      <button
                        className="manage-menu-item"
                        onClick={() => {
                          onEditProduct(product);
                          setOpenMenuCode(null);
                        }}
                        type="button"
                      >
                        <Pencil size={14} />
                        <span>แก้ไข</span>
                      </button>
                      <button className="manage-menu-item" disabled type="button" title="ยังไม่พร้อมใช้งาน">
                        <span className="manage-log-dot" />
                        <span>log</span>
                      </button>
                      <button
                        className="manage-menu-item danger"
                        disabled={product.status === "เลิกขาย"}
                        onClick={() => {
                          onDisableProduct(product);
                          setOpenMenuCode(null);
                        }}
                        type="button"
                      >
                        <Ban size={14} />
                        <span>ปิดใช้งาน</span>
                      </button>
                    </div>
                  </details>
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

export const ProductTable = memo(ProductTableView);
