"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";

import { xoaDonDaHuy } from "@/app/actions/quan-tri";
import { dinhDangTien } from "@/lib/dinh-dang";

export type DonChoXoa = {
  id: string;
  code: string;
  customerName: string;
  total: number;
};

/** Hộp hỏi lại trước khi xoá hẳn đơn, phải nhập đúng mật khẩu xoá đơn */
export function HopXoaDon({
  cacDon,
  khiDong,
  khiXoaXong,
  veDanhSach = false,
}: {
  cacDon: DonChoXoa[];
  khiDong: () => void;
  khiXoaXong?: (thongBao: string) => void;
  /** Xoá xong thì về danh sách, dùng khi đang đứng ở trang của chính đơn đó */
  veDanhSach?: boolean;
}) {
  const hop = useRef<HTMLDialogElement>(null);
  const [matKhau, setMatKhau] = useState("");
  const [loi, setLoi] = useState("");
  const [dangXoa, batDau] = useTransition();

  useEffect(() => {
    const o = hop.current;
    o?.showModal();
    return () => o?.close();
  }, []);

  function xoa() {
    setLoi("");
    batDau(async () => {
      const kq = await xoaDonDaHuy(
        cacDon.map((d) => d.id),
        matKhau,
        veDanhSach,
      );
      if (kq.ok) {
        khiXoaXong?.(kq.thongBao ?? "Đã xoá.");
      } else {
        setLoi(kq.loi ?? "Có lỗi.");
        setMatKhau("");
      }
    });
  }

  return (
    <dialog
      ref={hop}
      aria-labelledby="tieu-de-xoa-don"
      onCancel={(e) => {
        e.preventDefault();
        if (!dangXoa) khiDong();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-kem-300 bg-white p-6 text-left text-muc-800 backdrop:bg-black/50"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          xoa();
        }}
      >
        <h2 id="tieu-de-xoa-don" className="font-display text-lg text-muc-900">
          Xoá hẳn {cacDon.length} đơn đã huỷ?
        </h2>
        <ul className="mt-3 max-h-40 divide-y divide-kem-200 overflow-y-auto rounded-md border border-kem-300 text-[13px]">
          {cacDon.map((d) => (
            <li key={d.id} className="flex justify-between gap-3 px-3 py-2">
              <span className="min-w-0">
                <strong>{d.code}</strong> · {d.customerName}
              </span>
              <span className="shrink-0">{dinhDangTien(d.total)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px] font-medium text-son-700">
          Đơn đã xoá sẽ mất hẳn, không lấy lại được.
        </p>

        <label htmlFor="mat-khau-xoa-don" className="nhan-o-nhap mt-4 block">
          Mật khẩu xoá đơn
        </label>
        <input
          id="mat-khau-xoa-don"
          type="password"
          autoComplete="off"
          autoFocus
          required
          value={matKhau}
          onChange={(e) => setMatKhau(e.target.value)}
          className="o-nhap"
        />
        {loi && (
          <p
            role="alert"
            className="mt-2 rounded-md bg-son-50 px-3 py-2 text-[13px] text-son-800"
          >
            {loi}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={khiDong}
            disabled={dangXoa}
            className="nut-phu !py-2 !text-[13px]"
          >
            Không xoá
          </button>
          <button
            type="submit"
            disabled={dangXoa || !matKhau}
            className="nut-chinh !py-2 !text-[13px] disabled:opacity-50"
          >
            {dangXoa ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Xoá hẳn
          </button>
        </div>
      </form>
    </dialog>
  );
}

/** Nút xoá đặt ở trang chi tiết một đơn */
export function NutXoaDon({ don }: { don: DonChoXoa }) {
  const [mo, setMo] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setMo(true)}
        className="nut-phu !py-2 !text-[13px] !text-son-700"
      >
        <Trash2 className="h-3.5 w-3.5" />
        Xoá đơn
      </button>
      {mo && (
        <HopXoaDon cacDon={[don]} khiDong={() => setMo(false)} veDanhSach />
      )}
    </>
  );
}
