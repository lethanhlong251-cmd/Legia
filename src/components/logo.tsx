import Image from "next/image";

/**
 * LOGO THACH LAN
 * --------------
 * Biểu tượng là ảnh bó hoa trên nền đen, cắt tròn.
 *
 * Đổi logo: thay 4 file sau rồi build lại
 *   public/logo-thachlan.png   → đầu trang, chân trang, trang quản trị
 *   src/app/icon.png, src/app/favicon.ico → biểu tượng trên tab trình duyệt
 *   src/app/apple-icon.png     → khi khách lưu web ra màn hình iPhone
 *
 * Cách dùng:
 *   <Logo />                        → logo đầy đủ (biểu tượng + chữ)
 *   <Logo bien="tren-nen-toi" />    → dùng trên nền tối, ví dụ chân trang
 *   <BieuTuong className="..." />   → chỉ riêng biểu tượng
 */

type Bien = "mac-dinh" | "tren-nen-toi";

export function BieuTuong({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo-thachlan.png"
      alt="Thach Lan"
      width={160}
      height={160}
      className={`rounded-full ${className}`}
    />
  );
}

export function Logo({
  bien = "mac-dinh",
  hienSlogan = false,
  className = "",
}: {
  bien?: Bien;
  hienSlogan?: boolean;
  className?: string;
}) {
  const toi = bien === "tren-nen-toi";

  return (
    <span className={`inline-flex items-center gap-2 min-[400px]:gap-3 ${className}`}>
      <BieuTuong
        className={`h-12 w-12 shrink-0 ${toi ? "ring-2 ring-white" : ""}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-xl font-bold min-[400px]:text-2xl ${
            toi ? "text-kem-50" : "text-muc-900"
          }`}
        >
          Thach Lan
        </span>
        {hienSlogan && (
          <span
            className={`mt-1.5 hidden whitespace-nowrap text-[8.5px] font-medium  min-[400px]:block ${
              toi ? "text-dong-400" : "text-dong-700"
            }`}
          >
            Khuôn xôi hoa văn Việt
          </span>
        )}
      </span>
    </span>
  );
}
