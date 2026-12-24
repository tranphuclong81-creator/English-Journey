# Nhân vật mới và 5 skin mới (bản xem thử)

**Đã lên web lớp trưa 24/12/2026.** Mã chạy thật nằm ở `lab/3d/src/avatar5.js`, `avatar5_patch.py`, `skin5.js` (xem `lab/3d/THE-GIOI-3D.md`, mục "Nhân vật mới"). Thư mục này chỉ còn là bản xem thử đầu tiên, giữ để đối chiếu.

Thầy Long yêu cầu sáng 24/12/2026: 5 skin mới không trùng skin, hiệu ứng, chiêu nào; và một khuôn mặt mới có hồn, có cảm xúc, không dựa vào mặt cũ.
Trang xem thử riêng của thầy: https://claude.ai/artifact/HxWX5FYj5DJL7R5YNUKTt8

## Tệp

- `avatar.js`: đầu mới. Ba kiểu mặt (0 hoạt hình điện ảnh, 1 anime, 2 bánh bao), 4 kiểu tóc dựng từng lọn, 9 cảm xúc (`EMO`), chớp mắt, liếc mắt, nhìn theo người (`step5`), cảm xúc theo chiêu (`avStep`).
- `skin5.js`: skin 45 Cá Mập Háu Ăn, 46 Ninja Phân Thân, 47 Tráng Sĩ Làng Gióng, 48 Vương Quốc Kẹo Ngọt, 49 Khách Từ UFO. Đồ (`X45`..`X49`), hạt mới (`NEWG`), kiểu nổ mới (`BOOM5`), chiêu (`SKL`), hiệu ứng (`SIG`), dấu chân (`TRL`).
- `show.js`, `show.html`: trang xem thử.
- `build.py`: lấy bộ máy từ `js/class3d.js`, vá các chỗ móc rồi ghép thành `index.html`. Chạy `python3 lab/skin5/build.py`.

## Khi thầy duyệt để đưa lên web lớp

1. Các dòng `rep(A, …)`, `rep(F, …)`, `rep(P, …)` trong `build.py` chính là phần phải vá vào bộ dựng nhân vật, bảng hạt và dáng đi.
2. Nhân vật mới chỉ bật khi `o.av` có mặt, nên có thể đổi từng phần. 45 skin cũ đã thử mặc lên nhân vật mới, không vỡ. Kính neon của skin 12, 30, 36 được đẩy lên trán để thấy mắt.
3. Phải giảm số tam giác cho điện thoại: hiện một nhân vật khoảng 45 đến 65 nghìn, riêng Ninja 250 nghìn (có hai cái bóng), Gióng và Kẹo Ngọt khoảng 160 đến 180 nghìn.
4. Dáng ngồi: hông cao hơn trước 7 cm, phải chỉnh lại độ cao khi ngồi ghế.
5. Cần thêm: thẻ trong cửa hàng, giá XP (thầy chưa chốt), ảnh nhỏ của skin, phần chọn mặt trong tủ nhân vật, và đồng bộ kiểu mặt, tóc, màu mắt giữa các bạn trong phòng.
