import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * ẢNH VỪA TẢI LÊN QUA TRANG QUẢN TRỊ
 * ----------------------------------
 * Next.js chỉ biết những file có trong public/ lúc khởi động. Ảnh tải lên sau
 * đó sẽ báo lỗi cho tới lần khởi động lại, nên đọc thẳng từ ổ cứng ở đây.
 */
export async function GET(
  _yeuCau: Request,
  ctx: RouteContext<"/uploads/[tep]">,
) {
  const { tep } = await ctx.params;
  // Tên file do máy chủ tự đặt, chỉ có dạng này. Chặn mọi đường dẫn khác.
  if (!/^[a-z0-9-]+\.webp$/i.test(tep)) {
    return new Response("Not found", { status: 404 });
  }
  try {
    const anh = await readFile(
      path.join(process.cwd(), "public", "uploads", tep),
    );
    return new Response(new Uint8Array(anh), {
      headers: {
        "Content-Type": "image/webp",
        // Ảnh mới luôn có tên mới nên lưu lâu được
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
