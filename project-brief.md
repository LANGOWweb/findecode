# Project Brief — Giải mã tài chính

## Tiến độ hạ tầng (Node.js / Git / Next.js)
- Node.js v24.19.0 + npm 11.17.0 đã cài trên máy (`C:\Program Files\nodejs`).
- Đã `git init`, commit đầu tiên với danh tính tạm `HP <hp@example.com>` (local, chưa `--global` — đổi lại bằng `git config user.name/user.email` nếu muốn).
- **Đã migrate xong sang Next.js 16 (App Router) + TypeScript + Tailwind v4 thật**, thay hoàn toàn bản HTML/CSS/JS tĩnh. `npm run build` chạy sạch, đã test trực quan (desktop + mobile) — khớp 100% thiết kế cũ. Cấu trúc: `app/` (layout, page, globals.css), `components/` (Header, Hero, PackageGroups, GroupDetail, WhyChoose, Timeline, Policy, FinalCta, Footer, AuthModal + AuthModalProvider dùng React context), `lib/groups.ts` (dữ liệu 4 nhóm × 6 bài).
- Form đăng ký/đăng nhập hiện là **stub cục bộ** (chưa nối Supabase/API thật) — cần Phần B tiếp theo: Supabase project, API routes, SePay.
- **GitHub:** đã push lên `https://github.com/LANGOWweb/findecode` (nhánh `main`).
- **Vercel:** đã kết nối repo, đã deploy thành công. **URL live: https://findecode.vercel.app/** — đã kiểm tra chạy đúng, không lỗi console, popup/style khớp local. Chưa cấu hình domain riêng (đang dùng domain tạm Vercel, đúng như đã chốt ở B.2.8).
- **Supabase:** project đã tạo, schema đã chạy (`supabase/migrations/0001_init.sql`) — 5 bảng, RLS bật, seed sẵn 4 nhóm/24 bài đúng giá.
- **Backend auth thật:** `/api/register` + `/api/login` đã viết và test end-to-end thành công với DB thật (đăng ký tạo row, trùng SĐT→409, sai mật khẩu→401, đúng mật khẩu mặc định 123456789→200, rate limit chặn sau 5 lần/5 phút). Session dùng JWT trong cookie httpOnly.
- **Vercel env vars:** đã thêm đủ 4 biến qua Claude in Chrome (điều khiển trực tiếp trình duyệt thật của HV) và redeploy. **Đã test xác nhận `/api/register` chạy đúng trên bản live (200, tạo tài khoản thật)** — dữ liệu test đã xóa sạch sau khi kiểm tra.
  - *Sự cố gặp phải:* lần nhập đầu tiên, giá trị `NEXT_PUBLIC_SUPABASE_URL` bị dính thừa 1 ký tự `a` ở đầu (`ahttps://...`) do thao tác `Ctrl+A` (chọn hết) trong ô Value của form Vercel bị hiểu nhầm thành gõ chữ "a" thay vì lệnh chọn-hết. Gây lỗi `Invalid supabaseUrl` (500) trên production dù code không có lỗi gì. Đã sửa bằng cách sửa lại biến qua nút Edit → triple-click để chọn hết chữ (thay vì Ctrl+A) → gõ lại → Save → Redeploy.
- **Tài khoản admin đầu tiên:** đã tạo trong `members` (`is_admin=true`), email `phuonglanbanht@gmail.com`, đăng nhập bằng email + mật khẩu (đã gửi HV 1 lần qua chat, không lưu plaintext ở đâu khác). Số điện thoại dùng placeholder tự sinh (cột `phone` bắt buộc trong schema) — HV không cần biết/dùng số đó, đăng nhập chỉ cần email. Đã test đăng nhập thành công trên bản live. **Trang `/admin` đã xây xong** — chặn theo `session.isAdmin` (chưa đăng nhập/không phải admin → redirect về trang chủ), hiển thị danh sách thành viên (badge Admin / Chưa đổi mật khẩu), form thêm thành viên qua Gmail (tạo tài khoản mật khẩu mặc định, giống luồng B.1). Đã test end-to-end: chặn truy cập trái phép, đăng nhập xem được danh sách, thêm thành viên hoạt động, đăng xuất xóa session đúng.
- **Brevo:** đã có API key, đã viết `lib/email.ts` (email chào mừng + mật khẩu mặc định, email báo admin có đăng ký mới), đã nối vào `/api/register` và luồng admin thêm thành viên. **Test thật: gọi API đúng, nhưng tài khoản Brevo báo lỗi 403 "SMTP account is not yet activated"** — cần HV tự liên hệ Brevo (contact@brevo.com) để kích hoạt gửi email, không phải lỗi code.
- **SePay:** đã có API Token (kiểu polling qua `transactions/list`, không phải webhook HMAC). Đã viết `/api/orders/create` (tạo đơn hàng, giá lấy từ DB không tin client) + `/api/orders/check` (gọi SePay đối chiếu giao dịch, tự động đánh dấu đã thanh toán). **Test thật: xác thực SePay đúng, tạo đơn hàng đúng giá, kiểm tra trả "pending" chính xác** (chưa test được trường hợp "paid" vì cần giao dịch chuyển khoản thật). Thông tin ngân hàng hiện là **placeholder** (`lib/payment-config.ts`) — cần HV cung cấp tên NH/số TK/chủ TK thật.
- **Còn thiếu để hoàn thiện:** kích hoạt gửi email ở Brevo (HV tự làm) · điền thông tin ngân hàng thật cho SePay · trang/luồng bắt buộc đổi mật khẩu lần đầu (must_change_password chưa được enforce ở frontend) · rate limit đang dùng in-memory tạm, cần Upstash Redis mới an toàn trên Vercel serverless · **UI mua hàng thật** (nút "Mua trọn nhóm"/mua từng bài hiện chỉ mở popup đăng ký, chưa gọi `/api/orders/create` để hiển thị màn hình chuyển khoản) · thêm `BREVO_API_KEY` + `SEPAY_API_TOKEN` vào Environment Variables trên Vercel (mới chỉ có trong `.env.local`, chưa có trên bản live) + redeploy.

Tổng hợp câu trả lời phỏng vấn theo [CLAUDE.md](CLAUDE.md). Cập nhật liên tục trong quá trình phỏng vấn.

## PHẦN B — BACKEND (bắt đầu thu thập sớm, sẽ hỏi đầy đủ sau)

**Chuẩn bảo mật:** đổi từ `12-NGUYEN-TAC-BAO-MAT.md` (12 quy tắc) sang **`bao-mat-CHUAN-OWASP.md`** (21 quy tắc, chuẩn OWASP Top 10/ASVS) — file mới thay thế hoàn toàn, đã cập nhật tham chiếu trong `CLAUDE.md`.

| # | Câu hỏi | Trả lời |
|---|---|---|
| B.2.2 | Xử lý dữ liệu sau khi đăng ký qua popup | Dữ liệu vào **trang admin** + gửi **email báo có khách mới** (qua Brevo). Email nhận thông báo: *HV sẽ cung cấp sau.* |
| B.2.11 | API/công cụ nội bộ khác | Hiện tại chưa cần (ví dụ export Excel...). |
| B.2.12 | Yêu cầu bảo mật/riêng tư đặc biệt khác | Không cần — tuân thủ `bao-mat-CHUAN-OWASP.md` là đủ. |
| — | Tech stack bổ sung (đã chốt) | Thanh toán: **SePay**. Hosting: **Vercel**. Email service: **Brevo**. |
| B.2.3 | Luồng tạo tài khoản mặc định | **Xác nhận đúng luồng B.1** (điền popup/form → tự động tạo tài khoản, bắt buộc đổi mật khẩu ngay lần đăng nhập đầu). **Thay đổi so với mặc định CLAUDE.md:** KHÔNG hiển thị mật khẩu mặc định ngay trên popup (Trạng thái 2) nữa — thay vào đó **gửi qua email hoặc SMS**. **Đã chốt: ưu tiên Email, gửi qua dịch vụ email Brevo** (thay cho Gmail SMTP thô — Brevo dùng cho cả email báo admin có khách mới ở B.2.2 và email gửi mật khẩu mặc định cho thành viên mới). *Mặc định — đổi trường Email trong form popup thành bắt buộc [*] (vì mật khẩu gửi qua email), có thể chỉnh lại nếu HV muốn khác.* |
| B.2.1 | Form đăng ký "Đăng ký ngay" | **Đơn giản hóa form đăng ký** (áp dụng chung, không cần dropdown chọn gói nữa): chỉ 3 trường **Họ tên, SĐT, Email**. → Cần bỏ trường "Chọn gói" khỏi form đăng ký trong popup hiện tại để khớp. |
| B.2.10 | Giới hạn đăng ký | **Không cần** — không phải khóa học có ngày khai giảng cố định, khách vào mua bất cứ lúc nào. (Rate limit chống bot/brute-force vẫn áp dụng theo `bao-mat-CHUAN-OWASP.md` RULE-15/16, không phải giới hạn kinh doanh.) *(Lưu ý: top bar trên trang chủ hiện đang ghi "Khai giảng khóa tiếp theo sắp mở" — cần bỏ/đổi câu này cho khớp mô hình evergreen.)* |
| B.2.9 | Tài khoản Vercel & Supabase | **Đã có sẵn** — không cần hướng dẫn tạo mới. |
| B.2.8 | Domain | Dùng domain tạm của Vercel (`ten-du-an.vercel.app`) trước, chưa có domain riêng. |
| B.2.6 | Thanh toán/nâng cấp | Dùng **SePay** hỗ trợ thanh toán (xác nhận chuyển khoản tự động qua webhook, không cần admin xác nhận tay). *(Sẽ cần: tài khoản ngân hàng liên kết SePay, API key SePay khi triển khai.)* |
| B.2.5 | Trang quản trị (Admin) | **Cần.** Xem: danh sách đăng ký (registrations) + danh sách thành viên (members). Quyền truy cập: **chỉ chủ sở hữu (HV)**, không có admin phụ. Admin có thể **tự thêm thành viên mới thủ công** vào hệ thống bằng cách nhập **Gmail của thành viên đó** (tài khoản được tạo giống luồng tự động — mật khẩu mặc định gửi qua email đó). |

## PHẦN A — FRONTEND

### Nhận diện thương hiệu

| # | Câu hỏi | Trả lời |
|---|---|---|
| A.3.1 | Tên thương hiệu | **Giải mã tài chính** *(đổi từ "Tài chính GenZ")* — đã cập nhật toàn bộ trong `index.html`: title, logo alt, header, hero, footer, copyright. Tagline mono dưới logo vẫn giữ "HIỂU TIỀN · HIỂU VĨ MÔ". |
| A.3.2 | Logo | **Đã đổi (bản chốt mới nhất)** — bỏ ảnh JPG raster cũ, thay bằng **SVG inline** vẽ lại icon đồng xu $ + hoa/lá theo mẫu phẳng (flat, đơn sắc) HV gửi. Huy hiệu bo góc nền **Golden Amber `#FFBA08`**, icon silhouette **Deep Navy `#0A2472`**, dấu $ cắt trổ hiện màu amber — đồng bộ tuyệt đối với theme màu site. Áp dụng ở cả header và footer (`.logo-badge` class, 46px header / 32px footer). Ảnh JPG gốc vẫn còn trong `public/assets/logo/` nhưng không còn được tham chiếu trong `index.html`. |
| A.3.3 | Màu sắc chủ đạo | **Đã đổi theme (bản chốt mới nhất)** — thay hẳn xanh rêu + cam từ tông "Amber Night": nền tối **Deep Navy `#0A2472`** (nav/hero/footer/policy, navy đậm hơn `#071A54` cho topbar/footer), **Golden Amber `#FFBA08`** làm màu chính chủ đạo (CTA, badge, giá, số liệu nổi bật) — chữ trên nền amber dùng chính Deep Navy `#0A2472` để tương phản, gắn kết 2 màu. Subcolor bổ sung: xanh dương nhạt `#C9D6F5`/`#E4E9FB` (chữ phụ trên nền tối), xanh navy nhạt `#E7ECFA` + `#1E3A8A` (tag "Miễn phí"), vàng nhạt `#FFF3D1` + `#C98A00` (tag giá/badge phụ). Đã sửa cả các màu hardcode (không dùng biến CSS) từng bị bỏ sót ở nav, shadow, overlay. |

### Trang chủ — Header & Hero (đã chốt qua mockup)

| # | Câu hỏi | Trả lời |
|---|---|---|
| A.3.4 | Layout | Bố cục hero kiểu ảnh mẫu: nền tối `#1E4A38` phủ hoạ tiết chấm bi, eyebrow pill có chấm xanh, H1 2 dòng (dòng 2 nhấn cam), đoạn mô tả, 2 nút CTA, 2 tag nhỏ dưới CTA, dòng chữ nhỏ cuối. Header: logo thật 58×58px bo góc + chữ "Tài chính GenZ" 28px sát logo + tagline mono "HIỂU TIỀN · HIỂU VĨ MÔ", icon hamburger bên phải. |
| A.3.5 | Ảnh nền hero | Không dùng ảnh chụp — hoạ tiết chấm bi (dot pattern) trên nền `#1E4A38`. |
| A.3.6 | H1 + mô tả + CTA | H1: "Hiểu tiền. Hiểu cả **nền kinh tế.**" (dòng 2 màu cam). Mô tả: "Đa số chỉ dạy bạn quản lý tiền trong túi. Tài chính GenZ giúp bạn hiểu cả sân chơi mà đồng tiền của bạn đang nằm trong đó — bằng ngôn ngữ đời thường, ai cũng hiểu." CTA chính: "Lấy workbook miễn phí →". CTA phụ: "Xem lộ trình học". Tag dưới CTA: **"Dành cho 12–35 tuổi"** · **"Workbook miễn phí"** (workbook chỉ là quà tặng khi đăng ký, không phải toàn bộ site free). |
| A.3.7 | 4 số liệu ấn tượng | Bỏ — thay bằng 2 tag ở trên (không dùng hàng 4 số liệu mặc định của CLAUDE.md). |

### Mô hình bán hàng (bản chốt cuối — đã bỏ hẳn 3 gói khóa học cũ Miễn phí/Zoom hoặc slide/VIP Member, cả trên trang chủ lẫn trong popup)

| # | Câu hỏi | Trả lời |
|---|---|---|
| — | Thư viện bài nghiên cứu — nội dung đầy đủ 4 nhóm × 6 bài (bản chốt) | **4 nhóm theo độ tuổi**, mỗi nhóm 6 bài — 2 bài đầu (in đậm) miễn phí, 4 bài sau tính phí:<br><br>**Nhóm 1 · 12–17 tuổi · "Hiểu về tiền"**<br>**01. Tiền là gì?** — bản chất, nguồn gốc, vai trò của tiền<br>**02. Vì sao có người giàu, có người nghèo?** — thu nhập – tài sản – dòng tiền – tài sản ròng<br>03. Tiền của bạn đi đâu? — nhu cầu – mong muốn – chi tiêu – tiết kiệm<br>04. Vì sao tiền hôm nay có giá trị hơn tiền ngày mai? — lạm phát & sức mua<br>05. Lãi kép — "quả cầu tuyết" của tiền — thời gian & tái đầu tư<br>06. Tư duy tiền bạc của người trưởng thành — kiếm – giữ – bảo vệ – làm tiền sinh tiền<br><br>**Nhóm 2 · 18–25 tuổi · "Làm chủ tiền"**<br>**07. Lương 10 triệu: bạn thực sự có bao nhiêu tiền?** — thu nhập thực, thuế, bảo hiểm, dòng tiền<br>**08. Nghệ thuật quản lý tiền** — ngân sách & kiểm soát dòng tiền<br>09. Quỹ dự phòng — chiếc phao cứu sinh tài chính — nền tảng an toàn tài chính<br>10. Thẻ tín dụng, trả góp và vay tiền — lãi suất – phí – dư nợ – rủi ro nợ<br>11. 7 cái bẫy tài chính người trẻ rất dễ mắc — FOMO – tiêu dùng – đầu tư theo đám đông<br>12. Bảo vệ tiền trước khi nghĩ đến làm giàu — quản trị rủi ro & bảo hiểm<br><br>**Nhóm 3 · 26–35 tuổi · "Kiếm tiền & xây vốn"**<br>**13. Muốn giàu, trước hết phải tăng năng lực kiếm tiền** — Human Capital & tăng thu nhập<br>**14. Một nghề hay nhiều nguồn thu nhập?** — active income & passive income<br>15. Từ tiền tiết kiệm đến vốn đầu tư — biến tiền nhàn rỗi thành vốn<br>16. Đầu tư là gì? — đầu tư – đầu cơ – đánh bạc<br>17. Làm sao biết một khoản đầu tư có đáng tiền? — lợi nhuận – rủi ro – dòng tiền – giá trị<br>18. Bản đồ các kênh đầu tư — tiền gửi – trái phiếu – cổ phiếu – vàng – BĐS – quỹ – tài sản số<br><br>**Nhóm 4 · Có vốn đầu tư · "Xây tài sản & tự do tài chính"**<br>**19. Tài sản tốt là gì?** — dòng tiền, thanh khoản, đòn bẩy<br>**20. Dòng tiền vận hành nền kinh tế như thế nào?** — tiền tệ – tín dụng – dòng vốn<br>21. Ngân hàng kiếm tiền từ đâu? — tiền gửi – tín dụng – lãi suất<br>22. Fed, ngân hàng trung ương và túi tiền của bạn — chính sách tiền tệ & giá tài sản<br>23. Bao nhiêu tiền thì được gọi là "tự do tài chính"? — tài sản – dòng tiền – chi phí sống<br>24. Xây dựng "hệ thống tài chính cá nhân" của riêng bạn — chiến lược tài chính dài hạn<br><br>**Giá đã chốt** (đồng giá trong cùng 1 nhóm, tăng dần theo nhóm; mỗi nhóm còn có lựa chọn mua trọn gói rẻ hơn mua lẻ 4 bài):

| Nhóm | Giá mỗi bài trả phí (bài 3–6) | Giá mua trọn cả nhóm |
|---|---|---|
| Nhóm 1 (12–17 tuổi) | 99.000đ | 299.000đ |
| Nhóm 2 (18–25 tuổi) | 199.000đ | 599.000đ |
| Nhóm 3 (26–35 tuổi) | 499.000đ | 1.599.000đ |
| Nhóm 4 (Có vốn đầu tư) | 999.000đ | 3.499.000đ | |

### Nội dung trang khác

| # | Câu hỏi | Trả lời |
|---|---|---|
| A.3.9 | Vì sao chọn (4 lý do) | *Mặc định — có thể chỉnh sau.* ① 💡 Không lý thuyết suông — ví dụ đời thường, làm được ngay sau buổi học. ② 📊 Hiểu cả vĩ mô lẫn túi tiền — không chỉ quản chi tiêu mà hiểu vì sao giá cả, lãi suất ảnh hưởng đến bạn. ③ 📝 Workbook cầm tay — tự lập kế hoạch tài chính riêng, dùng lâu dài. ④ 🤝 Cộng đồng hỗ trợ — nhóm hỗ trợ đồng hành sau khóa học. |
| A.3.10 | Chương trình/lộ trình (5 buổi) | *Mặc định — chưa có ngày giờ cụ thể.* **B1 — Hiểu tiền của bạn đang đi đâu** (dòng tiền, ngân sách, thói quen chi tiêu). **B2 — Tiết kiệm & quỹ dự phòng** (mục tiêu tiết kiệm, quỹ khẩn cấp). **B3 — Hiểu vĩ mô đời thường** (lạm phát, lãi suất, vĩ mô). **B4 — Làm quen với đầu tư** (kênh đầu tư, rủi ro). **B5 — Dựng kế hoạch tài chính riêng** (workbook, hành động). |
| A.3.11 | Giảng viên/đội ngũ | **Không cần** — bỏ hẳn khối này khỏi trang (A.0 khối 8). |
| A.3.12 | Chính sách/cam kết | Đơn giản, không có cọc/hoàn tiền phức tạp. Chỉ 1 điều kiện: **muốn xem nội dung có phí thì phải chuyển khoản trước**. *(→ Backend B.2.6 cần hỏi: chuyển khoản thủ công admin xác nhận, hay cổng thanh toán tự động.)* |
| A.3.13 | Testimonial | HV bổ sung sau — để trống, không dựng placeholder giả. |
| A.3.14 | Liên hệ cuối trang | Giữ đủ field chuẩn (điện thoại, Zalo, email, địa chỉ) trong footer, để trống nội dung — bổ sung sau. |
| A.3.15 | Trang phụ khác | Không cần thêm ngoài các trang mặc định (login, dashboard...). |

### Popup đăng ký

| # | Câu hỏi | Trả lời |
|---|---|---|
| A.4.16 | Thời điểm hiện | Sau **5 giây** kể từ khi trang tải xong. |
| A.4.17 | Tiêu đề + tần suất | Hiện lại **mỗi ngày 1 lần**. |
| A.4 | Trạng thái mặc định của popup (đổi so với CLAUDE.md gốc) | Popup **mặc định hiện form ĐĂNG NHẬP** (SĐT/Email + mật khẩu), không phải form đăng ký. Có link "Chưa có tài khoản? Đăng ký ngay" chuyển sang form đăng ký (chỉ Họ tên/SĐT/Email) trong cùng popup. Nút "Đăng nhập" ở nav mở popup ở trạng thái đăng nhập; nút CTA "Đăng ký ngay" mở popup ở trạng thái đăng ký. **Popup không còn hiển thị thông tin gói/giá nào** — chỉ còn đúng form, gọn (đã bỏ khối 3 gói cũ khỏi cả 2 trạng thái). |

### Khu vực thành viên & Thư viện bài nghiên cứu (đã điều chỉnh khác khung mặc định CLAUDE.md)

| # | Câu hỏi | Trả lời |
|---|---|---|
| A.5 | Mô hình tổng thể | **Không có "hạng thành viên"** (không Free/VIP badge, không khối nội dung khóa theo tier). Mọi tài khoản như nhau, chỉ khác ở lịch sử mua hàng. |
| A.5 | Dashboard hiển thị | Tên tài khoản · danh sách bài/nhóm đã mua trong thư viện bài nghiên cứu · thư viện bài nghiên cứu đầy đủ (card free/khóa theo từng bài) · tải PDF/slide/bản tin cho tài khoản đã đăng nhập. |
| — | Thư viện bài nghiên cứu (tính năng cốt lõi — mô hình bán hàng duy nhất của site) | Danh sách bài nghiên cứu hiển thị dạng **card**, chia theo 4 nhóm độ tuổi (xem bảng giá ở trên). Mỗi bài: tiêu đề, mô tả ngắn, giá (2 bài đầu mỗi nhóm free, 4 bài sau tính phí, có tùy chọn mua trọn nhóm rẻ hơn). Xem bài có phí → phải thanh toán trước (qua SePay). **Mỗi bài/nhóm là 1 đơn vị mua độc lập**, không có khái niệm hạng/tier thành viên. *(Cần bảng DB: `groups`, `articles`, `article_purchases`, `group_purchases`.)* |

