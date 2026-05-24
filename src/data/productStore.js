import { useCallback, useMemo, useState } from "react";
import { productsWithSuppliersAndTags as seedProducts } from "./products";
import {
  createInventoryBalanceFromProduct,
  hydrateProductsWithBalances,
  seedInventoryBalances,
} from "./inventoryBalances";
import { seedStockMovements } from "./stockMovements";
import { getSupplierList, normalizeSupplierList } from "../utils/suppliers";

export const blankProduct = {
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
  tax: "",
  price: 0,
  expiryDate: "",
  location: "",
  status: "",
  stockAction: "",
};

export function compareText(first, second) {
  return first.localeCompare(second, "th", { numeric: true, sensitivity: "base" });
}

export function createMasterItems(items, field, getValues) {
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

export function getProductAction(product) {
  const normalizedAction = normalizeStockAction(product.stockAction);
  const onHand = Number(product.stock) || 0;

  if (normalizedAction) {
    return normalizedAction;
  }

  if (product.status === "เลิกขาย") {
    return "ไม่ขาย";
  }

  if (product.status === "Pre Order") {
    return "พรีออเดอร์";
  }

  if (onHand <= 0) {
    return "ตั้งสต็อค";
  }

  return "เปิดสต็อค";
}

function createNextCode(items) {
  return `P-${String(10001 + items.length).padStart(5, "0")}`;
}

function cleanFormValue(value) {
  const cleanValue = String(value || "").trim();

  return [
    "ยังไม่ได้เลือก",
    "กรุณาเลือกหมวดหมู่",
    "เลือก Supplier",
    "เลือก supplier",
    "-",
  ].includes(cleanValue)
    ? ""
    : cleanValue;
}

function normalizeStockAction(value) {
  const cleanValue = cleanFormValue(value);

  if (!cleanValue) {
    return "";
  }

  const aliasMap = {
    "ตั้งสตอค": "ตั้งสต็อค",
    "ตั้งสตอค sale": "ตั้งสต็อค sale",
    "ปิดสตอค": "ปิดสต็อค",
    "เปิดสตอค": "เปิดสต็อค",
    "ยังไม่เปิดสตอค": "ยังไม่ได้เปิดสต็อค",
  };

  return aliasMap[cleanValue] || cleanValue;
}

function prepareProductForSave(product) {
  const { suppliersText, tagsText, ...productData } = product;
  const masterProductData = stripInventoryFields(productData);
  const suppliers = normalizeSupplierList(suppliersText);

  return {
    ...masterProductData,
    category: cleanFormValue(masterProductData.category),
    productType: cleanFormValue(masterProductData.productType),
    status: cleanFormValue(masterProductData.status),
    tax: cleanFormValue(masterProductData.tax),
    expiryDate: cleanFormValue(masterProductData.expiryDate),
    stockAction: normalizeStockAction(masterProductData.stockAction),
    supplier: suppliers[0] || "",
    suppliers,
    tags: tagsText
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  };
}

function stripInventoryFields(product) {
  const { inventoryBalance, stock, ...masterProduct } = product;

  return masterProduct;
}

export function useProductStore(initialProducts = seedProducts, initialBalances = seedInventoryBalances) {
  const [productMasters, setProductMasters] = useState(() => initialProducts.map(stripInventoryFields));
  const [inventoryBalances, setInventoryBalances] = useState(initialBalances);
  const [stockMovements] = useState(seedStockMovements);
  const products = useMemo(
    () => hydrateProductsWithBalances(productMasters, inventoryBalances),
    [inventoryBalances, productMasters]
  );
  const [categoryItems, setCategoryItems] = useState(() => createMasterItems(initialProducts, "category"));
  const [productTypeItems, setProductTypeItems] = useState(() =>
    createMasterItems(initialProducts, "productType")
  );
  const [supplierItems, setSupplierItems] = useState(() =>
    createMasterItems(initialProducts, "supplier", (product) => getSupplierList(product))
  );

  const saveProduct = useCallback((draftProduct, editingCode) => {
    const savedProduct = prepareProductForSave(draftProduct);
    const savedSuppliers = getSupplierList(savedProduct);

    setProductMasters((current) => {
      if (editingCode) {
        return current.map((product) => (product.code === editingCode ? savedProduct : product));
      }

      return [savedProduct, ...current];
    });

    setInventoryBalances((current) => {
      if (editingCode) {
        return current.map((balance) =>
          balance.sku === editingCode ? { ...balance, sku: savedProduct.code } : balance
        );
      }

      if (current.some((balance) => balance.sku === savedProduct.code)) {
        return current;
      }

      return [createInventoryBalanceFromProduct(draftProduct), ...current];
    });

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

    if (!editingCode) {
      setCategoryItems((current) =>
        current.slice().sort((first, second) => compareText(first.name, second.name))
      );
      setProductTypeItems((current) =>
        current.slice().sort((first, second) => compareText(first.name, second.name))
      );
    }

    return savedProduct;
  }, []);

  const disableProduct = useCallback((product) => {
    const confirmed = window.confirm(`ยืนยันปิดใช้งาน ${product.code} ${product.name} ใช่ไหม?`);

    if (!confirmed) {
      return false;
    }

    setProductMasters((current) =>
      current.map((item) =>
        item.code === product.code ? { ...item, status: "เลิกขาย", stockAction: "ไม่ขาย" } : item
      )
    );

    return true;
  }, []);

  const saveMasterItem = useCallback(({ name, status, type }) => {
    const nextItem = { name, status };
    const updateItems = (items) => [...items, nextItem].sort((first, second) => compareText(first.name, second.name));

    if (type === "category") {
      setCategoryItems(updateItems);
      return;
    }

    if (type === "productType") {
      setProductTypeItems(updateItems);
      return;
    }

    setSupplierItems(updateItems);
  }, []);

  return useMemo(
    () => ({
      actions: {
        disableProduct,
        saveMasterItem,
        saveProduct,
      },
      masterData: {
        categoryItems,
        productTypeItems,
        supplierItems,
      },
      inventoryBalances,
      products,
      productMasters,
      stockMovements,
      createNextCode: () => createNextCode(products),
    }),
    [
      categoryItems,
      disableProduct,
      inventoryBalances,
      productMasters,
      products,
      productTypeItems,
      saveMasterItem,
      saveProduct,
      stockMovements,
      supplierItems,
    ]
  );
}
