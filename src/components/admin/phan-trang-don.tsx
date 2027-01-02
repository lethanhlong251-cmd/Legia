"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  CAC_MUC_MOI_TRANG,
  COOKIE_MOI_TRANG,
  duongDanLoc,
  type ThamSoLoc,
} from "@/lib/loc-don-hang";

/** Các số trang cần hiện: trang đầu, trang cuối, trang đang xem và hai bên */
function cacSoTrang(trang: number, soTrang: number): (number | "...")[] {
  const so = [1, trang - 1, trang, trang + 1, soTrang].filter(
    (t) => t >= 1 && t <= soTrang,
  );
  const kq: (number | "...")[] = [];
  let truoc = 0;
  for (const t of [...new Set(so)].sort((a, b) => a - b)) {
    if (t - truoc === 2) kq.push(t - 1);
    else if (t - truoc > 2) kq.push("...");
    kq.push(t);
    truoc = t;
  }
  return kq;
}

const NUT =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md border px-2.5 text-[13px] font-medium";
const NUT_BAM = `${NUT} border-kem-400 bg-white text-muc-700 transition-colors hover:border-son-700 hover:text-son-700`;
const NUT_TAT = `${NUT} border-kem-300 bg-kem-100 text-muc-400`;

/** Thanh chọn số đơn mỗi trang và chuyển trang, đặt ở cả trên lẫn dưới bảng */
export function PhanTrangDon({
  loc,
  trang,
  soTrang,
  moiTrang,
  tongDon,
}: {
  loc: ThamSoLoc;
  trang: number;
  soTrang: number;
  moiTrang: number;
  tongDon: number;
}) {
  const router = useRouter();
  const [dangChay, batDau] = useTransition();

  const dau = (trang - 1) * moiTrang + 1;
  const cuoi = Math.min(trang * moiTrang, tongDon);

  function doiMoiTrang(so: string) {
    // Nhớ lựa chọn trên máy này một năm, lần sau mở ra khỏi chọn lại
    document.cookie = `${COOKIE_MOI_TRANG}=${so}; path=/admin; max-age=31536000; samesite=lax`;
    batDau(() => {
      router.push(duongDanLoc(loc, { trang: 1 }), { scroll: false });
      router.refresh();
    });
  }

  return (
    <div
      className={`mt-4 flex flex-wrap items-center justify-between gap-3 ${
        dangChay ? "opacity-60" : ""
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muc-600">
        <label className="flex items-center gap-2">
          Hiện tối đa
          <select
            value={moiTrang}
            disabled={dangChay}
            onChange={(e) => doiMoiTrang(e.target.value)}
            className="h-9 cursor-pointer rounded-md border border-kem-400 bg-white px-2 font-medium text-muc-700 outline-none hover:border-son-700 focus-visible:ring-2 focus-visible:ring-son-700"
          >
            {CAC_MUC_MOI_TRANG.map((so) => (
              <option key={so} value={so}>
                {so}
              </option>
            ))}
          </select>
          đơn mỗi trang
        </label>
        <span>
          Đang xem đơn{" "}
          <strong className="text-muc-900">
            {dau}–{cuoi}
          </strong>{" "}
          trong tổng số <strong className="text-muc-900">{tongDon}</strong>
        </span>
      </div>

      {soTrang > 1 && (
        <nav aria-label="Chuyển trang" className="flex flex-wrap gap-1.5">
          {trang > 1 ? (
            <Link href={duongDanLoc(loc, { trang: trang - 1 })} className={NUT_BAM}>
              <ChevronLeft className="h-4 w-4" />
              Trang trước
            </Link>
          ) : (
            <span aria-disabled="true" className={NUT_TAT}>
              <ChevronLeft className="h-4 w-4" />
              Trang trước
            </span>
          )}

          {cacSoTrang(trang, soTrang).map((t, i) =>
            t === "..." ? (
              <span
                key={`cach-${i}`}
                className="inline-flex h-9 items-center px-1 text-muc-500"
              >
                …
              </span>
            ) : t === trang ? (
              <span
                key={t}
                aria-current="page"
                className={`${NUT} border-son-700 bg-son-700 text-kem-50`}
              >
                {t}
              </span>
            ) : (
              <Link
                key={t}
                href={duongDanLoc(loc, { trang: t })}
                aria-label={`Trang ${t}`}
                className={NUT_BAM}
              >
                {t}
              </Link>
            ),
          )}

          {trang < soTrang ? (
            <Link href={duongDanLoc(loc, { trang: trang + 1 })} className={NUT_BAM}>
              Trang tiếp
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <span aria-disabled="true" className={NUT_TAT}>
              Trang tiếp
              <ChevronRight className="h-4 w-4" />
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
