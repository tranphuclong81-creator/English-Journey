# Võ đài PK (phòng học 3D)

Hai bạn bước qua cổng đá, đi trong hư không, võ đài ghép lại quanh họ rồi đấu câu hỏi. Mỗi bên đặt cược XP như nhau, người thắng lấy phần cược của người thua.

- `src/`: mã của `js/class3d-pk.js`. Ghép bằng `lab/3d/src/food_patch.py` (chạy `go.sh`). Dùng chung `setkit.js`, `actkit.js`, `doll.js` với rạp phim.
  - `set.js` trời, vân đá · `arena.js` võ đài, khán đài · `board.js` bảng, hũ xu · `gate.js` cổng · `act.js` võ sĩ, 8 kiểu đòn · `intro.js` màn vào trận · `cam.js` máy quay · `draw.js` chữ trên bảng · `sound.js` · `ui.js` · `duel.js` luật và vòng đấu · `open.js` bảng thách đấu.
- `bank.py`: 361 câu hỏi (323 từ vựng tuần 1, 2; 38 câu Listening, Reading, Writing, Speaking). Sửa câu hỏi ở đây rồi chạy `pack.py`.
- `sfx.py` tiếng động và nhạc trận tự tổng hợp. `voice.py`, `words2.py` giọng Kokoro. `pack.py` gom ra `audio/play/pk-*.mp3` và `js/pk-data.js`.
- `tests/`: `u1.py`, `u2.py` chụp từng bước; `sim.py` đấu ngẫu nhiên dò lỗi; `live.py` bấm thật trên trang xem thử; `cap.py`, `mix.py` quay phim.

Nút PK chỉ hiện khi trang ngoài truyền `A.pk` (`pkKit` trong `js/class3d-boot.js`). Web lớp đã bật từ 24/12/2026.

Luật bản mẫu: 10 câu, 100 máu. Đúng: 12 đến 20 sát thương theo tốc độ. Cả hai cùng đúng: hai đòn chạm nhau, ai nhanh hơn gây 8. Đúng 3 câu liền: chiêu riêng của bộ đang mặc, thêm 10 (8 nếu cùng đúng). Bằng máu sau 10 câu: tối đa 3 câu phụ, vẫn bằng thì trả lại XP.

## Xem trận (`src/watch.js`)

- Trận xem được là trận có hai bạn thật cùng mã trận, ít nhất một bạn gửi `Q`. Chủ trận (`h: 1`) luôn đứng bên trái, vì bằng giờ nhau thì chủ trận được tính nhanh hơn.
- `D.see` có mặt là đang xem: không có bàn phím, không gửi câu trả lời, bấm vào một ô chỉ là đoán thử (`seeGuess`), tên hiện của cả hai bạn thay cho "Em" (`whoN`).
- `blow()` trong `duel.js` là luật ra đòn dùng chung cho người đấu, người xem và lúc tính lại máu khi vào giữa trận (`seeSum`). Sửa luật thì chỉ sửa ở đó.
- Vào giữa trận thì bắt đầu từ câu đang hỏi; máy chậm hơn hai câu thì nhảy tới (`seeSkip`).
- Đang xem mà có bạn mời PK thì vẫn nhận được; bấm OK là thôi xem và vào trận.
