import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabase/server";
import AddMemberForm from "@/components/admin/AddMemberForm";
import { adminLogout } from "./actions";

export const metadata = { title: "Quản trị — Giải mã tài chính" };

export default async function AdminPage() {
  const session = await getSession();
  if (!session?.isAdmin) {
    redirect("/");
  }

  const supabase = supabaseAdmin();
  const { data: members, error } = await supabase
    .from("members")
    .select("id, name, phone, email, must_change_password, is_admin, created_at")
    .order("created_at", { ascending: false });

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px", fontFamily: "var(--sans)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Trang quản trị</h1>
          <p style={{ color: "var(--soft)", fontSize: 13.5, margin: "4px 0 0" }}>
            Giải mã tài chính — danh sách thành viên/đăng ký
          </p>
        </div>
        <form action={adminLogout}>
          <button
            type="submit"
            style={{
              border: "1px solid var(--line)",
              background: "transparent",
              borderRadius: 10,
              padding: "9px 16px",
              fontSize: 13.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Đăng xuất
          </button>
        </form>
      </div>

      <section
        style={{
          background: "var(--paper)",
          border: "1px solid var(--line)",
          borderRadius: 14,
          padding: 20,
          marginBottom: 28,
        }}
      >
        <h2 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px", textAlign: "left" }}>
          Thêm thành viên qua Gmail
        </h2>
        <AddMemberForm />
      </section>

      <section>
        <h2 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px", textAlign: "left" }}>
          Thành viên ({members?.length ?? 0})
        </h2>
        {error && <p style={{ color: "#C0472E", fontSize: 13.5 }}>Không tải được danh sách.</p>}
        <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 14 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--paper)", textAlign: "left" }}>
                <th style={th}>Tên</th>
                <th style={th}>SĐT</th>
                <th style={th}>Email</th>
                <th style={th}>Trạng thái</th>
                <th style={th}>Tạo lúc</th>
              </tr>
            </thead>
            <tbody>
              {(members ?? []).map((m) => (
                <tr key={m.id} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={td}>{m.name}</td>
                  <td style={td}>{m.phone}</td>
                  <td style={td}>{m.email}</td>
                  <td style={td}>
                    {m.is_admin && <span style={badge}>Admin</span>}
                    {m.must_change_password && (
                      <span style={{ ...badge, background: "var(--amber-s)", color: "var(--amber-d)" }}>
                        Chưa đổi mật khẩu
                      </span>
                    )}
                  </td>
                  <td style={td}>{new Date(m.created_at).toLocaleString("vi-VN")}</td>
                </tr>
              ))}
              {(members ?? []).length === 0 && (
                <tr>
                  <td style={td} colSpan={5}>
                    Chưa có thành viên nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const th: React.CSSProperties = { padding: "10px 14px", fontSize: 12, color: "var(--soft)", fontWeight: 700 };
const td: React.CSSProperties = { padding: "10px 14px", verticalAlign: "top" };
const badge: React.CSSProperties = {
  display: "inline-block",
  background: "var(--mint-s)",
  color: "var(--navy-d)",
  fontSize: 11,
  fontWeight: 700,
  padding: "3px 9px",
  borderRadius: 100,
  marginRight: 6,
};
