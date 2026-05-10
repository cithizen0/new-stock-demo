import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Sidebar } from "./components/Sidebar";
import { LoginPage } from "./pages/LoginPage";
import { ProductDatabasePage } from "./pages/ProductDatabasePage";
import "./styles.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className={isSidebarCollapsed ? "app-shell sidebar-collapsed" : "app-shell"}>
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onLogout={() => setIsLoggedIn(false)}
        onToggle={() => setIsSidebarCollapsed((current) => !current)}
      />
      <ProductDatabasePage />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
