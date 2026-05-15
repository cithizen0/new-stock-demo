import { Check, X } from "lucide-react";
import { memo } from "react";

function ProductFormView({
  activeCategories,
  activeProductTypes,
  activeSuppliers,
  editingCode,
  formProduct,
  isOpen,
  onClose,
  onSubmit,
  onUpdateValue,
  statusOptions,
  taxOptions,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <form className="product-form" onSubmit={onSubmit}>
      <div className="form-head">
        <div>
          <h3>{editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h3>
          <p>กรอกข้อมูลหลักที่ต้องใช้ค้นหา รับเข้า เบิกออก และแจ้งเตือน stock ต่ำ</p>
        </div>
        <button aria-label="ปิดฟอร์ม" className="icon-action" type="button" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="form-grid">
        <label>
          รหัสสินค้า
          <input required value={formProduct.code} onChange={(event) => onUpdateValue("code", event.target.value)} />
        </label>
        <label>
          Barcode
          <input required value={formProduct.barcode} onChange={(event) => onUpdateValue("barcode", event.target.value)} />
        </label>
        <label>
          ชื่อสินค้า
          <input required value={formProduct.name} onChange={(event) => onUpdateValue("name", event.target.value)} />
        </label>
        <label>
          ประเภทสินค้า
          <select required value={formProduct.productType} onChange={(event) => onUpdateValue("productType", event.target.value)}>
            {Array.from(new Set([...activeProductTypes, formProduct.productType].filter(Boolean)))
              .sort((first, second) => first.localeCompare(second, "th", { numeric: true, sensitivity: "base" }))
              .map((productType) => (
                <option key={productType} value={productType}>
                  {productType}
                </option>
              ))}
          </select>
        </label>
        <label>
          หมวดหมู่
          <select required value={formProduct.category} onChange={(event) => onUpdateValue("category", event.target.value)}>
            {Array.from(new Set([...activeCategories, formProduct.category].filter(Boolean)))
              .sort((first, second) => first.localeCompare(second, "th", { numeric: true, sensitivity: "base" }))
              .map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
          </select>
        </label>
        <label>
          หน่วยนับ
          <input required value={formProduct.unit} onChange={(event) => onUpdateValue("unit", event.target.value)} />
        </label>
        <label>
          คงเหลือ
          <input min="0" type="number" value={formProduct.stock} onChange={(event) => onUpdateValue("stock", event.target.value)} />
        </label>
        <label>
          จุดเตือน
          <input min="0" type="number" value={formProduct.reorderPoint} onChange={(event) => onUpdateValue("reorderPoint", event.target.value)} />
        </label>
        <label>
          Supplier
          <textarea
            rows={3}
            value={formProduct.suppliersText}
            onChange={(event) => onUpdateValue("suppliersText", event.target.value)}
            placeholder="ใส่ได้หลายบรรทัด หรือคั่นด้วยเครื่องหมาย ,"
          />
        </label>
        <label>
          ต้นทุน
          <input min="0" step="0.01" type="number" value={formProduct.cost} onChange={(event) => onUpdateValue("cost", event.target.value)} />
        </label>
        <label>
          ภาษี
          <select value={formProduct.tax} onChange={(event) => onUpdateValue("tax", event.target.value)}>
            {taxOptions.map((tax) => (
              <option key={tax} value={tax}>
                {tax}
              </option>
            ))}
          </select>
        </label>
        <label>
          ราคาขาย
          <input min="0" step="0.01" type="number" value={formProduct.price} onChange={(event) => onUpdateValue("price", event.target.value)} />
        </label>
        <label>
          วันหมดอายุ
          <input value={formProduct.expiryDate} onChange={(event) => onUpdateValue("expiryDate", event.target.value)} />
        </label>
        <label>
          ตำแหน่งจัดเก็บ
          <input value={formProduct.location} onChange={(event) => onUpdateValue("location", event.target.value)} />
        </label>
        <label>
          แท็ก / คำค้น
          <input value={formProduct.tagsText} onChange={(event) => onUpdateValue("tagsText", event.target.value)} />
        </label>
        <label>
          สถานะ
          <select value={formProduct.status} onChange={(event) => onUpdateValue("status", event.target.value)}>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button className="secondary-action" type="button" onClick={onClose}>
          <X size={18} />
          <span>ยกเลิก</span>
        </button>
        <button className="primary-action" type="submit">
          <Check size={18} />
          <span>บันทึกสินค้า</span>
        </button>
      </div>
    </form>
  );
}

export const ProductForm = memo(ProductFormView);
