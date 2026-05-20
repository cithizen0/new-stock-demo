import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Sidebar } from "./components/Sidebar";
import { productsWithSuppliersAndTags as products } from "./data/products";
import { useProductStore } from "./data/productStore";
import { LoginPage } from "./pages/LoginPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { ProductDatabasePage } from "./pages/ProductDatabasePage";
import { StockReceivePage } from "./pages/StockReceivePage";
import { StockMonitorPage } from "./pages/StockMonitorPage";
import { seedSkuNotes, useSkuNotesStore } from "./data/skuNotes";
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
  const productStore = useProductStore(products);
  const noteStore = useSkuNotesStore(seedSkuNotes);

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
      return <ProductDatabasePage productStore={productStore} />;
    }

    if (activePage === "monitor") {
      return (
        <StockMonitorPage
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
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
