# Bản web (29/12/2026)

Thay Bản nhẹ ở cổng chọn bản. Khung và theme Tết ở `js/ban-web.js`, nối với web ở `js/world-boot.js` (WEB, routeW, phong, veWeb).

- Menu đọc từ `I8_WORLD.nav()`, cùng danh sách với thế giới 3D.
- Phòng học là phòng 3D, tải khi bấm. Lui ra là về trang đang đứng (`goRoom` trong `js/class3d.js` hỏi `A.world.web()`). Máy yếu hoặc không có WebGL dùng phòng ảnh của `js/ban-nhe.js`.
- Đổi theme: bảng màu ở đầu CSS, hàm BANG và CANH.
- Lên web lớp: `js/ban-web.js` (mới), `js/world-boot.js`, `js/gate.js`, `js/class3d-boot.js`, `js/class3d.js`, `js/class3d-world.js`, `js/theo-doi.js`, `js/quan-sat.js`, `js/ban-nhe.js`, `img/nhe/chon.webp`.
