import { groups } from "@/lib/groups";
import AuthTrigger from "./AuthTrigger";

export default function GroupDetail() {
  return (
    <section id="noi-dung-nhom" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <span className="kick">Chi tiết nội dung</span>
        <h2>24 bài, chia theo 4 giai đoạn tài chính</h2>

        {groups.map((g) => (
          <div key={g.id}>
            <div className="grouphead" id={g.id}>
              <span className={`gdot ${g.dotClass}`}></span>
              <h3>
                Nhóm {g.index} · {g.ageLabel} · {g.name}
              </h3>
            </div>
            <div className="lesson-grid">
              {g.lessons.map((l) => (
                <div className="lbox" key={l.title}>
                  <span className={`ltag ${l.free ? "free" : "paid"}`}>
                    {l.free ? "Miễn phí" : g.pricePerLesson}
                  </span>
                  <b>{l.title}</b>
                  <p>{l.desc}</p>
                </div>
              ))}
            </div>
            <div className="groupcta">
              <AuthTrigger view="register" className="go">
                Mua trọn Nhóm {g.index} — {g.bundlePrice}
              </AuthTrigger>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
