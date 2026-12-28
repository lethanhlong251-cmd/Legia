import { NextResponse, type NextRequest } from "next/server";
import { CAC_NGON_NGU, NGON_NGU_MAC_DINH } from "@/i18n";
import { laQuanTriVien, trangTamDong, webDangTamDong } from "@/lib/tam-dong";

/**
 * Tự động thêm mã ngôn ngữ vào đường dẫn.
 *   /               →  /vi
 *   /san-pham       →  /vi/san-pham
 *   /en/san-pham    →  /vi/san-pham (web đã bỏ tiếng Anh)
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

  // Bản tiếng Anh đã bỏ: link cũ chuyển hẳn sang trang tiếng Việt tương ứng,
  // để khách và Google không gặp trang lỗi
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/vi${pathname.slice(3)}`;
    return NextResponse.redirect(url, 308);
  }

  const daCoNgonNgu = CAC_NGON_NGU.some(
    (ng) => pathname === `/${ng}` || pathname.startsWith(`/${ng}/`),
  );
  if (daCoNgonNgu) return NextResponse.next();

  const urlMoi = request.nextUrl.clone();
  urlMoi.pathname = `/${NGON_NGU_MAC_DINH}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(urlMoi);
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
