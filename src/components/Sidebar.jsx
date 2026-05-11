import { Boxes, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { menuItems } from "../data/menuItems";

export function Sidebar({ activePage, isCollapsed, onSelectPage, onToggle, onLogout }) {
  return (
    <aside className="sidebar" aria-label="เมนูหลัก">
      <div className="sidebar-head">
        <div className="brand-mark">
          <Boxes size={30} />
          <div>
            <strong>Small Stock</strong>
            <span>LAN inventory</span>
          </div>
        </div>
        <button
          className="sidebar-toggle"
          onClick={onToggle}
          title={isCollapsed ? "ขยายเมนู" : "ย่อเมนู"}
          aria-label={isCollapsed ? "ขยายเมนู" : "ย่อเมนู"}
        >
          {isCollapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
        </button>
      </div>

      <nav className="menu-list">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={item.id === activePage ? "menu-item active" : "menu-item"}
              key={item.label}
              onClick={() => onSelectPage(item.id)}
              title={item.label}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-user">
        <span className="avatar">AD</span>
        <div>
          <strong>Admin Demo</strong>
          <span>คลังสินค้า / ผู้ดูแลระบบ</span>
        </div>
      </div>

      <button className="logout-button" onClick={onLogout}>
        <LogOut size={18} />
        <span>ออกจากระบบ</span>
      </button>
    </aside>
  );
}
