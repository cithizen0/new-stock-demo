# Ads Export Scaffold

สคริปต์นี้วางโครงไว้สำหรับเปิด Shopee ด้วย Playwright แล้วกด export รายงานออกมาเก็บเป็นไฟล์ในเครื่อง

## ใช้งาน

1. ติดตั้ง dependency ที่จำเป็น

```powershell
npm install
npm install playwright
```

2. คัดลอกไฟล์ตัวอย่าง config

```powershell
Copy-Item scripts/ads-export.config.json.example scripts/ads-export.config.json
```

3. แก้ `selectors` ให้ตรงกับหน้ารายงานจริงของร้าน

4. รันสคริปต์

```powershell
npm run ads:export
```

## สิ่งที่สคริปต์ทำตอนนี้

- เปิด browser ด้วย profile แยกของตัวเอง
- รอให้ล็อกอินแบบ manual ได้
- ไปยังหน้า report ที่ตั้งไว้
- กดปุ่มกรองช่วงวันและปุ่ม export ตาม selector ที่กำหนด
- ดาวน์โหลดไฟล์ออกไปที่ `exports/ads-export`

## สิ่งที่ต้องเติมต่อ

- selector ของปุ่มในหน้า Shopee จริง
- URL ของหน้ารายงานจริง
- logic แยกไฟล์ตามวันที่ ถ้าหน้ารายงานต้อง export ทีละวัน
