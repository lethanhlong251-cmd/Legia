"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

import { dinhDangTien } from "@/lib/dinh-dang";
import { monCuaBo, type BoGhep } from "@/lib/ghep-khuon";
import { useGioHang, type MonHang } from "@/lib/gio-hang";
import { theoNgonNgu, type BanDich, type NgonNgu } from "@/i18n";

/**
 * NÚT "THÊM VÀO GIỎ" TRÊN THẺ SẢN PHẨM
 * ----------------------------------
 * Khuôn có nhiều cỡ, mà cỡ 150g vừa khay 9 còn 200g vừa khay 10. Nếu tự
 * chọn giùm khách thì rất dễ giao nhầm cỡ, vừa tốn phí đổi trả vừa mất
 * thiện cảm. Nên ở đây:
 *
 *  - Mẫu chỉ có MỘT cỡ  → bấm phát vào giỏ luôn
 *  - Mẫu có NHIỀU cỡ    → hiện bảng chọn cỡ ngay trên thẻ, chọn xong mới thêm
 *  - Khuôn vỏ + mặt     → bảng chọn liệt kê từng bộ, bấm là vào giỏ cả vỏ và mặt
 */

type BienThe = {
  id: string;
  labelVi: string;
  labelEn: string;
  price: number;
  inStock: boolean;
  isAccessory: boolean;
};

type LuaChon = {
  id: string;
  nhan: string;
  gia: number;
  mon: Omit<MonHang, "quantity">[];
};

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
    anhChinh: string;
  };
  bienThe: BienThe[];
  /** Khuôn bán theo bộ: mỗi lựa chọn là 1 vỏ kèm 1 mặt */
  boGhep?: BoGhep | null;
}) {
  const { them } = useGioHang();
  const [moBangChon, setMoBangChon] = useState(false);
  const [vuaThem, setVuaThem] = useState(false);
  const boc = useRef<HTMLDivElement>(null);

  const vi = ngonNgu === "vi";
  const tenSanPham = theoNgonNgu(ngonNgu, sanPham.nameVi, sanPham.nameEn);

  // Mỗi lựa chọn là một hoặc nhiều dòng được thêm vào giỏ cùng lúc.
  // Món mua lẻ không hiện ở đây, khách muốn mua thì vào trang chi tiết.
  const cacLuaChon: LuaChon[] = boGhep
    ? boGhep.cacCo
        .filter((c) => c.vo.inStock)
        .flatMap((c) =>
          c.mat
            .filter((m) => m.inStock)
            .map((m) => ({
              id: m.id,
              nhan: vi
                ? `${c.co}, mặt ${m.tenVi}`
                : `${c.co.replace(",", ".")}, ${m.tenEn || m.tenVi} face`,
              gia: c.vo.price + m.price,
              mon: monCuaBo(boGhep, c, [m], ngonNgu),
            })),
        )
    : bienThe
        .filter((b) => !b.isAccessory && b.inStock)
        .map((b) => {
          const nhan = theoNgonNgu(ngonNgu, b.labelVi, b.labelEn);
          return {
            id: b.id,
            nhan,
            gia: b.price,
            mon: [
              {
                variantId: b.id,
                productSlug: sanPham.slug,
                productName: tenSanPham,
                variantLabel: nhan,
                sku: sanPham.sku,
                imageUrl: sanPham.anhChinh,
                unitPrice: b.price,
              },
            ],
          };
        });
  const conBan = sanPham.inStock && cacLuaChon.length > 0;

  // Bấm ra ngoài thì đóng bảng chọn
  useEffect(() => {
    if (!moBangChon) return;
    const xuLy = (su: MouseEvent) => {
      if (boc.current && !boc.current.contains(su.target as Node)) {
        setMoBangChon(false);
      }
    };
    const xuLyPhim = (su: KeyboardEvent) => {
      if (su.key === "Escape") setMoBangChon(false);
    };
    document.addEventListener("mousedown", xuLy);
    window.addEventListener("keydown", xuLyPhim);
    return () => {
      document.removeEventListener("mousedown", xuLy);
      window.removeEventListener("keydown", xuLyPhim);
    };
  }, [moBangChon]);

  function themVaoGio(luaChon: LuaChon) {
    luaChon.mon.forEach((m, i) =>
      them(m, 1, i === luaChon.mon.length - 1),
    );
    setMoBangChon(false);
    setVuaThem(true);
    setTimeout(() => setVuaThem(false), 2000);
  }

  function bamNut() {
    if (cacLuaChon.length === 1) themVaoGio(cacLuaChon[0]);
    else setMoBangChon((v) => !v);
  }

  if (!conBan) {
    return (
      <span className="block w-full border border-kem-400 bg-kem-200 px-4 py-2.5 text-center text-[13px] font-semibold text-muc-500">
        {t.sanPham.hetHang}
      </span>
    );
  }

  return (
    <div ref={boc} className="relative">
      {/* Bảng chọn cỡ, hiện đè lên phía trên nút */}
      {moBangChon && (
        <div className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-lg border border-kem-400 bg-white shadow-manh">
          <p className="border-b border-kem-300 bg-kem-50 px-3 py-2 text-[13px] font-semibold text-muc-500">
            {t.sanPham.chonPhienBan}
          </p>
          <ul className="max-h-56 overflow-y-auto">
            {cacLuaChon.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => themVaoGio(b)}
                  className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-son-50"
                >
                  <span className="text-[13px] font-medium leading-snug text-muc-800">
                    {b.nhan}
                  </span>
                  <span className="shrink-0 text-[13px] font-semibold text-son-700">
                    {dinhDangTien(b.gia, ngonNgu)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={bamNut}
        aria-expanded={cacLuaChon.length > 1 ? moBangChon : undefined}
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
    </div>
  );
}
