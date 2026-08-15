"use client";

import { useState } from "react";
import { useAuthModal } from "./AuthModalProvider";

export default function AuthModal() {
  const { view, close, setView } = useAuthModal();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [issuedPassword, setIssuedPassword] = useState<string | null>(null);

  if (view === "closed") return null;

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) close();
  }

  function switchTo(v: "login" | "register") {
    setError(null);
    setView(v);
  }

  async function submitLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: form.get("identifier"),
          password: form.get("password"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Đã xảy ra lỗi, vui lòng thử lại.");
        return;
      }
      window.location.reload();
    } catch {
      setError("Không kết nối được máy chủ. Thử lại sau.");
    } finally {
      setSubmitting(false);
    }
  }

  async function submitRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          phone: form.get("phone"),
          email: form.get("email"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Đã xảy ra lỗi, vui lòng thử lại.");
        return;
      }
      setIssuedPassword(data.password ?? null);
      setView("done");
    } catch {
      setError("Không kết nối được máy chủ. Thử lại sau.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="overlay show" onClick={handleOverlayClick}>
      <div className="modal">
        <span className="closebtn" onClick={close}>
          &#10005;
        </span>

        {view === "login" && (
          <div className="view active">
            <form className="mright" onSubmit={submitLogin}>
              <h2>Đăng nhập</h2>
              <p className="sub">Nhập số điện thoại và mật khẩu để vào tài khoản.</p>
              <label>Số điện thoại hoặc Email</label>
              <input type="text" name="identifier" placeholder="0987654321" required />
              <label>Mật khẩu</label>
              <input type="password" name="password" placeholder="Mật khẩu" required />
              {error && <p style={{ color: "#C0472E", fontSize: 12.5, marginTop: -8, marginBottom: 14 }}>{error}</p>}
              <button type="submit" className="msubmit" disabled={submitting}>
                {submitting ? "Đang đăng nhập…" : "Đăng nhập"}
              </button>
              <p className="switchline">
                Chưa có tài khoản? <a onClick={() => switchTo("register")}>Đăng ký ngay</a>
              </p>
            </form>
          </div>
        )}

        {view === "register" && (
          <div className="view active">
            <form className="mright" onSubmit={submitRegister}>
              <h2>Tạo tài khoản</h2>
              <p className="sub">Nhập thông tin để đăng ký và vào tài khoản ngay.</p>
              <label>Họ và tên *</label>
              <input type="text" name="name" placeholder="Nguyễn Văn A" required />
              <label>Số điện thoại *</label>
              <input type="text" name="phone" placeholder="0987654321" required />
              <label>Email *</label>
              <input type="email" name="email" placeholder="email@gmail.com" required />
              {error && <p style={{ color: "#C0472E", fontSize: 12.5, marginTop: -8, marginBottom: 14 }}>{error}</p>}
              <button type="submit" className="msubmit" disabled={submitting}>
                {submitting ? "Đang đăng ký…" : "Đăng ký ngay"}
              </button>
              <p className="switchline">
                Đã có tài khoản? <a onClick={() => switchTo("login")}>Đăng nhập</a>
              </p>
            </form>
          </div>
        )}

        {view === "done" && (
          <div className="view active">
            <div
              className="mright"
              style={{ maxWidth: 420, margin: "0 auto", textAlign: "center" }}
            >
              <div className="donebox">
                <h2>Cảm ơn bạn đã đăng ký!</h2>
                <p className="sub">Tài khoản đã được tạo và bạn đã đăng nhập.</p>
                {issuedPassword && (
                  <div
                    style={{
                      background: "var(--amber-s)",
                      border: "1px solid var(--amber)",
                      borderRadius: 12,
                      padding: "14px 16px",
                      margin: "16px 0",
                      textAlign: "left",
                    }}
                  >
                    <p style={{ fontSize: 12, color: "var(--amber-d)", fontWeight: 700, margin: "0 0 4px" }}>
                      MẬT KHẨU MẶC ĐỊNH
                    </p>
                    <p style={{ fontFamily: "var(--mono)", fontSize: 18, fontWeight: 700, margin: 0 }}>
                      {issuedPassword}
                    </p>
                  </div>
                )}
                <p className="sub">Vui lòng đổi mật khẩu ngay để bảo mật tài khoản.</p>
                <button
                  type="button"
                  className="msubmit"
                  onClick={() => window.location.reload()}
                >
                  Vào trang của tôi
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
