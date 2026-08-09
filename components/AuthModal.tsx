"use client";

import { useAuthModal } from "./AuthModalProvider";

export default function AuthModal() {
  const { view, close, setView } = useAuthModal();

  if (view === "closed") return null;

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) close();
  }

  function submitLogin(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to /api/login once backend is ready
    close();
  }

  function submitRegister(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to /api/register once backend is ready
    setView("done");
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
              <input type="text" placeholder="0987654321" required />
              <label>Mật khẩu</label>
              <input type="password" placeholder="Mật khẩu" required />
              <button type="submit" className="msubmit">
                Đăng nhập
              </button>
              <p className="switchline">
                Chưa có tài khoản?{" "}
                <a onClick={() => setView("register")}>Đăng ký ngay</a>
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
              <input type="text" placeholder="Nguyễn Văn A" required />
              <label>Số điện thoại *</label>
              <input type="text" placeholder="0987654321" required />
              <label>Email *</label>
              <input type="email" placeholder="email@gmail.com" required />
              <button type="submit" className="msubmit">
                Đăng ký ngay
              </button>
              <p className="switchline">
                Đã có tài khoản? <a onClick={() => setView("login")}>Đăng nhập</a>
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
                <p className="sub">
                  Tài khoản đăng nhập là số điện thoại vừa nhập. Mật khẩu mặc định sẽ
                  được gửi ngay sau — vui lòng đăng nhập và đổi mật khẩu ngay để bảo
                  mật tài khoản.
                </p>
                <button type="button" className="msubmit" onClick={close}>
                  Đóng, để sau
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
