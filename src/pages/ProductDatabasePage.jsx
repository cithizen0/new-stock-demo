import { Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { ProductTable } from "../components/ProductTable";
import { products } from "../data/products";

export function ProductDatabasePage() {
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

  return (
    <main className="workspace">
      <header className="topbar">
        <div>
          <p className="eyebrow">หน้าหลัก</p>
          <h1>ฐานข้อมูลสินค้า</h1>
        </div>
      </header>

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
  );
}
