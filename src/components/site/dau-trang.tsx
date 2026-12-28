"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";

import { Logo } from "@/components/logo";
import { dinhDangSdt } from "@/lib/dinh-dang";
import { useGioHang } from "@/lib/gio-hang";
import type { BanDich, NgonNgu } from "@/i18n";

export function DauTrang({
  ngonNgu,
  t,
  hotline,
}: {
  ngonNgu: NgonNgu;
  t: BanDich;
  /** Sửa trong /admin → Cài đặt. Để trống thì không hiện. */
  hotline: string;
}) {
  const [moMenu, setMoMenu] = useState(false);
  const { soMon, daNapXong } = useGioHang();
  const duongDan = usePathname();

  const g = (dich: string) => `/${ngonNgu}${dich}`;

  const menu = [
    { nhan: t.dieuHuong.trangChu, dich: g("") },
    { nhan: t.dieuHuong.sanPham, dich: g("/san-pham") },
    { nhan: t.dieuHuong.huongDan, dich: g("/huong-dan") },
    { nhan: t.dieuHuong.gioiThieu, dich: g("/gioi-thieu") },
    { nhan: t.dieuHuong.lienHe, dich: g("/lien-he") },
  ];

  // Đường dẫn tương ứng ở ngôn ngữ kia, để nút đổi ngôn ngữ giữ nguyên trang
  const duongDanNgonNguKhac = (() => {
    const khac: NgonNgu = ngonNgu === "vi" ? "en" : "vi";
    const conLai = duongDan.replace(/^\/(vi|en)/, "") || "";
    return `/${khac}${conLai}`;
  })();

  return (
    <>
      {/* Dải thông báo trên cùng */}
      <div className="bg-la-800 text-la-100">
        <div className="khung flex min-h-9 items-center justify-center py-2 text-center text-xs sm:text-[13px]">
          {t.chung.doiTac}
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-la-900 text-white">
        <div className="khung flex h-[72px] items-center justify-between gap-2 sm:gap-4">
          <Link href={g("")} aria-label={t.chung.tenDayDu}>
            <Logo bien="tren-nen-toi" />
          </Link>

          {/* Menu máy tính */}
          <nav className="hidden items-center gap-8 lg:flex">
            {menu.map((m) => {
              const dangO =
                m.dich === g("")
                  ? duongDan === g("") || duongDan === `${g("")}/`
                  : duongDan.startsWith(m.dich);
              return (
                <Link
                  key={m.dich}
                  href={m.dich}
                  className={`border-b-2 py-1 text-[15px] font-medium transition-colors ${
                    dangO
                      ? "border-dong-400 text-white"
                      : "border-transparent text-la-100 hover:text-white"
                  }`}
                >
                  {m.nhan}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            {/* Số điện thoại — trên điện thoại nằm trong menu */}
            {hotline && (
              <a
                href={`tel:${hotline.replace(/\s/g, "")}`}
                className="hidden h-11 items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-dong-400 transition-colors hover:text-white lg:flex"
              >
                <Phone aria-hidden className="h-4 w-4" />
                {dinhDangSdt(hotline)}
              </a>
            )}

            {/* Đổi ngôn ngữ */}
            <Link
              href={duongDanNgonNguKhac}
              className="flex h-11 items-center px-1.5 text-sm sm:px-2 font-medium text-la-100 transition-colors hover:text-white"
              aria-label={ngonNgu === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
            >
              {ngonNgu === "vi" ? "EN" : "VI"}
            </Link>

            {/* Giỏ hàng — nút vàng đặc và số đỏ to để khách nhận ra ngay */}
            <Link
              href={g("/gio-hang")}
              className="relative flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-dong-400 text-la-900 transition-colors hover:bg-dong-300 xl:px-5"
              aria-label={`${t.dieuHuong.gioHang}${daNapXong && soMon > 0 ? `, ${soMon}` : ""}`}
            >
              <ShoppingBag className="h-7 w-7 shrink-0" strokeWidth={2} />
              <span className="hidden whitespace-nowrap text-base font-bold xl:inline">
                {t.dieuHuong.gioHang}
              </span>
              {daNapXong && soMon > 0 && (
                <span className="absolute -right-2 -top-2 flex h-7 min-w-7 items-center justify-center rounded-full border-2 border-la-900 bg-son-700 px-1 text-[15px] font-bold leading-none text-white">
                  {soMon > 99 ? "99+" : soMon}
                </span>
              )}
            </Link>

            {/* Nút menu điện thoại */}
            <button
              type="button"
              onClick={() => setMoMenu((v) => !v)}
              className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
              aria-label="Menu"
              aria-expanded={moMenu}
            >
              {moMenu ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Menu điện thoại */}
        {moMenu && (
          <nav className="border-t border-la-700 bg-la-900 lg:hidden">
            <div className="khung flex flex-col py-3">
              {menu.map((m) => (
                <Link
                  key={m.dich}
                  href={m.dich}
                  onClick={() => setMoMenu(false)}
                  className="border-b border-la-700 py-3.5 font-display text-xl font-semibold text-white last:border-b-0"
                >
                  {m.nhan}
                </Link>
              ))}
              {hotline && (
                <a
                  href={`tel:${hotline.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 border-t border-la-700 py-3.5 text-lg font-semibold text-dong-400"
                >
                  <Phone aria-hidden className="h-5 w-5" />
                  {dinhDangSdt(hotline)}
                </a>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
