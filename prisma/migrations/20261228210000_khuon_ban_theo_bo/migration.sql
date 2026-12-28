-- Khuôn có vỏ bán theo bộ, không bán lẻ vỏ hay mặt: sửa phần Lưu ý cho khớp.
-- Chỉ thay đúng câu cũ, phần bạn đã sửa trong /admin được giữ nguyên.
UPDATE "Product" SET
  "noteVi" = replace("noteVi", 'Vỏ khuôn và mặt khuôn bán riêng: cần 1 vỏ và ít nhất 1 mặt cùng cỡ.', 'Bán theo bộ: 1 vỏ kèm ít nhất 1 mặt cùng cỡ. Không bán lẻ vỏ hay mặt.'),
  "noteEn" = replace("noteEn", 'Shell and faces are sold separately: you need one shell and at least one face of the same size.', 'Sold as a set: one shell with at least one face of the same size. Shells and faces are not sold on their own.')
WHERE "slug" IN ('khuon-xoi-tron-tuy-chon', 'khuon-xoi-than-tai-tui-tien');
