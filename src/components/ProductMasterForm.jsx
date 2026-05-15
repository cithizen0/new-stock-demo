import { AlertTriangle, Check, X } from "lucide-react";
import { memo, useDeferredValue, useMemo, useState } from "react";

const masterTypes = {
  productType: {
    label: "ประเภทสินค้า",
    nameLabel: "ชื่อประเภทสินค้า",
    title: "สร้างประเภทสินค้า",
    saveLabel: "บันทึกประเภทสินค้า",
  },
  category: {
    label: "หมวดหมู่",
    nameLabel: "ชื่อหมวดหมู่",
    title: "สร้างหมวดหมู่",
    saveLabel: "บันทึกหมวดหมู่",
  },
  supplier: {
    label: "Supplier",
    nameLabel: "ชื่อ Supplier",
    title: "สร้าง Supplier",
    saveLabel: "บันทึก Supplier",
  },
};

function compareText(first, second) {
  return first.localeCompare(second, "th", { numeric: true, sensitivity: "base" });
}

function normalizeMasterName(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function compactMasterName(name) {
  return normalizeMasterName(name).replace(/\s/g, "");
}

function getEditDistance(first, second) {
  const firstLength = first.length;
  const secondLength = second.length;
  const distances = Array.from({ length: firstLength + 1 }, (_, row) =>
    Array.from({ length: secondLength + 1 }, (_, column) => (row === 0 ? column : column === 0 ? row : 0))
  );

  for (let row = 1; row <= firstLength; row += 1) {
    for (let column = 1; column <= secondLength; column += 1) {
      const cost = first[row - 1] === second[column - 1] ? 0 : 1;
      distances[row][column] = Math.min(
        distances[row - 1][column] + 1,
        distances[row][column - 1] + 1,
        distances[row - 1][column - 1] + cost
      );
    }
  }

  return distances[firstLength][secondLength];
}

function findSimilarMasterNames(name, items) {
  const compactName = compactMasterName(name);

  if (compactName.length < 2) {
    return [];
  }

  return items
    .filter((item) => {
      const compactItemName = compactMasterName(item.name);

      if (compactItemName === compactName) {
        return false;
      }

      if (compactItemName.includes(compactName) || compactName.includes(compactItemName)) {
        return true;
      }

      return getEditDistance(compactName, compactItemName) <= 2;
    })
    .map((item) => item.name)
    .slice(0, 3);
}

function ProductMasterFormView({ items, type, onClose, onSave }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("ใช้งานอยู่");
  const [allowSimilar, setAllowSimilar] = useState(false);

  const config = masterTypes[type];
  const deferredName = useDeferredValue(name);

  const cleanName = useMemo(() => deferredName.trim().replace(/\s+/g, " "), [deferredName]);
  const sortedItems = useMemo(
    () => items.slice().sort((first, second) => compareText(first.name, second.name)),
    [items]
  );
  const hasDuplicate = useMemo(
    () => Boolean(cleanName) && items.some((item) => normalizeMasterName(item.name) === normalizeMasterName(cleanName)),
    [cleanName, items]
  );
  const similarNames = useMemo(() => (cleanName ? findSimilarMasterNames(cleanName, items) : []), [cleanName, items]);
  const canSave = Boolean(cleanName) && !hasDuplicate && (similarNames.length === 0 || allowSimilar);

  return (
    <form
      className="master-form"
      onSubmit={(event) => {
        event.preventDefault();

        if (!canSave) {
          return;
        }

        onSave({ allowSimilar, name: cleanName, status, type });
        onClose();
      }}
    >
      <div className="form-head">
        <div>
          <h3>{config.title}</h3>
          <p>ข้อมูลนี้จะถูกใช้เป็นตัวเลือกกลางในฟอร์มสินค้า เพื่อกันชื่อซ้ำและสะกดไม่ตรงกัน</p>
        </div>
        <button aria-label="ปิดฟอร์ม" className="icon-action" type="button" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="master-grid">
        <label>
          {config.nameLabel}
          <input
            autoFocus
            required
            value={name}
            onChange={(event) => {
              setAllowSimilar(false);
              setName(event.target.value);
            }}
          />
        </label>
        <label>
          สถานะ
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="ใช้งานอยู่">ใช้งานอยู่</option>
            <option value="ไม่ใช้งานแล้ว">ไม่ใช้งานแล้ว</option>
          </select>
        </label>
      </div>

      {hasDuplicate && (
        <div className="form-alert danger">
          <AlertTriangle size={17} />
          <span>มี{config.label}ชื่อนี้อยู่แล้ว กรุณาเลือกจากรายการเดิม</span>
        </div>
      )}

      {!hasDuplicate && similarNames.length > 0 && (
        <div className="form-alert warning">
          <AlertTriangle size={17} />
          <div>
            <strong>พบชื่อที่คล้ายกัน: {similarNames.join(", ")}</strong>
            <label className="inline-check">
              <input checked={allowSimilar} type="checkbox" onChange={(event) => setAllowSimilar(event.target.checked)} />
              ยืนยันว่าต้องการสร้างชื่อใหม่นี้จริง
            </label>
          </div>
        </div>
      )}

      <div className="master-list">
        <span>{config.label}ที่มีอยู่</span>
        <div>
          {sortedItems.map((item) => (
              <small className={item.status === "ใช้งานอยู่" ? "master-chip" : "master-chip inactive"} key={item.name}>
                {item.name}
              </small>
            ))}
        </div>
      </div>

      <div className="form-actions">
        <button className="secondary-action" type="button" onClick={onClose}>
          <X size={18} />
          <span>ยกเลิก</span>
        </button>
        <button className="primary-action" disabled={!canSave} type="submit">
          <Check size={18} />
          <span>{config.saveLabel}</span>
        </button>
      </div>
    </form>
  );
}

export const ProductMasterForm = memo(ProductMasterFormView);
