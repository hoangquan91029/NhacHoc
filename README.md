# Nhắc học

Tiện ích Chrome hiển thị hai lời nhắc trước khi bạn vào Facebook hoặc TikTok. Bấm **Continue** để xem lời nhắc thứ hai, rồi bấm **Continue** lần nữa để dùng trang.

## Cài đặt trên Chrome

1. Chọn **Code → Download ZIP** trên GitHub và giải nén, hoặc dùng `git clone`.
2. Mở `chrome://extensions/` và bật **Developer mode**.
3. Chọn **Load unpacked**, rồi chọn thư mục chứa `manifest.json`.
4. Tải lại các tab Facebook và TikTok đang mở. Giữ thư mục tiện ích ở vị trí đã chọn sau khi cài.

## Hoạt động

- Màn hình đầu dùng ảnh nền mở rộng theo chiều ngang và chữ co giãn theo cửa sổ. Hộp xác nhận dùng ảnh gốc.
- Lời nhắc xuất hiện khi mở hoặc tải lại trang và khi trình duyệt khôi phục trang từ bộ nhớ điều hướng. Chuyển mục trong cùng một trang mà không tải lại sẽ không kích hoạt lời nhắc mới.
- Tiện ích chỉ chạy ở trang chính trên `facebook.com`, `tiktok.com` và các tên miền con. Trang vẫn tải phía sau lời nhắc.
- Ảnh và phông chữ được đóng gói sẵn. Tiện ích không gửi dữ liệu duyệt web ra ngoài.

Phông chữ Patrick Hand đi kèm [giấy phép SIL Open Font License 1.1](assets/OFL.txt).
