import type { Metadata } from "next";
import "./globals.css";
import DisableZoom from "@/components/DisableZoom";

export const metadata: Metadata = {
  title: "Ưu Đãi Đặc Biệt - Đăng Ký Ngay",
  description: "Đăng ký ngay để nhận ưu đãi 50% cho liệu trình chăm sóc toàn diện",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-display antialiased">
        <DisableZoom />
        {children}
      </body>
    </html>
  );
}
