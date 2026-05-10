import {
  ClipboardList,
  Database,
  PackageCheck,
  PackageMinus,
  PackagePlus,
  Settings,
  ShieldCheck,
} from "lucide-react";

export const menuItems = [
  { label: "ฐานข้อมูลสินค้า", icon: Database, active: true },
  { label: "รับสินค้าเข้า", icon: PackagePlus },
  { label: "เบิกสินค้าออก", icon: PackageMinus },
  { label: "ประวัติ", icon: ClipboardList },
  { label: "รายงาน", icon: PackageCheck },
  { label: "ผู้ใช้งานและสิทธิ์", icon: ShieldCheck },
  { label: "ตั้งค่า", icon: Settings },
];
