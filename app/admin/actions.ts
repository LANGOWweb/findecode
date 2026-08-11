"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { getSession, clearSessionCookie } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendWelcomePasswordEmail } from "@/lib/email";

const emailSchema = z.string().trim().toLowerCase().email();
const DEFAULT_PASSWORD = "123456789";

export async function addMemberByEmail(formData: FormData) {
  const session = await getSession();
  if (!session?.isAdmin) {
    return { error: "Không có quyền." };
  }

  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) {
    return { error: "Email không đúng định dạng." };
  }
  const email = parsed.data;

  const supabase = supabaseAdmin();
  const { data: existing } = await supabase
    .from("members")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (existing) {
    return { error: "Email này đã có tài khoản." };
  }

  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 12);
  const placeholderPhone = "0" + Date.now().toString().slice(-9);

  const { error } = await supabase.from("members").insert({
    name: "Thành viên mới",
    phone: placeholderPhone,
    email,
    password_hash: passwordHash,
    must_change_password: true,
  });

  if (error) {
    console.error("[admin addMemberByEmail]", error);
    return { error: "Đã xảy ra lỗi, vui lòng thử lại." };
  }

  await sendWelcomePasswordEmail({ email, name: "bạn" }, DEFAULT_PASSWORD).catch((e) =>
    console.error("[admin addMemberByEmail] email failed", e)
  );

  revalidatePath("/admin");
  return { ok: true };
}

export async function adminLogout() {
  await clearSessionCookie();
  revalidatePath("/admin");
}
