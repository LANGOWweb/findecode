-- Giải mã tài chính — initial schema
-- Run this once in Supabase Dashboard → SQL Editor → New query → Run.
-- Follows bao-mat-CHUAN-OWASP.md RULE-17: RLS enabled on every table.
-- No policies are added for `anon`/`authenticated` on members or purchases —
-- with RLS enabled and zero policies, Postgres denies all access to those
-- roles by default. Only the server (service_role key, which bypasses RLS)
-- may read/write them, via our own API routes.

create extension if not exists "pgcrypto";

-- ── members ─────────────────────────────────────────────────────────────
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  email text not null unique,
  password_hash text not null,
  must_change_password boolean not null default true,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
alter table members enable row level security;

-- ── groups (4 age-based content groups) ────────────────────────────────
create table if not exists groups (
  id text primary key,             -- 'nhom-1' .. 'nhom-4'
  index int not null,
  age_label text not null,
  name text not null,
  price_per_lesson numeric not null,
  bundle_price numeric not null
);
alter table groups enable row level security;
create policy "groups are publicly readable" on groups
  for select to anon, authenticated using (true);

-- ── articles (24 lessons, 6 per group) ─────────────────────────────────
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  group_id text not null references groups(id),
  position int not null,           -- 1..6 within the group
  title text not null,
  description text not null,
  is_free boolean not null,
  created_at timestamptz not null default now(),
  unique (group_id, position)
);
alter table articles enable row level security;
create policy "articles are publicly readable" on articles
  for select to anon, authenticated using (true);

-- ── article_purchases (per-lesson purchase) ────────────────────────────
create table if not exists article_purchases (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id),
  article_id uuid not null references articles(id),
  amount numeric not null,
  status text not null default 'pending', -- pending | paid | failed
  sepay_order_code text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table article_purchases enable row level security;

-- ── group_purchases (whole-group bundle purchase) ──────────────────────
create table if not exists group_purchases (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id),
  group_id text not null references groups(id),
  amount numeric not null,
  status text not null default 'pending',
  sepay_order_code text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table group_purchases enable row level security;

-- ── seed groups + articles (matches lib/groups.ts) ─────────────────────
insert into groups (id, index, age_label, name, price_per_lesson, bundle_price) values
  ('nhom-1', 1, '12–17 tuổi', 'Hiểu về tiền', 99000, 299000),
  ('nhom-2', 2, '18–25 tuổi', 'Làm chủ tiền', 199000, 599000),
  ('nhom-3', 3, '26–35 tuổi', 'Kiếm tiền & xây vốn', 499000, 1599000),
  ('nhom-4', 4, 'Có vốn đầu tư', 'Xây tài sản & tự do tài chính', 999000, 3499000)
on conflict (id) do nothing;

insert into articles (group_id, position, title, description, is_free) values
  ('nhom-1', 1, '01. Tiền là gì?', 'Hiểu bản chất, nguồn gốc và vai trò của tiền', true),
  ('nhom-1', 2, '02. Vì sao có người giàu, có người nghèo?', 'Thu nhập – tài sản – dòng tiền – tài sản ròng', true),
  ('nhom-1', 3, '03. Tiền của bạn đi đâu?', 'Nhu cầu – mong muốn – chi tiêu – tiết kiệm', false),
  ('nhom-1', 4, '04. Vì sao tiền hôm nay có giá trị hơn tiền ngày mai?', 'Lạm phát & sức mua', false),
  ('nhom-1', 5, '05. Lãi kép — "quả cầu tuyết" của tiền', 'Thời gian & tái đầu tư', false),
  ('nhom-1', 6, '06. Tư duy tiền bạc của người trưởng thành', 'Kiếm – giữ – bảo vệ – làm tiền sinh tiền', false),

  ('nhom-2', 1, '07. Lương 10 triệu: bạn thực sự có bao nhiêu tiền?', 'Thu nhập thực, thuế, bảo hiểm, dòng tiền', true),
  ('nhom-2', 2, '08. Nghệ thuật quản lý tiền', 'Ngân sách & kiểm soát dòng tiền', true),
  ('nhom-2', 3, '09. Quỹ dự phòng — chiếc phao cứu sinh tài chính', 'Nền tảng an toàn tài chính', false),
  ('nhom-2', 4, '10. Thẻ tín dụng, trả góp và vay tiền', 'Lãi suất – phí – dư nợ – rủi ro nợ', false),
  ('nhom-2', 5, '11. 7 cái bẫy tài chính người trẻ rất dễ mắc', 'FOMO – tiêu dùng – đầu tư theo đám đông', false),
  ('nhom-2', 6, '12. Bảo vệ tiền trước khi nghĩ đến làm giàu', 'Quản trị rủi ro & bảo hiểm', false),

  ('nhom-3', 1, '13. Muốn giàu, trước hết phải tăng năng lực kiếm tiền', 'Human Capital & tăng thu nhập', true),
  ('nhom-3', 2, '14. Một nghề hay nhiều nguồn thu nhập?', 'Active income & passive income', true),
  ('nhom-3', 3, '15. Từ tiền tiết kiệm đến vốn đầu tư', 'Biến tiền nhàn rỗi thành vốn', false),
  ('nhom-3', 4, '16. Đầu tư là gì?', 'Đầu tư – đầu cơ – đánh bạc', false),
  ('nhom-3', 5, '17. Làm sao biết một khoản đầu tư có đáng tiền?', 'Lợi nhuận – rủi ro – dòng tiền – giá trị', false),
  ('nhom-3', 6, '18. Bản đồ các kênh đầu tư', 'Tiền gửi – trái phiếu – cổ phiếu – vàng – BĐS – quỹ – tài sản số', false),

  ('nhom-4', 1, '19. Tài sản tốt là gì?', 'Dòng tiền, thanh khoản, đòn bẩy', true),
  ('nhom-4', 2, '20. Dòng tiền vận hành nền kinh tế như thế nào?', 'Tiền tệ – tín dụng – dòng vốn', true),
  ('nhom-4', 3, '21. Ngân hàng kiếm tiền từ đâu?', 'Tiền gửi – tín dụng – lãi suất', false),
  ('nhom-4', 4, '22. Fed, ngân hàng trung ương và túi tiền của bạn', 'Chính sách tiền tệ & giá tài sản', false),
  ('nhom-4', 5, '23. Bao nhiêu tiền thì được gọi là "tự do tài chính"?', 'Tài sản – dòng tiền – chi phí sống', false),
  ('nhom-4', 6, '24. Xây dựng "hệ thống tài chính cá nhân" của riêng bạn', 'Chiến lược tài chính dài hạn', false)
on conflict (group_id, position) do nothing;
