import "server-only";

import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";

/**
 * Mật khẩu xoá đơn, tách riêng với mật khẩu đăng nhập. Chủ shop đổi trong
 * /admin → Cài đặt, bản mã hoá lưu ở bảng SiteSetting. Chưa đổi lần nào thì
 * dùng bản mặc định dưới đây. Không ghi mật khẩu thật vào code hay ghi chú.
 */
const KHOA = "matKhauXoaDonHash";
const MA_HOA_MAC_DINH =
  "$2b$12$7eFKtaMuiTmk0o50K/J1VeMjj11/6xrsz2mEAng6Ia5dg0krxJM5O";

export async function dungMatKhauXoaDon(matKhau: string) {
  const muc = await prisma.siteSetting.findUnique({ where: { key: KHOA } });
  return bcrypt.compare(matKhau, muc?.value || MA_HOA_MAC_DINH);
}

export async function luuMatKhauXoaDon(matKhauMoi: string) {
  const value = await bcrypt.hash(matKhauMoi, 12);
  await prisma.siteSetting.upsert({
    where: { key: KHOA },
    update: { value },
    create: { key: KHOA, value },
  });
}
