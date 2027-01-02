import type { OrderWhereInput } from "@/generated/prisma/models";
import type { OrderStatus } from "@/generated/prisma/enums";

/**
 * Bộ lọc dùng chung cho trang danh sách đơn và cho việc xuất file SPX,
 * để hai chỗ luôn hiểu tham số giống nhau — cái gì đang hiện trên bảng
 * thì xuất ra file đúng chừng ấy đơn.
 */

export const CAC_TRANG_THAI = [
  "PENDING",
  "CONFIRMED",
  "SHIPPING",
  "DELIVERED",
  "CANCELLED",
] as const;

/** Các cột bấm vào tiêu đề để sắp xếp được */
export const CAC_COT_XEP = ["ngay", "ma", "ten", "tien", "trangThai"] as const;
export type CotXep = (typeof CAC_COT_XEP)[number];

/**
 * Số đơn mỗi trang. Đừng thêm mức quá 200: chọn hết một trang rồi xuất file
 * thì mã từng đơn nằm trên địa chỉ, dài quá máy chủ sẽ từ chối.
 */
export const CAC_MUC_MOI_TRANG = [50, 100, 200] as const;
export const COOKIE_MOI_TRANG = "don_moi_trang";

/** Mỗi file SPX chứa nhiều nhất chừng này đơn */
export const TOI_DA_XUAT = 500;

/** Đọc số đơn mỗi trang đã chọn lần trước, giá trị lạ thì về mức đầu tiên */
export function docMoiTrang(giaTri: string | undefined): number {
  return (
    CAC_MUC_MOI_TRANG.find((so) => String(so) === giaTri) ??
    CAC_MUC_MOI_TRANG[0]
  );
}

export type ThamSoLoc = {
  trangThai: OrderStatus | null;
  /** Tên khách, số điện thoại, mã đơn hoặc mã vận đơn */
  tim: string;
  /** Dạng 2026-08-27, tính theo giờ Việt Nam */
  tuNgay: string;
  denNgay: string;
  /** Mặc định theo ngày đặt, mới nhất lên đầu */
  xep: CotXep;
  chieu: "tang" | "giam";
  /** Trang đang xem, bắt đầu từ 1 */
  trang: number;
};

const LA_NGAY = /^\d{4}-\d{2}-\d{2}$/;

function motChuoi(giaTri: unknown) {
  return typeof giaTri === "string" ? giaTri.trim() : "";
}

function motNgay(giaTri: unknown) {
  const chu = motChuoi(giaTri);
  if (!LA_NGAY.test(chu)) return "";
  return Number.isNaN(new Date(`${chu}T00:00:00+07:00`).getTime()) ? "" : chu;
}

/** Đọc tham số lọc từ địa chỉ trang, bỏ qua những giá trị không hợp lệ */
export function docThamSoLoc(
  thamSo: Record<string, string | string[] | undefined> | URLSearchParams,
): ThamSoLoc {
  const lay = (khoa: string) =>
    thamSo instanceof URLSearchParams ? thamSo.get(khoa) : thamSo[khoa];

  const tt = motChuoi(lay("trangThai"));
  const xep = motChuoi(lay("xep"));
  const trang = motChuoi(lay("trang"));

  return {
    trangThai: (CAC_TRANG_THAI as readonly string[]).includes(tt)
      ? (tt as OrderStatus)
      : null,
    tim: motChuoi(lay("tim")).slice(0, 100),
    tuNgay: motNgay(lay("tuNgay")),
    denNgay: motNgay(lay("denNgay")),
    xep: (CAC_COT_XEP as readonly string[]).includes(xep)
      ? (xep as CotXep)
      : "ngay",
    chieu: motChuoi(lay("chieu")) === "tang" ? "tang" : "giam",
    trang: /^[1-9]\d{0,5}$/.test(trang) ? Number(trang) : 1,
  };
}

/**
 * Chuyển bộ lọc thành điều kiện truy vấn.
 *
 * `boTrangThai` dùng khi đếm số đơn cho từng thẻ trạng thái: lúc đó cần
 * đếm trong phạm vi ngày và từ khoá đang lọc, nhưng không giới hạn trạng thái.
 */
export function taoDieuKienLoc(
  loc: ThamSoLoc,
  boTrangThai = false,
): OrderWhereInput {
  const dieuKien: OrderWhereInput = {};

  if (loc.trangThai && !boTrangThai) dieuKien.status = loc.trangThai;

  if (loc.tuNgay || loc.denNgay) {
    dieuKien.createdAt = {
      // Giờ Việt Nam, để lọc "ngày 27" ra đúng các đơn của ngày 27
      ...(loc.tuNgay ? { gte: new Date(`${loc.tuNgay}T00:00:00+07:00`) } : {}),
      ...(loc.denNgay
        ? { lte: new Date(`${loc.denNgay}T23:59:59.999+07:00`) }
        : {}),
    };
  }

  if (loc.tim) {
    // Mã vận đơn được ghi trong Ghi chú nội bộ, nên tìm cả ở đó
    const chiSo = loc.tim.replace(/\D/g, "");
    dieuKien.OR = [
      { code: { contains: loc.tim } },
      { customerName: { contains: loc.tim } },
      { phone: { contains: loc.tim } },
      { address: { contains: loc.tim } },
      { province: { contains: loc.tim } },
      { adminNote: { contains: loc.tim } },
      // Khách hay gõ số điện thoại có dấu cách hoặc dấu chấm
      ...(chiSo.length >= 3 ? [{ phone: { contains: chiSo } }] : []),
    ];
  }

  return dieuKien;
}

type DonDeXep = {
  code: string;
  customerName: string;
  total: number;
  status: string;
  createdAt: Date;
};

const soTen = new Intl.Collator("vi", { sensitivity: "base", numeric: true });

/**
 * Sắp xếp đơn theo cột đang chọn. Làm ở đây chứ không để cơ sở dữ liệu làm,
 * vì SQLite xếp sai tên tiếng Việt có dấu, còn trạng thái thì phải theo thứ tự
 * xử lý đơn chứ không theo bảng chữ cái. Bằng nhau thì đơn mới đứng trước.
 */
export function xepDon<D extends DonDeXep>(
  danhSach: D[],
  { xep, chieu }: Pick<ThamSoLoc, "xep" | "chieu">,
): D[] {
  const thuTu = CAC_TRANG_THAI as readonly string[];
  const so: Record<CotXep, (a: D, b: D) => number> = {
    ngay: (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
    ma: (a, b) => (a.code < b.code ? -1 : a.code > b.code ? 1 : 0),
    ten: (a, b) => soTen.compare(a.customerName, b.customerName),
    tien: (a, b) => a.total - b.total,
    trangThai: (a, b) => thuTu.indexOf(a.status) - thuTu.indexOf(b.status),
  };
  const dau = chieu === "tang" ? 1 : -1;
  return [...danhSach].sort(
    (a, b) => dau * so[xep](a, b) || b.createdAt.getTime() - a.createdAt.getTime(),
  );
}

/** Có đang lọc gì không, để biết lúc nào hiện nút "Xoá lọc" */
export function dangLoc(loc: ThamSoLoc) {
  return Boolean(loc.tim || loc.tuNgay || loc.denNgay || loc.trangThai);
}

/**
 * Dựng lại địa chỉ trang khi đổi một tham số, giữ nguyên các tham số còn lại.
 * Nhờ vậy bấm sang thẻ trạng thái khác không mất từ khoá đang tìm.
 * Riêng số trang thì về trang 1, trừ khi đổi đúng số trang.
 */
export function duongDanLoc(loc: ThamSoLoc, thayDoi: Partial<ThamSoLoc> = {}) {
  const gop = { ...loc, trang: 1, ...thayDoi };
  const thamSo = new URLSearchParams();
  if (gop.trangThai) thamSo.set("trangThai", gop.trangThai);
  if (gop.tim) thamSo.set("tim", gop.tim);
  if (gop.tuNgay) thamSo.set("tuNgay", gop.tuNgay);
  if (gop.denNgay) thamSo.set("denNgay", gop.denNgay);
  if (gop.xep !== "ngay") thamSo.set("xep", gop.xep);
  if (gop.chieu !== "giam") thamSo.set("chieu", gop.chieu);
  if (gop.trang > 1) thamSo.set("trang", String(gop.trang));
  const chuoi = thamSo.toString();
  return `/admin/don-hang${chuoi ? `?${chuoi}` : ""}`;
}
