import { groups } from "@/lib/groups";

export default function PackageGroups() {
  return (
    <section id="goi">
      <div className="wrap">
        <h2>Học theo đúng giai đoạn tài chính của bạn</h2>
        <div className="pkg-grid pkg-grid-4" style={{ marginTop: 36 }}>
          {groups.map((g) => (
            <div key={g.id} className={`pcard${g.featured ? " feat" : ""}`}>
              {g.featured && <span className="fbadge">Phổ biến nhất</span>}
              <span className={`gdot ${g.dotClass}`}></span>
              <p className="name">
                Nhóm {g.index} · {g.ageLabel}
              </p>
              <p className="desc" style={{ marginBottom: 14 }}>
                {g.name}
              </p>
              <p className="desc">2 bài đầu miễn phí, 4 bài sau mở dần</p>
              <a className="go" href={`#${g.id}`}>
                Khám phá nhóm {g.index} &darr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
