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
| 11 | Hải đăng (gửi thư, tâm sự cho thầy) | `js/class3d-beacon.js`, `js/letters.js` |
| 12 | Phố nói chuyện (khu Communication) | `js/class3d-street.js`, `js/talk-data.js` |
| 13 | Góc Lớp 9 | `js/class3d-nine.js` |

- `js/world-boot.js` nối thế giới với dữ liệu thật của trang. Các trang có sẵn mở ra thành màn hình phẳng trước cảnh 3D.
- Trang chạy như cũ khi: đang ở khu Lớp 9 hoặc Communication, máy không có WebGL, địa chỉ có `?web`, hoặc em đã chọn "Trang web kiểu cũ" (nhớ ở `localStorage` `i8-flat`). Quay lại bằng tab "3D world".
- Muốn tắt hẳn cho cả lớp: bỏ dòng `<script src="js/world-boot.js"></script>` trong `index.html`.
- Dựng lại `js/class3d.js` từ `gen.py` thì chạy thêm `python3 lab/3d/src/world_patch.py js/class3d.js`. Các chỗ nối trong `class3d-boot.js`, `my-progress.js`, `focus-ui.js`, `index.html` nằm ở `lab/3d/src/world_site_patch.py` (chạy từ thư mục gốc). Cả hai chạy nhiều lần không sao.
- **Đã tắt bạn máy (24/12, thầy chốt: chỉ để người vào web thật)**: `index.html` không nạp `js/class3d-pals.js` nữa. Tệp giữ lại; muốn bật thì thêm lại dòng `<script src="js/class3d-pals.js"></script>` trước `pk-invite.js`.
- `js/class3d-pals.js`: 54 bạn đồng hành do máy điều khiển. Vị trí tính từ đồng hồ nên máy nào cũng thấy như nhau; không ghi gì vào dữ liệu lớp. Bảng giờ học chỉ xen tên các bạn này lúc hiện bảng, hạng 1 đến 3 giữ cho học sinh thật khi đã có từ ba em có giờ. Muốn tắt: bỏ dòng `<script src="js/class3d-pals.js"></script>` trong `index.html`.
- Mỗi em gửi kèm mã việc đang làm (`d`, xem `DO` trong `js/class3d.js`), nên bạn khác vẫn thấy em đứng đó khi em mở một trang bài tập.
- Vá lõi theo thứ tự: `world_patch.py`, rồi `python3 lab/3d/src/pals_patch.py js/class3d.js`.
- Xem thử trên máy có số liệu mẫu: `lab/the-gioi.html`.

## Phần làm đêm 24/12 (thầy duyệt sáng 24/12)

- **Cổng chọn khu**: `js/gate.js` (IELTS, Communication, Lớp 9), lựa chọn nhớ ở `localStorage` `i8-track`. `js/world-tracks.js` đổi biển, việc làm và phòng theo khu; sảnh dùng chung.
- **PK**: `js/class3d-pk.js` (nguồn `lab/pk`), câu hỏi ở `js/pk-data.js`, lời mời hiện ở mọi trang nhờ `js/pk-invite.js`. Cược tối đa 50 XP một trận, không giới hạn số trận (thầy chốt 24/12); sổ của ngày cũ được `pkFold` trong `js/daily-tasks.js` gộp còn một dòng `pk_sum` mỗi ngày. Gặp bạn ở sảnh thì bấm Tương tác rồi Thách đấu PK. Ảnh câu hỏi nằm trong 5 tấm `img/pk/{f,r,p,w1,w2}.webp`, dựng lại bằng `lab/pk/pack_img.py` từ `lab/pk/img`.
- **Lồng tiếng**: `lab/3d/src/film`. `tape.js` cắt một tệp ghi âm dài thành từng câu theo kịch bản. Thu trực tiếp cần quyền micro (`microphone` trong khai báo); web lớp không khai báo vì artifact có quyền này chỉ dùng trong nội bộ tổ chức, học sinh được mời từ ngoài có thể không vào được. Thầy chốt: học sinh ghi bằng điện thoại rồi chọn tệp.
- **Phố nói chuyện**: `python3 lab/street/build.py` tạo `js/class3d-street.js` và `js/talk-data.js`. Nói chuyện xong với ai lần đầu thì được 10 XP (`talkKit` trong `js/class3d-boot.js`, dòng sổ `talk_<mã>`).
- **Hải đăng**: thư khoá ngay trên máy học sinh (RSA-OAEP + AES-GCM). Khoá công khai ở `thuK/pub`, khoá riêng của thầy ở `thuR/priv`, thư ở `thu`, trả lời ở `thuTL`. Thầy phải mở web một lần sau khi lên để máy thầy tạo khoá.
- **Khi đưa lên web lớp** phải khai báo thêm quy tắc dữ liệu: `thu` (đọc, ghi: interact), `thuK` (đọc view, ghi owner), `thuR` (đọc, ghi owner), `thuTL` (đọc view, ghi owner), và `downloads: true` cho nút "Lưu phim về máy". Quyền đọc không được cao hơn quyền ghi, nên không làm được hộp thư "chỉ ghi".
- **Đăng từng phần**: trong `index.html`, `gate.js` + `world-tracks.js` là cổng chọn khu (kèm phòng 12, 13), `letters.js` là Hải đăng, `pk-invite.js` là lời mời PK. Bỏ dòng nào thì sảnh tự ẩn phần đó.
- **Giới hạn của một phiên bản artifact**: 512 tệp (web lớp đang 457) và 256 MiB (đang 254). Thêm ảnh thì gộp tấm. Muốn thêm nhạc, audio, video thì phải nén hoặc bớt tệp cũ trước; nặng nhất là audio đề Listening (85 MB) và nhạc nền (72 MB).
- **Dựng lõi**: `bash /tmp/p3d/go.sh` (bản lưu `lab/3d/src/go.sh`): `gen.py`, rồi `writing_patch`, `world_patch`, `pals_patch`, `tracks_patch`, rồi eslint.
- **Bản xem thử**: `python3 lab/xem-thu/build.py <thư mục>` chép web, thêm `js/xem-thu.js` (thẻ "Xem thử" ở mép trái, chuyển qua lại giữa mắt học sinh và mắt thầy).
- **Cảnh tuyết** ở `js/class3d-world.js`, tự tắt sau 10/1.

## Trò luyện tập, phim 2 phút, giờ học tự tính (24/12/2026)

- **Giờ học**: `js/room-desks.js` tự tính khi em có mặt (`autoTick`), không cần ngồi vào bàn. Đồng hồ ở góc trái: `clock_patch.py` (trong cảnh 3D) và `.sclk` (trang phẳng). Rời trang quá 1 phút hoặc không chạm 5 phút thì ngừng.
- **Bục vinh danh** ở sảnh: `podium`, `fameDraw`, `famePanel` trong `js/class3d-world.js`.
- **Trò chơi**: `js/arc-*.js`, `css/arc.css`; nguồn câu hỏi ở `lab/arc`. `lab/arc/wire.py` ghi danh mục vào `kho-index.js`, `kho-app.js`, `kho-quests.js`.
- **Rạp phim**: D01 đến D12 là phim cũ; D13 đến D20 là phim 2 phút (`js/class3d-film2.js`, nguồn `lab/kho/play/long`). Dựng lại `js/class3d-film.js` từ `lab/3d/src/film` xong phải chạy thêm `python3 lab/3d/src/film5_patch.py js/class3d-film.js` (đọc `studio5.js` cùng thư mục).
- **Thưởng phim**: bộ `gD` vẫn là 12 phim đầu, 8 phim mới là bộ `gD2` (trong `kho-quests.js`), để em đang làm dở không bị dời đích.
- **Xưởng phim**: kịch bản và bản thu chỉ nằm trong máy của em (`i8-voice`).
