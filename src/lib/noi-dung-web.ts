import { vi } from "@/i18n/vi";
import { chinhSachRaChu } from "@/noi-dung/chinh-sach";
import { PHI_SHIP_MAC_DINH } from "./phi-ship";

/**
 * NỘI DUNG SỬA ĐƯỢC TRONG /admin → NỘI DUNG WEB
 * ---------------------------------------------
 * Mỗi ô có một `khoa`. Khoá trùng đường dẫn trong src/i18n/vi.ts (ví dụ
 * "chung.doiTac") thì chữ đó trên web tự đổi theo, không phải sửa gì thêm.
 * Muốn cho sửa thêm một câu: thêm một dòng vào nhóm phù hợp bên dưới.
 *
 * Lưu trong bảng SiteSetting với tiền tố "nd.". Ô để trống hoặc giống mặc
 * định thì không lưu, web dùng chữ mặc định.
 */
export const TIEN_TO = "nd.";

export type ONoiDung = {
  khoa: string;
  nhan: string;
  /** dong: một dòng · doan: nhiều dòng · tien: số tiền · link: địa chỉ web · tat: bật tắt */
  kieu: "dong" | "doan" | "tien" | "link" | "tat";
  macDinh: string;
  moTa?: string;
  soDong?: number;
};

export type NhomNoiDung = {
  id: string;
  tieuDe: string;
  moTa: string;
  cacO: ONoiDung[];
};

/** Lấy chữ mặc định trong vi.ts theo đường dẫn "a.b.c" */
function tuVi(khoa: string): string {
  const gt = khoa
    .split(".")
    .reduce<unknown>(
      (o, k) => (o as Record<string, unknown> | undefined)?.[k],
      vi,
    );
  if (typeof gt !== "string") throw new Error(`Không có chữ "${khoa}" trong vi.ts`);
  return gt;
}

const o = (
  khoa: string,
  nhan: string,
  kieu: "dong" | "doan" = "dong",
  them: Partial<ONoiDung> = {},
): ONoiDung => ({ khoa, nhan, kieu, macDinh: tuVi(khoa), ...them });

const GIOI_THIEU = `Đĩa xôi có mặt trong gần như mọi dịp của người Việt: mâm cúng ngày Tết, lễ khai trương, đầy tháng, giỗ chạp, bữa cơm họp mặt. Xôi ngon rồi, nhưng để đĩa xôi vuông vắn và nổi rõ hoa văn thì cần một chiếc khuôn tốt.

**Thach Lan** tự thiết kế hoa văn cho khuôn xôi: hoa sen, cá chép, Thần Tài, túi tiền, và những chữ người Việt hay chúc nhau như Tài Lộc, Bình An, An Khang, Thịnh Vượng. Khuôn được bán trực tiếp tới bạn, không qua trung gian.

Nhiều mẫu có vỏ và mặt tháo rời. Bạn mua một vỏ kèm nhiều mặt, rồi thay mặt theo từng dịp.

Mua hàng qua mạng, ai cũng ngại hàng về không giống ảnh. Vì vậy **Thach Lan không yêu cầu chuyển khoản trước**. Hàng đến, bạn mở hộp xem hoa văn có sâu và rõ không, rồi mới trả tiền cho shipper. Phí vận chuyển đồng giá {ship} mỗi đơn, giao toàn quốc.`;

const CACH_VIET_CHINH_SACH =
  'Dòng bắt đầu bằng dấu # là tên mục. Mỗi dòng bên dưới là một ý.';

export const CAC_NHOM: NhomNoiDung[] = [
  {
    id: "trang-chu",
    tieuDe: "Trang chủ và dải thông báo",
    moTa: "Phần khách nhìn thấy đầu tiên khi vào web",
    cacO: [
      o("chung.doiTac", "Dải thông báo trên cùng", "dong", {
        moTa: "Hiện ở mọi trang, phía trên logo",
      }),
      o("trangChu.heroTieuDe", "Dòng chữ lớn đầu trang chủ", "doan", {
        soDong: 3,
        moTa: "Xuống dòng ở đâu thì trên web xuống dòng ở đó",
      }),
      o("trangChu.heroMoTa", "Đoạn giới thiệu dưới dòng chữ lớn", "doan"),
      o("trangChu.heroNutChinh", "Chữ trên nút vàng"),
      o("trangChu.noiBatTieuDe", "Tiêu đề phần các mẫu khuôn"),
      o("trangChu.tatCaSanPham", "Chữ trên nút cuối danh sách mẫu"),
    ],
  },
  {
    id: "cam-ket",
    tieuDe: "Các cam kết",
    moTa: "Dải màu vàng ở trang chủ, cũng hiện ở trang từng khuôn và trang Giới thiệu",
    cacO: [
      o("camKet.khongChuyenKhoan.tieuDe", "Cam kết 1: tiêu đề"),
      o("camKet.khongChuyenKhoan.moTa", "Cam kết 1: mô tả"),
      o("camKet.dongGiaShip.tieuDe", "Cam kết 2: tiêu đề"),
      o("camKet.dongGiaShip.moTa", "Cam kết 2: mô tả"),
      o("camKet.kiemTraHang.tieuDe", "Cam kết 3: tiêu đề"),
      o("camKet.kiemTraHang.moTa", "Cam kết 3: mô tả"),
      o("camKet.docQuyen.tieuDe", "Cam kết 4: tiêu đề", "dong", {
        moTa: "Chỉ hiện ở trang Giới thiệu",
      }),
      o("camKet.docQuyen.moTa", "Cam kết 4: mô tả"),
    ],
  },
  {
    id: "dat-hang",
    tieuDe: "Phí vận chuyển và đặt hàng",
    moTa: "Phí ship, chữ ở form đặt hàng và lời nhắn sau khi khách đặt xong",
    cacO: [
      {
        khoa: "phiShip",
        nhan: "Phí vận chuyển mỗi đơn (đồng)",
        kieu: "tien",
        macDinh: String(PHI_SHIP_MAC_DINH),
        moTa: "Cộng vào tổng tiền và tiền COD của đơn mới, đơn cũ giữ nguyên. Nhập 0 là miễn phí, khi đó nhớ sửa lại các câu có ghi phí ship",
      },
      o("datHang.tieuDe", "Tiêu đề form đặt hàng"),
      o("datHang.moTa", "Câu hướng dẫn dưới tiêu đề", "doan", { soDong: 2 }),
      o("datHang.diaChi", "Tên ô địa chỉ"),
      o("datHang.diaChiGoiY", "Chữ mờ gợi ý trong ô địa chỉ"),
      o("datHang.ghiChuGoiY", "Chữ mờ gợi ý trong ô ghi chú"),
      o("datHang.thanhToanMoTa", "Câu giải thích cách thanh toán", "doan", {
        soDong: 2,
      }),
      o("thanhCong.tieuDe", "Trang đặt hàng thành công: tiêu đề"),
      o("thanhCong.moTa", "Trang đặt hàng thành công: lời nhắn", "doan"),
      {
        khoa: "thanhCong.nutFacebook",
        nhan: "Hiện nút “Nhắn tin Facebook” dưới lời nhắn",
        kieu: "tat",
        macDinh: "false",
        moTa: "Khách bấm là mở trang Facebook của shop, khỏi phải tự tìm",
      },
    ],
  },
  {
    id: "trang-khuon",
    tieuDe: "Trang danh sách và trang từng khuôn",
    moTa: "Tên, giá, ảnh và mô tả của từng khuôn thì sửa ở mục Sản phẩm",
    cacO: [
      o("sanPham.tieuDeTrang", "Tiêu đề trang danh sách"),
      o("sanPham.moTaTrang", "Mô tả trang danh sách", "doan", { soDong: 2 }),
      o("sanPham.xemKhuonNay", "Chữ trên nút xem khuôn ở trang chủ"),
      o("sanPham.xemKhuonKhac", "Chữ trên nút quay lại ở trang từng khuôn"),
      o("sanPham.sanPhamKhac", "Tiêu đề phần gợi ý khuôn khác"),
    ],
  },
  {
    id: "gioi-thieu",
    tieuDe: "Trang Giới thiệu",
    moTa: "Câu chuyện của shop",
    cacO: [
      {
        khoa: "gioiThieu.tieuDe",
        nhan: "Dòng chữ lớn",
        kieu: "dong",
        macDinh: "Khuôn xôi do chính Thach Lan vẽ mẫu",
      },
      o("chanTrang.gioiThieuNgan", "Giới thiệu ngắn", "doan", {
        soDong: 2,
        moTa: "Hiện dưới dòng chữ lớn và ở chân mọi trang",
      }),
      {
        khoa: "gioiThieu.noiDung",
        nhan: "Nội dung",
        kieu: "doan",
        soDong: 14,
        macDinh: GIOI_THIEU,
        moTa: "Để một dòng trống giữa hai đoạn. Chữ nằm giữa **hai dấu sao** sẽ in đậm",
      },
    ],
  },
  {
    id: "lien-he",
    tieuDe: "Trang Liên hệ",
    moTa: "Số điện thoại, khu vực và giờ nhận đơn sửa ở mục Cài đặt",
    cacO: [
      {
        khoa: "lienHe.moTa",
        nhan: "Câu mở đầu",
        kieu: "dong",
        macDinh:
          "Số điện thoại, Facebook, thời gian nhận đơn và khu vực giao hàng của Thach Lan.",
      },
      {
        khoa: "lienHe.facebook",
        nhan: "Link trang Facebook",
        kieu: "link",
        macDinh: "https://www.facebook.com/khuonbanhThachLan",
        moTa: "Dán cả địa chỉ, bắt đầu bằng https://",
      },
    ],
  },
  {
    id: "google",
    tieuDe: "Google và chia sẻ link",
    moTa: "Dòng chữ trên tab trình duyệt, trên Google và khi gửi link qua Facebook, Zalo",
    cacO: [
      {
        khoa: "seo.tieuDe",
        nhan: "Tiêu đề trang chủ",
        kieu: "dong",
        macDinh: "Khuôn xôi thiết kế độc quyền",
        moTa: "Nên dưới 60 ký tự, dài hơn Google sẽ cắt bớt",
      },
      {
        khoa: "seo.moTa",
        nhan: "Mô tả",
        kieu: "doan",
        macDinh:
          "Khuôn đóng xôi hoa sen, cá chép, Thần Tài và chữ Tài Lộc, An Khang. Đồng giá vận chuyển {ship} toàn quốc, nhận hàng kiểm tra rồi mới thanh toán.",
        moTa: "Nên dưới 160 ký tự",
      },
    ],
  },
  {
    id: "chinh-sach",
    tieuDe: "Các trang chính sách",
    moTa: "Link nằm ở chân trang. Hãy đọc lại cho đúng với cách shop đang làm",
    cacO: (
      [
        ["van-chuyen", "Chính sách vận chuyển"],
        ["doi-tra", "Chính sách đổi trả"],
        ["bao-mat", "Chính sách bảo mật"],
      ] as const
    ).map(([ma, nhan]) => ({
      khoa: `chinhSach.${ma}`,
      nhan,
      kieu: "doan" as const,
      soDong: 14,
      macDinh: chinhSachRaChu(ma),
      moTa: CACH_VIET_CHINH_SACH,
    })),
  },
  {
    id: "an-hien",
    tieuDe: "Ẩn, hiện các mục",
    moTa: "Tắt đi thì khách không thấy, nội dung vẫn được giữ lại",
    cacO: [
      {
        khoa: "hienHuongDan",
        nhan: "Hiện phần “Cách đóng xôi”",
        kieu: "tat",
        macDinh: "false",
        moTa: "Gồm mục trên menu, chân trang, bốn bước ở trang chủ và trang hướng dẫn",
      },
    ],
  },
];

/** Hai ô về ảnh lớn đầu trang chủ, có khung sửa riêng vì phải chọn và tải ảnh */
export const KHOA_MAU_MO_DAU = "trangChu.mauMoDau";
export const KHOA_ANH_MO_DAU = "trangChu.anhMoDau";

export const MAC_DINH: Record<string, string> = {
  ...Object.fromEntries(
    CAC_NHOM.flatMap((n) => n.cacO.map((x) => [x.khoa, x.macDinh])),
  ),
  [KHOA_MAU_MO_DAU]: "set-khuon-xoi-13cm-sen-de-tien",
  [KHOA_ANH_MO_DAU]: "",
};
