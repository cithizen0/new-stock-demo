import { Boxes, LogIn } from "lucide-react";
import { useState } from "react";

export function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");

  return (
    <main className="login-screen">
      <section className="login-panel" aria-label="เข้าสู่ระบบ">
        <div className="login-brand">
          <Boxes size={38} />
          <div>
            <p className="eyebrow">Small Stock</p>
            <h1>เข้าสู่ระบบคลังสินค้า</h1>
          </div>
        </div>

        <form
          className="login-form"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin(username.trim() || "default");
          }}
        >
          <label>
            รหัสผู้ใช้
            <input
              autoComplete="username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="เช่น admin"
              value={username}
            />
          </label>
          <label>
            รหัสผ่าน
            <input autoComplete="current-password" placeholder="กรอกรหัสผ่าน" type="password" />
          </label>
          <button type="submit">
            <LogIn size={18} />
            <span>เข้าสู่ระบบ</span>
          </button>
        </form>
      </section>
    </main>
  );
}
