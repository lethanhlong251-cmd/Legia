import Image from "next/image";
import Link from "next/link";

import { dinhDangTien, phanTramGiam } from "@/lib/dinh-dang";
import { theoNgonNgu, type BanDich, type NgonNgu } from "@/i18n";
import type { SanPhamTrongDanhSach } from "@/lib/du-lieu";
import { docBoGhep } from "@/lib/ghep-khuon";
import { NutThemNhanh } from "./nut-them-nhanh";
import { noiLink } from "@/lib/noi-link";

export function TheSanPham({
  sanPham,
  ngonNgu,
  t,
  uuTienTaiAnh = false,
  chiXem = false,
}: {
  sanPham: SanPhamTrongDanhSach;
  ngonNgu: NgonNgu;
  t: BanDich;
  /** Bật cho vài sản phẩm đầu tiên để ảnh hiện ngay, không phải chờ cuộn */
  uuTienTaiAnh?: boolean;
  /** Trang chủ: thay nút "Thêm vào giỏ" bằng nút dẫn vào trang của khuôn */
  chiXem?: boolean;
}) {
  const ten = theoNgonNgu(ngonNgu, sanPham.nameVi, sanPham.nameEn);
  const moTaNgan = theoNgonNgu(
    ngonNgu,
    sanPham.shortDescVi,
    sanPham.shortDescEn,
  );

  const anhChinh =
    sanPham.images.find((a) => a.isMain) ?? sanPham.images[0] ?? null;

  // Giá thấp nhất để hiện "Từ 159.000₫".
  // Bỏ qua các món mua lẻ như "mặt cúc lẻ", vì lấy giá đó làm giá hiển thị
  // sẽ khiến khách tưởng cả bộ khuôn chỉ có ngần ấy tiền.
  const cacCoBanChinh = sanPham.variants.filter((b) => !b.isAccessory);
  const cacCo = cacCoBanChinh.length > 0 ? cacCoBanChinh : sanPham.variants;

  // Mẫu bán rời vỏ và mặt: hiện giá đủ bộ dùng được, và nút
  // thêm vào giỏ sẽ thêm cả vỏ lẫn mặt.
  const boGhep = docBoGhep(sanPham);

  const giaCacCo = cacCo.map((b) => b.price);
  const giaThapNhat =
    boGhep?.giaTronBo ?? (giaCacCo.length ? Math.min(...giaCacCo) : 0);
  const bienTheReNhat = cacCo.find((b) => b.price === giaThapNhat);
  const giamGia = phanTramGiam(giaThapNhat, bienTheReNhat?.comparePrice);
  const nhieuCo = boGhep !== null || new Set(giaCacCo).size > 1;

  const duongDan = noiLink(ngonNgu, `/san-pham/${sanPham.slug}`);

  return (
    // Thẻ là một khối bình thường, KHÔNG phải thẻ liên kết, vì bên trong có
    // nút bấm. Đặt nút trong thẻ liên kết là sai chuẩn HTML và trình đọc
    // màn hình sẽ đọc sai.
    // `w-full h-full` để thẻ luôn lấp đầy ô lưới, kể cả khi bị bọc trong một
    // lớp khác (ví dụ lớp hiệu ứng hiện dần). Thiếu nó thì thẻ co lại vừa nội
    // dung, mỗi thẻ một chiều rộng, và vì ảnh là hình vuông nên chiều cao
    // cũng lệch theo — cả hàng sản phẩm sẽ so le nhau.
    <div className="group relative flex h-full w-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-kem-300">
        {anhChinh ? (
          <Image
            src={anhChinh.url}
            alt={theoNgonNgu(ngonNgu, anhChinh.altVi, anhChinh.altEn) || ten}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={uuTienTaiAnh}
            {...(anhChinh.blurData
              ? { placeholder: "blur" as const, blurDataURL: anhChinh.blurData }
              : {})}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muc-400">
            {t.chung.dangTai}
          </div>
        )}

        {/* Huy hiệu góc trên trái */}
        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {sanPham.isExclusive && (
            <span className="huy-hieu bg-la-900 text-white">
              {t.sanPham.docQuyen}
            </span>
          )}
          {giamGia !== null && (
            <span className="huy-hieu bg-dong-400 text-la-900">
              −{giamGia}%
            </span>
          )}
        </div>

        {/* Hết hàng thì phủ lớp mờ lên ảnh */}
        {!sanPham.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-kem-100/75">
            <span className="bg-muc-800 px-3.5 py-2 text-xs font-semibold text-kem-100">
              {t.sanPham.hetHang}
            </span>
          </div>
        )}
      </div>

      {/*
        Các dòng chữ đều được chừa sẵn chỗ cố định. Sản phẩm này mô tả một
        dòng, sản phẩm kia hai dòng, nếu không chừa thì cả hàng thẻ sẽ cao
        thấp so le nhau, nhìn rất lộn xộn.
      */}
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="line-clamp-2 min-h-[3.1rem] font-display text-xl font-bold leading-tight sm:text-[22px] text-muc-900 transition-colors group-hover:text-son-700">
          {/* Liên kết phủ toàn thẻ, trừ những chỗ bấm được nằm cao hơn */}
          <Link href={duongDan} className="before:absolute before:inset-0">
            {ten}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 min-h-[2.6rem] text-sm leading-relaxed text-muc-500">
          {moTaNgan}
        </p>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-3.5">
          {nhieuCo && (
            <span className="text-xs text-muc-500">{t.sanPham.tuGia}</span>
          )}
          <span className="font-display text-xl font-bold leading-none text-son-700">
            {dinhDangTien(giaThapNhat, ngonNgu)}
          </span>
          {bienTheReNhat?.comparePrice ? (
            <span className="text-[13px] text-muc-400 line-through">
              {dinhDangTien(bienTheReNhat.comparePrice, ngonNgu)}
            </span>
          ) : null}
          {boGhep && (
            <span className="w-full text-[13px] text-muc-500">
              {ngonNgu === "vi" ? "1 vỏ và 1 mặt" : "1 shell and 1 face"}
            </span>
          )}
        </div>

        {/* Nút thêm nhanh — nằm cao hơn liên kết phủ thẻ để bấm được */}
        <div className="relative z-10 mt-3.5">
          {chiXem ? (
            <Link
              href={duongDan}
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-la-700 px-4 text-[15px] font-semibold text-white transition-colors hover:bg-la-800"
            >
              {t.sanPham.xemKhuonNay}
            </Link>
          ) : (
            <NutThemSanPham sanPham={sanPham} ngonNgu={ngonNgu} t={t} />
          )}
        </div>
      </div>
    </div>
  );
}

/** Nút "Thêm vào giỏ" của một sản phẩm, dùng ở thẻ sản phẩm và ảnh mở đầu */
export function NutThemSanPham({
  sanPham,
  ngonNgu,
  t,
}: {
  sanPham: SanPhamTrongDanhSach;
  ngonNgu: NgonNgu;
  t: BanDich;
}) {
  const anhChinh = sanPham.images.find((a) => a.isMain) ?? sanPham.images[0];
  return (
    <NutThemNhanh
      ngonNgu={ngonNgu}
      t={t}
      boGhep={docBoGhep(sanPham)}
      sanPham={{
        slug: sanPham.slug,
        sku: sanPham.sku,
        nameVi: sanPham.nameVi,
        nameEn: sanPham.nameEn,
        inStock: sanPham.inStock,
      }}
      bienThe={sanPham.variants.map((b) => ({
        id: b.id,
        labelVi: b.labelVi,
        labelEn: b.labelEn,
        noteVi: b.noteVi,
        noteEn: b.noteEn,
        price: b.price,
        comparePrice: b.comparePrice,
        inStock: b.inStock,
        isAccessory: b.isAccessory,
        // Ảnh riêng của mẫu (chú thích kết thúc bằng tên mẫu), không có thì
        // dùng ảnh chính
        anh:
          sanPham.images.find((a) => a.altVi?.endsWith(`— ${b.labelVi}`))
            ?.url ??
          anhChinh?.url ??
          "",
      }))}
    />
  );
}
