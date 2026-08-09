import LogoBadge from "./LogoBadge";
import { groups } from "@/lib/groups";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <LogoBadge size={32} />
              <span>Giải mã tài chính</span>
            </div>
            <p className="desc">
              Tài chính thực chiến cho Gen Z — hiểu tiền, hiểu cả vĩ mô, bằng ngôn ngữ
              đời thường.
            </p>
          </div>
          <div>
            <h4>Thư viện</h4>
            <ul>
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>
                    Nhóm {g.index} · {g.ageLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Liên hệ</h4>
            <ul>
              <li>📞 [đang cập nhật]</li>
              <li>💬 Zalo: [đang cập nhật]</li>
              <li>✉️ [đang cập nhật]</li>
              <li>📍 [đang cập nhật]</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          © 2026 Giải mã tài chính. Nội dung mang tính giáo dục, không phải khuyến
          nghị đầu tư.
        </div>
      </div>
    </footer>
  );
}
