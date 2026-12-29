import type { Metadata, Viewport } from "next";
import { layChiaSeChung, thongTinChiaSe } from "@/lib/chia-se";
import { Baloo_2, Be_Vietnam_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import "@/app/globals.css";

import { CAC_NGON_NGU, laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import { layCaiDat } from "@/lib/du-lieu";
import { NhaCungCapGioHang } from "@/lib/gio-hang";
import { DauTrang } from "@/components/site/dau-trang";
import { ChanTrang } from "@/components/site/chan-trang";
import { NganGioHang } from "@/components/site/ngan-gio-hang";
import { noiLink } from "@/lib/noi-link";

const baloo = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-baloo",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export async function generateStaticParams() {
  return CAC_NGON_NGU.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  const laViet = lang !== "en";

  const { tieuDe, moTa } = await layChiaSeChung(lang);

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: { default: tieuDe, template: `%s — ${t.chung.tenShop}` },
    description: moTa,
    keywords: laViet
      ? [
          "khuôn xôi",
          "khuôn đóng xôi",
          "khuôn xôi tròn",
          "khuôn xôi thần tài",
          "khuôn xôi cá chép",
          "khuôn silicon đóng xôi",
          "Thach Lan",
        ]
      : ["sticky rice mold", "xoi mold", "vietnamese sticky rice mold", "Thach Lan"],
    alternates: {
      canonical: noiLink(lang),
    },
    ...(await thongTinChiaSe({ lang, duongDan: "" })),
    robots: { index: true, follow: true },
    manifest: "/manifest.webmanifest",
    // Màu thanh trạng thái điện thoại, cho khớp với nền lá chuối trên đầu trang
    appleWebApp: {
      capable: true,
      title: "Thach Lan",
      statusBarStyle: "black-translucent",
    },
  };
}

/** Màu thanh địa chỉ trên trình duyệt điện thoại */
export const viewport: Viewport = {
  themeColor: "#0F3324",
  width: "device-width",
  initialScale: 1,
};

export default async function BoCucTrangChinh({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = await layChu(lang);
  const caiDat = await layCaiDat();
  const noiDung = await layNoiDung();
  const hienHuongDan = noiDung.bat("hienHuongDan");

  return (
    // suppressHydrationWarning vì đoạn mã ngay bên dưới gắn thêm lớp `js-cuon`
    // vào thẻ này trước khi React kịp so khớp. Chỉ áp dụng cho riêng thẻ html,
    // mọi phần bên trong vẫn được React kiểm tra bình thường.
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${baloo.variable} ${beVietnam.variable}`}
    >
      <head>
        {/*
          Bật hiệu ứng hiện dần khi cuộn. Chạy trước khi trang vẽ ra nên
          không bị nháy. Nếu JavaScript hỏng thì lớp này không được thêm,
          và mọi nội dung hiện bình thường — xem giải thích trong globals.css.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js-cuon')`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <NhaCungCapGioHang>
          <DauTrang
            ngonNgu={lang}
            t={t}
            hotline={caiDat.hotline}
            hienHuongDan={hienHuongDan}
          />
          <main className="flex-1">{children}</main>
          <ChanTrang
            ngonNgu={lang}
            t={t}
            caiDat={caiDat}
            hienHuongDan={hienHuongDan}
          />
          <NganGioHang ngonNgu={lang} t={t} phiShip={noiDung.phiShip} />
        </NhaCungCapGioHang>
      </body>
    </html>
  );
}
