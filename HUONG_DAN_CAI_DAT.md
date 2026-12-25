# Ứng dụng "Soạn văn bản theo mẫu": hướng dẫn cài đặt, sử dụng

Bản 0.1 chạy thử, ngày 21/12/2026. Ứng dụng mới, tệp riêng; không sửa ứng dụng "Rà soát chính tả, điều chỉnh thể thức văn bản" đang dùng.

## 1. Bộ tệp
- Soan-van-ban-theo-mau.html: ứng dụng (một tệp, đã gói sẵn thư viện tạo Word, đọc Excel; chạy được khi không có mạng).
- van-ban-xuat-thu/: 11 văn bản Word xuất thử từ 11 mẫu (còn chỗ trống "..." để anh xem bố cục, thể thức).
- Xem nhanh 11 mau xuat thu.pdf: 11 bản trên gộp thành một tệp PDF để xem trên điện thoại.
- ma-nguon/: mã nguồn để sửa sau (core.js dựng văn bản, ui.js giao diện, app.html khung trang, build.js gói thành một tệp).

## 2. Cài đặt
1. Tải tệp Soan-van-ban-theo-mau.html về máy, mở bằng Chrome hoặc Edge. Không cần cài thêm.
2. Muốn đặt trên tgcb.io.vn: tải tệp lên kho GitHub Pages như các công cụ HTML khác của anh, rồi gắn đường dẫn vào trang Bộ công cụ văn bản. Có thể để tệp trong thư mục Drive để mọi người tải về dùng.
3. Lần đầu mở: bấm Cấu hình, kiểm tra tên cơ quan, người ký, nơi nhận, ký hiệu người soạn thảo; bấm Lưu cấu hình. Bấm Xuất tệp cấu hình để gửi các phòng nạp vào máy của mình (mỗi máy lưu cấu hình riêng trong trình duyệt).

## 3. Sử dụng
1. Chọn mẫu ở cột trái.
2. Điền số (nếu đã cấp), ngày, trích yếu, kính gửi; tuỳ chọn độ khẩn, độ mật, dự thảo lần, phạm vi lưu hành.
3. Soạn nội dung theo quy ước đề mục ghi dưới ô nội dung. Dán bảng từ Word, Excel được tự đổi thành bảng.
4. Viện dẫn: bấm "Chèn viện dẫn căn cứ", nạp tệp Excel sổ văn bản đến (xuất từ hệ thống, hoặc trang VB_DEN của CSDL văn bản tải về dạng .xlsx), tìm và chọn văn bản, sửa câu nếu cần, bấm Chèn.
5. Thêm phụ lục, chương trình, đề cương kèm theo nếu có.
6. Chọn người ký, nơi nhận.
7. Bấm Kiểm tra, xử lý các điểm còn thiếu; bấm Xuất Word (.docx). Đánh dấu "In hai mặt" nếu in hai mặt.

## 4. Lưu ý
- Bản nháp, cấu hình lưu trong trình duyệt của máy đang dùng. Chuyển máy: Xuất tệp nháp, Xuất tệp cấu hình.
- Văn bản mật (chọn dấu độ mật hoặc mẫu Báo cáo mật): ứng dụng không lưu nháp, không tự lưu. Chỉ soạn trên máy đã bảo đảm an ninh, an toàn theo quy định về bảo vệ bí mật nhà nước. Khung độ mật in sẵn chỉ để định vị; bản giấy đóng dấu theo quy định.
- Xem trước trên màn hình là gần đúng; bản Word xuất ra là chuẩn.
- Mọi xử lý diễn ra trên máy, ứng dụng không gửi nội dung lên mạng.

## 5. Chưa có trong bản chạy thử
- Dùng chung tệp cấu hình với ứng dụng Rà soát chính tả, điều chỉnh thể thức (chưa đối chiếu định dạng cấu hình của ứng dụng đó).
- Tự lấy danh sách văn bản trực tiếp từ CSDL văn bản (hiện nạp bằng tệp Excel).
- Thêm mẫu mới từ văn bản Word đã ban hành.
