import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Sidebar } from "./components/Sidebar";
import { LoginPage } from "./pages/LoginPage";
import { ProductDatabasePage } from "./pages/ProductDatabasePage";
import { StockMonitorPage } from "./pages/StockMonitorPage";
import "./styles.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [activePage, setActivePage] = useState("products");

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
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
      {activePage === "monitor" ? <StockMonitorPage /> : <ProductDatabasePage />}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
