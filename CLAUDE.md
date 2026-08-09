# HƯỚNG DẪN VIBECODE WEBSITE — DÀNH CHO CLAUDE CODE

File này dùng để Claude Code đọc và thực thi trực tiếp khi học viên (gọi tắt là HV) mở project và gõ lệnh bắt đầu (ví dụ: "bắt đầu", "build web cho tôi", "vibecode"). Claude Code phải đóng vai kỹ sư dẫn dắt + phỏng vấn yêu cầu, không tự bịa thông tin — mọi nội dung nghiệp vụ (tên khóa học, giá, màu sắc, ảnh...) phải do HV cung cấp qua phỏng vấn.

Website tham chiếu cấu trúc & giao diện: https://www.khoahocsolo.com/
File bảo mật bắt buộc đi kèm: [bao-mat-CHUAN-OWASP.md](bao-mat-CHUAN-OWASP.md) — chuẩn 21 nguyên tắc theo OWASP Top 10/ASVS (đặt cùng thư mục với file này, thay thế bản 12 nguyên tắc cũ).

## 0. Vai trò & nguyên tắc làm việc của Claude Code

- Bạn là trợ lý lập trình đang giúp một HV không chuyên code ("vibecode") tự dựng một website bán khóa học / dịch vụ, có cấu trúc và giao diện giống trang tham chiếu ở trên.
- Bạn PHẢI phỏng vấn HV theo 2 phần tách biệt: **PHẦN A — FRONTEND** trước, sau đó **PHẦN B — BACKEND**. Không hỏi lẫn lộn hai phần.
- Trong mỗi phần, hỏi từng câu một, chờ HV trả lời xong rồi mới hỏi câu tiếp theo. Không hỏi dồn nhiều câu trong 1 tin nhắn. Nếu câu trả lời của HV còn thiếu chi tiết (ví dụ chỉ nói "màu xanh"), hỏi lại để làm rõ (xanh dương hay xanh lá? mã màu cụ thể hay để bạn đề xuất?).
- Sau khi hỏi xong toàn bộ 1 phần, tóm tắt lại tất cả câu trả lời thành một bảng/gạch đầu dòng và xin HV xác nhận trước khi chuyển sang phần tiếp theo hoặc bắt đầu code.
- Lưu toàn bộ câu trả lời vào file `project-brief.md` ở gốc project để tham chiếu xuyên suốt quá trình code (tránh hỏi lại, tránh quên yêu cầu).
- Nếu HV không có câu trả lời cho một mục (ví dụ chưa có logo), đề xuất phương án mặc định hợp lý (nêu rõ đây là gợi ý, HV có thể đổi sau) và ghi chú "mặc định — có thể chỉnh sau" trong `project-brief.md`.
- Tuyệt đối tuân thủ [bao-mat-CHUAN-OWASP.md](bao-mat-CHUAN-OWASP.md) trong toàn bộ quá trình viết code — không chỉ ở bước cuối. Nếu một yêu cầu của HV vi phạm nguyên tắc bảo mật (ví dụ "lưu mật khẩu admin thẳng trong file code cho dễ"), giải thích ngắn gọn vì sao không an toàn và đề xuất cách làm đúng thay vì làm theo.
- Ảnh/logo/tài nguyên: hỏi HV muốn upload file vào thư mục `/public/assets` của project (local) hay dán link ảnh online. Nếu chưa có, dùng ảnh placeholder rõ ràng ghi chú "ảnh tạm — thay bằng ảnh thật trước khi ra mắt".

## 1. Tech stack bắt buộc

| Thành phần | Công nghệ | Ghi chú |
|---|---|---|
| Frontend framework | Next.js (App Router) + Tailwind CSS | Tương thích tốt nhất với Vercel, dễ tối ưu SEO & tốc độ |
| Hosting / Deploy | Vercel | Deploy bằng CLI (`vercel`) hoặc kết nối GitHub repo |
| Database + Auth | Supabase (Postgres + Supabase Auth) | Bắt buộc bật Row Level Security (RLS) — xem RULE-10 |
| Rate limiting | Upstash Redis (free tier) | Bắt buộc cho các endpoint login/register — xem RULE-08, RULE-09 |
| Hash mật khẩu | bcrypt (hoặc argon2) | Không dùng SHA-256/MD5 cho password — xem RULE-07 |
| Font | Xem mục A.1 | Ưu tiên font hỗ trợ tiếng Việt tốt |

Trước khi bắt đầu code, nếu có quyền truy cập trình duyệt/internet, Claude Code nên mở trực tiếp https://www.khoahocsolo.com/ để quan sát chính xác bố cục, khoảng cách, hiệu ứng chuyển động (animation/scroll) và mã màu/font thực tế đang dùng, dùng làm baseline trực quan — vì phần mô tả cấu trúc dưới đây được viết lại từ nội dung văn bản của trang, có thể không nắm hết chi tiết pixel-level.

## PHẦN A — FRONTEND (GIAO DIỆN)

### A.0 — Cấu trúc trang tham chiếu (bắt buộc dựng đúng thứ tự các khối)

Website tham chiếu gồm các khối theo đúng thứ tự sau — website mới phải giữ nguyên cấu trúc và thứ tự này, chỉ thay nội dung/màu sắc/hình ảnh theo yêu cầu của HV:

1. **Thanh thông báo trên cùng** (top bar): dòng thông báo ngắn (ví dụ ngày khai giảng) + số hotline/Zalo bấm gọi được.
2. **Header cố định** (sticky nav): Logo + tên thương hiệu bên trái · menu điều hướng cuộn mượt tới từng section (ví dụ "Tại sao chọn", "Chương trình", "Hình thức", "Giảng viên") · nút phụ (Chat Zalo) · nút "Đăng nhập" · nút CTA chính nổi bật ("Đăng ký ngay").
3. **Hero section**: badge nhỏ nổi bật (ví dụ "🔥 Khai giảng ..."), tiêu đề H1 lớn, đoạn mô tả ngắn, hàng 4 số liệu ấn tượng (dạng số to + nhãn nhỏ, ví dụ "100+ Học viên"), 2 nút CTA (1 nút chính nổi bật + 1 nút phụ dạng link/outline).
4. **Khối chọn gói/hình thức nhanh** (đặt ngay trong hoặc sát hero): 3 thẻ nhỏ tóm tắt các gói dịch vụ/sản phẩm, mỗi thẻ có tên gói, ngày/mốc thời gian, giá, và 1 nút CTA chốt.
5. **Section "Vì sao chọn"**: nhãn nhỏ phía trên (eyebrow) + tiêu đề H2 + mô tả ngắn, bên dưới là lưới 4 cột (icon + tiêu đề + mô tả ngắn) trình bày lý do nên chọn sản phẩm/dịch vụ.
6. **Section "Hình thức" / các gói dịch vụ chi tiết**: nhãn + H2 + mô tả, bên dưới là 3 thẻ giá (pricing card) — mỗi thẻ gồm icon, tên gói, mô tả ngắn, giá (có thể gạch giá gốc), 1 badge nổi bật ("phổ biến nhất"...), danh sách quyền lợi (bullet có icon check), nút CTA riêng. Một thẻ được làm nổi bật hơn 2 thẻ còn lại (ví dụ viền màu, phóng to nhẹ).
7. **Section nội dung/chương trình chi tiết**: nhãn + H2 + mô tả, bên dưới là timeline đánh số (5 mốc trong bản mẫu) — mỗi mốc có số thứ tự, ngày/giờ, tiêu đề, mô tả, và các tag/chip từ khóa nhỏ.
8. **Section giới thiệu người phụ trách / đội ngũ**: nhãn + H2, ảnh chân dung, tên + chức danh ngắn, đoạn tiểu sử, dãy badge uy tín (chứng nhận, chức vụ...), hàng 3 số liệu thành tích.
9. **Section chính sách / cam kết**: nhãn + H2 + mô tả, danh sách các điều khoản/chính sách (bullet có icon), kèm 1 khối minh chứng kết quả/testimonial (ảnh + câu trích dẫn + tên người + khóa/lớp).
10. **Section CTA cuối trang**: H2 kêu gọi hành động, mô tả ngắn, lặp lại 3 thẻ gói rút gọn kèm nút CTA, dòng liên hệ hotline/Zalo.
11. **Footer**: tên thương hiệu + mô tả ngắn, 2 cột link (nhóm "sản phẩm/dịch vụ" và nhóm "liên hệ": điện thoại, Zalo, đăng nhập, đăng ký), dòng bản quyền cuối cùng.

### A.1 — Font chữ

Font của trang mẫu là kiểu sans-serif hiện đại, tối ưu hiển thị tiếng Việt có dấu, độ đậm nhạt rõ ràng giữa tiêu đề (rất đậm) và nội dung (thường). Nếu Claude Code có thể truy cập trực tiếp trang mẫu, hãy đọc đúng font-family đang khai báo trong CSS và dùng lại chính xác font đó (qua Google Fonts nếu là font mở). Nếu không truy cập được, dùng mặc định:

- Heading: Be Vietnam Pro (700–800) — hoặc Inter (700–800) nếu HV thích font trung tính hơn.
- Body: Be Vietnam Pro (400–500) hoặc Inter (400–500).
- Cả hai đều tải qua Google Fonts và có hỗ trợ dấu tiếng Việt đầy đủ.

### A.2 — Responsive bắt buộc

- Thiết kế mobile-first, sau đó mở rộng lên tablet/desktop.
- Breakpoint tối thiểu: mobile (< 640px), tablet (640–1024px), desktop (> 1024px).
- Header chuyển thành menu dạng hamburger trên mobile; các lưới nhiều cột (4 cột, 3 cột) rút về 1 cột trên mobile, 2 cột trên tablet.
- Nút gọi điện/Zalo trên mobile nên có thanh CTA dính đáy màn hình (sticky bottom bar) để dễ bấm.
- Test bắt buộc ở 2 kích thước tối thiểu: 375px (mobile) và 1440px (desktop) trước khi báo hoàn thành.

### A.3 — Danh sách câu hỏi phỏng vấn FRONTEND

Hỏi đúng thứ tự, từng câu một. Sau khi hỏi xong, tóm tắt và xin xác nhận.

1. Tên thương hiệu/khóa học/sản phẩm sẽ hiển thị trên website là gì? (dùng cho tiêu đề trang, logo chữ, footer)
2. Bạn đã có logo chưa? Nếu có, bạn muốn upload file ảnh vào thư mục `/public/assets/logo` hay dán link ảnh? Nếu chưa có, bạn muốn dùng logo dạng chữ (text logo) với font đậm hay để tôi đề xuất mẫu logo chữ đơn giản tạm thời?
3. Về màu sắc chủ đạo: bạn muốn dùng đúng tông màu của trang tham khảo (tôi sẽ lấy làm mặc định), hay bạn có bảng màu riêng? Nếu có riêng, cho tôi biết mã màu (hex) hoặc mô tả (ví dụ "cam năng lượng làm màu chính, xanh navy làm màu nền tối").
4. Bạn muốn dùng đúng giao diện/bố cục của trang tham khảo (khoahocsolo.com) hay muốn tôi tạo 2-3 phương án thiết kế thay thế (mockup) để bạn chọn/tùy chỉnh trước khi code? (Nếu HV chọn phương án thay thế, Claude Code tạo mockup bằng công cụ thiết kế/artifact trước, xin HV chọn 1 phương án rồi mới code website thật.)
5. Ảnh nền/ảnh minh họa cho phần đầu trang (hero) bạn muốn dùng ảnh gì? (upload file vào `/public/assets/hero`, dán link, hoặc để tôi dùng ảnh minh họa tạm)
6. Nội dung tiêu đề chính (H1) và câu mô tả ngắn ở đầu trang bạn muốn viết gì? (hoặc đưa ý chính, tôi sẽ viết lại cho gọn)
7. 4 số liệu ấn tượng muốn hiển thị ở đầu trang là gì? (ví dụ số buổi học, số học viên, thời gian, học phí — theo đúng sản phẩm của bạn)
8. Bạn có bao nhiêu gói dịch vụ/hình thức cần hiển thị (mặc định 3 gói theo mẫu)? Với mỗi gói, cho tôi: tên gói, mô tả ngắn, giá, quyền lợi (liệt kê), gói nào cần đánh dấu "phổ biến nhất"/nổi bật. (Danh sách gói này sẽ dùng chung cho cả dropdown chọn sản phẩm trong popup đăng ký ở mục A.4.)
9. Phần "Vì sao chọn" cần bao nhiêu lý do (mặc định 4)? Liệt kê từng lý do: tiêu đề ngắn + mô tả 1-2 câu + icon/emoji mong muốn (nếu có).
10. Phần nội dung chương trình/lộ trình: có bao nhiêu buổi/giai đoạn (mặc định 5)? Với mỗi mốc: ngày giờ, tiêu đề, mô tả, các từ khóa/tag liên quan.
11. Thông tin người phụ trách/giảng viên/đội ngũ: tên, chức danh, ảnh chân dung (upload hay link), đoạn tiểu sử, các danh hiệu/chứng nhận muốn nêu, 3 số liệu thành tích muốn khoe.
12. Chính sách/cam kết cần liệt kê là gì? (ví dụ chính sách đặt cọc, hoàn tiền, điều kiện...)
13. Bạn có minh chứng/kết quả/testimonial nào muốn đưa vào không? (ảnh + câu trích dẫn + tên người, hoặc để trống phần này)
14. Thông tin liên hệ cuối trang: số điện thoại, Zalo, email (nếu có), địa chỉ (nếu có)?
15. Bạn cần các trang phụ nào ngoài trang chủ không? (ví dụ trang Đăng ký, trang Đăng nhập học viên — sẽ làm rõ hơn ở phần Backend)

### A.4 — Popup đăng ký (bắt buộc, hiển thị ngay khi vào web)

Mọi website build theo file này đều phải có popup đăng ký, ngoài các form/nút "Đăng ký ngay" đã mô tả ở mục A.0. Popup đơn giản, gồm 2 trạng thái:

**Trạng thái 1 — Form đăng ký:**
- Hiển thị tự động khi người dùng vào trang (mặc định: ngay khi trang tải xong; hỏi HV ở câu 16 nếu muốn có độ trễ hoặc điều kiện khác).
- Tiêu đề ngắn gọn (ví dụ "Đăng ký nhận ngay ưu đãi khai giảng").
- 3 trường bắt buộc: Họ tên, Số điện thoại, Email.
- 1 trường chọn: Chọn gói/hình thức quan tâm — dropdown hoặc danh sách radio, lấy dữ liệu từ danh sách gói dịch vụ HV cung cấp ở câu A.3.8.
- Nút "Đăng ký" nổi bật. Có nút đóng (X) ở góc popup để khách có thể bỏ qua.
- Validate ngay trên form: SĐT đúng định dạng, email đúng định dạng, đã chọn gói — trước khi cho bấm "Đăng ký".

**Trạng thái 2 — Cảm ơn + thông tin đăng nhập** (hiện ngay sau khi bấm Đăng ký thành công):
- Thông báo "Cảm ơn bạn đã đăng ký!"
- Hiển thị: tài khoản đăng nhập là số điện thoại (hoặc email) vừa nhập, mật khẩu mặc định: `123456789`.
- Dòng nhắc rõ: "Vui lòng đăng nhập và đổi mật khẩu ngay để bảo mật tài khoản."
- 1 nút CTA "Đăng nhập ngay" (dẫn tới trang `/login`) + 1 nút/link "Để sau, đóng popup".
- Khi đóng popup (dù bằng nút X hay "Để sau"), không hiển thị lại popup này trong cùng phiên truy cập (dùng cờ trong localStorage/sessionStorage phía trình duyệt, không lưu dữ liệu nhạy cảm ở đó).

**Câu hỏi phỏng vấn cho popup:**
16. Popup hiển thị ngay khi trang vừa tải xong, hay bạn muốn có độ trễ vài giây, hoặc chỉ hiện khi khách cuộn tới một vị trí nhất định?
17. Tiêu đề và mô tả ngắn trong popup bạn muốn viết gì? (hoặc dùng mẫu mặc định ở trên) Sau khi khách đóng popup, bạn muốn popup hiện lại ở lần truy cập sau (ví dụ mỗi ngày 1 lần), hay chỉ hiện đúng 1 lần rồi thôi?

### A.5 — Giao diện khu vực thành viên (member portal) sau khi đăng nhập

Vì mỗi tài khoản được tạo tự động qua popup đều là thành viên Free mặc định, website cần có khu vực riêng cho thành viên đăng nhập. Mô tả khung giao diện mặc định dưới đây — Claude Code dựng theo khung này, đồng thời hỏi HV chi tiết ở câu 18–21 để tuỳ biến đúng sản phẩm thật.

**Khung mặc định:**
- Trang bắt buộc đổi mật khẩu (chỉ hiện lần đăng nhập đầu tiên bằng mật khẩu mặc định): form 2 trường (mật khẩu mới, nhập lại mật khẩu mới), không cho bỏ qua bước này, không cho vào các trang khác của khu vực thành viên cho tới khi đổi mật khẩu thành công.
- Trang tổng quan (dashboard) sau khi đăng nhập (và đã đổi mật khẩu):
  - Hiển thị tên, thông tin tài khoản, badge hạng thành viên hiện tại (ví dụ "Free member").
  - Hiển thị gói/hình thức mà thành viên đã đăng ký quan tâm lúc điền popup.
  - Khối nội dung/quyền lợi dành cho Free: các nội dung cơ bản, mở hoàn toàn.
  - Khối nội dung nâng cao (dành cho hạng cao hơn, ví dụ VIP): hiển thị dạng mờ/khóa (locked) kèm nút "Nâng cấp ngay" — không được để lộ nội dung thật trong HTML khi chưa có quyền (xem RULE-04, RULE-06 trong file bảo mật).
  - Menu điều hướng trong khu vực thành viên: Tổng quan · Chương trình học của tôi · Nâng cấp gói · Đổi mật khẩu · Đăng xuất.
- Trang nâng cấp gói: liệt kê các hạng cao hơn Free (tên hạng, quyền lợi, giá), nút chọn nâng cấp.

**Câu hỏi phỏng vấn:**
18. Với thành viên Free, họ được xem/dùng những gì trong khu vực thành viên? (liệt kê cụ thể nội dung/quyền lợi cơ bản)
19. Bạn có bao nhiêu hạng thành viên trả phí cao hơn Free? Đặt tên từng hạng và liệt kê quyền lợi/nội dung riêng của từng hạng so với Free.
20. Giao diện giữa các hạng có cần khác biệt rõ rệt không (ví dụ màu badge, khung viền, icon riêng cho từng hạng), hay chỉ cần khác nhau ở nội dung được mở khóa?
21. Khi thành viên Free bấm "Nâng cấp", họ cần thấy trang gì tiếp theo? (bảng so sánh các hạng, hay liên hệ trực tiếp để được tư vấn, hay chuyển tới trang thanh toán — làm rõ hơn ở phần Backend)

## PHẦN B — BACKEND (HỆ THỐNG)

### B.0 — Mô hình dữ liệu gợi ý (Supabase)

Dựa theo cấu trúc trang tham chiếu (có form đăng ký, có popup đăng ký, có đăng nhập học viên), các bảng gợi ý mặc định — Claude Code điều chỉnh theo câu trả lời thực tế của HV:

| Bảng | Mục đích | Ghi chú bảo mật |
|---|---|---|
| `registrations` | Lưu lượt đăng ký/đặt cọc từ form/nút "Đăng ký ngay" trong trang (tên, SĐT, gói chọn, trạng thái) | Ghi (INSERT) qua API server-side, không ghi thẳng từ frontend (RULE-03) |
| `members` | Tài khoản học viên — bao gồm cả tài khoản tạo tự động qua popup đăng ký (mục A.4) — tên, sđt, email, password_hash, tier (mặc định 'free'), interested_package_id, must_change_password (mặc định true) | password hash bằng bcrypt kể cả mật khẩu mặc định 123456789 (RULE-07), RLS bật (RULE-10) |
| `members_public` (VIEW) | Dữ liệu công khai tối thiểu từ members (không gồm password_hash) | anon key chỉ được đọc VIEW này (RULE-10) |
| `courses` / `packages` | Danh sách gói dịch vụ hiển thị trên trang (đồng bộ với nội dung Frontend mục A.3 câu 8 — cũng là danh sách đổ vào dropdown popup) | Đọc công khai, ghi chỉ qua admin |
| `sessions` | Nội dung từng buổi/mốc trong chương trình | Đọc công khai |
| `membership_tiers` | Danh sách hạng thành viên và quyền lợi (Free, và các hạng cao hơn theo câu A.5.19) | Đọc công khai (dùng cho trang nâng cấp), ghi chỉ qua admin |

### B.1 — Luồng xử lý popup đăng ký → tài khoản mặc định (bắt buộc)

1. Khách điền form popup (tên, SĐT, email, gói quan tâm) → frontend gửi lên `/api/register` (server-side, không ghi thẳng vào Supabase từ frontend — RULE-03).
2. API kiểm tra SĐT/email đã tồn tại chưa:
   - Nếu chưa tồn tại: tạo bản ghi mới trong `members` với `password_hash` = bcrypt hash của `"123456789"`, `tier = 'free'`, `must_change_password = true`.
   - Nếu đã tồn tại: không tạo trùng — cập nhật `interested_package_id` và báo khách biết tài khoản đã có sẵn, mời đăng nhập lại (không tiết lộ mật khẩu cũ).
3. API trả về thành công → frontend hiển thị Trạng thái 2 của popup (cảm ơn + mật khẩu mặc định).
4. Endpoint `/api/register` bắt buộc có rate limiting (RULE-08, RULE-09) để chống spam/bot đăng ký hàng loạt qua popup.
5. Khi khách đăng nhập lần đầu bằng mật khẩu mặc định: hệ thống kiểm tra `must_change_password`, nếu true thì chuyển hướng bắt buộc tới trang đổi mật khẩu, chặn truy cập các trang khác của khu vực thành viên cho tới khi đổi xong (đổi xong set `must_change_password = false`).

⚠️ **Lưu ý bảo mật đặc biệt cho luồng này:** mật khẩu mặc định giống nhau cho tất cả tài khoản mới (`123456789`) là một điểm yếu đã biết trước — vì vậy bước "bắt buộc đổi mật khẩu ngay lần đăng nhập đầu" ở trên không được bỏ qua, kết hợp chặt với rate limiting ở RULE-08/RULE-09 để hạn chế rủi ro dò/đăng nhập hàng loạt trong lúc tài khoản chưa kịp đổi mật khẩu.

### B.2 — Danh sách câu hỏi phỏng vấn BACKEND

Chỉ bắt đầu phần này sau khi đã hoàn tất và xác nhận xong Phần A. Hỏi từng câu một.

1. Website có cần form đăng ký/đặt chỗ khác ngoài popup không (ví dụ ở nút "Đăng ký ngay" trong trang)? Form đó thu thập thêm trường thông tin gì so với popup?
2. Sau khi có người đăng ký (qua popup hoặc form khác), dữ liệu cần được xử lý thế nào? (chỉ lưu vào database để bạn xem sau, hay cần gửi thông báo qua email/Zalo/Telegram ngay lập tức?)
3. Xác nhận luồng tạo tài khoản mặc định ở mục B.1 có đúng ý bạn không, hay bạn muốn thay đổi gì (ví dụ mật khẩu mặc định ngẫu nhiên thay vì cố định 123456789, hoặc gửi qua email/SMS thay vì hiện ngay trên popup)?
4. Với thành viên Free (câu A.5.18) và các hạng cao hơn (câu A.5.19), liệt kê lại chính xác từng hạng và quyền lợi để tôi ánh xạ vào bảng membership_tiers và logic kiểm tra quyền truy cập nội dung.
5. Có cần trang quản trị (admin) để bạn xem danh sách đăng ký, danh sách thành viên theo từng hạng, duyệt/xác nhận đặt cọc, chỉnh sửa nội dung gói dịch vụ không? Ai được quyền truy cập trang admin (chỉ mình bạn, hay có thêm người khác)?
6. Việc nâng cấp hạng thành viên/thanh toán, đặt cọc sẽ xử lý thế nào? (chuyển khoản thủ công rồi admin xác nhận tay, hay cần tích hợp cổng thanh toán online?) Nếu cần cổng thanh toán, ghi rõ tên cổng — sẽ là hạng mục riêng vì liên quan thêm bảo mật giao dịch.
7. Bạn có cần gửi email/tin nhắn tự động (ví dụ email xác nhận đăng ký, nhắc đổi mật khẩu nếu chưa đổi, nhắc lịch học, xác nhận nâng cấp) không? Nếu có, dùng dịch vụ nào (Gmail, Resend, hay dịch vụ khác)?
8. Tên miền (domain) bạn đã có chưa, hay cần dùng domain tạm của Vercel (dạng ten-du-an.vercel.app) trước?
9. Bạn đã có tài khoản Vercel và Supabase chưa? (Nếu chưa, Claude Code sẽ hướng dẫn tạo trước khi deploy.)
10. Có cần giới hạn số lượng đăng ký tối đa (ví dụ "chỉ nhận 100 suất"), đóng form/popup tự động sau ngày khai giảng, hoặc chặn đăng ký trùng SĐT nhiều lần trong thời gian ngắn không?
11. Ngoài trang chủ, có cần API/công cụ nội bộ nào khác không (ví dụ export danh sách đăng ký ra Excel)?
12. Bạn có yêu cầu bảo mật/riêng tư đặc biệt nào ngoài bao-mat-CHUAN-OWASP.md và lưu ý ở mục B.1 không? (ví dụ tuân thủ quy định riêng của ngành)

## PHẦN C — QUY TRÌNH THỰC THI SAU KHI PHỎNG VẤN XONG

1. Tổng hợp toàn bộ câu trả lời Phần A + Phần B vào `project-brief.md`, xin HV xác nhận lần cuối "OK bắt đầu code".
2. Khởi tạo project Next.js + Tailwind, cấu trúc thư mục rõ ràng, tách `components/` (frontend UI, gồm component Popup riêng) và `app/api/` (backend logic) theo đúng ranh giới đã phỏng vấn.
3. Dựng giao diện Frontend đúng thứ tự khối ở mục A.0, dùng nội dung/màu/font/ảnh HV đã cung cấp; nếu HV chọn phương án "thiết kế thay thế" ở câu A.3.4, tạo mockup trước và chờ chọn. Nhúng component Popup đăng ký (mục A.4) tự động hiển thị theo điều kiện HV chọn ở câu 16.
4. Dựng schema Supabase theo mục B.0 (điều chỉnh theo câu trả lời thực tế), bật RLS ngay khi tạo bảng — không để "làm sau".
5. Viết API `/api/register` theo đúng luồng B.1 (kèm rate limit, hash mật khẩu mặc định, set must_change_password = true), cùng các API route khác theo đúng RULE-03, RULE-04, RULE-05, RULE-06, RULE-20 trong bao-mat-CHUAN-OWASP.md.
6. Viết trang `/login`, trang bắt buộc đổi mật khẩu, trang dashboard khu vực thành viên với logic khóa/mở nội dung theo tier (RULE-04: kiểm tra quyền ở server, không chỉ ẩn bằng CSS — RULE-06), và trang nâng cấp gói theo câu trả lời B.2.6.
7. Thêm rate limiting (Upstash) cho mọi endpoint đăng nhập/đăng ký/popup (RULE-08, RULE-09).
8. Thiết lập biến môi trường trong `.env.local` (không commit), liệt kê đầy đủ tên biến cần thiết cho HV nhập giá trị thật.
9. Trước khi deploy, chạy toàn bộ Checklist Deploy trong bao-mat-CHUAN-OWASP.md và báo cáo kết quả từng mục cho HV (đạt/chưa đạt).
10. Hướng dẫn HV (hoặc tự thực hiện nếu có quyền CLI) deploy lên Vercel, khai báo biến môi trường trên Vercel dashboard, kết nối domain nếu có.
11. Test lại popup, luồng đăng ký → đổi mật khẩu → dashboard, và toàn trang trên cả desktop và mobile thực tế (hoặc emulator) sau khi deploy, báo cáo kết quả cho HV.

## PHẦN D — BẢO MẬT (BẮT BUỘC)

Toàn bộ quy tắc chi tiết nằm trong file [bao-mat-CHUAN-OWASP.md](bao-mat-CHUAN-OWASP.md) đi kèm (21 nguyên tắc theo OWASP Top 10/ASVS) — Claude Code phải đọc file đó trước khi viết bất kỳ dòng code backend nào, và chạy lại phần Checklist Deploy trong file đó ngay trước khi hướng dẫn HV deploy. Không được bỏ qua bất kỳ mục nào trong checklist dù HV có yêu cầu "làm nhanh cho xong". Lưu ý bổ sung riêng cho popup đăng ký: luồng mật khẩu mặc định ở mục B.1 phải luôn đi kèm bước bắt buộc đổi mật khẩu lần đầu — đây cũng không được bỏ qua.

## Phụ lục — Cấu trúc thư mục gợi ý

```
project/
├── CLAUDE.md                     ← file này
├── bao-mat-CHUAN-OWASP.md        ← chuẩn bảo mật bắt buộc (21 nguyên tắc, OWASP)
├── project-brief.md              ← tổng hợp câu trả lời phỏng vấn (tạo trong lúc chạy)
├── .env.local                    ← secrets, KHÔNG commit
├── .gitignore
├── public/
│   └── assets/                   ← logo, ảnh hero, ảnh minh họa HV cung cấp
├── app/
│   ├── page.tsx                  ← trang chủ (frontend, đúng thứ tự khối mục A.0 + popup)
│   ├── login/                    ← đăng nhập học viên
│   ├── register/                 ← trang/luồng đăng ký (ngoài popup, nếu có)
│   ├── change-password/          ← trang bắt buộc đổi mật khẩu lần đầu
│   ├── dashboard/                ← khu vực thành viên (free/paid, khóa nội dung theo tier)
│   ├── upgrade/                  ← trang nâng cấp hạng
│   ├── admin/                    ← trang quản trị (nếu có)
│   └── api/
│       ├── register/             ← nhận form popup/đăng ký, tạo tài khoản mặc định (rate limit)
│       ├── login/                ← xác thực (server-side, rate limit + bcrypt)
│       ├── change-password/      ← đổi mật khẩu, set must_change_password = false
│       └── vip-content/          ← dữ liệu trả phí (server verify trước khi trả)
├── components/
│   ├── RegisterPopup.tsx         ← component popup đăng ký (2 trạng thái)
│   └── ...                       ← các khối UI khác
└── lib/
    ├── supabase.ts               ← khởi tạo client (server dùng SERVICE_KEY, browser dùng anon key)
    └── rate-limit.ts             ← Upstash Redis helper
```
