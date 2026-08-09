const steps = [
  {
    n: "01",
    title: "Hiểu tiền của bạn đang đi đâu",
    desc: 'Thói quen chi tiêu, dòng tiền cá nhân, phân biệt "cần" và "muốn".',
    tags: ["Dòng tiền", "Ngân sách", "Thói quen chi tiêu"],
  },
  {
    n: "02",
    title: "Tiết kiệm & quỹ dự phòng",
    desc: "Thiết lập mục tiêu tiết kiệm, xây quỹ khẩn cấp.",
    tags: ["Tiết kiệm", "Quỹ dự phòng", "Mục tiêu tài chính"],
  },
  {
    n: "03",
    title: "Hiểu vĩ mô đời thường",
    desc: "Lạm phát, lãi suất, tỷ giá ảnh hưởng túi tiền thế nào.",
    tags: ["Lạm phát", "Lãi suất", "Vĩ mô"],
  },
  {
    n: "04",
    title: "Làm quen với đầu tư",
    desc: "Các kênh đầu tư cơ bản, rủi ro, cách bắt đầu an toàn.",
    tags: ["Đầu tư", "Rủi ro", "Kênh tài sản"],
  },
  {
    n: "05",
    title: "Dựng kế hoạch tài chính của riêng bạn",
    desc: "Tổng hợp thành workbook cá nhân, bước hành động tiếp theo.",
    tags: ["Kế hoạch tài chính", "Workbook", "Hành động"],
  },
];

export default function Timeline() {
  return (
    <section id="chuong-trinh">
      <div className="wrap">
        <span className="kick">Nội dung khóa học</span>
        <h2>5 buổi thay đổi cách bạn nhìn về tiền</h2>
        <div className="timeline">
          {steps.map((s, i) => (
            <div
              className="tstep"
              key={s.n}
              style={i === steps.length - 1 ? { borderBottom: "none" } : undefined}
            >
              <span className="n">{s.n}</span>
              <div>
                <b>{s.title}</b>
                <p>{s.desc}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
