import "server-only";

const SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL || "phuonglanbanht@gmail.com";
const SENDER_NAME = "Giải mã tài chính";
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || "phuonglanbanht@gmail.com";

async function sendEmail(to: { email: string; name?: string }, subject: string, htmlContent: string) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("[email] Missing BREVO_API_KEY — skipping send");
    return;
  }
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: SENDER_NAME, email: SENDER_EMAIL },
      to: [to],
      subject,
      htmlContent,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("[email] Brevo send failed", res.status, text);
  }
}

export async function sendWelcomePasswordEmail(to: { email: string; name: string }, defaultPassword: string) {
  await sendEmail(
    to,
    "Chào mừng đến với Giải mã tài chính — thông tin đăng nhập",
    `<p>Chào ${to.name},</p>
     <p>Tài khoản của bạn tại <strong>Giải mã tài chính</strong> đã được tạo.</p>
     <p>Mật khẩu mặc định: <strong>${defaultPassword}</strong></p>
     <p>Vui lòng đăng nhập và đổi mật khẩu ngay để bảo mật tài khoản.</p>`
  );
}

export async function sendAdminNewRegistrationEmail(member: { name: string; phone: string; email: string }) {
  await sendEmail(
    { email: ADMIN_EMAIL },
    "Có đăng ký mới — Giải mã tài chính",
    `<p>Vừa có thành viên mới đăng ký:</p>
     <ul>
       <li>Họ tên: ${member.name}</li>
       <li>SĐT: ${member.phone}</li>
       <li>Email: ${member.email}</li>
     </ul>`
  );
}
