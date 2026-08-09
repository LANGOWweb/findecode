import AuthTrigger from "./AuthTrigger";

export default function FinalCta() {
  return (
    <section className="finalcta">
      <div className="narrow center">
        <span className="kick" style={{ color: "var(--amber)" }}>
          Bắt đầu ngay
        </span>
        <h2>Sẵn sàng hiểu tiền của chính mình?</h2>
        <p className="lead-c">
          Đăng ký miễn phí, nâng cấp bất cứ lúc nào khi bạn cần đi sâu hơn.
        </p>
        <div className="finalcta-row">
          <AuthTrigger view="register" className="btn btn-amber">
            Đăng ký miễn phí
          </AuthTrigger>
          <a className="btn btn-ghost" href="#goi">
            Xem lại các gói
          </a>
        </div>
      </div>
    </section>
  );
}
