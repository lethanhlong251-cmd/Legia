"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

import type { BoGhep } from "@/lib/ghep-khuon";
import { useGioHang } from "@/lib/gio-hang";
import { theoNgonNgu, type BanDich, type NgonNgu } from "@/i18n";
import { BangChonMua, type MauChon } from "./bang-chon-mua";

/**
 * NÚT "THÊM VÀO GIỎ" TRÊN THẺ SẢN PHẨM
 * ------------------------------------
 *  - Khuôn chỉ có MỘT loại → bấm là vào giỏ luôn
 *  - Khuôn có NHIỀU loại, hoặc bán theo bộ vỏ + mặt → mở bảng chọn lớn có ảnh
 *    (xem bang-chon-mua.tsx), không tự chọn giùm để tránh giao nhầm
 */
export function NutThemNhanh({
  ngonNgu,
  t,
  sanPham,
  bienThe,
  boGhep = null,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  sanPham: {
    slug: string;
    sku: string;
    nameVi: string;
    nameEn: string;
    inStock: boolean;
  };
  bienThe: MauChon[];
  boGhep?: BoGhep | null;
}) {
  const { them } = useGioHang();
  const [moBang, setMoBang] = useState(false);
  const [vuaThem, setVuaThem] = useState(false);

  const tenSanPham = theoNgonNgu(ngonNgu, sanPham.nameVi, sanPham.nameEn);

  // Món mua lẻ không hiện ở đây, khách muốn mua thì vào trang chi tiết
  const cacMau = bienThe.filter((b) => !b.isAccessory && b.inStock);
  const conBan = sanPham.inStock && cacMau.length > 0;

  function themCacMau(ds: MauChon[]) {
    setMoBang(false);
    ds.forEach((m, i) =>
      them(
        {
          variantId: m.id,
          productSlug: sanPham.slug,
          productName: tenSanPham,
          variantLabel: theoNgonNgu(ngonNgu, m.labelVi, m.labelEn),
          sku: sanPham.sku,
          imageUrl: m.anh,
          unitPrice: m.price,
        },
        1,
        i === ds.length - 1,
      ),
    );
    setVuaThem(true);
    setTimeout(() => setVuaThem(false), 2000);
  }

  if (!conBan) {
    return (
      <span className="block w-full border border-kem-400 bg-kem-200 px-4 py-2.5 text-center text-[13px] font-semibold text-muc-500">
        {t.sanPham.hetHang}
      </span>
    );
  }

  const canChon = boGhep !== null || cacMau.length > 1;

  return (
    <>
      <button
        type="button"
        onClick={() => (canChon ? setMoBang(true) : themCacMau(cacMau))}
        aria-haspopup={canChon ? "dialog" : undefined}
        aria-label={`${t.sanPham.themVaoGio} — ${tenSanPham}`}
        className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
          vuaThem
            ? "border-emerald-700 bg-emerald-700 text-white"
            : "border-la-800 bg-transparent text-la-800 hover:bg-la-800 hover:text-white"
        }`}
      >
        {vuaThem ? (
          <>
            <Check className="h-4 w-4" />
            {t.sanPham.daThemVaoGio}
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" />
            {t.sanPham.themVaoGio}
          </>
        )}
      </button>

      {moBang && (
        <BangChonMua
          ngonNgu={ngonNgu}
          t={t}
          ten={tenSanPham}
          cacMau={cacMau}
          boGhep={boGhep}
          khiThemMau={themCacMau}
          khiDong={() => setMoBang(false)}
        />
      )}
    </>
  );
}
