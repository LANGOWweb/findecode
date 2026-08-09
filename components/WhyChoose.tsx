const reasons = [
  {
    icon: "💡",
    title: "Không lý thuyết suông",
    desc: "Ví dụ đời thường, làm được ngay sau buổi học.",
  },
  {
    icon: "📊",
    title: "Hiểu cả vĩ mô lẫn túi tiền",
    desc: "Không chỉ quản chi tiêu, mà hiểu vì sao giá cả, lãi suất ảnh hưởng đến bạn.",
  },
  {
    icon: "📝",
    title: "Workbook cầm tay",
    desc: "Tự lập kế hoạch tài chính riêng, dùng được lâu dài.",
  },
  {
    icon: "🤝",
    title: "Cộng đồng hỗ trợ",
    desc: "Nhóm hỗ trợ đồng hành cùng bạn sau khóa học.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="vi-sao"
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <span className="kick">Vì sao chọn Giải mã tài chính</span>
        <h2>Không lý thuyết suông</h2>
        <div className="why">
          {reasons.map((r) => (
            <div className="wcard" key={r.title}>
              <div className="ic">{r.icon}</div>
              <b>{r.title}</b>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
