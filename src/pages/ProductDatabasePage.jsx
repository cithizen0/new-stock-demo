import { Check, Plus, Search, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { ProductTable } from "../components/ProductTable";
import { products } from "../data/products";
import { parseDate } from "../utils/formatters";

const blankProduct = {
  code: "",
  barcode: "",
  category: "",
  brand: "",
  name: "",
  stock: 0,
  unit: "",
  reorderPoint: 0,
  supplier: "",
  cost: 0,
  price: 0,
  expiryDate: "-",
  location: "",
  status: "ขายอยู่",
};

const statusOptions = ["ขายอยู่", "ใช้งานอยู่", "วัตถุดิบ", "ของแถม", "ทดลองขาย", "สินค้าหมด", "เลิกขาย"];

function compareText(first, second) {
  return first.localeCompare(second, "th", { numeric: true, sensitivity: "base" });
}

function compareExpiry(first, second) {
  const firstDate = parseDate(first.expiryDate);
  const secondDate = parseDate(second.expiryDate);

  if (!firstDate && !secondDate) {
    return 0;
  }

  if (!firstDate) {
    return 1;
  }

  if (!secondDate) {
    return -1;
  }

  return firstDate.getTime() - secondDate.getTime();
}

export function ProductDatabasePage() {
  const [productItems, setProductItems] = useState(products);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [selectedSupplier, setSelectedSupplier] = useState("ทั้งหมด");
  const [selectedStockFilter, setSelectedStockFilter] = useState("ทั้งหมด");
  const [selectedStatus, setSelectedStatus] = useState("ทั้งหมด");
  const [sortConfig, setSortConfig] = useState({ direction: "asc", key: "code" });
  const [editingCode, setEditingCode] = useState(null);
  const [formProduct, setFormProduct] = useState(blankProduct);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const searchRef = useRef(null);

  const categories = useMemo(
    () => [
      "ทั้งหมด",
      ...Array.from(new Set(productItems.map((product) => product.category))).sort(compareText),
    ],
    [productItems]
  );

  const suppliers = useMemo(
    () => [
      "ทั้งหมด",
      ...Array.from(new Set(productItems.map((product) => product.supplier))).sort(compareText),
    ],
    [productItems]
  );

  const statuses = useMemo(
    () => ["ทั้งหมด", ...Array.from(new Set(productItems.map((product) => product.status))).sort(compareText)],
    [productItems]
  );

  const filteredProducts = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();

    return productItems.filter((product) => {
      const matchesCategory =
        selectedCategory === "ทั้งหมด" || product.category === selectedCategory;
      const matchesSupplier =
        selectedSupplier === "ทั้งหมด" || product.supplier === selectedSupplier;
      const matchesStockFilter =
        selectedStockFilter === "ทั้งหมด" || product.stock < product.reorderPoint;
      const matchesStatus = selectedStatus === "ทั้งหมด" || product.status === selectedStatus;
      const matchesQuery =
        !cleanQuery ||
        [
          product.code,
          product.barcode,
          product.category,
          product.brand,
          product.name,
          product.supplier,
          product.location,
          product.status,
        ]
          .join(" ")
          .toLowerCase()
          .includes(cleanQuery);

      return matchesCategory && matchesSupplier && matchesStockFilter && matchesStatus && matchesQuery;
    });
  }, [productItems, query, selectedCategory, selectedStatus, selectedStockFilter, selectedSupplier]);

  const sortedProducts = useMemo(() => {
    const sortedItems = [...filteredProducts].sort((first, second) => {
      let result = 0;

      if (sortConfig.key === "code") {
        result = compareText(first.code, second.code);
      }

      if (sortConfig.key === "category") {
        result = compareText(first.category, second.category);
      }

      if (sortConfig.key === "supplier") {
        result = compareText(first.supplier, second.supplier);
      }

      if (sortConfig.key === "expiryDate") {
        result = compareExpiry(first, second);
      }

      return sortConfig.direction === "asc" ? result : -result;
    });

    return sortedItems;
  }, [filteredProducts, sortConfig]);

  function handleSort(key) {
    setSortConfig((current) => {
      if (current.key !== key) {
        return { direction: "asc", key };
      }

      return { direction: current.direction === "asc" ? "desc" : "asc", key };
    });
  }

  function openCreateForm() {
    setEditingCode(null);
    setFormProduct({
      ...blankProduct,
      code: `P-${String(10001 + productItems.length).padStart(5, "0")}`,
    });
    setIsFormOpen(true);
  }

  function openEditForm(product) {
    setEditingCode(product.code);
    setFormProduct(product);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingCode(null);
    setFormProduct(blankProduct);
  }

  function updateFormValue(field, value) {
    const numberFields = ["stock", "reorderPoint", "cost", "price"];
    setFormProduct((current) => ({
      ...current,
      [field]: numberFields.includes(field) ? Number(value) : value,
    }));
  }

  function saveProduct(event) {
    event.preventDefault();

    if (editingCode) {
      setProductItems((current) =>
        current.map((product) => (product.code === editingCode ? formProduct : product))
      );
    } else {
      setProductItems((current) => [formProduct, ...current]);
      setSelectedCategory("ทั้งหมด");
      setSelectedSupplier("ทั้งหมด");
      setSelectedStockFilter("ทั้งหมด");
      setSelectedStatus("ทั้งหมด");
    }

    closeForm();
  }

  function disableProduct(productCode) {
    setProductItems((current) =>
      current.map((product) =>
        product.code === productCode ? { ...product, status: "เลิกขาย" } : product
      )
    );
  }

  return (
    <main className="workspace">
      <header className="topbar">
        <div>
          <h1>ฐานข้อมูลสินค้า</h1>
        </div>
      </header>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>รายการสินค้า</h2>
            <p>ค้นหาได้จากชื่อสินค้า รหัสสินค้า barcode หมวดหมู่ supplier หรือตำแหน่งจัดเก็บ</p>
          </div>
          <div className="panel-actions">
            <button className="secondary-action" onClick={() => searchRef.current?.focus()}>
              <Search size={18} />
              <span>สแกน / ค้นหา</span>
            </button>
            <button className="primary-action" onClick={openCreateForm}>
              <Plus size={18} />
              <span>เพิ่มสินค้า</span>
            </button>
          </div>
        </div>

        {isFormOpen && (
          <form className="product-form" onSubmit={saveProduct}>
            <div className="form-head">
              <div>
                <h3>{editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h3>
                <p>กรอกข้อมูลหลักที่ต้องใช้ค้นหา รับเข้า เบิกออก และแจ้งเตือน stock ต่ำ</p>
              </div>
              <button aria-label="ปิดฟอร์ม" className="icon-action" type="button" onClick={closeForm}>
                <X size={18} />
              </button>
            </div>

            <div className="form-grid">
              <label>
                รหัสสินค้า
                <input required value={formProduct.code} onChange={(event) => updateFormValue("code", event.target.value)} />
              </label>
              <label>
                Barcode
                <input required value={formProduct.barcode} onChange={(event) => updateFormValue("barcode", event.target.value)} />
              </label>
              <label>
                ชื่อสินค้า
                <input required value={formProduct.name} onChange={(event) => updateFormValue("name", event.target.value)} />
              </label>
              <label>
                ยี่ห้อ
                <input value={formProduct.brand} onChange={(event) => updateFormValue("brand", event.target.value)} />
              </label>
              <label>
                หมวดหมู่
                <input required value={formProduct.category} onChange={(event) => updateFormValue("category", event.target.value)} />
              </label>
              <label>
                หน่วยนับ
                <input required value={formProduct.unit} onChange={(event) => updateFormValue("unit", event.target.value)} />
              </label>
              <label>
                คงเหลือ
                <input min="0" type="number" value={formProduct.stock} onChange={(event) => updateFormValue("stock", event.target.value)} />
              </label>
              <label>
                จุดเตือน
                <input min="0" type="number" value={formProduct.reorderPoint} onChange={(event) => updateFormValue("reorderPoint", event.target.value)} />
              </label>
              <label>
                Supplier
                <input value={formProduct.supplier} onChange={(event) => updateFormValue("supplier", event.target.value)} />
              </label>
              <label>
                ต้นทุน
                <input min="0" step="0.01" type="number" value={formProduct.cost} onChange={(event) => updateFormValue("cost", event.target.value)} />
              </label>
              <label>
                ราคาขาย
                <input min="0" step="0.01" type="number" value={formProduct.price} onChange={(event) => updateFormValue("price", event.target.value)} />
              </label>
              <label>
                วันหมดอายุ
                <input value={formProduct.expiryDate} onChange={(event) => updateFormValue("expiryDate", event.target.value)} />
              </label>
              <label>
                ตำแหน่งจัดเก็บ
                <input value={formProduct.location} onChange={(event) => updateFormValue("location", event.target.value)} />
              </label>
              <label>
                สถานะ
                <select value={formProduct.status} onChange={(event) => updateFormValue("status", event.target.value)}>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-actions">
              <button className="secondary-action" type="button" onClick={closeForm}>
                <X size={18} />
                <span>ยกเลิก</span>
              </button>
              <button className="primary-action" type="submit">
                <Check size={18} />
                <span>บันทึกสินค้า</span>
              </button>
            </div>
          </form>
        )}

        <div className="toolbar">
          <label className="search-box">
            <Search size={18} />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ยิง barcode หรือพิมพ์ค้นหา..."
            />
          </label>

          <div className="category-tabs" aria-label="เลือกหมวดหมู่">
            <button
              className={
                selectedCategory === "ทั้งหมด" &&
                selectedSupplier === "ทั้งหมด" &&
                selectedStockFilter === "ทั้งหมด" &&
                selectedStatus === "ทั้งหมด"
                  ? "tab active"
                  : "tab"
              }
              onClick={() => {
                setSelectedCategory("ทั้งหมด");
                setSelectedSupplier("ทั้งหมด");
                setSelectedStockFilter("ทั้งหมด");
                setSelectedStatus("ทั้งหมด");
              }}
            >
              ทั้งหมด
            </button>
          </div>

          <label className="filter-select">
            หมวดหมู่
            <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select">
            Supplier
            <select value={selectedSupplier} onChange={(event) => setSelectedSupplier(event.target.value)}>
              {suppliers.map((supplier) => (
                <option key={supplier} value={supplier}>
                  {supplier}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select stock-filter">
            คงเหลือ
            <select value={selectedStockFilter} onChange={(event) => setSelectedStockFilter(event.target.value)}>
              <option value="ทั้งหมด">ทั้งหมด</option>
              <option value="ต่ำกว่าจุดเตือน">ต่ำกว่าจุดเตือน</option>
            </select>
          </label>

          <label className="filter-select">
            สถานะ
            <select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ProductTable
          products={sortedProducts}
          onDisableProduct={disableProduct}
          onEditProduct={openEditForm}
          onSort={handleSort}
          sortConfig={sortConfig}
        />
      </section>
    </main>
  );
}
