"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import { dinhDangTien } from "@/lib/dinh-dang";
import type { BoGhep } from "@/lib/ghep-khuon";
import { theoNgonNgu, type BanDich, type NgonNgu } from "@/i18n";
import { ChanBang } from "./chan-bang";
import { DongChon } from "./dong-chon";
import { GhepKhuon } from "./ghep-khuon";
import { VungCuon } from "./vung-cuon";

export type MauChon = {
  id: string;
  labelVi: string;
  labelEn: string;
  noteVi: string | null;
  noteEn: string | null;
  price: number;
  comparePrice: number | null;
  inStock: boolean;
  isAccessory: boolean;
  anh: string;
};

/**
 * BẢNG CHỌN KHI BẤM "THÊM VÀO GIỎ" Ở TRANG DANH SÁCH
 * --------------------------------------------------
 * Điện thoại: trượt lên từ dưới. Máy tính: hiện giữa màn hình.
 * Có ảnh, ô tích và tổng tiền giống hệt trang của khuôn, để khách chỉ phải
 * quen một cách chọn. Đóng bằng nút Đóng, phím Esc hoặc bấm ra ngoài.
 */
export function BangChonMua({
  ngonNgu,
  t,
  ten,
  cacMau,
  boGhep,
  khiThemMau,
  khiDong,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  ten: string;
  cacMau: MauChon[];
  /** Khuôn bán theo bộ vỏ + mặt thì dùng phần chọn riêng */
  boGhep: BoGhep | null;
  khiThemMau: (cacMau: MauChon[]) => void;
  khiDong: () => void;
}) {
  const hop = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    hop.current?.showModal();
  }, []);

  return (
    <dialog
      ref={hop}
      aria-label={ten}
      onClose={khiDong}
      onClick={(e) => {
        if (e.target === e.currentTarget) khiDong();
      }}
      className="bang-chon fixed inset-x-0 bottom-0 top-auto m-0 max-h-[90dvh] w-full max-w-none flex-col overflow-hidden rounded-t-2xl bg-kem-100 text-left text-muc-800 open:flex sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[86dvh] sm:max-w-lg sm:rounded-2xl"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-kem-300 bg-white px-4 py-2 sm:px-6 sm:py-3">
        <h2 className="font-display text-xl font-bold leading-snug text-muc-900">
          {ten}
        </h2>
        <button
          type="button"
          onClick={khiDong}
          className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-kem-400 bg-white px-4 text-base font-semibold text-muc-700 transition-colors hover:border-la-700"
        >
          <X aria-hidden className="h-5 w-5" />
          {t.chung.dong}
        </button>
      </div>

      {boGhep ? (
        <GhepKhuon
          ngonNgu={ngonNgu}
          t={t}
          cacBo={[boGhep]}
          khiThem={khiDong}
        />
      ) : (
        <ChonMau
          ngonNgu={ngonNgu}
          t={t}
          cacMau={cacMau}
          khiThem={khiThemMau}
        />
      )}
    </dialog>
  );
}

function ChonMau({
  ngonNgu,
  t,
  cacMau,
  khiThem,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  cacMau: MauChon[];
  khiThem: (cacMau: MauChon[]) => void;
}) {
  const [chon, setChon] = useState<string[]>([cacMau[0].id]);
  const daChon = cacMau.filter((m) => chon.includes(m.id));

  return (
    <>
      <VungCuon
        chuNhac={ngonNgu === "vi" ? "Xem thêm mẫu" : "More designs"}
      >
        <fieldset>
        <legend className="sr-only">{t.sanPham.chonPhienBan}</legend>
        <p className="font-display text-xl font-bold text-muc-900">
          {t.sanPham.chonPhienBan}{" "}
          <span className="font-sans text-[15px] font-normal text-muc-500">
            {ngonNgu === "vi" ? "chọn 1 hoặc nhiều mẫu" : "choose one or more"}
          </span>
        </p>
        <div className="mt-3 space-y-2">
          {cacMau.map((m) => (
            <DongChon
              key={m.id}
              anh={m.anh}
              ten={theoNgonNgu(ngonNgu, m.labelVi, m.labelEn)}
              gia={dinhDangTien(m.price, ngonNgu)}
              giaGach={
                m.comparePrice
                  ? dinhDangTien(m.comparePrice, ngonNgu)
                  : undefined
              }
              ghiChu={theoNgonNgu(ngonNgu, m.noteVi, m.noteEn)}
              dang={chon.includes(m.id)}
              conHang
              onDoi={() =>
                setChon((cu) =>
                  cu.includes(m.id)
                    ? cu.filter((x) => x !== m.id)
                    : [...cu, m.id],
                )
              }
            />
          ))}
        </div>
        </fieldset>
      </VungCuon>
      <ChanBang
        ngonNgu={ngonNgu}
        t={t}
        tong={daChon.reduce((s, m) => s + m.price, 0)}
        datDuoc={daChon.length > 0}
        loiNhac={
          ngonNgu === "vi"
            ? "Chọn ít nhất một mẫu để đặt."
            : "Choose at least one design to order."
        }
        khiBam={() => khiThem(daChon)}
      />
    </>
  );
}
