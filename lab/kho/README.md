# Đường lên đỉnh 100 bài (50 Reading, 50 Listening)

Một nguồn dữ liệu (các tệp `.py` ở đây) sinh ra cả PDF cho thầy và bài trên web.

- `r1.py` `r2.py` `r3.py`: 8 bài đọc và 50 bài Reading. `l1.py` `l2.py` `l3.py`: 8 bài nghe, 40 bài theo băng và 10 bài rèn tai.
- `meta.py`: tên dạng bài, XP, nhiệm vụ ngày, tuần, trại, huy hiệu. `words.py`: từ nên biết trước.
- `check.py`: kiểm mọi đáp án có bằng chứng trong bài. Chạy lại sau mỗi lần sửa đề.
- `mk.py`: dựng PDF. `web.py`: xuất `js/kho-index.js` và `js/kho-data.js`.
- `gen_kho.py`: thu giọng (Kokoro), nghe lại bằng Whisper, ghi `audio/kho/*.mp3` và mốc thời gian từng câu.
- `web/`: bản gốc của `js/kho-app.js` (màn hình làm bài), `js/kho-quests.js` (nhiệm vụ, bảng nhiệm vụ), `css/kho.css`.
- `t2.py`: máy làm thử cả 100 bài, đúng và sai. `t3.py`: thử cộng XP. `t4.py`: thử trong lớp 3D. `t6.py`: chụp từng dạng bài.

Mã XP trong sổ: `k_R05` xong bài, `kx_R05` trọn điểm lần đầu, `kd_*` ngày, `kw_*` tuần, `kc_*` trại, `ks_*` trọn bộ, `kb_*` huy hiệu.
