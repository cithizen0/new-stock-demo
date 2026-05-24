import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  MessageSquare,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { formatDate, formatNumber, parseDate } from "../utils/formatters";
import { skuNoteTypes } from "../data/skuNotes";
import { compareText, getProductAction } from "../data/productStore";
import { StatusBadge } from "../components/StatusBadge";
import { SupplierCell } from "../components/SupplierCell";

const expiryWarningDays = 90;
const monitorStoragePrefix = "small-stock:stock-monitor-columns";
const defaultNotePerformers = ["สมชาย", "สมหญิง", "อรุณ", "พนักงานหน้างาน"];
const expiringSoonWindowOptions = [
  { label: "6 เดือน", value: 180 },
  { label: "3 เดือน", value: 90 },
  { label: "1 เดือน", value: 30 },
];

const actionToneMap = {
  "ตั้งสตอค": "setup",
  "ตั้งสตอค sale": "sale-setup",
  "ปิดสตอค": "closed",
  "พรีออเดอร์": "preorder",
  "ไม่ขาย": "not-sale",
  "ยังไม่เปิดสตอค": "pending",
  "เปิดสตอค": "open",
};

const monitorOptionalColumns = [
  {
    defaultVisible: true,
    key: "order",
    label: "ลำดับ",
    width: 64,
    render: (_product, context) => context.rowIndex + 1,
  },
  {
    defaultVisible: true,
    key: "category",
    label: "หมวดหมู่",
    width: 130,
    render: (product) => product.category,
  },
  {
    defaultVisible: true,
    key: "productType",
    label: "ประเภทสินค้า",
    width: 140,
    render: (product) => product.productType,
  },
  {
    defaultVisible: true,
    key: "reorderPoint",
    label: "จุดเตือน",
    width: 88,
    render: (product) => product.reorderPoint,
  },
  {
    defaultVisible: true,
    key: "supplier",
    label: "Supplier",
    width: 190,
    render: (product, context) => (
      <SupplierCell
        onToggleOpen={context.onToggleSupplier}
        openSupplierCode={context.openSupplierCode}
        product={product}
      />
    ),
  },
  {
    defaultVisible: true,
    key: "cost",
    label: "ต้นทุน",
    width: 96,
    render: (product) => formatNumber(product.cost, 2),
  },
  {
    defaultVisible: true,
    key: "expiryDate",
    label: "หมดอายุ",
    width: 104,
    render: (product) => formatDate(product.expiryDate),
  },
  {
    defaultVisible: true,
    key: "location",
    label: "จัดเก็บ",
    width: 84,
    render: (product) => product.location,
  },
  {
    defaultVisible: true,
    key: "status",
    label: "สถานะ",
    width: 120,
    render: (product) => <StatusBadge product={product} />,
  },
  {
    defaultVisible: true,
    key: "action",
    label: "Action",
    width: 128,
    render: (product) => {
      const stockAction = getProductAction(product);
      const actionTone = actionToneMap[stockAction] || "open";

      return <span className={`action-badge ${actionTone}`}>{stockAction}</span>;
    },
  },
  {
    defaultVisible: true,
    key: "note",
    label: "หมายเหตุ",
    width: 104,
    render: (product, context) => {
      const noteCounts = context.getNoteCounts(product.code);

      return (
        <button
          className={noteCounts.active > 0 ? "note-badge note-badge-active" : "note-badge"}
          onClick={() => context.onSelectNote(product.code)}
          type="button"
          title="ดูหมายเหตุ"
        >
          <MessageSquare size={15} />
          <span>{noteCounts.total || "เพิ่ม"}</span>
        </button>
      );
    },
  },
];

const defaultVisibleOptionalColumnKeys = monitorOptionalColumns
  .filter((column) => column.defaultVisible)
  .map((column) => column.key);

function getMonitorPreferenceKey(userKey) {
  return `${monitorStoragePrefix}:${userKey || "default"}`;
}

function getAvailableOptionalColumnKeys() {
  return monitorOptionalColumns.map((column) => column.key);
}

function readVisibleOptionalColumnKeys(userKey) {
  if (typeof window === "undefined") {
    return defaultVisibleOptionalColumnKeys;
  }

  try {
    const rawValue = window.localStorage.getItem(getMonitorPreferenceKey(userKey));

    if (!rawValue) {
      return defaultVisibleOptionalColumnKeys;
    }

    const parsedValue = JSON.parse(rawValue);

    if (!Array.isArray(parsedValue)) {
      return defaultVisibleOptionalColumnKeys;
    }

    const availableKeys = new Set(getAvailableOptionalColumnKeys());
    const sanitizedKeys = parsedValue.filter((key) => availableKeys.has(key));

    return sanitizedKeys.length > 0 ? sanitizedKeys : defaultVisibleOptionalColumnKeys;
  } catch {
    return defaultVisibleOptionalColumnKeys;
  }
}

function formatNoteDate(value) {
  return new Intl.DateTimeFormat("th-TH", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getNoteTypeLabel(value) {
  return skuNoteTypes.find((item) => item.value === value)?.label || "ข้อมูล";
}

function getNotePerformerOptions(userKey) {
  return Array.from(new Set([userKey, ...defaultNotePerformers].filter(Boolean)));
}

function getExpiryDiffDays(product) {
  const expiryDate = parseDate(product.expiryDate);

  if (!expiryDate) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((expiryDate.getTime() - today.getTime()) / 86400000);
}

function isLowStockAutoGroupProduct(product) {
  return product.stock <= product.reorderPoint;
}

function isExpiryWarningAutoGroupProduct(product, warningDays = expiryWarningDays) {
  const diffDays = getExpiryDiffDays(product);

  return diffDays !== null && diffDays > 0 && diffDays <= warningDays;
}

function isExpiredAutoGroupProduct(product) {
  const diffDays = getExpiryDiffDays(product);

  return diffDays !== null && diffDays <= 0;
}

function findProductByCodeOrBarcode(items, value) {
  const cleanValue = value.trim().toLowerCase();

  return items.find(
    (product) =>
      product.code.toLowerCase() === cleanValue || (product.barcode || "").toLowerCase() === cleanValue
  );
}

function splitBulkProductTokens(value) {
  return String(value || "")
    .split(/[\n,;\t ]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildBulkAddPlan(items, existingCodes, rawValue) {
  const tokens = splitBulkProductTokens(rawValue);
  const seenCodes = new Set();
  const existingCodeSet = new Set(existingCodes);

  return tokens.map((token) => {
    const product = findProductByCodeOrBarcode(items, token);

    if (!product) {
      return {
        product: null,
        status: "missing",
        token,
      };
    }

    if (seenCodes.has(product.code)) {
      return {
        product,
        status: "duplicate",
        token,
      };
    }

    if (existingCodeSet.has(product.code)) {
      return {
        product,
        status: "exists",
        token,
      };
    }

    seenCodes.add(product.code);

    return {
      product,
      status: "add",
      token,
    };
  });
}

function compareMonitorProducts(first, second) {
  const firstWarning = first.stock <= first.reorderPoint;
  const secondWarning = second.stock <= second.reorderPoint;

  if (firstWarning !== secondWarning) {
    return firstWarning ? -1 : 1;
  }

  const firstExpiry = parseDate(first.expiryDate);
  const secondExpiry = parseDate(second.expiryDate);

  if (firstExpiry && secondExpiry && firstExpiry.getTime() !== secondExpiry.getTime()) {
    return firstExpiry.getTime() - secondExpiry.getTime();
  }

  if (firstExpiry && !secondExpiry) {
    return -1;
  }

  if (!firstExpiry && secondExpiry) {
    return 1;
  }

  if (first.stock !== second.stock) {
    return first.stock - second.stock;
  }

  return first.name.localeCompare(second.name, "th", { numeric: true, sensitivity: "base" });
}

function getMonitorSortValue(product, key) {
  if (key === "code") {
    return product.code || "";
  }

  if (key === "name") {
    return product.name || "";
  }

  if (key === "stock") {
    return product.stock ?? 0;
  }

  if (key === "category") {
    return product.category || "";
  }

  if (key === "productType") {
    return product.productType || "";
  }

  if (key === "reorderPoint") {
    return product.reorderPoint ?? 0;
  }

  if (key === "supplier") {
    return product.supplier || "";
  }

  if (key === "cost") {
    return product.cost ?? 0;
  }

  if (key === "expiryDate") {
    return product.expiryDate || "";
  }

  if (key === "location") {
    return product.location || "";
  }

  if (key === "status") {
    return product.status || "";
  }

  if (key === "action") {
    return getProductAction(product);
  }

  return "";
}

function compareMonitorProductsByKey(first, second, key) {
  if (key === "stock" || key === "reorderPoint" || key === "cost") {
    return (first[key] ?? 0) - (second[key] ?? 0);
  }

  if (key === "expiryDate") {
    const firstExpiry = parseDate(first.expiryDate);
    const secondExpiry = parseDate(second.expiryDate);

    if (firstExpiry && secondExpiry && firstExpiry.getTime() !== secondExpiry.getTime()) {
      return firstExpiry.getTime() - secondExpiry.getTime();
    }

    if (firstExpiry && !secondExpiry) {
      return -1;
    }

    if (!firstExpiry && secondExpiry) {
      return 1;
    }

    return compareText(first.expiryDate || "", second.expiryDate || "");
  }

  return compareText(String(getMonitorSortValue(first, key)), String(getMonitorSortValue(second, key)));
}

function sortMonitorGroupProducts(products, sortConfig) {
  if (!sortConfig?.key) {
    return products;
  }

  return [...products].sort((first, second) => {
    const result = compareMonitorProductsByKey(first, second, sortConfig.key);
    return sortConfig.direction === "asc" ? result : -result;
  });
}

function isMonitorSortableColumn(key) {
  return ["category", "productType", "reorderPoint", "supplier", "cost", "expiryDate", "location", "status", "action"].includes(key);
}

const defaultAutoMonitorGroupDefinitions = [
  {
    description: "สินค้าที่คงเหลือต่ำกว่าจุดเตือน",
    id: "low-stock",
    name: "ต่ำกว่าจุดเตือน",
    mode: "auto",
    predicate: isLowStockAutoGroupProduct,
    sortConfig: {
      direction: "asc",
      key: "stock",
    },
  },
  {
    description: `สินค้าใกล้หมดอายุในช่วงไม่เกิน ${expiryWarningDays} วัน`,
    id: "expiring-soon",
    name: "เตือนใกล้หมดอายุ",
    mode: "auto",
    predicate: isExpiryWarningAutoGroupProduct,
    sortConfig: {
      direction: "asc",
      key: "expiryDate",
    },
  },
  {
    description: "สินค้าที่หมดอายุแล้ว",
    id: "expired",
    name: "หมดอายุแล้ว",
    mode: "auto",
    predicate: isExpiredAutoGroupProduct,
    sortConfig: {
      direction: "asc",
      key: "expiryDate",
    },
  },
];

const defaultManualMonitorGroupDefinitions = [
  {
    description: "สินค้ากลุ่มสกินแคร์และอาหารเสริมที่ทีมต้องเช็กบ่อย",
    id: "skincare",
    name: "สกินแคร์ / อาหารเสริม",
    predicate: (product) => product.category === "สกินแคร์",
  },
  {
    description: "กลุ่มน้ำหอมและสินค้าที่เกี่ยวกับ JANUA",
    id: "fragrance",
    name: "น้ำหอม JANUA",
    predicate: (product) => product.category === "น้ำหอม",
  },
  {
    description: "สินค้ากลุ่มช่องปากสำหรับทวนสต็อกและวันหมดอายุ",
    id: "oral",
    name: "ช่องปาก / WonderSmile",
    predicate: (product) => product.category === "ช่องปาก",
  },
  {
    description: "กลุ่มสินค้าอุปกรณ์เสริมที่หยิบใช้งานบ่อย",
    id: "accessories",
    name: "อุปกรณ์เสริม",
    predicate: (product) => product.category === "อุปกรณ์เสริม",
  },
];

const bulkAddStatusMeta = {
  add: {
    className: "success",
    label: "เพิ่มได้",
  },
  duplicate: {
    className: "warning",
    label: "ซ้ำในรายการ",
  },
  exists: {
    className: "neutral",
    label: "มีในกลุ่มแล้ว",
  },
  missing: {
    className: "danger",
    label: "ไม่พบสินค้า",
  },
};

const defaultMonitorGroupDefinitions = [
  ...defaultAutoMonitorGroupDefinitions,
  ...defaultManualMonitorGroupDefinitions,
];

function createMonitorGroup({ id, name, description, productCodes, source, createdAt = null }) {
  return {
    createdAt,
    description,
    id,
    name,
    productCodes,
    source,
  };
}

function buildAutoMonitorGroup(items, definition) {
  const productCodes = items
    .filter(definition.predicate)
    .sort((first, second) => compareText(first.code, second.code))
    .map((product) => product.code);

  return createMonitorGroup({
    description: definition.description,
    id: definition.id,
    name: definition.name,
    productCodes,
    source: "auto",
  });
}

function createMonitorGroupId(name) {
  const baseId =
    name
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-ก-๙]/g, "") || "custom-group";

  return `${baseId}-${Date.now()}`;
}

function createCustomMonitorGroup(name, description) {
  return createMonitorGroup({
    createdAt: new Date().toISOString(),
    description: description || "กลุ่มติดตามที่สร้างเพิ่มเอง",
    id: createMonitorGroupId(name),
    name,
    productCodes: [],
    source: "custom",
  });
}

function mergeMonitorGroups(defaultGroups, defaultOverrides, customGroups) {
  const mergedDefaultGroups = defaultGroups.map((group) => {
    if (group.source !== "default") {
      return group;
    }

    const override = defaultOverrides[group.id];

    if (!override) {
      return group;
    }

    return createMonitorGroup({
      ...group,
      ...override,
      source: "default",
    });
  });

  return [...mergedDefaultGroups, ...customGroups];
}

function getDefaultAutoGroupSortConfig(group) {
  if (!group || group.source !== "auto") {
    return null;
  }

  return group.id === "low-stock"
    ? { key: "stock", direction: "asc" }
    : group.id === "expired"
      ? { key: "expiryDate", direction: "desc" }
      : { key: "expiryDate", direction: "asc" };
}

function getAutoGroupEmptyMessage(group, expiringSoonWindowDays = expiryWarningDays) {
  if (!group) {
    return "ไม่มีสินค้าในกลุ่มนี้";
  }

  if (group.id === "low-stock") {
    return "ตอนนี้ไม่มีสินค้าที่ต่ำกว่าจุดเตือน";
  }

  if (group.id === "expiring-soon") {
    return `ตอนนี้ไม่มีสินค้าเตือนใกล้หมดอายุในช่วง ${getExpiringSoonWindowLabel(expiringSoonWindowDays)}`;
  }

  if (group.id === "expired") {
    return "ตอนนี้ไม่มีสินค้าที่หมดอายุแล้ว";
  }

  return "ตอนนี้ไม่มีสินค้าในกลุ่มนี้";
}

function orderMonitorGroups(groups, groupOrder) {
  if (!groupOrder.length) {
    return groups;
  }

  const groupMap = new Map(groups.map((group) => [group.id, group]));
  const orderedGroups = groupOrder.map((groupId) => groupMap.get(groupId)).filter(Boolean);
  const remainingGroups = groups.filter((group) => !groupOrder.includes(group.id));

  return [...orderedGroups, ...remainingGroups];
}

function reconcileMonitorGroupOrder(groups, currentOrder) {
  const availableIds = new Set(groups.map((group) => group.id));
  const keptOrder = currentOrder.filter((groupId) => availableIds.has(groupId));
  const missingIds = groups.map((group) => group.id).filter((groupId) => !keptOrder.includes(groupId));

  return [...keptOrder, ...missingIds];
}

function updateMonitorGroupProductCodes(group, nextCodes, setDefaultGroupOverrides, setCustomGroups) {
  if (group.source === "custom") {
    setCustomGroups((current) =>
      current.map((entry) => (entry.id === group.id ? { ...entry, productCodes: nextCodes } : entry))
    );
    return;
  }

  if (group.source === "default") {
    setDefaultGroupOverrides((current) => ({
      ...current,
      [group.id]: {
        ...(current[group.id] || {}),
        productCodes: nextCodes,
      },
    }));
  }
}

function isDuplicateMonitorGroupName(groups, name) {
  return groups.some((group) => group.name.trim().toLowerCase() === name.trim().toLowerCase());
}

function isDuplicateMonitorGroupNameExceptId(groups, name, excludeId) {
  return groups.some(
    (group) => group.id !== excludeId && group.name.trim().toLowerCase() === name.trim().toLowerCase()
  );
}

function getNoteCounts(notes, code) {
  const codeNotes = notes.filter((note) => note.sku === code);
  return {
    total: codeNotes.length,
    active: codeNotes.filter((note) => note.isActive).length,
  };
}

function getVisibleOptionalColumns(keys) {
  const keySet = new Set(keys);
  return monitorOptionalColumns.filter((column) => keySet.has(column.key));
}

function getMonitorGroupSearchIndex(product) {
  return [product.code, product.barcode, product.name, ...(product.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function getExpiringSoonWindowLabel(days) {
  if (days >= 180) {
    return "6 เดือน";
  }

  if (days >= 90) {
    return "3 เดือน";
  }

  return "1 เดือน";
}

function getExpiringSoonWindowDescription(days) {
  return `สินค้าใกล้หมดอายุในช่วงไม่เกิน ${getExpiringSoonWindowLabel(days)}`;
}

function createDefaultMonitorGroups(items, expiringSoonWindowDays) {
  const autoGroups = [
    createMonitorGroup({
      description: "สินค้าที่คงเหลือต่ำกว่าจุดเตือน",
      id: "low-stock",
      name: "ต่ำกว่าจุดเตือน",
      productCodes: items
        .filter(isLowStockAutoGroupProduct)
        .sort((first, second) => compareText(first.code, second.code))
        .map((product) => product.code),
      source: "auto",
    }),
    createMonitorGroup({
      description: getExpiringSoonWindowDescription(expiringSoonWindowDays),
      id: "expiring-soon",
      name: "เตือนใกล้หมดอายุ",
      productCodes: items
        .filter((product) => isExpiryWarningAutoGroupProduct(product, expiringSoonWindowDays))
        .sort((first, second) => compareText(first.code, second.code))
        .map((product) => product.code),
      source: "auto",
    }),
    createMonitorGroup({
      description: "สินค้าที่หมดอายุแล้ว",
      id: "expired",
      name: "หมดอายุแล้ว",
      productCodes: items
        .filter(isExpiredAutoGroupProduct)
        .sort((first, second) => compareText(first.code, second.code))
        .map((product) => product.code),
      source: "auto",
    }),
  ];

  const manualGroups = defaultManualMonitorGroupDefinitions.map((definition) =>
    createMonitorGroup({
      description: definition.description,
      id: definition.id,
      name: definition.name,
      productCodes: items
        .filter(definition.predicate)
        .sort((first, second) => compareText(first.code, second.code))
        .map((product) => product.code),
      source: "default",
    })
  );

  return [...autoGroups, ...manualGroups];
}

export function StockMonitorPage({ noteStore, onEditProduct, productItems, userKey }) {
  const [expiringSoonWindowDays, setExpiringSoonWindowDays] = useState(expiryWarningDays);
  const defaultGroups = useMemo(
    () => createDefaultMonitorGroups(productItems, expiringSoonWindowDays),
    [expiringSoonWindowDays, productItems]
  );
  const [defaultGroupOverrides, setDefaultGroupOverrides] = useState({});
  const [customGroups, setCustomGroups] = useState([]);
  const [groupSortConfigs, setGroupSortConfigs] = useState({});
  const [groupDraftOrders, setGroupDraftOrders] = useState({});
  const [selectedGroupId, setSelectedGroupId] = useState(defaultMonitorGroupDefinitions[0]?.id || "");
  const [groupOrder, setGroupOrder] = useState(() => defaultMonitorGroupDefinitions.map((group) => group.id));
  const [isAddProductsModalOpen, setIsAddProductsModalOpen] = useState(false);
  const [addProductsDraftText, setAddProductsDraftText] = useState("");
  const [groupSearchText, setGroupSearchText] = useState("");
  const [message, setMessage] = useState("");
  const [selectedNoteSku, setSelectedNoteSku] = useState("");
  const [isNoteDrawerOpen, setIsNoteDrawerOpen] = useState(false);
  const [isColumnMenuOpen, setIsColumnMenuOpen] = useState(false);
  const [isAddGroupOpen, setIsAddGroupOpen] = useState(false);
  const [openSupplierCode, setOpenSupplierCode] = useState(null);
  const [visibleOptionalColumnKeys, setVisibleOptionalColumnKeys] = useState(() =>
    readVisibleOptionalColumnKeys(userKey)
  );
  const [newGroupDraft, setNewGroupDraft] = useState({
    description: "",
    name: "",
  });
  const [editGroupDraft, setEditGroupDraft] = useState({
    description: "",
    name: "",
  });
  const [editingGroupId, setEditingGroupId] = useState("");
  const [noteDraft, setNoteDraft] = useState({
    noteText: "",
    noteType: "warning",
    performedBy: userKey || "default",
  });
  const [isNoteFormOpen, setIsNoteFormOpen] = useState(false);
  const mergedGroups = useMemo(
    () => mergeMonitorGroups(defaultGroups, defaultGroupOverrides, customGroups),
    [customGroups, defaultGroupOverrides, defaultGroups]
  );
  const groups = useMemo(() => orderMonitorGroups(mergedGroups, groupOrder), [groupOrder, mergedGroups]);
  const selectedGroup = groups.find((group) => group.id === selectedGroupId) || groups[0] || null;
  const isSelectedGroupAuto = selectedGroup?.source === "auto";
  const isExpiringSoonGroup = selectedGroup?.id === "expiring-soon";
  const editingGroup = editingGroupId ? groups.find((group) => group.id === editingGroupId) || null : null;

  useEffect(() => {
    setVisibleOptionalColumnKeys(readVisibleOptionalColumnKeys(userKey));
    setIsColumnMenuOpen(false);
  }, [userKey]);

  useEffect(() => {
    setNoteDraft((current) => ({
      ...current,
      performedBy: userKey || "default",
    }));
  }, [userKey]);

  useEffect(() => {
    setGroupOrder((current) => reconcileMonitorGroupOrder(mergedGroups, current));
  }, [mergedGroups]);

  useEffect(() => {
    if (!groups.length) {
      return;
    }

    if (!selectedGroup || !groups.some((group) => group.id === selectedGroupId)) {
      setSelectedGroupId(groups[0].id);
    }
  }, [groups, selectedGroup, selectedGroupId]);

  useEffect(() => {
    setGroupSearchText("");
  }, [selectedGroupId]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      getMonitorPreferenceKey(userKey),
      JSON.stringify(visibleOptionalColumnKeys)
    );
  }, [userKey, visibleOptionalColumnKeys]);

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

  const groupProducts = useMemo(
    () => {
      const productCodes =
        selectedGroup?.source === "auto"
          ? selectedGroup?.productCodes ?? []
          : groupDraftOrders[selectedGroup?.id] ?? selectedGroup?.productCodes ?? [];

      return productCodes.map((code) => productItems.find((product) => product.code === code)).filter(Boolean);
    },
    [groupDraftOrders, productItems, selectedGroup]
  );
  const selectedGroupSortConfig = selectedGroup
    ? groupSortConfigs[selectedGroup.id] || getDefaultAutoGroupSortConfig(selectedGroup)
    : null;
  const visibleGroupProducts = useMemo(
    () => {
      const sortedProducts = sortMonitorGroupProducts(groupProducts, selectedGroupSortConfig);
      const query = groupSearchText.trim().toLowerCase();

      if (!query) {
        return sortedProducts;
      }

      return sortedProducts.filter((product) => getMonitorGroupSearchIndex(product).includes(query));
    },
    [groupProducts, groupSearchText, selectedGroupSortConfig]
  );
  const selectedGroupDraftOrder =
    selectedGroup?.source === "auto"
      ? selectedGroup?.productCodes ?? []
      : groupDraftOrders[selectedGroup?.id] ?? selectedGroup?.productCodes ?? [];
  const addProductsPlan = useMemo(
    () => buildBulkAddPlan(productItems, selectedGroupDraftOrder, addProductsDraftText),
    [addProductsDraftText, productItems, selectedGroupDraftOrder]
  );
  const addProductsSummary = useMemo(() => {
    const summary = {
      add: 0,
      duplicate: 0,
      exists: 0,
      missing: 0,
    };

    for (const entry of addProductsPlan) {
      summary[entry.status] += 1;
    }

    return summary;
  }, [addProductsPlan]);
  const isSelectedGroupOrderDirty =
    selectedGroup?.source !== "auto" &&
    (selectedGroupDraftOrder.length !== selectedGroup.productCodes.length ||
      selectedGroupDraftOrder.some((code, index) => code !== selectedGroup.productCodes[index]));

  const selectedNoteProduct = groupProducts.find((product) => product.code === selectedNoteSku) || null;
  const selectedNotes = selectedNoteProduct
    ? noteStore.getNotesForSku(selectedNoteProduct.code)
    : [];
  const notePerformerOptions = useMemo(() => getNotePerformerOptions(userKey), [userKey]);

  const visibleOptionalColumns = useMemo(
    () => getVisibleOptionalColumns(visibleOptionalColumnKeys),
    [visibleOptionalColumnKeys]
  );
  const visibleOrderColumn = visibleOptionalColumns.find((column) => column.key === "order") || null;
  const visibleDetailColumns = visibleOptionalColumns.filter((column) => column.key !== "order");
  const visibleTableOptionalColumns = visibleDetailColumns;

  const monitorTableMinWidth = useMemo(() => {
    const fixedWidth = 120 + 260 + 112 + 138;
    const optionalWidth = visibleTableOptionalColumns.reduce((sum, column) => sum + column.width, 0);
    return fixedWidth + optionalWidth;
  }, [visibleTableOptionalColumns]);
  const isGroupSearchActive = groupSearchText.trim().length > 0;

  useEffect(() => {
    if (selectedNoteSku && !groupProducts.some((product) => product.code === selectedNoteSku)) {
      setSelectedNoteSku("");
      setIsNoteDrawerOpen(false);
    }
  }, [groupProducts, selectedNoteSku]);

  useEffect(() => {
    if (!selectedGroup) {
      return;
    }

    if (selectedGroup.source === "auto") {
      return;
    }

    setGroupDraftOrders((current) => {
      if (current[selectedGroup.id]) {
        return current;
      }

      return {
        ...current,
        [selectedGroup.id]: selectedGroup.productCodes,
      };
    });
  }, [selectedGroup]);

  function updateSelectedGroup(nextCodes) {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    updateMonitorGroupProductCodes(selectedGroup, nextCodes, setDefaultGroupOverrides, setCustomGroups);
  }

  function updateSelectedGroupDraft(nextCodes) {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    setGroupDraftOrders((current) => ({
      ...current,
      [selectedGroup.id]: nextCodes,
    }));
  }

  function clearSelectedGroupSort() {
    if (!selectedGroup) {
      return;
    }

    setGroupSortConfigs((current) => {
      if (!current[selectedGroup.id]) {
        return current;
      }

      const nextConfigs = { ...current };
      delete nextConfigs[selectedGroup.id];
      return nextConfigs;
    });
  }

  function setSelectedGroupSort(key) {
    if (!selectedGroup) {
      return;
    }

    setGroupSortConfigs((current) => {
      const currentConfig = current[selectedGroup.id];
      const nextDirection = currentConfig?.key === key && currentConfig.direction === "asc" ? "desc" : "asc";

      return {
        ...current,
        [selectedGroup.id]: {
          key,
          direction: nextDirection,
        },
      };
    });
  }

  function saveSelectedGroupOrder() {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    if (!window.confirm(`ยืนยันบันทึกลำดับของกลุ่ม ${selectedGroup.name} ใช่ไหม?`)) {
      return;
    }

    const nextCodes = selectedGroupDraftOrder;
    updateSelectedGroup(nextCodes);
    setMessage("บันทึกลำดับสินค้าในกลุ่มแล้ว");
    clearSelectedGroupSort();
  }

  function openAddProductsModal() {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    setAddProductsDraftText("");
    setIsAddProductsModalOpen(true);
  }

  function closeAddProductsModal() {
    setIsAddProductsModalOpen(false);
    setAddProductsDraftText("");
  }

  function requestCloseAddProductsModal() {
    if (!addProductsDraftText.trim()) {
      closeAddProductsModal();
      return;
    }

    if (!window.confirm("ยืนยันยกเลิกการเพิ่มสินค้าเข้ากลุ่มใช่ไหม?")) {
      return;
    }

    closeAddProductsModal();
  }

  function submitAddProductsModal(event) {
    event.preventDefault();

    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    const addableCodes = addProductsPlan
      .filter((entry) => entry.status === "add" && entry.product)
      .map((entry) => entry.product.code);

    if (addableCodes.length === 0) {
      setMessage("ไม่พบรายการที่เพิ่มเข้ากลุ่มได้");
      return;
    }

    const nextCodes = [
      ...selectedGroupDraftOrder,
      ...addableCodes.filter((code) => !selectedGroupDraftOrder.includes(code)),
    ];

    updateSelectedGroup(nextCodes);
    updateSelectedGroupDraft(nextCodes);
    setMessage(
      `เพิ่ม ${addableCodes.length} รายการเข้ากลุ่มแล้ว` +
        (addProductsSummary.missing > 0 || addProductsSummary.duplicate > 0 || addProductsSummary.exists > 0
          ? ` (พบไม่ตรง/ซ้ำ ${addProductsSummary.missing + addProductsSummary.duplicate + addProductsSummary.exists} รายการ)`
          : "")
    );
    closeAddProductsModal();
  }

  function moveProduct(productCode, direction) {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    const currentIndex = visibleGroupProducts.findIndex((product) => product.code === productCode);
    const nextIndex = currentIndex + direction;

    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= visibleGroupProducts.length) {
      return;
    }

    const nextProducts = [...visibleGroupProducts];
    [nextProducts[currentIndex], nextProducts[nextIndex]] = [nextProducts[nextIndex], nextProducts[currentIndex]];
    const nextCodes = nextProducts.map((product) => product.code);
    updateSelectedGroupDraft(nextCodes);
    clearSelectedGroupSort();
    setMessage("ย้ายตำแหน่งสินค้าแล้ว รอการบันทึก");
  }

  function removeProduct(productCode) {
    if (!selectedGroup || selectedGroup.source === "auto") {
      return;
    }

    const product = groupProducts.find((item) => item.code === productCode);

    if (!window.confirm(`ยืนยันลบ ${product?.code || productCode} ${product?.name || ""} ออกจากกลุ่มนี้?`)) {
      return;
    }

    const nextCodes = selectedGroupDraftOrder.filter((code) => code !== productCode);
    updateSelectedGroup(nextCodes);
    updateSelectedGroupDraft(nextCodes);

    if (selectedNoteSku === productCode) {
      setSelectedNoteSku("");
    }
  }

  function moveGroup(groupId, direction) {
    setGroupOrder((current) => {
      const currentIndex = current.indexOf(groupId);
      const nextIndex = currentIndex + direction;

      if (currentIndex === -1 || nextIndex < 0 || nextIndex >= current.length) {
        return current;
      }

      const nextOrder = [...current];
      [nextOrder[currentIndex], nextOrder[nextIndex]] = [nextOrder[nextIndex], nextOrder[currentIndex]];
      return nextOrder;
    });
    setMessage("จัดลำดับกลุ่มแล้ว");
  }

  function handleSaveNote(event) {
    event.preventDefault();

    if (!selectedNoteProduct) {
      return;
    }

    const noteText = noteDraft.noteText.trim();

    if (!noteText) {
      setMessage("กรอกข้อความหมายเหตุก่อนบันทึก");
      return;
    }

    noteStore.actions.addNote({
      createdBy: userKey || "default",
      noteText,
      performedBy: noteDraft.performedBy,
      noteType: noteDraft.noteType,
      sku: selectedNoteProduct.code,
    });

    setNoteDraft((current) => ({
      ...current,
      noteText: "",
      performedBy: userKey || "default",
    }));
    setIsNoteFormOpen(false);
    setMessage(`บันทึกหมายเหตุสำหรับ ${selectedNoteProduct.code} แล้ว`);
  }

  function selectProductNote(productCode) {
    setSelectedNoteSku(productCode);
    setIsNoteDrawerOpen(true);
    setIsNoteFormOpen(false);
    setMessage("");
  }

  function toggleVisibleOptionalColumn(columnKey) {
    setVisibleOptionalColumnKeys((current) =>
      current.includes(columnKey)
        ? current.filter((key) => key !== columnKey)
        : [...current, columnKey]
    );
  }

  function resetVisibleOptionalColumns() {
    setVisibleOptionalColumnKeys(defaultVisibleOptionalColumnKeys);
  }

  function handleCreateGroup(event) {
    event.preventDefault();

    const trimmedName = newGroupDraft.name.trim();
    const trimmedDescription = newGroupDraft.description.trim();

    if (!trimmedName) {
      setMessage("กรอกชื่อกลุ่มก่อนบันทึก");
      return;
    }

    if (isDuplicateMonitorGroupName(groups, trimmedName)) {
      setMessage("มีกลุ่มชื่อนี้อยู่แล้ว");
      return;
    }

    const nextGroup = createCustomMonitorGroup(trimmedName, trimmedDescription);

    setCustomGroups((current) => [...current, nextGroup]);
    setGroupOrder((current) => [nextGroup.id, ...current.filter((groupId) => groupId !== nextGroup.id)]);
    setSelectedGroupId(nextGroup.id);
    setIsAddGroupOpen(false);
    setNewGroupDraft({
      description: "",
      name: "",
    });
    setMessage(`สร้างกลุ่ม ${trimmedName} แล้ว`);
  }

  function startEditingGroup(group) {
    if (!group || group.source === "auto") {
      return;
    }

    setIsAddGroupOpen(false);
    setEditingGroupId(group.id);
    setEditGroupDraft({
      description: group.description || "",
      name: group.name,
    });
    setMessage("");
  }

  function cancelEditingGroup() {
    setEditingGroupId("");
    setEditGroupDraft({
      description: "",
      name: "",
    });
    setMessage("");
  }

  function handleUpdateGroup(event) {
    event.preventDefault();

    if (!editingGroup || editingGroup.source === "auto") {
      return;
    }

    const trimmedName = editGroupDraft.name.trim();
    const trimmedDescription = editGroupDraft.description.trim();

    if (!trimmedName) {
      setMessage("กรอกชื่อกลุ่มก่อนบันทึก");
      return;
    }

    if (isDuplicateMonitorGroupNameExceptId(groups, trimmedName, editingGroup.id)) {
      setMessage("มีกลุ่มชื่อนี้อยู่แล้ว");
      return;
    }

    if (editingGroup.source === "custom") {
      setCustomGroups((current) =>
        current.map((group) =>
          group.id === editingGroup.id
            ? {
                ...group,
                description: trimmedDescription,
                name: trimmedName,
              }
            : group
        )
      );
    } else {
      setDefaultGroupOverrides((current) => ({
        ...current,
        [editingGroup.id]: {
          ...(current[editingGroup.id] || {}),
          description: trimmedDescription,
          name: trimmedName,
        },
      }));
    }

    setEditingGroupId("");
    setEditGroupDraft({
      description: "",
      name: "",
    });
    setMessage(`อัปเดตชื่อกลุ่ม ${trimmedName} แล้ว`);
  }

  return (
    <main className="workspace">
      <section className="panel monitor-panel">
        <div className="panel-head">
          <div className="panel-title">
            <h1>
              Stock Monitor <span>จัดกลุ่มตามงานคลัง</span>
            </h1>
          </div>
          <div className="panel-actions monitor-panel-actions">
            <button className="secondary-action" onClick={openAddProductsModal} type="button">
              <Search size={18} />
              <span>ยิง barcode</span>
            </button>

            <div className="column-settings-shell">
              <button
                className="secondary-action"
                aria-expanded={isColumnMenuOpen}
                onClick={() => setIsColumnMenuOpen((current) => !current)}
                type="button"
              >
                <SlidersHorizontal size={18} />
                <span>คอลัมน์</span>
              </button>

              {isColumnMenuOpen && (
                <div className="column-settings-panel">
                  <div className="column-settings-head">
                    <div>
                      <strong>เลือกคอลัมน์ที่ต้องการแสดง</strong>
                    </div>
                    <button
                      className="icon-action"
                      onClick={() => setIsColumnMenuOpen(false)}
                      type="button"
                      title="ปิด"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="column-settings-list">
                    {monitorOptionalColumns.map((column) => (
                      <label className="column-setting-item" key={column.key}>
                        <span>
                          <strong>{column.label}</strong>
                        </span>
                        <input
                          checked={visibleOptionalColumnKeys.includes(column.key)}
                          onChange={() => toggleVisibleOptionalColumn(column.key)}
                          type="checkbox"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="column-settings-actions">
                    <button className="secondary-action" onClick={resetVisibleOptionalColumns} type="button">
                      รีเซ็ตค่าเริ่มต้น
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="monitor-layout">
          <aside className="group-panel" aria-label="กลุ่มติดตามสินค้า">
            <div className="group-panel-head">
              <div className="group-panel-head-row">
                <strong>กลุ่มติดตาม</strong>
                <button
                  className="secondary-action group-add-button"
                  onClick={() => {
                    setIsAddGroupOpen((current) => !current);
                    setEditingGroupId("");
                    setEditGroupDraft({ description: "", name: "" });
                    setMessage("");
                  }}
                  type="button"
                >
                  <Plus size={16} />
                  <span>กลุ่ม</span>
                </button>
              </div>
            </div>
            {isAddGroupOpen && (
              <form className="group-create-form" onSubmit={handleCreateGroup}>
                <strong className="group-form-title">สร้างกลุ่มใหม่</strong>
                <label>
                  ชื่อกลุ่ม
                  <input
                    value={newGroupDraft.name}
                    onChange={(event) =>
                      setNewGroupDraft((current) => ({ ...current, name: event.target.value }))
                    }
                  />
                </label>
                <label>
                  คำอธิบาย
                  <input
                    value={newGroupDraft.description}
                    onChange={(event) =>
                      setNewGroupDraft((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                  />
                </label>
                <div className="group-create-actions">
                  <button
                    className="secondary-action"
                    onClick={() => {
                      setIsAddGroupOpen(false);
                      setNewGroupDraft({ description: "", name: "" });
                      setMessage("");
                    }}
                    type="button"
                  >
                    ยกเลิก
                  </button>
                  <button className="primary-action" type="submit">
                    บันทึก
                  </button>
                </div>
              </form>
            )}
            <div className="group-list">
              {groups.map((group, index) => (
                <div className="group-list-item" key={group.id}>
                  <button
                    className={
                      group.id === selectedGroup?.id
                        ? group.source === "auto"
                          ? "group-button active auto"
                          : "group-button active"
                        : group.source === "auto"
                          ? "group-button auto"
                          : "group-button"
                    }
                    onClick={() => {
                      setSelectedGroupId(group.id);
                      setMessage("");
                    }}
                    title={group.name}
                    type="button"
                  >
                    <span className="group-button-label">
                      <strong>{group.name}</strong>
                    </span>
                  </button>
                  <div className="group-order-actions">
                    <button
                      aria-label={`ย้าย ${group.name} ขึ้น`}
                      className="icon-action"
                      disabled={index === 0}
                      onClick={() => moveGroup(group.id, -1)}
                      title="ย้ายขึ้น"
                      type="button"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      aria-label={`ย้าย ${group.name} ลง`}
                      className="icon-action"
                      disabled={index === groups.length - 1}
                      onClick={() => moveGroup(group.id, 1)}
                      title="ย้ายลง"
                      type="button"
                    >
                      <ArrowDown size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="monitor-content">
            <div className="monitor-head">
              <div>
                <div className="monitor-head-title-row">
                  <h2>{selectedGroup?.name || "ยังไม่มีกลุ่มติดตาม"}</h2>
                  {selectedGroup && !isSelectedGroupAuto && (
                    <button
                      aria-label={`แก้ไขชื่อกลุ่ม ${selectedGroup.name}`}
                      className="icon-action group-edit-button"
                      onClick={() => startEditingGroup(selectedGroup)}
                      title="แก้ไขกลุ่ม"
                      type="button"
                    >
                      <Pencil size={12} />
                    </button>
                  )}
                </div>
                <p>{selectedGroup?.description || "สร้างหรือเลือกกลุ่มเพื่อเริ่มติดตามสินค้า"}</p>
              </div>
              <div className="monitor-head-actions">
                <div className="monitor-search-bar monitor-search-bar-inline">
                  <label className="monitor-search-field">
                    <Search size={16} />
                    <input
                      aria-label="ค้นหาในกลุ่มนี้"
                      onChange={(event) => setGroupSearchText(event.target.value)}
                      placeholder="ค้นหาในกลุ่มนี้ด้วย code / barcode / name / tag"
                      value={groupSearchText}
                    />
                  </label>
                  <div className="monitor-search-meta">
                    <span>
                      แสดง {visibleGroupProducts.length} / {groupProducts.length} รายการ
                    </span>
                    {isGroupSearchActive && (
                      <button
                        className="secondary-action monitor-search-clear"
                        onClick={() => setGroupSearchText("")}
                        type="button"
                      >
                        ล้างคำค้น
                      </button>
                    )}
                  </div>
                </div>

                {isSelectedGroupAuto ? (
                  isExpiringSoonGroup ? (
                    <div className="monitor-auto-banner monitor-expiry-banner">
                      <span>ระบบอัปเดตสมาชิกกลุ่มนี้อัตโนมัติ</span>
                      <label className="monitor-expiry-filter">
                        <span>ช่วงเตือน</span>
                        <select
                          onChange={(event) => setExpiringSoonWindowDays(Number(event.target.value))}
                          value={expiringSoonWindowDays}
                        >
                          {expiringSoonWindowOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  ) : (
                    <div className="monitor-auto-banner">
                      <span>ระบบอัปเดตสมาชิกกลุ่มนี้อัตโนมัติ</span>
                    </div>
                  )
                ) : (
                  <div className="monitor-add-actions">
                    <button className="primary-action" onClick={openAddProductsModal} type="button">
                      <Plus size={18} />
                      <span>เพิ่ม</span>
                    </button>
                    <button
                      className="secondary-action monitor-save-order-button"
                      disabled={!isSelectedGroupOrderDirty}
                      onClick={saveSelectedGroupOrder}
                      type="button"
                    >
                      <ArrowUpDown size={18} />
                      <span>บันทึกลำดับ</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {message && <div className="monitor-message">{message}</div>}

            {isAddProductsModalOpen && selectedGroup && !isSelectedGroupAuto && (
              <div className="modal-backdrop" role="presentation">
                <div
                  aria-labelledby="add-products-dialog-title"
                  aria-modal="true"
                  className="confirm-modal monitor-add-modal"
                  role="dialog"
                >
                  <div className="confirm-modal-head">
                    <div>
                      <strong id="add-products-dialog-title">เพิ่มสินค้าเข้ากลุ่ม</strong>
                      <p>วางรหัสสินค้า หรือ barcode หลายรายการได้พร้อมกัน</p>
                    </div>
                    <button className="icon-action" onClick={requestCloseAddProductsModal} title="ปิด" type="button">
                      <X size={16} />
                    </button>
                  </div>

                  <form className="monitor-add-form" onSubmit={submitAddProductsModal}>
                    <div className="monitor-add-modal-grid">
                      <div className="monitor-add-modal-inputs">
                        <label>
                          รหัสสินค้า / barcode
                          <textarea
                            autoFocus
                            value={addProductsDraftText}
                            onChange={(event) => setAddProductsDraftText(event.target.value)}
                            placeholder="เช่น 0001&#10;8851149983516&#10;0014, 8859228234207"
                          />
                        </label>

                        <div className="monitor-add-hint">
                          แยกได้ด้วยบรรทัดใหม่, comma, ช่องว่าง หรือ tab
                        </div>

                        <div className="monitor-add-summary">
                          <span className="monitor-add-summary-item">
                            <strong>{addProductsSummary.add}</strong>
                            <small>รายการจะเพิ่มได้</small>
                          </span>
                          <span className="monitor-add-summary-item">
                            <strong>{addProductsSummary.exists}</strong>
                            <small>มีในกลุ่มแล้ว</small>
                          </span>
                          <span className="monitor-add-summary-item">
                            <strong>{addProductsSummary.duplicate}</strong>
                            <small>ซ้ำในรายการ</small>
                          </span>
                          <span className="monitor-add-summary-item">
                            <strong>{addProductsSummary.missing}</strong>
                            <small>ไม่พบสินค้า</small>
                          </span>
                        </div>
                      </div>

                      <div className="monitor-add-preview">
                        <div className="monitor-add-preview-head">
                          <strong>ตรวจสอบก่อนบันทึก</strong>
                          <span>{addProductsPlan.length} รายการ</span>
                        </div>

                        <div className="monitor-add-preview-list">
                          {addProductsPlan.length > 0 ? (
                            addProductsPlan.map((entry, index) => {
                              const meta = bulkAddStatusMeta[entry.status] || bulkAddStatusMeta.missing;

                              return (
                                <div
                                  className={`monitor-add-preview-item ${meta.className}`}
                                  key={`${entry.token}-${index}`}
                                >
                                  <div className="monitor-add-preview-main">
                                    <strong>{entry.token}</strong>
                                    <span>{meta.label}</span>
                                  </div>
                                  <small>
                                    {entry.product
                                      ? `${entry.product.code} · ${entry.product.name}`
                                      : "ไม่พบสินค้าในระบบ"}
                                  </small>
                                </div>
                              );
                            })
                          ) : (
                            <div className="monitor-add-preview-empty">วางรหัสสินค้า หรือ barcode ลงในช่องด้านบน</div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="group-create-actions">
                      <button className="secondary-action" onClick={requestCloseAddProductsModal} type="button">
                        ยกเลิก
                      </button>
                      <button className="primary-action" disabled={addProductsSummary.add === 0} type="submit">
                        เพิ่ม
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className={isNoteDrawerOpen ? "monitor-body note-drawer-open" : "monitor-body"}>
              <div className="table-wrap monitor-table-wrap">
                <table className="monitor-table" style={{ minWidth: `${monitorTableMinWidth}px` }}>
                  <thead>
                    <tr>
                      {visibleOrderColumn && <th style={{ width: visibleOrderColumn.width }}>{visibleOrderColumn.label}</th>}
                      <th className="monitor-fixed-th" style={{ width: 120 }}>
                        <button
                          className={
                            selectedGroupSortConfig?.key === "code" ? "sort-header active" : "sort-header"
                          }
                          onClick={() => setSelectedGroupSort("code")}
                          type="button"
                        >
                          <span>รหัส / Barcode</span>
                          <ArrowUpDown size={14} />
                        </button>
                      </th>
                      <th className="monitor-fixed-th" style={{ width: 260 }}>
                        <button
                          className={
                            selectedGroupSortConfig?.key === "name" ? "sort-header active" : "sort-header"
                          }
                          onClick={() => setSelectedGroupSort("name")}
                          type="button"
                        >
                          <span>สินค้า</span>
                          <ArrowUpDown size={14} />
                        </button>
                      </th>
                      <th className="monitor-fixed-th" style={{ width: 112 }}>
                        <button
                          className={
                            selectedGroupSortConfig?.key === "stock" ? "sort-header active" : "sort-header"
                          }
                          onClick={() => setSelectedGroupSort("stock")}
                          type="button"
                        >
                          <span>คงเหลือ</span>
                          <ArrowUpDown size={14} />
                        </button>
                      </th>
                      {visibleTableOptionalColumns.map((column) => (
                        <th key={column.key} style={{ width: column.width }}>
                          {isMonitorSortableColumn(column.key) ? (
                            <button
                              className={
                                selectedGroupSortConfig?.key === column.key ? "sort-header active" : "sort-header"
                              }
                              onClick={() => setSelectedGroupSort(column.key)}
                              type="button"
                            >
                              <span>{column.label}</span>
                              <ArrowUpDown size={14} />
                            </button>
                          ) : (
                            column.label
                          )}
                        </th>
                      ))}
                      <th className="monitor-actions-th" style={{ width: 176 }}>
                        จัดการ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleGroupProducts.map((product, index) => {
                      const isStockWarning = product.stock <= product.reorderPoint;
                      const tagsLine = product.tags?.length > 0 ? product.tags.join(", ") : "";
                      const renderContext = {
                        getNoteCounts: (code) => getNoteCounts(noteStore.notes, code),
                        onSelectNote: selectProductNote,
                        onToggleSupplier: setOpenSupplierCode,
                        openSupplierCode,
                        rowIndex: index,
                      };

                      return (
                        <tr className={selectedNoteSku === product.code ? "monitor-row-selected" : ""} key={product.code}>
                          {visibleOrderColumn && <td style={{ width: visibleOrderColumn.width }}>{visibleOrderColumn.render(product, renderContext)}</td>}
                          <td style={{ width: 120 }}>
                            <strong>{product.code}</strong>
                            <span className="muted">{product.barcode}</span>
                          </td>
                          <td style={{ width: 260 }}>
                            <strong className="product-name-text" title={product.name}>
                              {product.name}
                            </strong>
                            {tagsLine && (
                              <span className="muted tag-line" title={tagsLine}>
                                {tagsLine}
                              </span>
                            )}
                          </td>
                          <td style={{ width: 104 }}>
                            <span className={isStockWarning ? "stock low" : "stock"}>
                              {product.stock} {product.unit}
                            </span>
                          </td>
                          {visibleTableOptionalColumns.map((column) => (
                              <td key={column.key} style={{ width: column.width }}>
                                {column.render(product, renderContext)}
                              </td>
                            ))}
                          <td style={{ width: 176 }}>
                            <div className="monitor-actions">
                              <button
                                aria-label={`แก้ไขสินค้า ${product.name}`}
                                className="icon-action"
                                onClick={() => onEditProduct(product)}
                                title="แก้ไขสินค้า"
                                type="button"
                              >
                                <Pencil size={16} />
                              </button>
                              {isSelectedGroupAuto ? (
                                <span className="group-readonly-badge">อัตโนมัติ</span>
                              ) : (
                                <>
                                  <button
                                    aria-label={`ขยับ ${product.name} ขึ้น`}
                                    className="icon-action"
                                    disabled={index === 0}
                                    onClick={() => moveProduct(product.code, -1)}
                                    title="ขยับขึ้น"
                                    type="button"
                                  >
                                    <ArrowUp size={16} />
                                  </button>
                                  <button
                                    aria-label={`ขยับ ${product.name} ลง`}
                                    className="icon-action"
                                    disabled={index === visibleGroupProducts.length - 1}
                                    onClick={() => moveProduct(product.code, 1)}
                                    title="ขยับลง"
                                    type="button"
                                  >
                                    <ArrowDown size={16} />
                                  </button>
                                  <button
                                    aria-label={`ลบ ${product.name} ออกจากกลุ่ม`}
                                    className="icon-action danger"
                                    onClick={() => removeProduct(product.code)}
                                    title="ลบออกจากกลุ่ม"
                                    type="button"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {visibleGroupProducts.length === 0 && (
                  <div className="empty-state">
                    <Search size={24} />
                    <p>
                      {isSelectedGroupAuto
                        ? getAutoGroupEmptyMessage(selectedGroup, expiringSoonWindowDays)
                        : isGroupSearchActive
                          ? "ไม่พบสินค้าที่ตรงคำค้นในกลุ่มนี้"
                          : "ยังไม่มีสินค้าในกลุ่มนี้"}
                    </p>
                  </div>
                )}
              </div>

                {isNoteDrawerOpen && selectedNoteProduct && (
                  <aside className="monitor-note-drawer" aria-label="รายละเอียดหมายเหตุ">
                    <div className="note-drawer-head">
                      <div>
                        <p className="eyebrow">หมายเหตุหน้างาน</p>
                        <div className="note-drawer-title-row">
                          <h3>{selectedNoteProduct.name}</h3>
                          <button
                            className="secondary-action note-add-button"
                            onClick={() => setIsNoteFormOpen((current) => !current)}
                            type="button"
                            aria-label={isNoteFormOpen ? "ซ่อนฟอร์ม" : "เพิ่มบันทึก"}
                            title={isNoteFormOpen ? "ซ่อนฟอร์ม" : "เพิ่มบันทึก"}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p>
                          {selectedNoteProduct.code} · {selectedNoteProduct.barcode}
                        </p>
                      </div>
                      <button
                        className="icon-action"
                        onClick={() => setIsNoteDrawerOpen(false)}
                        type="button"
                        title="ปิดแผง"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {isNoteFormOpen && (
                      <form className="note-form note-form-open" onSubmit={handleSaveNote}>
                        <div className="note-form-head">
                          <h4>เพิ่มบันทึก</h4>
                        </div>

                        <label>
                          ประเภท
                          <select
                            value={noteDraft.noteType}
                            onChange={(event) =>
                              setNoteDraft((current) => ({ ...current, noteType: event.target.value }))
                            }
                          >
                            {skuNoteTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label>
                          ข้อความหมายเหตุ
                          <textarea
                            value={noteDraft.noteText}
                            onChange={(event) =>
                              setNoteDraft((current) => ({ ...current, noteText: event.target.value }))
                            }
                            placeholder="เช่น กล่องชำรุด / รอเช็กจำนวน / ต้องให้หัวหน้าตรวจ"
                          />
                        </label>

                        <label>
                          ผู้ปฏิบัติ
                          <select
                            value={noteDraft.performedBy}
                            onChange={(event) =>
                              setNoteDraft((current) => ({ ...current, performedBy: event.target.value }))
                            }
                          >
                            {notePerformerOptions.map((performer) => (
                              <option key={performer} value={performer}>
                                {performer}
                              </option>
                            ))}
                          </select>
                        </label>

                        <div className="note-form-actions">
                          <button className="primary-action" type="submit">
                            <Plus size={18} />
                            <span>บันทึกหมายเหตุ</span>
                          </button>
                        </div>
                      </form>
                    )}

                    <section className="note-history">
                      <div className="note-history-head">
                        <div>
                          <h4>รายการที่เคยบันทึก</h4>
                        </div>
                        <span>{selectedNotes.length} รายการ</span>
                      </div>

                      <div className="note-history-list">
                        {selectedNotes.length > 0 ? (
                          selectedNotes.map((note) => (
                            <article className="note-card" key={note.id}>
                              <div className="note-card-head">
                                <strong>{getNoteTypeLabel(note.noteType)}</strong>
                                <span className={note.isActive ? "status accent" : "status inactive"}>
                                  {note.isActive ? "active" : "resolved"}
                                </span>
                              </div>
                              <p>{note.noteText}</p>
                              <div className="note-card-meta">
                                <span>{formatNoteDate(note.createdAt)}</span>
                                <span>{note.performedBy || note.createdBy}</span>
                              </div>
                              {note.resolvedAt && (
                                <div className="note-card-meta">
                                  <span>ปิดเมื่อ {formatNoteDate(note.resolvedAt)}</span>
                                </div>
                              )}
                              {note.isActive && (
                                <button
                                  className="secondary-action note-resolve-button"
                                  onClick={() => noteStore.actions.resolveNote(note.id)}
                                  type="button"
                                >
                                  ปิดหมายเหตุ
                                </button>
                              )}
                            </article>
                          ))
                        ) : (
                          <div className="empty-state note-empty">
                            <MessageSquare size={24} />
                            <p>ยังไม่มีหมายเหตุของ SKU นี้</p>
                          </div>
                        )}
                      </div>
                    </section>
                  </aside>
                )}
            </div>
          </div>
        </div>
      </section>
      {editingGroup && (
        <div className="modal-backdrop" role="presentation" onClick={cancelEditingGroup}>
          <div
            aria-labelledby="edit-group-dialog-title"
            aria-modal="true"
            className="confirm-modal group-edit-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div className="confirm-modal-head">
              <div>
                <strong id="edit-group-dialog-title">แก้ไขกลุ่ม</strong>
                <p>ปรับชื่อและคำอธิบายของกลุ่มนี้ได้ โดย `id` จะคงเดิม</p>
              </div>
              <button className="icon-action" onClick={cancelEditingGroup} title="ปิด" type="button">
                <X size={16} />
              </button>
            </div>
            <form className="group-edit-dialog-form" onSubmit={handleUpdateGroup}>
              <label>
                ชื่อกลุ่ม
                <input
                  autoFocus
                  value={editGroupDraft.name}
                  onChange={(event) => setEditGroupDraft((current) => ({ ...current, name: event.target.value }))}
                />
              </label>
              <label>
                คำอธิบาย
                <input
                  value={editGroupDraft.description}
                  onChange={(event) =>
                    setEditGroupDraft((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                />
              </label>
              <div className="group-create-actions">
                <button className="secondary-action" onClick={cancelEditingGroup} type="button">
                  ยกเลิก
                </button>
                <button className="primary-action" type="submit">
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
