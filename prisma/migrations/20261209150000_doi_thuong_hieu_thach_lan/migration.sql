-- Đổi thương hiệu từ Chourmas về Thach Lan (viết không dấu) trong dữ liệu đã có sẵn.
-- Tự chạy khi máy chủ cập nhật (prisma migrate deploy).
-- Không đụng tới thông tin khách nhập (tên, địa chỉ, ghi chú đơn).

UPDATE "Product" SET
    "nameVi" = REPLACE(REPLACE(REPLACE(REPLACE("nameVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "nameEn" = REPLACE(REPLACE(REPLACE(REPLACE("nameEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "shortDescVi" = REPLACE(REPLACE(REPLACE(REPLACE("shortDescVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "shortDescEn" = REPLACE(REPLACE(REPLACE(REPLACE("shortDescEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "descVi" = REPLACE(REPLACE(REPLACE(REPLACE("descVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "descEn" = REPLACE(REPLACE(REPLACE(REPLACE("descEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "noteVi" = REPLACE(REPLACE(REPLACE(REPLACE("noteVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "noteEn" = REPLACE(REPLACE(REPLACE(REPLACE("noteEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "metaTitleVi" = REPLACE(REPLACE(REPLACE(REPLACE("metaTitleVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "metaTitleEn" = REPLACE(REPLACE(REPLACE(REPLACE("metaTitleEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "metaDescVi" = REPLACE(REPLACE(REPLACE(REPLACE("metaDescVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "metaDescEn" = REPLACE(REPLACE(REPLACE(REPLACE("metaDescEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "patterns" = REPLACE(REPLACE(REPLACE(REPLACE("patterns", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "Category" SET
    "nameVi" = REPLACE(REPLACE(REPLACE(REPLACE("nameVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "nameEn" = REPLACE(REPLACE(REPLACE(REPLACE("nameEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "descVi" = REPLACE(REPLACE(REPLACE(REPLACE("descVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "descEn" = REPLACE(REPLACE(REPLACE(REPLACE("descEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "ProductVariant" SET
    "labelVi" = REPLACE(REPLACE(REPLACE(REPLACE("labelVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "labelEn" = REPLACE(REPLACE(REPLACE(REPLACE("labelEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "noteVi" = REPLACE(REPLACE(REPLACE(REPLACE("noteVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "noteEn" = REPLACE(REPLACE(REPLACE(REPLACE("noteEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "ProductImage" SET
    "url" = REPLACE(REPLACE(REPLACE(REPLACE("url", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "altVi" = REPLACE(REPLACE(REPLACE(REPLACE("altVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "altEn" = REPLACE(REPLACE(REPLACE(REPLACE("altEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "OrderItem" SET
    "productName" = REPLACE(REPLACE(REPLACE(REPLACE("productName", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "imageUrl" = REPLACE(REPLACE(REPLACE(REPLACE("imageUrl", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "Order" SET
    "adminNote" = REPLACE(REPLACE(REPLACE(REPLACE("adminNote", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "StockMovement" SET
    "note" = REPLACE(REPLACE(REPLACE(REPLACE("note", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "SiteSetting" SET
    "value" = REPLACE(REPLACE(REPLACE(REPLACE("value", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "AdminUser" SET
    "name" = REPLACE(REPLACE(REPLACE(REPLACE("name", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

UPDATE "Testimonial" SET
    "contentVi" = REPLACE(REPLACE(REPLACE(REPLACE("contentVi", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "contentEn" = REPLACE(REPLACE(REPLACE(REPLACE("contentEn", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan'),
    "imageUrl" = REPLACE(REPLACE(REPLACE(REPLACE("imageUrl", 'chourmas.online', 'thachlan.com'), '/chourmas-', '/thach-lan-'), 'CHOURMAS', 'THACH LAN'), 'Chourmas', 'Thach Lan');

-- Đường dẫn của sản phẩm mang tên thương hiệu
UPDATE "Product" SET "slug" = 'thach-lan'
WHERE "slug" = 'chourmas'
  AND NOT EXISTS (SELECT 1 FROM "Product" WHERE "slug" = 'thach-lan');
