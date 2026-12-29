import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import { notFound } from "next/navigation";

import { CAC_NGON_NGU, laNgonNguHopLe, type NgonNgu } from "@/i18n";
import { layNoiDung } from "@/lib/noi-dung";
import {
  CHINH_SACH,
  chuRaChinhSach,
  type MaChinhSach,
} from "@/noi-dung/chinh-sach";
import { noiLink } from "@/lib/noi-link";

export async function generateStaticParams() {
  return Object.keys(CHINH_SACH).flatMap((slug) =>
    CAC_NGON_NGU.map((lang) => ({ lang, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/chinh-sach/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const trang = CHINH_SACH[slug as MaChinhSach];
  if (!trang) return { title: "404" };
  return {
    title: trang[lang as NgonNgu].tieuDe,
    alternates: { canonical: noiLink(lang, `/chinh-sach/${slug}`) },
    ...(await thongTinChiaSe({
      lang,
      duongDan: `/chinh-sach/${slug}`,
      tieuDe: trang[lang as NgonNgu].tieuDe,
    })),
  };
}

export default async function TrangChinhSach({
  params,
}: PageProps<"/[lang]/chinh-sach/[slug]">) {
  const { lang, slug } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const trang = CHINH_SACH[slug as MaChinhSach];
  if (!trang) notFound();

  const noiDung = {
    tieuDe: trang[lang].tieuDe,
    cacPhan: chuRaChinhSach((await layNoiDung()).chu(`chinhSach.${slug}`)),
  };

  return (
    <div className="khung max-w-3xl py-12 sm:py-16">
      <h1 className="font-display text-3xl text-muc-900 sm:text-4xl">
        {noiDung.tieuDe}
      </h1>
      <div className="duong-vien-dong mt-5 h-px w-full" />

      <div className="mt-9 space-y-9">
        {noiDung.cacPhan.map((phan, i) => (
          <section key={i}>
            {phan.tieuDe && (
              <h2 className="font-display text-lg text-muc-900">
                {phan.tieuDe}
              </h2>
            )}
            <ul className="mt-3 space-y-2.5">
              {phan.cacY.map((y, j) => (
                <li
                  key={j}
                  className="flex gap-3 text-[15px] leading-relaxed text-muc-600"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-dong-500" />
                  {y}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

    </div>
  );
}
