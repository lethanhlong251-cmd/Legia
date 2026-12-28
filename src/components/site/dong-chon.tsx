"use client";

import Image from "next/image";
import { Check } from "lucide-react";

/**
 * Một dòng chọn: ô tích, ảnh, tên và giá. Cả dòng là nhãn của ô tích nên
 * bấm vào đâu cũng được. Phải có `relative`: ô tích thật bị ẩn bằng vị trí
 * tuyệt đối, thiếu nó thì lúc bấm trình duyệt cuộn lệch cả bảng chọn.
 */
export function DongChon({
  anh,
  ten,
  gia,
  dang,
  conHang,
  khoa = false,
  nhan,
  giaGach,
  ghiChu,
  onDoi,
}: {
  anh: string | null;
  ten: string;
  gia: string;
  dang: boolean;
  conHang: boolean;
  /** Lựa chọn bắt buộc, khách không bỏ tích được */
  khoa?: boolean;
  nhan?: string;
  /** Giá cũ, hiện gạch ngang */
  giaGach?: string;
  ghiChu?: string;
  onDoi?: () => void;
}) {
  return (
    <label
      className={`relative flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-son-700 ${
        dang
          ? "border-la-700 bg-la-50 ring-1 ring-inset ring-la-700"
          : "border-kem-400 bg-white"
      } ${
        !conHang
          ? "cursor-not-allowed opacity-45"
          : khoa
            ? "cursor-default"
            : dang
              ? "cursor-pointer"
              : "cursor-pointer hover:border-la-700"
      }`}
    >
      <input
        type="checkbox"
        className="sr-only"
        checked={dang}
        disabled={khoa || !conHang}
        onChange={() => onDoi?.()}
      />
      <span
        aria-hidden
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
          dang ? "border-la-700 bg-la-700 text-white" : "border-muc-400 bg-white"
        }`}
      >
        {dang && <Check className="h-4 w-4" strokeWidth={3.5} />}
      </span>
      <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-kem-200">
        {anh && (
          <Image src={anh} alt="" fill sizes="56px" className="object-cover" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold leading-snug text-muc-800">
          {ten}
          {nhan && (
            <span className="rounded-full bg-la-100 px-2.5 py-0.5 text-[13px] text-la-800">
              {nhan}
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-[15px] text-muc-500">
          {gia}
          {giaGach && (
            <span className="ml-2 text-[13px] line-through">{giaGach}</span>
          )}
        </span>
        {ghiChu && (
          <span className="mt-0.5 block text-[13px] text-muc-500">
            {ghiChu}
          </span>
        )}
      </span>
    </label>
  );
}
