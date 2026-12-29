"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Minus, Plus, Search, Trash2, Undo2 } from "lucide-react";

import { suaDonHang } from "@/app/actions/quan-tri";
import { dinhDangTien, taoSlug } from "@/lib/dinh-dang";
import { ThongBaoLuu, type ThongBao } from "./thong-bao-luu";

type ThongTin = {
  customerName: string;
  phone: string;
  address: string;
  province: string;
  note: string;
};

type MonTrongDon = {
  id: string;
  variantId: string | null;
  ten: string;
  nhan: string;
  anh: string | null;
  gia: number;
  soLuong: number;
  ton: number | null;
};

type MonDeChon = {
  variantId: string;
  ten: string;
  nhan: string;
  sku: string;
  anh: string | null;
  gia: number;
  ton: number | null;
  conBan: boolean;
};

/** Một dòng trên form. Món cũ có `id`, món vừa thêm thì không. */
type Dong = Omit<MonTrongDon, "id"> & {
  id: string | null;
  soLuongCu: number;
};

const TOI_DA = 99;

export function MauSuaDon({
  idDon,
  phienBan,
  suaDuocMon,
  phiShip,
  tongCu,
  thongTin,
  cacMon,
  danhSachChon,
}: {
  idDon: string;
  phienBan: string;
  suaDuocMon: boolean;
  phiShip: number;
  tongCu: number;
  thongTin: ThongTin;
  cacMon: MonTrongDon[];
  danhSachChon: MonDeChon[];
}) {
  const router = useRouter();
  const [dangLuu, batDau] = useTransition();
  const [thongBao, setThongBao] = useState<ThongBao>(null);
  const [tt, setTt] = useState(thongTin);
  const [dong, setDong] = useState<Dong[]>(() =>
    cacMon.map((m) => ({ ...m, soLuongCu: m.soLuong })),
  );
  const [timKiem, setTimKiem] = useState("");

  const doiMon = dong.some((d) => d.soLuong !== d.soLuongCu);
  const doiThongTin = (Object.keys(tt) as (keyof ThongTin)[]).some(
    (k) => tt[k].trim() !== thongTin[k],
  );
  const tienHang = dong.reduce((t, d) => t + d.gia * d.soLuong, 0);
  const tongMoi = doiMon ? tienHang + phiShip : tongCu;

  // Tìm không cần gõ dấu: "khuon xoi" vẫn ra "Khuôn xôi"
  const tuKhoa = taoSlug(timKiem).split("-").filter(Boolean);
  const ketQuaTim = danhSachChon.filter((m) => {
    const chu = taoSlug(`${m.ten} ${m.nhan} ${m.sku}`);
    return tuKhoa.every((t) => chu.includes(t));
  });

  /** Số nhiều nhất đặt được: số đơn đang giữ cộng số còn trong kho */
  const toiDa = (d: Dong) =>
    d.ton === null
      ? TOI_DA
      : Math.min(TOI_DA, Math.max(d.soLuongCu, d.soLuongCu + d.ton));

  function datSoLuong(viTri: number, so: number) {
    setThongBao(null);
    setDong((cu) =>
      cu.flatMap((d, i) => {
        if (i !== viTri) return [d];
        // Món vừa thêm mà về 0 thì bỏ hẳn dòng, món cũ thì gạch đi để còn lấy lại
        if (so <= 0 && d.id === null) return [];
        return [{ ...d, soLuong: Math.min(Math.max(so, 0), toiDa(d)) }];
      }),
    );
  }

  function themMon(m: MonDeChon) {
    const viTri = dong.findIndex((d) => d.variantId === m.variantId);
    if (viTri >= 0) {
      datSoLuong(viTri, dong[viTri].soLuong + 1);
      return;
    }
    setThongBao(null);
    setDong((cu) => [
      ...cu,
      {
        id: null,
        variantId: m.variantId,
        ten: m.ten,
        nhan: m.nhan,
        anh: m.anh,
        gia: m.gia,
        ton: m.ton,
        soLuong: 1,
        soLuongCu: 0,
      },
    ]);
  }

  function luu(e: React.FormEvent) {
    e.preventDefault();
    setThongBao(null);
    batDau(async () => {
      try {
        const kq = await suaDonHang(idDon, {
          phienBan,
          ...tt,
          monCu: dong.flatMap((d) =>
            d.id ? [{ id: d.id, quantity: d.soLuong }] : [],
          ),
          monMoi: dong.flatMap((d) =>
            !d.id && d.variantId
              ? [{ variantId: d.variantId, quantity: d.soLuong }]
              : [],
          ),
        });
        if (kq.ok) {
          router.push(`/admin/don-hang/${idDon}`);
        } else {
          setThongBao({ ok: false, chu: kq.loi ?? "Có lỗi xảy ra." });
        }
      } catch {
        setThongBao({
          ok: false,
          chu: "Chưa lưu được. Kiểm tra mạng rồi bấm lưu lại.",
        });
      }
    });
  }

  const oNhap = (khoa: keyof ThongTin) => ({
    id: khoa,
    value: tt[khoa],
    className: "o-nhap",
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setThongBao(null);
      setTt({ ...tt, [khoa]: e.target.value });
    },
  });

  return (
    <form onSubmit={luu} className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
      <div className="min-w-0 space-y-6">
        {/* ---------- Thông tin nhận hàng ---------- */}
        <section className="rounded-lg border border-kem-300 bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg text-muc-900">
            Thông tin nhận hàng
          </h2>
          {!suaDuocMon && (
            <p className="mt-3 rounded-md bg-amber-100 p-3 text-sm text-amber-800">
              Đơn đang giao nên chỉ sửa được phần này. Sửa ở đây không tự đổi
              trên SPX, bạn nhớ báo cả bên vận chuyển.
            </p>
          )}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="customerName" className="nhan-o-nhap">
                Người nhận
              </label>
              <input {...oNhap("customerName")} required minLength={2} maxLength={120} />
            </div>
            <div>
              <label htmlFor="phone" className="nhan-o-nhap">
                Điện thoại
              </label>
              <input {...oNhap("phone")} type="tel" required maxLength={20} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="nhan-o-nhap">
                Địa chỉ
              </label>
              <textarea {...oNhap("address")} rows={2} required minLength={5} maxLength={500} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="province" className="nhan-o-nhap">
                Tỉnh / Thành phố
              </label>
              <input {...oNhap("province")} maxLength={120} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="note" className="nhan-o-nhap">
                Ghi chú của khách
              </label>
              <textarea {...oNhap("note")} rows={2} maxLength={1000} />
            </div>
          </div>
        </section>

        {/* ---------- Các món ---------- */}
        {suaDuocMon && (
          <section className="overflow-hidden rounded-lg border border-kem-300 bg-white">
            <h2 className="border-b border-kem-300 px-5 py-4 font-display text-lg text-muc-900 sm:px-6">
              Sản phẩm trong đơn
            </h2>
            <ul className="divide-y divide-kem-200">
              {dong.map((d, i) => {
                const daBo = d.soLuong === 0;
                return (
                  <li
                    key={d.id ?? `moi-${d.variantId}`}
                    className="flex gap-4 px-5 py-4 sm:px-6"
                  >
                    <AnhNho url={d.anh} mo={daBo} />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-medium ${daBo ? "text-muc-400 line-through" : "text-muc-900"}`}
                      >
                        {d.ten}
                      </p>
                      <p className="text-[13px] text-muc-500">
                        {d.nhan} · {dinhDangTien(d.gia)}
                        {d.id === null && (
                          <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                            Mới thêm
                          </span>
                        )}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                        {daBo ? (
                          <button
                            type="button"
                            onClick={() => datSoLuong(i, d.soLuongCu)}
                            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-son-700 hover:underline"
                          >
                            <Undo2 className="h-4 w-4" />
                            Lấy lại món này
                          </button>
                        ) : (
                          <>
                            <div className="inline-flex items-center rounded-md border border-kem-400">
                              <button
                                type="button"
                                aria-label={`Bớt ${d.ten} ${d.nhan}`}
                                disabled={d.soLuong <= 1}
                                onClick={() => datSoLuong(i, d.soLuong - 1)}
                                className="grid h-10 w-10 place-items-center text-muc-700 hover:text-son-700 disabled:opacity-30"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span
                                aria-live="polite"
                                className="w-9 text-center text-[15px] font-semibold tabular-nums"
                              >
                                {d.soLuong}
                              </span>
                              <button
                                type="button"
                                aria-label={`Thêm ${d.ten} ${d.nhan}`}
                                disabled={d.soLuong >= toiDa(d)}
                                onClick={() => datSoLuong(i, d.soLuong + 1)}
                                className="grid h-10 w-10 place-items-center text-muc-700 hover:text-son-700 disabled:opacity-30"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Bỏ ${d.ten} ${d.nhan} khỏi đơn`}
                              onClick={() => datSoLuong(i, 0)}
                              className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muc-500 hover:text-son-700"
                            >
                              <Trash2 className="h-4 w-4" />
                              Bỏ
                            </button>
                            {d.ton !== null && d.soLuong >= toiDa(d) && (
                              <span className="text-xs text-amber-800">
                                Kho không còn thêm
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    <p className="shrink-0 font-semibold text-muc-900">
                      {dinhDangTien(d.gia * d.soLuong)}
                    </p>
                  </li>
                );
              })}
            </ul>

            {/* ---------- Thêm món ---------- */}
            <div className="border-t border-kem-300 bg-kem-50 px-5 py-5 sm:px-6">
              <label htmlFor="timMon" className="nhan-o-nhap">
                Thêm sản phẩm vào đơn
              </label>
              <div className="relative">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muc-400"
                />
                <input
                  id="timMon"
                  type="search"
                  value={timKiem}
                  onChange={(e) => setTimKiem(e.target.value)}
                  onKeyDown={(e) => {
                    // Enter trong ô tìm không được lưu đơn
                    if (e.key === "Enter") e.preventDefault();
                  }}
                  placeholder="Gõ tên, cỡ hoặc mã sản phẩm"
                  className="o-nhap !pl-10"
                />
              </div>
              <ul className="mt-3 max-h-80 divide-y divide-kem-200 overflow-y-auto rounded-md border border-kem-300 bg-white">
                {ketQuaTim.map((m) => {
                  const trongDon = dong.find((d) => d.variantId === m.variantId);
                  const khoa = trongDon
                    ? trongDon.soLuong >= toiDa(trongDon)
                    : !m.conBan;
                  return (
                    <li key={m.variantId} className="flex items-center gap-3 px-3 py-2.5">
                      <AnhNho url={m.anh} nho mo={khoa} />
                      <div className="min-w-0 flex-1 text-sm">
                        <p className="font-medium text-muc-900">{m.ten}</p>
                        <p className="text-[13px] text-muc-500">
                          {m.nhan} · {dinhDangTien(m.gia)}
                          {m.ton !== null && m.ton > 0 && ` · kho còn ${m.ton}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={khoa}
                        aria-label={`Thêm vào đơn: ${m.ten} ${m.nhan}`}
                        onClick={() => themMon(m)}
                        className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md border border-kem-400 px-3 text-[13px] font-semibold text-muc-700 hover:border-son-700 hover:text-son-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {khoa ? (
                          "Hết hàng"
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Thêm
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
                {ketQuaTim.length === 0 && (
                  <li className="px-4 py-6 text-center text-sm text-muc-500">
                    Không có sản phẩm nào khớp.
                  </li>
                )}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* ---------- Tổng tiền và nút lưu ---------- */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <div className="space-y-5 rounded-lg border border-kem-300 bg-white p-5 sm:p-6">
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muc-600">Tiền hàng</dt>
              <dd className="font-medium">{dinhDangTien(tongMoi - phiShip)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muc-600">Phí vận chuyển</dt>
              <dd className="font-medium">
                {phiShip === 0 ? "Miễn phí" : dinhDangTien(phiShip)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-kem-300 pt-2.5">
              <dt className="font-semibold text-muc-800">Khách phải trả (COD)</dt>
              <dd className="font-display text-xl font-semibold text-son-700">
                {dinhDangTien(tongMoi)}
              </dd>
            </div>
            {tongMoi !== tongCu && (
              <div className="flex justify-between text-[13px] text-muc-500">
                <dt>Trước khi sửa</dt>
                <dd className="line-through">{dinhDangTien(tongCu)}</dd>
              </div>
            )}
          </dl>

          <ThongBaoLuu thongBao={thongBao} />

          <div className="space-y-2.5">
            <button
              type="submit"
              disabled={dangLuu || !(doiMon || doiThongTin)}
              className="nut-chinh w-full"
            >
              {dangLuu && <Loader2 className="h-4 w-4 animate-spin" />}
              Lưu thay đổi
            </button>
            <Link href={`/admin/don-hang/${idDon}`} className="nut-phu w-full">
              Không sửa nữa
            </Link>
          </div>
        </div>
      </div>
    </form>
  );
}

function AnhNho({
  url,
  nho = false,
  mo = false,
}: {
  url: string | null;
  nho?: boolean;
  mo?: boolean;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-md border border-kem-300 bg-kem-200 ${
        nho ? "h-11 w-11" : "h-16 w-16"
      } ${mo ? "opacity-40" : ""}`}
    >
      {url && (
        <Image src={url} alt="" fill sizes="64px" className="object-cover" />
      )}
    </div>
  );
}
