import LogoBadge from "./LogoBadge";
import AuthTrigger from "./AuthTrigger";

export default function Header() {
  return (
    <>
      <div className="topbar">
        🎓 Học mọi lúc, không giới hạn ngày khai giảng · Hotline/Zalo: [đang cập nhật]
      </div>

      <div className="nav">
        <div className="nav-in">
          <div className="brand">
            <LogoBadge size={46} />
            <div>
              <div className="name">Giải mã tài chính</div>
              <div className="tag">HIỂU TIỀN &middot; HIỂU VĨ MÔ</div>
            </div>
          </div>
          <div className="navlinks">
            <a href="#goi">Gói học</a>
            <a href="#vi-sao">Vì sao chọn</a>
            <a href="#chuong-trinh">Chương trình</a>
            <a href="#chinh-sach">Chính sách</a>
          </div>
          <div className="navcta">
            <AuthTrigger view="login" className="login">
              Đăng nhập
            </AuthTrigger>
            <AuthTrigger view="register" className="btn btn-amber">
              Đăng ký ngay
            </AuthTrigger>
          </div>
        </div>
      </div>
    </>
  );
}
