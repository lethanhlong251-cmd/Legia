import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import { notFound, redirect } from "next/navigation";

import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/huong-dan">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  return {
    title: t.huongDan.tieuDe,
    description: t.huongDan.moTa,
    alternates: { canonical: `/${lang}/huong-dan` },
    ...(await thongTinChiaSe({
      lang,
      duongDan: "/huong-dan",
      tieuDe: t.huongDan.tieuDe,
      moTa: t.huongDan.moTa,
    })),
  };
}

/**
 * Nội dung hướng dẫn nằm ngay trong file này để dễ sửa.
 * Muốn thêm một mục hỏi đáp: thêm một phần tử vào mảng bên dưới.
 */
const NOI_DUNG = {
  vi: {
    chonKhuon: {
      tieuDe: "Chọn khuôn",
      cacY: [
        "Cỡ ghi trên khuôn là đường kính, tính bằng cm. Khuôn 13cm (set Sen và Dê) đóng được 300-500g xôi một đĩa.",
        "Khuôn xôi tròn và khuôn Thần Tài, Túi Tiền bán theo bộ: 1 vỏ kèm ít nhất 1 mặt cùng cỡ. Shop không bán lẻ vỏ hay mặt.",
        "Một vỏ lắp được nhiều mặt cùng cỡ. Muốn đổi hoa văn theo dịp, bạn chọn thêm mặt ngay khi đặt bộ.",
        "Đếm số đĩa xôi mỗi lần làm trước khi chọn cỡ: khuôn nhỏ hợp xôi chia phần, khuôn lớn hợp đĩa bày mâm.",
      ],
    },
    dongXoi: {
      tieuDe: "Đóng xôi",
      cacY: [
        "Rửa khuôn bằng nước ấm và lau thật khô trước lần dùng đầu tiên.",
        "Quét một lớp dầu ăn thật mỏng vào mặt hoa văn và thành khuôn. Nhiều dầu quá xôi sẽ bóng ướt và mất nét.",
        "Muốn hoa văn nổi màu, miết đậu xanh sên nhuyễn hoặc xôi khác màu vào các nét chìm trước, gạt phẳng phần thừa.",
        "Cho xôi vào lúc còn ấm. Xôi nguội hạt sẽ rời, khó bám thành hình. Dàn đều rồi ấn chặt, nhất là sát mép khuôn.",
        "Ấn đều tay để đẩy xôi ra, nhấc khuôn theo phương thẳng đứng, không nghiêng hay xoay.",
      ],
    },
    giuKhuon: {
      tieuDe: "Giữ khuôn",
      cacY: [
        "Rửa ngay sau khi dùng bằng nước ấm và bàn chải mềm. Xôi khô cứng trong khe hoa văn rất khó lấy ra.",
        "Không dùng cọ kim loại, không cho khuôn nhựa vào máy rửa bát.",
        "Lau hoặc hong khô hoàn toàn rồi mới cất. Với khuôn lò xo, nhớ lau khô cả phần lò xo.",
        "Cất nơi khô ráo, tránh nắng trực tiếp và tránh để vật nặng đè lên mặt khuôn.",
      ],
    },
    hoiDap: {
      tieuDe: "Câu hỏi thường gặp",
      cacY: [
        "Mặt 9cm có lắp vào vỏ 11cm được không? Không. Mặt chỉ lắp vừa vỏ cùng cỡ và cùng mẫu khuôn.",
        "Đặt hàng bao lâu thì có? Khuôn xôi tròn 7-10 ngày mới về, khuôn Thần Tài, Túi Tiền 1-2 tuần. Bạn nên đặt sớm trước ngày cần dùng.",
        "Mặt cá chép Lộc và mặt cúc 13cm mua riêng được không? Hai mặt này chỉ bổ sung cho set khuôn xôi 13cm Sen và Dê Tiền.",
        "Xôi bị dính khuôn phải làm sao? Thường do khuôn còn ẩm hoặc quên quét dầu. Lau khô, quét lại một lớp dầu mỏng rồi đóng tiếp.",
      ],
    },
  },
  en: {
    chonKhuon: {
      tieuDe: "Choosing a mold",
      cacY: [
        "Sizes are diameters in centimeters. The 13cm mold (Lotus and Goat set) holds 300-500g of sticky rice.",
        "Round molds and God of Wealth molds are sold as a set: one shell with at least one face of the same size. We do not sell shells or faces on their own.",
        "One shell fits every face of its size. To change patterns through the year, add extra faces when you order the set.",
        "Think about how you serve: small molds suit single portions, large molds suit a plate for the table.",
      ],
    },
    dongXoi: {
      tieuDe: "Pressing the rice",
      cacY: [
        "Wash the mold in warm water and dry it completely before first use.",
        "Brush a very thin film of oil over the pattern and the sides. Too much oil blurs the detail.",
        "For a colored pattern, press smooth mung bean paste or rice of another color into the grooves first and scrape it level.",
        "Fill while the rice is still warm. Cold grains separate and will not hold a shape. Press firmly, especially at the edge.",
        "Push evenly to release and lift the mold straight up, without tilting or twisting.",
      ],
    },
    giuKhuon: {
      tieuDe: "Caring for the mold",
      cacY: [
        "Wash right after use with warm water and a soft brush. Rice that dries in the grooves is hard to remove.",
        "Do not use metal scourers, and keep plastic molds out of the dishwasher.",
        "Dry completely before storing. On spring molds, dry the spring as well.",
        "Store somewhere dry, out of direct sun, with nothing heavy on the pattern face.",
      ],
    },
    hoiDap: {
      tieuDe: "Frequently asked questions",
      cacY: [
        "Does a 9cm face fit an 11cm shell? No. A face only fits a shell of the same size and the same mold.",
        "How long do orders take? Round molds take 7-10 days and God of Wealth molds 1-2 weeks, so order ahead of the day you need them.",
        "Can I buy the 13cm carp and chrysanthemum faces on their own? They are add-ons for the 13cm Lotus and Goat set only.",
        "The rice sticks. What now? Usually the mold was damp or not oiled. Dry it, brush on a thin film of oil and press again.",
      ],
    },
  },
} as const;

export default async function TrangHuongDan({
  params,
}: PageProps<"/[lang]/huong-dan">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();
  // Đang tạm ẩn: ai mở link cũ thì đưa về trang khuôn xôi
  if (!(await layNoiDung()).bat("hienHuongDan")) redirect(`/${lang}/san-pham`);

  const t = await layChu(lang);
  const noiDung = NOI_DUNG[lang];
  const cacPhan = [
    noiDung.chonKhuon,
    noiDung.dongXoi,
    noiDung.giuKhuon,
    noiDung.hoiDap,
  ];

  return (
    <div className="khung max-w-3xl py-12 sm:py-16">
      <h1 className="font-display text-4xl text-muc-900 sm:text-5xl">
        {t.huongDan.tieuDe}
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muc-600">
        {t.huongDan.moTa}
      </p>

      <div className="duong-vien-dong mt-6 h-px w-full" />

      <div className="mt-10 space-y-11">
        {cacPhan.map((phan) => (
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
