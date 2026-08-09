export default function Policy() {
  return (
    <section id="chinh-sach" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div className="policy">
          <span className="kick" style={{ color: "var(--amber)" }}>
            Chính sách
          </span>
          <h2>Đơn giản — không ràng buộc phức tạp</h2>
          <p className="lead-c">
            Không đặt cọc, không điều khoản phạt. Chỉ một điều kiện duy nhất.
          </p>
          <div className="policy-row">
            <span className="ic">💳</span>
            <p>
              Muốn xem nội dung có phí, bạn cần chuyển khoản trước — nội dung mở ngay
              sau khi xác nhận thanh toán.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
