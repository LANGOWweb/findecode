import AuthTrigger from "./AuthTrigger";

export default function Hero() {
  return (
    <section className="hero" style={{ paddingTop: 60 }}>
      <div className="hero-in">
        <span className="eyebrow">
          <span className="d"></span>TÀI CHÍNH THÔNG MINH CHO NGƯỜI TRẺ
        </span>
        <h1>
          Hiểu tiền.
          <br />
          Hiểu cả <em>nền kinh tế.</em>
        </h1>
        <p className="lead">
          Đa số chỉ dạy bạn quản lý tiền trong túi. Giải mã tài chính giúp bạn hiểu cả
          sân chơi mà đồng tiền của bạn đang nằm trong đó — bằng ngôn ngữ đời thường,
          ai cũng hiểu.
        </p>
        <div className="hero-cta">
          <AuthTrigger view="register" className="btn btn-amber">
            Lấy workbook miễn phí &rarr;
          </AuthTrigger>
          <a className="btn btn-ghost" href="#chuong-trinh">
            Xem lộ trình học
          </a>
        </div>
        <div className="hero-tags">
          <span>
            Dành cho <b>12&ndash;35 tuổi</b>
          </span>
          <span>
            Workbook <b>miễn phí</b>
          </span>
        </div>
      </div>
    </section>
  );
}
