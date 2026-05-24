# Project Notes

อัปเดตล่าสุด: 2026-05-24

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
- วางโครงสคริปต์ `Ads Export` สำหรับใช้ Playwright เปิด Shopee แล้วกด export ไฟล์รายงานออกมาก่อน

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
- ถ้าจะเดินต่อเรื่อง Ads Export ให้เติม selector และ URL ของหน้ารายงานจริงใน `scripts/ads-export.config.json`

## Current Status

อัปเดตล่าสุดบนเครื่องบ้านอยู่ที่:

```text
D:\new-stock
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
- ล็อกคอลัมน์ `จัดเก็บ` ในหน้า Product Database ให้ไม่ตัดบรรทัดเวลาหน้าจอแคบ
- ขยายคอลัมน์ `จัดเก็บ` ในหน้า Product Database แบบเฉพาะจุดเพื่อไม่ให้ข้อความตกบรรทัด
- ล็อกคอลัมน์ `จัดการ` ในหน้า Product Database ให้ไม่ถูกบีบจนแคบเกินไป
- เพิ่มตัวกรอง `ภาษี` ในหน้า Product Database เพื่อกรองสินค้าตามประเภทภาษีได้
- เพิ่มตัวกรอง `Action` ในหน้า Product Database เพื่อกรองสินค้าตาม action ที่แสดงในตารางได้
- สร้าง backup แยกเวอร์ชันสำหรับ checkpoint `v2026-05-15-action-filter-checkpoint` (`fa8aa1c`) ใน `version-backups/`
- ย่อความกว้างคอลัมน์ `จุดเตือน` ในหน้า Product Database ให้พอดีขึ้น
- ย่อความกว้างคอลัมน์ `จัดเก็บ` ในหน้า Product Database และลดขนาดปุ่มในคอลัมน์ `จัดการ`
- คืนความกว้างคอลัมน์ `รหัส / Barcode` กลับไปขนาดเดิมหลังลองย่อแล้ว
- สร้าง backup แยกเวอร์ชันสำหรับ checkpoint `v2026-05-15-restore-barcode-width-checkpoint` (`7ec0e70`) ใน `version-backups/`
- เพิ่ม confirm dialog แบบง่ายก่อนปิดใช้งานสินค้าในหน้า Product Database
- ปรับข้อความ confirm dialog ให้ใส่รหัสสินค้าและชื่อสินค้า เช่น `ยืนยันปิดใช้งาน 0005 อาโมนิ ซิงค์ (ฟ้า) ใช่ไหม?`
- ย่อความกว้างของช่อง filter dropdown ในหน้า Product Database ให้กะทัดรัดขึ้น
- ปรับความกว้างช่อง filter dropdown ทุกหัวข้อในหน้า Product Database เป็น 110px
- ล็อกความกว้าง dropdown filter ทุกหัวข้อในหน้า Product Database ที่ 110px จริง
- เปลี่ยนคอลัมน์ `จัดการ` เป็นปุ่มเดียวเปิด dropdown เมนู `แก้ไข`, `log`, และ `ปิดใช้งาน`
- ย่อปุ่ม `จัดการ` ในหน้า Product Database ให้เหลือไอคอนปากกาปุ่มเดียว
- เพิ่ม `AGENTS.md` เพื่อบันทึก workflow ประจำ repo เช่น อ่าน note ก่อนเริ่มงาน, update note หลังทำงาน, commit/push ตามคำสั่ง
- Commit ล่าสุดที่ push ขึ้น GitHub แล้ว:

```text
6ed00e6 Update project notes after checkpoint
```

- เริ่มวางโครง automation สำหรับ Ads Export โดยแยกสคริปต์ใน `scripts/`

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
- เติม selector ของ Shopee Ads report แล้วทดสอบ export ไฟล์ออกมาได้จริงจาก browser automation

## Decisions

- ใช้ Git commit + push เป็นระบบ checkpoint และ backup หลัก
- ใช้ `PROJECT_NOTES.md` เป็นสมุดบันทึกสถานะโปรเจกต์
- ใช้ `AGENTS.md` เป็นกติกาการทำงานของ agent ใน repo นี้
- ถ้ากลับมาเปิดงานครั้งหน้า ให้เริ่มจากอ่าน `PROJECT_NOTES.md`, `README.md`, และดู `git status`
- ยังใช้ mock data ใน frontend ก่อน เพื่อปรับ flow และหน้าจอให้ชัด ก่อนต่อ database จริง
- แยกข้อมูลสินค้า mock ออกจาก `main.jsx` แล้ว เพื่อให้อนาคตเปลี่ยนไปดึงจาก database/API ได้ง่าย
- จอเล็กควรเน้นคอลัมน์หลักก่อน ได้แก่ รหัสสินค้า, ชื่อสินค้า, คงเหลือ และสถานะ ส่วนคอลัมน์รองค่อยซ่อนตามพื้นที่
- สำหรับ Ads Export ใช้ browser automation เป็นโครงแรก เพราะตอนนี้ยังไม่ได้ยืนยัน public API สำหรับ export รายวัน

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
- 2026-05-10: เปลี่ยน dropdown สถานะให้ default เป็น `ทั้งหมดไม่รวมเลิกขาย`, ตัด `ใช้งานอยู่`, เพิ่ม `Pre Order` และปรับ mock data ให้ใช้สถานะใหม่
- 2026-05-10: ตั้งค่า sidebar ด้านซ้ายให้พับเป็นค่า default เมื่อเข้าแอป
- 2026-05-10: ตรึงหัวตารางสินค้าและให้พื้นที่ตาราง scroll เอง เพื่อดูรายการ SKU ยาว ๆ ได้ง่ายขึ้น
- 2026-05-10: รวมหัว `ฐานข้อมูลสินค้า` เข้ากับหัว panel รายการสินค้า และย่อพื้นที่หัวข้อเพื่อเพิ่มพื้นที่ตาราง
- 2026-05-10: ปรับหัว panel ให้ `รายการสินค้า` อยู่ต่อด้านขวาของ `ฐานข้อมูลสินค้า` และตัดคำอธิบายใต้หัวข้อออก
- 2026-05-10: ย่อปุ่ม `สแกน / ค้นหา` และ `เพิ่มสินค้า` ในหัว panel ให้ compact ขึ้น
- 2026-05-10: ลดความสูงหัวตารางลงโดยคงขนาดตัวอักษรเดิม
- 2026-05-10: เอาข้อความรอง `เรียงตามรหัส` ออกจากหัวคอลัมน์ `รหัส / Barcode` เพื่อลดความสูงหัวตาราง
- 2026-05-10: ปรับวันหมดอายุให้แสดงเป็นรูปแบบ `วัน-เดือน-คศ. 2 หลัก` เช่น `12-10-26`
- 2026-05-12: เพิ่มคอลัมน์ `ภาษี` แบบ dropdown ต่อจาก `ต้นทุน` ในหน้า Product Database
- 2026-05-15: เพิ่มตัวกรอง `ภาษี` ในหน้า Product Database เพื่อเลือกดูสินค้าแยกตามประเภทภาษี
- 2026-05-15: เพิ่มตัวกรอง `Action` ในหน้า Product Database เพื่อเลือกดูสินค้าแยกตาม action ในตาราง
- 2026-05-15: สร้าง backup แยกเวอร์ชัน `version-backups/v2026-05-15-action-filter-checkpoint_fa8aa1c` สำหรับ checkpoint ล่าสุด
- 2026-05-15: ย่อความกว้างคอลัมน์ `จุดเตือน` ในหน้า Product Database ให้พอดีกับข้อมูลมากขึ้น
- 2026-05-15: ย่อความกว้างคอลัมน์ `จัดเก็บ` พร้อมลดขนาดปุ่มในคอลัมน์ `จัดการ` ของหน้า Product Database และคืนคอลัมน์ `รหัส / Barcode` กลับขนาดเดิม
- 2026-05-15: สร้าง backup แยกเวอร์ชัน `version-backups/v2026-05-15-restore-barcode-width-checkpoint_7ec0e70` สำหรับ checkpoint ล่าสุด
- 2026-05-15: เพิ่ม confirm dialog แบบง่ายก่อนปิดใช้งานสินค้าในหน้า Product Database
- 2026-05-15: ปรับข้อความ confirm dialog ก่อนปิดใช้งานสินค้าให้แสดงรหัสและชื่อสินค้า
- 2026-05-15: ย่อความกว้าง filter dropdown ในหน้า Product Database ให้กะทัดรัดขึ้น
- 2026-05-15: ปรับความกว้าง filter dropdown ทุกหัวข้อในหน้า Product Database เป็น 110px
- 2026-05-15: ล็อกความกว้าง dropdown filter ทุกหัวข้อในหน้า Product Database ที่ 110px จริง
- 2026-05-15: เปลี่ยนคอลัมน์ `จัดการ` ในหน้า Product Database เป็น dropdown เมนูเดียว
- 2026-05-15: ย่อปุ่ม `จัดการ` ในหน้า Product Database ให้เหลือไอคอนปากกาปุ่มเดียว
- 2026-05-18: วางโครง `Ads Export` ด้วย Playwright สำหรับเปิดหน้า report แล้วกด export ไฟล์ออกมาก่อน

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

## Session Update 2026-05-11 Category And Brand Master Data

### Current status

- เพิ่มแนวคิด master data สำหรับ `หมวดหมู่` และ `แบรนด์` ในหน้า Product Database
- เพิ่มปุ่ม `สร้างหมวดหมู่` และ `สร้างแบรนด์` ข้างปุ่ม `เพิ่มสินค้า`
- ฟอร์มเพิ่ม/แก้ไขสินค้าเปลี่ยนช่อง `หมวดหมู่` และ `ยี่ห้อ` เป็น dropdown จาก master data แล้ว ไม่ให้พิมพ์ free text โดยตรง
- ฟอร์มสร้างหมวดหมู่/แบรนด์มีสถานะ `ใช้งานอยู่` และ `ไม่ใช้งานแล้ว`
- กันชื่อซ้ำแบบ exact match โดยตัดช่องว่างหัวท้ายและยุบช่องว่างซ้ำ
- เพิ่มการเตือนชื่อใกล้เคียง เช่นสะกดใกล้กัน หรือชื่อหนึ่งครอบอีกชื่อหนึ่ง และต้องติ๊กยืนยันก่อนบันทึก
- `npm run build` ผ่าน
- ตรวจใน browser แล้ว flow สร้างหมวดหมู่ที่ชื่อคล้าย, สร้างแบรนด์ใหม่ และ dropdown ในฟอร์มสินค้าแสดงตัวเลือกถูกต้อง ไม่มี console error

### Next tasks

- เพิ่ม confirmation ก่อนปิดใช้งานสินค้า
- เพิ่ม validation รหัสสินค้า/barcode ซ้ำในฟอร์มสินค้า
- พิจารณาขยาย master data แบบเดียวกันไปที่ Supplier และตำแหน่งจัดเก็บภายหลัง
- ภายหลังเมื่อมี database จริง ควรแยกตาราง `categories` และ `brands` พร้อมสถานะใช้งาน

### Decisions

- หมวดหมู่และแบรนด์เป็นรายการกลางที่ต้องสร้างก่อน ไม่ให้พนักงานพิมพ์เองในสินค้า
- ระบบเตือนชื่อคล้ายยังอนุญาตให้สร้างได้ แต่ต้องติ๊กยืนยัน เพื่อกันพิมพ์ผิดโดยไม่ตั้งใจ
- ยังไม่ทำ alias/merge ชื่อเก่าในรอบนี้

## Session Update 2026-05-11 Supplier Master Data

### Current status

- เพิ่ม `Supplier` เป็น master data แบบเดียวกับหมวดหมู่และแบรนด์
- เพิ่มปุ่ม `สร้าง Supplier` ข้างปุ่ม `สร้างหมวดหมู่`, `สร้างแบรนด์`, และ `เพิ่มสินค้า`
- ฟอร์มเพิ่ม/แก้ไขสินค้าเปลี่ยนช่อง `Supplier` เป็น dropdown จากรายการกลางแล้ว
- ฟอร์มสร้าง Supplier ใช้ระบบกันชื่อซ้ำและเตือนชื่อคล้ายแบบเดียวกับหมวดหมู่/แบรนด์

### Next tasks

- ทดสอบ flow สร้าง Supplier ใน browser
- เพิ่ม validation รหัสสินค้า/barcode ซ้ำในฟอร์มสินค้า
- เพิ่ม confirmation ก่อนปิดใช้งานสินค้า

## Session Update 2026-05-11 Stock Monitor Prototype

### Current status

- เพิ่มหน้า `Stock Mornitor` เป็น prototype สำหรับงานคลังที่ไม่ต้องดูตามลำดับฐานข้อมูลสินค้า
- เพิ่มเมนู `Stock Mornitor` ใน sidebar และทำให้ sidebar สลับหน้าได้แบบ mock state
- หน้า `ติดตามสินค้า` มีหลายกลุ่มตัวอย่าง เช่น `ขายดี ต้องดูทุกวัน`, `Supplier: Print House`, และ `แช่เย็น / แช่แข็ง`
- เพิ่มสินค้าด้วยรหัสสินค้า/barcode ได้จากข้อมูล mock เดิม
- สินค้าในกลุ่มขยับขึ้น/ลงเพื่อจัดลำดับเองได้
- ลบสินค้าออกจากกลุ่มได้โดยไม่ลบสินค้าจริง

### Next tasks

- ปรับ UX ของหน้า `Stock Mornitor` หลังทดลองใช้งานจริง
- เพิ่มการสร้าง/แก้ไข/ลบกลุ่มติดตาม
- ภายหลังเมื่อมี database จริง ควรแยกตารางกลุ่ม เช่น `watch_groups` และ `watch_group_items`


## Session Update 2026-05-11 Product Type And Tags

### Current status

- เปลี่ยนโครงสร้างสินค้าให้ใช้ `category + productType + tags` แทนการแยก `brand`
- เปลี่ยน master data เดิมของแบรนด์เป็น `ประเภทสินค้า` ในหน้า Product Database
- ฟอร์มเพิ่ม/แก้ไขสินค้าใช้ dropdown `ประเภทสินค้า` และเพิ่มช่อง `แท็ก / คำค้น`
- ตารางสินค้าแสดง `หมวดหมู่`, `ประเภทสินค้า` และแสดงแท็กสั้น ๆ ใต้ชื่อสินค้า
- เพิ่ม filter `ประเภทสินค้า` ใน toolbar และให้ช่องค้นหาค้นจาก `productType` กับ `tags` ได้
- หน้า Stock Monitor แสดง `productType` แทน `brand`
- `npm run build` ผ่าน

### Next tasks

- ทดลองใช้งานจริงกับชุดสินค้าช่องปาก/รีเทนเนอร์ แล้วปรับชื่อ `category`, `productType`, และ `tags` ให้เข้ากับธุรกิจจริง
- เพิ่ม validation รหัสสินค้า/barcode ซ้ำในฟอร์มสินค้า
- เพิ่ม confirmation ก่อนปิดใช้งานสินค้า

### Decisions

- ยังไม่แยก `brand` เป็นช่องเฉพาะในรอบนี้ เพราะสามารถใส่ชื่อแบรนด์ไว้ใน `name` ได้ก่อน
- ใช้ `category` เป็นหมวดหลัก, `productType` เป็นประเภทสินค้า, และ `tags` เป็นคำค้นเสริมหลายคำ
- ภายหลังเมื่อมี database จริง ควรแยก master data สำหรับ `categories`, `product_types`, `suppliers` และเก็บ `tags` เป็นรายการคำค้นของสินค้า

## Session Update 2026-05-11 Product Tag Display Tuning

### Current status

- ปรับ tag ใต้ชื่อสินค้าให้ไม่ซ้ำกับ `category` หรือ `productType` ใน mock data
- เปลี่ยนหัวคอลัมน์สินค้าเป็น `สินค้า / Tag` เพื่อบอกว่าบรรทัดล่างคือ tag
- ปรับความกว้างคอลัมน์ Supplier ให้เหมาะกับจำนวนคอลัมน์ปัจจุบันและลดการแตกคำแคบเกินไป
- `npm run build` ผ่าน และตรวจใน browser แล้วไม่มี console error

### Next tasks

- เมื่อเปลี่ยนเป็นสินค้าจริง ควรใส่ tag เป็นคำค้นเสริมเท่านั้น เช่น `จัดฟัน`, `sensitive`, `เด็ก`, `ใช้ประจำ`

## Session Update 2026-05-11 Tag Input Comma Fix

### Current status

- แก้ช่อง `แท็ก / คำค้น` ให้เก็บข้อความดิบระหว่างพิมพ์ใน `tagsText`
- ตอนกด `บันทึกสินค้า` ค่อย split comma เป็น `tags` array เพื่อให้พิมพ์ comma ท้ายคำได้ตามปกติ
- ตรวจ browser แล้วพิมพ์ `abc, def` ทีละตัวได้ และหลังบันทึก tag แสดงถูกต้อง
- `npm run build` ผ่าน

## Future Note - Persist Product Edits And Tags

- เมื่อพัฒนาไปถึงขั้นเชื่อม database จริง ต้องทำให้การแก้ไขสินค้าและ `tags` ถูกบันทึกถาวร ไม่ใช่เก็บเฉพาะ React state ใน browser session
- ช่อง `แท็ก / คำค้น` ควรรองรับการพิมพ์ comma ตามปกติ โดยเก็บข้อความดิบระหว่างพิมพ์ และค่อย split เป็น tag list ตอนบันทึก
- หลังบันทึกลง database แล้ว tag ที่เพิ่ม เช่น `ธัญพืช, กล่อง` ต้องยังอยู่หลัง refresh หน้า เปิด browser ใหม่ หรือใช้งานจากเครื่องอื่นใน LAN
- ควรออกแบบ schema ให้รองรับ tags แบบค้นหาได้ เช่น เก็บเป็น JSON array ในตารางสินค้า หรือแยกตาราง `product_tags` ถ้าต้องการ filter/report จาก tag จริงจัง

## Session Update 2026-05-11 Product Table Action And Sticky Columns

### Current status

- เพิ่มคอลัมน์ `Action` ในตารางฐานข้อมูลสินค้า และแสดงเป็น badge สีสำหรับ `เปิดสตอค`, `ตั้งสตอค`, `ปิดสตอค`, `พรีออเดอร์`, `ไม่ขาย`, `ยังไม่ได้เปิดสตอค`, และ `ตั้งสตอค sale`
- เรียงคอลัมน์หลักใหม่เป็น `รหัส / Barcode`, `สินค้า / Tag`, `คงเหลือ` แล้วตามด้วยคอลัมน์เดิม
- ย่อคอลัมน์ `รหัส / Barcode` และตรึง 3 คอลัมน์แรกไว้ด้านซ้ายขณะเลื่อนแนวนอน
- เปลี่ยนตารางสินค้าให้เลื่อนแนวนอนตามความกว้างจริง แทนการซ่อนคอลัมน์บนจอแคบ
- ปรับ layout หน้า Product Database ให้ panel สูงเท่าหน้าจอ และให้เฉพาะตารางเป็นพื้นที่ scroll เพื่อให้เห็น scrollbar แนวนอนในกรอบตารางโดยไม่ต้องเลื่อนหน้าต่างลงท้ายหน้า
- เพิ่มเส้นคั่นแนวตั้งทุกคอลัมน์ให้ตารางอ่านง่ายขึ้น โดยใช้เส้นบางให้เข้ากับเส้นแนวนอนเดิม
- ลดความสูงของแต่ละแถวสินค้าโดยลด padding, line-height, ขนาดข้อความรอง, badge, และปุ่ม action ให้ตารางแสดง SKU ได้มากขึ้น
- เพิ่มการค้นหาจาก `stockAction` และเมื่อกดปิดใช้งานสินค้า action จะเปลี่ยนเป็น `ไม่ขาย`
- `npm run build` ผ่าน และตรวจใน browser แล้ว sticky columns, horizontal scroll, และ internal table scroll ทำงาน ไม่มี console error

### Next tasks

- พิจารณาเพิ่ม field `stockAction` ในฟอร์มเพิ่ม/แก้ไขสินค้าเมื่อเริ่มทำ workflow สตอคจริง
- ต่อไปควรวาง rules ระหว่าง `status` กับ `stockAction` ให้ชัดก่อนเชื่อม database จริง

## Session Update 2026-05-12 Tax Column Dropdown

### Current status

- เพิ่มคอลัมน์ `ภาษี` ในหน้า Product Database แล้ว วางต่อจาก `ต้นทุน` ตามที่ตกลง
- ฟอร์มเพิ่ม/แก้ไขสินค้าใช้ dropdown `ภาษี` พร้อมตัวเลือก `รวม VAT`, `VAT บวกเพิ่ม`, `ไม่มี VAT`, `ปลอด VAT`, และ `-`
- ตั้งค่าเริ่มต้นของสินค้าใหม่เป็น `-` เพื่อเผื่อกรณียังไม่ทราบข้อมูลภาษี
- ตารางสินค้าแสดงค่าภาษีของแต่ละรายการ และรองรับสินค้าที่ข้อมูลเก่าไม่มี field นี้ด้วยค่า fallback `-`

### Next tasks

- ตรวจดู UX ของ dropdown ภาษีบนจอเล็ก
- ถ้าต้องคำนวณจริงในอนาคต ค่อยพิจารณาแยกอัตรา VAT เป็น field ต่างหาก

### Decisions

- ใช้ `-` เป็นตัวเลือกเผื่อข้อมูลยังไม่ทราบ
- ยังไม่เพิ่มการคำนวณ VAT รอบนี้ แค่เก็บประเภทภาษีให้เลือกได้ก่อน

## Session Update 2026-05-12 Bartest Import

### Current status

- อ่านข้อมูลสินค้าจาก `local-files/bartest.xlsx` แล้วนำมาแทนชุดสินค้าเดิมใน `src/data/products.js`
- คงข้อมูลที่มีในไฟล์ `bartest.xlsx` เช่น รหัสสินค้า ชื่อสินค้า จำนวน ภาษี สถานะ และ action
- ช่องที่ว่างในไฟล์ต้นทางเติมค่าประมาณให้แล้ว เช่น barcode, category, productType, supplier, unit, cost, price, location และ reorderPoint
- ชุดสินค้าเดิมถูกลบออกจาก data file แล้ว เหลือข้อมูลจาก `bartest.xlsx` เป็นหลัก

### Next tasks

- ตรวจชื่อ category/productType ที่ infer ให้อีกทีถ้าต้องการจัดหมวดให้ใกล้ของจริงมากขึ้น
- ถ้าต้องการเป๊ะขึ้น อาจ map กลุ่มสินค้าบางชุดใหม่ให้สะท้อนธุรกิจจริง

### Decisions

- ใช้ข้อมูลจาก `bartest.xlsx` เป็น source หลักรอบนี้
- ช่องที่ว่างในต้นทางใช้ค่าตัวอย่างที่สมเหตุสมผลแทนการปล่อยว่าง

## Session Update 2026-05-12 Randomized Product Fields

### Current status

- สุ่ม `รหัสสินค้า` ใหม่ให้ไม่เรียงตามลำดับเดิม
- ปรับ `barcode` เป็นเลข EAN-13 แบบสากล 13 หลัก
- เติม `วันหมดอายุ` แบบสมมุติให้ทุกสินค้า
- ปรับ `status` ให้คละหลายสถานะตามที่ต้องการ และแก้บั๊กสีของ `ขายอยู่` ที่เคยขึ้นแดงจาก stock เป็นศูนย์
- ปรับ `Supplier` ให้เป็นแนว `บริษัท`, `ห้างหุ้นส่วนจำกัด`, `หจก.`, และ `ร้าน`
- เพิ่มไฮไลท์สีให้ค่า `ภาษี` ในตารางสินค้า

### Next tasks

- ตรวจดูว่ารหัสสินค้าและ barcode ใหม่ถูกใจรูปแบบงานจริงหรือไม่
- ถ้าต้องการ ผมช่วยสุ่มหรือจัดกลุ่ม `category` / `productType` ให้เข้าธุรกิจจริงขึ้นได้อีก

### Decisions

- ใช้ barcode แบบ EAN-13 เพื่อให้ดูเป็นมาตรฐานสากล
- ให้ `ขายอยู่` อิงสีจากสถานะอย่างเดียว ไม่ผูกกับ stock เป็นศูนย์
- ภาษียังแสดงเป็น badge สีเพื่ออ่านง่ายในตาราง

## Session Update 2026-05-12 Shuffled Product Codes

### Current status

- สลับ `รหัสสินค้า` ใหม่ให้ไม่เรียงกับลำดับของสินค้าในตาราง
- คงข้อมูลสินค้าอื่นไว้เหมือนเดิม รวมถึง barcode, tax, status และ supplier

### Next tasks

- ถ้าต้องการความเป็นระบบมากขึ้น ค่อยกำหนดแพตเทิร์น code ใหม่แบบแบ่งกลุ่มสินค้า

### Decisions

- ใช้รหัส 4 หลักเดิม แต่สลับการจับคู่กับสินค้าแต่ละรายการ

## Session Update 2026-05-12 Stock Monitor Sample Groups

### Current status

- ปรับหน้า `Stock Mornitor` ให้สร้างกลุ่มตัวอย่างจากสินค้าในคลังจริง
- มีกลุ่มตัวอย่างตามหมวดหลัก เช่น สินค้าต้องดูทุกวัน, สกินแคร์, น้ำหอม, ช่องปาก, และอุปกรณ์เสริม
- กลุ่มแรกจัดสินค้าที่ควร monitor ก่อนขึ้นมา เช่น stock ต่ำหรือใกล้หมดอายุ

### Next tasks

- ถ้าต้องการ อาจเพิ่มปุ่มสร้าง/ลบกลุ่มในหน้า Stock Monitor ทีหลัง
- อาจเพิ่ม filter ตาม supplier หรือสถานะสินค้าในกลุ่มต่อไป

### Decisions

- ใช้ข้อมูลสินค้าปัจจุบันสร้างกลุ่มตัวอย่างอัตโนมัติแทนการใส่รหัสค้างไว้
- ให้กลุ่มเริ่มต้นสะท้อนงานคลังจริงมากขึ้น ไม่ใช่ sample เดิมจากรอบ prototype

## Session Update 2026-05-12 Stock Monitor Table Layout

### Current status

- เปลี่ยนรายการสินค้าในหน้า `Stock Mornitor` จาก card/list เป็นตารางพร้อมหัวตาราง
- หัวตารางใช้ sticky header เหมือนหน้า Product Database
- พื้นที่ตารางของ Stock Monitor ใช้ความสูงเต็ม panel ที่เหลือ เพื่อให้ความรู้สึกและพื้นที่ใช้งานใกล้กับหน้าฐานข้อมูลสินค้า
- ตารางยังรองรับ horizontal scroll สำหรับคอลัมน์หลายช่อง และยังใช้ปุ่มขยับขึ้น/ลง/ลบสินค้าในกลุ่มได้เหมือนเดิม

### Next tasks

- ทดลองกับกลุ่มที่มีรายการยาวกว่า 8 รายการเพื่อดู sticky header ตอน scroll แนวตั้งจริง
- พิจารณาเพิ่มคอลัมน์สถานะหรือ action ของสินค้าใน Stock Monitor ถ้าต้องใช้ตัดสินใจหน้างาน

### Decisions

- หน้า Stock Monitor จะใช้รูปแบบตารางเป็นหลัก เพื่อให้สแกนข้อมูลคงเหลือ จุดเตือน supplier และวันหมดอายุได้เร็วขึ้น

## Session Update 2026-05-12 Stock Monitor Product Source

### Current status

- ตรวจแล้วว่าข้อมูล SKU ที่หน้า Stock Monitor แสดงใช้ field จากสินค้า source เดียวกับหน้า Product Database
- ย้าย `productItems` state ขึ้นไปไว้ที่ `App` แล้วส่งให้ทั้ง `ProductDatabasePage` และ `StockMonitorPage`
- หน้า Stock Monitor จึงอ่านข้อมูลสินค้า เช่น barcode, ชื่อสินค้า, หมวดหมู่, ประเภทสินค้า, คงเหลือ, จุดเตือน, Supplier และวันหมดอายุ จาก state ชุดเดียวกับหน้า Product Database
- ตรวจ data แล้ว `code` ไม่ซ้ำ, `barcode` ไม่ซ้ำ และ field ที่ Stock Monitor ใช้ครบทุก SKU

### Next tasks

- ถ้าต้องให้การแก้ไขรหัส SKU แล้วกลุ่ม Stock Monitor ตามไปยังรหัสใหม่ ควรวางกติกาว่ารหัส SKU แก้ได้หรือไม่ก่อนต่อ database จริง

### Decisions

- ใช้ product state กลางในระดับ `App` เป็นแหล่งข้อมูลร่วมของหน้า Product Database และ Stock Monitor ระหว่าง prototype session

## Session Update 2026-05-12 Page Routing Fix

### Current status

- แก้ routing mock ใน `App` ไม่ให้เมนูที่ไม่ใช่ Stock Monitor ย้อนกลับไปหน้า Product Database ทั้งหมด
- เพิ่มหน้า `รับสินค้าเข้า` แบบ placeholder เพื่อให้กดเมนูแล้วเข้าหน้าถูกต้อง
- เพิ่ม placeholder กลางสำหรับเมนูที่ยังไม่ได้พัฒนา เช่น เบิกสินค้าออก ประวัติ รายงาน ผู้ใช้งาน และตั้งค่า

### Next tasks

- พัฒนาหน้า `รับสินค้าเข้า` ให้เป็น flow จริงสำหรับยิง barcode, ใส่จำนวนรับเข้า และบันทึกผู้ทำรายการ

### Decisions

- เมนูที่ยังไม่ได้ทำควรแสดง placeholder ของตัวเองก่อน ไม่ควร fallback ไปหน้า Product Database

## Session Update 2026-05-12 Demo Repo Deploy

### Current status

- สร้าง build สำหรับ GitHub Pages ด้วย base path `/new-stock-demo/`
- Push ไฟล์ build ไปที่ repo demo แยก `https://github.com/cithizen0/new-stock-demo.git`
- Commit ใน repo demo: `86dbac6 Deploy stock demo`
- ลิงก์ที่จะใช้หลังเปิด GitHub Pages คือ `https://cithizen0.github.io/new-stock-demo/`
- โปรเจกต์หลัก `E:\new-stock-home` ยังสะอาดและ sync กับ `origin/main` ก่อนเพิ่ม note รอบปิดงาน

### Next tasks

- เปิด GitHub Pages ใน repo `new-stock-demo`: Settings > Pages > Deploy from a branch > `main` > `/root`
- หลัง Pages deploy เสร็จ ให้เปิดลิงก์ demo ตรวจว่า assets โหลดครบและทีมเข้าได้

### Decisions

- ใช้ repo demo แยกแบบ public เพื่อให้พนักงานเปิดดูได้โดยไม่ต้องสมัคร GitHub และไม่ต้องเปิด repo หลัก
## Session Update 2026-05-14 Workspace Move

### Current status

- The active workspace is now `D:\new-stock`.
- Repo-local instructions are saved in `AGENTS.md` and `agent.md` in this repo.
- Versioning and backup notes are now documented here for rollback clarity.

### Next tasks

- Continue all work only in `D:\new-stock`.
- Keep future notes, code changes, and checkpoints in this repo.

### Decisions

- Use `D:\new-stock` as the single source of truth for this project on this machine.
- Keep `PROJECT_NOTES.md` as the shared handoff memory for the repo.

### Checkpoint Note

- Latest checkpoint version name: `Show product tags in database table` (`3c400df`).
- Future checkpoints should always record the version name explicitly in notes and in the handoff reply.

## Session Update 2026-05-15 Tax Filter To Far Right

### Current status

- ย้ายช่อง filter dropdown `ภาษี` ในหน้า `Product Database` ไปอยู่ขวาสุดของแถบ filter แล้ว
- ลำดับ filter ตอนนี้จบที่ `ภาษี` เพื่อให้การจัดวางอ่านง่ายขึ้นเวลาสแกนแถบตัวกรอง

### Next tasks

- ตรวจดูระยะ spacing ของ filter row ทั้งแถบว่ามีช่องว่างพอดีหรือไม่
- ถ้ามีการเพิ่ม filter ใหม่ในอนาคต ให้คงแนวคิดจัดเรียงจากข้อมูลหลักไปหาตัวเลือกเสริม

## Session Update 2026-05-15 Product Code Field Narrowing

### Current status

- ย่อความกว้างช่อง `รหัสสินค้า` ในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` ลงเหลือประมาณครึ่งหนึ่งของพื้นที่เดิม
- จำกัดการเปลี่ยนแปลงเฉพาะ field นี้ ไม่กระทบช่องอื่นในฟอร์ม

### Next tasks

- ตรวจดูว่า field `รหัสสินค้า` ยังอ่านง่ายและพอสำหรับรหัสที่ยาวขึ้นหรือไม่
- ถ้าแคบเกินไป ค่อยขยับให้กว้างขึ้นแบบเฉพาะจุด

## Session Update 2026-05-15 Product Code Field Restore

### Current status

- คืนความกว้างช่อง `รหัสสินค้า` ในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` กลับเป็นค่าเดิมแล้ว
- ลบการกำหนด width เฉพาะ field นี้ออก เพื่อให้ฟอร์มกลับมาใช้ layout เดิมทั้งหมด

### Next tasks

- ตรวจดูใน browser ว่ารหัสสินค้ากลับมาพอดีกับฟอร์มตามที่คุ้นเคยแล้วหรือไม่

## Session Update 2026-05-15 Product Form Grid Five Columns

### Current status

- ปรับกริดของฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` จาก 4 คอลัมน์เป็น 5 คอลัมน์แล้ว
- ฟอร์มจะแบ่งช่องข้อมูลแนวนอนมากขึ้นเพื่อให้แต่ละแถวกระชับขึ้นบนจอใหญ่

### Next tasks

- ตรวจดูว่า 5 คอลัมน์ยังอ่านง่ายและไม่ทำให้ field สำคัญแคบเกินไป
- ถ้าฟอร์มดูแน่นเกินไป ค่อยปรับ field ที่ยาวอย่าง `Supplier` หรือ `แท็ก / คำค้น` แยกต่างหาก

## Session Update 2026-05-15 Product Form Grid Six Columns

### Current status

- ปรับกริดของฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` จาก 5 คอลัมน์เป็น 6 คอลัมน์แล้ว
- ตั้งใจให้ field เรียงแนวนอนมากขึ้นบนจอใหญ่เพื่อให้แถวฟอร์มสั้นลง

### Next tasks

- ตรวจดูว่า 6 คอลัมน์ยังใช้งานสบายและไม่บีบข้อความ label หรือ field จนเกินไป
- ถ้าจำเป็น ค่อยปรับเฉพาะ field ที่ยาวมากให้กินพื้นที่มากขึ้นหรือวางเต็มแถวแทน

## Session Update 2026-05-15 Product Form Split And Table Memo

### Current status

- แยกฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` ออกเป็น component `ProductForm` แยกจากหน้า `ProductDatabasePage`
- ทำ `ProductTable` เป็น `React.memo` และคง callback สำคัญให้เสถียรขึ้น เพื่อไม่ให้ตาราง rerender ทุกครั้งที่พิมพ์ในฟอร์ม

### Next tasks

- ทดสอบพิมพ์ในฟอร์มให้เร็วขึ้นแล้วดูว่าความหน่วงหายไปมากน้อยแค่ไหน
- ถ้ายังหน่วงอยู่ ค่อยไล่ดูงานคำนวณในแต่ละแถวของตารางทีละจุด

## Session Update 2026-05-15 Master Form Split

### Current status

- แยกฟอร์ม `สร้างหมวดหมู่`, `สร้างประเภทสินค้า`, และ `สร้าง Supplier` ออกเป็น component `ProductMasterForm`
- ให้ฟอร์ม master เก็บ state การพิมพ์ไว้ในตัวเอง เพื่อไม่ลากหน้า `ProductDatabasePage` ทั้งก้อน rerender ทุกครั้งที่พิมพ์

### Next tasks

- ทดสอบพิมพ์ในฟอร์ม master ว่าอาการหน่วงลดลงชัดเจนหรือไม่
- ถ้ายังมีจุดหน่วงในหน้าเดียวกัน ค่อยไล่แยกส่วนที่เหลือเป็น component ย่อยเพิ่ม

### Follow-up

- ลดงานที่คำนวณต่อคีย์สโตรกในฟอร์ม master ด้วย `useDeferredValue` และทำ `memo` ให้ component ฟอร์มเพื่อลด rerender รอบข้าง

## Session Update 2026-05-15 Supplier Multi Dropdown

### Current status

- เปลี่ยนช่อง `Supplier` ในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` จาก textarea เป็นชุด dropdown หลายช่อง
- ผู้ใช้เลือก supplier จากรายการที่มีอยู่ และกดเพิ่มช่อง supplier เพิ่มได้ โดยไม่ต้องพิมพ์เอง

### Next tasks

- ตรวจดู UX ของการเพิ่ม/ลบ supplier หลายช่องว่าพอดีกับงานจริงหรือยัง
- ถ้ารู้สึกมีขั้นตอนเกินไป ค่อยพิจารณาปรับเป็นรูปแบบอื่นในอนาคต เช่น chip picker หรือ searchable select

## Session Update 2026-05-15 Product Form Required Fields Adjust

### Current status

- เอา `required` ออกจากช่อง `Barcode` และ `ประเภทสินค้า` ในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า`
- เหตุผลคือมีสินค้าบางตัวที่ไม่มี barcode และบางรายการยังไม่ต้องระบุประเภทสินค้าในขั้นตอนแรก

### Next tasks

- ตรวจดูว่า flow การบันทึกสินค้าที่ยังไม่มี barcode หรือประเภทสินค้าใช้งานได้ตามจริง
- ถ้าต้องการจำกัดเพิ่มในอนาคต ค่อยวาง validation ตามขั้นตอนธุรกิจแทน HTML required เพียว ๆ

## Session Update 2026-05-15 Product Form Placeholder Defaults

### Current status

- ตั้งค่าเริ่มต้นของ `ประเภทสินค้า`, `หมวดหมู่`, `ภาษี`, `วันหมดอายุ`, `สถานะ`, และ `Supplier` ให้เป็น placeholder ตามที่ต้องการ
- ฟอร์มจะเก็บค่า placeholder เป็นค่าว่างจริงตอนบันทึก เพื่อไม่ให้ข้อความแนะนำหลุดเข้า data

### Next tasks

- ตรวจดูหน้าฟอร์มจริงว่าข้อความ placeholder อ่านง่ายและไม่ชนกับ layout
- ถ้าต้องการ อาจวางกติกา validation เพิ่มภายหลังเฉพาะบาง field ที่ควรบังคับจริง

## Session Update 2026-05-15 Product Form Placeholder Defaults Refine

### Current status

- ปรับค่าเริ่มต้นของฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` ให้แสดงข้อความแนะนำตามที่ขอแล้ว
- `ประเภทสินค้า` แสดง `ยังไม่ได้เลือก`
- `หมวดหมู่` แสดง `กรุณาเลือกหมวดหมู่`
- `ภาษี` แสดง `ยังไม่ได้เลือก`
- `วันหมดอายุ` ปล่อยว่างพร้อมคำใบ้ `00-00-00 (วัน-เดือน-คศ.)`
- `สถานะ` แสดง `ยังไม่ได้เลือก`
- `Supplier` แสดง `เลือก Supplier`
- ตอนบันทึก ระบบแปลงค่าข้อความแนะนำกลับเป็นค่าว่างจริง

### Next tasks

- ตรวจดูฟอร์มจริงว่า placeholder ทั้งหมดอ่านง่ายบนจอใช้งานหลัก
- ถ้ามี field ไหนยังทำให้คนสับสน ค่อยปรับคำหรือจัดลำดับในฟอร์มอีกครั้ง

## Session Update 2026-05-15 Required Field Border Highlight

### Current status

- ใช้กรอบสีแดงกับช่องที่บังคับกรอกในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` และฟอร์ม master
- ช่วยให้เห็นได้ชัดว่า field ไหนสำคัญ โดยไม่ต้องอ่านข้อความยาวเพิ่ม

### Next tasks

- ตรวจดูว่าแดงชัดพอแต่ไม่แรงเกินไปบนจอใช้งานจริง
- ถ้าต้องการความชัดเพิ่ม ค่อยพิจารณาใส่เครื่องหมายกำกับ label ในภายหลัง

## Session Update 2026-05-15 Tags Required For Searchability

### Current status

- ตั้งให้ `แท็ก / คำค้น` ในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` เป็นช่องบังคับกรอกแล้ว
- เหตุผลคือมี SKU จำนวนมาก และทีมต้องพึ่ง tag เพื่อค้นหาสินค้าให้เจอได้ง่าย

### Next tasks

- ตรวจดูว่า tag ที่บังคับกรอกช่วยให้ข้อมูลค้นหาง่ายขึ้นจริงไหม
- ถ้าทีมเริ่มมี pattern tag ชัด อาจพิจารณาเสนอค่า tag เริ่มต้นจากหมวดหมู่หรือประเภทสินค้าในอนาคต

## Session Update 2026-05-15 Add Action Field To Product Form

### Current status

- เพิ่มช่อง `Action` เข้าไปในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` แล้ว
- ฟอร์มจะเลือกค่า `stockAction` ได้โดยตรง และบันทึกกลับไปกับสินค้า
- ถ้าสินค้าเดิมไม่มีค่า `stockAction` ระบบจะใช้ค่า action ที่คำนวณได้จากสถานะเดิมมาแสดงในฟอร์มก่อน

### Next tasks

- ตรวจดูว่า label `Action` และรายการตัวเลือกเข้ากับ flow การเพิ่มสินค้าใหม่หรือไม่
- ถ้าภายหลังเริ่มชัดว่า action ต้องมีค่าเริ่มต้นตาม status อะไรบ้าง ค่อยเติม logic auto-default เพิ่มภายหลัง

## Session Update 2026-05-15 Product Form Order Matched To Table

### Current status

- จัดลำดับช่องกรอกในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` ให้เดินตามลำดับคอลัมน์ในตารางสินค้าแล้ว
- ลำดับหลักตอนนี้เรียงใกล้กับตารางมากขึ้น: `รหัส`, `Barcode`, `ชื่อ`, `แท็ก`, `คงเหลือ`, `หมวดหมู่`, `ประเภทสินค้า`, `จุดเตือน`, `Supplier`, `ต้นทุน`, `ภาษี`, `ราคาขาย`, `วันหมดอายุ`, `ตำแหน่งจัดเก็บ`, `สถานะ`, `Action`

### Next tasks

- ตรวจดูว่า layout 6 คอลัมน์ยังอ่านสบายกับลำดับใหม่หรือไม่
- ถ้าช่องใดรู้สึกควรสลับย่อยอีก ค่อยเก็บละเอียดภายหลัง

## Session Update 2026-05-15 Restore Unit Field

### Current status

- ใส่ช่อง `หน่วยนับ` กลับเข้าไปในฟอร์ม `เพิ่มสินค้า` / `แก้ไขสินค้า` แล้ว
- วางไว้ใกล้กับ `คงเหลือ` เพื่อให้โครงข้อมูลด้าน quantity อ่านต่อกันง่าย

### Next tasks

- ตรวจดูว่าลำดับฟอร์มยังไม่แน่นเกินไปหลังใส่ `หน่วยนับ` กลับ
- ถ้ายังรู้สึกแน่น ค่อยสลับตำแหน่ง field บางตัวเฉพาะจุดภายหลัง

## Session Update 2026-05-20 Split Product Store Layer

### Current status

- �¡��鹢������Թ����͡�ҡ˹�� `Product Database` ����
- ���� `src/data/productStore.js` �繪�鹡�ҧ����Ѻ state / read-write �ͧ�Թ���
- `src/main.jsx` ���¡ store ��鹹�������觵�����˹����ҹ᷹��ä�� `productItems` �ç�
- ˹�� `Product Database` �ѧ��˹�ҷ���� UI/filters/forms ���� ������Ѻ�Դ�ͺ����ͧ�����¹��������ѡ�ͧ����
- `npm run build` ��ҹ����

### Next tasks

- ����� ����˹�� `Stock Receive` ��� `Stock Issue` ����¡Ѻ��鹢��������ǡѹ
- �Ԩ�ó��¡ master data / product repository �͡�����੾������ ��ҵ�ͧ�������������Ͱҹ�����Ũ�ԧ���¢��
- �͹�����Ź�觾� ��������¹ store ��鹹������¡Ѻ backend ���� database ��ԧ

### Decisions

- �ѧ���� database ��ԧ�͹���
- �� product store layer ���оҹ�����ҧ UI �Ѻ data model ��͹

## Session Update 2026-05-20 Stock Monitor Notes Drawer

### Current status

- Added a separate `src/data/skuNotes.js` store for operational notes.
- Added a note button and badge to each SKU row in Stock Monitor.
- Added a responsive right-side note drawer with add-note and history views.
- `npm run build` passes.

### Next tasks

- Add filters for active vs resolved note history if needed.
- Move `sku_notes` into a real backend table when the database layer is ready.

### Decisions

- Keep note data separate from product master data.
- Keep the main table clean and put note management in the drawer.

### Change log

- 2026-05-20: Added SKU notes drawer and history flow to Stock Monitor.

## Session Update 2026-05-20 Stock Monitor Column Preferences

### Current status

- Added per-user Stock Monitor column preferences stored in `localStorage`.
- Added a column settings button and checkbox panel in the Stock Monitor header.
- Kept core columns fixed and let users toggle the optional columns.
- Login now captures a username so preferences can be separated by user key.
- `npm run build` passes.

### Next tasks

- Add a small "reset to default" or "show only essentials" shortcut if the team wants faster setup.
- Move the preference storage to backend/user profile storage when real users are available.

### Decisions

- Keep code, product name, and stock visible at all times for usability.
- Store the preference locally for now instead of waiting for a database.

### Change log

- 2026-05-20: Added Stock Monitor column preference controls and per-user persistence.

### Follow-up 2026-05-20

- Moved the `ลำดับ` column into the optional column set so users can toggle it on or off.

## Session Update 2026-05-20 Commit And Backup

### Current status

- Created checkpoint commit `399e470` for stock monitor notes and column preferences.
- Created version backup at `version-backups/v2026-05-20-stock-monitor-notes-columns_399e470/snapshot.zip`.

### Change log

- 2026-05-20: Saved the stock monitor notes and column preference checkpoint.

## Session Update 2026-05-22 Stock Monitor Column Alignment Fix

### Current status

- Fixed the Stock Monitor table so the selected optional columns render in the same order in both the header and the body.
- Kept the `ลำดับ` column as a separate optional first column, but excluded it from the repeated optional-column map to avoid duplicated or misaligned headers.
- `npm run build` passes after the change.

### Next tasks

- Open Stock Monitor in the browser and verify the column chooser visually with a few different combinations.
- If needed, continue tightening the table spacing for narrow screens after the alignment is confirmed.

### Decisions

- Use one shared filtered optional-column list for the table header, body, and width calculation.
- Keep the column chooser behavior unchanged apart from fixing the rendering order mismatch.

### Change log

- 2026-05-22: Fixed Stock Monitor header/body column alignment when toggling optional columns.
## Session Update 2026-05-22 Supplier Popover Checkpoint

### Current status

- Refined the Supplier column display in Product Database to show `1-3` suppliers inline, and `4+` suppliers as `2` names plus a clickable `+N` badge.
- Changed the Supplier popover to show full supplier names without truncating them with `...`.
- `npm run build` passes after the change.

### Next tasks

- Verify the Supplier popover in the browser on a few long-name SKUs.
- If needed, tighten the popover width or positioning for very narrow table layouts.

### Decisions

- Keep the table column width unchanged and surface overflow through the `+N` badge plus popover.
- Show full supplier names in the popover instead of truncating them.

### Change log

- 2026-05-22: Added Supplier popover behavior and full-name display for hidden suppliers.

### Checkpoint Note

- Latest checkpoint commit: `14f8f0b`.
## Session Update 2026-05-22 Supplier Two-Line Layout

### Current status

- Adjusted the Supplier cell in Product Database so the visible area stays within two lines.
- Updated the `+N` behavior so it appears when supplier data exceeds the visible two-line space.
- `npm run build` passes after the change.

### Next tasks

- Verify a few SKUs with long supplier names in the browser to confirm the two-line layout reads clearly.
- If needed, refine the placement of the `+N` badge for edge cases with very dense supplier text.

### Decisions

- Keep the Supplier column width unchanged and control overflow through a two-line visible area plus `+N`.
- Keep the hidden supplier popover flow instead of widening the table column.

### Change log

- 2026-05-22: Limited Supplier cell display to two lines and updated the hidden-supplier trigger behavior.
## Session Update 2026-05-22 Barcode Safety Guard

### Current status

- Added a safety fallback in Stock Monitor so product lookup does not crash when a SKU has no barcode value.
- The lookup still supports `code` first and only checks `barcode` when a value exists.
- `npm run build` passes after the change.

### Decisions

- Keep the fix scoped to the risky lookup path instead of changing broader barcode behavior.

### Change log

- 2026-05-22: Guarded Stock Monitor barcode lookup against empty or missing barcode values.
## Session Update 2026-05-22 Stock Monitor Group Model Prep

Current status:
- Refactored Stock Monitor group state so the data model is ready for future per-user persistence.
- Default monitor groups and custom user-created groups are now handled as separate concepts and merged for display.

Decisions made:
- Group records now use a consistent shape: `id`, `name`, `description`, `productCodes`, `source`, and optional `createdAt`.
- Default groups remain identified by stable ids and are generated from shared definitions.
- Custom groups are created with `source: "custom"` and timestamp metadata.
- Group updates continue to use `id` as the only reference key.
- Product ordering edits for default groups are stored as overrides instead of mixing default and custom records together.

Change log:
- Added centralized helper logic in `src/pages/StockMonitorPage.jsx` for creating, merging, validating, and updating monitor groups.
- Split group state into default groups, default overrides, and custom groups before merging into the rendered list.
- Added render guards so the page stays stable if the selected group is temporarily missing.

Next tasks:
- Persist custom groups and default group overrides by `userKey` when ready.
- Decide whether default groups should remain editable long-term or become locked templates.
- Tuned the Stock Monitor group sidebar width to 200px after the group model refactor so the left panel stays compact without changing mobile stacking.

## Session Update 2026-05-22 Supplier Display Unification

Current status:
- Unified supplier rendering across Product Database and Stock Monitor through a shared `SupplierCell` component.
- Both pages now use the same visible-supplier, `+N`, and popover pattern.

Decisions made:
- The shared supplier pattern now lives in `src/components/SupplierCell.jsx`.
- Supplier rows still use the same 2-line visible limit and the same hidden-supplier popover standard.
- Stock Monitor now feeds supplier rendering through the same component instead of a text-only cell.

Change log:
- Added a reusable supplier display component and wired it into `ProductTable.jsx` and `StockMonitorPage.jsx`.
- Kept the existing supplier CSS pattern so the shared component matches the current Product Database presentation.

Next tasks:
- If needed, apply the same shared component pattern to other repeated cell visuals such as status or action badges.

## Session Update 2026-05-22 Collapsible Monitor Note Drawer

Current status:
- The Stock Monitor note drawer now collapses into a narrow rail when not open.
- Clicking a note button in the table expands the drawer and shows the selected SKU's note form and history.

Decisions made:
- The drawer keeps the selected SKU when collapsed so users can reopen the same note context quickly.
- Closing the drawer now only collapses it instead of clearing the selected SKU.

Change log:
- Added open/collapsed drawer states and a compact rail UI in `StockMonitorPage.jsx`.
- Added supporting drawer styles in `src/styles.css` for the collapsed rail and open panel.

Next tasks:
- If needed, add a small unread/count badge to the collapsed rail so users can see note activity at a glance.

## Session Update 2026-05-22 Hard Hide Monitor Note Drawer

Current status:
- The Stock Monitor note drawer is now fully hidden when closed.
- It only appears after the user clicks a note button in the table.

Decisions made:
- Closing the drawer no longer leaves a collapsed rail in the layout.
- The selected SKU is still preserved so the same note context can reopen later.

Change log:
- Removed the collapsed rail behavior from `StockMonitorPage.jsx`.
- Simplified `monitor-note-drawer` styling to support only the open state.

Next tasks:
- None for this drawer unless you want a separate always-visible shortcut later.
## Session Update 2026-05-24 Stock Monitor Header Sort

Current status:
- เปลี่ยนหน้า Stock Monitor ให้ใช้ sort แบบหัวตารางแทนปุ่ม `จัดเรียงสินค้า` เดิมแล้ว
- default order ของทุกกลุ่มเริ่มจาก `รหัส` แบบ ascending
- การ sort ที่หัวตารางเป็นแค่ temporary view state ส่วนลำดับสุดท้ายของกลุ่มยังคงอยู่ใน `productCodes`
- การย้ายด้วยปุ่มลูกศรในแถวจะเป็นการ commit ลำดับจริงของกลุ่ม และจะล้าง sort ชั่วคราวของกลุ่มนั้น
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- หน้า Product Database ไม่แตะต้องตามที่คุยกัน
- ให้ Stock Monitor เก็บลำดับ SKU จริงแยกจาก sort state เพื่อรองรับ workflow ที่ user sort ก่อนแล้วค่อย reorder เอง
- ให้คอลัมน์ `หมายเหตุ` เป็นคอลัมน์ปกติ ไม่เปิดให้ sort

Change log:
- เอาปุ่ม `จัดเรียงสินค้า` ออกจาก Stock Monitor
- เพิ่มหัวตารางแบบคลิกเพื่อ sort ใน Stock Monitor
- เปลี่ยน default order ของกลุ่มเริ่มต้นให้เรียงตาม `รหัส` ก่อน
- ปรับการ reorder ของแถวให้ใช้ลำดับที่แสดงอยู่แล้ว commit กลับไปเป็นลำดับจริงของกลุ่ม
- ตรวจ UI จริงผ่าน browser automation แล้วว่า header sort ใช้งานได้และ reorder ยังทำงานต่อได้

Next tasks:
- ถ้าต้องการ UX เพิ่ม อาจเติมตัวบอกว่า group ไหนกำลังถูก sort ชั่วคราวอยู่
- พิจารณาว่าจะให้คอลัมน์ไหน sortable เพิ่ม/ลดจากชุดปัจจุบัน
## Session Update 2026-05-24 Stock Monitor Draft Reorder Save Button

Current status:
- เปลี่ยน Stock Monitor ให้ปุ่ม `ขยับขึ้น` / `ขยับลง` ปรับเฉพาะลำดับชั่วคราวของกลุ่มก่อน ไม่ commit ทันที
- เพิ่มปุ่ม `บันทึกลำดับ` แยกต่างหากเพื่อ commit ลำดับ SKU จริงกลับไปที่กลุ่ม
- sort ด้วยหัวตารางยังคงเป็น temporary view state เหมือนเดิม
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ reorder ของสินค้าในกลุ่มเป็น draft-first workflow
- ให้การบันทึกเกิดจากปุ่ม `บันทึกลำดับ` เท่านั้น
- ให้การเพิ่ม/ลบสินค้าอัปเดต draft และ save order ตามเดิมเพื่อไม่ให้ลำดับเพี้ยน

Change log:
- เพิ่ม state เก็บ draft order แยกจาก saved `productCodes`
- เปลี่ยนปุ่ม `ขยับขึ้น` / `ขยับลง` ให้แก้ draft อย่างเดียว
- เพิ่มปุ่ม `บันทึกลำดับ` ในหัวหน้า Stock Monitor
- ปรับ add/remove ในกลุ่มให้ยึด draft order ปัจจุบัน

Next tasks:
- ถ้าต้องการ UX เพิ่ม อาจแสดง badge ว่ากลุ่มไหนมีการแก้ไขค้างอยู่ก่อนบันทึก
- พิจารณาจะให้ปุ่มบันทึกลำดับอยู่ตำแหน่งไหนเหมาะที่สุดบนจอเล็ก
## Session Update 2026-05-24 Stock Monitor Save Button Alignment

Current status:
- ย้ายปุ่ม `บันทึกลำดับ` ไปไว้ในแถวเดียวกับปุ่ม `+ เพิ่ม` ในส่วนเพิ่มสินค้าด้วยรหัส / barcode แล้ว
- ปุ่มยังทำงานเหมือนเดิมคือใช้บันทึกลำดับ draft ของกลุ่มเมื่อผู้ใช้กด
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ปุ่มบันทึกอยู่ชิดกับ action ที่เกี่ยวกับการแก้ไขกลุ่ม เพื่อมองเห็นง่ายและกดสะดวก
- คงสถานะ disabled ของปุ่มไว้จนกว่าจะมี draft order ที่ต่างจากลำดับที่เซฟแล้ว

Change log:
- ย้ายปุ่ม `บันทึกลำดับ` จากแถบด้านบนลงมาอยู่ด้านขวาของปุ่ม `+ เพิ่ม`
- เพิ่ม style เฉพาะให้ปุ่มบันทึกลำดับไม่ยืดเต็มบรรทัด

Next tasks:
- ถ้าต้องการ อาจปรับ spacing บนจอแคบให้ปุ่มสองตัวไม่แน่นเกินไป
- พิจารณาว่าจะใส่ข้อความเตือนเมื่อมี draft ค้างบันทึกหรือไม่
## Session Update 2026-05-24 Stock Monitor Save Confirm

Current status:
- ปุ่ม `บันทึกลำดับ` ใน Stock Monitor มี confirm ก่อน commit ลำดับจริงแล้ว
- ข้อความ confirm ระบุชื่อกลุ่มที่กำลังจะบันทึก
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- เพิ่ม confirm เฉพาะจุดที่ commit ลำดับจริง เพื่อกันกดผิดโดยไม่ตั้งใจ
- ใช้ชื่อกลุ่มในข้อความยืนยันเพื่อให้ผู้ใช้รู้ชัดว่ากำลังบันทึกอะไร

Change log:
- ใส่ `window.confirm()` ก่อนบันทึกลำดับใน Stock Monitor

Next tasks:
- ถ้าต้องการ อาจทำ confirm ให้ข้อความละเอียดขึ้น เช่น บอกว่ามีการแก้ลำดับค้างอยู่กี่รายการ
## Session Update 2026-05-24 Stock Monitor Column Width Trim

Current status:
- ย่อความกว้างคอลัมน์ `รหัส / Barcode` และ `จัดเก็บ` ใน Stock Monitor ลงอีกนิดแล้ว
- ปรับทั้งค่าหน้า JSX และ width ใน CSS ให้ตรงกัน
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ปรับเฉพาะ Stock Monitor ไม่แตะหน้า Product Database
- ลดความกว้างเฉพาะคอลัมน์ที่ขอ เพื่อให้ตารางแน่นน้อยลงแต่ยังอ่านได้

Change log:
- ลดความกว้างคอลัมน์ `รหัส / Barcode` ใน Stock Monitor จาก 140px เหลือ 128px
- ลดความกว้างคอลัมน์ `จัดเก็บ` ใน Stock Monitor จาก 104px เหลือ 92px
- ปรับ `monitorTableMinWidth` และ style selector ที่เกี่ยวข้องให้สอดคล้องกัน

Next tasks:
- ถ้าต้องการ อาจลดช่อง `หมายเหตุ` หรือ `Action` ต่อได้อีกเล็กน้อย
- ถ้าดูบนจอเล็กแล้วแน่นไป ค่อยเก็บรายละเอียด responsive เพิ่ม
## Session Update 2026-05-24 Stock Monitor Column Width Further Trim

Current status:
- ลดคอลัมน์ `รหัส / Barcode`, `หมดอายุ`, และ `จัดเก็บ` ใน Stock Monitor ลงอีกนิดแล้ว
- วัด DOM จริงแล้ว width ตอนนี้เป็น `120 / 104 / 84`
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ลดเฉพาะคอลัมน์ใน Stock Monitor ตามที่ขอ ไม่แตะหน้า Product Database
- ใช้ค่าที่สั้นลงพอให้เห็นผลชัดขึ้นบนหน้าจอ

Change log:
- ปรับ `รหัส / Barcode` จาก 128px -> 120px
- ปรับ `หมดอายุ` จาก 112px -> 104px
- ปรับ `จัดเก็บ` จาก 92px -> 84px
- อัปเดต `monitorTableMinWidth` และ CSS selector ที่เกี่ยวข้อง

Next tasks:
- ถ้าต้องการให้ตารางกระชับขึ้นอีก อาจลด `Supplier` หรือ `Action` ต่อได้
- ถ้าดูในจอเล็กแล้วเริ่มแน่นเกินไป ค่อยชั่งว่าจะปรับ responsive rule เพิ่มหรือไม่
## Session Update 2026-05-24 Monitor Note Drawer History First

Current status:
- ย้าย `รายการที่เคยบันทึก` ขึ้นไว้ด้านบนของ note drawer แล้ว
- ซ่อนฟอร์มกรอกหมายเหตุไว้เป็นค่าเริ่มต้น
- เพิ่มปุ่ม `เพิ่มบันทึก` ไว้ข้างชื่อ SKU เพื่อเปิด/ปิดฟอร์มได้
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ประวัติขึ้นก่อนเพื่ออ่านย้อนหลังได้เร็ว
- ให้ฟอร์มเพิ่มหมายเหตุซ่อนอยู่เพื่อลดความสูงของ drawer
- ให้ปุ่มเพิ่มบันทึกอยู่ใกล้ชื่อ SKU เพื่อเข้าถึงง่าย

Change log:
- เพิ่ม state สำหรับเปิด/ปิดฟอร์มบันทึกหมายเหตุ
- ย้าย section ประวัติขึ้นก่อนฟอร์ม
- วางปุ่ม `เพิ่มบันทึก` ในแถวชื่อ SKU
- ปรับ note drawer เป็น layout แนวตั้งและเพิ่ม style สำหรับปุ่มใหม่

Next tasks:
- ถ้าต้องการ อาจเพิ่มปุ่ม `ซ่อนฟอร์ม` หรือ keep-open behavior ให้ชัดกว่านี้
- พิจารณาเพิ่ม animation เบา ๆ ตอนฟอร์มแสดง/ซ่อนถ้าดูสมควร
## Session Update 2026-05-24 Monitor Note Add Button Compact

Current status:
- ย่อปุ่ม `เพิ่มบันทึก` ใน note drawer ให้เป็นปุ่มไอคอน `+` ขนาดเล็กแล้ว
- ลดขนาดตัวอักษรชื่อ SKU ในหัว note drawer ลงเล็กน้อย
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ปุ่มเพิ่มบันทึกเป็นปุ่มจิ๋วเพื่อไม่แย่งความสนใจจากชื่อ SKU และประวัติ
- ลดขนาดชื่อ SKU เล็กน้อยให้หัว drawer ดูโปร่งขึ้น

Change log:
- เปลี่ยนปุ่ม `เพิ่มบันทึก` ให้เหลือเป็นไอคอน `+` อย่างเดียว
- ปรับ `aria-label` และ `title` ให้ปุ่มยังอ่านได้สำหรับ accessibility
- ลด font size ของชื่อ SKU ใน note drawer

Next tasks:
- ถ้าต้องการ อาจลดระยะห่างระหว่างชื่อ SKU กับปุ่มอีกนิด
- ถ้าดูบนจอเล็กแล้วยังแน่น ค่อยปรับ spacing ของ note drawer เพิ่ม
## Session Update 2026-05-24 Monitor Note Drawer Compact Header

Current status:
- เอาหัวข้อ `ประวัติ` ออกแล้วจาก note drawer
- ย้ายปุ่ม `+` ไปชิดขวาและขยายให้ใหญ่ขึ้นเล็กน้อย
- เปลี่ยนปุ่ม `+` เป็นสีเขียวตามที่ขอ
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้หัวเรื่อง `รายการที่เคยบันทึก` อย่างเดียวเพื่อให้ UI สั้นและอ่านง่าย
- ให้ปุ่มเพิ่มบันทึกเป็นสีเขียวเพื่อเน้น action หลักของ drawer

Change log:
- ลบ eyebrow `ประวัติ` ออกจาก history header
- ปรับ note add button ให้กว้าง 30px, เป็นสีเขียว และจัดชิดขวา
- เพิ่ม hover state สำหรับปุ่มเพิ่มบันทึก

Next tasks:
- ถ้าต้องการ อาจลด gap ระหว่างชื่อ SKU กับปุ่มเพิ่มบันทึกอีกนิด
- ถ้าดูบนจอเล็กแล้วแน่น ค่อยปรับ responsive spacing เพิ่ม
## Session Update 2026-05-24 Monitor Note Drawer Top Form

Current status:
- ปุ่ม `+` ใน note drawer ชิดขวาแล้วและยังเป็นปุ่มเขียว
- ฟอร์ม `เพิ่มบันทึก` ถูกย้ายขึ้นไปไว้ด้านบนของรายการประวัติเมื่อกดเปิด
- เพิ่มปุ่ม `ยกเลิก` ในฟอร์มบันทึกหมายเหตุ
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ฟอร์มเพิ่มบันทึกขึ้นบนเพื่อไม่ให้รายการประวัติถูกดันลงไปล่างเกินจำเป็น
- ให้ปุ่มเพิ่มบันทึกอยู่ชิดขวาที่แถวชื่อ SKU เพื่อกดได้เร็ว
- ใส่ปุ่มยกเลิกเพื่อปิดฟอร์มโดยไม่ต้องกดปุ่ม `+` ซ้ำ

Change log:
- ดันปุ่ม `+` ให้ยึดขอบขวาของแถวชื่อ SKU
- เพิ่มกล่องฟอร์มบันทึกด้านบนของ history เมื่อเปิดใช้งาน
- เพิ่มปุ่ม `ยกเลิก` ในฟอร์มบันทึก
- ปรับ style ของ note drawer และ form container ให้เข้ากับ layout ใหม่

Next tasks:
- ถ้าต้องการ อาจเพิ่ม transition เบา ๆ ตอนฟอร์มโผล่/ซ่อน
- ถ้าดูบนจอเล็กแล้วแน่นเกินไป ค่อยปรับ spacing ของหัว note drawer เพิ่ม
## Session Update 2026-05-24 Monitor Note Form Buttons Inline

Current status:
- ย้ายปุ่ม `ยกเลิก` มาอยู่ข้างปุ่ม `บันทึกหมายเหตุ` ในแถวเดียวกันแล้ว
- ฟอร์มเพิ่มบันทึกยังโผล่เป็นกล่องด้านบนของประวัติเมื่อเปิดใช้งาน
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ปุ่มยกเลิกอยู่ในแถว action เดียวกับปุ่มบันทึก เพื่อใช้พื้นที่แนวนอนให้คุ้มขึ้น
- ให้ปุ่มบันทึกเป็นปุ่มหลักและยกเลิกเป็นปุ่มรอง

Change log:
- เพิ่ม `note-form-actions` สำหรับจัดปุ่มในแนวนอน
- ย้ายปุ่ม `ยกเลิก` ออกจากหัวฟอร์มมาอยู่ข้างปุ่มบันทึกด้านล่าง
- ปรับ style ให้ปุ่มในแถวเดียวกันมีสัดส่วนชัดเจน

Next tasks:
- ถ้าต้องการ อาจปรับให้ปุ่มยกเลิกเล็กกว่าปุ่มบันทึกอีกนิดเพื่อเน้น action หลัก
- ถ้าดูบนจอเล็กแล้วแน่น ค่อยซ้อนปุ่มเป็น column เฉพาะ mobile
## Session Update 2026-05-24 Monitor Note Drawer Vertical Gap Fix

Current status:
- ล้าง margin เริ่มต้นของ paragraph ในหัว note drawer แล้ว
- เป้าหมายคือเอาช่องว่างที่เห็นใต้ชื่อ SKU และเหนือประวัติออกให้ลดลงจริง
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้การ reset margin ของ paragraph ในหัว drawer แทนการเปลี่ยนโครงสร้าง layout ใหญ่ ๆ
- คงปุ่ม `+` และฟอร์มด้านบนของประวัติไว้ตาม flow เดิม

Change log:
- เพิ่ม `margin-top: 0` และ `margin-bottom: 0` ให้ paragraph ในหัว note drawer
- แก้ปัญหาช่องว่างจาก default browser margin ที่ดันประวัติลงไป

Next tasks:
- ถ้าช่องว่างยังดูเยอะบนจอจริง ค่อยลด `gap` ระหว่างหัว drawer กับ section ถัดไปอีกนิด
## Session Update 2026-05-24 Monitor Note Drawer Gap Tighten

Current status:
- ลดช่องว่างแนวตั้งของ note drawer ลงอีก
- เอา `flex: 1` ออกจาก `note-history` เพื่อไม่ให้ประวัติถูกดันลงไปด้านล่าง
- ลด `gap` หลักของ note drawer ลงแล้ว
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ประวัติอยู่ชิดหัว drawer มากขึ้นเมื่อฟอร์มไม่ได้เปิด
- ให้ note history ไม่ยืดกินพื้นที่ว่างที่ไม่จำเป็น

Change log:
- ปรับ `monitor-note-drawer` gap จาก 14px เป็น 10px
- เปลี่ยน `note-history` จาก flex growth เป็น content-sized section

Next tasks:
- ถ้าภาพรวมยังห่างอยู่บนจอจริง ค่อยลด padding บน/ล่างของ drawer อีกนิด
## Session Update 2026-05-24 Monitor Note Drawer Tighten More

Current status:
- ลด padding และ gap ของ note drawer ลงอีกระดับแล้ว
- note drawer ตอนนี้ใช้ padding 10px และ gap 6px
- ลด gap ของหัว, ฟอร์ม, และ history ให้กระชับขึ้น
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ลด spacing แบบรวมทั้ง drawer แทนการแก้ทีละจุดเล็ก ๆ เพื่อให้ผลเห็นชัดกว่าเดิม
- คงลำดับฟอร์มและประวัติเดิมไว้ แต่ทำให้ทุกส่วนชิดกันมากขึ้น

Change log:
- เปลี่ยน `monitor-note-drawer` gap จาก 10px -> 6px
- เปลี่ยน `monitor-note-drawer` padding จาก 14px -> 10px
- ลด gap ในหัว drawer, note form, และ note history

Next tasks:
- ถ้าดูบนจอจริงแล้วยังห่างอยู่ อาจต้องลดขนาดฟอนต์หัวหรือย่อส่วน header อีกขั้น
## Session Update 2026-05-24 Monitor Note Drawer Edge Tighten

Current status:
- ดัน layout ของ note drawer ให้ชิดขึ้นอีกระดับแล้ว
- เอา gap หลักของ drawer ออก และย้ายพื้นที่หายใจไปไว้ใน padding ราย section
- note drawer ตอนนี้ใช้ padding 0 ที่ตัว container และให้หัว/form/history คุม spacing เอง
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ส่วนหัว ประวัติ และฟอร์มจัด spacing กันเองเพื่อไม่ให้มี gap แฝงจาก container
- รักษากรอบและความอ่านง่ายไว้ แต่ลดพื้นที่ว่างระหว่าง block ให้ชิดที่สุด

Change log:
- ปรับ `monitor-note-drawer` เป็น `gap: 0` และ `padding: 0`
- เพิ่ม padding เฉพาะหัว drawer และ history section แทน
- ทำให้ form เปิดมี margin ซ้ายขวาเท่ากับ history section

Next tasks:
- ถ้ายังมีช่องว่างที่มองเห็นอยู่ อาจต้องลด padding ในหัว drawer และ history อีกนิดตามภาพจริง
## Session Update 2026-05-24 Monitor Note Remove Cancel Button

Current status:
- เอาปุ่ม `ยกเลิก` ออกจากกล่องเพิ่มบันทึกแล้ว
- ฟอร์ม note ตอนนี้เหลือ action หลักแค่ `บันทึกหมายเหตุ`
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้การปิดฟอร์มใช้ปุ่ม `+` ด้านบนหรือปุ่มปิด drawer แทน ไม่ต้องมีปุ่มยกเลิกซ้ำในฟอร์ม
- ลดความรกของแถบ action ในกล่องเพิ่มบันทึก

Change log:
- ลบปุ่ม `ยกเลิก` ออกจาก note form ทั้งในหัวฟอร์มและแถวปุ่มล่าง
- ลบ style ที่เกี่ยวกับ `note-cancel-button`
- คงปุ่ม `บันทึกหมายเหตุ` เป็น action เดียวในฟอร์ม

Next tasks:
- ถ้าต้องการ อาจปรับปุ่ม `บันทึกหมายเหตุ` ให้กว้างเต็มแถวต่อได้อีกนิด
## Session Update 2026-05-24 Monitor Note Performer Dropdown

Current status:
- ช่องบันทึกหมายเหตุใน Stock Monitor เปลี่ยน `ผู้บันทึก` เป็น `ผู้ปฏิบัติ` แล้ว
- `ผู้ปฏิบัติ` ใช้ dropdown รายชื่อ และตั้งค่า default เป็น user ที่ login อยู่
- ระบบเก็บ `ผู้บันทึก` จาก user login อัตโนมัติและไม่แสดงในฟอร์ม
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- แยกบทบาท `ผู้ปฏิบัติ` ออกจาก `ผู้บันทึก` เพื่อรองรับกรณีหัวหน้าเป็นคนกรอก แต่ลูกน้องเป็นคนลงมือทำจริง
- ใช้ dropdown ในฟอร์มเพื่อเตรียมต่อกับระบบ user จริงในอนาคต
- เก็บ `createdBy` ไว้ในข้อมูลหมายเหตุ แต่ไม่แสดงใน UI

Change log:
- เพิ่ม field `performedBy` ใน note data
- เปลี่ยน input ผู้บันทึกเป็น select ผู้ปฏิบัติ
- ส่ง `createdBy` จาก user ที่ login อยู่ตอนบันทึกหมายเหตุ
- แสดงผู้ปฏิบัติใน history card แทนผู้บันทึก

Next tasks:
- ต่อระบบ user/role จริง เพื่อให้ dropdown ผู้ปฏิบัติดึงรายชื่อจากฐานข้อมูล
- ถ้าระบบ login พร้อม ค่อยผูกชื่อแสดงผลกับ display name ของผู้ใช้จริง
Checkpoint:
- Version: v2026-05-24-monitor-note-performer-dropdown_dd38c24
- Commit: dd38c24 (Add monitor note performer dropdown)
- Backup: version-backups/v2026-05-24-monitor-note-performer-dropdown_dd38c24/snapshot.zip
## Session Update 2026-05-24 Monitor Note Badge Red Emphasis

Current status:
- คอลัมน์ `หมายเหตุ` ใน Stock Monitor ทำให้ SKU ที่มีหมายเหตุเด่นขึ้นเป็นโทนแดงแล้ว
- ปุ่มหมายเหตุที่มีรายการใช้สีพื้น/ขอบ/ข้อความแบบ red accent ชัดขึ้น
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้สีแดงเฉพาะ badge ที่มีหมายเหตุ เพื่อแยกจากสถานะอื่นและให้สแกนตาได้เร็ว
- คง badge ปกติไว้เป็นโทนกลาง เพื่อให้ SKU ที่ไม่มีหมายเหตุไม่เด่นเกินความจำเป็น

Change log:
- ปรับ `.note-badge-active` ให้เป็น gradient โทนแดง
- ปรับ border และ shadow ของ note badge ที่ active ให้ชัดขึ้น
- ปรับ highlight ของแถวที่ถูกเลือกให้เข้ากับโทนแดงของหมายเหตุ

Next tasks:
- ถ้าต้องการ อาจเพิ่มตัวเลข badge แบบสีแดงเข้มขึ้นอีกในกรณีที่มีหลายหมายเหตุ
- ถ้าต้องการให้สแกนตาง่ายขึ้นกว่าเดิม อาจเปลี่ยน icon หรือเพิ่ม dot indicator
## Session Update 2026-05-24 Monitor Manage Column Note Button Removed

Current status:
- เอาปุ่ม `หมายเหตุ` ออกจากคอลัมน์ `จัดการ` ใน Stock Monitor แล้ว
- คอลัมน์ `หมายเหตุ` เป็นจุดหลักสำหรับเปิดดู/เพิ่มหมายเหตุของ SKU แทน
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ไม่ให้มีจุดเรียกหมายเหตุซ้ำสองตำแหน่งในแถวเดียวกัน
- ให้คอลัมน์ `จัดการ` เหลือเฉพาะ action ที่เกี่ยวกับลำดับและลบออกจากกลุ่ม

Change log:
- ลบปุ่มหมายเหตุออกจากแถวในคอลัมน์ `จัดการ`
- คงปุ่มหมายเหตุในคอลัมน์ `หมายเหตุ` ไว้เป็นจุดเข้าหลัก

Next tasks:
- ถ้าต้องการอาจย่อความกว้างคอลัมน์ `จัดการ` ลงอีกนิดหลังตัดปุ่มออก
## Session Update 2026-05-24 Monitor Note Badge Active Only

Current status:
- คอลัมน์ `หมายเหตุ` ใน Stock Monitor แสดงโทนแดงเฉพาะ SKU ที่ยังมีหมายเหตุ active อยู่
- ถ้าหมายเหตุถูกปิดหมดแล้ว badge จะกลับเป็นโทนปกติ
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้ `active` เป็นตัวตัดสินการไฮไลท์ แทน `total` เพื่อไม่ให้รายการที่ปิดหมดแล้วยังดูเหมือนค้างสถานะ
- คงจำนวนหมายเหตุที่แสดงบน badge ไว้เหมือนเดิม เพื่อบอกว่ายังมีประวัติอยู่

Change log:
- เปลี่ยนเงื่อนไข `note-badge-active` จาก `noteCounts.total > 0` เป็น `noteCounts.active > 0`

Next tasks:
- ถ้าต้องการ อาจแยกสี badge เพิ่มอีกแบบสำหรับ `มีประวัติแต่ปิดหมดแล้ว`
## Session Update 2026-05-24 Stock Monitor Auto Groups 3

Current status:
- Stock Monitor เปลี่ยน default groups เป็น 3 กลุ่มอัตโนมัติแล้ว: `ต่ำกว่าจุดเตือน`, `เตือนใกล้หมดอายุ`, `หมดอายุแล้ว`
- กลุ่มอัตโนมัติเป็น read-only และไฮไลท์โทนส้มเพื่อแยกจากกลุ่ม manual
- `หมดอายุแล้ว` ไม่ไปโผล่ใน `เตือนใกล้หมดอายุ`
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ SKU เดียวกันอยู่ได้หลายกลุ่มถ้าเข้าเงื่อนไขหลายข้อ
- ให้กลุ่มออโต้คำนวณสมาชิกเองทั้งหมด และไม่ให้ action แก้ membership เช่น เพิ่ม/ลบ/ย้ายสินค้า
- ใช้โทนส้มเป็น visual cue ของ auto group เพื่อแยกจากกลุ่ม manual

Change log:
- แทน default manual category groups ด้วย 3 auto groups
- เพิ่มเงื่อนไข expiry warning ที่ 90 วัน
- ซ่อนฟอร์มเพิ่มสินค้าและปุ่มแก้ลำดับเมื่อเลือก auto group
- ปิด action แก้สมาชิกในคอลัมน์จัดการสำหรับ auto group และแสดง badge read-only
- เพิ่ม empty state เฉพาะกลุ่มให้ตรงกับเงื่อนไขแต่ละกลุ่ม

Next tasks:
- ถ้าต้องการ อาจเพิ่มคำอธิบาย/ไอคอนใน sidebar ว่ากลุ่มไหนเป็น auto group
- ถ้าจะต่อยอด อาจเชื่อม auto group กับข้อมูล backend จริงเพื่อ re-evaluate อัตโนมัติ
## Session Update 2026-05-24 Stock Monitor Auto Groups and Manual Groups Restored

Current status:
- Stock Monitor กลับมาแสดงกลุ่มปกติเดิมควบคู่กับ 3 auto groups แล้ว
- auto groups ยังคงเป็น read-only และติด badge โทนส้ม
- manual default groups เดิมกลับมาใช้งานได้ตามปกติ
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ auto groups อยู่ร่วมกับ manual groups แทนการแทนที่กันทั้งหมด
- คงการแยก visual cue สำหรับ auto groups ไว้ แต่ไม่ให้กระทบกลุ่มปกติ

Change log:
- คืน default manual groups: `สกินแคร์ / อาหารเสริม`, `น้ำหอม JANUA`, `ช่องปาก / WonderSmile`, `อุปกรณ์เสริม`
- แยกการคำนวณกลุ่มเป็น auto group source และ default group source
- คืนการแก้สมาชิกกลุ่มปกติให้ทำงานเหมือนเดิม ขณะที่ auto group ยังอ่านอย่างเดียว

Next tasks:
- ถ้าต้องการ อาจจัดลำดับ sidebar ให้ auto groups อยู่บนสุดเสมอ แล้ว manual groups ต่อท้าย
- ถ้าจะต่อยอด อาจใส่ตัวอักษรหรือคำอธิบายเพิ่มว่า sidebar ด้านไหนเป็น auto group
## Session Update 2026-05-24 Monitor Auto Group Note Highlight Seed Data

Current status:
- เพิ่ม active note ตัวอย่างให้ SKU ใน auto groups แล้ว เพื่อให้คอลัมน์ `หมายเหตุ` แสดงไฮไลท์สีแดงได้จริงในข้อมูล demo
- ยังคงกติกาเดิมว่า ถ้าหมายเหตุของ SKU ถูกปิดหมดแล้ว จะไม่ขึ้นไฮไลท์สีแดง
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ไม่เปลี่ยน logic ไฮไลท์ของ note badge เพราะ logic เดิมถูกต้องอยู่แล้ว
- แก้ที่ seed demo data ให้มี active note อยู่ใน auto groups เพื่อให้การแสดงผลตรงกับการใช้งานหน้า demo

Change log:
- เพิ่ม seed note ใหม่ให้ SKU `0017` ซึ่งอยู่ใน auto groups และมีสถานะ active

Next tasks:
- ถ้าต้องการ อาจเพิ่ม note ตัวอย่างในกลุ่ม `หมดอายุแล้ว` เมื่อมีสินค้า demo ที่หมดอายุจริง
## Session Update 2026-05-24 Stock Monitor Manual Group Rename

Current status:
- เพิ่มปุ่มไอคอนดินสอเล็ก ๆ ท้ายชื่อกลุ่มสำหรับ manual groups ใน Stock Monitor แล้ว
- auto groups ยังแก้ชื่อไม่ได้ตามเดิม
- ฟอร์มแก้ไขรองรับการแก้ `name` และ `description` โดยไม่เปลี่ยน `id`
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้แก้ชื่อได้เฉพาะกลุ่ม manual เพื่อไม่ให้ชนกับความหมายของ auto groups
- ใช้ validation เดียวกับตอนสร้างกลุ่ม โดยกันชื่อว่างและชื่อซ้ำ

Change log:
- เพิ่มปุ่มแก้ไขกลุ่มใน sidebar
- เพิ่มฟอร์ม `แก้ไขกลุ่ม` พร้อมปุ่มบันทึกและยกเลิก
- เพิ่ม validation ชื่อว่างและชื่อซ้ำโดย exclude กลุ่มที่กำลังแก้อยู่
- อัปเดตเฉพาะ `name` และ `description` ของกลุ่ม

Next tasks:
- ถ้าต้องการ อาจเพิ่ม confirm ก่อนปิดฟอร์มเมื่อมีการแก้ไขค้างไว้
## Session Update 2026-05-24 Stock Monitor Group Rename Modal

Current status:
- ย้ายปุ่มแก้ไขชื่อกลุ่มจาก sidebar ไปไว้ท้ายชื่อกลุ่มในส่วนหัวของตารางแล้ว
- การแก้ไขกลุ่ม manual ใช้ popup modal กลางจอแบบคอนเฟิร์มแทนฟอร์ม inline
- auto groups ยังแก้ชื่อไม่ได้ตามเดิม
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้จุดแก้ชื่อกลุ่มอยู่ที่หัวกลุ่มที่กำลังเปิดใช้งาน เพื่อสื่อบริบทได้ตรงกว่า sidebar
- ใช้ modal กลางจอเพื่อให้โฟกัสกับการแก้ `name` และ `description` ของกลุ่มเดียว
- คง validation เดิมไว้ คือกันชื่อว่างและกันชื่อซ้ำ โดยไม่เปลี่ยน `id`

Change log:
- ลบปุ่มดินสอและฟอร์มแก้ไขกลุ่มออกจาก sidebar
- เพิ่มปุ่มดินสอเล็ก ๆ ต่อท้ายชื่อกลุ่มในหัวตารางสำหรับ manual groups
- เพิ่ม popup modal `แก้ไขกลุ่ม` สำหรับแก้ `name` และ `description`
- คงเงื่อนไขให้ auto groups ไม่มีปุ่มแก้ไข

Next tasks:
- ถ้าต้องการ อาจเพิ่มเตือนก่อนปิด modal เมื่อมีข้อมูลที่แก้ค้างไว้
## Session Update 2026-05-24 Product Database Form Modal Confirm

Current status:
- หน้า `ฐานข้อมูลสินค้า` เปลี่ยนฟอร์ม `เพิ่มสินค้า` และ `แก้ไขสินค้า` ให้เปิดเป็น popup modal กลางจอแล้ว
- modal ปิดได้เฉพาะปุ่ม `ยกเลิก` เท่านั้น
- กด `บันทึก` และ `ยกเลิก` ต้องมี confirm ทุกครั้ง
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้ pattern เดียวกันทั้ง `เพิ่มสินค้า` และ `แก้ไขสินค้า`
- ไม่ให้ backdrop หรือปุ่ม `Esc` ปิด modal เพื่อกันการปิดพลาด
- ใช้ confirm ทั้งตอนบันทึกและตอนยกเลิกตามที่กำหนด

Change log:
- ย้าย `ProductForm` ไปแสดงเป็น modal กลางจอ
- เพิ่ม confirm ก่อนบันทึกสินค้าและก่อนยกเลิกฟอร์ม
- ปรับ CSS ให้ modal มีขนาดและการเลื่อนที่เหมาะกับฟอร์มยาว

Next tasks:
- ถ้าต้องการ อาจเพิ่มเตือนเมื่อมีข้อมูลแก้ค้างไว้แล้วปิดฟอร์ม
- ถ้าต้องการ อาจทำ `ProductMasterForm` ให้ใช้ modal pattern เดียวกันในรอบถัดไป
## Session Update 2026-05-24 Product Form Density Tuning

Current status:
- ปรับความหนาตัวอักษรในช่องกรอกของ `ProductForm` ให้เป็น `font-weight: 400` แล้ว
- จัดบล็อก `Supplier` ให้แสดงเป็นกริด 2 คอลัมน์ภายใน modal
- ยังไม่ได้เปลี่ยน logic การบันทึกข้อมูลสินค้า

Decisions made:
- ให้ label ยังเด่นอยู่ แต่ค่าที่กรอกใน input/select/textarea ต้องอ่านสบายตากว่าเดิม
- ให้ `Supplier` ใช้ layout 2 คอลัมน์เพื่อไม่กินพื้นที่แนวตั้งมากเกินไป

Change log:
- ปรับ typography ของช่องกรอกใน modal ฟอร์มสินค้า
- เปลี่ยน `.supplier-picker` เป็น grid 2 คอลัมน์
- ให้ปุ่ม `+ เพิ่ม supplier` span เต็มบรรทัดด้านล่าง

Next tasks:
- ถ้าต้องการ อาจลดความสูงของ modal อีกเล็กน้อยหลังดูภาพจริง
- ถ้าต้องการ อาจปรับระยะห่างหัวฟอร์มกับกริดให้แน่นขึ้นอีกนิด
## Session Update 2026-05-24 Product Form Supplier Span Tuning

Current status:
- บล็อก `Supplier` ในฟอร์มสินค้าใช้ทั้งกริดย่อย 2 คอลัมน์ภายใน และขยายพื้นที่ในกริดหลักมากขึ้นแล้ว
- ช่องถัดไปอย่าง `ต้นทุน` และ `ภาษี` ควรถูกดันลงแถวใหม่เพื่อลดความเบียด
- ยังไม่ได้เปลี่ยน logic การบันทึกสินค้า

Decisions made:
- ให้ `Supplier` เป็นกลุ่มข้อมูลที่เด่นขึ้นและไม่ชนกับช่องข้างเคียง
- ให้ส่วนที่เหลือไหลลงแถวใหม่อัตโนมัติ เพื่อรักษาความอ่านง่าย

Change log:
- เพิ่ม class สำหรับขยายกริดของ `Supplier` ใน `ProductForm`
- ปรับให้ `Supplier` กินพื้นที่มากกว่าเดิมใน layout หลัก

Next tasks:
- ถ้าต้องการ อาจเพิ่มระยะห่างแนวตั้งของ `Supplier` อีกนิดหลังดูหน้าจอจริง
- ถ้าต้องการ อาจทบทวนความกว้าง modal ทั้งหมดเพื่อให้ฟอร์มดูสมดุลขึ้น
## Session Update 2026-05-24 Product Form Action Normalize

Current status:
- ฟอร์มแก้ไขสินค้าในหน้าฐานข้อมูลจะ normalize ค่า `stockAction` ที่เป็น placeholder เช่น `ยังไม่ได้เลือก` แล้ว fallback ไปใช้ action จริงจากสินค้า
- ตั้งใจแก้ให้ค่า `Action` ใน modal แสดงตรงกับข้อมูลของ SKU มากขึ้น

Decisions made:
- ถ้าค่า `stockAction` เก่าเป็น placeholder ให้ถือว่าเป็นค่าว่าง ไม่ใช่ค่าจริง
- ใช้ค่า action ที่คำนวณจาก SKU เป็นตัวสำรองเมื่อข้อมูลเดิมไม่สมบูรณ์

Change log:
- เพิ่ม helper normalize action ใน `ProductDatabasePage`
- ปรับ `openEditForm` ให้เลือก action ที่ถูกต้องก่อนเปิด modal

Next tasks:
- ถ้ายังมี SKU เฉพาะรายการที่ค่า action แปลกจากเดิม อาจต้องไล่ normalize ข้อมูลเก่ารอบใหญ่เพิ่ม
## Session Update 2026-05-24 Product Action Normalize Alias

Current status:
- แก้ชั้นข้อมูลกลางให้ normalize ค่า `stockAction` alias ที่สะกดไม่ตรง เช่น `ตั้งสตอค` และ `ปิดสตอค` ไปเป็นค่ามาตรฐานแล้ว
- หน้าแก้ไขสินค้าและ badge แสดง action ควรอ่านค่าเดียวกันจาก helper กลาง
- ยังไม่ได้แก้ข้อมูลต้นฉบับในไฟล์ seed ให้ครบทุกตัว

Decisions made:
- ให้ alias ของ action ถูกแปลงเป็นค่ามาตรฐานก่อนแสดงผลและก่อนบันทึก
- ใช้ helper กลางใน `productStore` แทนการแก้เฉพาะหน้า form เพื่อไม่ให้ค่าแตกต่างกันระหว่างตารางกับ modal

Change log:
- เพิ่ม normalization สำหรับ `stockAction` ใน `productStore`
- ปรับ `openEditForm` ให้ใช้ action ที่ normalize แล้วจาก helper กลาง

Next tasks:
- ถ้าต้องการ อาจค่อยไล่ normalize seed data ต้นฉบับให้สะอาดทั้งหมดในรอบถัดไป
## Session Update 2026-05-24 Product Action Normalize Sale Alias

Current status:
- เพิ่ม alias สำหรับ `ตั้งสตอค sale` ให้ normalize ไปเป็น `ตั้งสต็อค sale` แล้ว
- ปรับให้ค่าที่เปิดใน modal ตรงกับ option ของฟอร์มสินค้าได้มากขึ้น

Decisions made:
- ใช้ alias normalization ต่อเนื่องจากรอบก่อน เพื่อครอบคลุมค่าที่สะกดต่างกันใน data เก่า
- ให้ค่าที่แสดงใน select และค่าที่แสดงใน badge ไปทางเดียวกัน

Change log:
- เพิ่ม alias `ตั้งสตอค sale -> ตั้งสต็อค sale` ใน helper กลาง

Next tasks:
- ถ้ายังพบค่า action ที่สะกดแปลกอีก อาจต้องเพิ่ม alias เพิ่มเติมหรือ clean seed data ต้นฉบับ
## Session Update 2026-05-24 Product Form Action Fallback

Current status:
- `ProductForm` จะ fallback ไปใช้ action ที่คำนวณจากสินค้าเอง ถ้าค่า `stockAction` ที่ส่งเข้ามาไม่ตรงกับ option
- เพิ่มชั้นป้องกันเพิ่มจาก alias normalization ก่อนหน้า

Decisions made:
- ให้ฟอร์มแก้ไขสินค้าแสดงค่า action ที่ถูกต้องแม้ข้อมูลเก่ามีค่าแปลกหรือไม่ตรงกับ option
- ใช้ helper กลางร่วมกับ fallback ใน component เพื่อกันปัญหา placeholder ค้าง

Change log:
- import `getProductAction` เข้า `ProductForm`
- ใช้ `resolvedStockAction` เป็นค่า controlled ของ select

Next tasks:
- ถ้ายังเจอ SKU ที่แสดงผิดอีก อาจต้องเช็กค่าจริงใน seed data ของรายการนั้นเป็นรายตัว
## Session Update 2026-05-24 Shared Product Editor Modal

Current status:
- ยก state ของ `ProductForm` ขึ้นไปไว้ที่ `App` แล้ว ทำให้ modal แก้สินค้าใช้ชุดเดียวกันได้ทั้งหน้า `ฐานข้อมูลสินค้า` และ `Stock Monitor`
- เพิ่มปุ่มดินสอเล็ก ๆ ในคอลัมน์ `จัดการ` ของ Stock Monitor เพื่อเปิด modal แก้สินค้าได้ทันที
- Stock Monitor ยังใช้ modal แก้สินค้าแบบเดียวกับหน้าฐานข้อมูลสินค้า โดยไม่เปลี่ยนหน้า
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ใช้ `ProductForm` ตัวเดียวร่วมกันทั้งสองหน้า เพื่อไม่ซ้ำ logic และไม่ซ้ำหน้าตา
- ให้การเปิด modal เป็นหน้าที่ของ `App` ส่วนแต่ละหน้าจะทำหน้าที่ส่งคำสั่งเปิด
- คอลัมน์ `จัดการ` ใน Stock Monitor คงงานย้ายลำดับ/ลบกลุ่มเดิมไว้ และเพิ่ม shortcut แก้สินค้าเข้าไป

Change log:
- ย้าย state ของ modal แก้สินค้าไปไว้ใน `App`
- เพิ่ม `onCreateProduct` และ `onEditProduct` ให้หน้า `ProductDatabasePage`
- เพิ่มปุ่มแก้สินค้าใน Stock Monitor ที่เรียก modal เดิม
- แยกตัวเลือกฟอร์มสินค้าไปไว้ในไฟล์กลาง

Next tasks:
- ถ้าต้องการ อาจเพิ่มไอคอน/สีแยกให้ปุ่มแก้สินค้าใน Stock Monitor ชัดขึ้นอีกเล็กน้อย
- ถ้าต้องการ อาจทบทวนความกว้างคอลัมน์ `จัดการ` หลังใช้งานจริงบนจอเล็กและจอใหญ่
## Session Update 2026-05-24 Product Inventory Model Split

Current status:
- แยก mock source สำหรับสินค้าออกเป็น product master, inventory balances, stock movements และ product notes แล้ว
- `products.js` มี `productMasters` ที่ตัด `stock` ออกจาก master data เพื่อเตรียมไป database จริง
- เพิ่ม `src/data/inventoryBalances.js` สำหรับยอดคงเหลือปัจจุบัน และ `src/data/stockMovements.js` สำหรับ movement log เริ่มต้น
- `productStore` เก็บ product master กับ inventory balance คนละ state แล้ว hydrate กลับเป็น row สำหรับ UI เดิม
- ตรวจ build ผ่านแล้วด้วย `npm run build`

Decisions made:
- ให้ `stock` เป็นข้อมูลจาก `inventory_balances` ไม่ใช่ product master โดยตรง
- ให้ note อยู่เป็นข้อมูลแยกจาก product master ต่อไป และเพิ่ม alias `seedProductNotes` เพื่อสะท้อน model `product_notes`
- ยังไม่รื้อ UI table ให้อ่าน balance แยกโดยตรงในรอบนี้ เพื่อให้ prototype ทำงานต่อได้และลดความเสี่ยง

Change log:
- เพิ่ม mock data layer สำหรับ `inventory_balances` และ `stock_movements`
- ปรับ `productStore` ให้แยก master data กับ balance แล้วประกอบเป็น view model ให้หน้า Product Database และ Stock Monitor
- ปรับ app wiring ให้ใช้ seed จาก store โดยตรง

Next tasks:
- ต่อไปเมื่อทำ database/API จริง ให้ใช้ boundary นี้เป็นฐาน: `products`, `product_notes`, `stock_movements`, `inventory_balances`
- ถ้าจะทำ POS/รับเข้า/เบิกออก ให้เขียนผ่าน `stock_movements` และอัปเดต `inventory_balances` แทนการแก้ `products.stock`

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal

Current status:
- Stock Monitor มี popup modal สำหรับเพิ่มสินค้าเข้ากลุ่มแบบ batch แล้ว
- ผู้ใช้วางรหัสสินค้า หรือ barcode ได้หลายรายการในช่องเดียว
- ระบบแยกผลลัพธ์เป็น `เพิ่มได้ / มีในกลุ่มแล้ว / ซ้ำในรายการ / ไม่พบสินค้า` พร้อม preview ก่อนบันทึก
- ปุ่ม `+ เพิ่ม` ในกลุ่ม manual และปุ่ม `ยิง barcode` ใช้ modal เดียวกัน

Decisions made:
- ใช้ modal เดียวกันกับ workflow เพิ่มสินค้าเข้ากลุ่ม เพื่อไม่ให้มีช่องกรอก inline หลายแบบ
- ให้ preview แสดงสถานะรายการก่อน commit ลงกลุ่มจริง
- auto group ยังคง read-only และไม่เปิด modal เพิ่มสมาชิก

Change log:
- เพิ่ม helper parse token สำหรับรหัสสินค้าและ barcode หลายรายการ
- เพิ่ม popup modal bulk add ใน Stock Monitor พร้อม preview และ summary
- ปรับปุ่มหัวกลุ่มให้เรียก modal แทนช่อง inline เดิม

Next tasks:
- ถ้าต้องการ อาจเพิ่มปุ่ม paste จาก clipboard หรือ drag-drop รายการในรอบถัดไป
- ถ้าต้องการ อาจปรับข้อความสรุปหลังบันทึกให้ละเอียดขึ้น เช่น บอกจำนวนที่ข้ามเพราะซ้ำหรือไม่พบ

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Layout Tuning

Current status:
- modal เพิ่มสินค้าเข้ากลุ่มของ Stock Monitor ปรับเป็น layout 2 คอลัมน์แล้ว
- ฝั่งซ้ายเป็นช่องกรอกข้อมูลและ summary
- ฝั่งขวาเป็น preview ตรวจสอบรายการทั้งหมด
- ปุ่มยืนยันเปลี่ยนข้อความเป็น `เพิ่ม`

Decisions made:
- แยก input กับ preview ชัดเจนเพื่อให้อ่านง่ายตอนวางหลาย SKU
- ให้ preview อยู่ฝั่งขวาแบบเต็มแถบ เพื่อมองสถานะรายการได้เร็ว

Change log:
- ปรับ modal bulk add เป็น 2 คอลัมน์
- เปลี่ยน label ปุ่มบันทึกเป็น `เพิ่ม`

Next tasks:
- ถ้าต้องการ อาจเพิ่ม keyboard shortcut สำหรับวางรายการหรือปุ่มล้างกล่องข้อความ

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Square Layout

Current status:
- modal เพิ่มสินค้าเข้ากลุ่มปรับเป็นกรอบจัตุรัส 1:1 แล้ว
- ช่องสรุปสถานะของรายการแยกเป็น 4 คอลัมน์ตามสถานะ
- preview รายการถูกลดความสูงและความหนาแน่นลง

Decisions made:
- ใช้กรอบ 1:1 เพื่อให้พื้นที่ input กับ preview สมดุลกัน
- ให้ preview item เล็กลงเพื่อแสดงรายการได้มากขึ้นในพื้นที่เดิม

Change log:
- ปรับ modal bulk add เป็น square layout
- ปรับ summary เป็น 4 columns
- ลด padding/line-height ของรายการ preview

Next tasks:
- ถ้าต้องการ อาจเพิ่มปุ่มล้างข้อความ หรือปุ่ม paste รายการจาก clipboard ในรอบถัดไป

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Preview Balance

Current status:
- modal bulk add ปรับสัดส่วนใหม่ให้ preview ได้พื้นที่มากขึ้น
- summary status ถูกย่อความสูงและชิดด้านบนมากขึ้น
- textarea ฝั่งซ้ายลดความสูงลงเล็กน้อยเพื่อคืนพื้นที่ให้ preview

Decisions made:
- ให้ preview มีความสำคัญสูงกว่า summary ใน modal นี้ เพราะรายการต้องตรวจหลายบรรทัด
- summary เป็นข้อมูลประกอบเพื่อยืนยันภาพรวมเท่านั้น จึงควรเล็กและอ่านเร็ว

Change log:
- ปรับสัดส่วน modal ให้ preview กว้างขึ้น
- ลด min-height และ padding ของ summary items
- เปลี่ยน preview list ให้ยืดกินพื้นที่ที่เหลือภายใน panel

Next tasks:
- ถ้าต้องการ อาจเพิ่มปุ่มล้างรายการ หรือสั่งวางจาก clipboard ได้ในรอบถัดไป

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Compact Preview

Current status:
- modal เพิ่มสินค้าเข้ากลุ่มย่อขนาดกรอบลงอีกแล้ว
- preview รายการมีพื้นที่มากขึ้นเล็กน้อยและข้อความภายในอ่านง่ายขึ้น
- summary ยังชิดด้านบนและเตี้ยลงกว่าก่อนหน้า

Decisions made:
- ลดขนาดกรอบเพื่อให้ modal ดูกระชับขึ้น
- เพิ่มน้ำหนักตัวอักษรภายใน preview เล็กน้อยเพื่อชดเชยพื้นที่ที่ย่อ

Change log:
- ลด max width/height ของ modal bulk add
- เพิ่ม font size ภายใน preview item
- ลดความสูงของ textarea, summary และรายการ preview

Next tasks:
- ถ้าต้องการ อาจปรับระยะห่างของ header modal ให้แน่นขึ้นอีก หรือเพิ่มปุ่ม clear text

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Height and Emphasis

Current status:
- modal bulk add ถูกลดความสูงลงอีก
- preview item บรรทัดรองถูกขยายให้เด่นขึ้นเล็กน้อยเพื่ออ่านง่าย
- summary still compact and pinned near the top

Decisions made:
- ลดความสูงรวมเพื่อไม่ให้กรอบ modal ดูหนาเกิน
- เพิ่มน้ำหนัก/ขนาดบรรทัดที่สองใน preview เพื่อชดเชยการลดพื้นที่

Change log:
- ลด max width/height ของ modal bulk add อีกระดับ
- ปรับ preview item ให้เตี้ยลง
- ปรับบรรทัดรองใน preview ให้เด่นขึ้น

Next tasks:
- ถ้าต้องการ อาจจัด spacing ของ header modal อีกครั้งเพื่อให้หัวกับ body แน่นขึ้น

## Session Update 2026-05-24 Stock Monitor Bulk Add Modal Status Badge Emphasis

Current status:
- badge สถานะใน preview ของ modal bulk add ถูกขยายให้เด่นขึ้นแล้ว
- รายการใน preview ยังคงใช้พื้นที่แน่น แต่สถานะอ่านง่ายขึ้น

Decisions made:
- เพิ่มขนาด badge สถานะโดยไม่เพิ่มความสูงของทั้ง card มากเกินไป
- คง spacing เดิมของรายการไว้เพื่อไม่ให้ preview หลวม

Change log:
- เพิ่ม font size และ padding ของ badge สถานะใน preview item

Next tasks:
- ถ้าต้องการ อาจขยาย badge ของสถานะอื่น ๆ ในหน้าจอเดียวกันให้เป็นมาตรฐานเดียวกันได้

## Session Update 2026-05-24 Stock Monitor Group Search

Current status:
- Stock Monitor มีช่องค้นหาเฉพาะในกลุ่มที่เปิดอยู่แล้ว
- ค้นหาได้จาก `code / barcode / name / tag`
- ถ้าค้นหาแล้วไม่พบ จะขึ้นข้อความ empty state ที่สื่อว่าไม่พบในกลุ่มนี้

Decisions made:
- จำกัด scope การค้นหาไว้เฉพาะ current group เพื่อให้ workflow ชัดและไม่รก
- ให้ search รีเซ็ตเมื่อเปลี่ยนกลุ่ม เพื่อไม่ให้คำค้นเดิมไหลไปกลุ่มใหม่

Change log:
- เพิ่ม search bar เหนือตารางใน Stock Monitor
- เพิ่ม filter `contains` สำหรับ `code / barcode / name / tag`
- ปรับ empty state ให้บอกกรณีค้นหาไม่เจอแยกจากกรณีกลุ่มว่าง

Next tasks:
- ถ้าต้องการ อาจเพิ่มการจำคำค้นต่อกลุ่ม หรือเพิ่ม supplier search ในรอบถัดไป

## Session Update 2026-05-24 Stock Monitor Expiring Soon Window Filter

Current status:
- กลุ่ม `เตือนใกล้หมดอายุ` มี dropdown ให้เลือกช่วงเตือนแล้ว
- เลือกได้ 6 เดือน / 3 เดือน / 1 เดือน
- เปลี่ยนค่าแล้วสมาชิกของกลุ่มคำนวณใหม่ทันที

Decisions made:
- ใช้ dropdown เฉพาะกับกลุ่ม `เตือนใกล้หมดอายุ` เท่านั้น
- ให้ `หมดอายุแล้ว` แยกเป็นกลุ่มพิเศษต่อไป ไม่ปนกับช่วงเตือน

Change log:
- เพิ่ม state สำหรับช่วงเตือนหมดอายุ
- ผูก dropdown กับการคำนวณสมาชิกของ auto group
- ปรับ empty state และ description ให้สะท้อนช่วงที่เลือก

Next tasks:
- ถ้าต้องการ อาจจดจำค่าช่วงเตือนแยกตาม user หรือเพิ่ม preset อื่นในรอบถัดไป

## Session Update 2026-05-24 Demo Pages Deployment

Current status:
- เพิ่ม `vite.config.js` ให้ build รองรับ base path ผ่าน `VITE_BASE_PATH`
- เพิ่ม GitHub Actions workflow สำหรับ deploy demo repo ไป GitHub Pages
- workflow จะ build ด้วย base path `/new-stock-demo/` และ publish `dist` ไป Pages อัตโนมัติเมื่อ push ไป `main`

Decisions made:
- ให้ `new-stock-demo` เป็น mirror ของตัวปัจจุบันทั้งโค้ดและฟีเจอร์
- ใช้ GitHub Actions เป็นวิธี deploy demo เพื่อให้พนักงานเปิดเว็บจริงได้ ไม่ใช่แค่ดู repo source

Change log:
- Added `vite.config.js` with environment-based base path support
- Added `.github/workflows/deploy-demo.yml` for GitHub Pages deployment

Next tasks:
- เปิด repo `new-stock-demo` แล้วตั้ง Settings > Pages ให้ใช้ GitHub Actions ถ้ายังไม่ได้เลือก
- รอ workflow run แรกจบ แล้วตรวจลิงก์ `https://cithizen0.github.io/new-stock-demo/`
