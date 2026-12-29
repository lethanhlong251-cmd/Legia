/**
 * ĐỊA CHỈ TRANG TRÊN WEBSITE
 * --------------------------
 * Tiếng Việt là ngôn ngữ chính nên địa chỉ không có chữ /vi
 * (chủ shop chốt 29/12/2026):
 *   noiLink("vi", "/san-pham")  →  /san-pham
 *   noiLink("vi")               →  /
 *
 * Thư mục code vẫn là src/app/(site)/[lang]; src/proxy.ts lo phần nối ngầm
 * và chuyển link /vi/... cũ sang địa chỉ mới. Viết link trong web thì luôn
 * dùng hàm này, đừng tự gõ `/${ngonNgu}/...`.
 */
export function noiLink(ngonNgu: string, duong = ""): string {
  if (ngonNgu === "vi") return duong || "/";
  return `/${ngonNgu}${duong}`;
}

/**
 * Bỏ /vi khỏi kết quả của usePathname(). Lúc dựng sẵn trang, máy chủ thấy
 * /vi/san-pham còn trình duyệt thấy /san-pham; không quy về một dạng thì
 * hai bên vẽ khác nhau và React báo lỗi.
 */
export function boMaNgonNgu(duongDan: string): string {
  return duongDan.replace(/^\/vi(?=\/|$)/, "") || "/";
}
