import { PackagePlus } from "lucide-react";

export function StockReceivePage() {
  return (
    <main className="workspace">
      <section className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <h1>
              รับสินค้าเข้า <span>Stock Receive</span>
            </h1>
          </div>
        </div>

        <div className="coming-soon-page">
          <PackagePlus size={30} />
          <div>
            <h2>เตรียมหน้ารับสินค้าเข้า</h2>
            <p>หน้านี้จะใช้สำหรับยิง barcode, เลือกสินค้า, ใส่จำนวนรับเข้า และบันทึกผู้ทำรายการ</p>
          </div>
        </div>
      </section>
    </main>
  );
}
