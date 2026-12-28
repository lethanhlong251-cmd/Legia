/**
 * PHÍ VẬN CHUYỂN ĐỒNG GIÁ
 * -----------------------
 * Mỗi đơn cộng thêm đúng số này, dù mua một hay nhiều món, giao toàn quốc.
 * Muốn đổi phí: chỉ sửa PHI_SHIP, mọi chữ và số trên web tự đổi theo.
 */
export const PHI_SHIP = 10000;

/** Để chèn vào câu chữ: "10.000đ" và "10,000 VND" */
export const PHI_SHIP_CHU = {
  vi: `${PHI_SHIP.toLocaleString("vi-VN")}đ`,
  en: `${PHI_SHIP.toLocaleString("en-US")} VND`,
};
