import {
  ClipboardList,
  Database,
  Eye,
  PackageCheck,
  PackageMinus,
  PackagePlus,
  Settings,
  ShieldCheck,
} from "lucide-react";

export const menuItems = [
  { id: "products", label: "ฐานข้อมูลสินค้า", icon: Database },
  { id: "monitor", label: "Stock Mornitor", icon: Eye },
  { id: "receive", label: "รับสินค้าเข้า", icon: PackagePlus },
  { id: "issue", label: "เบิกสินค้าออก", icon: PackageMinus },
  { id: "history", label: "ประวัติ", icon: ClipboardList },
  { id: "reports", label: "รายงาน", icon: PackageCheck },
  { id: "users", label: "ผู้ใช้งานและสิทธิ์", icon: ShieldCheck },
  { id: "settings", label: "ตั้งค่า", icon: Settings },
];
