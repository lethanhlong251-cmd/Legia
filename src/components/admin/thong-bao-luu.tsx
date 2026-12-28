import { AlertCircle, Check } from "lucide-react";

export type ThongBao = { ok: boolean; chu: string } | null;

/** Khung báo đã lưu hoặc báo lỗi, dùng chung cho các mẫu trong quản trị */
export function ThongBaoLuu({ thongBao }: { thongBao: ThongBao }) {
  return (
    <div aria-live="polite">
      {thongBao && (
        <p
          className={`flex gap-2.5 rounded-md p-3 text-[15px] ${
            thongBao.ok
              ? "bg-emerald-50 text-emerald-800"
              : "bg-son-50 text-son-800"
          }`}
        >
          {thongBao.ok ? (
            <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
          )}
          {thongBao.chu}
        </p>
      )}
    </div>
  );
}
