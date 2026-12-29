import { chuPhiShip } from "@/lib/phi-ship";
import type { Metadata } from "next";
import { thongTinChiaSe } from "@/lib/chia-se";
import { notFound } from "next/navigation";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { dinhDangSdt } from "@/lib/dinh-dang";
import { laNgonNguHopLe } from "@/i18n";
import { layChu, layNoiDung } from "@/lib/noi-dung";
import { layCaiDat } from "@/lib/du-lieu";
import { noiLink } from "@/lib/noi-link";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/lien-he">): Promise<Metadata> {
  const { lang } = await params;
  const t = await layChu(lang);
  return {
    title: t.dieuHuong.lienHe,
    alternates: { canonical: noiLink(lang, "/lien-he") },
    ...(await thongTinChiaSe({
      lang,
      duongDan: "/lien-he",
      tieuDe: t.dieuHuong.lienHe,
    })),
  };
}

export default async function TrangLienHe({
  params,
}: PageProps<"/[lang]/lien-he">) {
  const { lang } = await params;
  if (!laNgonNguHopLe(lang)) notFound();

  const t = await layChu(lang);
  const caiDat = await layCaiDat();
  const noiDung = await layNoiDung();
  const ship = chuPhiShip(noiDung.phiShip, lang);
  const vi = lang === "vi";

  const cachLienHe: {
    icon: typeof Clock;
    nhan: string;
    giaTri: string;
    moTa: string;
    lienKet?: string;
  }[] = [
    ...(caiDat.hotline
      ? [
          {
            icon: Phone,
            nhan: vi ? "Số điện thoại" : "Phone",
            giaTri: dinhDangSdt(caiDat.hotline),
            moTa: vi ? "Bấm vào số để gọi" : "Tap the number to call",
            lienKet: `tel:${caiDat.hotline.replace(/\s/g, "")}`,
          },
        ]
      : []),
    {
      icon: MessageCircle,
      nhan: "Facebook",
      giaTri: "Facebook Thach Lan",
      moTa: vi
        ? "Bấm vào để mở trang Facebook và nhắn tin cho shop"
        : "Tap to open our Facebook page and send a message",
      lienKet: noiDung.chu("lienHe.facebook"),
    },
    {
      icon: Clock,
      nhan: vi ? "Thời gian nhận đơn" : "Order hours",
      giaTri: caiDat.gioLamViec,
      moTa: vi
        ? "Đơn đặt buổi tối sẽ được xác nhận vào sáng hôm sau"
        : "Orders placed at night are confirmed the next morning",
    },
    {
      icon: MapPin,
      nhan: vi ? "Khu vực bán hàng" : "Where we sell",
      giaTri: caiDat.diaChi,
      moTa: vi
        ? `Giao hàng tận nơi trên toàn quốc, đồng giá ship ${ship}`
        : `Delivered to your door anywhere in Vietnam, flat ${ship} fee`,
    },
  ];

  return (
    <div className="khung max-w-4xl py-12 sm:py-16">
      <h1 className="font-display text-4xl text-muc-900 sm:text-5xl">
        {t.dieuHuong.lienHe}
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muc-600">
        {vi
          ? noiDung.chu("lienHe.moTa")
          : "How to reach us, when we take orders and where we deliver."}
      </p>

      <div className="duong-vien-dong mt-6 h-px w-full" />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cachLienHe.map(({ icon: Icon, nhan, giaTri, moTa, lienKet }) => (
          <div
            key={nhan}
            className="flex gap-4 rounded-lg border border-kem-300 bg-white p-5"
          >
            <Icon className="h-5 w-5 shrink-0 text-son-700" strokeWidth={1.7} />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-dong-700">
                {nhan}
              </p>
              <p className="mt-1.5 font-display text-lg text-muc-900">
                {lienKet ? (
                  <a
                    href={lienKet}
                    {...(lienKet.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="font-semibold text-son-700 underline underline-offset-4"
                  >
                    {giaTri}
                  </a>
                ) : (
                  giaTri
                )}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muc-600">
                {moTa}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
