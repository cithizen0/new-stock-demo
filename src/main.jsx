import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Sidebar } from "./components/Sidebar";
import { ProductForm } from "./components/ProductForm";
import { productsWithSuppliersAndTags as products } from "./data/products";
import { blankProduct, getProductAction, useProductStore } from "./data/productStore";
import { actionOptions, statusOptions, taxOptions } from "./data/productFormOptions";
import { LoginPage } from "./pages/LoginPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { ProductDatabasePage } from "./pages/ProductDatabasePage";
import { StockReceivePage } from "./pages/StockReceivePage";
import { StockMonitorPage } from "./pages/StockMonitorPage";
import { seedSkuNotes, useSkuNotesStore } from "./data/skuNotes";
import { supplierListToText } from "./utils/suppliers";
import "./styles.css";

const placeholderPages = {
  history: { title: "ประวัติ", subtitle: "History" },
  issue: { title: "เบิกสินค้าออก", subtitle: "Stock Issue" },
  reports: { title: "รายงาน", subtitle: "Reports" },
  settings: { title: "ตั้งค่า", subtitle: "Settings" },
  users: { title: "ผู้ใช้งานและสิทธิ์", subtitle: "Users & Roles" },
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [activePage, setActivePage] = useState("products");
  const [currentUserKey, setCurrentUserKey] = useState("default");
  const [productEditor, setProductEditor] = useState(null);
  const productStore = useProductStore(products);
  const noteStore = useSkuNotesStore(seedSkuNotes);

  function openProductEditor(product, options = {}) {
    const { afterSave = null } = options;

    if (product) {
      setProductEditor({
        afterSave,
        draftProduct: {
          ...product,
          barcode: product.barcode || "",
          category: product.category || "",
          productType: product.productType || "",
          status: product.status || "",
          tax: product.tax || "",
          expiryDate: product.expiryDate || "",
          supplier: product.supplier || "",
          stockAction: getProductAction(product),
          tagsText: (product.tags || []).join(", "),
          suppliersText: supplierListToText(product.suppliers ?? product.supplier),
        },
        editingCode: product.code,
      });
      return;
    }

    setProductEditor({
      afterSave,
      draftProduct: {
        ...blankProduct,
        code: productStore.createNextCode(),
      },
      editingCode: null,
    });
  }

  function closeProductEditor() {
    setProductEditor(null);
  }

  function requestCloseProductEditor() {
    if (!productEditor) {
      return;
    }

    const actionLabel = productEditor.editingCode ? "แก้ไขสินค้า" : "เพิ่มสินค้า";

    if (!window.confirm(`ยืนยันยกเลิกการ${actionLabel}ใช่ไหม?`)) {
      return;
    }

    closeProductEditor();
  }

  function updateProductEditorValue(field, value) {
    const numberFields = ["stock", "reorderPoint", "cost", "price"];
    const nextValue = numberFields.includes(field) ? Number(value) : value;

    setProductEditor((current) =>
      current
        ? {
            ...current,
            draftProduct: {
              ...current.draftProduct,
              [field]: nextValue,
            },
          }
        : current
    );
  }

  function submitProductEditor(event) {
    event.preventDefault();

    if (!productEditor) {
      return;
    }

    const actionLabel = productEditor.editingCode ? "การแก้ไขสินค้า" : "สินค้าใหม่";

    if (!window.confirm(`ยืนยันบันทึก${actionLabel}ใช่ไหม?`)) {
      return;
    }

    productStore.actions.saveProduct(productEditor.draftProduct, productEditor.editingCode);
    productEditor.afterSave?.();
    closeProductEditor();
  }

  if (!isLoggedIn) {
    return (
      <LoginPage
        onLogin={(userKey) => {
          setCurrentUserKey(userKey || "default");
          setIsLoggedIn(true);
        }}
      />
    );
  }

  function renderActivePage() {
    if (activePage === "products") {
      return (
        <ProductDatabasePage
          editingCode={productEditor?.editingCode ?? null}
          onCreateProduct={(afterSave) => openProductEditor(null, { afterSave })}
          onEditProduct={(product) => openProductEditor(product)}
          productStore={productStore}
        />
      );
    }

    if (activePage === "monitor") {
      return (
        <StockMonitorPage
          onEditProduct={(product) => openProductEditor(product)}
          noteStore={noteStore}
          productItems={productStore.products}
          userKey={currentUserKey}
        />
      );
    }

    if (activePage === "receive") {
      return <StockReceivePage />;
    }

    const page = placeholderPages[activePage] || placeholderPages.history;
    return <PlaceholderPage subtitle={page.subtitle} title={page.title} />;
  }

  return (
    <div className={isSidebarCollapsed ? "app-shell sidebar-collapsed" : "app-shell"}>
      <Sidebar
        activePage={activePage}
        isCollapsed={isSidebarCollapsed}
        onLogout={() => setIsLoggedIn(false)}
        onSelectPage={setActivePage}
        onToggle={() => setIsSidebarCollapsed((current) => !current)}
      />
      {renderActivePage()}
      <ProductForm
        actionOptions={actionOptions}
        activeCategories={productStore.masterData.categoryItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name)}
        activeProductTypes={productStore.masterData.productTypeItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name)}
        activeSuppliers={productStore.masterData.supplierItems.filter((item) => item.status === "ใช้งานอยู่").map((item) => item.name)}
        editingCode={productEditor?.editingCode ?? null}
        formProduct={productEditor?.draftProduct ?? blankProduct}
        isOpen={Boolean(productEditor)}
        onClose={requestCloseProductEditor}
        onSubmit={submitProductEditor}
        onUpdateValue={updateProductEditorValue}
        statusOptions={statusOptions}
        stockReadOnly
        taxOptions={taxOptions}
      />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
