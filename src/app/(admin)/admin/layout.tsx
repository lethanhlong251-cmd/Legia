import type { Metadata } from "next";
import "@/app/fonts.css";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Quản trị Thach Lan",
  robots: { index: false, follow: false },
};

export default function BoCucQuanTri({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-dvh bg-kem-200 antialiased">{children}</body>
    </html>
  );
}
