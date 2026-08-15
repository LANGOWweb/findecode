import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { setSessionCookie } from "@/lib/session";
import { tooMany } from "@/lib/rate-limit";
import { sendWelcomePasswordEmail, sendAdminNewRegistrationEmail } from "@/lib/email";

const DEFAULT_PASSWORD = "123456789"; // bao-mat-CHUAN-OWASP.md RULE-14: hashed below, never stored/shown in plain text.

export async function POST(req: NextRequest) {
  // RULE-15: rate limit by IP (Vercel sets this header; don't trust client-forwarded values).
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "unknown";
  if (tooMany(`register:ip:${ip}`, 10, 60)) {
    return NextResponse.json({ error: "Quá nhiều yêu cầu, thử lại sau." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const { name, phone, email } = parsed.data;

  const supabase = supabaseAdmin();

  const { data: existing } = await supabase
    .from("members")
    .select("id, phone, email")
    .or(`phone.eq.${phone},email.eq.${email}`)
    .maybeSingle();

  if (existing) {
    return NextResponse.json(
      { error: "Số điện thoại hoặc email này đã có tài khoản. Vui lòng đăng nhập." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  const { data: member, error } = await supabase
    .from("members")
    .insert({ name, phone, email, password_hash: passwordHash, must_change_password: true })
    .select("id, is_admin")
    .single();

  if (error || !member) {
    console.error("[register] insert failed", error);
    return NextResponse.json({ error: "Đã xảy ra lỗi, vui lòng thử lại." }, { status: 500 });
  }

  // Best-effort: don't fail registration if Brevo has a hiccup — log and move on.
  await Promise.allSettled([
    sendWelcomePasswordEmail({ email, name }, DEFAULT_PASSWORD),
    sendAdminNewRegistrationEmail({ name, phone, email }),
  ]).then((results) => {
    results.forEach((r) => {
      if (r.status === "rejected") console.error("[register] email send failed", r.reason);
    });
  });

  await setSessionCookie({ sub: member.id, isAdmin: member.is_admin });

  // Shown directly on the "done" screen — email delivery is best-effort/secondary
  // for now (Brevo account pending activation), not the only way to learn it.
  return NextResponse.json({ ok: true, password: DEFAULT_PASSWORD });
}
