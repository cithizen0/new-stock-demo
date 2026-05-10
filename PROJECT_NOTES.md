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

