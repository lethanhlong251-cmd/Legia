"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Vùng cuộn trong bảng chọn. Khi bên dưới còn mẫu chưa thấy thì hiện nút nhắc,
 * vì trên điện thoại nhỏ khách dễ tưởng danh sách chỉ có bấy nhiêu.
 *
 * Chiều cao tính thẳng theo màn hình, trừ 12.5rem cho tiêu đề và chân bảng.
 * KHÔNG dùng flex-1 ở đây: Safari trên iPhone sẽ ép vùng này về chiều cao 0.
 */
export function VungCuon({
  children,
  chuNhac,
}: {
  children: ReactNode;
  chuNhac: string;
}) {
  const vung = useRef<HTMLDivElement>(null);
  const [conNua, setConNua] = useState(false);

  useEffect(() => {
    const v = vung.current;
    if (!v) return;
    const tinh = () =>
      setConNua(v.scrollHeight - v.scrollTop - v.clientHeight > 40);
    const theoDoi = new ResizeObserver(tinh);
    theoDoi.observe(v);
    v.addEventListener("scroll", tinh, { passive: true });
    return () => {
      theoDoi.disconnect();
      v.removeEventListener("scroll", tinh);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={vung}
        className="max-h-[calc(90dvh-12.5rem)] overflow-y-auto overscroll-contain px-4 pb-6 pt-3 sm:px-6"
      >
        {children}
      </div>
      {conNua && (
        <button
          type="button"
          onClick={() => {
            const v = vung.current;
            v?.scrollBy({ top: v.clientHeight * 0.7, behavior: "smooth" });
          }}
          className="absolute bottom-2 left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-dong-400 px-5 text-base font-bold text-la-900 shadow-manh"
        >
          {chuNhac}
          <ChevronDown aria-hidden className="h-5 w-5" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
