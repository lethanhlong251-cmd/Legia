"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import sharp from "sharp";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { dinhDangTien, laSoDienThoaiVN, taoSlug } from "@/lib/dinh-dang";
import { batBuocDangNhap, taoPhienDangNhap, xoaPhienDangNhap } from "@/lib/xac-thuc";
import { taoAnhMo } from "@/lib/anh-mo";
import { dongBoKhoKhiDoiTrangThai, LoiKho } from "@/lib/ton-kho";
import { LoiSuaDon, suaDon } from "@/lib/sua-don";
import { dungMatKhauXoaDon, luuMatKhauXoaDon } from "@/lib/mat-khau-xoa-don";
import { KHOA_TAM_DONG } from "@/lib/tam-dong";
import {
  CAC_NHOM,
  KHOA_ANH_MO_DAU,
  KHOA_MAU_MO_DAU,
  TIEN_TO,
} from "@/lib/noi-dung-web";
import type { OrderStatus } from "@/generated/prisma/enums";

/**
 * CÁC HÀNH ĐỘNG CỦA TRANG QUẢN TRỊ
 * --------------------------------
 * Mỗi hàm đều gọi batBuocDangNhap() ở dòng đầu tiên. Bắt buộc phải vậy:
 * các hàm này có thể bị gọi thẳng từ bên ngoài, không chỉ từ giao diện.
 */

export type KetQua = {
  ok: boolean;
  loi?: string;
  thongBao?: string;
  id?: string;
  /** Mã các cỡ theo đúng thứ tự trong form, sau khi lưu sản phẩm */
  idBienThe?: string[];
};

// =====================================================================
// ĐĂNG NHẬP
// =====================================================================

export async function dangNhap(
  _truocDo: KetQua | null,
  formData: FormData,
): Promise<KetQua> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { ok: false, loi: "Vui lòng nhập tài khoản và mật khẩu." };
  }

  const nguoiDung = await prisma.adminUser.findUnique({ where: { username } });

  // So sánh mật khẩu kể cả khi không tìm thấy tài khoản, để kẻ xấu không
  // đoán được tài khoản nào có thật qua thời gian phản hồi
  const hashGia = "$2a$12$" + "0".repeat(53);
  const dung = await bcrypt.compare(
    password,
    nguoiDung?.passwordHash ?? hashGia,
  );

  if (!nguoiDung || !dung) {
    return { ok: false, loi: "Tài khoản hoặc mật khẩu không đúng." };
  }

  await taoPhienDangNhap(nguoiDung.id, nguoiDung.name);
  redirect("/admin");
}

export async function dangXuat() {
  await xoaPhienDangNhap();
  redirect("/admin/dang-nhap");
}

export async function doiMatKhau(
  _truocDo: KetQua | null,
  formData: FormData,
): Promise<KetQua> {
  const nguoiDung = await batBuocDangNhap();

  const matKhauCu = String(formData.get("matKhauCu") ?? "");
  const matKhauMoi = String(formData.get("matKhauMoi") ?? "");
  const nhapLai = String(formData.get("nhapLai") ?? "");

  if (matKhauMoi.length < 8) {
    return { ok: false, loi: "Mật khẩu mới phải dài ít nhất 8 ký tự." };
  }
  if (matKhauMoi !== nhapLai) {
    return { ok: false, loi: "Hai lần nhập mật khẩu mới không khớp nhau." };
  }

  const taiKhoan = await prisma.adminUser.findUnique({
    where: { id: nguoiDung.id },
  });
  if (!taiKhoan || !(await bcrypt.compare(matKhauCu, taiKhoan.passwordHash))) {
    return { ok: false, loi: "Mật khẩu hiện tại không đúng." };
  }

  await prisma.adminUser.update({
    where: { id: nguoiDung.id },
    data: { passwordHash: await bcrypt.hash(matKhauMoi, 12) },
  });

  return { ok: true, thongBao: "Đã đổi mật khẩu." };
}

/**
 * Đổi mật khẩu xoá đơn. Hỏi mật khẩu đăng nhập chứ không hỏi mật khẩu xoá đơn
 * cũ, để quên mật khẩu xoá đơn vẫn tự đặt lại được.
 */
export async function doiMatKhauXoaDon(
  _truocDo: KetQua | null,
  formData: FormData,
): Promise<KetQua> {
  const nguoiDung = await batBuocDangNhap();

  const matKhauDangNhap = String(formData.get("matKhauDangNhap") ?? "");
  const matKhauMoi = String(formData.get("matKhauMoi") ?? "");
  const nhapLai = String(formData.get("nhapLai") ?? "");

  if (matKhauMoi.length < 6) {
    return { ok: false, loi: "Mật khẩu xoá đơn phải dài ít nhất 6 ký tự." };
  }
  // bcrypt chỉ xét 72 byte đầu, dài hơn thì phần sau gõ sai vẫn được nhận
  if (Buffer.byteLength(matKhauMoi) > 72) {
    return { ok: false, loi: "Mật khẩu xoá đơn quá dài." };
  }
  if (matKhauMoi !== nhapLai) {
    return { ok: false, loi: "Hai lần nhập mật khẩu xoá đơn không khớp nhau." };
  }

  const taiKhoan = await prisma.adminUser.findUnique({
    where: { id: nguoiDung.id },
  });
  if (
    !taiKhoan ||
    !(await bcrypt.compare(matKhauDangNhap, taiKhoan.passwordHash))
  ) {
    return { ok: false, loi: "Mật khẩu đăng nhập không đúng." };
  }

  await luuMatKhauXoaDon(matKhauMoi);
  return { ok: true, thongBao: "Đã đổi mật khẩu xoá đơn." };
}

// =====================================================================
// ĐƠN HÀNG
// =====================================================================

const TRANG_THAI_HOP_LE = [
  "PENDING",
  "CONFIRMED",
  "SHIPPING",
  "DELIVERED",
  "CANCELLED",
] as const;

export async function doiTrangThaiDon(
  idDon: string,
  trangThai: string,
): Promise<KetQua> {
  await batBuocDangNhap();

  if (!(TRANG_THAI_HOP_LE as readonly string[]).includes(trangThai)) {
    return { ok: false, loi: "Trạng thái không hợp lệ." };
  }

  let soCoDoiKho = 0;
  try {
    soCoDoiKho = await prisma.$transaction(async (tx) => {
      const thayDoi = await dongBoKhoKhiDoiTrangThai(
        tx,
        idDon,
        trangThai as OrderStatus,
      );
      await tx.order.update({
        where: { id: idDon },
        data: { status: trangThai as OrderStatus },
      });
      return thayDoi.length;
    });
  } catch (loi) {
    if (loi instanceof LoiKho) return { ok: false, loi: loi.message };
    throw loi;
  }

  revalidatePath("/admin/don-hang");
  revalidatePath(`/admin/don-hang/${idDon}`);
  revalidatePath("/admin");
  if (soCoDoiKho > 0) revalidatePath("/", "layout");
  return {
    ok: true,
    thongBao:
      soCoDoiKho > 0
        ? trangThai === "CANCELLED"
          ? "Đã huỷ đơn và cộng lại hàng vào kho."
          : "Đã mở lại đơn và trừ kho lại."
        : "Đã cập nhật trạng thái đơn.",
  };
}

/**
 * Đổi trạng thái cho nhiều đơn cùng lúc.
 * Dùng khi vừa gửi cả loạt đơn cho bên vận chuyển, đánh dấu một lượt cho nhanh.
 */
export async function doiTrangThaiNhieuDon(
  cacIdDon: string[],
  trangThai: string,
): Promise<KetQua> {
  await batBuocDangNhap();

  if (!(TRANG_THAI_HOP_LE as readonly string[]).includes(trangThai)) {
    return { ok: false, loi: "Trạng thái không hợp lệ." };
  }
  if (cacIdDon.length === 0) {
    return { ok: false, loi: "Chưa chọn đơn nào." };
  }

  // Làm trong một giao dịch: một đơn không mở lại được (vì thiếu hàng) thì
  // cả loạt giữ nguyên, tránh cảnh nửa đã đổi nửa chưa
  let kq: { soDon: number; soCoDoiKho: number };
  try {
    kq = await prisma.$transaction(async (tx) => {
      let soCoDoiKho = 0;
      let soDon = 0;
      for (const idDon of cacIdDon) {
        const thayDoi = await dongBoKhoKhiDoiTrangThai(
          tx,
          idDon,
          trangThai as OrderStatus,
        );
        soCoDoiKho += thayDoi.length;
        const capNhat = await tx.order.updateMany({
          where: { id: idDon },
          data: { status: trangThai as OrderStatus },
        });
        soDon += capNhat.count;
      }
      return { soDon, soCoDoiKho };
    });
  } catch (loi) {
    if (loi instanceof LoiKho) return { ok: false, loi: loi.message };
    throw loi;
  }

  revalidatePath("/admin/don-hang");
  revalidatePath("/admin");
  if (kq.soCoDoiKho > 0) revalidatePath("/", "layout");
  return {
    ok: true,
    thongBao:
      `Đã cập nhật ${kq.soDon} đơn.` +
      (kq.soCoDoiKho > 0 ? " Kho đã được cập nhật theo." : ""),
  };
}

/**
 * Xoá hẳn đơn hàng, không lấy lại được. Chỉ xoá đơn Đã huỷ: hàng của đơn đó
 * đã về kho từ lúc huỷ nên xoá không làm lệch kho.
 * Lịch sử kho giữ nguyên mã đơn để sau này còn tra được.
 */
export async function xoaDonDaHuy(
  cacIdDon: string[],
  matKhau: string,
  veDanhSach = false,
): Promise<KetQua> {
  await batBuocDangNhap();

  const kiemTra = z
    .object({
      cacId: z.array(z.string().min(1)).min(1).max(500),
      matKhau: z.string().max(200),
    })
    .safeParse({ cacId: cacIdDon, matKhau });
  if (!kiemTra.success) return { ok: false, loi: "Chưa chọn đơn nào." };

  if (!(await dungMatKhauXoaDon(kiemTra.data.matKhau))) {
    return { ok: false, loi: "Mật khẩu xoá đơn không đúng. Chưa xoá đơn nào." };
  }

  // Bỏ mã trùng rồi so số đơn xoá được: chỉ cần một đơn không còn ở trạng
  // thái Đã huỷ (vừa được mở lại ở máy khác) là giữ nguyên tất cả
  const cacId = [...new Set(kiemTra.data.cacId)];
  const daXoa = await prisma.$transaction(async (tx) => {
    const soDon = await tx.order.count({
      where: { id: { in: cacId }, status: "CANCELLED" },
    });
    if (soDon !== cacId.length) return false;
    await tx.stockMovement.updateMany({
      where: { orderId: { in: cacId } },
      data: { orderId: null },
    });
    await tx.order.deleteMany({
      where: { id: { in: cacId }, status: "CANCELLED" },
    });
    return true;
  });
  if (!daXoa) {
    return {
      ok: false,
      loi: "Chỉ xoá được đơn Đã huỷ. Có đơn đã đổi trạng thái hoặc đã bị xoá, hãy tải lại trang rồi chọn lại.",
    };
  }

  revalidatePath("/admin/don-hang");
  revalidatePath("/admin/ton-kho");
  revalidatePath("/admin");
  if (veDanhSach) redirect("/admin/don-hang");
  return { ok: true, thongBao: `Đã xoá hẳn ${cacId.length} đơn.` };
}

export async function luuGhiChuDon(
  idDon: string,
  ghiChu: string,
): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.order.update({
    where: { id: idDon },
    data: { adminNote: ghiChu.slice(0, 2000) || null },
  });
  revalidatePath(`/admin/don-hang/${idDon}`);
  return { ok: true, thongBao: "Đã lưu ghi chú." };
}

const SuaDonGui = z.object({
  phienBan: z.string().min(1),
  customerName: z.string().trim().min(2, "Tên người nhận quá ngắn.").max(120),
  phone: z
    .string()
    .trim()
    .refine(laSoDienThoaiVN, "Số điện thoại chưa đúng."),
  address: z.string().trim().min(5, "Địa chỉ quá ngắn.").max(500),
  province: z.string().trim().max(120),
  note: z.string().trim().max(1000),
  monCu: z
    .array(
      z.object({ id: z.string().min(1), quantity: z.number().int().min(0).max(99) }),
    )
    .max(100),
  monMoi: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .max(50),
});

/** Sửa thông tin nhận hàng và các món trong đơn, xem src/lib/sua-don.ts */
export async function suaDonHang(
  idDon: string,
  duLieuTho: unknown,
): Promise<KetQua> {
  await batBuocDangNhap();

  const phanTich = SuaDonGui.safeParse(duLieuTho);
  if (!phanTich.success) {
    const loi = phanTich.error.issues[0];
    return {
      ok: false,
      loi:
        loi?.path[0] === "monCu" || loi?.path[0] === "monMoi"
          ? "Số lượng mỗi món phải từ 1 đến 99."
          : (loi?.message ?? "Thông tin chưa hợp lệ."),
    };
  }
  const { province, note, ...con } = phanTich.data;

  let kq: { doiKho: boolean; total: number };
  try {
    kq = await prisma.$transaction((tx) =>
      suaDon(tx, idDon, {
        ...con,
        province: province || null,
        note: note || null,
      }),
    );
  } catch (loi) {
    if (loi instanceof LoiSuaDon) return { ok: false, loi: loi.message };
    throw loi;
  }

  revalidatePath("/admin/don-hang");
  revalidatePath(`/admin/don-hang/${idDon}`);
  revalidatePath("/admin");
  if (kq.doiKho) lamMoiSauKhiDoiKho();
  return {
    ok: true,
    thongBao: `Đã lưu. Khách phải trả ${dinhDangTien(kq.total)}.`,
  };
}

// =====================================================================
// SẢN PHẨM
// =====================================================================

const BienTheGui = z.object({
  id: z.string().optional(),
  labelVi: z.string().trim().min(1),
  labelEn: z.string().trim().optional(),
  price: z.number().int().min(0),
  comparePrice: z.number().int().min(0).nullable().optional(),
  noteVi: z.string().trim().optional(),
  noteEn: z.string().trim().optional(),
  inStock: z.boolean().default(true),
  isAccessory: z.boolean().default(false),
  // Chỉ dùng khi TẠO cỡ mới. Cỡ đã có thì số kho đổi ở trang Tồn kho,
  // không lấy từ form này, để không đè mất số vừa bị đơn hàng trừ.
  stock: z.number().int().min(0).max(1_000_000).nullable().optional(),
});

const SanPhamGui = z.object({
  id: z.string().optional(),
  sku: z.string().trim().min(1).max(60),
  slug: z.string().trim().max(120).optional(),
  nameVi: z.string().trim().min(1).max(200),
  nameEn: z.string().trim().max(200).optional(),
  shortDescVi: z.string().trim().max(400).optional(),
  shortDescEn: z.string().trim().max(400).optional(),
  descVi: z.string().trim().max(8000).optional(),
  descEn: z.string().trim().max(8000).optional(),
  categoryId: z.string().min(1),
  faceCount: z.number().int().min(0).max(50).nullable().optional(),
  diameter: z.string().trim().max(120).optional(),
  material: z.string().trim().max(200).optional(),
  patterns: z.string().trim().max(2000).optional(),
  noteVi: z.string().trim().max(2000).optional(),
  noteEn: z.string().trim().max(2000).optional(),
  isExclusive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isActive: z.boolean().default(true),
  inStock: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
  variants: z.array(BienTheGui).min(1),
});

export async function luuSanPham(duLieuTho: unknown): Promise<KetQua> {
  await batBuocDangNhap();

  const phanTich = SanPhamGui.safeParse(duLieuTho);
  if (!phanTich.success) {
    const dauTien = phanTich.error.issues[0];
    return {
      ok: false,
      loi: `Dữ liệu chưa hợp lệ ở mục "${dauTien.path.join(".")}": ${dauTien.message}`,
    };
  }

  const d = phanTich.data;
  const slug = (d.slug?.trim() || taoSlug(d.nameVi)) || taoSlug(d.sku);

  // Kiểm tra trùng mã và đường dẫn với sản phẩm KHÁC
  const trung = await prisma.product.findFirst({
    where: {
      OR: [{ sku: d.sku }, { slug }],
      ...(d.id ? { NOT: { id: d.id } } : {}),
    },
    select: { sku: true, slug: true },
  });
  if (trung) {
    return {
      ok: false,
      loi:
        trung.sku === d.sku
          ? `Mã sản phẩm "${d.sku}" đã được dùng cho sản phẩm khác.`
          : `Đường dẫn "${slug}" đã được dùng. Hãy đổi tên hoặc nhập đường dẫn khác.`,
    };
  }

  const truong = {
    sku: d.sku,
    slug,
    nameVi: d.nameVi,
    nameEn: d.nameEn?.trim() || d.nameVi,
    shortDescVi: d.shortDescVi || null,
    shortDescEn: d.shortDescEn || null,
    descVi: d.descVi || null,
    descEn: d.descEn || null,
    categoryId: d.categoryId,
    faceCount: d.faceCount ?? null,
    diameter: d.diameter || null,
    material: d.material || null,
    patterns: d.patterns || null,
    noteVi: d.noteVi || null,
    noteEn: d.noteEn || null,
    isExclusive: d.isExclusive,
    isFeatured: d.isFeatured,
    isNew: d.isNew,
    isActive: d.isActive,
    inStock: d.inStock,
    sortOrder: d.sortOrder,
  };

  const sanPham = d.id
    ? await prisma.product.update({ where: { id: d.id }, data: truong })
    : await prisma.product.create({ data: truong });

  // Đồng bộ biến thể: xoá những cái đã bị bỏ, cập nhật/ thêm phần còn lại
  const idGiuLai = d.variants.map((b) => b.id).filter(Boolean) as string[];
  await prisma.productVariant.deleteMany({
    where: { productId: sanPham.id, id: { notIn: idGiuLai } },
  });

  const idBienThe: string[] = [];
  for (let i = 0; i < d.variants.length; i++) {
    const b = d.variants[i];
    const duLieuBienThe = {
      productId: sanPham.id,
      labelVi: b.labelVi,
      labelEn: b.labelEn?.trim() || b.labelVi,
      price: b.price,
      comparePrice: b.comparePrice ?? null,
      noteVi: b.noteVi || null,
      noteEn: b.noteEn || null,
      inStock: b.inStock,
      isAccessory: b.isAccessory,
      sortOrder: i + 1,
    };
    if (b.id) {
      await prisma.productVariant.update({
        where: { id: b.id },
        data: duLieuBienThe,
      });
      idBienThe.push(b.id);
    } else {
      const coBanDau = b.stock !== null && b.stock !== undefined;
      const moi = await prisma.productVariant.create({
        data: { ...duLieuBienThe, stock: coBanDau ? b.stock : null },
      });
      idBienThe.push(moi.id);
      if (coBanDau) {
        await prisma.stockMovement.create({
          data: {
            variantId: moi.id,
            change: b.stock!,
            stockAfter: b.stock!,
            reason: "IMPORT",
            note: "Số lượng ban đầu",
          },
        });
      }
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/ton-kho");
  return { ok: true, thongBao: "Đã lưu sản phẩm.", id: sanPham.id, idBienThe };
}

export async function batTatSanPham(id: string, hien: boolean): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.product.update({ where: { id }, data: { isActive: hien } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function batTatConHang(id: string, con: boolean): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.product.update({ where: { id }, data: { inStock: con } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function batTatNoiBat(id: string, noiBat: boolean): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.product.update({ where: { id }, data: { isFeatured: noiBat } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function xoaSanPham(id: string): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.product.delete({ where: { id } });
  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã xoá sản phẩm." };
}

// =====================================================================
// TỒN KHO
// =====================================================================

const SoLuongKho = z.number().int().min(0).max(1_000_000);

function lamMoiSauKhiDoiKho() {
  revalidatePath("/admin/ton-kho");
  revalidatePath("/admin/san-pham");
  revalidatePath("/", "layout");
}

/**
 * Nhập thêm hàng: cộng vào số đang có.
 * Cỡ chưa theo dõi kho thì bắt đầu theo dõi từ con số này.
 */
export async function nhapKho(
  idBienThe: string,
  soLuong: number,
  ghiChu?: string,
): Promise<KetQua> {
  await batBuocDangNhap();

  const sl = SoLuongKho.safeParse(soLuong);
  if (!sl.success || sl.data === 0) {
    return { ok: false, loi: "Số lượng nhập phải là số nguyên lớn hơn 0." };
  }

  const kq = await prisma.$transaction(async (tx) => {
    const b = await tx.productVariant.findUnique({ where: { id: idBienThe } });
    if (!b) return null;
    const sau = await tx.productVariant.update({
      where: { id: idBienThe },
      data:
        b.stock === null
          ? { stock: sl.data }
          : { stock: { increment: sl.data } },
    });
    await tx.stockMovement.create({
      data: {
        variantId: idBienThe,
        change: sl.data,
        stockAfter: sau.stock ?? 0,
        reason: "IMPORT",
        note: ghiChu?.trim().slice(0, 300) || null,
      },
    });
    return sau.stock ?? 0;
  });

  if (kq === null) return { ok: false, loi: "Không tìm thấy cỡ này." };
  lamMoiSauKhiDoiKho();
  return { ok: true, thongBao: `Đã nhập ${sl.data}. Kho còn ${kq}.` };
}

/**
 * Kiểm kho: đặt lại đúng số thực tế đếm được (hàng hỏng, thất lạc, đếm lại…).
 */
export async function kiemKho(
  idBienThe: string,
  soThucTe: number,
  ghiChu?: string,
): Promise<KetQua> {
  await batBuocDangNhap();

  const sl = SoLuongKho.safeParse(soThucTe);
  if (!sl.success) {
    return { ok: false, loi: "Số lượng phải là số nguyên từ 0 trở lên." };
  }

  const kq = await prisma.$transaction(async (tx) => {
    const b = await tx.productVariant.findUnique({ where: { id: idBienThe } });
    if (!b) return null;
    const truoc = b.stock ?? 0;
    if (b.stock !== null && truoc === sl.data) return "khongDoi" as const;
    await tx.productVariant.update({
      where: { id: idBienThe },
      data: { stock: sl.data },
    });
    await tx.stockMovement.create({
      data: {
        variantId: idBienThe,
        change: sl.data - truoc,
        stockAfter: sl.data,
        reason: "ADJUST",
        note: ghiChu?.trim().slice(0, 300) || null,
      },
    });
    return sl.data;
  });

  if (kq === null) return { ok: false, loi: "Không tìm thấy cỡ này." };
  if (kq === "khongDoi") {
    return { ok: true, thongBao: "Số trong kho đã đúng, không cần đổi." };
  }
  lamMoiSauKhiDoiKho();
  return { ok: true, thongBao: `Đã đặt kho về ${kq}.` };
}

/**
 * Thôi theo dõi kho cho cỡ này: quay về chỉ dùng công tắc "Còn hàng".
 * Lịch sử cũ vẫn được giữ lại.
 */
export async function boTheoDoiKho(idBienThe: string): Promise<KetQua> {
  await batBuocDangNhap();
  await prisma.productVariant.update({
    where: { id: idBienThe },
    data: { stock: null },
  });
  lamMoiSauKhiDoiKho();
  return { ok: true, thongBao: "Đã thôi theo dõi kho cho cỡ này." };
}

// =====================================================================
// ẢNH SẢN PHẨM
// =====================================================================

const DINH_DANG_CHO_PHEP = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const DUNG_LUONG_TOI_DA = 12 * 1024 * 1024; // 12 MB

export async function taiAnhLen(formData: FormData): Promise<KetQua> {
  await batBuocDangNhap();

  const idSanPham = String(formData.get("productId") ?? "");
  const cacFile = formData.getAll("files").filter((f): f is File => f instanceof File);

  if (!idSanPham) return { ok: false, loi: "Thiếu sản phẩm." };
  if (cacFile.length === 0) return { ok: false, loi: "Bạn chưa chọn ảnh nào." };

  const sanPham = await prisma.product.findUnique({
    where: { id: idSanPham },
    include: { images: true },
  });
  if (!sanPham) return { ok: false, loi: "Không tìm thấy sản phẩm." };

  const thuMuc = path.join(process.cwd(), "public", "uploads");
  await mkdir(thuMuc, { recursive: true });

  let soThuTu = sanPham.images.length;

  for (const file of cacFile) {
    if (!DINH_DANG_CHO_PHEP.includes(file.type)) {
      return {
        ok: false,
        loi: `File "${file.name}" không phải ảnh JPG, PNG, WebP hoặc AVIF.`,
      };
    }
    if (file.size > DUNG_LUONG_TOI_DA) {
      return { ok: false, loi: `Ảnh "${file.name}" nặng quá 12MB.` };
    }

    const goc = Buffer.from(await file.arrayBuffer());

    // Chuẩn hoá giống hệt script xử lý ảnh: vuông 1400px, nền mờ, WebP
    const KICH_THUOC = 1400;
    const nen = await sharp(goc, { failOn: "none" })
      .resize(KICH_THUOC, KICH_THUOC, { fit: "cover" })
      .blur(45)
      .modulate({ brightness: 1.06, saturation: 0.55 })
      .toBuffer();
    const anhChinh = await sharp(goc, { failOn: "none" })
      .resize(KICH_THUOC, KICH_THUOC, { fit: "inside" })
      .toBuffer();
    const ketQua = await sharp(nen)
      .composite([{ input: anhChinh, gravity: "center" }])
      .webp({ quality: 82 })
      .toBuffer();

    const tenFile = `${sanPham.slug}-${randomUUID().slice(0, 8)}.webp`;
    await writeFile(path.join(thuMuc, tenFile), ketQua);

    // Bản xem trước tí hon để khách không phải nhìn ô trống lúc ảnh đang tải
    const anhMo = await taoAnhMo(ketQua);

    soThuTu++;
    await prisma.productImage.create({
      data: {
        productId: sanPham.id,
        url: `/uploads/${tenFile}`,
        blurData: anhMo,
        altVi: `${sanPham.nameVi} — ảnh ${soThuTu}`,
        altEn: `${sanPham.nameEn} — photo ${soThuTu}`,
        isMain: sanPham.images.length === 0 && soThuTu === 1,
        sortOrder: soThuTu,
      },
    });
  }

  revalidatePath("/", "layout");
  return { ok: true, thongBao: `Đã tải lên ${cacFile.length} ảnh.` };
}

export async function xoaAnh(idAnh: string): Promise<KetQua> {
  await batBuocDangNhap();
  const anh = await prisma.productImage.delete({ where: { id: idAnh } });

  // Ảnh đại diện vừa bị xoá thì cho ảnh còn lại đầu tiên lên thay
  if (anh.isMain) {
    const conLai = await prisma.productImage.findFirst({
      where: { productId: anh.productId },
      orderBy: { sortOrder: "asc" },
    });
    if (conLai) {
      await prisma.productImage.update({
        where: { id: conLai.id },
        data: { isMain: true },
      });
    }
  }

  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã xoá ảnh." };
}

export async function datAnhDaiDien(idAnh: string): Promise<KetQua> {
  await batBuocDangNhap();
  const anh = await prisma.productImage.findUnique({ where: { id: idAnh } });
  if (!anh) return { ok: false, loi: "Không tìm thấy ảnh." };

  await prisma.productImage.updateMany({
    where: { productId: anh.productId },
    data: { isMain: false },
  });
  await prisma.productImage.update({
    where: { id: idAnh },
    data: { isMain: true },
  });

  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã đặt làm ảnh đại diện." };
}

// =====================================================================
// DANH MỤC
// =====================================================================

export async function luuDanhMuc(formData: FormData): Promise<KetQua> {
  await batBuocDangNhap();

  const id = String(formData.get("id") ?? "");
  const nameVi = String(formData.get("nameVi") ?? "").trim();
  const nameEn = String(formData.get("nameEn") ?? "").trim();
  const parentId = String(formData.get("parentId") ?? "").trim();
  const isActive = formData.get("isActive") === "on";
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

  if (!nameVi) return { ok: false, loi: "Chưa nhập tên danh mục." };

  const slug = String(formData.get("slug") ?? "").trim() || taoSlug(nameVi);
  const truong = {
    nameVi,
    nameEn: nameEn || nameVi,
    slug,
    parentId: parentId || null,
    isActive,
    sortOrder,
  };

  const trung = await prisma.category.findFirst({
    where: { slug, ...(id ? { NOT: { id } } : {}) },
  });
  if (trung) {
    return { ok: false, loi: `Đường dẫn "${slug}" đã được dùng.` };
  }

  if (id) {
    if (parentId === id) {
      return { ok: false, loi: "Danh mục không thể là cha của chính nó." };
    }
    await prisma.category.update({ where: { id }, data: truong });
  } else {
    await prisma.category.create({ data: truong });
  }

  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã lưu danh mục." };
}

export async function xoaDanhMuc(id: string): Promise<KetQua> {
  await batBuocDangNhap();

  const soSanPham = await prisma.product.count({ where: { categoryId: id } });
  if (soSanPham > 0) {
    return {
      ok: false,
      loi: `Danh mục này còn ${soSanPham} sản phẩm. Hãy chuyển chúng sang danh mục khác trước khi xoá.`,
    };
  }

  await prisma.category.delete({ where: { id } });
  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã xoá danh mục." };
}

// =====================================================================
// CÀI ĐẶT WEBSITE
// =====================================================================

/** Tạm đóng hoặc mở lại website cho khách */
export async function datTamDongWeb(dong: boolean): Promise<KetQua> {
  await batBuocDangNhap();

  await prisma.siteSetting.upsert({
    where: { key: KHOA_TAM_DONG },
    update: { value: dong ? "true" : "false" },
    create: { key: KHOA_TAM_DONG, value: dong ? "true" : "false" },
  });

  revalidatePath("/", "layout");
  return {
    ok: true,
    thongBao: dong
      ? "Đã tạm đóng website. Khách giờ chỉ thấy trang Tạm nghỉ."
      : "Đã mở lại website. Khách vào và đặt hàng bình thường.",
  };
}

export async function luuCaiDat(formData: FormData): Promise<KetQua> {
  await batBuocDangNhap();

  const cacKhoa = [
    "hotline",
    "zalo",
    "email",
    "diaChi",
    "gioLamViec",
    "hienGiaGach",
    // Thông số bưu gửi cho file SPX
    "spxCanNang",
    "spxDai",
    "spxRong",
    "spxCao",
    "spxChoThuHang",
    "spxChoXemHang",
  ];

  const cacKhoaBatTat = ["hienGiaGach", "spxChoThuHang", "spxChoXemHang"];

  for (const khoa of cacKhoa) {
    // Trang cài đặt có nhiều mẫu riêng, mẫu nào gửi ô nào thì chỉ lưu ô đó,
    // tránh việc lưu mẫu này lại xoá trắng ô của mẫu kia
    if (!formData.has(khoa)) continue;

    const giaTri = cacKhoaBatTat.includes(khoa)
      ? formData.getAll(khoa).includes("on")
        ? "true"
        : "false"
      : String(formData.get(khoa) ?? "").trim();

    await prisma.siteSetting.upsert({
      where: { key: khoa },
      update: { value: giaTri },
      create: { key: khoa, value: giaTri },
    });
  }

  revalidatePath("/", "layout");
  return { ok: true, thongBao: "Đã lưu cài đặt." };
}

// =====================================================================
// NỘI DUNG WEB
// =====================================================================

async function ghiNoiDung(khoa: string, giaTri: string, macDinh: string) {
  const key = TIEN_TO + khoa;
  // Trống hoặc giống mặc định thì xoá dòng đã lưu, web tự dùng chữ mặc định
  if (!giaTri || giaTri === macDinh) {
    await prisma.siteSetting.deleteMany({ where: { key } });
    return;
  }
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value: giaTri },
    create: { key, value: giaTri },
  });
}

function lamMoiNoiDung() {
  revalidatePath("/", "layout");
  revalidatePath("/manifest.webmanifest");
  revalidatePath("/sitemap.xml");
}

/** Lưu một nhóm nội dung. Kiểm tra hết mọi ô rồi mới ghi, sai một ô là không ghi gì. */
export async function luuNoiDung(
  idNhom: string,
  duLieu: Record<string, string>,
): Promise<KetQua> {
  await batBuocDangNhap();

  const nhom = CAC_NHOM.find((n) => n.id === idNhom);
  if (!nhom) return { ok: false, loi: "Không tìm thấy nhóm nội dung." };

  const canGhi: { khoa: string; giaTri: string; macDinh: string }[] = [];
  for (const o of nhom.cacO) {
    const tho = duLieu?.[o.khoa];
    if (typeof tho !== "string") continue;
    let giaTri = tho.replace(/\r\n?/g, "\n").trim();

    if (giaTri.length > 10000) {
      return { ok: false, loi: `Ô "${o.nhan}" dài quá 10.000 ký tự.` };
    }
    if (o.kieu === "dong") giaTri = giaTri.replace(/\s*\n\s*/g, " ");
    if (o.kieu === "tat") giaTri = giaTri === "true" ? "true" : "false";
    if (o.kieu === "tien" && giaTri) {
      // Chấp nhận cả "15.000", "15,000đ"
      const so = giaTri.replace(/[.,\sđ₫]/gi, "");
      if (!/^\d{1,7}$/.test(so) || Number(so) > 1_000_000) {
        return {
          ok: false,
          loi: `Ô "${o.nhan}" phải là số tiền từ 0 đến 1.000.000.`,
        };
      }
      giaTri = String(Number(so));
    }
    if (o.kieu === "link" && giaTri && !/^https:\/\/[^\s"'<>]+$/i.test(giaTri)) {
      return {
        ok: false,
        loi: `Ô "${o.nhan}" phải là địa chỉ web bắt đầu bằng https://`,
      };
    }
    canGhi.push({ khoa: o.khoa, giaTri, macDinh: o.macDinh });
  }

  for (const { khoa, giaTri, macDinh } of canGhi) {
    await ghiNoiDung(khoa, giaTri, macDinh);
  }
  lamMoiNoiDung();
  return { ok: true, thongBao: "Đã lưu. Mở web và tải lại trang để xem." };
}

/** Chọn khuôn lấy ảnh làm ảnh lớn đầu trang chủ, bỏ ảnh tự tải lên */
export async function chonMauMoDau(slug: string): Promise<KetQua> {
  await batBuocDangNhap();
  const sp = await prisma.product.findFirst({
    where: { slug, isActive: true },
    select: { id: true },
  });
  if (!sp) return { ok: false, loi: "Không tìm thấy khuôn này." };
  await ghiNoiDung(KHOA_MAU_MO_DAU, slug, "");
  await ghiNoiDung(KHOA_ANH_MO_DAU, "", "");
  lamMoiNoiDung();
  return { ok: true, thongBao: "Đã đổi ảnh lớn đầu trang chủ." };
}

/** Tải ảnh riêng làm ảnh lớn đầu trang chủ */
export async function taiAnhMoDau(formData: FormData): Promise<KetQua> {
  await batBuocDangNhap();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, loi: "Bạn chưa chọn ảnh nào." };
  }
  if (!DINH_DANG_CHO_PHEP.includes(file.type)) {
    return { ok: false, loi: "Ảnh phải là JPG, PNG, WebP hoặc AVIF." };
  }
  if (file.size > DUNG_LUONG_TOI_DA) {
    return { ok: false, loi: "Ảnh nặng quá 12MB." };
  }

  let anh: Buffer;
  try {
    anh = await sharp(Buffer.from(await file.arrayBuffer()), { failOn: "none" })
      .rotate() // Ảnh chụp điện thoại hay bị nằm ngang nếu thiếu bước này
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    return { ok: false, loi: "Không đọc được ảnh này, bạn thử ảnh khác." };
  }

  const thuMuc = path.join(process.cwd(), "public", "uploads");
  await mkdir(thuMuc, { recursive: true });
  const tenFile = `trang-chu-${randomUUID().slice(0, 8)}.webp`;
  await writeFile(path.join(thuMuc, tenFile), anh);

  await ghiNoiDung(KHOA_ANH_MO_DAU, `/uploads/${tenFile}`, "");
  lamMoiNoiDung();
  return { ok: true, thongBao: "Đã đổi ảnh lớn đầu trang chủ." };
}
