import { Check, X } from "lucide-react";
import { memo, useEffect, useMemo, useState } from "react";
import { getProductAction } from "../data/productStore";

function normalizeSupplierList(value) {
  const items = Array.isArray(value)
    ? value
    : String(value || "")
        .split(/\r?\n|,/g)
        .map((item) => item.trim());

  return Array.from(new Set(items.filter(Boolean)));
}

const productTypePlaceholder = "ยังไม่ได้เลือก";
const categoryPlaceholder = "กรุณาเลือกหมวดหมู่";
const taxPlaceholder = "ยังไม่ได้เลือก";
const actionPlaceholder = "ยังไม่ได้เลือก";
const statusPlaceholder = "ยังไม่ได้เลือก";
const supplierPlaceholder = "เลือก Supplier";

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
  actionOptions,
  statusOptions,
  taxOptions,
  stockReadOnly = false,
}) {
  const [supplierSelections, setSupplierSelections] = useState(() => []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const initialSuppliers = normalizeSupplierList(formProduct.suppliersText || formProduct.supplier);
    setSupplierSelections(initialSuppliers.length > 0 ? initialSuppliers : [""]);
  }, [formProduct.supplier, formProduct.suppliersText, isOpen, editingCode]);

  const supplierOptions = useMemo(() => {
    return ["", ...Array.from(new Set([...activeSuppliers, ...supplierSelections].filter(Boolean)))];
  }, [activeSuppliers, supplierSelections]);

  const resolvedStockAction = useMemo(() => {
    return actionOptions.includes(formProduct.stockAction) ? formProduct.stockAction : getProductAction(formProduct);
  }, [actionOptions, formProduct]);

  function updateSupplierSelections(nextSelections) {
    const cleanSelections = Array.from(new Set(nextSelections.map((item) => item.trim()).filter(Boolean)));
    const finalSelections = cleanSelections.length > 0 ? cleanSelections : [""];

    setSupplierSelections(finalSelections);
    onUpdateValue("suppliersText", finalSelections.filter(Boolean).join("\n"));
    onUpdateValue("supplier", finalSelections.filter(Boolean)[0] || "");
  }

  function updateSupplierAt(index, value) {
    updateSupplierSelections(supplierSelections.map((item, currentIndex) => (currentIndex === index ? value : item)));
  }

  function addSupplierRow() {
    setSupplierSelections((current) => [...current, ""]);
  }

  function removeSupplierRow(index) {
    updateSupplierSelections(supplierSelections.filter((_, currentIndex) => currentIndex !== index));
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop product-form-backdrop" role="presentation">
      <form
        aria-labelledby="product-form-dialog-title"
        className="product-form product-form-modal"
        onSubmit={onSubmit}
        role="dialog"
        aria-modal="true"
      >
        <div className="form-head">
          <div>
            <h3 id="product-form-dialog-title">{editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h3>
            <p>กรอกข้อมูลหลักที่ต้องใช้ค้นหา รับเข้า เบิกออก และแจ้งเตือน stock ต่ำ</p>
          </div>
          <button aria-label="ปิดฟอร์ม" className="icon-action" type="button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="product-form-body">
          <div className="form-grid">
            <label>
              รหัสสินค้า
              <input required value={formProduct.code} onChange={(event) => onUpdateValue("code", event.target.value)} />
            </label>
            <label>
              Barcode
              <input value={formProduct.barcode} onChange={(event) => onUpdateValue("barcode", event.target.value)} />
            </label>
            <label>
              ชื่อสินค้า
              <input required value={formProduct.name} onChange={(event) => onUpdateValue("name", event.target.value)} />
            </label>
            <label>
              แท็ก / คำค้น
              <input
                required
                value={formProduct.tagsText}
                onChange={(event) => onUpdateValue("tagsText", event.target.value)}
              />
            </label>
            <label>
              คงเหลือ
              <input
                min="0"
                readOnly={stockReadOnly}
                type="number"
                value={formProduct.stock}
                onChange={(event) => onUpdateValue("stock", event.target.value)}
              />
            </label>
            <label>
              หน่วยนับ
              <input required value={formProduct.unit} onChange={(event) => onUpdateValue("unit", event.target.value)} />
            </label>
            <label>
              หมวดหมู่
              <select value={formProduct.category} onChange={(event) => onUpdateValue("category", event.target.value)}>
                <option value="">{categoryPlaceholder}</option>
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
              ประเภทสินค้า
              <select value={formProduct.productType} onChange={(event) => onUpdateValue("productType", event.target.value)}>
                <option value="">{productTypePlaceholder}</option>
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
              จุดเตือน
              <input
                min="0"
                type="number"
                value={formProduct.reorderPoint}
                onChange={(event) => onUpdateValue("reorderPoint", event.target.value)}
              />
            </label>
            <label className="supplier-field">
              Supplier
              <div className="supplier-picker">
                {supplierSelections.map((selection, index) => (
                  <div className="supplier-row" key={`${index}-${selection || "empty"}`}>
                    <select value={selection} onChange={(event) => updateSupplierAt(index, event.target.value)}>
                      <option value="">{supplierPlaceholder}</option>
                      {supplierOptions
                        .filter((supplier) => supplier !== "")
                        .map((supplier) => (
                          <option key={supplier} value={supplier}>
                            {supplier}
                          </option>
                        ))}
                    </select>
                    <button
                      aria-label="ลบ supplier"
                      className="supplier-row-remove"
                      disabled={supplierSelections.length === 1}
                      type="button"
                      onClick={() => removeSupplierRow(index)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                <button className="supplier-row-add" type="button" onClick={addSupplierRow}>
                  + เพิ่ม supplier
                </button>
              </div>
            </label>
            <label>
              ต้นทุน
              <input
                min="0"
                step="0.01"
                type="number"
                value={formProduct.cost}
                onChange={(event) => onUpdateValue("cost", event.target.value)}
              />
            </label>
            <label>
              ภาษี
              <select value={formProduct.tax} onChange={(event) => onUpdateValue("tax", event.target.value)}>
                <option value="">{taxPlaceholder}</option>
                {taxOptions.map((tax) => (
                  <option key={tax} value={tax}>
                    {tax}
                  </option>
                ))}
              </select>
            </label>
            <label>
              ราคาขาย
              <input
                min="0"
                step="0.01"
                type="number"
                value={formProduct.price}
                onChange={(event) => onUpdateValue("price", event.target.value)}
              />
            </label>
            <label>
              วันหมดอายุ
              <input
                placeholder="00-00-00 (วัน-เดือน-คศ.)"
                value={formProduct.expiryDate}
                onChange={(event) => onUpdateValue("expiryDate", event.target.value)}
              />
            </label>
            <label>
              ตำแหน่งจัดเก็บ
              <input value={formProduct.location} onChange={(event) => onUpdateValue("location", event.target.value)} />
            </label>
            <label>
              สถานะ
              <select value={formProduct.status} onChange={(event) => onUpdateValue("status", event.target.value)}>
                <option value="">{statusPlaceholder}</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Action
              <select value={resolvedStockAction} onChange={(event) => onUpdateValue("stockAction", event.target.value)}>
                <option value="">{actionPlaceholder}</option>
                {actionOptions.map((action) => (
                  <option key={action} value={action}>
                    {action}
                  </option>
                ))}
              </select>
            </label>
          </div>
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
    </div>
  );
}

export const ProductForm = memo(ProductFormView);
