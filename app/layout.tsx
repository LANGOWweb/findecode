import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import AuthModalProvider from "@/components/AuthModalProvider";
import AuthModal from "@/components/AuthModal";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Giải mã tài chính — Hiểu tiền, hiểu cả vĩ mô",
  description:
    "Đa số chỉ dạy bạn quản lý tiền trong túi. Giải mã tài chính giúp bạn hiểu cả sân chơi mà đồng tiền của bạn đang nằm trong đó.",
  icons: {
    icon: "/assets/logo/logo-icon.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body>
        <AuthModalProvider>
          {children}
          <AuthModal />
        </AuthModalProvider>
      </body>
    </html>
  );
}
