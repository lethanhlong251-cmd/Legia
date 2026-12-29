# Hướng dẫn vận hành website Thach Lan

Tài liệu này viết cho người **không rành kỹ thuật**. Mọi việc thường ngày đều
làm được trong trang quản trị, không cần đụng tới code.

---

## 1. Đăng nhập trang quản trị

Mở trình duyệt, vào địa chỉ:

```
https://thachlan.com/admin
```

- **Tài khoản:** `admin`
- **Mật khẩu:** mật khẩu đã được cấp khi cài đặt website

> **Quên mật khẩu?** Xem mục 9 ở cuối tài liệu này.

Sau khi đăng nhập, bạn ở trong hệ thống 7 ngày rồi mới phải đăng nhập lại.

---

## 2. Xử lý đơn hàng mới

Khi có khách đặt hàng, bạn nhận được tin nhắn Telegram ngay lập tức (nếu đã cài
theo mục 8). Đơn hàng cũng luôn hiện trong trang quản trị.

**Các bước xử lý một đơn:**

1. Vào **Đơn hàng** ở thanh bên trái
2. Bấm vào **mã đơn** (ví dụ `CH2608120001`) để xem chi tiết
3. Gọi điện cho khách theo số điện thoại hiện trong đơn để xác nhận
4. Bấm nút **Đã xác nhận** ở cột bên phải
5. Đóng gói và gửi hàng qua đơn vị vận chuyển
6. Bấm **Đang giao**, và ghi mã vận đơn vào ô **Ghi chú nội bộ** rồi bấm Lưu
7. Khi khách đã nhận hàng và trả tiền, bấm **Đã giao**

**Khách muốn sửa đơn** (đổi địa chỉ, thêm bớt món…): mở đơn ra, bấm
**Sửa đơn** ở góc trên, sửa xong bấm **Lưu thay đổi**.

- Tổng tiền COD và kho **tự tính lại**. File SPX xuất sau đó lấy số mới.
- Món đã có giữ giá lúc khách đặt, món thêm mới lấy giá đang bán.
- Khuôn bán theo bộ vẫn phải đủ vỏ và mặt cùng cỡ thì mới lưu được.
- Đơn **Đang giao** chỉ sửa được thông tin nhận hàng, và nhớ sửa cả trên
  spx.vn. Đơn **Đã giao**, **Đã huỷ** thì không sửa.

**Tìm và lọc đơn:** phía trên danh sách có thanh lọc.

- **Ô Tìm đơn** — gõ tên khách, số điện thoại, mã đơn hoặc **mã vận đơn** rồi
  bấm Enter. Số điện thoại gõ cách quãng kiểu `0912 345 678` vẫn tìm ra.
  Mã vận đơn tìm được là nhờ nó nằm trong ô **Ghi chú nội bộ** của đơn, nên
  nhớ ghi mã vận đơn vào đó ở bước 6.
- **Từ ngày / Đến ngày** — xem đơn trong một khoảng thời gian. Hoặc bấm nhanh
  **Hôm nay**, **7 ngày qua**, **30 ngày qua**.
- **Các thẻ trạng thái** bên dưới lọc thêm theo trạng thái, và con số trong
  ngoặc luôn đếm theo đúng khoảng ngày và từ khoá đang lọc.

Ba thứ trên cộng dồn với nhau, ví dụ: đơn **Chờ xác nhận** trong **7 ngày qua**.
Bấm **Xoá lọc** để về danh sách đầy đủ. Địa chỉ trang có lưu bộ lọc nên lưu lại
link là lần sau mở ra đúng chỗ đó.

**Sắp xếp:** bấm vào tiêu đề cột **Mã đơn**, **Khách hàng**, **Thời gian**,
**Tổng tiền** hoặc **Trạng thái**. Bấm lần nữa để đảo chiều.

> Nút **Xuất file SPX** bám theo bộ lọc: đang lọc gì thì file lấy đúng chừng
> ấy đơn.

**Đổi trạng thái nhanh, không cần mở đơn:** ngay trong danh sách đơn hàng, cột
**Trạng thái** là một ô chọn — bấm vào rồi chọn trạng thái mới, hệ thống lưu
luôn.

**Đổi cả loạt:** đánh dấu ô vuông trước những đơn cần đổi, rồi chọn ở ô
**"Đánh dấu tất cả là…"** phía trên bảng. Tiện nhất khi vừa giao cả chồng đơn
cho bên vận chuyển — chọn hết rồi đánh dấu **Đang giao** một lượt.

> Chọn **Đã huỷ** thì hệ thống hỏi lại một lần cho chắc, vì huỷ nhầm thì phải
> vào từng đơn sửa lại.

**Xoá đơn:** chỉ xoá được đơn **Đã huỷ**. Bấm **Xoá đơn** dưới ô trạng thái,
hoặc đánh dấu nhiều đơn rồi bấm **Xoá … đơn đã huỷ** phía trên bảng. Hệ thống
hiện danh sách đơn sắp xoá và hỏi mật khẩu xoá đơn. Xoá rồi là **mất hẳn, không
lấy lại được**, nên chỉ xoá đơn thử, đơn trùng, đơn rác.

**Ý nghĩa các trạng thái:**

| Trạng thái | Khi nào dùng |
|---|---|
| Chờ xác nhận | Đơn vừa về, chưa gọi khách |
| Đã xác nhận | Đã gọi khách, khách đồng ý mua |
| Đang giao | Đã gửi cho đơn vị vận chuyển |
| Đã giao | Khách đã nhận và đã trả tiền |
| Đã huỷ | Khách đổi ý, hoặc không liên lạc được |

> Doanh thu tháng ở trang Tổng quan chỉ tính các đơn ở trạng thái **Đã giao**.
> Nhớ bấm "Đã giao" để con số này đúng.

---

## 3. Gửi hàng qua SPX — xuất file đơn hàng loạt

Thay vì gõ tay từng đơn trên spx.vn, bạn tải cả loạt đơn lên bằng một file Excel.

1. Vào **Đơn hàng**, chọn mục cần gửi (thường là **Đã xác nhận**)
2. Đánh dấu vào ô vuông trước các đơn muốn gửi.
   Không đánh dấu đơn nào thì file sẽ lấy toàn bộ đơn đang hiện.
3. Bấm **Xuất file SPX** — máy tính tải về một file Excel
4. **Mở file ra kiểm tra lại cột Tỉnh/Thành Phố và Xã/Phường.**
   Khách gõ địa chỉ tự do nên máy chỉ đoán, có thể sai — sửa lại cho đúng
   rồi lưu file.
5. Lên **spx.vn** → **Tạo đơn** → **Tạo nhiều đơn hàng** → **Chọn tệp** →
   tải file vừa lưu lên

Muốn xuất một đơn lẻ thì mở đơn đó ra rồi bấm **Xuất file SPX** ở góc trên.

**Các thông số điền sẵn trong file** (cân nặng, kích thước hộp, cho xem hàng
hay không) nằm ở **Cài đặt → Thông số gửi hàng SPX**. Sửa ở đó, lần xuất sau
sẽ dùng số mới.

> Tiền COD trong file luôn bằng tổng tiền đơn hàng, hình thức thanh toán để
> "Người gửi trả" phí vận chuyển.

---

## 4. Sửa giá sản phẩm

1. Vào **Sản phẩm** ở thanh bên trái
2. Bấm vào **tên sản phẩm** muốn sửa
3. Kéo xuống mục **Giá và các cỡ khuôn**
4. Sửa số trong ô **Giá bán**. Nhập số liền, không cần dấu chấm:
   `229000` chứ không phải `229.000`
5. Bấm **Lưu thay đổi** ở cột bên phải

Giá mới hiện trên website **ngay lập tức**, không cần chờ.

**Về giá gạch ngang:** Ô **Giá gạch ngang** là con số bị gạch đi hiện bên cạnh
giá bán, tạo cảm giác đang giảm giá. Để trống ô này nếu không muốn hiện.
Website tự tính và hiện phần trăm giảm.

---

## 5. Báo hết hàng / còn hàng

**Cách nhanh nhất:** vào **Sản phẩm**, tìm dòng sản phẩm, gạt công tắc ở cột
**Còn hàng**. Xong. Không cần bấm Lưu.

Khi tắt "Còn hàng":
- Sản phẩm **vẫn hiện** trên website
- Có nhãn xám **"Tạm hết hàng"** đè lên ảnh
- Khách **không bấm mua được**

Khi tắt "Hiện trên web": sản phẩm **biến mất hoàn toàn** khỏi website.

> **Nên dùng cái nào?** Hết hàng tạm thời thì tắt "Còn hàng" — khách vẫn thấy
> mẫu đó và có thể nhắn hỏi khi nào có lại. Ngừng bán hẳn thì tắt "Hiện trên web".

### Tồn kho — để website tự báo hết hàng

Vào **Tồn kho** ở thanh bên trái. Mỗi cỡ khuôn là một dòng.

- **Hàng về:** gõ số lượng vào ô, bấm **Nhập thêm**. Số đó được cộng vào kho.
- **Đếm lại hàng thực tế** (hỏng, thất lạc, đếm sai): gõ đúng số đang có,
  bấm **Đặt đúng số**.
- Cỡ nào **chưa nhập số** thì là "Chưa theo dõi": khách đặt không giới hạn,
  y như trước đây. Nhập số lần đầu là bắt đầu theo dõi.

Từ lúc có số, website **tự làm**:
- Khách đặt hàng → kho **tự trừ** ngay lúc đặt.
- Về 0 → cỡ đó **tự hiện "Tạm hết hàng"**, khách không đặt được, cũng không
  đặt quá số còn lại. Nhập thêm hàng thì tự mở bán lại.
- Bạn chuyển đơn sang **Đã huỷ** → hàng **tự cộng lại** vào kho. Mở lại đơn đã
  huỷ thì kho bị trừ lại (thiếu hàng thì website không cho mở lại).
- Còn từ 5 chiếc trở xuống: tin nhắn Telegram báo đơn mới có thêm dòng
  **"Kho sắp hết"**, và trang Tổng quan hiện số cỡ sắp hết.

Khách **không bao giờ thấy** con số tồn kho, chỉ thấy "Tạm hết hàng" khi về 0.
Cuối trang Tồn kho có **lịch sử**: lần nhập nào, đơn nào trừ, đơn nào hoàn.

> Combo (ví dụ "Combo 150g + 75g") có kho riêng, nhập số bộ combo như một cỡ
> bình thường. Công tắc "Còn hàng" vẫn dùng được khi muốn tạm ngưng bán dù kho còn.

---

## 6. Thêm sản phẩm mới

1. Vào **Sản phẩm** → bấm **Thêm sản phẩm** ở góc trên bên phải
2. Điền các ô **bắt buộc** (có dấu sao đỏ):
   - Tên sản phẩm tiếng Việt
   - Mã sản phẩm (ví dụ `LX-013/4`)
   - Ít nhất một cỡ, có giá bán
3. Chọn **Danh mục**
4. Bấm **Tạo sản phẩm**
5. Hệ thống đưa bạn về danh sách. Bấm lại vào sản phẩm vừa tạo
6. Kéo xuống mục **Ảnh sản phẩm**, bấm ô **Thêm ảnh** và chọn ảnh từ máy

Ảnh được **tự động cắt vuông và nén lại**, bạn không cần chỉnh sửa gì trước khi
tải lên. Ảnh có ngôi sao vàng là ảnh đại diện — ảnh hiện ở trang danh sách.
Muốn đổi ảnh đại diện, di chuột lên ảnh khác rồi bấm **Đại diện**.

**Những ô nên điền để bán tốt hơn:**

- **Mô tả ngắn** — hiện dưới tên ở trang danh sách, giúp khách hiểu ngay
- **Hoa văn từng mặt** — khách hỏi nhiều nhất. Mỗi dòng một mặt:
  ```
  Mặt 1: Hoa sen
  Mặt 2: Mẫu đơn
  Mặt 3: Hoa cúc
  Mặt 4: Cá đôi
  ```
- **Lưu ý quan trọng** — hiện trong khung vàng nổi bật ở trang sản phẩm
- **Ghi chú nhỏ cạnh mỗi cỡ** — ví dụ "Đựng vừa khay số 9"

---

## 7. Bán thêm mặt hàng khác (bột, dụng cụ, khuôn bánh in…)

Website đã dựng sẵn cấu trúc cho việc này. Bạn **không cần thuê code lại**.

1. Vào **Danh mục** ở thanh bên trái
2. Các danh mục `Nguyên liệu làm bánh`, `Dụng cụ làm bánh`, `Khuôn bánh in`
   đã có sẵn nhưng đang **tắt** vì chưa có sản phẩm
3. Thêm sản phẩm mới và chọn danh mục tương ứng
4. Quay lại **Danh mục**, bấm vào danh mục đó, tích **Hiện trên website**, bấm Lưu

Muốn tạo danh mục hoàn toàn mới: bấm **Thêm** ở trang Danh mục. Ô **Nằm trong
danh mục** cho phép tạo danh mục con (ví dụ `Khuôn bánh` → `Khuôn bánh dẻo`).

---

## 8. Cài thông báo Telegram khi có đơn mới

Làm một lần, dùng mãi. Mất khoảng 5 phút.

1. Mở Telegram, tìm tài khoản **@BotFather**
2. Nhắn `/newbot`, đặt tên bot (ví dụ `Thach Lan Đơn Hàng`)
3. BotFather trả về một chuỗi dài — đó là **token**, copy lại
4. Tìm tài khoản **@userinfobot**, nhắn `/start`, nó trả về **số ID** của bạn
5. **Quan trọng:** nhắn một câu bất kỳ cho chính con bot bạn vừa tạo, để bot
   được phép nhắn lại cho bạn
6. Gửi hai giá trị đó cho người quản lý kỹ thuật để điền vào file `.env` trên
   máy chủ, rồi khởi động lại website

Trang **Cài đặt** trong admin có hướng dẫn chi tiết kèm mẫu file.

> Chưa cài Telegram cũng **không sao** — đơn hàng vẫn được lưu đầy đủ, bạn chỉ
> cần vào mục Đơn hàng để xem.

---

## 9. Đổi mật khẩu

**Cách thường:** vào **Cài đặt** → mục **Đổi mật khẩu**, nhập mật khẩu cũ và
mật khẩu mới.

**Mật khẩu xoá đơn:** vào **Cài đặt** → mục **Đổi mật khẩu xoá đơn**, nhập mật
khẩu đăng nhập rồi đặt mật khẩu xoá đơn mới. Quên mật khẩu xoá đơn cũ cũng đặt
lại được ở đây.

**Nếu quên mật khẩu đăng nhập:** cần người có quyền vào máy chủ chạy lệnh:

```bash
npm run doi-mat-khau
```

Hệ thống sẽ tạo một mật khẩu mới và in ra màn hình.

---

## 10. Sửa chữ, ảnh, phí ship và thông tin liên hệ

Vào **Nội dung web** để sửa: ảnh lớn và chữ ở trang chủ, các cam kết, phí vận
chuyển, form đặt hàng, lời nhắn sau khi đặt, trang Giới thiệu, Liên hệ, chính
sách, tiêu đề trên Google, và ẩn hiện phần Cách đóng xôi. Mỗi phần có nút
**Lưu phần này** riêng. Xoá trống một ô rồi lưu là quay về chữ gốc.

Số điện thoại, khu vực và giờ nhận đơn thì sửa ở **Cài đặt** →
mục **Thông tin liên hệ**.

---

## 11. Những việc CẦN người kỹ thuật

Các việc sau phải sửa trong code, không làm được trong admin:

| Việc | File cần sửa |
|---|---|
| Sửa các bước đóng xôi có ảnh (trang Hướng dẫn) | `src/lib/cac-buoc-dong-xoi.ts` |
| Sửa mẹo, giữ khuôn ở trang Hướng dẫn | `src/app/(site)/[lang]/huong-dan/page.tsx` |
| Sửa những chữ không có trong mục Nội dung web | `src/i18n/vi.ts` |
| Đổi màu sắc toàn website | `src/app/globals.css`, khối `@theme` |
| Gắn Google Analytics / Facebook Pixel | `src/app/(site)/[lang]/layout.tsx` |

---

## 12. Sao lưu dữ liệu

Toàn bộ đơn hàng và sản phẩm nằm trong **một file duy nhất**:

```
data/chourmas.db
```

Ảnh bạn tải lên qua admin nằm trong:

```
public/uploads/
```

Chép hai thứ này về máy là đã sao lưu xong toàn bộ. Nên làm **mỗi tuần một lần**,
và **bắt buộc làm trước khi nâng cấp website**.

Xem lệnh sao lưu tự động trong file `DEPLOY-HOSTINGER.md`, mục 8.

---

## 13. Tạm đóng website / mở lại

Khi muốn nghỉ bán một thời gian (hết mùa, đi vắng, đang sửa sản phẩm…):

1. Vào **Cài đặt** — khung trên cùng là **Website đang mở bình thường**
2. Bấm **Tạm đóng website**, xác nhận một lần nữa

Từ lúc đó:

- Khách vào bất kỳ trang nào cũng chỉ thấy trang **"Chourmas đang tạm nghỉ"**
- Khách **không đặt hàng được**
- Sản phẩm, đơn hàng, cài đặt **giữ nguyên**, không mất gì
- Google hiểu đây là nghỉ tạm thời, không xoá web khỏi kết quả tìm kiếm
- Đầu mọi trang quản trị có dải đỏ nhắc **"Website đang tạm đóng"**

**Mở lại:** vào **Cài đặt** (hoặc bấm vào dải đỏ) → bấm **Mở lại website**.
Có hiệu lực ngay lập tức.

> Trình duyệt nào đang đăng nhập quản trị thì **vẫn xem được web như thường**,
> để bạn kiểm tra trước khi mở lại. Muốn xem đúng như khách thấy, mở web trong
> cửa sổ ẩn danh.
