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
| 14 | Nhà hàng (mọi khu, vào bằng cửa Đóng vai đời thật ở sảnh trường) | `js/class3d-cafe.js` (phục vụ), `js/class3d-cook.js` (đầu bếp), `js/class3d-guest.js` (khách), `js/class3d-that.js` (ca thật, nhiều vai, chơi chung), `js/cafe-data.js`, `js/*-talk.js` |
| 15 | Phòng Food mức A2 (chỉ ở thế giới Communication) | `js/class3d-food-a2.js` |
| 18 | Phòng khám (chỉ ở thế giới Communication) | `js/class3d-clinic.js`, `js/clinic-talk.js`, `audio/clinic/` |
| 20 | Writing Task 1: 25 game 3D (khu IELTS, vào từ Luyện thêm → Writing → Task 1) | `js/class3d-task1.js`, sinh từ `lab/task1/` bằng `lab/task1/build.py` |

- `js/world-boot.js` nối thế giới với dữ liệu thật của trang. Các trang có sẵn mở ra thành màn hình phẳng trước cảnh 3D.
- Trang web kiểu cũ (thanh bên, hàng tab) thôi dùng từ 25/12/2026 theo ý Thầy: không còn nút hay địa chỉ nào dẫn vào, máy từng chọn "Trang web kiểu cũ" cũng vào thẳng 3D. Mã vẫn để trong kho, chưa xóa, vì các trang bài tập mở từ thế giới 3D dùng chung với nó.
- Máy không có WebGL, 3D hỏng giữa chừng hoặc chờ quá 12 giây thì dùng **bản nhẹ**: một màn hình các tòa nhà (`hub` trong `js/world-boot.js`), bấm là mở đúng trang bài. Thử trên máy có 3D: thêm `?nhe` vào địa chỉ.
- Muốn tắt hẳn cho cả lớp: bỏ dòng `<script src="js/world-boot.js"></script>` trong `index.html`.
- Dựng lại `js/class3d.js` từ `gen.py` thì chạy thêm `python3 lab/3d/src/world_patch.py js/class3d.js`. Các chỗ nối trong `class3d-boot.js`, `my-progress.js`, `focus-ui.js`, `index.html` nằm ở `lab/3d/src/world_site_patch.py` (chạy từ thư mục gốc). Cả hai chạy nhiều lần không sao.
- **Đã tắt bạn máy (24/12, thầy chốt: chỉ để người vào web thật)**: `index.html` không nạp `js/class3d-pals.js` nữa. Tệp giữ lại; muốn bật thì thêm lại dòng `<script src="js/class3d-pals.js"></script>` trước `pk-invite.js`.
- `js/class3d-pals.js`: 54 bạn đồng hành do máy điều khiển. Vị trí tính từ đồng hồ nên máy nào cũng thấy như nhau; không ghi gì vào dữ liệu lớp. Bảng giờ học chỉ xen tên các bạn này lúc hiện bảng, hạng 1 đến 3 giữ cho học sinh thật khi đã có từ ba em có giờ. Muốn tắt: bỏ dòng `<script src="js/class3d-pals.js"></script>` trong `index.html`.
- Mỗi em gửi kèm mã việc đang làm (`d`, xem `DO` trong `js/class3d.js`), nên bạn khác vẫn thấy em đứng đó khi em mở một trang bài tập.
- Vá lõi theo thứ tự: `world_patch.py`, rồi `python3 lab/3d/src/pals_patch.py js/class3d.js`.
- Xem thử trên máy có số liệu mẫu: `lab/the-gioi.html`.

## Communication là chỗ luyện NÓI (thầy chốt 24/12/2026)

Mọi bài trong khu Communication, bài đang có và bài làm sau này, đều phải bắt học sinh nói. Trò chơi chỉ là cái cớ; đích là nói được và nhớ từ.

- **Khung nói dùng chung: `js/speak.js` (`window.I8_SPEAK`)**. Web lớp không được khai báo quyền micro (học sinh là khách ngoài tổ chức), nên học sinh nói bằng micro của bàn phím, chữ hiện ra trong ô, im một chút thì câu tự gửi. `judge` hiểu ý câu nói theo mẫu, `bar` là ô nói, `turn` chạy trọn một lượt hỏi đáp, `face` là khung lời nhân vật, `report` là bảng câu đã nói, `free` là nói tự do cho câu hỏi mở. Bài mới thì dùng lại các hàm này, đừng làm nút chọn câu có sẵn.
- **Nhà hàng**: nguồn ở `lab/cafe`. Lời: `talk.py` (8 khách), `cook.py` (6 món), `khach.py` (3 chuyện). Thứ tự: `gen.py` (thu tiếng; thêm `cook` hoặc `khach` để thu riêng) → `build.py` → `khu_cafe.py` (dựng `js/class3d-cafe.js` từ `cafe.js`). Thử cách nói: `node lab/cafe/thu.js`, `node lab/cafe/thu_khach.js`.
- **Phòng khám** (25/12/2026): nguồn ở `lab/clinic`. Em làm bác sĩ cho bốn bệnh nhân, tự hỏi bệnh (hỏi câu nào trước cũng được), bảo bệnh nhân há miệng, nằm xuống, nhảy lên và họ làm thật, rồi em nói tên bệnh và dặn dò; hoặc em cầm thẻ bệnh và kể cho cô Bell. Lời và mẫu ý: `talk.py`. Phòng: `shell.js`. Cách chơi: `clinic.js`. Thứ tự: `gen.py thu` → `gen.py goi` → `build.py marks.json` → `khu_patch.py`. Sáu tệp giọng ở `audio/clinic` phải do tài khoản chủ tải lên web lớp; thiếu tệp thì phòng im lặng, vẫn chơi được hết.
- **Thêm nơi nhập vai mới**: một phòng 3D mới, thêm một dòng vào `ROLE` trong `js/world-boot.js`. Sảnh trường có cửa "Nhập vai" mở bảng chọn nơi, Bản đồ tự hiện thêm ô, không phải thêm cửa.
- **Phố nói chuyện**: lời ở `lab/street/talk.py`, mẫu ý ở `lab/street/noi.py`, thử bằng `node lab/street/thu_pho.js`.
- **Phòng Food của Communication**: câu hỏi mở dùng `I8_SPEAK.free` (vá trong `lab/cafe/khu_patch.py`).
- **Thầy xem lại**: làm xong một bài thì gọi `I8_PHIM.speech(mã, {t, s, mic, L})`; câu nói nằm ở `phim/{mã em}.V`, hiện trong trang Chấm Speaking, Thầy nhắn lại một câu thì học sinh có chuông.
- **Kho phim và câu nói** (`js/film-box.js`): kho dữ liệu của cả lớp chỉ có 100 MB, đầy là không ai lưu được bài. Vì vậy mỗi học sinh giữ tối đa 280 giây giọng (khoảng 10 vai) và 24 phim. Thiếu chỗ thì phim Thầy đã xem, cũ nhất, nhường chỗ trước; toàn phim Thầy chưa xem thì web không nhận thêm và chỉ học sinh lưu phim về máy. Câu nói giữ tối đa 40 bài, khoảng 150.000 chữ.
- **Giọng**: hai bộ nghe máy cùng kiểm (`lab/cafe/nghe2.py`, `sua_tieng.py`); câu nào nghe lệch thì đọc lại.

## Phần làm đêm 24/12 (thầy duyệt sáng 24/12)

- **Cổng chọn khu**: `js/gate.js` (IELTS, Communication, Lớp 9), lựa chọn nhớ ở `localStorage` `i8-track`. `js/world-tracks.js` đổi biển, việc làm và phòng theo khu; sảnh dùng chung.
- **PK**: `js/class3d-pk.js` (nguồn `lab/pk`), câu hỏi ở `js/pk-data.js`, lời mời hiện ở mọi trang nhờ `js/pk-invite.js`. Cược tối đa 50 XP một trận, không giới hạn số trận (thầy chốt 24/12); sổ của ngày cũ được `pkFold` trong `js/daily-tasks.js` gộp còn một dòng `pk_sum` mỗi ngày. Gặp bạn ở sảnh thì bấm Tương tác rồi Thách đấu PK. Ảnh câu hỏi nằm trong 5 tấm `img/pk/{f,r,p,w1,w2}.webp`, dựng lại bằng `lab/pk/pack_img.py` từ `lab/pk/img`.
- **Lồng tiếng**: `lab/3d/src/film`. `tape.js` cắt một tệp ghi âm dài thành từng câu theo kịch bản. Thu trực tiếp cần quyền micro (`microphone` trong khai báo); web lớp không khai báo vì artifact có quyền này chỉ dùng trong nội bộ tổ chức, học sinh được mời từ ngoài có thể không vào được. Thầy chốt: học sinh ghi bằng điện thoại rồi chọn tệp.
- **Phố nói chuyện**: `python3 lab/street/build.py` tạo `js/class3d-street.js` và `js/talk-data.js`. Nói chuyện xong với ai lần đầu thì được 10 XP (`talkKit` trong `js/class3d-boot.js`, dòng sổ `talk_<mã>`).
- **Hải đăng**: thư khoá ngay trên máy học sinh (RSA-OAEP + AES-GCM). Khoá công khai ở `thuK/pub`, khoá riêng của thầy ở `thuR/priv`, thư ở `thu`, trả lời ở `thuTL`. Thầy phải mở web một lần sau khi lên để máy thầy tạo khoá.
- **Khi đưa lên web lớp** phải khai báo thêm quy tắc dữ liệu: `thu` (đọc, ghi: interact), `thuK` (đọc view, ghi owner), `thuR` (đọc, ghi owner), `thuTL` (đọc view, ghi owner), `phim` (đọc, ghi owner) cùng `phim/{self}` (đọc, ghi interact), và `downloads: true` cho nút "Lưu phim về máy". Quyền đọc không được cao hơn quyền ghi, nên không làm được hộp thư "chỉ ghi".
- **Đăng từng phần**: trong `index.html`, `gate.js` + `world-tracks.js` là cổng chọn khu (kèm phòng 12, 13), `letters.js` là Hải đăng, `pk-invite.js` là lời mời PK. Bỏ dòng nào thì sảnh tự ẩn phần đó.
- **Giới hạn của một phiên bản artifact**: 512 tệp (web lớp đang 492) và 256 MiB (đang 198, tối 24/12). Thêm ảnh thì gộp tấm. Muốn thêm nhạc, audio, video thì phải nén hoặc bớt tệp cũ trước; nặng nhất là audio đề Listening (85 MB). Nhạc nền đã bỏ hết (24/12).
- **Dựng lõi**: `bash /tmp/p3d/go.sh` (bản lưu `lab/3d/src/go.sh`): `gen.py`, các bản vá `*_patch.py`, dựng Phố nói chuyện, rồi **`lab/cafe/khu_patch.py`** (phần Communication là thế giới riêng, nằm trong `class3d.js`, `class3d-food.js`, `class3d-film.js`), cuối cùng là eslint. Đừng sửa tay ba tệp này trong `js/`: lần dựng sau sẽ mất. Sửa thêm phần Communication thì thêm vào `khu_patch.py`.
- **Bản xem thử**: `python3 lab/xem-thu/build.py <thư mục>` chép web, thêm `js/xem-thu.js` (thẻ "Xem thử" ở mép trái, chuyển qua lại giữa mắt học sinh và mắt thầy).
- **Giáng sinh đã bỏ hẳn ngày 28/12/2026** (Thầy yêu cầu): đảo tuyết, bộ màu đỏ xanh, chuông, ảnh cổng và ảnh Bản nhẹ có tuyết. Skin Noel 13 đến 17 giữ lại vì các em đã đổi bằng XP. Lớp học 3D có "Cây đố vui" thay cây thông, ghế sofa thay xe trượt.
- **Đảo Tết 2027 (Đinh Mùi, con dê)** ở cuối `js/class3d-world.js` (nguồn `lab/tet/tet.js`, ghép bằng `lab/tet/ghep.py`), tự bật tới hết 21/2/2027 rồi trả lại đảo thường. Tắt sớm: đặt `window.C3D_TET_ON=false` hoặc mở web với `?tet=0`. Bản con khỉ 2028 còn trong cùng nguồn (`C3D_TET_NAM=2028`).
- **Hình 12 con giáp** gom thành 5 gói trong `js/giap/` bằng `lab/giap/goi.py`, hình lẻ ở `lab/giap/hinh/`. Web lớp chứa tối đa 512 tệp mỗi phiên bản, tài khoản được mời không xoá được tệp, nên thêm gì cũng phải gom ít tệp.

## Trò luyện tập, phim 2 phút, giờ học tự tính (24/12/2026)

- **Giờ học**: `js/room-desks.js` tự tính khi em có mặt (`autoTick`), không cần ngồi vào bàn. Đồng hồ ở góc trái: `clock_patch.py` (trong cảnh 3D) và `.sclk` (trang phẳng). Rời trang quá 1 phút hoặc không chạm 5 phút thì ngừng.
- **Bục vinh danh** ở sảnh: `podium`, `fameDraw`, `famePanel` trong `js/class3d-world.js`.
- **Trò chơi**: `js/arc-*.js`, `css/arc.css`; nguồn câu hỏi ở `lab/arc`. `lab/arc/wire.py` ghi danh mục vào `kho-index.js`, `kho-app.js`, `kho-quests.js`.
- **Rạp phim**: D01 đến D12 là phim cũ; D13 đến D20 là phim 2 phút (`js/class3d-film2.js`, nguồn `lab/kho/play/long`). Dựng lại `js/class3d-film.js` từ `lab/3d/src/film` xong phải chạy thêm `python3 lab/3d/src/film5_patch.py js/class3d-film.js` (đọc `studio5.js` cùng thư mục).
- **Thưởng phim**: bộ `gD` vẫn là 12 phim đầu, 8 phim mới là bộ `gD2` (trong `kho-quests.js`), để em đang làm dở không bị dời đích.
- **Xưởng phim**: kịch bản và bản thu chỉ nằm trong máy của em (`i8-voice`).

## Nhân vật mới và 5 skin Độc nhất (24/12/2026)

- **Đầu mới**: `lab/3d/src/avatar5.js`. Da, tai, mắt, mí, mi, mày nằm chung một lưới, một shader (thuộc tính `pt`, `pq`); nét mặt, miệng, hướng nhìn chỉ là số truyền vào mỗi khung hình (`set5`, `emo5`, `step5`), nên mỗi người chỉ tốn một lần vẽ cho cả khuôn mặt. Hai mức chi tiết: `q` 1 cho mình trên máy tính, `q` 0 cho các bạn khác và điện thoại.
- Lưới đầu và tóc dùng chung cho mọi người (`keep5`): **không** gọi `dispose` lên chúng. Màu da, màu tóc nằm trong shader.
- `FST` 12 nét mặt, `HS5` 8 kiểu tóc, `EYC` 8 màu mắt, `EMO` cảm xúc. `MKEY` là thứ tự cảm xúc gửi qua phòng chung: chỉ được thêm vào cuối.
- Phim, PK, Phố nói chuyện dùng `K.act5(A, tâm trạng, mắt, miệng, t, gx, gy)`.
- `avatar5_patch.py` vá phần sống của nhân vật: dáng, điệu bộ, cảm xúc theo việc đang làm, tủ nhân vật, bảng biểu cảm (`#fmo`).
- **Skin 45 đến 49**: `lab/3d/src/skin5.js` (đồ, hạt, kiểu nổ, chiêu), giá 3.000 XP ở `js/daily-tasks.js`, nhóm `dn`. Ảnh nhỏ `img/c3d-thumbs.webp`: 10 cột, 5 hàng.
- Ảnh chân dung học sinh lưu ở `avt` có `v: 5`; ảnh cũ (mặt cũ) bị bỏ qua, máy của em tự chụp lại khi vào lớp.
- Ảnh có nhân vật đã vẽ lại hết bằng mặt mới: áp phích `img/play/D*.webp`, người gọi điện `img/play/N*.webp`, cổng `img/gate/who-*.webp`, cửa phòng `img/c3d-door.webp`, ảnh nhỏ `img/c3d-thumbs.webp`. Bộ vẽ nằm ở `lab/skin5/ve-anh` (đổi mặt hay tóc thì chạy lại). `N*f.webp` là dải mắt miệng, vị trí của nó nằm ở `fx` trong `js/play-data.js`.
- Tóc: `fil5` là lớp lót dưới mái, `comb5` là lớp chải ngược của tóc cột, `cov()` ép tóc dưới mũ nhưng luôn nằm ngoài da đầu. `lab/skin5/ve-anh/hole.py` đếm lỗ nhìn xuyên qua tóc ở 96 góc.
- 8 phim 2 phút (D13 đến D20) và 42 màn luyện ngữ điệu đã lên web lớp (22:19 ngày 24/12). Từ đó `js/class3d-film.js` và `js/kho-index.js` trên web lớp giống hệt trong kho, không cần `live_film.py` nữa.

## Xem trận PK (24/12/2026)

- Hai bạn đang đấu gửi thêm bộ câu hỏi, mức cược và ai là chủ trận trong trạng thái có mặt (`forSee` ở `lab/pk/src/net.js`). Máy người xem dựng lại đúng trận từ dữ liệu đó (`lab/pk/src/watch.js`), không gửi gì cho hai bạn, không đụng tới XP.
- `lab/3d/src/watch_patch.py`: `pkLive()` tìm các trận trong lớp, `pkTick()` hiện số trận trên nút PK và báo một lần cho mỗi trận, `pkWatch(id)` mở xem từ bất cứ phòng nào.
- Đấu tập với máy thì không ai xem được.

## Đấu trường Chuông Vàng và nút Đấm bạn (25/12/2026)

- **Phòng 17**, `js/class3d-bell.js`, dựng từ `lab/chuong/src` bằng `lab/chuong/build.py`. Vào bằng cổng nhỏ cạnh bến tàu trên đảo hoặc trong bảng "Em muốn đi đâu?". Communication không có phòng này.
- **Chỉ Thầy (tài khoản chủ web) mở được trận**, có thưởng hay không cũng vậy (thầy chốt 25/12). Học sinh chỉ xếp hàng chờ; máy khác không nhận trận do học sinh mở. Thầy thoát giữa chừng thì trận vẫn chạy tới hết.
- **Thưởng** chỉ có khi Thầy bật công tắc "Trận có thưởng" và có từ 3 em: hạng nhất chọn 1 skin, hạng nhì 1000 XP, hạng ba 500 XP; từ 6 em thì thêm vé may mắn 500 và bứt phá 500. Ghi vào sổ XP qua `I8_BELLX` trong `js/daily-tasks.js`, mỗi trận một dòng `bell_<mã trận>`.
- **Câu hỏi**: `js/pk-data.js` và `js/bell-data.js` (dựng bằng `lab/chuong/cauhoi.py`). Lời hướng dẫn làm bài viết tiếng Việt cho kịp giờ (bảng `VI` trong `man.js`), đoạn đọc và đáp án giữ tiếng Anh.
- **Lật kèo** (`luat.js`): hộp bí ẩn mạnh dần theo hạng thấp, đấm lấy điểm, câu cuối chọn chắc ăn hay liều. Kết quả hộp và cú đấm tính từ mã trận nên máy nào cũng ra giống nhau, không gửi thêm gì.
- **Đấm bạn**: `lab/dam/dam.js`, vá vào `js/class3d.js` bằng `lab/dam/patch.py`. Đầu méo dần theo số cú đấm rồi tự tròn lại. Không có nút khi bạn đang làm bài, và không có trong Food, nhà hàng, Phố nói chuyện, phòng khám (`DMQ`).

## Nốc ao (25/12/2026)

- Tệp chạy là `js/class3d-ko.js`, chép y nguyên từ `lab/ko/ko.js`. Chỗ gọi sang nằm trong `js/class3d.js`, vá bằng `lab/ko/patch.py` (chạy sau `lab/dam/patch.py`). Thiếu tệp thì nút Đấm vẫn chạy như cũ.
- Ăn đủ 10 cú liên tiếp thì bất tỉnh 10, 15 hoặc 30 giây, bốc ngẫu nhiên. Máy của người bị đấm tự đếm, tự bốc rồi báo bằng mục `b` trong tin vị trí: `[1,n,giây]` đang nằm, `[2,n,0]` đội nồi, `[3,n,0]` đang đỡ.
- Chỉ có ở chỗ chơi: đảo, sảnh trường, cửa hàng, rạp phim (`PLAY`). Đang học, đang mở bảng, đang PK, trong Đấu trường thì không bao giờ bất tỉnh. Đang nằm mà vào học, vào PK hoặc vào Đấu trường thì tỉnh ngay.
- Trò thêm: vạch 10 nấc trên đầu; cú 3 xoay, cú 5 văng, cú 7 bẹp; nút Đỡ (phím G) dội cú đấm lại; dội nước cứu bạn, mỗi xô bớt 5 giây; tỉnh dậy đội nồi 60 giây không ai đấm được.
- **Đấm Thầy**: trúng Thầy cú nào là dính đòn cú đó. Máy của người đấm bốc một trong sáu đòn rồi báo bằng tin `{k:'hon',c:số đòn}`: 0 văng 3 thước, 1 xỉu liền, 2 sét đánh, 3 sách IELTS rơi, 4 thành gà 10 giây, 5 bong bóng. Văng và xỉu ra nhiều hơn, không ra hai lần liền cùng một đòn. Xong đòn thì Thầy nói "Sao con dám hỗn với Thầy!". Thầy không bao giờ gục, không bị xoay hay văng. `me.lk` là 1 trong lúc bị phạt: không đi, máy quay nhìn từ bên hông.
- Dựng lại lõi thì `go.sh` đã gọi `lab/chuong/khu_patch.py`, `lab/dam/patch.py`, `lab/chuong/build.py` ở cuối.
- **Khung nói** (`js/speak.js`): ô nói chỉ đúng phím micro của từng máy. Trên Mac, lần đầu nhấn F5 máy hỏi bật Dictation và lấy mất con trỏ; khung nói báo bấm Enable rồi nhấn lại. Nút micro chỉ xanh khi chữ thật sự đang vào.

## Rung Chuông Vàng bản nhẹ (đêm 25/12/2026)

- Cửa phòng 17 giờ mở `js/chuong.js` (dựng từ `lab/chuong/nhanh`, chạy `build.py`), không dựng sân 3D nữa. Sân 3D cũ (`js/class3d-bell.js`) vẫn còn, chỉ dùng khi tệp mới không tải được.
- Vì sao: 6 trong 13 máy của lớp không được cấp phòng chung nên tin đi đường sổ `here` rất chậm; mỗi máy lại tự đếm giờ và dựng hơn 300 nghìn tam giác.
- Máy Thầy là màn TV và là máy duy nhất ghi `c3d/bell` (khoảng 20 lần một trận). Học sinh chỉ nghe dòng đó và ghi `chuong/<id>` của mình (khoảng 12 lần).
- Lịch cả trận tính sẵn (`plan`), mọi máy tự biết đang ở câu nào từ giờ chung. Cho nhanh, dừng, chạy tiếp là thêm một dòng vào `K`.
- Giờ chung: `acquire()` trên `chuonggio/<id>` trả giờ của máy chủ. Không có thì so với giờ trong tin của Thầy.
- Máy không nghe được tin trực tiếp thì tự hỏi lại. Vào trễ, rớt mạng, tải lại trang đều về đúng câu đang chạy.
- Luật điểm, hộp bí ẩn, phần thưởng giữ như bản 3D.

## Chiêu chọc nhau (25/12/2026)

- Nằm trong `lab/ko/ko.js` (chép sang `js/class3d-ko.js`), từ chỗ `const SK=[`. Không đụng `js/class3d.js`. Mọi lời gọi đi qua `safe()`: lỗi thì chỉ phần Chiêu tự tắt, Đấm và phần còn lại chạy như cũ.
- Tin `{k:'sk',to,c}` là ra chiêu, `{k:'sr',to,c}` là bị đỡ nên dội về. Trang mở từ trước (bản cũ) nhận tin này thì bỏ qua.
- Chống spam: sức 100 hồi 2,5 mỗi giây (nhớ trong sessionStorage), thời gian chờ từng chiêu, nghỉ 1,5 giây giữa hai chiêu, người trúng miễn 5 giây, chọc một bạn quá 4 lần trong 1 phút thì tha bạn 30 giây.
- Mua ở Cửa hàng: mỗi chiêu 500 XP một lần, dòng sổ `buy_c<số>`, bảng `CHL` và `I8_CHIEU` trong `js/daily-tasks.js` (thứ tự phải trùng `SK`). Trưng ở gian Skill của cửa hàng (`lab/shop/src/4-chieu.js`). Thầy có sẵn cả 12.
- Chỉ ở nơi có nốc ao (`PLAY`). Đang học, mở bảng, ngồi, PK thì không trúng.
- Mất XP: `I8_KOX.lose` trong `js/daily-tasks.js`, dòng sổ `guc_ngay` (dùng `cost` như PK). Trong 10 phút: gục lần 2 và 3 mất 1, từ lần 4 mất 2, một ngày tối đa 6, không âm, Thầy đánh thì không trừ.

## Khu Đóng vai đời thật và nhà hàng bản 2 (25/12/2026)

- **Khu**: danh sách nơi nằm trong `vai.l` ở `js/world-boot.js` (Nhà hàng 14, Phòng khám 18, Phòng Food, Siêu thị sắp mở). Dựng xong nơi mới thì bỏ `soon`, thêm `rm`. Thẻ có hình vẽ ở `PICV` trong `js/class3d-school.js`.
- **Ca thật** `js/class3d-that.js`, sửa thẳng tệp này. Ba vai: phục vụ, đầu bếp, quầy nước. Vai trống thì máy đóng: Thầy Dài đứng bếp, Mia chạy bàn (`mWait`) và pha nước. Bốn mức ở bảng `LV`.
- **Chơi chung** không cần máy chủ: mỗi máy gửi cả bảng khách qua `K.mesh` (thẻ `h`, `k:'nh'`, dưới 1 KB). Mỗi khách một dòng, đổi gì thì tăng số `r` của dòng đó, máy khác thấy số lớn hơn thì chép (`merge`, `dec`, `look`). Người vào sớm nhất còn ở lại lo đồng hồ (`T.boss`). Bạn rời đi giữa chừng thì `crew()` trả việc dở cho người khác hoặc cho máy. Tối đa 2 phục vụ, 1 bếp, 1 quầy nước.
- **Lời và tiếng**: `lab/cafe/that.py` → `gen_that.py thu`, `gen_that.py dong` → `build_that.py` → `js/shift-talk.js` và `audio/cafe/that1..3.mp3`. Ba tệp này gom gần 1.000 câu; web cắt đúng câu cần đọc theo khung mp3 (120 byte một khung 24 ms, `clip` trong `lab/cafe/cafe.js`). Đừng giải mã cả gói: 10 phút tiếng tốn 100 MB bộ nhớ, điện thoại im luôn.
- **Câu mẫu trên màn hình phải trùng từng chữ với tiếng đã thu** (`sayT` ghép từ `D.SAY`).
- **Bếp trưởng máy tên Thầy Dài** (Thầy Long đặt). Cách xưng hô thầy và em ở `lab/cafe/xung.py`, chỉ đổi phần nghĩa tiếng Việt.
- **Nghe tự động** (`AU` trong `js/speak.js`): dùng `SpeechRecognition` của trình duyệt, cần khai báo quyền `speech` và `window.I8_SPEECH=1`. Hiện chỉ bật ở bản xem thử. Trong app Claude không có quyền này. Muốn bật ở web lớp phải thử trước với một học sinh được mời từ ngoài.
- **Giới hạn của trang**: 512 tệp và 256 MB. Nhớ đếm trước khi thêm tệp tiếng mới.

## Bộ riêng của Thầy Long: Chí Tôn Ánh Sáng (số 90)

Nguồn ở `lab/long/long.js`, `python3 lab/long/patch.py` chép thành `js/class3d-long.js` (sửa ở nguồn, đừng sửa bản chép). `js/class3d-boot.js` nạp tệp này trước `js/class3d.js`; thiếu tệp thì Thầy mặc bộ 7 và đi bộ như thường.

- **Chỉ Thầy có.** Bộ này không nằm trong `SK` nên cửa hàng, giải Chuông Vàng và tủ đồ học sinh không thấy nó. Máy nào thấy người có cờ Thầy (`o:1`) thì tự mặc bộ 90 cho người đó; học sinh gửi số 90 thì bị đổi về bộ 0. Tin của Thầy vẫn gửi số bộ cũ trong `l[0]` cho máy chưa tải lại.
- **Mặc định mặc bộ 90, đổi được** (từ 26/12/2026): Thầy chọn bộ khác trong tủ đồ hay cửa hàng thì nhớ ở `i8-tl-skin` (`tlS`, `tlSet`), gửi cho máy khác bằng `ts`. Mặc bộ 60 đến 64 thì đi theo `SIG.HR`, bộ khác thì vẫn bay như thường.
- **Hiện ra** (`SIG.TL.arrive`): cột sáng, Thầy giáng xuống, bung sáu cánh, màn hình lóe một lần. Trong 40 giây chỉ có một lần đầy đủ, các lần sau là bản ngắn. Máy bật giảm chuyển động thì lóe nhẹ.
- **Bay** (`SIG.TL.fly`): giữ Space hoặc nút Bay lên, giữ C hoặc nút Bay xuống, thả tay thì lơ lửng. Độ cao gửi bằng `y` trong tin. Ngoài đảo cao nhất 11, trong phòng theo trần (`lim`). Đang mở bảng, ngồi hay thi thì không bay. Bay quá 1,4 thì không ai đấm tới. Qua mái nhà: `bound` trong `js/class3d-world.js`.
- **Đừng cho bộ khác** dùng lại sáu cánh, cột sáng, lóe màn hình hay bay: Thầy muốn chỉ mình Thầy có.

## Nhà hàng: bấm thẳng vào đồ vật (25/12/2026)

- **Lấy đồ trong tủ, giỏ, ngăn kéo, kệ, quầy đồ dùng**: bấm vào chính món đồ hay vào nhãn đều được (`under()` trong `js/class3d-that.js`). Trước đó chỉ có nhãn nhỏ là bấm được.
- **Đang trong ca**: bấm vào tủ, bếp, khay món, quầy nước, máy tính tiền, bàn, khách thì nhân vật tự đi vòng bàn ghế tới nơi rồi làm (`tap()`, `route()`, `walk()`), y như bấm nút vàng. Bấm phím đi hoặc cần gạt thì dừng. Chưa có phiếu món mà bấm vào bếp thì hiện câu nhắc.
- `C.veil` (js/class3d-cafe.js): hàm cho biết ai phải tạm giấu vì đứng chắn trước mắt khi nhìn gần. Thầy Dài đứng chờ ở x = 2, không che tủ nào.
- Trong bếp máy quay lùi ra ngoài quầy (`lim`, `KTOP`) để thấy cả dãy tủ.
- Thầy Long đang làm việc trong quán: trên máy của Thầy vành sáng tắt, cánh khép nhỏ (`lam` trong `lab/long/long.js`); người khác vẫn thấy đủ.

## Có mặt theo thời gian thực và bảng học sinh của Thầy (25/12/2026)

- **Một đường nối duy nhất**: `window.I8_LINE` trong `js/class3d-boot.js` bọc quanh `claude.use('room')`. Phòng chung trả lời chậm bao lâu cũng đợi, chưa nối thì giữ tin mới nhất rồi gửi khi nối được. Đừng gọi thẳng `claude.use('room')` ở chỗ khác.
- **Luật của phòng chung thật**: tin gửi được **gộp** vào tin cũ theo từng mục, muốn xóa mục nào phải gửi `null` cho mục đó (`y`, `x`, `b`, `h`); gửi `null` cả gói bị từ chối, rời lớp thì gửi `{v:0}`. Gói đã gộp tối đa 4 KB: đi lại khoảng 0,25 KB, đấu trường đủ 16 người khoảng 2,6 KB.
- **Mở cửa sổ khác không bị coi là rời lớp**: gửi `aw:1`, mọi người vẫn thấy và có chữ "đang mở cửa sổ khác".
- **Cùng tài khoản ở hai máy** (`twins`): thấy máy kia với tên kèm "(máy khác)", không đấm, không đấu.
- **Đi lại mượt**: `pin()` xếp vị trí theo giờ của máy gửi (`c`), `track()` vẽ chậm lại 140 đến 420 ms tùy mạng. Đừng đặt thẳng `p.x` của bạn khác.
- **Bảng "em đang online"**: `js/class3d-roll.js`, chỉ tải khi `A.me.owner`. Máy học sinh không tải tệp này và `folk` ở máy học sinh luôn rỗng. Bảng thấy cả hai khu và mọi phòng; bấm tên thì `visit()` đưa Thầy tới cạnh em. Em ở phòng riêng (`r:10`) hoặc trang kiểu cũ (`g:1`) thì chỉ báo, không tới được.
- **Thử**: `lab/on/` (phòng giả lập đúng luật ở `phong.js` và `phong_relay.py`; `on2.py` năm trường hợp hay mất nhau, `on4.py` bảng của Thầy, `on5.py` độ mượt, `on6.py` đông người). Tệp `phong*.js` không đưa lên web lớp.
- **Bảng ghép ba nguồn** (`everyone()` trong `js/class3d-roll.js`): tin có mặt; máy có trong phòng chung nhưng chưa gửi tin; và sổ giờ học `room/{id}` (`I8_ROOMLIST`), nơi máy em tự ghi mỗi phút. Em nào có ở một nguồn là phải hiện. Ngày 25/12 bảng chỉ dùng nguồn đầu nên báo không có ai trong khi ba em đang học.
- **Tự khám bệnh**: máy nào cũng ghi `w3` vào `room/{id}` (`I8_WHERE` ở `js/class3d-boot.js`): `s` là tình trạng nối phòng chung (`on`, `wait`, `off`, `dead`), `n` số máy nó thấy, `e` mã lỗi. Không có `w3` nghĩa là máy đó còn giữ bản cũ. Muốn biết vì sao hai người không thấy nhau thì đọc sổ này trước.
- Khi thử phải thử cả lúc đứng ở cổng chọn khu (`on9.py cong`), đừng để `seed.js` bỏ qua cổng.

## Nhà hàng: 27 món và danh sách kéo (25/12/2026, chiều)

- **Thêm món**: `lab/cafe/mon.py` (tên, giá, câu kể, nguyên liệu, khách nào thích) → `gen_that.py thu`, `gen_that.py dong`, `build_that.py`. Hình món nằm ở khối `NEWF`, cách nấu ở `R2` trong `js/class3d-that.js`. Bảng thực đơn treo tường: `BOARD` trong `js/cafe-data.js`.
- **Chọn đồ** bằng `shelf()`: danh sách kéo lên kéo xuống, chia nhóm. Dùng cho tủ lạnh, tủ, kệ, đồ dùng, quầy nước.
- **Điện thoại**: `eye()` đặt máy quay bao quát khi đứng trong bếp và quầy nước; `quick()` là hàng nút đi thẳng tới chỗ có việc.
- **Gộp tệp** để không quá 512 tệp: `hom-nay` nằm trong `js/theo-doi.js`; `thong-ke-trang` nằm trong `js/lich-su.js`; `arc-app2` nằm trong `js/arc-app.js`; `arc-draw`, `arc-app4` nằm trong `js/arc-app3.js`. Web đang có 510 tệp, 251 MB (giới hạn 512 tệp, 256 MB).
- **Hai đường thời gian thực** (`I8_LINE` trong `js/class3d-boot.js`). Sổ thật ngày 25/12 cho thấy nền tảng không cấp phòng chung cho học sinh (`use('room')` trả về null, mã `khong-co-phong`), chỉ máy Thầy có. Máy nào không có phòng chung thì ghi chỗ đứng vào sổ `here/{id}`, kèm bước chân `tr`; máy khác thấy vậy thì cũng ghi để hai bên thấy nhau, và phát lại bước chân nên vẫn đi mượt, chậm khoảng 1 đến 2 giây. Cả lớp đều có phòng chung thì không ghi lượt nào.
- Nhịp ghi: có người cần xem ở cùng phòng thì khoảng 1 giây (đông thì thưa ra), không có thì 4 giây, đứng yên thì 25 giây. Gặp `resource_exhausted` thì nghỉ 20 giây để không giành hạn mức với việc lưu bài.
- Thử: `on11.py cong|nhin|hai|vua` (bảng, hai em đều không có phòng, rớt mạng), `on13.py` (Chuông Vàng), `on14.py` (PK), `on5.py 40 60 so` (độ mượt). Chạy từng cái một, bốn trình duyệt một lúc thì số đo sai.

## Đài quan sát, Lớp mất gốc, bài chớp nhoáng (26/12/2026)

- **Đài quan sát** (`js/quan-sat.js`, nhà `DQ` trong `js/class3d-world.js`): chỉ có trên máy Thầy. Số trận PK thật = hợp của sổ XP `pk_*`, `pk_sum.ids` và `pk/{trận}-{uid}`; đừng đếm một nguồn.
- **Lớp mất gốc** thay Lớp 9: nội dung là tệp chữ trong `lab/mg/*.txt`, `lab/mg/web.py` ghép thành `js/mg-data.js`; giọng đọc `lab/mg/tieng.py` ghép thành `audio/mg/*.mp3`, mốc giờ ở `lab/mg/tieng.json`. Sửa chữ thì chạy lại cả hai. Ứng dụng: `js/mg-app.js` (`I8_MG.open('home'|'g'|'r'|'l'|'v'|'i')`). Khóa cũ vẫn là `g9` để không mất dữ liệu của học sinh đang học.
- **XP dồn** (`I8_LED.add` trong `js/daily-tasks.js`): mỗi ngày một dòng cho mã `mg` và `mgi`, vì sổ chỉ chứa 25.000 mục.
- **Chớp nhoáng** (IELTS): 10 dạng, nằm chung trong `mg-app.js`, nội dung `lab/mg/ielts.txt`, trần 150 XP một ngày.
- **Lớp phủ mới** phải có tên trong danh sách được hiện `html.c3d-on body>*:not(...)` và trong `cover()` ở `js/class3d-boot.js`, nếu không thì bị cảnh 3D che.
- **Camera dạy từ** là trang riêng của Thầy, nguồn ở `lab/camera/`, không nằm trong web lớp vì web lớp không được xin quyền camera.

## Skin 60 đến 64 (Siêu Anh Hùng Làng Mình), lên web 26/12
Nguồn: `lab/3d/src/skin11.js`; vá vào web bằng `lab/skin11/patch.py`; ảnh nhỏ bằng `lab/skin11/anh-nho.py`.
Cách di chuyển riêng nằm ở `SIG.HR`, chỉ chạy khi `HR.on(me)` (đang mặc 60 đến 64), nên skin cũ và thầy đi y như trước.
Không skin nào trong nhóm này bay tự do: bay tự do chỉ dành cho thầy (skin 90).

## Lớp phủ mở lúc đang ở 3D
Lúc có `html.c3d-on`, mọi thứ gắn vào `body` đều bị giấu, trừ danh sách trong `js/class3d-boot.js` (dòng `html.c3d-on body>*:not(...)`). Làm bảng mới gắn vào `body` thì phải thêm vào danh sách đó. Chuông Vàng bản nhẹ (`#cnHost`, `.cn-bar`) từng bị giấu vì quên bước này. Thử bằng `lab/thu/hai5.py`: Thầy và học sinh cùng một phòng giả.

## Dung lượng web (26/12/2026)
- Bốn bài nghe tuần (`audio/cam*.mp3`) chỉ có trên web, không để trong kho (kho công khai). Bản hiện tại: 48 kbps, 24 kHz, một kênh, không có thẻ Xing.
- Nghe chép chính tả cả 4 tuần phát từ chính bản đó; `data-t0`, `data-t1` là giây của bản gốc. Đừng cắt tệp riêng nữa.
- `js/gop-*.js` là các tệp nhỏ gộp lại, sửa thẳng trong đó.

## Chống giật khi đông người, nhiều skin, nhiều chiêu (26/12/2026)
- Giật không phải do hiệu ứng nặng (10 skin nặng nhất cùng ra chiêu: khoảng 1 ms tính toán một khung) mà do lần đầu một skin hay chiêu hiện ra máy phải dựng mẫu tô màu ngay giữa lúc vẽ.
- `prep`, `veil` (`js/class3d.js`): bạn mới hay skin mới thì dựng mẫu ở nền, chờ card đồ họa báo xong mới hiện (chậm nhất 2,5 giây). Mẫu đã dựng thì giữ luôn.
- `prepIdle` + `warm` (`lab/ko/ko.js`): đồ của mọi chiêu dựng sẵn lúc rảnh. Thêm chiêu mới có vật liệu mới thì thêm vào `warm`.
- `onPeers`: nhiều bạn vào cùng lúc thì mỗi lượt chỉ dựng một bạn.
- Máy yếu (`fpsK`, `LOD.lv`): dưới 30 khung một giây kéo dài thì giảm dần hiệu ứng, độ nét, số bạn vẽ 3D thật, bóng đổ vẽ ba khung một lần.
- Thử: `lab/thu/tai3.py` (đếm mẫu bị dựng lúc đang vẽ), `ben.py` (vào cùng lúc, chơi lâu, máy yếu), `yeu.py` (hình ở mức nhẹ).
- **Đo độ mượt thật**: `fpsK` gọi `I8_MAY.nhan` (`js/theo-doi.js`), số nằm ở `dung/{u}.m`, gửi kèm lượt ghi có sẵn (không ghi thêm lượt). Thầy xem ở Đài quan sát, `may()` và `mayLop()` trong `js/quan-sat.js`. Giật: từ 30% thời gian dưới 24 khung một giây hoặc từ 20 lần khựng mỗi 10 phút.

## Bộ 65 Ma Vương Nhật Thực (28/12/2026)
- Mã nguồn ở `lab/skin12/skin12.js`, ghép vào web bằng `python3 lab/skin12/patch.py` (chạy lại nhiều lần không sao). Xem riêng: `lab/skin12/build.py`.
- Phím Space: Độn thổ (`HR.jump` nhánh 65). Vụt tới khoảng 5 m bằng `HR.step` nên không xuyên tường, bàn; nghỉ 1,2 giây; đang ngồi thì không dùng được. Máy bạn tự nhận ra qua tốc độ, không gửi thêm dữ liệu.
- Q: Đêm Vĩnh Hằng. Ảnh nhỏ ở ô cột 5, hàng 6 của `img/c3d-thumbs.webp`.

## Cửa hàng mới (28/12/2026)

- Nguồn ở `lab/shop/src/` (7 tệp), ghép bằng `sh lab/shop/ghep.sh` thành `js/class3d-shop.js`. Đừng sửa thẳng tệp ghép.
- Vào cửa là sảnh. Thẳng là Skin, trái là Skill, phải là Animal. Ba nút dưới màn hình (Skin, Skill, Animal) đưa tới thẳng gian đó.
- **Thêm skin mới:** chỉ cần thêm vào `SP` và `GROUPS` trong `js/daily-tasks.js` như trước giờ. Bộ mới tự lên bục trống của bộ sưu tập đó, bộ sưu tập mới tự có kệ riêng, gian hàng tự dài ra, và cuối mỗi dãy luôn còn ít nhất 5 bục "Sắp có". Đã thử thật với bộ 65. Màu kệ của bộ sưu tập mới đặt ở `HUE` (`1-mat-bang.js`), không đặt thì lấy một trong bốn màu sẵn.
- **Thêm chiêu mới:** thêm vào `CHL`. Tự lên bục trống ở gian Skill. Chưa vẽ mẫu trong `ART` (`4-chieu.js`) thì hiện hộp quà.
- Ảnh đứng xa của mọi bộ nằm chung một tấm `img/skins/skins.webp` (8 ô một hàng, thứ tự theo `IDS` trong `3-skin.js`). Bộ chưa có trong `IDS` thì máy tự chụp lúc vào cửa hàng, vẫn đúng, chỉ tốn vài phần trăm giây mỗi bộ. Lại gần thì đổi sang mẫu 3D thật (máy tính 9 bộ, điện thoại 3 bộ).
- Bộ 7, 40 và 90 không bao giờ lên kệ. Bộ 90 là của riêng Thầy.
- "Xem thử chiêu" chạy đúng hiệu ứng của `js/class3d-ko.js` trên một người mẫu, không đụng tới bạn nào trong phòng.
- Máy quay trong gian Skin chỉ đi trên lối đi (`CAMB`), còn mắt nhìn và ngón tay bấm tới được cả hai hàng kệ (`SEEB`). Đừng gộp hai cái: gộp lại là hàng sau bấm không ăn.

## Skin 61 Thạch Sùng bám mọi tường, mọi trần (28/12/2026)
- Mã: `lab/skin11/bam.js` và `lab/skin11/bam.py` (chạy lại nhiều lần không sao). Chạy sau `lab/skin11/patch.py`.
- `VX` đọc hình thật của phòng thành lưới ô 25 cm, tối đa 3 ms mỗi khung hình, chỉ khi có người mặc bộ 61. Phòng mới làm sau này tự bám được, không phải khai báo gì.
- Trong nhà thì treo ngược ở đúng mặt trần, gặp dầm hoặc cửa vòm thì bò xuống rồi bò lên. Ngoài trời (đảo, phố, núi) không có trần, chỉ leo tường và lên mái.
- Kệ, bàn: leo tới nóc và đứng được trên nóc. Skin khác đi y như cũ.
- Thử: `lab/skin11/thu-bam.py <khu 0..2> "[số phòng]" <số lượt>`.

## Mười bộ siêu anh hùng 66 đến 75 và màn hình quảng cáo (lên web lớp 28/12/2026)
- Nguồn ở `lab/skin13/` (a-do, b-do: đồ mặc; c-hieu: hiệu ứng sau lưng và Q; d-ky: Space; e-vat: vật chung cả lớp như búa, cổng, cầu; f-san: chiêu lên sân; g-qc: màn hình quảng cáo). Ghép bằng `python3 lab/skin13/gop.py` thành `js/class3d-hero.js`, đừng sửa tệp ghép.
- `python3 lab/skin13/cua-hang.py` đưa 10 bộ vào cửa hàng, tủ đồ, bảng xếp hạng, bản nhẹ (giá 3.000 XP, nhóm `sa`). Thêm bộ mới nữa thì nâng số 75 ở `js/daily-tasks.js`, `js/room-desks.js`, `js/room3d-bridge.js`.
- Phím R: chiêu lên bạn. Ai đang ngồi, đang học hoặc đang ngất thì không dính.
- Máy nào thấy chiêu cũng tự diễn cảnh bạn bị trúng ngay (`trung`, `xaRun` trong `d-ky.js`), không đợi máy bạn báo về. Trước 29/12/2026 phải đợi, mà học sinh đi đường sổ nên trễ vài giây, Thầy ném người mà không thấy gì. Diễn xong thì đứng chờ tin thật tối đa 6 giây rồi trôi về chỗ thật. Thử: hai trình duyệt, cả đường phòng chung lẫn đường sổ.
- Ảnh nhỏ: `img/c3d-thumbs.webp` nay 10 cột, 8 hàng; ảnh kệ `img/skins/skins.webp` nay 8 cột, 10 hàng.
- Màn hình quảng cáo ở x 12.4, z -1.7 trên đảo; dời sang phải thì che biển Hải đăng. Không chiếu bộ 7, 40, 90. Thiếu tệp hero thì web vẫn chạy, chỉ không có 10 bộ và màn hình.
