# Project Notes

อัปเดตล่าสุด: 2026-05-10

## เป้าหมายโปรเจกต์

สร้างเว็บแอป stock สำหรับองค์กรขนาดเล็ก ใช้งานผ่าน browser หน้าตาเรียบง่าย อ่านง่าย และเตรียมให้รันบน Synology NAS DS423+ ผ่าน Container Manager ในอนาคต

## ข้อมูลความต้องการหลัก

- ผู้ใช้ประมาณ 20-30 คน ใช้งานพร้อมกันประมาณ 10 คน
- ใช้งานหลักในวง LAN
- นอกออฟฟิศต้องการให้ดูสถานะสินค้าได้อย่างเดียว
- งานที่มีการแก้ไข stock ต้องบันทึกชื่อผู้ทำรายการ แผนก งาน และเวลา
- มีเครื่องยิง barcode เดิม ใช้งานคล้าย keyboard ยิงแล้วกรอกรหัสลงช่องค้นหา/ตัด stock

## Scope เวอร์ชันแรก

เริ่มจาก 3 หน้าก่อน:

- Login
- Dashboard / เมนูหลัก
- ฐานข้อมูลสินค้าแบบตาราง ค้นหาและกรองได้

## ข้อมูลสินค้าหลักที่ต้องรองรับ

- รหัสสินค้า / barcode
- หมวดหมู่
- ยี่ห้อ
- ชื่อสินค้า
- จำนวนคงเหลือ
- หน่วยนับ
- จุดแจ้งเตือน stock ต่ำ
- supplier
- ต้นทุน
- ราคาขาย
- วันหมดอายุ
- ตำแหน่งจัดเก็บ
- สถานะสินค้า เช่น ขายอยู่ / เลิกขาย / ของแถม / วัตถุดิบ
- รูปภาพสินค้า เพิ่มทีหลัง

## สิ่งที่ทำไปแล้ว

- สร้าง prototype รอบแรก
- ทำหน้า Login แบบ mock
- ทำ Dashboard / เมนูหลัก
- ทำหน้าฐานข้อมูลสินค้าแบบตาราง
- เพิ่มข้อมูลสินค้าตัวอย่าง
- เพิ่มช่องค้นหาที่รองรับการยิง barcode
- เพิ่มตัวกรองหมวดหมู่
- เพิ่มการแสดง stock ต่ำ
- ย้ายโปรเจกต์จาก Google Drive มาที่ local folder
- ตั้ง Git repo และ push ขึ้น GitHub private repo แล้ว

## ไฟล์สำคัญ

- `D:\new-stock\stock-prototype.html` เปิดดู prototype แบบไฟล์เดี่ยวได้ทันที
- `D:\new-stock\src\main.jsx` โค้ด React หลัก
- `D:\new-stock\src\styles.css` style หลัก
- `D:\new-stock\README.md` วิธีรันโปรเจกต์
- `D:\new-stock\.gitignore` กัน `node_modules` และไฟล์ build ไม่ให้ขึ้น Git

## GitHub

Repo:

```text
https://github.com/cithizen0/new-stock
```

Commit แรก:

```text
Create first stock prototype
```

## คำสั่งใช้งานประจำ

เข้าโฟลเดอร์โปรเจกต์:

```powershell
cd D:\new-stock
```

รันเว็บ:

```powershell
npm run dev
```

เปิดใน browser:

```text
http://localhost:5173
```

ก่อนเริ่มทำงาน:

```powershell
git pull
```

หลังแก้งานเสร็จ:

```powershell
git status
git add .
git commit -m "ข้อความสั้นๆ ว่าแก้อะไร"
git push
```

## ปัญหาที่เจอและแก้แล้ว

ตอนแรกโปรเจกต์อยู่ใน `G:\My Drive\งาน\new stock` แล้ว `npm install` มีปัญหา เพราะ Google Drive sync ไฟล์จำนวนมากใน `node_modules` ทำให้เกิด write/lock error

แก้โดยย้ายมาใช้ local folder:

```text
D:\new-stock
```

แล้วติดตั้ง dependencies ใหม่ สำเร็จ

## สิ่งที่ควรทำต่อ

- ใช้ `D:\new-stock` เป็นโฟลเดอร์หลักเท่านั้น
- ถ้ากลับมาทำงานต่อ ให้เริ่มจากอ่านไฟล์นี้กับ `README.md`
- ขั้นถัดไปของตัวแอปคือปรับรายละเอียดหน้าฐานข้อมูลสินค้า
- หลังจากนั้นค่อยทำหน้า รับสินค้าเข้า และ เบิกสินค้าออก
- ต่อไปควรเพิ่มระบบ user/role และ database จริง

## Current Status

อัปเดตล่าสุดบนเครื่องบ้านอยู่ที่:

```text
E:\new-stock-home
```

สถานะล่าสุด:

- Clone โปรเจกต์จาก GitHub มาที่เครื่องบ้านแล้ว
- ติดตั้ง Git, Node.js LTS และ dependencies แล้ว
- `npm run build` ผ่าน
- เปิด dev server ได้ที่ `http://localhost:5173`
- หน้าฐานข้อมูลสินค้าเพิ่มข้อมูลตัวอย่างเป็น 24 SKU แล้ว
- ย้าย account user ไปอยู่ในแถบเมนูด้านซ้าย
- เอากล่องสรุปด้านบนออกแล้ว
- เพิ่มปุ่มย่อ/ขยาย sidebar และทำให้ sidebar ย่ออัตโนมัติบนหน้าจอเล็ก
- เพิ่มสี badge ตามสถานะสินค้า เช่น สินค้าหมดเป็นสีแดง
- แยก `src/main.jsx` จากไฟล์ใหญ่เป็นไฟล์ย่อยตามหน้าที่แล้ว
- ปรับ responsive table ให้ตอนย่อหน้าจอซ่อนคอลัมน์รอง และคงคอลัมน์สำคัญไว้
- เพิ่ม `AGENTS.md` เพื่อบันทึก workflow ประจำ repo เช่น อ่าน note ก่อนเริ่มงาน, update note หลังทำงาน, commit/push ตามคำสั่ง
- Commit ล่าสุดที่ push ขึ้น GitHub แล้ว:

```text
6ed00e6 Update project notes after checkpoint
```

โครงสร้าง frontend ล่าสุด:

```text
src/
  components/
    ProductTable.jsx
    Sidebar.jsx
    StatusBadge.jsx
  data/
    menuItems.js
    products.js
  pages/
    LoginPage.jsx
    ProductDatabasePage.jsx
  utils/
    formatters.js
    stockStatus.js
  main.jsx
  styles.css
```

## Next Tasks

- ปรับหน้าฐานข้อมูลสินค้าให้ใช้งานจริงขึ้น เช่น เพิ่ม/แก้ไข/ปิดใช้งานสินค้า
- ปรับ responsive table ต่อให้สมบูรณ์ขึ้น โดยเฉพาะมุมมองหน้าต่างแคบ/จอเล็ก
- เพิ่มปุ่ม/flow เพิ่มสินค้า แก้ไขสินค้า และปิดใช้งานสินค้า
- ทำหน้า รับสินค้าเข้า
- ทำหน้า เบิกสินค้าออก
- ทำหน้า ประวัติ และ รายงาน
- วางแผน database จริงและ user/role

## Decisions

- ใช้ Git commit + push เป็นระบบ checkpoint และ backup หลัก
- ใช้ `PROJECT_NOTES.md` เป็นสมุดบันทึกสถานะโปรเจกต์
- ใช้ `AGENTS.md` เป็นกติกาการทำงานของ agent ใน repo นี้
- ถ้ากลับมาเปิดงานครั้งหน้า ให้เริ่มจากอ่าน `PROJECT_NOTES.md`, `README.md`, และดู `git status`
- ยังใช้ mock data ใน frontend ก่อน เพื่อปรับ flow และหน้าจอให้ชัด ก่อนต่อ database จริง
- แยกข้อมูลสินค้า mock ออกจาก `main.jsx` แล้ว เพื่อให้อนาคตเปลี่ยนไปดึงจาก database/API ได้ง่าย
- จอเล็กควรเน้นคอลัมน์หลักก่อน ได้แก่ รหัสสินค้า, ชื่อสินค้า, คงเหลือ และสถานะ ส่วนคอลัมน์รองค่อยซ่อนตามพื้นที่

## Change Log

- 2026-05-10: Clone repo มาที่เครื่องบ้าน `E:\new-stock-home`, ติดตั้ง Git/Node/dependencies และ build ผ่าน
- 2026-05-10: ปรับหน้าฐานข้อมูลสินค้า เพิ่มสินค้า mock เป็น 24 SKU, เพิ่มสีสถานะ, ย้าย user ไป sidebar, เพิ่ม sidebar collapse, เอากล่องสรุปด้านบนออก
- 2026-05-10: เพิ่มโครง note สำหรับ Current Status, Next Tasks, Decisions และ Change Log
- 2026-05-10: แยก `main.jsx` เป็นไฟล์ย่อยใน `components/`, `data/`, `pages/`, และ `utils/`
- 2026-05-10: ปรับ responsive table ให้ย่อหน้าจอแล้วคอลัมน์หลักยังอ่านได้ดีขึ้น
- 2026-05-10: Commit และ push checkpoint `e497ef4 Refactor product database page checkpoint` ขึ้น GitHub แล้ว
- 2026-05-10: เพิ่ม `AGENTS.md` เพื่อกำหนด workflow เรื่อง note, commit, push และการเริ่มงานครั้งถัดไป
- 2026-05-10: เพิ่ม flow mock สำหรับฐานข้อมูลสินค้าให้เพิ่มสินค้าใหม่ แก้ไขสินค้า และปิดใช้งานสินค้าได้จากหน้า Product Database
- 2026-05-10: ปรับหน้า Product Database ให้ compact ขึ้น, เปลี่ยนหมวดหมู่/Supplier/stock ต่ำเป็น dropdown filter, เปลี่ยนวันที่เป็น วัน-เดือน-ปีคศ. และแสดงต้นทุน/ราคาขายแบบไม่มีสกุลเงิน
- 2026-05-10: เพิ่ม sorting ให้หัวตารางรหัสสินค้า หมวดหมู่ Supplier และวันหมดอายุ, เพิ่ม dropdown สถานะ และไฮไลท์วันหมดอายุที่ใกล้ถึงหรือเลยกำหนด

## Session Update 2026-05-10

### Current status

- Product Database ใช้ state ภายในหน้าแทนการอ่าน `products` ตรง ๆ เพื่อให้ลองเพิ่ม/แก้ไข/ปิดใช้งานสินค้าได้ใน browser session
- เพิ่มฟอร์มสินค้าแบบ inline สำหรับกรอกข้อมูลหลัก เช่น รหัสสินค้า barcode หมวดหมู่ stock จุดเตือน supplier ราคา ตำแหน่ง และสถานะ
- เพิ่มปุ่มจัดการในตารางสำหรับแก้ไขและปิดใช้งานสินค้า โดยปุ่มปิดใช้งานจะเปลี่ยนสถานะเป็น `เลิกขาย`
- `npm run build` ผ่าน
- ตรวจด้วย browser ที่ `http://127.0.0.1:5173` แล้ว flow ล็อกอิน เพิ่มสินค้า แก้ไขสินค้า และปิดใช้งานทำงานได้ ไม่มี console error

### Next tasks

- ปรับ form validation ให้ละเอียดขึ้น เช่น กันรหัสสินค้าหรือ barcode ซ้ำ และแสดงข้อความ error ที่อ่านง่าย
- เพิ่ม confirmation ก่อนปิดใช้งานสินค้า
- พิจารณาแยก Product Form เป็น component เมื่อเริ่มมี logic มากขึ้น
- ต่อ flow รับสินค้าเข้าและเบิกสินค้าออกตาม roadmap

### Decisions

- ยังใช้ mock data และ local React state ก่อน เพื่อทดลอง workflow ให้ชัดก่อนเชื่อม database/API จริง
- ใช้ฟอร์ม inline ภายในหน้า Product Database แทน modal เพื่อให้ workflow บนหน้าจอเล็กอ่านง่ายและไม่ซ้อน card

## Session Update 2026-05-10 Compact Product Database

### Current status

- ตัดหัวข้อ `หน้าหลัก` ออกจากหน้า Product Database แล้ว
- ย่อหัว `ฐานข้อมูลสินค้า`, `รายการสินค้า`, แถวปุ่ม และ toolbar เพื่อเพิ่มพื้นที่ให้ตารางสินค้า
- แถบหมวดหมู่ด้านข้างช่องค้นหาเหลือปุ่ม `ทั้งหมด`
- เพิ่ม dropdown filter สำหรับหมวดหมู่, Supplier และคงเหลือต่ำกว่าจุดเตือน
- วันหมดอายุแสดงเป็นรูปแบบ `วัน-เดือน-ปีคศ.` เช่น `12-10-2026`
- ต้นทุนแสดงทศนิยม 2 จุด และต้นทุน/ราคาขายไม่แสดงสกุลเงิน
- `npm run build` ผ่าน และตรวจ browser แล้ว filter คงเหลือต่ำกว่าจุดเตือนทำงานถูกต้อง

### Next tasks

- ปรับ responsive table เพิ่มเติมหลังลองใช้งานจริงบนจอเครื่องปลายทาง
- เพิ่ม validation/confirmation ให้ flow เพิ่ม แก้ไข และปิดใช้งานสินค้า

## Session Update 2026-05-10 Sorting And Status Filter

### Current status

- หัวตาราง `รหัส / Barcode` กดเรียงลำดับได้โดยใช้เฉพาะ `รหัสสินค้า` ไม่ใช้ barcode ในการ sort
- หัวตาราง `หมวดหมู่`, `Supplier` และ `หมดอายุ` กดเรียงลำดับได้
- วันหมดอายุที่เหลือไม่เกิน 30 วันจะแสดงไฮไลท์สีเหลือง และวันหมดอายุที่เลยกำหนดจะแสดงสีแดง
- dropdown `หมวดหมู่`, `Supplier`, และ `สถานะ` เรียงตัวเลือกตามตัวอักษร
- เพิ่ม dropdown `สถานะ` ใน toolbar ข้างช่องค้นหา
- `npm run build` ผ่าน และตรวจ browser แล้ว sorting วันหมดอายุกับ filter สถานะทำงานถูกต้อง

### Next tasks

- พิจารณาเพิ่ม sorting ให้คอลัมน์อื่น เช่น คงเหลือ ต้นทุน ราคาขาย หลังจากลองใช้จริง
- เพิ่ม label หรือ tooltip อธิบายสีวันหมดอายุถ้าผู้ใช้ต้องการความชัดเจนมากขึ้น

