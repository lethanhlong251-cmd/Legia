import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { layBanDich, laNgonNguHopLe, theoNgonNgu } from "@/i18n";
import { laySanPham } from "@/lib/du-lieu";
import { dinhDangTien } from "@/lib/dinh-dang";
import { docBoGhep, type BoGhep } from "@/lib/ghep-khuon";
import { TheSanPham } from "@/components/site/the-san-pham";
import { GhepKhuon } from "@/components/site/ghep-khuon";

/** Mẫu lên ảnh mở đầu. Đổi mẫu khác: sửa đường dẫn này. */
const MAU_MO_DAU = "set-khuon-xoi-13cm-sen-de-tien";

/**
 * Các cỡ khuôn đang bán, vẽ đúng tỉ lệ ở phần "So cỡ khuôn".
 * Thêm cỡ mới: thêm một dòng. Sản phẩm bị ẩn thì cỡ đó tự biến mất.
 */
const CAC_CO = [
  { cm: 9, slug: "khuon-xoi-tron-tuy-chon", vi: "Khuôn tròn, khuôn silicon", en: "Round, silicone" },
  { cm: 9.5, slug: "khuon-xoi-than-tai-tui-tien", vi: "Thần Tài, Túi Tiền", en: "God of Wealth, Money Bag" },
  { cm: 11, slug: "khuon-xoi-tron-tuy-chon", vi: "Khuôn tròn", en: "Round" },
  { cm: 12, slug: "khuon-xoi-than-tai-tui-tien", vi: "Thần Tài, Túi Tiền", en: "God of Wealth, Money Bag" },
  { cm: 13, slug: "set-khuon-xoi-13cm-sen-de-tien", vi: "Set Sen và Dê, đóng 300-500g xôi", en: "Lotus and Goat set, holds 300-500g" },
];

/**
 * TRANG CHỦ — khuôn xôi.
 * Mở đầu → ghép khuôn → tất cả mẫu → so cỡ → cách đóng xôi.
 */
export default async function TrangChu({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = layBanDich(lang);
  const vi = lang === "vi";
  const tatCa = await laySanPham();

  const moDau = tatCa.find((s) => s.slug === MAU_MO_DAU) ?? tatCa[0];
  const anhMoDau = moDau?.images.find((a) => a.isMain) ?? moDau?.images[0];
  const cacBo = tatCa
    .map(docBoGhep)
    .filter((b): b is BoGhep => b !== null && b.inStock);
  const cacCo = CAC_CO.filter((c) => tatCa.some((s) => s.slug === c.slug));
  // Ảnh chụp vỏ khuôn và phần nhấn, minh hoạ cho mục ghép khuôn
  const anhVo = tatCa
    .find((s) => s.slug === "khuon-xoi-tron-tuy-chon")
    ?.images.find((a) => a.altVi?.includes("Vỏ khuôn"));
  const [dongDau, dongSau] = t.trangChu.heroTieuDe.split("\n");

  const camKet = [
    t.camKet.khongChuyenKhoan,
    t.camKet.mienShip,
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
              {dongDau}
              <br />
              {dongSau}
            </h1>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-la-100">
              {t.trangChu.heroMoTa}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {cacBo.length > 0 && (
                <a href="#ghep-khuon" className="nut-dong">
                  {vi ? "Ghép khuôn của bạn" : "Build your mold"}
                </a>
              )}
              <Link
                href={`/${lang}/san-pham`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-la-200 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-la-800"
              >
                {t.trangChu.heroNutChinh}
              </Link>
            </div>
          </div>

          {moDau && anhMoDau && (
            <Link
              href={`/${lang}/san-pham/${moDau.slug}`}
              className="relative block aspect-square lg:aspect-auto lg:min-h-[640px]"
            >
              <Image
                src={anhMoDau.url}
                alt={theoNgonNgu(lang, moDau.nameVi, moDau.nameEn)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-lg bg-white px-4 py-3 text-muc-900 sm:bottom-6 sm:left-6">
                <span className="block text-[15px] font-semibold">
                  {theoNgonNgu(lang, moDau.nameVi, moDau.nameEn)}
                </span>
                <span className="mt-0.5 block font-display text-xl font-bold text-son-700">
                  {dinhDangTien(
                    Math.min(...moDau.variants.map((b) => b.price)),
                    lang,
                  )}
                </span>
              </span>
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

      {/* ============ GHÉP KHUÔN ============ */}
      {cacBo.length > 0 && (
        <section
          id="ghep-khuon"
          className="khung scroll-mt-20 grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl sm:text-5xl">
              {vi ? "Một vỏ, nhiều mặt" : "One shell, many faces"}
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muc-600">
              {vi
                ? "Khuôn gồm vỏ và mặt hoa văn tháo rời. Mua một vỏ, rồi thay mặt theo dịp: Tài Lộc ngày khai trương, An Khang ngày Tết, hoa đào cho bữa tiệc nhà."
                : "Each mold is a shell with removable pattern faces. Buy one shell, then change the face to suit the day."}
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muc-500">
              {vi
                ? "Hàng đặt trước: khuôn tròn 7-10 ngày, khuôn Thần Tài 1-2 tuần."
                : "Made to order: round molds take 7-10 days, God of Wealth molds 1-2 weeks."}
            </p>
            {anhVo && (
              <div className="relative mt-8 hidden aspect-[4/3] max-w-md overflow-hidden rounded-xl lg:block">
                <Image
                  src={anhVo.url}
                  alt={
                    vi
                      ? "Vỏ khuôn tròn 16 múi và phần nhấn"
                      : "Round scalloped shell and press"
                  }
                  fill
                  sizes="450px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <GhepKhuon ngonNgu={lang} t={t} cacBo={cacBo} />
        </section>
      )}

      {/* ============ CÁC MẪU ============ */}
      <section className="bg-kem-200">
        <div className="khung py-16 sm:py-24">
          <h2 className="text-4xl sm:text-5xl">{t.trangChu.noiBatTieuDe}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {tatCa.slice(0, 8).map((sp) => (
              <TheSanPham key={sp.id} sanPham={sp} ngonNgu={lang} t={t} />
            ))}
          </div>
          {tatCa.length > 8 && (
            <Link href={`/${lang}/san-pham`} className="lien-ket-gach mt-10">
              {t.trangChu.tatCaSanPham}
            </Link>
          )}
        </div>
      </section>

      {/* ============ SO CỠ ============ */}
      {cacCo.length > 1 && (
        <section className="khung py-16 sm:py-24">
          <h2 className="text-4xl sm:text-5xl">
            {vi ? "So cỡ khuôn" : "Compare sizes"}
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muc-600">
            {vi
              ? "Các vòng tròn vẽ đúng tỉ lệ với nhau, tính theo đường kính khuôn."
              : "The circles are drawn to scale with each other, by mold diameter."}
          </p>
          <ul className="mt-10 grid grid-cols-2 items-end gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {cacCo.map((c) => (
              <li key={c.cm}>
                <Link
                  href={`/${lang}/san-pham/${c.slug}`}
                  className="group block"
                >
                  <span
                    className="vien-mui flex aspect-square items-center justify-center bg-son-600 font-display text-xl font-bold text-white transition-colors group-hover:bg-son-700 sm:text-2xl"
                    style={{ width: `${(c.cm / 13) * 100}%` }}
                  >
                    {vi ? String(c.cm).replace(".", ",") : c.cm}cm
                  </span>
                  <span className="mt-4 block min-h-[2.75rem] text-[15px] leading-snug text-muc-700 group-hover:underline">
                    {vi ? c.vi : c.en}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ============ CÁCH ĐÓNG XÔI ============ */}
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
    </>
  );
}
