import type { Metadata } from "next";

import { layNoiDung } from "./noi-dung";
import { noiLink } from "@/lib/noi-link";

/**
 * THÔNG TIN KHI CHIA SẺ LINK (Facebook, Zalo, Messenger)
 * ------------------------------------------------------
 * Next.js không gộp `openGraph` của trang con với bố cục chung: trang nào tự
 * khai báo thì thay hẳn phần của bố cục. Vì vậy mỗi trang gọi hàm này để có
 * đủ og:url, tiêu đề, mô tả và ảnh của CHÍNH trang đó — thiếu og:url thì
 * Facebook báo lỗi, còn dùng chung của trang chủ thì link nào chia sẻ cũng
 * hiện tiêu đề trang chủ.
 */

export const ANH_CHIA_SE = "/anh-chia-se-khuon-xoi.jpg";

/** Tiêu đề và mô tả chung, sửa trong /admin → Nội dung web */
export async function layChiaSeChung(lang: string) {
  if (lang === "en") {
    return {
      tieuDe: "Exclusive design sticky rice molds",
      moTa: "Molds that press sticky rice into lotus, carp, God of Wealth and lettering designs.",
    };
  }
  const { chu } = await layNoiDung();
  return { tieuDe: chu("seo.tieuDe"), moTa: chu("seo.moTa") };
}

export async function thongTinChiaSe({
  lang,
  duongDan,
  tieuDe,
  moTa,
  anh,
}: {
  lang: string;
  /** Phần sau tên miền, ví dụ "/gioi-thieu". Trang chủ để "". */
  duongDan: string;
  /** Tiêu đề riêng của trang. Bỏ trống = tiêu đề chung của shop. */
  tieuDe?: string;
  moTa?: string | null;
  /** Ảnh riêng (vd ảnh sản phẩm). Bỏ trống = ảnh chia sẻ chung. */
  anh?: { url: string; width: number; height: number; alt?: string };
}): Promise<Pick<Metadata, "openGraph" | "twitter">> {
  const ngonNgu = lang === "en" ? "en" : "vi";
  const chung = await layChiaSeChung(ngonNgu);
  const tieuDeDayDu = tieuDe ? `${tieuDe} — Thach Lan` : chung.tieuDe;
  const moTaDayDu = moTa || chung.moTa;
  const anhDung = anh ?? {
    url: ANH_CHIA_SE,
    width: 1200,
    height: 630,
    alt: chung.tieuDe,
  };

  return {
    openGraph: {
      type: "website",
      url: noiLink(ngonNgu, duongDan),
      locale: ngonNgu === "vi" ? "vi_VN" : "en_US",
      siteName: "Thach Lan",
      title: tieuDeDayDu,
      description: moTaDayDu,
      images: [{ ...anhDung, alt: anhDung.alt ?? tieuDeDayDu }],
    },
    twitter: {
      card: "summary_large_image",
      title: tieuDeDayDu,
      description: moTaDayDu,
      images: [anhDung.url],
    },
  };
}
