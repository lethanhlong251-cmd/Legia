"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";

import { dinhDangTien } from "@/lib/dinh-dang";
import { useGioHang } from "@/lib/gio-hang";
import { monCuaBo, type BoGhep, type CoKhuon } from "@/lib/ghep-khuon";
import { theoNgonNgu, type BanDich, type NgonNgu } from "@/i18n";

/** Mặt được chọn sẵn khi mở một cỡ: mặt đầu tiên còn hàng */
const matMacDinh = (c: CoKhuon) => {
  const m = c.mat.find((x) => x.inStock);
  return m ? [m.id] : [];
};
const coMacDinh = (b: BoGhep) =>
  Math.max(
    0,
    b.cacCo.findIndex((c) => c.vo.inStock),
  );

/**
 * CÔNG CỤ GHÉP KHUÔN
 * ------------------
 * Chọn cỡ → chọn một hoặc nhiều mặt → thấy ngay tổng tiền cả bộ.
 * Shop không bán lẻ vỏ hay mặt: vỏ luôn nằm trong bộ, khách chọn ít nhất 1 mặt.
 *
 * Dùng ở trang chủ (nhiều mẫu, có nút đổi mẫu) và trang chi tiết (một mẫu).
 */
export function GhepKhuon({
  ngonNgu,
  t,
  cacBo,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  cacBo: BoGhep[];
}) {
  const vi = ngonNgu === "vi";
  const router = useRouter();
  const { them } = useGioHang();

  const [viTriBo, setViTriBo] = useState(0);
  const [viTriCo, setViTriCo] = useState(() => coMacDinh(cacBo[0]));
  const [matChon, setMatChon] = useState<string[]>(() =>
    matMacDinh(cacBo[0].cacCo[coMacDinh(cacBo[0])]),
  );
  const [vuaThem, setVuaThem] = useState(false);

  const bo = cacBo[viTriBo];
  const co = bo.cacCo[viTriCo];
  const cacMat = co.mat.filter((m) => matChon.includes(m.id));
  const tong = co.vo.price + cacMat.reduce((s, m) => s + m.price, 0);
  const datDuoc = bo.inStock && cacMat.length > 0 && co.vo.inStock;

  function doiBo(i: number) {
    const c = coMacDinh(cacBo[i]);
    setViTriBo(i);
    setViTriCo(c);
    setMatChon(matMacDinh(cacBo[i].cacCo[c]));
  }

  function doiCo(i: number) {
    // Đổi cỡ thì giữ nguyên các hoa văn đã chọn, chỉ đổi sang mặt cùng tên
    const ten = cacMat.map((m) => m.tenVi);
    const giuLai = bo.cacCo[i].mat
      .filter((m) => m.inStock && ten.includes(m.tenVi))
      .map((m) => m.id);
    setViTriCo(i);
    setMatChon(giuLai.length ? giuLai : matMacDinh(bo.cacCo[i]));
  }

  function batTatMat(id: string) {
    setMatChon((cu) =>
      cu.includes(id) ? cu.filter((x) => x !== id) : [...cu, id],
    );
  }

  function themCaBo(moNgan: boolean) {
    if (!datDuoc) return false;
    const mon = monCuaBo(bo, co, cacMat, ngonNgu);
    mon.forEach((m, i) => them(m, 1, moNgan && i === mon.length - 1));
    return true;
  }

  const nutChon = (dang: boolean) =>
    `min-h-11 rounded-full border px-5 text-[15px] font-semibold transition-colors ${
      dang
        ? "border-la-800 bg-la-800 text-white"
        : "border-kem-400 bg-white text-muc-700 hover:border-la-700"
    }`;

  return (
    <div>
      {cacBo.length > 1 && (
        <div
          role="group"
          aria-label={vi ? "Chọn mẫu khuôn" : "Choose a mold"}
          className="mb-7 flex flex-wrap gap-2.5"
        >
          {cacBo.map((b, i) => (
            <button
              key={b.slug}
              type="button"
              aria-pressed={i === viTriBo}
              onClick={() => doiBo(i)}
              className={nutChon(i === viTriBo)}
            >
              {theoNgonNgu(ngonNgu, b.nameVi, b.nameEn)}
            </button>
          ))}
        </div>
      )}

      <fieldset>
        <legend className="font-display text-xl font-bold text-muc-900">
          {vi ? "Cỡ khuôn" : "Mold size"}
        </legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {bo.cacCo.map((c, i) => (
            <button
              key={c.co}
              type="button"
              aria-pressed={i === viTriCo}
              onClick={() => doiCo(i)}
              className={nutChon(i === viTriCo)}
            >
              {vi ? c.co : c.co.replace(",", ".")}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="font-display text-xl font-bold text-muc-900">
          {vi ? "1. Vỏ khuôn" : "1. Shell"}
        </legend>
        <div className="mt-3">
          {/* Vỏ là lựa chọn bắt buộc: luôn được tích sẵn, không bỏ được */}
          <DongChon
            anh={bo.anhVo ?? bo.anhChinh}
            ten={vi ? `Vỏ khuôn ${co.co}` : `${co.co.replace(",", ".")} shell`}
            gia={
              co.vo.inStock
                ? dinhDangTien(co.vo.price, ngonNgu)
                : t.sanPham.hetHang
            }
            dang={co.vo.inStock}
            khoa
            conHang={co.vo.inStock}
            nhan={vi ? "Bắt buộc" : "Required"}
          />
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="font-display text-xl font-bold text-muc-900">
          {vi ? "2. Mặt khuôn" : "2. Faces"}{" "}
          <span className="font-sans text-[15px] font-normal text-muc-500">
            {vi ? "chọn 1 hoặc nhiều mặt" : "choose one or more"}
          </span>
        </legend>
        <div className="mt-3 space-y-2">
          {co.mat.map((m) => (
            <DongChon
              key={m.id}
              anh={m.anh}
              ten={theoNgonNgu(ngonNgu, m.tenVi, m.tenEn)}
              gia={
                m.inStock ? dinhDangTien(m.price, ngonNgu) : t.sanPham.hetHang
              }
              dang={matChon.includes(m.id)}
              conHang={m.inStock}
              onDoi={() => batTatMat(m.id)}
            />
          ))}
        </div>
      </fieldset>

      <div className="mt-8 rounded-xl bg-la-50 p-5 sm:p-6">
        <dl className="space-y-1.5 text-[15px] text-muc-700">
          <div className="flex justify-between gap-4">
            <dt>{theoNgonNgu(ngonNgu, co.vo.labelVi, co.vo.labelEn)}</dt>
            <dd>{dinhDangTien(co.vo.price, ngonNgu)}</dd>
          </div>
          {cacMat.map((m) => (
            <div key={m.id} className="flex justify-between gap-4">
              <dt>{theoNgonNgu(ngonNgu, m.labelVi, m.labelEn)}</dt>
              <dd>{dinhDangTien(m.price, ngonNgu)}</dd>
            </div>
          ))}
        </dl>

        <p
          aria-live="polite"
          className="mt-4 flex items-baseline justify-between gap-4 border-t border-la-200 pt-4"
        >
          <span className="text-[15px] font-semibold text-muc-800">
            {vi ? "Tổng cả bộ" : "Set total"}
          </span>
          <span className="font-display text-3xl font-bold leading-none text-son-700">
            {dinhDangTien(tong, ngonNgu)}
          </span>
        </p>

        {!datDuoc && (
          <p className="mt-3 text-[15px] font-medium text-son-700">
            {!bo.inStock || !co.vo.inStock
              ? vi
                ? "Cỡ này đang tạm hết hàng. Bạn thử chọn cỡ khác."
                : "This size is out of stock. Try another size."
              : vi
                ? "Chọn ít nhất một mặt khuôn để đặt."
                : "Choose at least one face to order."}
          </p>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!datDuoc}
            onClick={() => {
              if (!themCaBo(true)) return;
              setVuaThem(true);
              setTimeout(() => setVuaThem(false), 2200);
            }}
            className="nut-phu bg-white"
          >
            {vuaThem ? t.sanPham.daThemVaoGio : t.sanPham.themVaoGio}
          </button>
          <button
            type="button"
            disabled={!datDuoc}
            onClick={() => {
              if (themCaBo(false)) router.push(`/${ngonNgu}/thanh-toan`);
            }}
            className="nut-chinh"
          >
            {t.sanPham.muaNgay}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Một dòng chọn: ô tích, ảnh, tên và giá. Cả dòng là nhãn của ô tích nên
 * bấm vào đâu cũng được.
 */
function DongChon({
  anh,
  ten,
  gia,
  dang,
  conHang,
  khoa = false,
  nhan,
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
  onDoi?: () => void;
}) {
  return (
    <label
      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-son-700 ${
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
        <span className="mt-0.5 block text-[15px] text-muc-500">{gia}</span>
      </span>
    </label>
  );
}
