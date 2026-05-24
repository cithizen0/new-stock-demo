import { Plus, Search } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { blankProduct, compareText, getProductAction } from "../data/productStore";
import { ProductForm } from "../components/ProductForm";
import { ProductMasterForm } from "../components/ProductMasterForm";
import { ProductTable } from "../components/ProductTable";
import { parseDate } from "../utils/formatters";
import { getPrimarySupplier, getSupplierList, supplierListToText } from "../utils/suppliers";

const defaultStatusFilter = "ทั้งหมดไม่รวมเลิกขาย";
const statusOptions = ["ขายอยู่", "Pre Order", "วัตถุดิบ", "ของแถม", "ทดลองขาย", "สินค้าหมด", "เลิกขาย"];
const statusFilterOptions = [defaultStatusFilter, "ทั้งหมด", ...statusOptions];
const taxOptions = ["รวม VAT", "VAT บวกเพิ่ม", "ไม่มี VAT", "ปลอด VAT", "-"];
const actionOptions = [
  "เปิดสต็อค",
  "ตั้งสต็อค",
  "ปิดสต็อค",
  "พรีออเดอร์",
  "ไม่ขาย",
  "ยังไม่ได้เปิดสต็อค",
  "ตั้งสต็อค sale",
];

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

export function ProductDatabasePage({ productStore }) {
  const { actions: catalogActions, masterData, products: productItems, createNextCode } = productStore;
  const { categoryItems, productTypeItems, supplierItems } = masterData;
  const { disableProduct, saveMasterItem, saveProduct: persistProduct } = catalogActions;

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [selectedProductType, setSelectedProductType] = useState("ทั้งหมด");
  const [selectedSupplier, setSelectedSupplier] = useState("ทั้งหมด");
  const [selectedStockFilter, setSelectedStockFilter] = useState("ทั้งหมด");
  const [selectedStatus, setSelectedStatus] = useState(defaultStatusFilter);
  const [selectedTax, setSelectedTax] = useState("ทั้งหมด");
  const [selectedAction, setSelectedAction] = useState("ทั้งหมด");
  const [sortConfig, setSortConfig] = useState({ direction: "asc", key: "code" });
  const [editingCode, setEditingCode] = useState(null);
  const [formProduct, setFormProduct] = useState(blankProduct);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [masterFormType, setMasterFormType] = useState(null);
  const searchRef = useRef(null);

  const activeCategories = useMemo(
    () => categoryItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name),
    [categoryItems]
  );

  const activeProductTypes = useMemo(
    () => productTypeItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name),
    [productTypeItems]
  );

  const activeSuppliers = useMemo(
    () => supplierItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name),
    [supplierItems]
  );

  const categories = useMemo(() => ["ทั้งหมด", ...categoryItems.map((item) => item.name)], [categoryItems]);
  const productTypes = useMemo(
    () => ["ทั้งหมด", ...productTypeItems.map((item) => item.name)],
    [productTypeItems]
  );
  const suppliers = useMemo(() => ["ทั้งหมด", ...supplierItems.map((item) => item.name)], [supplierItems]);

  const taxes = useMemo(
    () => ["ทั้งหมด", ...Array.from(new Set(productItems.map((product) => product.tax || "-"))).sort(compareText)],
    [productItems]
  );

  const actions = useMemo(
    () => ["ทั้งหมด", ...Array.from(new Set(productItems.map((product) => getProductAction(product)))).sort(compareText)],
    [productItems]
  );

  const filteredProducts = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();

    return productItems.filter((product) => {
      const matchesCategory = selectedCategory === "ทั้งหมด" || product.category === selectedCategory;
      const matchesProductType = selectedProductType === "ทั้งหมด" || product.productType === selectedProductType;
      const matchesSupplier = selectedSupplier === "ทั้งหมด" || getSupplierList(product).includes(selectedSupplier);
      const matchesStockFilter = selectedStockFilter === "ทั้งหมด" || product.stock < product.reorderPoint;
      const matchesStatus =
        selectedStatus === "ทั้งหมด" ||
        (selectedStatus === defaultStatusFilter && product.status !== "เลิกขาย") ||
        product.status === selectedStatus;
      const matchesTax = selectedTax === "ทั้งหมด" || (product.tax || "-") === selectedTax;
      const matchesAction = selectedAction === "ทั้งหมด" || getProductAction(product) === selectedAction;
      const matchesQuery =
        !cleanQuery ||
        [
          product.code,
          product.barcode,
          product.category,
          product.productType,
          product.name,
          getSupplierList(product).join(" "),
          product.location,
          product.status,
          product.tax,
          product.stockAction,
          ...(product.tags || []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(cleanQuery);

      return (
        matchesCategory &&
        matchesProductType &&
        matchesSupplier &&
        matchesStockFilter &&
        matchesStatus &&
        matchesTax &&
        matchesAction &&
        matchesQuery
      );
    });
  }, [
    productItems,
    query,
    selectedCategory,
    selectedProductType,
    selectedStatus,
    selectedStockFilter,
    selectedSupplier,
    selectedTax,
    selectedAction,
  ]);

  const sortedProducts = useMemo(() => {
    const sortedItems = [...filteredProducts].sort((first, second) => {
      let result = 0;

      if (sortConfig.key === "code") {
        result = compareText(first.code, second.code);
      }

      if (sortConfig.key === "category") {
        result = compareText(first.category, second.category);
      }

      if (sortConfig.key === "name") {
        result = compareText(first.name, second.name);
      }

      if (sortConfig.key === "productType") {
        result = compareText(first.productType, second.productType);
      }

      if (sortConfig.key === "supplier") {
        result = compareText(getPrimarySupplier(first), getPrimarySupplier(second));
      }

      if (sortConfig.key === "expiryDate") {
        result = compareExpiry(first, second);
      }

      return sortConfig.direction === "asc" ? result : -result;
    });

    return sortedItems;
  }, [filteredProducts, sortConfig]);

  const handleSort = useCallback((key) => {
    setSortConfig((current) => {
      if (current.key !== key) {
        return { direction: "asc", key };
      }

      return { direction: current.direction === "asc" ? "desc" : "asc", key };
    });
  }, []);

  const openCreateForm = useCallback(() => {
    setEditingCode(null);
    setFormProduct({
      ...blankProduct,
      code: createNextCode(),
    });
    setIsFormOpen(true);
  }, [createNextCode]);

  const openEditForm = useCallback((product) => {
    setEditingCode(product.code);
    setFormProduct({
      ...product,
      barcode: product.barcode || "",
      category: product.category || "",
      productType: product.productType || "",
      status: product.status || "",
      tax: product.tax || "",
      expiryDate: product.expiryDate || "",
      supplier: product.supplier || "",
      stockAction: product.stockAction || getProductAction(product),
      tagsText: (product.tags || []).join(", "),
      suppliersText: supplierListToText(product.suppliers ?? product.supplier),
    });
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingCode(null);
    setFormProduct(blankProduct);
  }, []);

  const requestCloseForm = useCallback(() => {
    const actionLabel = editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้า";

    if (!window.confirm(`ยืนยันยกเลิกการ${actionLabel}ใช่ไหม?`)) {
      return;
    }

    closeForm();
  }, [closeForm, editingCode]);

  const openMasterForm = useCallback((type) => {
    setMasterFormType(type);
  }, []);

  const closeMasterForm = useCallback(() => {
    setMasterFormType(null);
  }, []);

  const updateFormValue = useCallback((field, value) => {
    const numberFields = ["stock", "reorderPoint", "cost", "price"];
    const nextValue = numberFields.includes(field) ? Number(value) : value;

    setFormProduct((current) => ({
      ...current,
      [field]: nextValue,
    }));
  }, []);

  const submitProduct = useCallback(
    (event) => {
      event.preventDefault();

      const actionLabel = editingCode ? "การแก้ไขสินค้า" : "สินค้าใหม่";

      if (!window.confirm(`ยืนยันบันทึก${actionLabel}ใช่ไหม?`)) {
        return;
      }

      persistProduct(formProduct, editingCode);

      if (!editingCode) {
        setSelectedCategory("ทั้งหมด");
        setSelectedProductType("ทั้งหมด");
        setSelectedSupplier("ทั้งหมด");
        setSelectedStockFilter("ทั้งหมด");
        setSelectedStatus(defaultStatusFilter);
        setSelectedTax("ทั้งหมด");
        setSelectedAction("ทั้งหมด");
      }

      closeForm();
    },
    [closeForm, editingCode, formProduct, persistProduct]
  );

  const submitMasterItem = useCallback(
    ({ name, status, type }) => {
      saveMasterItem({ name, status, type });
    },
    [saveMasterItem]
  );

  function getMasterItems(type) {
    if (type === "category") {
      return categoryItems;
    }

    if (type === "productType") {
      return productTypeItems;
    }

    return supplierItems;
  }

  return (
    <main className="workspace">
      <section className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <h1>
              ฐานข้อมูลสินค้า <span>รายการสินค้า</span>
            </h1>
          </div>
          <div className="panel-actions">
            <button className="secondary-action" onClick={() => searchRef.current?.focus()} type="button">
              <Search size={18} />
              <span>สแกน / ค้นหา</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("category")} type="button">
              <Plus size={18} />
              <span>สร้างหมวดหมู่</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("productType")} type="button">
              <Plus size={18} />
              <span>สร้างประเภทสินค้า</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("supplier")} type="button">
              <Plus size={18} />
              <span>สร้าง Supplier</span>
            </button>
            <button className="primary-action" onClick={openCreateForm} type="button">
              <Plus size={18} />
              <span>เพิ่มสินค้า</span>
            </button>
          </div>
        </div>

        {masterFormType && (
          <ProductMasterForm
            key={masterFormType}
            items={getMasterItems(masterFormType)}
            onClose={closeMasterForm}
            onSave={submitMasterItem}
            type={masterFormType}
          />
        )}

        <ProductForm
          activeCategories={activeCategories}
          activeProductTypes={activeProductTypes}
          activeSuppliers={activeSuppliers}
          editingCode={editingCode}
          formProduct={formProduct}
          isOpen={isFormOpen}
          onClose={requestCloseForm}
          onSubmit={submitProduct}
          onUpdateValue={updateFormValue}
          actionOptions={actionOptions}
          statusOptions={statusOptions}
          taxOptions={taxOptions}
          stockReadOnly
        />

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
                selectedProductType === "ทั้งหมด" &&
                selectedSupplier === "ทั้งหมด" &&
                selectedStockFilter === "ทั้งหมด" &&
                selectedStatus === defaultStatusFilter &&
                selectedTax === "ทั้งหมด" &&
                selectedAction === "ทั้งหมด"
                  ? "tab active"
                  : "tab"
              }
              onClick={() => {
                setSelectedCategory("ทั้งหมด");
                setSelectedProductType("ทั้งหมด");
                setSelectedSupplier("ทั้งหมด");
                setSelectedStockFilter("ทั้งหมด");
                setSelectedStatus(defaultStatusFilter);
                setSelectedTax("ทั้งหมด");
                setSelectedAction("ทั้งหมด");
              }}
              type="button"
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
            ประเภทสินค้า
            <select value={selectedProductType} onChange={(event) => setSelectedProductType(event.target.value)}>
              {productTypes.map((productType) => (
                <option key={productType} value={productType}>
                  {productType}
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
              {statusFilterOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select">
            Action
            <select value={selectedAction} onChange={(event) => setSelectedAction(event.target.value)}>
              {actions.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-select">
            ภาษี
            <select value={selectedTax} onChange={(event) => setSelectedTax(event.target.value)}>
              {taxes.map((tax) => (
                <option key={tax} value={tax}>
                  {tax}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ProductTable
          editingCode={editingCode}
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
