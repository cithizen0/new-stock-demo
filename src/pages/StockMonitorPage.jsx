import { ArrowDown, ArrowUp, ArrowUpDown, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { formatDate, parseDate } from "../utils/formatters";

const expirySoonDays = 30;

function findProductByCodeOrBarcode(items, value) {
  const cleanValue = value.trim().toLowerCase();

  return items.find(
    (product) =>
      product.code.toLowerCase() === cleanValue || product.barcode.toLowerCase() === cleanValue
  );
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

function isPriorityMonitorProduct(product) {
  const expiryDate = parseDate(product.expiryDate);

  if (!expiryDate) {
    return product.stock <= product.reorderPoint;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / 86400000);

  return product.stock <= product.reorderPoint || diffDays <= expirySoonDays;
}

function buildMonitorGroup(items, id, name, description, predicate, limit = 8) {
  const productCodes = items
    .filter(predicate)
    .sort(compareMonitorProducts)
    .slice(0, limit)
    .map((product) => product.code);

  return {
    id,
    name,
    description,
    productCodes,
  };
}

function createInitialGroups(items) {
  return [
    buildMonitorGroup(
      items,
      "priority",
      "ต้องดูทุกวัน",
      "สินค้าที่คงเหลือต่ำกว่าจุดเตือนหรือใกล้หมดอายุ",
      isPriorityMonitorProduct
    ),
    buildMonitorGroup(
      items,
      "skincare",
      "สกินแคร์ / อาโมนิ",
      "สินค้าในกลุ่มสกินแคร์และอาหารเสริมที่ทีมต้องเช็กบ่อย",
      (product) => product.category === "สกินแคร์"
    ),
    buildMonitorGroup(
      items,
      "fragrance",
      "น้ำหอม JANUA",
      "กลุ่มน้ำหอมและสินค้าที่เกี่ยวกับ JANUA",
      (product) => product.category === "น้ำหอม"
    ),
    buildMonitorGroup(
      items,
      "oral",
      "ช่องปาก / WonderSmile",
      "สินค้ากลุ่มช่องปากสำหรับทวนสต็อกและวันหมดอายุ",
      (product) => product.category === "ช่องปาก"
    ),
    buildMonitorGroup(
      items,
      "accessories",
      "อุปกรณ์เสริม",
      "กลุ่มสินค้าอุปกรณ์เสริมที่หยิบใช้งานบ่อย",
      (product) => product.category === "อุปกรณ์เสริม"
    ),
  ];
}

export function StockMonitorPage({ productItems }) {
  const [groups, setGroups] = useState(() => createInitialGroups(productItems));
  const [selectedGroupId, setSelectedGroupId] = useState(() => {
    const [firstGroup] = createInitialGroups(productItems);
    return firstGroup.id;
  });
  const [barcodeInput, setBarcodeInput] = useState("");
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId) || groups[0];
  const groupProducts = useMemo(
    () =>
      selectedGroup.productCodes
        .map((code) => productItems.find((product) => product.code === code))
        .filter(Boolean),
    [productItems, selectedGroup]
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
    const product = findProductByCodeOrBarcode(productItems, barcodeInput);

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

  function sortSelectedGroupProducts() {
    const nextCodes = [...selectedGroup.productCodes].sort((firstCode, secondCode) => {
      const firstProduct = productItems.find((product) => product.code === firstCode);
      const secondProduct = productItems.find((product) => product.code === secondCode);

      if (!firstProduct && !secondProduct) {
        return 0;
      }

      if (!firstProduct) {
        return 1;
      }

      if (!secondProduct) {
        return -1;
      }

      return compareMonitorProducts(firstProduct, secondProduct);
    });

    updateSelectedGroup(nextCodes);
    setMessage("จัดเรียงสินค้าในกลุ่มแล้ว");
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
              <div className="monitor-head-actions">
                <button className="secondary-action" type="button" onClick={sortSelectedGroupProducts}>
                  <ArrowUpDown size={18} />
                  <span>จัดเรียงสินค้า</span>
                </button>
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
            </div>

            {message && <div className="monitor-message">{message}</div>}

            <div className="table-wrap monitor-table-wrap">
              <table className="monitor-table">
                <thead>
                  <tr>
                    <th>ลำดับ</th>
                    <th>รหัส / Barcode</th>
                    <th>สินค้า</th>
                    <th>หมวดหมู่</th>
                    <th>ประเภทสินค้า</th>
                    <th>คงเหลือ</th>
                    <th>จุดเตือน</th>
                    <th>Supplier</th>
                    <th>หมดอายุ</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {groupProducts.map((product, index) => {
                    const isStockWarning = product.stock <= product.reorderPoint;
                    return (
                      <tr key={product.code}>
                        <td>
                          <span className="monitor-index">{index + 1}</span>
                        </td>
                        <td>
                          <strong>{product.code}</strong>
                          <span className="muted">{product.barcode}</span>
                        </td>
                        <td>
                          <strong>{product.name}</strong>
                        </td>
                        <td>{product.category}</td>
                        <td>{product.productType}</td>
                        <td>
                          <span className={isStockWarning ? "stock low" : "stock"}>
                            {product.stock} {product.unit}
                          </span>
                        </td>
                        <td>
                          {product.reorderPoint} {product.unit}
                        </td>
                        <td>{product.supplier}</td>
                        <td>{formatDate(product.expiryDate)}</td>
                        <td>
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
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {groupProducts.length === 0 && (
                <div className="empty-state">
                  <Search size={24} />
                  <p>ยังไม่มีสินค้าในกลุ่มนี้</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
