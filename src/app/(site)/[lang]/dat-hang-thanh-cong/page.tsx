import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import { BieuTuong } from "@/components/logo";
import { noiLink } from "@/lib/noi-link";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function TrangDatHangThanhCong({
  params,
  searchParams,
}: PageProps<"/[lang]/dat-hang-thanh-cong">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const { ma } = await searchParams;
  const maDon = typeof ma === "string" ? ma : null;

  const t = await layChu(lang);
  const noiDung = await layNoiDung();

  return (
    <div className="khung flex flex-col items-center py-16 text-center sm:py-24">
      <div className="relative">
        <BieuTuong className="h-20 w-20" />
        <CheckCircle2 className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-kem-100 text-emerald-600" />
      </div>

      <h1 className="mt-7 font-display text-3xl text-muc-900 sm:text-4xl">
        {t.thanhCong.tieuDe}
      </h1>
      <p className="mt-3 max-w-xl text-xl leading-relaxed text-muc-800">
        {t.thanhCong.moTa}
      </p>

      {/* Bật, tắt trong /admin → Nội dung web */}
      {noiDung.bat("thanhCong.nutFacebook") && (
        <a
          href={noiDung.chu("lienHe.facebook")}
          target="_blank"
          rel="noopener noreferrer"
          className="nut-xanh mt-6 min-h-14 w-full px-8 text-lg sm:w-auto"
        >
          <MessageCircle aria-hidden className="h-6 w-6" />
          Nhắn tin Facebook
        </a>
      )}

      {maDon && (
        <div className="mt-8 rounded-lg border border-dong-300 bg-dong-50 px-8 py-6">
          <p className="text-base font-semibold text-dong-700">
            {t.thanhCong.maDon}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-wide text-son-700">
            {maDon}
          </p>
          <p className="mt-2 text-base text-muc-600">{t.thanhCong.luuMa}</p>
        </div>
      )}

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href={noiLink(lang, "/san-pham")} className="nut-chinh">
          {t.thanhCong.xemThemSanPham}
        </Link>
        <Link href={noiLink(lang)} className="nut-phu">
          {t.thanhCong.veTrangChu}
        </Link>
      </div>
    </div>
  );
}
