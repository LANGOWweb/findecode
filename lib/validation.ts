import { z } from "zod";

// bao-mat-CHUAN-OWASP.md RULE-07: validate & whitelist every input.
export const registerSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập họ tên").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^0\d{9}$/, "Số điện thoại không đúng định dạng"),
  email: z.string().trim().toLowerCase().email("Email không đúng định dạng"),
});

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Vui lòng nhập số điện thoại hoặc email"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});
