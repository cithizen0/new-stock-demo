import { AlertTriangle, Search } from "lucide-react";
import { formatCurrency } from "../utils/formatters";
import { StatusBadge } from "./StatusBadge";

export function ProductTable({ products }) {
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
                <td>{formatCurrency(product.cost)}</td>
                <td>{formatCurrency(product.price)}</td>
                <td>{product.expiryDate}</td>
                <td>{product.location}</td>
                <td>
                  <StatusBadge product={product} />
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
