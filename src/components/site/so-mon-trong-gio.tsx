import type { NgonNgu } from "@/i18n";

/** Dòng "Hiện có 3 sản phẩm trong giỏ", số lượng được làm nổi bật */
export function SoMonTrongGio({
  ngonNgu,
  soMon,
  className = "",
}: {
  ngonNgu: NgonNgu;
  soMon: number;
  className?: string;
}) {
  const vi = ngonNgu === "vi";
  return (
    <p aria-live="polite" className={`text-base text-muc-700 ${className}`}>
      {vi ? "Hiện có" : "You have"}{" "}
      <strong className="mx-0.5 inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-son-700 px-2 align-middle text-lg font-bold leading-none text-white">
        {soMon}
      </strong>{" "}
      {vi ? "sản phẩm trong giỏ" : "items in your cart"}
    </p>
  );
}
