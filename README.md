# Small Stock

Prototype เว็บ stock สำหรับองค์กรขนาดเล็ก

## เปิดดู prototype ตอนนี้

เปิดไฟล์นี้ใน browser ได้ทันที:

```text
stock-prototype.html
```

หน้าที่มีใน prototype รอบแรก:

- Login
- Dashboard / เมนูหลัก
- ฐานข้อมูลสินค้าแบบตาราง
- ค้นหาด้วยชื่อสินค้า รหัสสินค้า barcode หมวดหมู่ supplier และตำแหน่งจัดเก็บ
- กรองตามหมวดหมู่
- แสดงสินค้า stock ต่ำ

## หมายเหตุเรื่อง barcode

เครื่องยิง barcode ส่วนใหญ่ทำงานเหมือน keyboard เมื่อยิงแล้วจะพิมพ์เลข barcode ลงช่องค้นหาได้ทันที ดังนั้น prototype นี้จึงเตรียมช่อง "ยิง barcode หรือพิมพ์ค้นหา" ไว้เป็นจุดเริ่มต้น

## พัฒนาเว็บแอปจากโฟลเดอร์ local

โฟลเดอร์ทำงานหลัก:

```text
D:\new-stock
```

คำสั่งพื้นฐาน:

```powershell
cd D:\new-stock
npm install
npm run dev
```

จากนั้นเปิด:

```text
http://localhost:5173
```

## หมายเหตุเรื่อง Node.js

มีไฟล์ React/Vite prototype อยู่ใน `src/` แต่การติดตั้ง `node_modules` ในโฟลเดอร์ Google Drive อาจเจอปัญหาไฟล์ lock หรือ sync ได้ง่าย

โปรเจกต์นี้จึงย้ายมาพัฒนาต่อในโฟลเดอร์ local:

```text
D:\new-stock
```

แล้วค่อย sync/backup เฉพาะ source code หรือใช้ Git แทนการให้ Google Drive sync `node_modules`

## Ads Export

มีโครงสคริปต์เริ่มต้นสำหรับเปิด Shopee ด้วย Playwright แล้วกด export รายงานออกมาไว้ใน `scripts/`

อ่านวิธีใช้ได้ที่:

```text
scripts/README-ads-export.md
```
