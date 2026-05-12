export function PlaceholderPage({ title, subtitle }) {
  return (
    <main className="workspace">
      <section className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <h1>
              {title} <span>{subtitle}</span>
            </h1>
          </div>
        </div>

        <div className="coming-soon-page">
          <div>
            <h2>เตรียมหน้าจอนี้</h2>
            <p>ส่วนนี้ยังเป็นพื้นที่รอพัฒนา แต่จะไม่ย้อนกลับไปแสดงหน้าฐานข้อมูลสินค้าแล้ว</p>
          </div>
        </div>
      </section>
    </main>
  );
}
