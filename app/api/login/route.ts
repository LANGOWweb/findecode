import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { setSessionCookie } from "@/lib/session";
import { tooMany } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "unknown";

  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const { identifier, password } = parsed.data;

  // RULE-15: rate limit by IP AND by account, so rotating IPs can't brute-force one user.
  if (tooMany(`login:ip:${ip}`, 20, 60) || tooMany(`login:acct:${identifier}`, 5, 300)) {
    return NextResponse.json({ error: "Quá nhiều lần thử. Thử lại sau." }, { status: 429 });
  }

  const supabase = supabaseAdmin();
  const { data: member } = await supabase
    .from("members")
    .select("id, password_hash, is_admin")
    .or(`phone.eq.${identifier},email.eq.${identifier}`)
    .maybeSingle();

  // Always run bcrypt.compare even when no member was found, so response timing
  // doesn't reveal whether the account exists.
  const hash = member?.password_hash ?? "$2a$12$invalidsaltinvalidsaltinvalidsO";
  const ok = await bcrypt.compare(password, hash);

  if (!member || !ok) {
    return NextResponse.json({ error: "Số điện thoại/email hoặc mật khẩu không đúng." }, { status: 401 });
  }

  await setSessionCookie({ sub: member.id, isAdmin: member.is_admin });

  return NextResponse.json({ ok: true });
}
