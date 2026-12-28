import { batBuocDangNhap } from "@/lib/xac-thuc";
import { layNoiDung } from "@/lib/noi-dung";
import {
  CAC_NHOM,
  KHOA_ANH_MO_DAU,
  KHOA_MAU_MO_DAU,
} from "@/lib/noi-dung-web";
import { prisma } from "@/lib/prisma";
import { KhungQuanTri } from "@/components/admin/khung-quan-tri";
import { MauAnhMoDau } from "@/components/admin/mau-anh-mo-dau";
import { MauNoiDung } from "@/components/admin/mau-noi-dung";

export const dynamic = "force-dynamic";

export default async function TrangNoiDung() {
  const nguoiDung = await batBuocDangNhap();
  const [{ tho }, cacKhuon] = await Promise.all([
    layNoiDung(),
    prisma.product.findMany({
      where: { isActive: true },
      select: {
        slug: true,
        nameVi: true,
        images: { select: { url: true, isMain: true }, orderBy: { sortOrder: "asc" } },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
  ]);

  const mucLuc = [
    { id: "anh-lon", tieuDe: "Ảnh lớn đầu trang chủ" },
    ...CAC_NHOM.map(({ id, tieuDe }) => ({ id, tieuDe })),
  ];

  return (
    <KhungQuanTri
      tenNguoiDung={nguoiDung.ten}
      tieuDe="Nội dung web"
      moTa="Sửa chữ, ảnh và phí vận chuyển hiện trên website"
    >
      <div className="max-w-3xl space-y-6">
        <div className="rounded-lg bg-la-50 p-4 text-[15px] leading-relaxed text-muc-700 sm:p-5">
          <p>
            Chỗ nào ghi{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-la-800">
              {"{ship}"}
            </code>{" "}
            thì web tự thay bằng phí vận chuyển đang đặt, ví dụ 10.000đ. Xoá
            trống một ô rồi lưu là quay về chữ gốc.
          </p>
          <nav aria-label="Đi tới phần" className="mt-3 flex flex-wrap gap-2">
            {mucLuc.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="inline-flex min-h-10 items-center rounded-full border border-kem-400 bg-white px-4 text-sm font-medium text-la-800 transition-colors hover:border-la-700"
              >
                {m.tieuDe}
              </a>
            ))}
          </nav>
        </div>

        <MauAnhMoDau
          anhRieng={tho(KHOA_ANH_MO_DAU)}
          slugDangChon={tho(KHOA_MAU_MO_DAU)}
          cacKhuon={cacKhuon.flatMap((k) => {
            const anh = (k.images.find((a) => a.isMain) ?? k.images[0])?.url;
            return anh ? [{ slug: k.slug, ten: k.nameVi, anh }] : [];
          })}
        />

        {CAC_NHOM.map((nhom) => (
          <MauNoiDung
            key={nhom.id}
            nhom={nhom}
            banDau={Object.fromEntries(
              nhom.cacO.map((o) => [o.khoa, tho(o.khoa)]),
            )}
          />
        ))}
      </div>
    </KhungQuanTri>
  );
}
