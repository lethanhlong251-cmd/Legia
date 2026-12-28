/**
 * GHÉP KHUÔN — đọc một sản phẩm bán rời vỏ và mặt
 * ------------------------------------------------
 * Vài mẫu khuôn xôi bán vỏ riêng, mặt riêng. Khách phải mua 1 vỏ và ít nhất
 * 1 mặt CÙNG CỠ thì mới dùng được. Hàm bên dưới đọc tên phân loại trong
 * trang quản trị rồi xếp thành từng cỡ, để công cụ ghép khuôn hiển thị.
 *
 * Quy ước đặt tên phân loại (giữ đúng thì công cụ tự nhận):
 *   - Tên có ghi cỡ bằng cm:  "Mặt Hướng dương, cỡ 9cm", "Vỏ khuôn 12cm"
 *   - Mặt khuôn bật công tắc "Mua lẻ / phụ kiện", vỏ khuôn thì không
 *   - Ảnh của mặt có chú thích kết thúc bằng tên mặt: "… — Mặt Hướng dương"
 *
 * Shop KHÔNG bán lẻ vỏ hay mặt: mỗi vỏ phải đi kèm ít nhất 1 mặt cùng cỡ.
 * Giỏ hàng tự giữ đúng quy tắc này, máy chủ kiểm tra lại lúc nhận đơn.
 *
 * Tên không theo quy ước thì hàm trả về null, và trang sản phẩm tự quay về
 * danh sách phân loại thông thường. Khách vẫn mua được bình thường.
 */

import type { MonHang } from "./gio-hang";

type BienTheVao = {
  id: string;
  labelVi: string;
  labelEn: string;
  price: number;
  inStock: boolean;
  isAccessory: boolean;
};

type SanPhamVao = {
  slug: string;
  sku: string;
  nameVi: string;
  nameEn: string;
  inStock: boolean;
  variants: BienTheVao[];
  images: { url: string; altVi: string | null; isMain: boolean }[];
};

export type MonGhep = {
  id: string;
  labelVi: string;
  labelEn: string;
  price: number;
  inStock: boolean;
};

export type MatKhuon = MonGhep & {
  tenVi: string;
  tenEn: string;
  anh: string | null;
};

export type CoKhuon = { co: string; vo: MonGhep; mat: MatKhuon[] };

export type BoGhep = {
  slug: string;
  sku: string;
  nameVi: string;
  nameEn: string;
  inStock: boolean;
  anhChinh: string;
  /** Ảnh chụp vỏ khuôn, lấy từ ảnh có chú thích "… — Vỏ khuôn" */
  anhVo: string | null;
  cacCo: CoKhuon[];
  /** Giá thấp nhất để có một bộ dùng được: 1 vỏ + 1 mặt cùng cỡ */
  giaTronBo: number;
};

/**
 * Ảnh cận cảnh một đĩa cho từng mặt khuôn, vì ảnh sản phẩm chụp cả bốn đĩa
 * nên thu nhỏ lại rất khó nhìn hoa văn. Mặt nào không có trong danh sách
 * này thì tự dùng ảnh trong trang quản trị.
 */
const ANH_CAN_CANH: Record<string, string> = {
  "Song Ngư Kim Bảo": "song-ngu-kim-bao",
  "Chữ Tài Lộc": "chu-tai-loc",
  "Hướng dương": "huong-duong",
  "Hoa đào": "hoa-dao",
  "Cá chép sen": "ca-chep-sen",
  "Chữ Bình An": "chu-binh-an",
  "Chữ An Khang": "chu-an-khang",
  "Chữ Thịnh Vượng": "chu-thinh-vuong",
};

const CO_VI = /,?\s*(?:cỡ\s*)?(\d+(?:[.,]\d+)?)\s*cm.*$/i;
const CO_EN = /\s*\d+(?:[.,]\d+)?\s*cm\s*/i;

const hoaDau = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function docBoGhep(sp: SanPhamVao): BoGhep | null {
  const theoCo = new Map<string, { vo: MonGhep[]; mat: MatKhuon[] }>();

  for (const b of sp.variants) {
    const khop = b.labelVi.match(CO_VI);
    if (!khop) return null;
    const co = `${khop[1].replace(".", ",")}cm`;
    const nhom = theoCo.get(co) ?? { vo: [], mat: [] };
    theoCo.set(co, nhom);

    const mon: MonGhep = {
      id: b.id,
      labelVi: b.labelVi,
      labelEn: b.labelEn,
      price: b.price,
      inStock: b.inStock,
    };
    if (!b.isAccessory) {
      nhom.vo.push(mon);
      continue;
    }

    const tenDu = b.labelVi.replace(CO_VI, "").trim();
    const tenVi = hoaDau(tenDu.replace(/^mặt\s+/i, ""));
    const canCanh = ANH_CAN_CANH[tenVi];
    nhom.mat.push({
      ...mon,
      tenVi,
      tenEn: hoaDau(
        b.labelEn.replace(CO_EN, " ").replace(/\bface\b/i, "").trim(),
      ),
      anh: canCanh
        ? `/images/mat-khuon/${canCanh}.webp`
        : (sp.images.find((a) => a.altVi?.endsWith(tenDu))?.url ?? null),
    });
  }

  const cacCo: CoKhuon[] = [];
  for (const [co, { vo, mat }] of theoCo) {
    if (vo.length !== 1 || mat.length === 0) return null;
    cacCo.push({ co, vo: vo[0], mat });
  }
  if (cacCo.length === 0) return null;

  const anhChinh = sp.images.find((a) => a.isMain) ?? sp.images[0];
  return {
    slug: sp.slug,
    sku: sp.sku,
    nameVi: sp.nameVi,
    nameEn: sp.nameEn,
    inStock: sp.inStock,
    anhChinh: anhChinh?.url ?? "",
    anhVo: sp.images.find((a) => /—\s*vỏ khuôn/i.test(a.altVi ?? ""))?.url ?? null,
    cacCo,
    giaTronBo: Math.min(
      ...cacCo.map((c) => c.vo.price + Math.min(...c.mat.map((m) => m.price))),
    ),
  };
}

/** Các dòng cần thêm vào giỏ cho một bộ: 1 vỏ và các mặt đã chọn */
export function monCuaBo(
  bo: BoGhep,
  co: CoKhuon,
  cacMat: MatKhuon[],
  ngonNgu: "vi" | "en",
): Omit<MonHang, "quantity">[] {
  const vi = ngonNgu === "vi";
  const dong = (m: MonGhep, loai: "vo" | "mat", anh: string | null) => ({
    variantId: m.id,
    productSlug: bo.slug,
    productName: vi ? bo.nameVi : bo.nameEn || bo.nameVi,
    variantLabel: vi ? m.labelVi : m.labelEn || m.labelVi,
    sku: bo.sku,
    imageUrl: anh ?? bo.anhChinh,
    unitPrice: m.price,
    bo: { nhom: `${bo.slug}|${co.co}`, loai },
  });
  return [
    dong(co.vo, "vo", bo.anhVo),
    ...cacMat.map((m) => dong(m, "mat", m.anh)),
  ];
}

/**
 * Tìm cỡ bị đặt lẻ trong một đơn (có mặt mà thiếu vỏ, hoặc vỏ nhiều hơn mặt).
 * Trả về null khi đơn hợp lệ.
 */
export function timCoDatLe(
  bo: BoGhep,
  soLuong: Map<string, number>,
): CoKhuon | null {
  return (
    bo.cacCo.find((c) => {
      const soVo = soLuong.get(c.vo.id) ?? 0;
      const soMat = c.mat.reduce((s, m) => s + (soLuong.get(m.id) ?? 0), 0);
      return (soVo > 0 || soMat > 0) && (soVo < 1 || soMat < soVo);
    }) ?? null
  );
}
