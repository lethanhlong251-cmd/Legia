import { dinhDangTien, type NgonNgu } from "./dinh-dang";

/**
 * PHÍ VẬN CHUYỂN ĐỒNG GIÁ
 * -----------------------
 * Mỗi đơn cộng thêm một mức phí, dù mua một hay nhiều món, giao toàn quốc.
 * Mức phí đang dùng nằm trong /admin → Nội dung web. Số dưới đây chỉ dùng khi
 * chưa ai sửa gì ở đó.
 */
export const PHI_SHIP_MAC_DINH = 10000;

/** Để chèn vào câu chữ thay cho {ship}: "10.000đ" */
export function chuPhiShip(phi: number, ngonNgu: NgonNgu = "vi") {
  return ngonNgu === "vi"
    ? `${phi.toLocaleString("vi-VN")}đ`
    : `${phi.toLocaleString("en-US")} VND`;
}

/** Hiện ở dòng "Phí vận chuyển" */
export function hienPhiShip(phi: number, ngonNgu: NgonNgu = "vi") {
  if (phi === 0) return ngonNgu === "vi" ? "Miễn phí" : "Free";
  return dinhDangTien(phi, ngonNgu);
}
