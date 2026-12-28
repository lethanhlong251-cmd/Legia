import "server-only";
import { cache } from "react";

import { laNgonNguHopLe, layBanDich, type BanDich } from "@/i18n";
import { MAC_DINH, TIEN_TO } from "./noi-dung-web";
import { chuPhiShip } from "./phi-ship";
import { prisma } from "./prisma";

/**
 * Đọc nội dung chủ shop đã sửa trong /admin → Nội dung web.
 * Ô nào chưa sửa thì trả về chữ mặc định.
 */
export const layNoiDung = cache(async () => {
  const cacMuc = await prisma.siteSetting.findMany({
    where: { key: { startsWith: TIEN_TO } },
  });
  const daLuu = new Map(
    cacMuc.map((m) => [m.key.slice(TIEN_TO.length), m.value]),
  );

  /** Đúng như đã lưu, còn nguyên {ship} — dùng cho trang quản trị */
  const tho = (khoa: string) => daLuu.get(khoa) ?? MAC_DINH[khoa] ?? "";
  const phiShip = Number(tho("phiShip"));

  return {
    daLuu,
    tho,
    phiShip,
    /** Chữ để hiện ra web, {ship} đã đổi thành số tiền */
    chu: (khoa: string) =>
      tho(khoa).replaceAll("{ship}", chuPhiShip(phiShip)),
    bat: (khoa: string) => tho(khoa) === "true",
  };
});

/** Bộ chữ của website, đã đè những câu chủ shop sửa. Dùng thay layBanDich(). */
export async function layChu(ngonNgu: string): Promise<BanDich> {
  const { daLuu, phiShip } = await layNoiDung();
  const lang = laNgonNguHopLe(ngonNgu) ? ngonNgu : "vi";
  const ship = chuPhiShip(phiShip, lang);

  const dien = (gt: unknown, duong: string): unknown => {
    if (typeof gt === "string") {
      const chu = lang === "vi" ? (daLuu.get(duong) ?? gt) : gt;
      return chu.replaceAll("{ship}", ship);
    }
    return Object.fromEntries(
      Object.entries(gt as object).map(([k, v]) => [
        k,
        dien(v, duong ? `${duong}.${k}` : k),
      ]),
    );
  };
  return dien(layBanDich(lang), "") as BanDich;
}
