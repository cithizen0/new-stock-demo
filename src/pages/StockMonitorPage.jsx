import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  MessageSquare,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatDate, parseDate } from "../utils/formatters";
import { skuNoteTypes } from "../data/skuNotes";

const expirySoonDays = 30;
const monitorStoragePrefix = "small-stock:stock-monitor-columns";

const monitorOptionalColumns = [
  {
    defaultVisible: true,
    key: "order",
    label: "ลำดับ",
    width: 72,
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
    width: 112,
    render: (product) => `${product.reorderPoint} ${product.unit}`,
  },
  {
    defaultVisible: true,
    key: "supplier",
    label: "Supplier",
    width: 190,
    render: (product) => product.supplier,
  },
  {
    defaultVisible: true,
    key: "expiryDate",
    label: "หมดอายุ",
    width: 112,
    render: (product) => formatDate(product.expiryDate),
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
          className={noteCounts.total > 0 ? "note-badge note-badge-active" : "note-badge"}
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

function findProductByCodeOrBarcode(items, value) {
  const cleanValue = value.trim().toLowerCase();

  return items.find(
    (product) =>
      product.code.toLowerCase() === cleanValue || (product.barcode || "").toLowerCase() === cleanValue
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
      "สกินแคร์ / อาหารเสริม",
      "สินค้ากลุ่มสกินแคร์และอาหารเสริมที่ทีมต้องเช็กบ่อย",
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

export function StockMonitorPage({ noteStore, productItems, userKey }) {
  const [groups, setGroups] = useState(() => createInitialGroups(productItems));
  const [selectedGroupId, setSelectedGroupId] = useState(() => {
    const [firstGroup] = createInitialGroups(productItems);
    return firstGroup.id;
  });
  const [barcodeInput, setBarcodeInput] = useState("");
  const [message, setMessage] = useState("");
  const [selectedNoteSku, setSelectedNoteSku] = useState("");
  const [isColumnMenuOpen, setIsColumnMenuOpen] = useState(false);
  const [visibleOptionalColumnKeys, setVisibleOptionalColumnKeys] = useState(() =>
    readVisibleOptionalColumnKeys(userKey)
  );
  const [noteDraft, setNoteDraft] = useState({
    createdBy: "พนักงานหน้างาน",
    noteText: "",
    noteType: "warning",
  });
  const inputRef = useRef(null);
  const selectedGroup = groups.find((group) => group.id === selectedGroupId) || groups[0];

  useEffect(() => {
    setVisibleOptionalColumnKeys(readVisibleOptionalColumnKeys(userKey));
    setIsColumnMenuOpen(false);
  }, [userKey]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      getMonitorPreferenceKey(userKey),
      JSON.stringify(visibleOptionalColumnKeys)
    );
  }, [userKey, visibleOptionalColumnKeys]);

  const groupProducts = useMemo(
    () =>
      selectedGroup.productCodes
        .map((code) => productItems.find((product) => product.code === code))
        .filter(Boolean),
    [productItems, selectedGroup]
  );

  const selectedNoteProduct = groupProducts.find((product) => product.code === selectedNoteSku) || null;
  const selectedNotes = selectedNoteProduct
    ? noteStore.getNotesForSku(selectedNoteProduct.code)
    : [];

  const visibleOptionalColumns = useMemo(
    () => getVisibleOptionalColumns(visibleOptionalColumnKeys),
    [visibleOptionalColumnKeys]
  );
  const visibleOrderColumn = visibleOptionalColumns.find((column) => column.key === "order") || null;
  const visibleDetailColumns = visibleOptionalColumns.filter((column) => column.key !== "order");
  const visibleTableOptionalColumns = visibleDetailColumns;

  const monitorTableMinWidth = useMemo(() => {
    const fixedWidth = 170 + 260 + 112 + 138;
    const optionalWidth = visibleTableOptionalColumns.reduce((sum, column) => sum + column.width, 0);
    return fixedWidth + optionalWidth;
  }, [visibleTableOptionalColumns]);

  useEffect(() => {
    if (selectedNoteSku && !groupProducts.some((product) => product.code === selectedNoteSku)) {
      setSelectedNoteSku("");
    }
  }, [groupProducts, selectedNoteSku]);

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
    const product = groupProducts.find((item) => item.code === productCode);

    if (!window.confirm(`ยืนยันลบ ${product?.code || productCode} ${product?.name || ""} ออกจากกลุ่มนี้?`)) {
      return;
    }

    updateSelectedGroup(selectedGroup.productCodes.filter((code) => code !== productCode));

    if (selectedNoteSku === productCode) {
      setSelectedNoteSku("");
    }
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
      createdBy: noteDraft.createdBy,
      noteText,
      noteType: noteDraft.noteType,
      sku: selectedNoteProduct.code,
    });

    setNoteDraft((current) => ({ ...current, noteText: "" }));
    setMessage(`บันทึกหมายเหตุสำหรับ ${selectedNoteProduct.code} แล้ว`);
  }

  function selectProductNote(productCode) {
    setSelectedNoteSku(productCode);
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
            <button className="secondary-action" onClick={() => inputRef.current?.focus()} type="button">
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
                      <p>คงไว้เฉพาะคอลัมน์ข้อมูลหลักที่ต้องใช้เสมอ</p>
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
                          <small>แสดง / ซ่อนคอลัมน์นี้</small>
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
              <strong>กลุ่มติดตาม</strong>
              <small>เลือกมุมมองที่พนักงานใช้งานจริง</small>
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
                  type="button"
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

            <div className="monitor-body">
              <div className="table-wrap monitor-table-wrap">
                <table className="monitor-table" style={{ minWidth: `${monitorTableMinWidth}px` }}>
                  <thead>
                    <tr>
                      {visibleOrderColumn && <th style={{ width: visibleOrderColumn.width }}>{visibleOrderColumn.label}</th>}
                      <th className="monitor-fixed-th" style={{ width: 170 }}>
                        รหัส / Barcode
                      </th>
                      <th className="monitor-fixed-th" style={{ width: 260 }}>
                        สินค้า
                      </th>
                      <th className="monitor-fixed-th" style={{ width: 112 }}>
                        คงเหลือ
                      </th>
                      {visibleTableOptionalColumns.map((column) => (
                        <th key={column.key} style={{ width: column.width }}>
                          {column.label}
                        </th>
                      ))}
                      <th className="monitor-actions-th" style={{ width: 138 }}>
                        จัดการ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupProducts.map((product, index) => {
                      const isStockWarning = product.stock <= product.reorderPoint;
                      const noteCounts = getNoteCounts(noteStore.notes, product.code);
                      const renderContext = {
                        getNoteCounts: (code) => getNoteCounts(noteStore.notes, code),
                        onSelectNote: selectProductNote,
                        rowIndex: index,
                      };

                      return (
                        <tr className={selectedNoteSku === product.code ? "monitor-row-selected" : ""} key={product.code}>
                          {visibleOrderColumn && <td style={{ width: visibleOrderColumn.width }}>{visibleOrderColumn.render(product, renderContext)}</td>}
                          <td style={{ width: 170 }}>
                            <strong>{product.code}</strong>
                            <span className="muted">{product.barcode}</span>
                          </td>
                          <td style={{ width: 260 }}>
                            <strong>{product.name}</strong>
                          </td>
                          <td style={{ width: 112 }}>
                            <span className={isStockWarning ? "stock low" : "stock"}>
                              {product.stock} {product.unit}
                            </span>
                          </td>
                          {visibleTableOptionalColumns.map((column) => (
                            <td key={column.key} style={{ width: column.width }}>
                              {column.render(product, renderContext)}
                            </td>
                          ))}
                          <td style={{ width: 138 }}>
                            <div className="monitor-actions">
                              <button
                                aria-label={`เปิดหมายเหตุ ${product.name}`}
                                className={noteCounts.total > 0 ? "icon-action note-action-active" : "icon-action"}
                                onClick={() => selectProductNote(product.code)}
                                title="หมายเหตุ"
                                type="button"
                              >
                                <MessageSquare size={16} />
                              </button>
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
                                disabled={index === groupProducts.length - 1}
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

              <aside className="monitor-note-drawer" aria-label="รายละเอียดหมายเหตุ">
                {selectedNoteProduct ? (
                  <>
                    <div className="note-drawer-head">
                      <div>
                        <p className="eyebrow">หมายเหตุหน้างาน</p>
                        <h3>{selectedNoteProduct.name}</h3>
                        <p>
                          {selectedNoteProduct.code} · {selectedNoteProduct.barcode}
                        </p>
                      </div>
                      <button
                        className="icon-action"
                        onClick={() => setSelectedNoteSku("")}
                        type="button"
                        title="ปิดแผง"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <form className="note-form" onSubmit={handleSaveNote}>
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
                        ผู้บันทึก
                        <input
                          value={noteDraft.createdBy}
                          onChange={(event) =>
                            setNoteDraft((current) => ({ ...current, createdBy: event.target.value }))
                          }
                          placeholder="ชื่อพนักงาน"
                        />
                      </label>

                      <button className="primary-action" type="submit">
                        <Plus size={18} />
                        <span>บันทึกหมายเหตุ</span>
                      </button>
                    </form>

                    <section className="note-history">
                      <div className="note-history-head">
                        <div>
                          <p className="eyebrow">ประวัติ</p>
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
                                <span>{note.createdBy}</span>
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
                  </>
                ) : (
                  <div className="note-empty-state">
                    <MessageSquare size={28} />
                    <h3>เลือก SKU เพื่อดูหมายเหตุ</h3>
                    <p>กดปุ่มหมายเหตุในตารางเพื่อเปิดฟอร์มเพิ่มและดูประวัติ</p>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
