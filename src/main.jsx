import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertTriangle,
  Boxes,
  ClipboardList,
  Database,
  LogIn,
  LogOut,
  PackageCheck,
  PackageMinus,
  PackagePlus,
  Search,
  Settings,
  ShieldCheck,
} from "lucide-react";
import "./styles.css";

const products = [
  {
    code: "P-10001",
    barcode: "8851001000012",
    category: "เครื่องดื่ม",
    brand: "FreshCo",
    name: "น้ำดื่ม 600 ml",
    stock: 84,
    unit: "ขวด",
    reorderPoint: 30,
    supplier: "บริษัท สยามซัพพลาย จำกัด",
    cost: 4.2,
    price: 7,
    expiryDate: "2026-10-12",
    location: "A1-01",
    status: "ขายอยู่",
  },
  {
    code: "P-10002",
    barcode: "8851001000029",
    category: "วัตถุดิบ",
    brand: "BakePro",
    name: "แป้งอเนกประสงค์ 1 kg",
    stock: 12,
    unit: "ถุง",
    reorderPoint: 20,
    supplier: "ห้างหุ้นส่วน เบเกอรี่ซัพพลาย",
    cost: 31,
    price: 45,
    expiryDate: "2026-08-04",
    location: "B2-04",
    status: "วัตถุดิบ",
  },
  {
    code: "P-10003",
    barcode: "8851001000036",
    category: "ของแถม",
    brand: "Promo",
    name: "แก้วพลาสติกโลโก้ร้าน",
    stock: 320,
    unit: "ใบ",
    reorderPoint: 80,
    supplier: "Print House",
    cost: 2.5,
    price: 0,
    expiryDate: "-",
    location: "C1-02",
    status: "ของแถม",
  },
  {
    code: "P-10004",
    barcode: "8851001000043",
    category: "สินค้าแห้ง",
    brand: "Golden Jar",
    name: "น้ำผึ้ง 250 g",
    stock: 6,
    unit: "ขวด",
    reorderPoint: 12,
    supplier: "ไร่น้ำผึ้งภาคเหนือ",
    cost: 78,
    price: 115,
    expiryDate: "2026-06-18",
    location: "A3-05",
    status: "ขายอยู่",
  },
];

const menuItems = [
  { label: "ฐานข้อมูลสินค้า", icon: Database, active: true },
  { label: "รับสินค้าเข้า", icon: PackagePlus },
  { label: "เบิกสินค้าออก", icon: PackageMinus },
  { label: "ประวัติ", icon: ClipboardList },
  { label: "รายงาน", icon: PackageCheck },
  { label: "ผู้ใช้งานและสิทธิ์", icon: ShieldCheck },
  { label: "ตั้งค่า", icon: Settings },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const searchRef = useRef(null);

  const categories = useMemo(
    () => ["ทั้งหมด", ...Array.from(new Set(products.map((product) => product.category)))],
    []
  );

  const filteredProducts = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "ทั้งหมด" || product.category === selectedCategory;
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

      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  const lowStockCount = products.filter((product) => product.stock <= product.reorderPoint).length;
  const stockValue = products.reduce((total, product) => total + product.stock * product.cost, 0);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="เมนูหลัก">
        <div className="brand-mark">
          <Boxes size={30} />
          <div>
            <strong>Small Stock</strong>
            <span>LAN inventory</span>
          </div>
        </div>

        <nav className="menu-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button className={item.active ? "menu-item active" : "menu-item"} key={item.label}>
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button className="logout-button" onClick={() => setIsLoggedIn(false)}>
          <LogOut size={18} />
          <span>ออกจากระบบ</span>
        </button>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">หน้าหลัก</p>
            <h1>ฐานข้อมูลสินค้า</h1>
          </div>
          <div className="user-badge">
            <span className="avatar">AD</span>
            <div>
              <strong>Admin Demo</strong>
              <span>คลังสินค้า / ผู้ดูแลระบบ</span>
            </div>
          </div>
        </header>

        <section className="summary-grid" aria-label="สรุปสถานะสินค้า">
          <MetricCard label="จำนวนสินค้า" value={products.length} detail="รายการในระบบ" />
          <MetricCard label="Stock ต่ำ" value={lowStockCount} detail="ต้องตรวจสอบ" tone="warning" />
          <MetricCard
            label="มูลค่าคงเหลือ"
            value={formatCurrency(stockValue)}
            detail="ตามต้นทุนตัวอย่าง"
          />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>รายการสินค้า</h2>
              <p>ค้นหาได้จากชื่อสินค้า รหัสสินค้า barcode หมวดหมู่ supplier หรือตำแหน่งจัดเก็บ</p>
            </div>
            <button className="primary-action" onClick={() => searchRef.current?.focus()}>
              <Search size={18} />
              <span>สแกน / ค้นหา</span>
            </button>
          </div>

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
              {categories.map((category) => (
                <button
                  className={category === selectedCategory ? "tab active" : "tab"}
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <ProductTable products={filteredProducts} />
        </section>
      </main>
    </div>
  );
}

function LoginScreen({ onLogin }) {
  return (
    <main className="login-screen">
      <section className="login-panel" aria-label="เข้าสู่ระบบ">
        <div className="login-brand">
          <Boxes size={38} />
          <div>
            <p className="eyebrow">Small Stock</p>
            <h1>เข้าสู่ระบบคลังสินค้า</h1>
          </div>
        </div>

        <form
          className="login-form"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <label>
            รหัสผู้ใช้
            <input autoComplete="username" placeholder="เช่น admin" />
          </label>
          <label>
            รหัสผ่าน
            <input autoComplete="current-password" placeholder="กรอกรหัสผ่าน" type="password" />
          </label>
          <button type="submit">
            <LogIn size={18} />
            <span>เข้าสู่ระบบ</span>
          </button>
        </form>
      </section>
    </main>
  );
}

function MetricCard({ label, value, detail, tone = "default" }) {
  return (
    <article className={`metric-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function ProductTable({ products }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รหัส / Barcode</th>
            <th>สินค้า</th>
            <th>หมวดหมู่</th>
            <th>คงเหลือ</th>
            <th>จุดเตือน</th>
            <th>Supplier</th>
            <th>ต้นทุน</th>
            <th>ราคาขาย</th>
            <th>หมดอายุ</th>
            <th>จัดเก็บ</th>
            <th>สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.stock <= product.reorderPoint;
            return (
              <tr key={product.code}>
                <td>
                  <strong>{product.code}</strong>
                  <span className="muted">{product.barcode}</span>
                </td>
                <td>
                  <strong>{product.name}</strong>
                  <span className="muted">{product.brand}</span>
                </td>
                <td>{product.category}</td>
                <td>
                  <span className={isLowStock ? "stock low" : "stock"}>
                    {isLowStock && <AlertTriangle size={15} />}
                    {product.stock} {product.unit}
                  </span>
                </td>
                <td>{product.reorderPoint} {product.unit}</td>
                <td>{product.supplier}</td>
                <td>{formatCurrency(product.cost)}</td>
                <td>{formatCurrency(product.price)}</td>
                <td>{product.expiryDate}</td>
                <td>{product.location}</td>
                <td>
                  <span className="status">{product.status}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {products.length === 0 && (
        <div className="empty-state">
          <Search size={24} />
          <p>ไม่พบสินค้าที่ตรงกับคำค้นหา</p>
        </div>
      )}
    </div>
  );
}

function formatCurrency(value) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(value);
}

createRoot(document.getElementById("root")).render(<App />);
