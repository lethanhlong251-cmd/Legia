import type { Prisma } from "@/generated/prisma/client";
import { docBoGhep, timCoDatLe } from "./ghep-khuon";
import { LoiKho, truKho } from "./ton-kho";

/**
 * SỬA ĐƠN HÀNG
 * ------------
 * Khách đặt xong mới nhắn đổi địa chỉ, thêm bớt món… thì shop sửa thẳng trên
 * đơn cũ, không phải huỷ rồi đặt lại.
 *
 *   - Món đã có trong đơn giữ nguyên giá lúc khách đặt, món thêm mới lấy giá
 *     đang bán. Phí vận chuyển của đơn giữ nguyên.
 *   - Kho chỉ thay đổi đúng phần chênh lệch, trong cùng một giao dịch.
 *   - Đơn đang giao chỉ sửa được thông tin nhận hàng, vì kiện hàng đã đóng.
 *     Đơn đã giao hoặc đã huỷ thì không sửa.
 */

type Tx = Prisma.TransactionClient;

export type QuyenSua = "tatCa" | "nguoiNhan" | "khong";

export function quyenSuaDon(trangThai: string): QuyenSua {
  if (trangThai === "PENDING" || trangThai === "CONFIRMED") return "tatCa";
  if (trangThai === "SHIPPING") return "nguoiNhan";
  return "khong";
}

/** Lỗi có câu chữ để hiện thẳng cho chủ shop */
export class LoiSuaDon extends Error {}

export type DuLieuSuaDon = {
  /** Thời điểm đơn được sửa lần cuối mà form đang dựa vào */
  phienBan: string;
  customerName: string;
  phone: string;
  address: string;
  province: string | null;
  note: string | null;
  /** Món đã có trong đơn. Số lượng 0 là bỏ món đó. */
  monCu: { id: string; quantity: number }[];
  monMoi: { variantId: string; quantity: number }[];
};

export async function suaDon(
  tx: Tx,
  idDon: string,
  duLieu: DuLieuSuaDon,
): Promise<{ doiKho: boolean; total: number }> {
  const don = await tx.order.findUnique({
    where: { id: idDon },
    include: { items: true },
  });
  if (!don) throw new LoiSuaDon("Không tìm thấy đơn này.");

  if (don.updatedAt.toISOString() !== duLieu.phienBan) {
    throw new LoiSuaDon(
      "Đơn vừa được thay đổi ở một cửa sổ khác. Hãy tải lại trang rồi sửa lại.",
    );
  }

  const quyen = quyenSuaDon(don.status);
  if (quyen === "khong") {
    throw new LoiSuaDon("Đơn đã giao hoặc đã huỷ thì không sửa được.");
  }

  const soMoi = new Map(duLieu.monCu.map((m) => [m.id, m.quantity]));
  if (
    soMoi.size !== don.items.length ||
    don.items.some((m) => !soMoi.has(m.id))
  ) {
    throw new LoiSuaDon("Danh sách món không khớp. Hãy tải lại trang.");
  }

  const themMoi = new Map<string, number>();
  for (const m of duLieu.monMoi) {
    themMoi.set(m.variantId, (themMoi.get(m.variantId) ?? 0) + m.quantity);
  }

  const doiMon =
    themMoi.size > 0 || don.items.some((m) => soMoi.get(m.id) !== m.quantity);
  if (doiMon && quyen !== "tatCa") {
    throw new LoiSuaDon(
      "Đơn đang giao chỉ sửa được thông tin nhận hàng, không thêm bớt món được.",
    );
  }

  const thongTin = {
    customerName: duLieu.customerName,
    phone: duLieu.phone,
    address: duLieu.address,
    province: duLieu.province,
    note: duLieu.note,
  };

  if (!doiMon) {
    await tx.order.update({ where: { id: don.id }, data: thongTin });
    return { doiKho: false, total: don.total };
  }

  const conMon =
    themMoi.size > 0 || don.items.some((m) => (soMoi.get(m.id) ?? 0) > 0);
  if (!conMon) {
    throw new LoiSuaDon(
      "Đơn phải còn ít nhất một món. Khách không mua nữa thì chuyển đơn sang “Đã huỷ”.",
    );
  }

  // ----- Đọc các cỡ liên quan, giá luôn lấy từ cơ sở dữ liệu -----
  const idCo = new Set<string>(themMoi.keys());
  for (const m of don.items) if (m.variantId) idCo.add(m.variantId);
  const cacCo = await tx.productVariant.findMany({
    where: { id: { in: [...idCo] } },
    include: {
      product: {
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          variants: { orderBy: { sortOrder: "asc" } },
        },
      },
    },
  });
  const banDo = new Map(cacCo.map((b) => [b.id, b]));

  for (const id of themMoi.keys()) {
    const b = banDo.get(id);
    if (!b || !b.product.isActive) {
      throw new LoiSuaDon("Có món vừa thêm không còn bán. Hãy tải lại trang.");
    }
    if (!b.inStock || !b.product.inStock) {
      throw new LoiSuaDon(
        `“${b.product.nameVi} — ${b.labelVi}” đang tắt bán. Bật lại trong trang Sản phẩm rồi mới thêm được.`,
      );
    }
  }

  // ----- Khuôn bán theo bộ: không để đơn chỉ còn vỏ hoặc chỉ còn mặt -----
  const tongTheoCo = new Map(themMoi);
  for (const m of don.items) {
    const so = soMoi.get(m.id) ?? 0;
    if (m.variantId && so > 0) {
      tongTheoCo.set(m.variantId, (tongTheoCo.get(m.variantId) ?? 0) + so);
    }
  }
  const cacSanPham = new Map(cacCo.map((b) => [b.productId, b.product]));
  for (const sp of cacSanPham.values()) {
    const bo = docBoGhep(sp);
    const coLe = bo && timCoDatLe(bo, tongTheoCo);
    if (coLe) {
      throw new LoiSuaDon(
        `${sp.nameVi} cỡ ${coLe.co} bán theo bộ: phải có vỏ, và mỗi vỏ kèm ít nhất 1 mặt cùng cỡ. Hãy thêm hoặc bớt cho đủ bộ.`,
      );
    }
  }

  // ----- Kho và từng dòng món -----
  const chenhKho = new Map<string, number>(); // cỡ → số cộng (+) hoặc trừ (−)
  const ghiChenh = (id: string, so: number) =>
    chenhKho.set(id, (chenhKho.get(id) ?? 0) + so);

  for (const m of don.items) {
    const so = soMoi.get(m.id) ?? 0;
    const chenh = so - m.quantity;
    if (chenh === 0) continue;

    const co = m.variantId ? banDo.get(m.variantId) : undefined;
    const theoDoi = co !== undefined && co.stock !== null;
    let daTru = m.stockDeducted;
    if (chenh < 0) {
      // Chỉ trả lại phần đã thực sự trừ, đơn cũ chưa trừ kho thì không cộng nhầm
      const tra = Math.min(daTru, -chenh);
      daTru -= tra;
      if (theoDoi && tra > 0) ghiChenh(co.id, tra);
    } else if (theoDoi) {
      daTru += chenh;
      ghiChenh(co.id, -chenh);
    }

    if (so === 0) {
      await tx.orderItem.delete({ where: { id: m.id } });
    } else {
      await tx.orderItem.update({
        where: { id: m.id },
        data: {
          quantity: so,
          lineTotal: m.unitPrice * so,
          stockDeducted: daTru,
        },
      });
    }
  }

  for (const [variantId, so] of themMoi) {
    const b = banDo.get(variantId)!;
    const anh = b.product.images.find((a) => a.isMain) ?? b.product.images[0];
    if (b.stock !== null) ghiChenh(variantId, -so);
    await tx.orderItem.create({
      data: {
        orderId: don.id,
        variantId,
        productName: b.product.nameVi,
        variantLabel: b.labelVi,
        sku: b.product.sku,
        imageUrl: anh?.url ?? null,
        unitPrice: b.price,
        quantity: so,
        lineTotal: b.price * so,
        stockDeducted: b.stock !== null ? so : 0,
      },
    });
  }

  let doiKho = false;
  for (const [variantId, chenh] of chenhKho) {
    if (chenh === 0) continue;
    const b = banDo.get(variantId)!;
    let conLai: number;
    if (chenh > 0) {
      const sau = await tx.productVariant.update({
        where: { id: variantId },
        data: { stock: { increment: chenh } },
      });
      conLai = sau.stock ?? 0;
    } else {
      try {
        conLai = (await truKho(tx, variantId, -chenh)) ?? 0;
      } catch (loi) {
        if (loi instanceof LoiKho) {
          throw new LoiSuaDon(
            `Kho không đủ: “${b.product.nameVi} — ${b.labelVi}” chỉ còn ${b.stock}, cần thêm ${-chenh}. Hãy giảm số lượng hoặc nhập thêm hàng ở trang Tồn kho.`,
          );
        }
        throw loi;
      }
    }
    await tx.stockMovement.create({
      data: {
        variantId,
        change: chenh,
        stockAfter: conLai,
        reason: "EDIT",
        orderId: don.id,
        orderCode: don.code,
      },
    });
    doiKho = true;
  }

  // ----- Tính lại tiền từ chính các dòng vừa lưu -----
  const tong = await tx.orderItem.aggregate({
    where: { orderId: don.id },
    _sum: { lineTotal: true },
  });
  const subtotal = tong._sum.lineTotal ?? 0;
  const total = subtotal + don.shippingFee;
  await tx.order.update({
    where: { id: don.id },
    data: { ...thongTin, subtotal, total },
  });

  return { doiKho, total };
}
