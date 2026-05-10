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

## Next Tasks

- ปรับหน้าฐานข้อมูลสินค้าให้ใช้งานจริงขึ้น เช่น เพิ่ม/แก้ไข/ปิดใช้งานสินค้า
- แยก `src/main.jsx` ออกเป็นไฟล์ย่อยก่อนเพิ่มหน้าถัดไป
- ทำหน้า รับสินค้าเข้า
- ทำหน้า เบิกสินค้าออก
- ทำหน้า ประวัติ และ รายงาน
- วางแผน database จริงและ user/role

## Decisions

- ใช้ Git commit + push เป็นระบบ checkpoint และ backup หลัก
- ใช้ `PROJECT_NOTES.md` เป็นสมุดบันทึกสถานะโปรเจกต์
- ถ้ากลับมาเปิดงานครั้งหน้า ให้เริ่มจากอ่าน `PROJECT_NOTES.md`, `README.md`, และดู `git status`
- ยังใช้ mock data ใน frontend ก่อน เพื่อปรับ flow และหน้าจอให้ชัด ก่อนต่อ database จริง
- ควรแยกข้อมูลสินค้า mock ออกจาก `main.jsx` เพราะตอนนี้ข้อมูลตัวอย่างกินพื้นที่ไฟล์มากที่สุด

## Change Log

- 2026-05-10: Clone repo มาที่เครื่องบ้าน `E:\new-stock-home`, ติดตั้ง Git/Node/dependencies และ build ผ่าน
- 2026-05-10: ปรับหน้าฐานข้อมูลสินค้า เพิ่มสินค้า mock เป็น 24 SKU, เพิ่มสีสถานะ, ย้าย user ไป sidebar, เพิ่ม sidebar collapse, เอากล่องสรุปด้านบนออก
- 2026-05-10: เพิ่มโครง note สำหรับ Current Status, Next Tasks, Decisions และ Change Log

