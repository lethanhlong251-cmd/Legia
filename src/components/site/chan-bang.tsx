"use client";

import { ShoppingBag } from "lucide-react";

import { dinhDangTien } from "@/lib/dinh-dang";
import type { BanDich, NgonNgu } from "@/i18n";

/** Chân của bảng chọn: tổng tiền và nút thêm vào giỏ, luôn nằm trong tầm mắt */
export function ChanBang({
  ngonNgu,
  t,
  tong,
  datDuoc,
  loiNhac,
  khiBam,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  tong: number;
  datDuoc: boolean;
  /** Hiện khi chưa đặt được, ví dụ chưa chọn mẫu nào */
  loiNhac: string;
  khiBam: () => void;
}) {
  return (
    <div className="shrink-0 border-t border-kem-300 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:px-6">
      {!datDuoc && (
        <p className="mb-2 text-[15px] font-medium text-son-700">{loiNhac}</p>
      )}
      <p
        aria-live="polite"
        className="flex items-baseline justify-between gap-4"
      >
        <span className="text-base font-semibold text-muc-800">
          {t.gioHang.tamTinh}
        </span>
        <span className="font-display text-2xl font-bold leading-none text-son-700">
          {dinhDangTien(tong, ngonNgu)}
        </span>
      </p>
      <button
        type="button"
        disabled={!datDuoc}
        onClick={khiBam}
        className="nut-chinh mt-3 min-h-14 w-full text-lg"
      >
        <ShoppingBag aria-hidden className="h-5 w-5" />
        {t.sanPham.themVaoGio}
      </button>
    </div>
  );
}
