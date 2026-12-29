import type { Metadata } from "next";
import Image from "next/image";
import { thongTinChiaSe } from "@/lib/chia-se";
import { notFound, redirect } from "next/navigation";

import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import {
  ANH_THANH_PHAM,
  CAC_BUOC_DONG_XOI,
  VIDEO_DONG_XOI,
} from "@/lib/cac-buoc-dong-xoi";
import { noiLink } from "@/lib/noi-link";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/huong-dan">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  return {
    title: t.huongDan.tieuDe,
    description: t.huongDan.moTa,
    alternates: { canonical: noiLink(lang, "/huong-dan") },
    ...(await thongTinChiaSe({
      lang,
      duongDan: "/huong-dan",
      tieuDe: t.huongDan.tieuDe,
      moTa: t.huongDan.moTa,
    })),
  };
}

/**
 * Trang hướng dẫn đứng riêng: không nhắc tên hay dẫn sang mẫu khuôn nào
 * (chủ shop chốt 29/12/2026).
 * Các bước đóng xôi có ảnh nằm ở src/lib/cac-buoc-dong-xoi.ts.
 * Phần chữ bên dưới sửa ngay tại đây.
 */
const CAC_PHAN = [
  {
    tieuDe: "Mẹo để xôi rõ nét",
    cacY: [
      "Rửa khuôn bằng nước ấm và lau thật khô trước lần dùng đầu tiên.",
      "Chỉ quét dầu thật mỏng. Nhiều dầu quá xôi sẽ bóng ướt và mất nét.",
      "Không có đậu xanh thì dùng xôi khác màu miết vào nét chìm, hoa văn vẫn nổi rõ.",
      "Đóng lúc xôi còn ấm. Xôi nguội hạt sẽ rời, khó bám thành hình.",
      "Xôi bị dính khuôn thường do khuôn còn ẩm hoặc quên quét dầu. Lau khô, quét lại một lớp dầu mỏng rồi đóng tiếp.",
    ],
  },
  {
    tieuDe: "Giữ khuôn",
    cacY: [
      "Rửa ngay sau khi dùng bằng nước ấm và bàn chải mềm. Xôi khô cứng trong khe hoa văn rất khó lấy ra.",
      "Không dùng cọ kim loại, không cho khuôn nhựa vào máy rửa bát.",
      "Lau hoặc hong khô hoàn toàn rồi mới cất.",
      "Cất nơi khô ráo, tránh nắng trực tiếp và tránh để vật nặng đè lên mặt khuôn.",
    ],
  },
];

export default async function TrangHuongDan({
  params,
}: PageProps<"/[lang]/huong-dan">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();
  // Đang tạm ẩn: ai mở link cũ thì đưa về trang khuôn xôi
  if (!(await layNoiDung()).bat("hienHuongDan")) redirect(noiLink(lang, "/san-pham"));

  const t = await layChu(lang);
  return (
    <div className="khung py-12 sm:py-16">
      <h1 className="font-display text-4xl text-muc-900 sm:text-5xl">
        {t.huongDan.tieuDe}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muc-600">
        8 bước đóng xôi với vỏ, mặt và nhấn, từ lúc quét dầu đến khi hoa văn hiện ra.
      </p>

      <video
        src={VIDEO_DONG_XOI}
        poster={ANH_THANH_PHAM}
        controls
        playsInline
        preload="none"
        aria-label="Video cách đóng xôi bằng khuôn"
        className="mt-8 aspect-[4/3] w-full max-w-3xl rounded-lg bg-la-900"
      />

      <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {CAC_BUOC_DONG_XOI.map((buoc, i) => (
          <li key={buoc.ten}>
            <Image
              src={buoc.anh}
              alt={buoc.moTaAnh}
              width={1024}
              height={768}
              sizes="(max-width: 640px) 100vw, 580px"
              className="w-full rounded-lg"
            />
            <div className="mt-4 flex gap-4">
              <span
                aria-hidden
                className="vien-mui flex h-12 w-12 shrink-0 items-center justify-center bg-dong-400 font-display text-xl font-bold text-la-900"
              >
                {i + 1}
              </span>
              <div>
                <h2 className="text-2xl text-muc-900">{buoc.ten}</h2>
                <p className="mt-1 text-base leading-relaxed text-muc-600">
                  {buoc.moTa}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <figure className="mt-12 grid items-center gap-6 overflow-hidden rounded-lg bg-la-900 md:grid-cols-2">
        <Image
          src={ANH_THANH_PHAM}
          alt="Đĩa xôi gấc hoa văn cá chép sen"
          width={1024}
          height={768}
          sizes="(max-width: 768px) 100vw, 600px"
          className="w-full"
        />
        <figcaption className="px-6 pb-8 md:p-8">
          <p className="font-display text-3xl font-bold text-white">
            Xong một đĩa xôi
          </p>
          <p className="mt-2 text-base leading-relaxed text-la-100">
            Bày cả lá chuối ra đĩa hoặc cho vào hộp.
          </p>
        </figcaption>
      </figure>
      <p className="mt-3 text-sm text-muc-500">
        Ảnh minh hoạ cách làm. Màu và chi tiết khuôn thật có thể khác đôi chút.
      </p>

      <div className="mt-14 max-w-3xl space-y-11">
        {CAC_PHAN.map((phan) => (
          <section key={phan.tieuDe}>
            <h2 className="text-2xl text-muc-900 sm:text-3xl">
              {phan.tieuDe}
            </h2>
            <ul className="mt-4 space-y-3">
              {phan.cacY.map((y) => (
                <li
                  key={y}
                  className="flex gap-3 text-base leading-relaxed text-muc-600"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-dong-500" />
                  {y}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
