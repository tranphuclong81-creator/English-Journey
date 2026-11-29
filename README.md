# English Journey (Mountain IELTS)

Mã nguồn các module của web lớp IELTS (artifact "IELTS" trên claude.ai).

- `src/wx/` Writing → Process: engine hoạt hình (`game.js`, `art*.js`, `css*.js`), dữ liệu bài (`rain.js`, `bamboo.js`, weather trong `game.js`), `brick.html`, build bằng `build.py` / `buildlesson.py`.
- `src/lk/` Listening tuần 1 (Cam 20 Test 1): `lp.js` là bản đang dùng (Practice → Listening).
- `src/fc/`, `ach/`, `game/`, `heart/`, `hport/`, `leg/`, `sk/`: các module khác.

Chưa có trong repo: audio và video (quá nặng). `index.html` là bản chính của web.
- Grammar Practice (Practice → Writing → tab "Grammar Practice"): `js/grammar-practice.js` (giao diện, lưu tiến độ theo học sinh tại `books/<id>/gramprac/state`), `js/gp-grader.js` (bộ chấm), `js/gp-bank.js` (ngân hàng câu, file sinh ra). Nguồn câu hỏi + test tự động ở `src/gp/` (`node test.js` kiểm tra, `node build.js` sinh `js/gp-bank.js`). XP qua `window.I8_XPAWARD` (js/daily-tasks.js), mã `pgram_<id câu>`.
