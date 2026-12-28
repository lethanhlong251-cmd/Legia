-- Số điện thoại liên lạc hiện trên web. Đổi số về sau: /admin → Cài đặt.
INSERT INTO "SiteSetting" ("key","value","updatedAt")
VALUES ('hotline','0388862472','2026-12-28T15:00:00.000+00:00')
ON CONFLICT("key") DO UPDATE SET "value" = excluded."value", "updatedAt" = excluded."updatedAt";
