import { AlertTriangle, Check, Plus, Search, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { ProductTable } from "../components/ProductTable";
import { parseDate } from "../utils/formatters";
import {
  getPrimarySupplier,
  getSupplierList,
  normalizeSupplierList,
  supplierListToText,
} from "../utils/suppliers";

const blankProduct = {
  code: "",
  barcode: "",
  category: "",
  productType: "",
  tags: [],
  tagsText: "",
  name: "",
  stock: 0,
  unit: "",
  reorderPoint: 0,
  supplier: "",
  suppliersText: "",
  cost: 0,
  tax: "-",
  price: 0,
  expiryDate: "-",
  location: "",
  status: "ขายอยู่",
};

const defaultStatusFilter = "ทั้งหมดไม่รวมเลิกขาย";
const statusOptions = ["ขายอยู่", "Pre Order", "วัตถุดิบ", "ของแถม", "ทดลองขาย", "สินค้าหมด", "เลิกขาย"];
const statusFilterOptions = [defaultStatusFilter, "ทั้งหมด", ...statusOptions];
const taxOptions = ["รวม VAT", "VAT บวกเพิ่ม", "ไม่มี VAT", "ปลอด VAT", "-"];
const actionOptions = [
  "เปิดสตอค",
  "ตั้งสตอค",
  "ปิดสตอค",
  "พรีออเดอร์",
  "ไม่ขาย",
  "ยังไม่ได้เปิดสตอค",
  "ตั้งสตอค sale",
];
const masterTypes = {
  productType: {
    label: "ประเภทสินค้า",
    field: "productType",
  },
  category: {
    label: "หมวดหมู่",
    field: "category",
  },
  supplier: {
    label: "Supplier",
    field: "supplier",
  },
};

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

function getProductAction(product) {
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

function createMasterItems(items, field, getValues) {
  const values = items.flatMap((item) => {
    if (getValues) {
      return getValues(item);
    }

    return [item[field]];
  });

  return Array.from(new Set(values.filter(Boolean)))
    .sort(compareText)
    .map((name) => ({ name, status: "ใช้งานอยู่" }));
}

function normalizeMasterName(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function compactMasterName(name) {
  return normalizeMasterName(name).replace(/\s/g, "");
}

function getEditDistance(first, second) {
  const firstLength = first.length;
  const secondLength = second.length;
  const distances = Array.from({ length: firstLength + 1 }, (_, row) =>
    Array.from({ length: secondLength + 1 }, (_, column) => (row === 0 ? column : column === 0 ? row : 0))
  );

  for (let row = 1; row <= firstLength; row += 1) {
    for (let column = 1; column <= secondLength; column += 1) {
      const cost = first[row - 1] === second[column - 1] ? 0 : 1;
      distances[row][column] = Math.min(
        distances[row - 1][column] + 1,
        distances[row][column - 1] + 1,
        distances[row - 1][column - 1] + cost
      );
    }
  }

  return distances[firstLength][secondLength];
}

function findSimilarMasterNames(name, items) {
  const compactName = compactMasterName(name);

  if (compactName.length < 2) {
    return [];
  }

  return items
    .filter((item) => {
      const compactItemName = compactMasterName(item.name);

      if (compactItemName === compactName) {
        return false;
      }

      if (compactItemName.includes(compactName) || compactName.includes(compactItemName)) {
        return true;
      }

      return getEditDistance(compactName, compactItemName) <= 2;
    })
    .map((item) => item.name)
    .slice(0, 3);
}

export function ProductDatabasePage({ productItems, setProductItems }) {
  const [categoryItems, setCategoryItems] = useState(() => createMasterItems(productItems, "category"));
  const [productTypeItems, setProductTypeItems] = useState(() => createMasterItems(productItems, "productType"));
  const [supplierItems, setSupplierItems] = useState(() =>
    createMasterItems(productItems, "supplier", (product) => getSupplierList(product))
  );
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
  const [masterForm, setMasterForm] = useState(null);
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

  const productTypes = useMemo(() => ["ทั้งหมด", ...productTypeItems.map((item) => item.name)], [productTypeItems]);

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
      const matchesCategory =
        selectedCategory === "ทั้งหมด" || product.category === selectedCategory;
      const matchesProductType =
        selectedProductType === "ทั้งหมด" || product.productType === selectedProductType;
      const matchesSupplier =
        selectedSupplier === "ทั้งหมด" || getSupplierList(product).includes(selectedSupplier);
      const matchesStockFilter =
        selectedStockFilter === "ทั้งหมด" || product.stock < product.reorderPoint;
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
      productType: activeProductTypes[0] || "",
      category: activeCategories[0] || "",
      supplier: activeSuppliers[0] || "",
      suppliersText: activeSuppliers[0] || "",
      tax: "-",
      tagsText: "",
    });
    setIsFormOpen(true);
  }

  function openEditForm(product) {
    setEditingCode(product.code);
    setFormProduct({
      ...product,
      tax: product.tax || "-",
      tagsText: (product.tags || []).join(", "),
      suppliersText: supplierListToText(product.suppliers ?? product.supplier),
    });
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingCode(null);
    setFormProduct(blankProduct);
  }

  function openMasterForm(type) {
    setMasterForm({
      allowSimilar: false,
      name: "",
      status: "ใช้งานอยู่",
      type,
    });
  }

  function closeMasterForm() {
    setMasterForm(null);
  }

  function updateFormValue(field, value) {
    const numberFields = ["stock", "reorderPoint", "cost", "price"];
    const nextValue = numberFields.includes(field) ? Number(value) : value;

    setFormProduct((current) => ({
      ...current,
      [field]: nextValue,
    }));
  }

  function prepareProductForSave(product) {
    const { suppliersText, tagsText, ...productData } = product;
    const suppliers = normalizeSupplierList(suppliersText);

    return {
      ...productData,
      supplier: suppliers[0] || "",
      suppliers,
      tags: tagsText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };
  }

  function saveProduct(event) {
    event.preventDefault();
    const savedProduct = prepareProductForSave(formProduct);
    const savedSuppliers = getSupplierList(savedProduct);

    if (editingCode) {
      setProductItems((current) =>
        current.map((product) => (product.code === editingCode ? savedProduct : product))
      );
    } else {
      setProductItems((current) => [savedProduct, ...current]);
      setSelectedCategory("ทั้งหมด");
                setSelectedProductType("ทั้งหมด");
      setSelectedSupplier("ทั้งหมด");
      setSelectedStockFilter("ทั้งหมด");
      setSelectedStatus(defaultStatusFilter);
      setSelectedTax("ทั้งหมด");
      setSelectedAction("ทั้งหมด");
    }

    if (savedSuppliers.length > 0) {
      setSupplierItems((current) =>
        Array.from(
          new Map(
            [...current, ...savedSuppliers.map((name) => ({ name, status: "ใช้งานอยู่" }))].map((item) => [
              item.name,
              item,
            ])
          ).values()
        ).sort((first, second) => compareText(first.name, second.name))
      );
    }

    closeForm();
  }

  function saveMasterItem(event) {
    event.preventDefault();

    if (!masterForm) {
      return;
    }

    const cleanName = masterForm.name.trim().replace(/\s+/g, " ");
    const targetItems = getMasterItems(masterForm.type);
    const exactMatch = targetItems.some(
      (item) => normalizeMasterName(item.name) === normalizeMasterName(cleanName)
    );
    const similarNames = findSimilarMasterNames(cleanName, targetItems);

    if (!cleanName || exactMatch || (similarNames.length > 0 && !masterForm.allowSimilar)) {
      return;
    }

    const nextItem = { name: cleanName, status: masterForm.status };
    const updateItems = (items) => [...items, nextItem].sort((first, second) => compareText(first.name, second.name));

    updateMasterItems(masterForm.type, updateItems);

    closeMasterForm();
  }

  function disableProduct(product) {
    const confirmed = window.confirm(`ยืนยันปิดใช้งาน ${product.code} ${product.name} ใช่ไหม?`);

    if (!confirmed) {
      return;
    }

    setProductItems((current) =>
      current.map((item) =>
        item.code === product.code ? { ...item, status: "เลิกขาย", stockAction: "ไม่ขาย" } : item
      )
    );
  }

  function getMasterItems(type) {
    if (type === "category") {
      return categoryItems;
    }

    if (type === "productType") {
      return productTypeItems;
    }

    return supplierItems;
  }

  function updateMasterItems(type, updateItems) {
    if (type === "category") {
      setCategoryItems(updateItems);
      return;
    }

    if (type === "productType") {
      setProductTypeItems(updateItems);
      return;
    }

    setSupplierItems(updateItems);
  }

  const masterItems = masterForm ? getMasterItems(masterForm.type) : [];
  const masterLabel = masterForm ? masterTypes[masterForm.type].label : "";
  const masterNeedsSpace = masterLabel === "Supplier";
  const masterTitle = masterNeedsSpace ? `สร้าง ${masterLabel}` : `สร้าง${masterLabel}`;
  const masterNameLabel = masterNeedsSpace ? `ชื่อ ${masterLabel}` : `ชื่อ${masterLabel}`;
  const masterListLabel = masterNeedsSpace ? `${masterLabel}ที่มีอยู่` : `${masterLabel}ที่มีอยู่`;
  const masterSaveLabel = masterNeedsSpace ? `บันทึก ${masterLabel}` : `บันทึก${masterLabel}`;
  const masterCleanName = masterForm ? masterForm.name.trim().replace(/\s+/g, " ") : "";
  const hasMasterDuplicate =
    Boolean(masterCleanName) &&
    masterItems.some((item) => normalizeMasterName(item.name) === normalizeMasterName(masterCleanName));
  const similarMasterNames = masterCleanName ? findSimilarMasterNames(masterCleanName, masterItems) : [];
  const canSaveMaster =
    Boolean(masterCleanName) &&
    !hasMasterDuplicate &&
    (similarMasterNames.length === 0 || masterForm?.allowSimilar);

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
            <button className="secondary-action" onClick={() => searchRef.current?.focus()}>
              <Search size={18} />
              <span>สแกน / ค้นหา</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("category")}>
              <Plus size={18} />
              <span>สร้างหมวดหมู่</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("productType")}>
              <Plus size={18} />
              <span>สร้างประเภทสินค้า</span>
            </button>
            <button className="secondary-action" onClick={() => openMasterForm("supplier")}>
              <Plus size={18} />
              <span>สร้าง Supplier</span>
            </button>
            <button className="primary-action" onClick={openCreateForm}>
              <Plus size={18} />
              <span>เพิ่มสินค้า</span>
            </button>
          </div>
        </div>

        {masterForm && (
          <form className="master-form" onSubmit={saveMasterItem}>
            <div className="form-head">
              <div>
                <h3>{masterTitle}</h3>
                <p>ข้อมูลนี้จะถูกใช้เป็นตัวเลือกกลางในฟอร์มสินค้า เพื่อกันชื่อซ้ำและสะกดไม่ตรงกัน</p>
              </div>
              <button aria-label="ปิดฟอร์ม" className="icon-action" type="button" onClick={closeMasterForm}>
                <X size={18} />
              </button>
            </div>

            <div className="master-grid">
              <label>
                {masterNameLabel}
                <input
                  autoFocus
                  required
                  value={masterForm.name}
                  onChange={(event) =>
                    setMasterForm((current) => ({
                      ...current,
                      allowSimilar: false,
                      name: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                สถานะ
                <select
                  value={masterForm.status}
                  onChange={(event) =>
                    setMasterForm((current) => ({ ...current, status: event.target.value }))
                  }
                >
                  <option value="ใช้งานอยู่">ใช้งานอยู่</option>
                  <option value="ไม่ใช้งานแล้ว">ไม่ใช้งานแล้ว</option>
                </select>
              </label>
            </div>

            {hasMasterDuplicate && (
              <div className="form-alert danger">
                <AlertTriangle size={17} />
                <span>มี{masterLabel}ชื่อนี้อยู่แล้ว กรุณาเลือกจากรายการเดิม</span>
              </div>
            )}

            {!hasMasterDuplicate && similarMasterNames.length > 0 && (
              <div className="form-alert warning">
                <AlertTriangle size={17} />
                <div>
                  <strong>พบชื่อที่คล้ายกัน: {similarMasterNames.join(", ")}</strong>
                  <label className="inline-check">
                    <input
                      checked={masterForm.allowSimilar}
                      type="checkbox"
                      onChange={(event) =>
                        setMasterForm((current) => ({ ...current, allowSimilar: event.target.checked }))
                      }
                    />
                    ยืนยันว่าต้องการสร้างชื่อใหม่นี้จริง
                  </label>
                </div>
              </div>
            )}

            <div className="master-list">
              <span>{masterListLabel}</span>
              <div>
                {masterItems.map((item) => (
                  <small className={item.status === "ใช้งานอยู่" ? "master-chip" : "master-chip inactive"} key={item.name}>
                    {item.name}
                  </small>
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button className="secondary-action" type="button" onClick={closeMasterForm}>
                <X size={18} />
                <span>ยกเลิก</span>
              </button>
              <button className="primary-action" disabled={!canSaveMaster} type="submit">
                <Check size={18} />
                <span>{masterSaveLabel}</span>
              </button>
            </div>
          </form>
        )}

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
                ประเภทสินค้า
                <select required value={formProduct.productType} onChange={(event) => updateFormValue("productType", event.target.value)}>
                  {Array.from(new Set([...activeProductTypes, formProduct.productType].filter(Boolean))).sort(compareText).map((productType) => (
                    <option key={productType} value={productType}>
                      {productType}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                หมวดหมู่
                <select required value={formProduct.category} onChange={(event) => updateFormValue("category", event.target.value)}>
                  {Array.from(new Set([...activeCategories, formProduct.category].filter(Boolean))).sort(compareText).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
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
                <textarea
                  rows={3}
                  value={formProduct.suppliersText}
                  onChange={(event) => updateFormValue("suppliersText", event.target.value)}
                  placeholder="ใส่ได้หลายบรรทัด หรือคั่นด้วยเครื่องหมาย ,"
                />
              </label>
              <label>
                ต้นทุน
                <input min="0" step="0.01" type="number" value={formProduct.cost} onChange={(event) => updateFormValue("cost", event.target.value)} />
              </label>
              <label>
                ภาษี
                <select value={formProduct.tax} onChange={(event) => updateFormValue("tax", event.target.value)}>
                  {taxOptions.map((tax) => (
                    <option key={tax} value={tax}>
                      {tax}
                    </option>
                  ))}
                </select>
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
                แท็ก / คำค้น
                <input value={formProduct.tagsText} onChange={(event) => updateFormValue("tagsText", event.target.value)} />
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
            ภาษี
            <select value={selectedTax} onChange={(event) => setSelectedTax(event.target.value)}>
              {taxes.map((tax) => (
                <option key={tax} value={tax}>
                  {tax}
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
