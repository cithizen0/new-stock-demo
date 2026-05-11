import { ArrowDown, ArrowUp, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { products } from "../data/products";
import { formatDate } from "../utils/formatters";

const initialGroups = [
  {
    id: "fast-moving",
    name: "ขายดี ต้องดูทุกวัน",
    description: "สินค้าที่ต้อง monitor บ่อย",
    productCodes: ["P-10001", "P-10005", "P-10006", "P-10018", "P-10020"],
  },
  {
    id: "supplier-print",
    name: "Supplier: Print House",
    description: "เตรียมข้อมูลสำหรับสั่งของจาก supplier เดียวกัน",
    productCodes: ["P-10003", "P-10014", "P-10015", "P-10016"],
  },
  {
    id: "cold-chain",
    name: "แช่เย็น / แช่แข็ง",
    description: "สินค้าที่ต้องดูวันหมดอายุและจำนวนคงเหลือใกล้ชิด",
    productCodes: ["P-10017", "P-10018", "P-10019", "P-10020"],
  },
];

function findProductByCodeOrBarcode(value) {
  const cleanValue = value.trim().toLowerCase();

  return products.find(
    (product) =>
      product.code.toLowerCase() === cleanValue || product.barcode.toLowerCase() === cleanValue
  );
}

export function StockMonitorPage() {
  const [groups, setGroups] = useState(initialGroups);
  const [selectedGroupId, setSelectedGroupId] = useState(initialGroups[0].id);
  const [barcodeInput, setBarcodeInput] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId) || groups[0];
  const groupProducts = useMemo(
    () =>
      selectedGroup.productCodes
        .map((code) => products.find((product) => product.code === code))
        .filter(Boolean),
    [selectedGroup]
  );

  function updateSelectedGroup(nextCodes) {
    setGroups((current) =>
      current.map((group) =>
        group.id === selectedGroup.id ? { ...group, productCodes: nextCodes } : group
      )
    );
  }

  function addProductToGroup(event) {
    event.preventDefault();
    const product = findProductByCodeOrBarcode(barcodeInput);

    if (!product) {
      setMessage("ไม่พบสินค้าจากรหัสหรือ barcode นี้");
      return;
    }

    if (selectedGroup.productCodes.includes(product.code)) {
      setMessage(`${product.name} อยู่ในกลุ่มนี้แล้ว`);
      setBarcodeInput("");
      return;
    }

    updateSelectedGroup([...selectedGroup.productCodes, product.code]);
    setBarcodeInput("");
    setMessage(`เพิ่ม ${product.name} เข้ากลุ่มแล้ว`);
  }

  function moveProduct(productCode, direction) {
    const currentIndex = selectedGroup.productCodes.indexOf(productCode);
    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= selectedGroup.productCodes.length) {
      return;
    }

    const nextCodes = [...selectedGroup.productCodes];
    [nextCodes[currentIndex], nextCodes[nextIndex]] = [nextCodes[nextIndex], nextCodes[currentIndex]];
    updateSelectedGroup(nextCodes);
  }

  function removeProduct(productCode) {
    updateSelectedGroup(selectedGroup.productCodes.filter((code) => code !== productCode));
  }

  return (
    <main className="workspace">
      <section className="panel monitor-panel">
        <div className="panel-head">
          <div className="panel-title">
            <h1>
              Stock Mornitor <span>จัดกลุ่มตามงานคลัง</span>
            </h1>
          </div>
          <div className="panel-actions">
            <button className="secondary-action" onClick={() => inputRef.current?.focus()}>
              <Search size={18} />
              <span>ยิง barcode</span>
            </button>
          </div>
        </div>

        <div className="monitor-layout">
          <aside className="group-panel" aria-label="กลุ่มติดตามสินค้า">
            <div className="group-panel-head">
              <strong>กลุ่มติดตาม</strong>
              <small>เลือกมุมมองที่พนักงานใช้ทำงานจริง</small>
            </div>
            <div className="group-list">
              {groups.map((group) => (
                <button
                  className={group.id === selectedGroup.id ? "group-button active" : "group-button"}
                  key={group.id}
                  onClick={() => {
                    setSelectedGroupId(group.id);
                    setMessage("");
                  }}
                >
                  <strong>{group.name}</strong>
                  <span>{group.productCodes.length} รายการ</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="monitor-content">
            <div className="monitor-head">
              <div>
                <h2>{selectedGroup.name}</h2>
                <p>{selectedGroup.description}</p>
              </div>
              <form className="barcode-add-form" onSubmit={addProductToGroup}>
                <label>
                  เพิ่มสินค้าด้วยรหัส / barcode
                  <div>
                    <input
                      ref={inputRef}
                      value={barcodeInput}
                      onChange={(event) => {
                        setBarcodeInput(event.target.value);
                        setMessage("");
                      }}
                      placeholder="เช่น 8851001000012 หรือ P-10001"
                    />
                    <button className="primary-action" type="submit">
                      <Plus size={18} />
                      <span>เพิ่ม</span>
                    </button>
                  </div>
                </label>
              </form>
            </div>

            {message && <div className="monitor-message">{message}</div>}

            <div className="monitor-list">
              {groupProducts.map((product, index) => {
                const isStockWarning = product.stock <= product.reorderPoint;
                return (
                  <article className="monitor-row" key={product.code}>
                    <div className="monitor-index">{index + 1}</div>
                    <div className="monitor-main">
                      <strong>{product.name}</strong>
                      <span>
                        {product.code} / {product.barcode}
                      </span>
                    </div>
                    <div className="monitor-meta">
                      <span>{product.category}</span>
                      <span>{product.productType}</span>
                    </div>
                    <div className="monitor-stock">
                      <strong className={isStockWarning ? "low" : ""}>
                        {product.stock} {product.unit}
                      </strong>
                      <span>จุดเตือน {product.reorderPoint}</span>
                    </div>
                    <div className="monitor-supplier">
                      <strong>{product.supplier}</strong>
                      <span>หมดอายุ {formatDate(product.expiryDate)}</span>
                    </div>
                    <div className="monitor-actions">
                      <button
                        aria-label={`ขยับ ${product.name} ขึ้น`}
                        className="icon-action"
                        disabled={index === 0}
                        onClick={() => moveProduct(product.code, -1)}
                        title="ขยับขึ้น"
                      >
                        <ArrowUp size={16} />
                      </button>
                      <button
                        aria-label={`ขยับ ${product.name} ลง`}
                        className="icon-action"
                        disabled={index === groupProducts.length - 1}
                        onClick={() => moveProduct(product.code, 1)}
                        title="ขยับลง"
                      >
                        <ArrowDown size={16} />
                      </button>
                      <button
                        aria-label={`ลบ ${product.name} ออกจากกลุ่ม`}
                        className="icon-action danger"
                        onClick={() => removeProduct(product.code)}
                        title="ลบออกจากกลุ่ม"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
