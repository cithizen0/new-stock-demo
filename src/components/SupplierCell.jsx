import { getSupplierList } from "../utils/suppliers";

export function SupplierCell({ onToggleOpen, openSupplierCode, product }) {
  const supplierList = getSupplierList(product);
  const visibleSupplierCount = supplierList.length <= 2 ? supplierList.length : 2;
  const visibleSupplierList = supplierList.slice(0, visibleSupplierCount);
  const hiddenSupplierList = supplierList.slice(visibleSupplierCount);
  const hiddenSupplierCount = hiddenSupplierList.length;
  const isSupplierPopoverOpen = openSupplierCode === product.code;

  return (
    <div
      className={
        hiddenSupplierCount > 0
          ? "supplier-cell supplier-list supplier-list-truncated"
          : "supplier-cell supplier-list"
      }
      data-supplier-code={product.code}
    >
      <div className="supplier-items">
        {visibleSupplierList.map((supplier) => (
          <span className="supplier-line" key={supplier} title={supplier}>
            {supplier}
          </span>
        ))}
      </div>

      {hiddenSupplierCount > 0 && (
        <>
          <button
            aria-expanded={isSupplierPopoverOpen}
            aria-haspopup="dialog"
            className="supplier-more supplier-more-button"
            onClick={() => onToggleOpen(isSupplierPopoverOpen ? null : product.code)}
            type="button"
          >
            +{hiddenSupplierCount}
          </button>

          {isSupplierPopoverOpen && (
            <div className="supplier-popover" role="dialog" aria-label="supplier ที่ซ่อนอยู่">
              <strong>Supplier ที่ซ่อนอยู่</strong>
              <div className="supplier-popover-list">
                {hiddenSupplierList.map((supplier) => (
                  <span className="supplier-popover-item" key={supplier} title={supplier}>
                    {supplier}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
