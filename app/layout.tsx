import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Thiệp Mời Tốt Nghiệp · Tạo thiệp online",
  description:
    "Tạo thiệp mời lễ tốt nghiệp đại học đẹp mắt: chọn theme theo người nhận, đổi phông chữ, hiệu ứng và tải về dạng ảnh PNG hoặc PDF.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#db2777",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
