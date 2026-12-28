import { PHI_SHIP_CHU } from "@/lib/phi-ship";
import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, PackageCheck, ShieldCheck, Truck } from "lucide-react";

import { layBanDich, laNgonNguHopLe } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/gioi-thieu">): Promise<Metadata> {
  const { lang } = await params;
  const t = layBanDich(lang);
  return {
    title: t.dieuHuong.gioiThieu,
    description: t.chanTrang.gioiThieuNgan,
    alternates: { canonical: `/${lang}/gioi-thieu` },
    ...thongTinChiaSe({
      lang,
      duongDan: "/gioi-thieu",
      tieuDe: t.dieuHuong.gioiThieu,
      moTa: t.chanTrang.gioiThieuNgan,
    }),
  };
}

export default async function TrangGioiThieu({
  params,
}: PageProps<"/[lang]/gioi-thieu">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = layBanDich(lang);
  const vi = lang === "vi";

  const camKet = [
    { icon: ShieldCheck, ...t.camKet.khongChuyenKhoan },
    { icon: Truck, ...t.camKet.dongGiaShip },
    { icon: PackageCheck, ...t.camKet.kiemTraHang },
    { icon: BadgeCheck, ...t.camKet.docQuyen },
  ];

  return (
    <>
      <section className="bg-la-900">
        <div className="khung py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl text-white sm:text-6xl">
            {vi
              ? "Khuôn xôi do chính Thach Lan vẽ mẫu"
              : "Sticky rice molds we design ourselves"}
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-la-100">
            {t.chanTrang.gioiThieuNgan}
          </p>
        </div>
      </section>

      <article className="khung max-w-3xl py-14 sm:py-20">
        <div className="space-y-6 text-[16px] leading-[1.85] text-muc-700">
          {vi ? (
            <>
              <p>
                Đĩa xôi có mặt trong gần như mọi dịp của người Việt: mâm cúng
                ngày Tết, lễ khai trương, đầy tháng, giỗ chạp, bữa cơm họp mặt.
                Xôi ngon rồi, nhưng để đĩa xôi vuông vắn và nổi rõ hoa văn thì
                cần một chiếc khuôn tốt.
              </p>
              <p>
                <strong className="text-muc-900">Thach Lan</strong> tự thiết kế
                hoa văn cho khuôn xôi: hoa sen, cá chép, Thần Tài, túi tiền, và
                những chữ người Việt hay chúc nhau như Tài Lộc, Bình An, An
                Khang, Thịnh Vượng. Khuôn được bán trực tiếp tới bạn, không qua
                trung gian.
              </p>
              <p>
                Nhiều mẫu có vỏ và mặt tháo rời. Bạn mua một vỏ kèm nhiều
                mặt, rồi thay mặt theo từng dịp.
              </p>
              <p>
                Mua hàng qua mạng, ai cũng ngại hàng về không giống ảnh. Vì vậy{" "}
                <strong className="text-muc-900">
                  Thach Lan không yêu cầu chuyển khoản trước
                </strong>
                . Hàng đến, bạn mở hộp xem hoa văn có sâu và rõ không, rồi mới
                trả tiền cho shipper. Phí vận chuyển đồng giá{" "}
                {PHI_SHIP_CHU.vi} mỗi đơn, giao toàn quốc.
              </p>
            </>
          ) : (
            <>
              <p>
                A plate of xôi, Vietnamese sticky rice, belongs at almost every
                occasion: Tết offerings, shop openings, a baby&apos;s first
                month, family gatherings. Good rice is the start. A clean shape
                and a clear pattern take a good mold.
              </p>
              <p>
                <strong className="text-muc-900">Thach Lan</strong> designs its
                own patterns: lotus, carp, God of Wealth, money bag, and the
                words Vietnamese people wish each other, such as Tài Lộc
                (fortune) and Bình An (peace). We sell them to you directly.
              </p>
              <p>
                Many of our molds have a separate shell and faces. Buy one
                shell with several faces, then change the face to suit the day.
              </p>
              <p>
                Buying online, everyone worries that the parcel will not match
                the photo. So{" "}
                <strong className="text-muc-900">
                  we never ask you to pay in advance
                </strong>
                . Open the parcel, check how deep and clear the pattern is, then
                pay the courier. Delivery is a flat {PHI_SHIP_CHU.en} per order,
                anywhere in Vietnam.
              </p>
            </>
          )}
        </div>

        {/* Cam kết */}
        <div className="mt-14 grid gap-x-8 gap-y-6 border-t border-kem-300 pt-10 sm:grid-cols-2">
          {camKet.map(({ icon: Icon, tieuDe, moTa }) => (
            <div
              key={tieuDe}
              className="flex gap-3.5"
            >
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0 text-son-700"
                strokeWidth={1.7}
              />
              <div>
                <p className="text-[15px] font-semibold text-muc-900">
                  {tieuDe}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-muc-600">
                  {moTa}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={`/${lang}/san-pham`} className="nut-chinh">
            {t.trangChu.heroNutChinh}
          </Link>
          <Link href={`/${lang}/lien-he`} className="nut-phu">
            {t.dieuHuong.lienHe}
          </Link>
        </div>
      </article>
    </>
  );
}
