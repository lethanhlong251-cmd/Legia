/**
 * CÁC BƯỚC ĐÓNG XÔI, hiện ở trang /huong-dan.
 * Muốn sửa cách làm: sửa ngay tại đây. Ảnh nằm ở public/images/huong-dan.
 */
export type BuocDongXoi = {
  ten: string;
  moTa: string;
  anh: string;
  /** Mô tả ảnh cho người khiếm thị và Google */
  moTaAnh: string;
};

export const CAC_BUOC_DONG_XOI: BuocDongXoi[] = [
  {
    ten: "Quét dầu",
    moTa: "Khuôn sạch và khô. Quét một lớp dầu ăn thật mỏng lên mặt hoa văn và thành trong của vỏ.",
    anh: "/images/huong-dan/1-quet-dau.webp",
    moTaAnh: "Quét dầu ăn lên mặt khuôn cá chép sen, bên cạnh là vỏ và nhấn",
  },
  {
    ten: "Lắp mặt vào vỏ",
    moTa: "Đặt mặt khuôn nằm phẳng dưới đáy vỏ, hoa văn ngửa lên trên.",
    anh: "/images/huong-dan/2-lap-mat.webp",
    moTaAnh: "Mặt khuôn nằm dưới đáy vỏ, hoa văn cá chép sen ngửa lên",
  },
  {
    ten: "Miết đậu xanh",
    moTa: "Miết đậu xanh sên nhuyễn vào các nét chìm rồi gạt phẳng phần thừa. Phần này sẽ thành hoa văn nổi màu vàng.",
    anh: "/images/huong-dan/3-miet-dau-xanh.webp",
    moTaAnh: "Dùng dao nhỏ miết đậu xanh vào hoa văn cá chép sen",
  },
  {
    ten: "Cho xôi vào",
    moTa: "Dùng xôi còn ấm. Dàn đều tay, lấp kín sát mép khuôn.",
    anh: "/images/huong-dan/4-cho-xoi.webp",
    moTaAnh: "Dùng muỗng gỗ cho xôi gấc vào khuôn",
  },
  {
    ten: "Ấn chặt bằng nhấn",
    moTa: "Đặt nhấn vào lòng vỏ, ấn thẳng xuống, đều và chắc tay.",
    anh: "/images/huong-dan/5-an-nhan.webp",
    moTaAnh: "Một tay giữ vỏ, một tay ấn nhấn xuống",
  },
  {
    ten: "Nhấc vỏ ra",
    moTa: "Một tay giữ nhấn, tay kia nhấc vỏ thẳng lên, không xoay, không nghiêng. Sau đó nhấc nhấn ra.",
    anh: "/images/huong-dan/6-nhac-vo.webp",
    moTaAnh: "Nhấc vỏ lên, khối xôi gấc nằm trên mặt khuôn",
  },
  {
    ten: "Lật úp lại",
    moTa: "Phủ lá chuối lên xôi, luồn tay đỡ dưới mặt khuôn, giữ chặt rồi lật úp cả khối. Lúc này mặt khuôn nằm trên.",
    anh: "/images/huong-dan/7-lat-khuon.webp",
    moTaAnh: "Hai tay đỡ khối xôi đã phủ lá chuối để lật úp",
  },
  {
    ten: "Gỡ mặt khuôn",
    moTa: "Nhẹ tay gỡ mặt khuôn từ một phía. Hoa văn nổi lên trên mặt xôi.",
    anh: "/images/huong-dan/8-go-mat.webp",
    moTaAnh: "Gỡ mặt khuôn, hoa văn cá chép sen màu vàng nổi trên xôi gấc",
  },
];

/**
 * Video hướng dẫn. Đổi video: thay file này trong public/video.
 */
export const VIDEO_DONG_XOI = "/video/cach-dong-xoi.mp4";
export const ANH_THANH_PHAM = "/images/huong-dan/thanh-pham.webp";
