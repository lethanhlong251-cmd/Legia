import { NextResponse, type NextRequest } from "next/server";
import { NGON_NGU_MAC_DINH } from "@/i18n";
import { laQuanTriVien, trangTamDong, webDangTamDong } from "@/lib/tam-dong";

/**
 * Địa chỉ trên web không có mã ngôn ngữ (chủ shop chốt 29/12/2026).
 *   /san-pham       →  giữ nguyên, bên trong lấy trang /vi/san-pham
 *   /vi/san-pham    →  chuyển hẳn sang /san-pham (link cũ)
 *   /en/san-pham    →  chuyển hẳn sang /san-pham (web đã bỏ tiếng Anh)
 *
 * Đây là shop Việt Nam nên website chỉ có tiếng Việt.
 *
 * Ngoài ra: khi website đang TẠM ĐÓNG (bật trong /admin → Cài đặt), khách
 * chỉ thấy trang "Tạm nghỉ". Người đã đăng nhập quản trị vẫn xem bình thường.
 * Xem src/lib/tam-dong.ts.
 */

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    (await webDangTamDong()) &&
    !(await laQuanTriVien((ten) => request.cookies.get(ten)?.value))
  ) {
    return trangTamDong(false);
  }

  // Link cũ có /vi hoặc /en: chuyển hẳn sang địa chỉ mới, để khách và Google
  // không gặp trang lỗi. Gộp dấu / thừa để không thành link ra web khác.
  const linkCu = pathname.match(/^\/(?:vi|en)(\/.*)?$/);
  if (linkCu) {
    const url = request.nextUrl.clone();
    url.pathname = (linkCu[1] ?? "/").replace(/^\/+/, "/");
    return NextResponse.redirect(url, 308);
  }

  // Nối ngầm vào thư mục [lang], địa chỉ khách thấy không đổi
  const urlTrong = request.nextUrl.clone();
  urlTrong.pathname = `/${NGON_NGU_MAC_DINH}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(urlTrong);
}

export const config = {
  matcher: [
    /*
     * Bỏ qua:
     *  - /admin      (trang quản trị, chỉ tiếng Việt)
     *  - /api        (đường dẫn kỹ thuật)
     *  - /_next      (file nội bộ của Next.js)
     *  - /images     (ảnh sản phẩm)
     *  - các file tĩnh có phần mở rộng (.svg, .png, .xml, .txt…)
     */
    "/((?!admin|api|_next|images|uploads|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
