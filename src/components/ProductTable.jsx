import { AlertTriangle, Ban, Pencil, Search } from "lucide-react";
import { formatDate, formatNumber } from "../utils/formatters";
import { StatusBadge } from "./StatusBadge";

export function ProductTable({ products, onDisableProduct, onEditProduct }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รหัส / Barcode</th>
            <th>สินค้า</th>
            <th>หมวดหมู่</th>
            <th>คงเหลือ</th>
            <th>จุดเตือน</th>
            <th>Supplier</th>
            <th>ต้นทุน</th>
            <th>ราคาขาย</th>
            <th>หมดอายุ</th>
            <th>จัดเก็บ</th>
            <th>สถานะ</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.stock <= product.reorderPoint;
            return (
              <tr key={product.code}>
                <td>
                  <strong>{product.code}</strong>
                  <span className="muted">{product.barcode}</span>
                </td>
                <td>
                  <strong>{product.name}</strong>
                  <span className="muted">{product.brand}</span>
                </td>
                <td>{product.category}</td>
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
                <td>{formatDate(product.expiryDate)}</td>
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
