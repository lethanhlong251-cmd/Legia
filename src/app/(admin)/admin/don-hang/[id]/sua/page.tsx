import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { batBuocDangNhap } from "@/lib/xac-thuc";
import { dinhDangNgay } from "@/lib/dinh-dang";
import { quyenSuaDon } from "@/lib/sua-don";
import { bienTheConBan } from "@/lib/ton-kho";
import { KhungQuanTri } from "@/components/admin/khung-quan-tri";
import { MauSuaDon } from "@/components/admin/mau-sua-don";

export const dynamic = "force-dynamic";

export default async function TrangSuaDon({
  params,
}: PageProps<"/admin/don-hang/[id]/sua">) {
  const nguoiDung = await batBuocDangNhap();
  const { id } = await params;

  const don = await prisma.order.findUnique({
    where: { id },
    include: { items: { include: { variant: { select: { stock: true } } } } },
  });
  if (!don) notFound();

  const quyen = quyenSuaDon(don.status);
  if (quyen === "khong") redirect(`/admin/don-hang/${id}`);

  const sanPham =
    quyen === "tatCa"
      ? await prisma.product.findMany({
          where: { isActive: true },
          orderBy: [{ sortOrder: "asc" }, { nameVi: "asc" }],
          include: {
            images: { orderBy: { sortOrder: "asc" } },
            variants: { orderBy: { sortOrder: "asc" } },
          },
        })
      : [];

  return (
    <KhungQuanTri
      tenNguoiDung={nguoiDung.ten}
      tieuDe={`Sửa đơn ${don.code}`}
      moTa={`Đặt lúc ${dinhDangNgay(don.createdAt)}`}
      hanhDong={
        <Link href={`/admin/don-hang/${id}`} className="nut-phu !py-2 !text-[13px]">
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại đơn
        </Link>
      }
    >
      <MauSuaDon
        // Đơn đổi (sau khi tải lại) thì dựng lại form từ dữ liệu mới
        key={don.updatedAt.toISOString()}
        idDon={don.id}
        phienBan={don.updatedAt.toISOString()}
        suaDuocMon={quyen === "tatCa"}
        phiShip={don.shippingFee}
        tongCu={don.total}
        thongTin={{
          customerName: don.customerName,
          phone: don.phone,
          address: don.address,
          province: don.province ?? "",
          note: don.note ?? "",
        }}
        cacMon={don.items.map((m) => ({
          id: m.id,
          variantId: m.variantId,
          ten: m.productName,
          nhan: m.variantLabel,
          anh: m.imageUrl,
          gia: m.unitPrice,
          soLuong: m.quantity,
          ton: m.variant?.stock ?? null,
        }))}
        danhSachChon={sanPham.flatMap((sp) => {
          const anh = sp.images.find((a) => a.isMain) ?? sp.images[0];
          return sp.variants.map((b) => ({
            variantId: b.id,
            ten: sp.nameVi,
            nhan: b.labelVi,
            sku: sp.sku,
            anh: anh?.url ?? null,
            gia: b.price,
            ton: b.stock,
            conBan: sp.inStock && bienTheConBan(b),
          }));
        })}
      />
    </KhungQuanTri>
  );
}
