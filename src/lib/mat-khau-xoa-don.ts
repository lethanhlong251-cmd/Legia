import "server-only";

import bcrypt from "bcryptjs";

/**
 * Mật khẩu xoá đơn, tách riêng với mật khẩu đăng nhập. Ở đây chỉ lưu bản mã
 * hoá, không ghi mật khẩu thật vào code hay ghi chú. Muốn đổi thì tạo bản mới:
 *   node -e 'console.log(require("bcryptjs").hashSync("MatKhauMoi", 12))'
 */
const MA_HOA = "$2b$12$7eFKtaMuiTmk0o50K/J1VeMjj11/6xrsz2mEAng6Ia5dg0krxJM5O";

export function dungMatKhauXoaDon(matKhau: string) {
  return bcrypt.compare(matKhau, MA_HOA);
}
