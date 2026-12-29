import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SearchX } from "lucide-react";

import { laNgonNguHopLe } from "@/i18n";
import { layChu } from "@/lib/noi-dung";
import { demTheoBoLoc, laySanPham, type BoLoc } from "@/lib/du-lieu";
import { TheSanPham } from "@/components/site/the-san-pham";
import { BoLocSanPham } from "@/components/site/bo-loc-san-pham";
import { noiLink } from "@/lib/noi-link";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/san-pham">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  return {
    title: t.sanPham.tieuDeTrang,
    description: t.sanPham.moTaTrang,
    alternates: { canonical: noiLink(lang, "/san-pham") },
    ...(await thongTinChiaSe({
      lang,
      duongDan: "/san-pham",
      tieuDe: t.sanPham.tieuDeTrang,
      moTa: t.sanPham.moTaTrang,
    })),
  };
}

export default async function TrangDanhSachSanPham({
  params,
  searchParams,
}: PageProps<"/[lang]/san-pham">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const thamSo = await searchParams;
  const layChuoi = (ten: string) => {
    const gt = thamSo[ten];
    return typeof gt === "string" ? gt : undefined;
  };

  const soMatChon = Number(layChuoi("mat"));
  const sapChon = layChuoi("sap");

  const boLoc: BoLoc = {
    soMat: Number.isFinite(soMatChon) && soMatChon > 0 ? soMatChon : undefined,
    co: layChuoi("co"),
    slugDanhMuc: layChuoi("loai"),
    sapXep:
      sapChon === "gia-tang" || sapChon === "gia-giam" ? sapChon : "mac-dinh",
  };

  const t = await layChu(lang);
  const [danhSach, dem] = await Promise.all([
    laySanPham(boLoc),
    demTheoBoLoc(),
  ]);

  const vi = lang === "vi";

  // Ít mẫu thì bộ lọc chỉ làm rối. Đủ nhiều mẫu, hoặc có từ 2 danh mục, mới hiện.
  const hienBoLoc = dem.tong > 8 || dem.danhMuc.length > 1;

  return (
    <>
      {/* Tiêu đề trang */}
      <div className="bg-la-900">
        <div className="khung py-12 sm:py-16">
          <h1 className="font-display text-4xl text-white sm:text-5xl">
            {t.sanPham.tieuDeTrang}
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-la-100">
            {t.sanPham.moTaTrang}
          </p>
        </div>
      </div>

      <div className="khung py-8 sm:py-10">
        {/* Bộ lọc — bọc Suspense vì có đọc tham số trên địa chỉ trang */}
        {hienBoLoc && (
        <Suspense fallback={<div className="h-40 rounded-lg bg-kem-200" />}>
          <BoLocSanPham
            ngonNgu={lang}
            danhMuc={dem.danhMuc}
            soMat={dem.soMat}
            co={dem.co}
            tong={dem.tong}
            soKetQua={danhSach.length}
          />
        </Suspense>
        )}

        {danhSach.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-center">
            <SearchX className="h-11 w-11 text-kem-500" strokeWidth={1.3} />
            <h2 className="mt-5 font-display text-xl text-muc-900">
              {vi
                ? "Không có mẫu nào khớp với lựa chọn này"
                : "No mold matches these filters"}
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muc-500">
              {vi
                ? "Bạn thử bỏ bớt một điều kiện để xem thêm mẫu khác."
                : "Try removing a filter to see more designs."}
            </p>
            <Link href={noiLink(lang, "/san-pham")} className="nut-chinh mt-7">
              {vi ? "Xem tất cả mẫu khuôn" : "See every mold"}
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {danhSach.map((sp, i) => (
              <TheSanPham
                key={sp.id}
                sanPham={sp}
                ngonNgu={lang}
                t={t}
                uuTienTaiAnh={i < 4}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
