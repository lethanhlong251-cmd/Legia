import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import { laySanPham } from "@/lib/du-lieu";
import { KHOA_ANH_MO_DAU, KHOA_MAU_MO_DAU } from "@/lib/noi-dung-web";
import { TheSanPham } from "@/components/site/the-san-pham";

/**
 * TRANG CHỦ — khuôn xôi.
 * Chỉ giới thiệu hình ảnh và dẫn khách vào xem khuôn, không đặt nút thêm vào
 * giỏ hay chọn vỏ, chọn mặt ở đây để khỏi rối. Chọn mua ở trang từng khuôn.
 * Mở đầu → các mẫu → cách đóng xôi (đang tạm ẩn, bật ở /admin → Nội dung web).
 */
export default async function TrangChu({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = await layChu(lang);
  const vi = lang === "vi";
  const tatCa = await laySanPham();

  // Ảnh lớn đầu trang: ảnh tự tải lên, không có thì lấy ảnh chính của mẫu được
  // chọn. Cả hai sửa trong /admin → Nội dung web.
  const noiDung = await layNoiDung();
  const moDau =
    tatCa.find((s) => s.slug === noiDung.tho(KHOA_MAU_MO_DAU)) ?? tatCa[0];
  const anhMoDau =
    noiDung.tho(KHOA_ANH_MO_DAU) ||
    (moDau?.images.find((a) => a.isMain) ?? moDau?.images[0])?.url;

  const camKet = [
    t.camKet.khongChuyenKhoan,
    t.camKet.dongGiaShip,
    t.camKet.kiemTraHang,
  ];

  // Bốn bước đóng xôi. Muốn sửa cách làm: sửa ngay tại đây.
  const cacBuoc = vi
    ? [
        ["Chuẩn bị khuôn", "Khuôn sạch và khô, quét một lớp dầu ăn thật mỏng vào mặt hoa văn."],
        ["Lên màu hoa văn", "Miết đậu xanh hoặc xôi khác màu vào các nét chìm để hoa văn nổi rõ."],
        ["Cho xôi vào", "Dùng xôi còn ấm, dàn đều rồi ấn chặt tay, nhất là sát mép."],
        ["Lấy xôi ra", "Ấn đều tay, nhấc khuôn thẳng lên. Xôi giữ nguyên hình trên đĩa."],
      ]
    : [
        ["Prepare the mold", "Start clean and dry, then brush a very thin film of oil over the pattern."],
        ["Color the pattern", "Press mung bean paste or rice of another color into the grooves."],
        ["Fill with rice", "Use warm sticky rice, spread it evenly and press firmly, especially at the edge."],
        ["Release", "Press evenly and lift the mold straight up. The rice keeps its shape on the plate."],
      ];

  return (
    <>
      {/* ============ MỞ ĐẦU ============ */}
      <section className="bg-la-900 text-white">
        <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 pb-10 pt-10 sm:px-6 lg:py-20 lg:pl-[clamp(1.5rem,calc((100vw-1240px)/2+1.5rem),7.75rem)] lg:pr-14">
            <h1 className="text-[2.75rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.25rem]">
              {t.trangChu.heroTieuDe.split("\n").map((dong) => (
                <span key={dong} className="block">
                  {dong}{" "}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-la-100">
              {t.trangChu.heroMoTa}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/san-pham`}
                className="nut-dong min-h-14 w-full px-10 text-lg sm:w-auto"
              >
                {t.trangChu.heroNutChinh}
              </Link>
            </div>
          </div>

          {anhMoDau && (
            <Link
              href={`/${lang}/san-pham`}
              aria-label={t.trangChu.heroNutChinh}
              className="relative block aspect-square lg:aspect-auto lg:min-h-[640px]"
            >
              <Image
                src={anhMoDau}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
              />
            </Link>
          )}
        </div>
      </section>

      {/* ============ CAM KẾT ============ */}
      <section className="bg-dong-400 text-la-900">
        <ul className="khung grid gap-x-10 gap-y-4 py-6 sm:grid-cols-3">
          {camKet.map(({ tieuDe, moTa }) => (
            <li key={tieuDe}>
              <p className="font-display text-lg font-bold leading-tight">
                {tieuDe}
              </p>
              <p className="mt-0.5 text-[15px] leading-snug">{moTa}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ CÁC MẪU ============ */}
      <section className="bg-kem-200">
        <div className="khung py-16 sm:py-24">
          <h2 className="text-4xl sm:text-5xl">{t.trangChu.noiBatTieuDe}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {tatCa.slice(0, 8).map((sp) => (
              <TheSanPham
                key={sp.id}
                sanPham={sp}
                ngonNgu={lang}
                t={t}
                chiXem
              />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href={`/${lang}/san-pham`}
              className="nut-xanh min-h-14 w-full px-10 text-lg sm:w-auto"
            >
              {t.trangChu.tatCaSanPham}
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CÁCH ĐÓNG XÔI ============ */}
      {noiDung.bat("hienHuongDan") && (
      <section className="bg-la-900 text-white">
        <div className="khung py-16 sm:py-24">
          <h2 className="text-4xl text-white sm:text-5xl">
            {vi ? "Đóng một đĩa xôi" : "Pressing a plate of xôi"}
          </h2>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {cacBuoc.map(([ten, moTa], i) => (
              <li key={ten}>
                <span
                  aria-hidden
                  className="vien-mui flex h-14 w-14 items-center justify-center bg-dong-400 font-display text-2xl font-bold text-la-900"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-2xl text-white">{ten}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-la-100">
                  {moTa}
                </p>
              </li>
            ))}
          </ol>
          <Link
            href={`/${lang}/huong-dan`}
            className="mt-10 inline-block border-b-2 border-dong-400 pb-0.5 text-[15px] font-semibold text-white"
          >
            {vi ? "Xem hướng dẫn đầy đủ" : "Read the full guide"}
          </Link>
        </div>
      </section>
      )}
    </>
  );
}
