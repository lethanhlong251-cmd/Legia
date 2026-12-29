"use client";

import { useActionState } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";

import { doiMatKhauXoaDon, type KetQua } from "@/app/actions/quan-tri";

export function MauDoiMatKhauXoaDon() {
  const [ketQua, gui, dangChay] = useActionState<KetQua | null, FormData>(
    doiMatKhauXoaDon,
    null,
  );

  return (
    <form
      action={gui}
      className="space-y-5 rounded-lg border border-kem-300 bg-white p-6"
    >
      <div>
        <h2 className="font-display text-lg text-muc-900">
          Đổi mật khẩu xoá đơn
        </h2>
        <p className="mt-1 text-[13px] text-muc-500">
          Mật khẩu này được hỏi mỗi khi xoá đơn đã huỷ.
        </p>
      </div>

      <div>
        <label htmlFor="xoaDonMatKhauDangNhap" className="nhan-o-nhap">
          Mật khẩu đăng nhập trang quản trị
        </label>
        <input
          id="xoaDonMatKhauDangNhap"
          name="matKhauDangNhap"
          type="password"
          autoComplete="current-password"
          required
          className="o-nhap"
        />
      </div>

      <div>
        <label htmlFor="xoaDonMatKhauMoi" className="nhan-o-nhap">
          Mật khẩu xoá đơn mới
        </label>
        <input
          id="xoaDonMatKhauMoi"
          name="matKhauMoi"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          className="o-nhap"
        />
        <p className="mt-1 text-[11px] text-muc-500">Ít nhất 6 ký tự</p>
      </div>

      <div>
        <label htmlFor="xoaDonNhapLai" className="nhan-o-nhap">
          Nhập lại mật khẩu xoá đơn mới
        </label>
        <input
          id="xoaDonNhapLai"
          name="nhapLai"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          className="o-nhap"
        />
      </div>

      {ketQua && (
        <div
          className={`flex gap-2.5 rounded-md p-3 ${
            ketQua.ok
              ? "bg-emerald-50 text-emerald-800"
              : "bg-son-50 text-son-800"
          }`}
        >
          {ketQua.ok ? (
            <Check className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <p className="text-[13px]">{ketQua.thongBao ?? ketQua.loi}</p>
        </div>
      )}

      <button type="submit" disabled={dangChay} className="nut-phu w-full">
        {dangChay && <Loader2 className="h-4 w-4 animate-spin" />}
        Đổi mật khẩu xoá đơn
      </button>
    </form>
  );
}
