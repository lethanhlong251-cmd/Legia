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
    <div className="relative border-t border-kem-300 bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:px-6">
      {!datDuoc && (
        <p className="mb-2 text-[15px] font-medium text-son-700">{loiNhac}</p>
      )}
      <div className="flex items-center gap-4">
        <p aria-live="polite" className="shrink-0">
          <span className="block text-[15px] font-semibold text-muc-700">
            {t.gioHang.tamTinh}
          </span>
          <span className="mt-0.5 block font-display text-xl font-bold leading-tight text-son-700 min-[360px]:text-2xl">
            {dinhDangTien(tong, ngonNgu)}
          </span>
        </p>
        <button
          type="button"
          disabled={!datDuoc}
          onClick={khiBam}
          className="nut-chinh min-h-14 flex-1 whitespace-nowrap px-3 text-lg"
        >
          <ShoppingBag aria-hidden className="h-5 w-5 shrink-0" />
          {t.sanPham.themVaoGio}
        </button>
      </div>
    </div>
  );
}
