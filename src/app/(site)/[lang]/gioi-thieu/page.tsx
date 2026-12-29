import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, PackageCheck, ShieldCheck, Truck } from "lucide-react";

import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import { noiLink } from "@/lib/noi-link";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/gioi-thieu">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  return {
    title: t.dieuHuong.gioiThieu,
    description: t.chanTrang.gioiThieuNgan,
    alternates: { canonical: noiLink(lang, "/gioi-thieu") },
    ...(await thongTinChiaSe({
      lang,
      duongDan: "/gioi-thieu",
      tieuDe: t.dieuHuong.gioiThieu,
      moTa: t.chanTrang.gioiThieuNgan,
    })),
  };
}

export default async function TrangGioiThieu({
  params,
}: PageProps<"/[lang]/gioi-thieu">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = await layChu(lang);
  const noiDung = await layNoiDung();

  const camKet = [
    { icon: ShieldCheck, ...t.camKet.khongChuyenKhoan },
    { icon: Truck, ...t.camKet.dongGiaShip },
    { icon: PackageCheck, ...t.camKet.kiemTraHang },
    { icon: BadgeCheck, ...t.camKet.docQuyen },
  ];

  return (
    <>
      <section className="bg-la-900">
        <div className="khung py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl text-white sm:text-6xl">
            {noiDung.chu("gioiThieu.tieuDe")}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-la-100">
            {t.chanTrang.gioiThieuNgan}
          </p>
        </div>
      </section>

      <article className="khung max-w-3xl py-14 sm:py-20">
        <div className="space-y-6 text-[16px] leading-[1.85] text-muc-700">
          {noiDung
            .chu("gioiThieu.noiDung")
            .split(/\n\s*\n/)
            .filter((doan) => doan.trim())
            .map((doan, i) => (
              <p key={i} className="whitespace-pre-line">
                {/* **chữ** thì in đậm */}
                {doan.split(/\*\*(.+?)\*\*/).map((phan, j) =>
                  j % 2 === 1 ? (
                    <strong key={j} className="text-muc-900">
                      {phan}
                    </strong>
                  ) : (
                    phan
                  ),
                )}
              </p>
            ))}
        </div>

        {/* Cam kết */}
        <div className="mt-14 grid gap-x-8 gap-y-6 border-t border-kem-300 pt-10 sm:grid-cols-2">
          {camKet.map(({ icon: Icon, tieuDe, moTa }) => (
            <div
              key={tieuDe}
              className="flex gap-3.5"
            >
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0 text-son-700"
                strokeWidth={1.7}
              />
              <div>
                <p className="text-[15px] font-semibold text-muc-900">
                  {tieuDe}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-muc-600">
                  {moTa}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={noiLink(lang, "/san-pham")} className="nut-chinh">
            {t.trangChu.heroNutChinh}
          </Link>
          <Link href={noiLink(lang, "/lien-he")} className="nut-phu">
            {t.dieuHuong.lienHe}
          </Link>
        </div>
      </article>
    </>
  );
}
