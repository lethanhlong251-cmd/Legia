"use client";

import { useState, useTransition } from "react";
import { Loader2, RotateCcw } from "lucide-react";

import { luuNoiDung } from "@/app/actions/quan-tri";
import type { NhomNoiDung, ONoiDung } from "@/lib/noi-dung-web";
import { ThongBaoLuu, type ThongBao } from "./thong-bao-luu";

/** Một nhóm nội dung: các ô nhập và nút lưu riêng của nhóm đó */
export function MauNoiDung({
  nhom,
  banDau,
}: {
  nhom: NhomNoiDung;
  banDau: Record<string, string>;
}) {
  const [giaTri, setGiaTri] = useState(banDau);
  const [daLuu, setDaLuu] = useState(banDau);
  const [thongBao, setThongBao] = useState<ThongBao>(null);
  const [dangChay, batDau] = useTransition();

  const coSua = nhom.cacO.some((o) => giaTri[o.khoa] !== daLuu[o.khoa]);

  function dat(khoa: string, gt: string) {
    setGiaTri((cu) => ({ ...cu, [khoa]: gt }));
    setThongBao(null);
  }

  function luu() {
    batDau(async () => {
      const kq = await luuNoiDung(nhom.id, giaTri);
      if (!kq.ok) {
        setThongBao({ ok: false, chu: kq.loi ?? "Có lỗi, bạn thử lại." });
        return;
      }
      // Ô bị xoá trống thì web quay về chữ mặc định, hiện lại cho khớp
      const moi = Object.fromEntries(
        nhom.cacO.map((o) => [o.khoa, giaTri[o.khoa].trim() || o.macDinh]),
      );
      setGiaTri(moi);
      setDaLuu(moi);
      setThongBao({ ok: true, chu: kq.thongBao ?? "Đã lưu." });
    });
  }

  return (
    <form
      id={nhom.id}
      onSubmit={(e) => {
        e.preventDefault();
        luu();
      }}
      className="scroll-mt-6 rounded-lg border border-kem-300 bg-white p-4 sm:p-6"
    >
      <h2 className="font-display text-xl text-muc-900">{nhom.tieuDe}</h2>
      <p className="mt-1 text-sm text-muc-500">{nhom.moTa}</p>

      <div className="mt-5 space-y-5">
        {nhom.cacO.map((o) => (
          <OSua
            key={o.khoa}
            o={o}
            giaTri={giaTri[o.khoa]}
            dat={(gt) => dat(o.khoa, gt)}
          />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <ThongBaoLuu thongBao={thongBao} />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={dangChay || !coSua}
            className="nut-chinh w-full sm:w-auto"
          >
            {dangChay && <Loader2 className="h-4 w-4 animate-spin" />}
            Lưu phần này
          </button>
          {coSua && (
            <span className="text-sm font-medium text-son-700">
              Có thay đổi chưa lưu
            </span>
          )}
        </div>
      </div>
    </form>
  );
}

function OSua({
  o,
  giaTri,
  dat,
}: {
  o: ONoiDung;
  giaTri: string;
  dat: (giaTri: string) => void;
}) {
  const id = `nd-${o.khoa}`;

  if (o.kieu === "tat") {
    return (
      <label className="flex cursor-pointer gap-3 rounded-md border border-kem-300 p-4">
        <input
          type="checkbox"
          checked={giaTri === "true"}
          onChange={(e) => dat(String(e.target.checked))}
          className="mt-0.5 h-5 w-5 shrink-0 accent-la-700"
        />
        <span>
          <span className="block text-[15px] font-medium text-muc-800">
            {o.nhan}
          </span>
          {o.moTa && (
            <span className="mt-0.5 block text-[13px] text-muc-500">
              {o.moTa}
            </span>
          )}
        </span>
      </label>
    );
  }

  const chung = {
    id,
    value: giaTri,
    "aria-describedby": o.moTa ? `${id}-moTa` : undefined,
    className: "o-nhap",
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="nhan-o-nhap">
          {o.nhan}
        </label>
        {giaTri !== o.macDinh && (
          <button
            type="button"
            onClick={() => dat(o.macDinh)}
            className="mb-1.5 inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-la-700 underline-offset-4 hover:underline"
          >
            <RotateCcw aria-hidden className="h-3.5 w-3.5" />
            Lấy lại chữ gốc
          </button>
        )}
      </div>
      {o.kieu === "doan" ? (
        <textarea
          {...chung}
          rows={o.soDong ?? 3}
          onChange={(e) => dat(e.target.value)}
          className="o-nhap resize-y leading-relaxed"
        />
      ) : (
        <input
          {...chung}
          type={o.kieu === "link" ? "url" : "text"}
          inputMode={o.kieu === "tien" ? "numeric" : undefined}
          onChange={(e) => dat(e.target.value)}
        />
      )}
      {o.moTa && (
        <p id={`${id}-moTa`} className="mt-1 text-[13px] text-muc-500">
          {o.moTa}
        </p>
      )}
    </div>
  );
}
