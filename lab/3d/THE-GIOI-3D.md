# Thế giới 3D (trang đầu của web IELTS)

Mở web là vào thẳng `#room`, đứng ở khu trung tâm. Mỗi mục của web là một nơi để đi tới.

| Số phòng | Nơi | Tệp |
|---|---|---|
| 0 đến 4 | Phòng học chung, Food, Cửa hàng, Rạp phim, Writing | như cũ |
| 5 | Khu trung tâm | `js/class3d-world.js` |
| 6 | Phòng từ vựng | `js/class3d-vocab.js` |
| 7 | Đường leo núi (bài mỗi tuần) | `js/class3d-climb.js` |
| 8 | Khu tự luyện | `js/class3d-practice.js` |
| 9 | Thư viện (đọc thẳng từ trang Tài liệu) | `js/class3d-library.js` |
| 10 | Phòng của em (riêng tư, bạn khác không thấy) | `js/class3d-home.js` |

- `js/world-boot.js` nối thế giới với dữ liệu thật của trang. Các trang có sẵn mở ra thành màn hình phẳng trước cảnh 3D.
- Trang chạy như cũ khi: đang ở khu Lớp 9 hoặc Communication, máy không có WebGL, địa chỉ có `?web`, hoặc em đã chọn "Trang web kiểu cũ" (nhớ ở `localStorage` `i8-flat`). Quay lại bằng tab "3D world".
- Muốn tắt hẳn cho cả lớp: bỏ dòng `<script src="js/world-boot.js"></script>` trong `index.html`.
- Dựng lại `js/class3d.js` từ `gen.py` thì chạy thêm `python3 lab/3d/src/world_patch.py js/class3d.js`. Các chỗ nối trong `class3d-boot.js`, `my-progress.js`, `focus-ui.js`, `index.html` nằm ở `lab/3d/src/world_site_patch.py` (chạy từ thư mục gốc). Cả hai chạy nhiều lần không sao.
- `js/class3d-pals.js`: 54 bạn đồng hành do máy điều khiển. Vị trí tính từ đồng hồ nên máy nào cũng thấy như nhau; không ghi gì vào dữ liệu lớp. Bảng giờ học chỉ xen tên các bạn này lúc hiện bảng, hạng 1 đến 3 giữ cho học sinh thật khi đã có từ ba em có giờ. Muốn tắt: bỏ dòng `<script src="js/class3d-pals.js"></script>` trong `index.html`.
- Mỗi em gửi kèm mã việc đang làm (`d`, xem `DO` trong `js/class3d.js`), nên bạn khác vẫn thấy em đứng đó khi em mở một trang bài tập.
- Vá lõi theo thứ tự: `world_patch.py`, rồi `python3 lab/3d/src/pals_patch.py js/class3d.js`.
- Xem thử trên máy có số liệu mẫu: `lab/the-gioi.html`.
