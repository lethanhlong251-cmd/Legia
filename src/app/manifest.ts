import type { MetadataRoute } from "next";

import { PHI_SHIP_CHU } from "@/lib/phi-ship";

/**
 * THÔNG TIN KHI KHÁCH LƯU WEBSITE RA MÀN HÌNH CHÍNH ĐIỆN THOẠI
 * ------------------------------------------------------------
 * Khách bấm "Thêm vào màn hình chính" sẽ có một biểu tượng Thach Lan đàng
 * hoàng thay vì ô trắng, và mở ra không có thanh địa chỉ trình duyệt —
 * nhìn gần giống một ứng dụng.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Khuôn xôi Thach Lan",
    short_name: "Thach Lan",
    description:
      `Khuôn đóng xôi nổi hoa văn. Đồng giá ship ${PHI_SHIP_CHU.vi}, nhận hàng kiểm tra rồi mới thanh toán.`,
    start_url: "/vi",
    display: "standalone",
    background_color: "#FBFCF9",
    theme_color: "#0F3324",
    lang: "vi",
    categories: ["shopping", "food"],
    icons: [
      {
        src: "/logo-thachlan.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
