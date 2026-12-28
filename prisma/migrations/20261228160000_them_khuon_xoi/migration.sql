-- Thêm danh mục "Khuôn xôi" và 7 sản phẩm chuyển từ thachlanshop.taphoa.so.
-- Mã hoặc đường dẫn nào đã có sẵn trên web thì bỏ qua, không ghi đè.
-- SP0106 để ẩn vì có thể trùng với LX-06/3. Muốn bán thì bật "Hiện" trong /admin.

INSERT INTO "Category" ("id","slug","nameVi","nameEn","parentId","sortOrder","isActive","createdAt","updatedAt")
SELECT 'dm_khuon_xoi','khuon-xoi','Khuôn xôi','Sticky rice molds',(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-banh'),3,1,'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE (SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1) IS NULL;

-- SP0104: Set khuôn xôi 13cm Sen và Dê Tiền
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0104','SP0104','set-khuon-xoi-13cm-sen-de-tien','Set khuôn xôi 13cm Sen và Dê Tiền','13cm Sticky Rice Mold Set: Lotus and Goat','Set khuôn đường kính 13cm, mặt sen và mặt dê tiền','13cm mold set with lotus and goat faces','Set khuôn xôi đường kính 13cm gồm hoa văn hoa sen và dê tiền.

Đóng được 300-500g xôi.','A 13cm sticky rice mold set with lotus and goat patterns.

Holds 300-500g of sticky rice.',2,'13 cm','Có thể mua bổ sung mặt cá chép Lộc hoặc mặt cúc cho set này.','Extra carp and chrysanthemum faces are available for this set.',0,0,1,1,1,20,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0104' OR "slug" = 'set-khuon-xoi-13cm-sen-de-tien');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0104','sp_sp0104','Set 13cm','13cm set',345000,450000,'SP0104',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0104');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0104_1','sp_sp0104','/images/products/set-khuon-xoi-13cm-sen-de-tien-1.webp','Set khuôn xôi 13cm Sen và Dê Tiền — Set 13cm','13cm Sticky Rice Mold Set: Lotus and Goat — photo 1',1,'data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoMAAwAAwBSJbACdADc6oHprKAA8Qb+49Zt3bIZSo9QQRiUKG8HQZkIx51SVQF17hDakqbZEhOPF0koviTTBa4aaXm6fY3uEKRkMD+qcuq2ewdMAAA=',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0104');

-- SP0105: Khuôn cá đóng xôi 300g
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0105','SP0105','khuon-ca-dong-xoi-300g','Khuôn cá đóng xôi 300g','300g Fish Sticky Rice Mold','Khuôn hình cá đóng xôi, cỡ 300g','Fish-shaped sticky rice mold, 300g','Khuôn hình cá dùng để đóng xôi, cỡ 300g.','A fish-shaped mold for sticky rice, 300g size.',NULL,NULL,NULL,NULL,0,0,1,1,1,21,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0105' OR "slug" = 'khuon-ca-dong-xoi-300g');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0105','sp_sp0105','Cỡ 300g','300g',345000,450000,'SP0105',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0105');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0105_1','sp_sp0105','/images/products/khuon-ca-dong-xoi-300g-1.webp','Khuôn cá đóng xôi 300g — Cỡ 300g','300g Fish Sticky Rice Mold — photo 1',1,'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAwAgCdASoMAAwAAwBSJbACdLoAEJUT7GnFAADLApYYOZ6xq1JefG4+oxr/XWlMJlmTzrvGWEj9AhAL7dhLfOab/b7Pd6rjlmYt/a3jf2cJIV/xwA9AjgUiFlzotI7djVmYvqfpAAA=',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0105');

-- SP0110: Khuôn xôi tròn tuỳ chọn mặt
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0110','SP0110','khuon-xoi-tron-tuy-chon','Khuôn xôi tròn tuỳ chọn mặt','Round Sticky Rice Mold, Choose Your Face','Cỡ 9cm và 11cm, 8 mặt hoa văn và chữ chúc','9cm and 11cm, eight pattern and lettering faces','Khuôn xôi tròn, tự ghép vỏ với mặt mình thích. Có cỡ 9cm và 11cm.

Tám mặt: Song Ngư Kim Bảo, Hướng dương, Hoa đào, Cá chép sen, và chữ Tài Lộc, Bình An, An Khang, Thịnh Vượng.','Round sticky rice mold: pair a shell with the faces you like. Available in 9cm and 11cm.

Eight faces: Twin Fish with Gold Ingot, Sunflower, Peach Blossom, Carp and Lotus, plus lettering for Tài Lộc, Bình An, An Khang and Thịnh Vượng.',NULL,'9 cm hoặc 11 cm','Hàng đặt trước, 7-10 ngày mới về. Vỏ khuôn và mặt khuôn bán riêng: cần 1 vỏ và ít nhất 1 mặt cùng cỡ.','Made to order, 7-10 days. Shell and faces are sold separately: you need one shell and at least one face of the same size.',0,0,1,1,1,22,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0110' OR "slug" = 'khuon-xoi-tron-tuy-chon');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-1','sp_sp0110','Vỏ khuôn (chưa có mặt), cỡ 9cm','9cm shell (no face)',350000,NULL,'SP0110-1',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-2','sp_sp0110','Mặt Song Ngư Kim Bảo, cỡ 9cm','9cm Twin Fish with Gold Ingot face',150000,NULL,'SP0110-2',1,1,2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-3','sp_sp0110','Mặt chữ Tài Lộc, cỡ 9cm','9cm "Tài Lộc" lettering face',150000,NULL,'SP0110-3',1,1,3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-4','sp_sp0110','Mặt Hướng dương, cỡ 9cm','9cm Sunflower face',150000,NULL,'SP0110-4',1,1,4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-5','sp_sp0110','Mặt Hoa đào, cỡ 9cm','9cm Peach Blossom face',150000,NULL,'SP0110-5',1,1,5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-6','sp_sp0110','Mặt Cá chép sen, cỡ 9cm','9cm Carp and Lotus face',150000,NULL,'SP0110-6',1,1,6
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-7','sp_sp0110','Mặt chữ Bình An, cỡ 9cm','9cm "Bình An" lettering face',150000,NULL,'SP0110-7',1,1,7
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-8','sp_sp0110','Mặt chữ An Khang, cỡ 9cm','9cm "An Khang" lettering face',150000,NULL,'SP0110-8',1,1,8
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-9','sp_sp0110','Mặt chữ Thịnh Vượng, cỡ 9cm','9cm "Thịnh Vượng" lettering face',150000,NULL,'SP0110-9',1,1,9
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-10','sp_sp0110','Vỏ khuôn (chưa có mặt), cỡ 11cm','11cm shell (no face)',450000,NULL,'SP0110-10',1,0,10
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-11','sp_sp0110','Mặt Song Ngư Kim Bảo, cỡ 11cm','11cm Twin Fish with Gold Ingot face',170000,NULL,'SP0110-11',1,1,11
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-12','sp_sp0110','Mặt chữ Tài Lộc, cỡ 11cm','11cm "Tài Lộc" lettering face',170000,NULL,'SP0110-12',1,1,12
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-13','sp_sp0110','Mặt Hướng dương, cỡ 11cm','11cm Sunflower face',170000,NULL,'SP0110-13',1,1,13
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-14','sp_sp0110','Mặt Hoa đào, cỡ 11cm','11cm Peach Blossom face',170000,NULL,'SP0110-14',1,1,14
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-15','sp_sp0110','Mặt Cá chép sen, cỡ 11cm','11cm Carp and Lotus face',170000,NULL,'SP0110-15',1,1,15
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-16','sp_sp0110','Mặt chữ Bình An, cỡ 11cm','11cm "Bình An" lettering face',170000,NULL,'SP0110-16',1,1,16
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-17','sp_sp0110','Mặt chữ An Khang, cỡ 11cm','11cm "An Khang" lettering face',170000,NULL,'SP0110-17',1,1,17
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0110-18','sp_sp0110','Mặt chữ Thịnh Vượng, cỡ 11cm','11cm "Thịnh Vượng" lettering face',170000,NULL,'SP0110-18',1,1,18
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_1','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-1.webp','Khuôn xôi tròn tuỳ chọn mặt — ảnh 1','Round Sticky Rice Mold, Choose Your Face — photo 1',1,'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAABwAgCdASoMAAwAAwBSJbACdDA/yKIL/A/fIJdAAP36TTlTNSS016184bxF5RDHC0OOtzYbtYmned+fN866NJ/OUP/uF4XJL5v0E72bVCNhL1wsvcbpldUZSFfsBhxpm6wm7tmLYoZUpHvvJGObWWEtqMjs9EoUAAA=',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_2','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-2.webp','Khuôn xôi tròn tuỳ chọn mặt — Vỏ khuôn (chưa có mặt)','Round Sticky Rice Mold, Choose Your Face — photo 2',0,'data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoMAAwAAwBSJYgCdAYvXcylPgAAAP14samFm0N/2AU221UsVmo+O/tzXImi3NbLsEM2LxGDkBLh3ZVM0tGqQ5Ju2LsvixNcXbsBNmDDyVUQh/bsAAA=',2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_3','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-3.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt Song Ngư Kim Bảo','Round Sticky Rice Mold, Choose Your Face — photo 3',0,'data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAQAgCdASoMAAwAAwBSJbACdLoAEJMTFaCAAP5o/MkHpG/ZU3b9bvIOCeQhN9FZjwxKS/Nj2pzqaUa9wSCRubpknQM0Fv/3cu6Q4bYhjPcAiZLQ5o/aoChd7A2n/r1VgAA=',3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_4','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-4.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt chữ Tài Lộc','Round Sticky Rice Mold, Choose Your Face — photo 4',0,'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAwAgCdASoMAAwAAwBSJbACdLoAEIiTiAyYAAD418jhJxiRIXN1icyAh9sk3o0KID2Rq6g2qI6GpXcmqOjSwB7zgyFa6WLz0psuKIkpWqQH1X48KrDCX4sQ6ymttn8b+fNB2/G3yhOlhQvDujcyAA==',4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_5','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-5.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt Hướng dương','Round Sticky Rice Mold, Choose Your Face — photo 5',0,'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAwAgCdASoMAAwAAwBSJbACdLoAAxuEW36xoAD904rneOcf4fdXu94m3LYI9imIJypNaQk1+hFqKbT11fbaiWYWjwqU/9jh1lOyK5I3RfyY0x4V58UQM1DcDNJpxwQmEgAAAA==',5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_6','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-6.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt Hoa đào','Round Sticky Rice Mold, Choose Your Face — photo 6',0,'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAQAgCdASoMAAwAAwBSJbACdLoAAmpU5nWAAP6WtfHDZXEWwb7sxiCe0Fq0YSnnKSVXzUJFiLbAXLvPjGklDavP9g31TV1Mk4f/xc8tbzTroAeAij5HgIXaGa/aoChj2AoaFBYAAAA=',6
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_7','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-7.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt Cá chép sen','Round Sticky Rice Mold, Choose Your Face — photo 7',0,'data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAABQAgCdASoMAAwAAwBSJbACdAYwTzYvwuzyrEAA9pwPtYjPZr4yL+2JnEOW1xs4xH4kJsWqD2mx/i+3eQrDXrSa0DiE455+5giZatG5YM6nhdUuT3FRI4lrLf4A77+3K7Ta3nYM6F/U89qRyWVkuYImZnJvyE5nJoZqxVuxgoAAAA==',7
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_8','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-8.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt chữ Bình An','Round Sticky Rice Mold, Choose Your Face — photo 8',0,'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADQAgCdASoMAAwAAwBSJbACdLoAE4A5JcOTvC+3yjoAAPfEWlB11HY7bLSVFwfYpCef8oGrLxm5w4FVpYJ6ig3fv//OZkoDQ+znLDs3eFD2vb6HAHNq/0MzoJD/d881lkvUKycOXo+NvlCYoGaTR8dHPAAAAA==',8
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_9','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-9.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt chữ An Khang','Round Sticky Rice Mold, Choose Your Face — photo 9',0,'data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAABQAgCdASoMAAwAAwBSJbACdLoAEIeTS3Y68AAAzc6iLzBah8Kxh8Rb34XR/63GmCLJXCMxX6RKMAsmHCGs6DkO/Yr8Bh3lKpfzaKsX/Mv/lLc/QzOgkP93zzWWS9PbGkrxeBQmKBmZ/YkflTQAAA==',9
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0110_10','sp_sp0110','/images/products/khuon-xoi-tron-tuy-chon-10.webp','Khuôn xôi tròn tuỳ chọn mặt — Mặt chữ Thịnh Vượng','Round Sticky Rice Mold, Choose Your Face — photo 10',0,'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAABwAgCdASoMAAwAAwBSJbACdLoAEIuTjT+MjRAAAPdICCBSzdttNCD1cldzM8dTKlOwfKUPgVQJwIcLt5f+gpk909mWc25bt5NEunNTFgr/2pWBthP0LbX650kBslkvT9Cuf9xvF7qYHW5/HOIT6AAA',10
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0110');

-- SP0109: Khuôn xôi Thần Tài, Túi Tiền
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0109','SP0109','khuon-xoi-than-tai-tui-tien','Khuôn xôi Thần Tài, Túi Tiền','God of Wealth and Money Bag Sticky Rice Mold','Cỡ 9,5cm và 12cm, chọn mặt Thần Tài hoặc Túi Tiền','9.5cm and 12cm, with God of Wealth or Money Bag faces','Khuôn xôi có hai mặt để chọn: Thần Tài và Túi Tiền. Có cỡ 9,5cm và 12cm.

Vỏ khuôn đã kèm nhấn.','Sticky rice mold with a choice of two faces: God of Wealth and Money Bag. Available in 9.5cm and 12cm.

The shell includes the press.',NULL,'9,5 cm hoặc 12 cm','Hàng đặt trước, về sau 1-2 tuần. Vỏ khuôn và mặt khuôn bán riêng: cần 1 vỏ và ít nhất 1 mặt cùng cỡ.','Made to order, 1-2 weeks. Shell and faces are sold separately: you need one shell and at least one face of the same size.',0,0,1,1,1,23,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0109' OR "slug" = 'khuon-xoi-than-tai-tui-tien');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-1','sp_sp0109','Vỏ khuôn 9,5cm (kèm nhấn)','9.5cm shell (with press)',450000,NULL,'SP0109-1',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-2','sp_sp0109','Mặt Thần Tài 9,5cm','God of Wealth face 9.5cm',170000,NULL,'SP0109-2',1,1,2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-3','sp_sp0109','Mặt Túi Tiền 9,5cm','Money Bag face 9.5cm',170000,NULL,'SP0109-3',1,1,3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-4','sp_sp0109','Vỏ khuôn 12cm (kèm nhấn)','12cm shell (with press)',780000,NULL,'SP0109-4',1,0,4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-5','sp_sp0109','Mặt Thần Tài 12cm','God of Wealth face 12cm',180000,NULL,'SP0109-5',1,1,5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0109-6','sp_sp0109','Mặt Túi Tiền 12cm','Money Bag face 12cm',180000,NULL,'SP0109-6',1,1,6
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0109_1','sp_sp0109','/images/products/khuon-xoi-than-tai-tui-tien-1.webp','Khuôn xôi Thần Tài, Túi Tiền — ảnh 1','God of Wealth and Money Bag Sticky Rice Mold — photo 1',1,'data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoMAAwAAwBSJbACdLoAAnSKBrDgJADyVYTiC//fuvjr12bO6LEkn55dfXpARqxI/emC2yLhUFtutEssv6gZ82TpeWU/9C219VKLupVi7UHoE7rUUpHsaVgA',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0109_2','sp_sp0109','/images/products/khuon-xoi-than-tai-tui-tien-2.webp','Khuôn xôi Thần Tài, Túi Tiền — ảnh 2','God of Wealth and Money Bag Sticky Rice Mold — photo 2',0,'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoMAAwAAwBSJYgCdAYq1LfnuRw0igAA/u7zxjHQg+errZCAbd+1C7q6r8o1+PXX0kNjwbhCaRACk/mglJvOqnuUDSrqBPBK5mawOZHQ5j2JOJAdPijc+RE6zbyIeQZgXycxjAAA',2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0109_3','sp_sp0109','/images/products/khuon-xoi-than-tai-tui-tien-3.webp','Khuôn xôi Thần Tài, Túi Tiền — Vỏ khuôn','God of Wealth and Money Bag Sticky Rice Mold — photo 3',0,'data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACQAgCdASoMAAwAAwBSJbACdAYt922j51zWTlIEAAD+3/7C4VvgO3zrpqWFLdCnn2Gmuu3dCv6twGPHIGoQrV+YTMgdz6NOnCuMPhM2TvTuwj9ug5t8OCviPAAAAA==',3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0109_4','sp_sp0109','/images/products/khuon-xoi-than-tai-tui-tien-4.webp','Khuôn xôi Thần Tài, Túi Tiền — Mặt Thần Tài','God of Wealth and Money Bag Sticky Rice Mold — photo 4',0,'data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAACwAgCdASoMAAwAAwBSJbACdLoAEJeZehSWVteN+gAA/Z1NEDNVLOHAl+vjuvoo+otOIGkhA0LCqJbq6qwhklTAgjrU7JvxQI/zqiqVBZmQdo36rhQSRhsGVAAAAA==',4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0109_5','sp_sp0109','/images/products/khuon-xoi-than-tai-tui-tien-5.webp','Khuôn xôi Thần Tài, Túi Tiền — Mặt Túi Tiền','God of Wealth and Money Bag Sticky Rice Mold — photo 5',0,'data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAAAwAgCdASoMAAwAAwBSJbACdAD7FkQ1sW/2AAD9OyRrQY2gjShJZNee92gyaNi8WF+4vTz0Gz/fYpzXgjMvO40Q9soz/Ppuw39206oIYrDTvL4g/dXM2h3nv36jvroAAAA=',5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0109');

-- SP0107: Khuôn silicon độc quyền
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0107','SP0107','khuon-silicon-doc-quyen','Khuôn silicon độc quyền','Exclusive Silicone Molds','5 mẫu hoa cỡ 9cm và 1 mẫu mẫu đơn cỡ 13cm','Five 9cm floral designs and one 13cm peony','Khuôn silicon mẫu độc quyền, chọn theo hoa văn.

Cỡ 9cm: Mẫu đơn Như ý, Sen Cát tường, Cúc Phú quý, Hướng dương, Dâm bụt leo.

Cỡ 13cm: Mẫu đơn không chữ.','Exclusive silicone molds, sold by design.

9cm: Peony "Như ý", Lotus "Cát tường", Chrysanthemum "Phú quý", Sunflower, Climbing Hibiscus.

13cm: Peony without lettering.',NULL,'9 cm hoặc 13 cm',NULL,NULL,1,0,1,1,1,24,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0107' OR "slug" = 'khuon-silicon-doc-quyen');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-1','sp_sp0107','Mẫu đơn Như ý 9cm','Peony "Như ý" 9cm',170000,190000,'SP0107-1',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-2','sp_sp0107','Sen Cát tường 9cm','Lotus "Cát tường" 9cm',170000,190000,'SP0107-2',1,0,2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-3','sp_sp0107','Cúc Phú quý 9cm','Chrysanthemum "Phú quý" 9cm',170000,190000,'SP0107-3',1,0,3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-4','sp_sp0107','Hướng dương 9cm','Sunflower 9cm',170000,190000,'SP0107-4',1,0,4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-5','sp_sp0107','Dâm bụt leo 9cm','Climbing Hibiscus 9cm',170000,190000,'SP0107-5',1,0,5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0107-6','sp_sp0107','Mẫu đơn không chữ 13cm','Peony without lettering 13cm',390000,450000,'SP0107-6',1,0,6
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_1','sp_sp0107','/images/products/khuon-silicon-doc-quyen-1.webp','Khuôn silicon độc quyền — ảnh 1','Exclusive Silicone Molds — photo 1',1,'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACwAgCdASoMAAwAAwBSJbACdLoA4wAp0CZ+/clZbgAA/uKVOy7K7Y6z+AMheRy/bteh5odwIoWSclLGpcRj/y3y5PpVBc4XtYPJDPP+U6ba0PmhcXAdJlQPNl1q2NIqc3V0Pr/YISoK7NhucT/Hipc9aHw3bFqGAAA=',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_2','sp_sp0107','/images/products/khuon-silicon-doc-quyen-2.webp','Khuôn silicon độc quyền — ảnh 2','Exclusive Silicone Molds — photo 2',0,'data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAABwAgCdASoMAAwAAwBSJbACdDBPf+gDU3CQdkNgAP7fBtPag/pr37K62F4fQIwztYsYWSYU/FEOLLOG3iJkdKnBPXVp8+yGjcJAVHdB9X/Q/SUZGR1l5YH+kWv1vyJeew/Xt2+c5na1Hq0m6MbP9GlbjeWGAA==',2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_3','sp_sp0107','/images/products/khuon-silicon-doc-quyen-3.webp','Khuôn silicon độc quyền — Mẫu đơn Như ý 9cm','Exclusive Silicone Molds — photo 3',0,'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoMAAwAAwBSJaACdAELhxZHJ3wAAOJZZGjVsRyAthrMsrtw7u6IrVTROznRcrvrc864i2nUazp4h/D/uKUtl/KmOQZ4QXUBln8wUofBuRwIPpSj3/MqewJI6GgAAA==',3
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_4','sp_sp0107','/images/products/khuon-silicon-doc-quyen-4.webp','Khuôn silicon độc quyền — Sen Cát tường 9cm','Exclusive Silicone Molds — photo 4',0,'data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQAgCdASoMAAwAAwBSJbACdAacpnc56OSs7QgA/sijGIr7aaU47DOC+Y9MtQT9RwuiScN/lcCloHC0RE9Clk6UZfVo59PNelILLNfwyPk/5BlBu/V8guCeBYMV/5WTkjqfCz/eucEfIaOM1UnpDwwLktZnknnAAykeAAAA',4
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_5','sp_sp0107','/images/products/khuon-silicon-doc-quyen-5.webp','Khuôn silicon độc quyền — Cúc Phú quý 9cm','Exclusive Silicone Molds — photo 5',0,'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQAgCdASoMAAwAAwBSJbACdAEPCgrzDA2AAM3T4jiUb7sqG/6TIGRUNKwdt1BapKrsRVJTvgbSn+B/itzRMVQthQKAMuT7C6ClPp3T9DGN885oQfqX3BfEl7Mm94Ez9hvwAA==',5
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_6','sp_sp0107','/images/products/khuon-silicon-doc-quyen-6.webp','Khuôn silicon độc quyền — Hướng dương 9cm','Exclusive Silicone Molds — photo 6',0,'data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADQAgCdASoMAAwAAwBSJbACdDiK93/JcP4xWoM1vqwAAP3ai0B6rQiby43dz0avkqEen7Chp48/xXA2gQ7zykGVgC+0KkdmsYNBTAGw/17IGiMxrnnEFvm+A4cbyghIbMWsmjw5rXV96Kr+gVEMfxsqaAA=',6
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_7','sp_sp0107','/images/products/khuon-silicon-doc-quyen-7.webp','Khuôn silicon độc quyền — Dâm bụt leo 9cm','Exclusive Silicone Molds — photo 7',0,'data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAAAwAgCdASoMAAwAAwBSJbACdLoAEJCTdz1+AAD+tUTjHAPxbslKRytfp+Z5f51UAQkRczSPqeXAXfKmGzwGVcXn925JBoKf/fnBM0h73z2kkdki4AqFd7sX/VeEGWA8vAToDlH/qO/j9ijaIAA=',7
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0107_8','sp_sp0107','/images/products/khuon-silicon-doc-quyen-8.webp','Khuôn silicon độc quyền — Mẫu đơn không chữ 13cm','Exclusive Silicone Molds — photo 8',0,'data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoMAAwAAwBSJbACdAYqXZwbtwDeAADJYSFcdh9BOO6jQoFih+6kt0cTX/ht9iqCdVwQB2g1W8SVE/XbIUuc7ri+wat3UVgf4E+rExJqLblvi7soEB//QAAA',8
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0107');

-- SP0108: Mặt khuôn bổ sung 13cm (cho set Sen và Dê)
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0108','SP0108','mat-khuon-bo-sung-13cm','Mặt khuôn bổ sung 13cm (cho set Sen và Dê)','Extra 13cm Faces (for the Lotus and Goat Set)','Mặt cá chép Lộc hoặc mặt cúc, lắp cho set 13cm Sen và Dê','Carp or chrysanthemum face for the 13cm Lotus and Goat set','Mặt khuôn 13cm mua thêm cho set khuôn xôi Sen và Dê Tiền. Có hai mẫu: cá chép Lộc và hoa cúc.','Extra 13cm faces for the Lotus and Goat set. Two designs: carp with "Lộc" and chrysanthemum.',NULL,'13 cm','Không bán riêng, chỉ bổ sung cho set khuôn xôi 13cm Sen và Dê Tiền.','Not sold on its own; only as an add-on to the 13cm Lotus and Goat set.',0,0,1,1,1,25,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0108' OR "slug" = 'mat-khuon-bo-sung-13cm');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0108-1','sp_sp0108','1 mặt cá chép Lộc','One carp "Lộc" face',170000,200000,'SP0108-1',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0108');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0108-2','sp_sp0108','1 mặt cúc','One chrysanthemum face',170000,200000,'SP0108-2',1,0,2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0108');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0108_1','sp_sp0108','/images/products/mat-khuon-bo-sung-13cm-1.webp','Mặt khuôn bổ sung 13cm (cho set Sen và Dê) — 1 mặt cá chép Lộc','Extra 13cm Faces (for the Lotus and Goat Set) — photo 1',1,'data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABQAgCdASoMAAwAAwBSJbACdLoAAoJTnhlV8AAAziQUORstbSkYVMZJZVh502zkk+TRBWIr2YKXjXnc7tKJ4APn/hAcNtrFww3yCaor+6TM/XUB5oUnwHjxmuv+3zymZb0D1lYqgAA=',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0108');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0108_2','sp_sp0108','/images/products/mat-khuon-bo-sung-13cm-2.webp','Mặt khuôn bổ sung 13cm (cho set Sen và Dê) — 1 mặt cúc','Extra 13cm Faces (for the Lotus and Goat Set) — photo 2',0,'data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAABQAgCdASoMAAwAAwBSJbACdLoAAnCLvGVYNgAA+3DKWVF2mO94C4fBCMrh9Nxm8EL/9RUSGashB9ZCbIBjFLrQPb2O/YkJD2j+ZOEfFYFiOTnyMht0ewAA',2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0108');

-- SP0106: Khuôn lò xo 300g 3 mặt Sen, Cúc, Mẫu đơn
INSERT INTO "Product" ("id","sku","slug","nameVi","nameEn","shortDescVi","shortDescEn","descVi","descEn","faceCount","diameter","noteVi","noteEn","isExclusive","isFeatured","isNew","isActive","inStock","sortOrder","categoryId","createdAt","updatedAt")
SELECT 'sp_sp0106','SP0106','khuon-lo-xo-300g-sen-cuc-mau-don','Khuôn lò xo 300g 3 mặt Sen, Cúc, Mẫu đơn','300g Spring Mold: Lotus, Chrysanthemum, Peony','Khuôn lò xo 3 mặt, đóng xôi và bánh trung thu 300g','Three-face spring mold for sticky rice and mooncakes, 300g','Khuôn lò xo cỡ 300g với ba mặt hoa: sen, cúc và mẫu đơn.

Dùng để đóng xôi và bánh trung thu.','A 300g spring mold with three floral faces: lotus, chrysanthemum and peony.

For sticky rice and mooncakes.',3,NULL,NULL,NULL,0,0,1,0,1,26,(SELECT "id" FROM "Category" WHERE "slug" = 'khuon-xoi' OR "nameVi" = 'Khuôn xôi' LIMIT 1),'2026-12-28T09:00:00.000+00:00','2026-12-28T09:00:00.000+00:00'
WHERE NOT EXISTS (SELECT 1 FROM "Product" WHERE "sku" = 'SP0106' OR "slug" = 'khuon-lo-xo-300g-sen-cuc-mau-don');
INSERT INTO "ProductVariant" ("id","productId","labelVi","labelEn","price","comparePrice","sku","inStock","isAccessory","sortOrder")
SELECT 'bt_sp0106','sp_sp0106','Cỡ 300g','300g',420000,450000,'SP0106',1,0,1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0106');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0106_1','sp_sp0106','/images/products/khuon-lo-xo-300g-sen-cuc-mau-don-1.webp','Khuôn lò xo 300g 3 mặt Sen, Cúc, Mẫu đơn — Cỡ 300g','300g Spring Mold: Lotus, Chrysanthemum, Peony — photo 1',1,'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABQAgCdASoMAAwAAwBSJbACdAYt9n1UdeYvDYAA+GKg5v9S5VP3HWM2/07oEIHpW4H+AS2Gixa36Pg0lnrzTiyVFxVdeYk0THLciCqXSfkTlsYpegDMUO4hflPZfBzciuAAAA==',1
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0106');
INSERT INTO "ProductImage" ("id","productId","url","altVi","altEn","isMain","blurData","sortOrder")
SELECT 'anh_sp0106_2','sp_sp0106','/images/products/khuon-lo-xo-300g-sen-cuc-mau-don-2.webp','Khuôn lò xo 300g 3 mặt Sen, Cúc, Mẫu đơn — Cỡ 300g','300g Spring Mold: Lotus, Chrysanthemum, Peony — photo 2',0,'data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAQCdASoMAAwAAwBSJYwCdADblJG0EeAA/rMq4SYFyKElp1OiKcsBmX9CVEN1At2shAwA',2
WHERE EXISTS (SELECT 1 FROM "Product" WHERE "id" = 'sp_sp0106');
