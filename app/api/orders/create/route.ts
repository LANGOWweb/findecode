import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/session";
import { supabaseAdmin } from "@/lib/supabase/server";
import { generateOrderCode } from "@/lib/sepay";
import { BANK_INFO } from "@/lib/payment-config";

const bodySchema = z.object({
  kind: z.enum(["article", "group"]),
  id: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Vui lòng đăng nhập trước." }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const { kind, id } = parsed.data;
  const supabase = supabaseAdmin();
  const orderCode = generateOrderCode();

  if (kind === "article") {
    const { data: article } = await supabase
      .from("articles")
      .select("id, is_free, group_id, groups(price_per_lesson)")
      .eq("id", id)
      .maybeSingle();
    if (!article) return NextResponse.json({ error: "Không tìm thấy bài học." }, { status: 404 });
    if (article.is_free) return NextResponse.json({ error: "Bài này miễn phí, không cần mua." }, { status: 400 });

    const price = Number((article.groups as unknown as { price_per_lesson: number })?.price_per_lesson ?? 0);
    const { data: order, error } = await supabase
      .from("article_purchases")
      .insert({ member_id: session.sub, article_id: id, amount: price, sepay_order_code: orderCode })
      .select("id")
      .single();
    if (error || !order) return NextResponse.json({ error: "Không tạo được đơn hàng." }, { status: 500 });

    return NextResponse.json({ orderCode, amount: price, bank: BANK_INFO });
  }

  const { data: group } = await supabase.from("groups").select("id, bundle_price").eq("id", id).maybeSingle();
  if (!group) return NextResponse.json({ error: "Không tìm thấy nhóm." }, { status: 404 });

  const price = Number(group.bundle_price);
  const { data: order, error } = await supabase
    .from("group_purchases")
    .insert({ member_id: session.sub, group_id: id, amount: price, sepay_order_code: orderCode })
    .select("id")
    .single();
  if (error || !order) return NextResponse.json({ error: "Không tạo được đơn hàng." }, { status: 500 });

  return NextResponse.json({ orderCode, amount: price, bank: BANK_INFO });
}
