import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabase/server";
import { findMatchingTransaction } from "@/lib/sepay";
import { tooMany } from "@/lib/rate-limit";

const bodySchema = z.object({ orderCode: z.string().min(1) });

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Vui lòng đăng nhập trước." }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const { orderCode } = parsed.data;

  // Checking status is cheap for us but each call hits SePay's API — rate limit per account.
  if (tooMany(`order-check:${session.sub}`, 20, 60)) {
    return NextResponse.json({ error: "Kiểm tra quá nhanh, thử lại sau ít giây." }, { status: 429 });
  }

  const supabase = supabaseAdmin();

  const [{ data: articleOrder }, { data: groupOrder }] = await Promise.all([
    supabase
      .from("article_purchases")
      .select("id, amount, status, member_id")
      .eq("sepay_order_code", orderCode)
      .maybeSingle(),
    supabase
      .from("group_purchases")
      .select("id, amount, status, member_id")
      .eq("sepay_order_code", orderCode)
      .maybeSingle(),
  ]);

  const order = articleOrder ?? groupOrder;
  const table = articleOrder ? "article_purchases" : "group_purchases";
  if (!order) return NextResponse.json({ error: "Không tìm thấy đơn hàng." }, { status: 404 });
  if (order.member_id !== session.sub) return NextResponse.json({ error: "Không có quyền." }, { status: 403 });

  if (order.status === "paid") {
    return NextResponse.json({ status: "paid" });
  }

  const match = await findMatchingTransaction(orderCode, Number(order.amount));
  if (!match) {
    return NextResponse.json({ status: "pending" });
  }

  await supabase
    .from(table)
    .update({ status: "paid", paid_at: new Date().toISOString() })
    .eq("id", order.id);

  return NextResponse.json({ status: "paid" });
}
