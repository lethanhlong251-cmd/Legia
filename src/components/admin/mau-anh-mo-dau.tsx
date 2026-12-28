"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Check, Loader2, Upload } from "lucide-react";

import {
  chonMauMoDau,
  taiAnhMoDau,
  type KetQua,
} from "@/app/actions/quan-tri";
import { ThongBaoLuu, type ThongBao } from "./thong-bao-luu";

/** Đổi ảnh lớn đầu trang chủ: chọn ảnh của một khuôn, hoặc tải ảnh riêng */
export function MauAnhMoDau({
  anhRieng,
  slugDangChon,
  cacKhuon,
}: {
  anhRieng: string;
  slugDangChon: string;
  cacKhuon: { slug: string; ten: string; anh: string }[];
}) {
  const router = useRouter();
  const oFile = useRef<HTMLInputElement>(null);
  const [thongBao, setThongBao] = useState<ThongBao>(null);
  const [dangChay, batDau] = useTransition();

  function chay(viec: () => Promise<KetQua>) {
    setThongBao(null);
    batDau(async () => {
      const kq = await viec();
      setThongBao({
        ok: kq.ok,
        chu: (kq.ok ? kq.thongBao : kq.loi) ?? "Có lỗi, bạn thử lại.",
      });
      if (oFile.current) oFile.current.value = "";
      router.refresh();
    });
  }

  return (
    <section
      id="anh-lon"
      className="scroll-mt-6 rounded-lg border border-kem-300 bg-white p-4 sm:p-6"
    >
      <h2 className="font-display text-xl text-muc-900">
        Ảnh lớn đầu trang chủ
      </h2>
      <p className="mt-1 text-sm text-muc-500">
        Bấm vào một khuôn để dùng ảnh của khuôn đó, hoặc tải ảnh riêng lên. Nên
        dùng ảnh vuông. Bấm là đổi ngay, không cần lưu.
      </p>

      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {anhRieng && (
          <div className="relative overflow-hidden rounded-lg ring-3 ring-la-700">
            <Image
              src={anhRieng}
              alt="Ảnh bạn tải lên"
              width={240}
              height={240}
              className="aspect-square w-full object-cover"
            />
            <DauChon />
            <p className="px-2 py-1.5 text-[13px] font-medium text-muc-800">
              Ảnh bạn tải lên
            </p>
          </div>
        )}
        {cacKhuon.map((k) => {
          const dang = !anhRieng && k.slug === slugDangChon;
          return (
            <button
              key={k.slug}
              type="button"
              disabled={dangChay || dang}
              aria-pressed={dang}
              onClick={() => chay(() => chonMauMoDau(k.slug))}
              className={`relative overflow-hidden rounded-lg text-left ${
                dang ? "ring-3 ring-la-700" : "ring-1 ring-kem-400 hover:ring-la-700"
              }`}
            >
              <Image
                src={k.anh}
                alt=""
                width={240}
                height={240}
                className="aspect-square w-full object-cover"
              />
              {dang && <DauChon />}
              <span className="line-clamp-2 block px-2 py-1.5 text-[13px] font-medium text-muc-800">
                {k.ten}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-3">
        <input
          ref={oFile}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          aria-label="Chọn ảnh từ máy"
          tabIndex={-1}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const duLieu = new FormData();
            duLieu.set("file", file);
            chay(() => taiAnhMoDau(duLieu));
          }}
        />
        <button
          type="button"
          disabled={dangChay}
          onClick={() => oFile.current?.click()}
          className="nut-phu w-full sm:w-auto"
        >
          {dangChay ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload aria-hidden className="h-4 w-4" />
          )}
          Tải ảnh riêng lên
        </button>
        <ThongBaoLuu thongBao={thongBao} />
      </div>
    </section>
  );
}

function DauChon() {
  return (
    <span className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-la-700 text-white">
      <Check aria-label="Đang dùng" className="h-4 w-4" strokeWidth={3} />
    </span>
  );
}
