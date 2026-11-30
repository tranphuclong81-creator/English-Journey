# English Journey (Mountain IELTS)

Mã nguồn các module của web lớp IELTS (artifact "IELTS" trên claude.ai).

- `src/wx/` Writing → Process: engine hoạt hình (`game.js`, `art*.js`, `css*.js`), dữ liệu bài (`rain.js`, `bamboo.js`, weather trong `game.js`), `brick.html`, build bằng `build.py` / `buildlesson.py`.
- `src/lk/` Listening tuần 1 (Cam 20 Test 1): `lp.js` là bản đang dùng (Practice → Listening).
- `src/fc/`, `ach/`, `game/`, `heart/`, `hport/`, `leg/`, `sk/`: các module khác.

Chưa có trong repo: audio và video (quá nặng). `index.html` là bản chính của web.
- Grammar Practice (Practice → Writing → tab "Grammar Practice"): `js/grammar-practice.js` (giao diện, lưu tiến độ theo học sinh tại `books/<id>/gramprac/state`), `js/gp-grader.js` (bộ chấm), `js/gp-bank.js` (ngân hàng câu, file sinh ra). Nguồn câu hỏi + test tự động ở `src/gp/` (`node test.js` kiểm tra, `node build.js` sinh `js/gp-bank.js`). XP qua `window.I8_XPAWARD` (js/daily-tasks.js), mã `pgram_<id câu>`.

## Practice → Writing: tương tác vật lý (wx/phys-*.js)
- `wx/phys-core.js`: bộ công cụ `window.PHYS` (kéo-thả, thanh trượt, giữ nút, tween, trọng lực/nảy).
- `wx/phys-weather.js`, `wx/phys-rain.js`, `wx/phys-bamboo.js`: thay các bước của 3 bài weather / rain-shadow / bamboo bằng cảnh tương tác.
- Cơ chế `act`: mỗi bước có `s.act = function(api){...}` (api: svg, ctl, quiet, msg, finish, track); `quiet=true` vẽ trạng thái cuối khi xem lại.
- Bài brick giữ nguyên.

## Tự chấm bài Writing (wx/self-check.js)
Thay nút "Sao chép bài" bằng **Tự chấm bài**: (1) nội dung so với hình (các ý/bước, thứ tự, mở bài, overview, từ nối, bị động) và (2) ngữ pháp, dùng `GPG.generic` của `js/gp-grader.js` + vài lỗi riêng của bài process. Chạy offline. Áp dụng cho weather, rain, bamboo (qua `wxMount` opts.selfCheck) và brick (`wx/brick.html`).


## Bài 5 · Sốt cà chua (ketchup)
- `wx/ketchup.js` (bước 1–5 + dữ liệu), `wx/ketchup2.js` (6–10), `wx/ketchup3.js` (11–15 + bước ghép thứ tự); dùng `window.KTU` (tiện ích vẽ chai, xe, vật rơi có trọng lực).
- Hình đề `wx/img/process-ketchup.jpg` hiển thị cuối trang viết (`imgBottom:true`).
- Tự chấm: `LES.ketchup` trong `wx/self-check.js` (15 ý, tối thiểu 6 câu bị động).

## Bài 6 · Trạm thủy điện (hydro)
- `wx/hydro.js` (cấu hình, bộ vẽ chung `window.HYU`, giai đoạn 1–5), `wx/hydro2.js` (giai đoạn 6–9 + bước ghép thứ tự). Hình đề `wx/img/process-hydro.jpg` ở cuối trang viết.
- Tự chấm: `LES.hydro` trong `wx/self-check.js` (9 ý, `first:true` = xét thứ tự theo lần nhắc đầu tiên).

## Bài 7 · Sản xuất dầu dừa (coconut)
- `wx/coconut.js` (cấu hình, bộ vẽ chung `window.CNU`, giai đoạn 1–6: hái, bóc vỏ, nạo, cân, phơi, ép), `wx/coconut2.js` (giai đoạn 7–11: hứng dầu, đun lắng cặn, lọc, đóng nắp, vận chuyển + bước ghép thứ tự). Hình đề `wx/img/process-coconut.jpg` ở cuối trang viết.
- Tự chấm: `LES.coconut` trong `wx/self-check.js` (11 ý, thứ tự theo lần nhắc cuối của ý đầu).

## Viết body Task 2 (Practice → Writing → tab "📝 Viết body Task 2")
- `js/body-bank.js` (40 đề, mỗi chủ đề 4 đề: đoạn body tiếng Việt 5 câu theo khung What–Why–How–Example–Result, mỗi câu 1 ý bắt buộc + từ vựng + bài mẫu), `js/body-rules.js` (bộ kiểm lỗi bổ sung theo danh sách danh từ đếm được, đã thử 890 câu đúng: 0 bắt oan), `js/body-practice.js` (giao diện, chấm, random không lặp đến khi hết đề).
- Đạt khi: ≥50 từ, ≥4 câu, ≥4/5 ý, 0 lỗi ngữ pháp; khung W-W-H-E-R chỉ hiện gợi ý (từ nối because / for example / as a result…) (bộ chấm chung của Grammar Practice + body-rules). Đạt được +8 XP/đề/ngày và tính vào nhiệm vụ "viết & tự chấm". Thêm đề: thêm phần tử vào `window.BODY_BANK`, chạy kiểm tra bài mẫu (0 lỗi, đủ ý).
- Tab con thêm qua `window.GP_ADDTAB(id,label,host,onShow)` trong `js/grammar-practice.js`.

## Từ vựng: Phần 2 tự chấm
- `js/weekly-vocab.js`: nút "Nộp & tự chấm" chấm từng câu dịch (từ gợi ý, ý chính so với đáp án, ngữ pháp bằng `WXCHK._grammar`), lỗi ngữ pháp có nút tắt sang Grammar Practice (`GP_JUMP`). Bài vẫn được lưu nếu đã đăng nhập.

## Nhiệm vụ phụ XP (hệ thống) + biển báo XP
- `js/daily-tasks.js` → `sysQuests()` có thêm: `rl` (Reading+Listening, 30 XP), `vx`/`vt` (bài tập từ vựng, 25/20), `gp10`/`gp25` (Grammar Practice, 25/40), `wl` (xong 1 bài Writing tương tác, 20), `ws1`/`ws3` (viết & tự chấm 1/3 bài, 25/50). Tự trao qua `award('q_s_<id>')`, mỗi nhiệm vụ một lần mỗi ngày.
- Sự kiện `i8:sysact`: `gpq` (grammar-practice.js), `vocabex` (weekly-vocab.js), `wlesson` (weather.js, khi hiện màn hoàn thành), `wself` (self-check.js, ≥100 từ và ≥50% ý), `practice` có thêm `t:'r'|'l'`.
- `js/xp-hints.js`: khung "🎁 … để nhận XP" ở bài tập từ vựng và ở Practice (Reading/Listening/Writing/Grammar Practice), đọc tiến độ từ `window.I8_SYSQ()`.


## Tự chấm Writing Task 1 — chống bắt oan (30/11)
- Tách câu: xuống dòng giữa câu (dòng sau bắt đầu chữ thường/số, hoặc dòng trước kết thúc bằng , ; : hay từ nối) được nối lại; không cắt sau viết tắt (e.g., i.e., U.S., Dr.…); chỉ cắt trước chữ hoa/ngoặc kép; tiêu đề ngắn không dấu chấm và gạch đầu dòng được bỏ qua.
- Bỏ báo oan: are dry/cool/separate (tính từ), a universal/unified/usable/utensil, an honorable/FBI/UN, "one of the bricks is", "the number of … is", "making bricks is", "First of all / Next to / As a result of / At the same time as", "If …, then …", tin can is, more good than harm, there are a lot of / one hundred, ngoặc kép cong của iPhone, câu kết thúc bằng ":".
- Thêm bắt: thiếu dấu chấm làm dính hai câu ("…two days Then the clay…"), "sau dấu chấm viết thường" (tô sáng từ sai).
- Bộ test (node, ngoài repo): câu đúng phải 0 lỗi, lỗi thật phải bị bắt đúng câu/đúng lời giải thích.

## Grammar Practice — kho câu & chống lặp (30/11)
- Kho tăng từ 80 → 249 câu (`js/gp-bank2.js`, 169 câu mới thiên về Writing Task 1 & Task 2: process, map, biểu đồ xu hướng, mở bài, quan điểm, nguyên nhân – giải pháp, câu điều kiện, V-ing/to V, từ nối, dấu câu…). Mỗi chủ điểm ngữ pháp có ≥ 12 câu.
- Mỗi câu mới đã được kiểm tra bằng `validate.js`: đáp án mẫu 10/10, cách viết đúng khác được chấm đúng, câu sai điển hình bị bắt đúng chủ điểm.
- Chống lặp: học sinh có "sổ câu đã gặp" (`pdone`, `ser`). Câu đã làm không hiện lại cho tới khi hết câu mới trong phạm vi đang luyện; khi hết, chỉ mời lại câu làm lâu nhất (cách ≥ 12 câu) kèm ghi chú "câu ôn lại".
- Test UI: 260 câu liên tục → 249 câu khác nhau trước khi có câu lặp đầu tiên.
- Grader: không báo "many people is" sai khi chủ ngữ là mệnh đề "What worries many people is…".


## Thi thật Reading / Listening (thử tuần 3)
- Practice → Reading/Listening có thanh chọn **Thi thật** | **Luyện tập** (mặc định Luyện tập, giữ nguyên như cũ).
- Thi thật (class prefix `xm-`, KHÔNG dùng `.ex` vì trùng quick-vocab): màn hình toàn trang như thi trên máy, đề full (Reading Cam 19 T2: 60 phút; Listening Cam 21 T3: audio một mạch ~29 phút + 2 phút kiểm tra), nộp xong mới chấm, band ước lượng. Kết quả lưu localStorage và `books/<uid>/exams` (chưa hiện trên bảng giáo viên).
- Code: `js/exam-mode.js` (engine), `js/exam-w3.js` (đăng ký đề; nội dung lấy từ DOM đề tuần 3). Thêm tuần mới = thêm 1 mục vào `I8_EXAMS`.
- Lối vào Thi thật cũng nằm ngay trong Weekly Roadmap tuần 3 (khung ở đầu mục Reading/Listening); cấu hình bằng `entry` trong `I8_EXAMS`.

## Bắt lỗi ngữ pháp mở rộng (js/gram-plus.js)
- `window.GRAM_PLUS.check(câu)` → danh sách lỗi `{t:[tag], m, p, f}`; mỗi luật quét MỌI vị trí trong câu (không dừng ở lỗi đầu tiên).
- Được `WXCHK.grammar()` (wx/self-check.js) gọi và gộp với bộ chấm cũ (dedupe theo tag + đoạn lỗi) → dùng cho Task 1 process và "Viết body Task 2".
- `body-practice.js` `errHtml` đánh dấu (mark) tất cả đoạn lỗi trong câu, hiển thị tối đa 60 lỗi.
- `WXCHK._suggest(câu, lỗi)` dựng "Gợi ý sửa" (câu đã sửa, chỗ đổi in đậm) từ `x` của luật hoặc cặp "A" → "B" trong lời giải thích; chỉ áp dụng chỗ sửa chắc chắn.
- Nguyên tắc: thà bỏ sót còn hơn bắt oan; không dùng regex lookbehind trong luật mới. Khi thêm luật: chạy lại kiểm tra trên bài mẫu đúng (BODY_BANK model, GP_BANK ref/acc) để chắc không báo oan.

## Sửa chi tiết bằng Claude (js/ai-correct.js)
- Capability `sample` (đã khai báo cùng `db`, `user`). `AICORR.run({text, kind:'task1'|'body'|'sentence', vi, ref, hints})` → mỗi câu: danh sách lỗi {wrong, right, tag 1–22, why, rule} + câu đã sửa; `AICORR.html()` hiển thị, `AICORR.log()` ghi Sổ lỗi (`i8_errbook_<uid>`), `AICORR.reminder()` nhắc 3 lỗi hay mắc trên ô viết.
- Dùng ở: Task 1 (nút Tự chấm + Nộp bài, wx/self-check.js), Viết body Task 2 (đạt khi Claude báo 0 lỗi), Grammar Practice (luyện tập: chờ Claude chấm; Grammar Test: chấm nền, tự cập nhật trang kết quả).
- Không có Claude (chưa cho phép / hết lượt 80 lần/ngày/máy / lỗi) → giữ kết quả bộ luật (GPG + gram-plus).
- Tag 21 = Spelling, 22 = Word Choice / Meaning (không có trong GPG.TAGNAME, không nhảy sang Grammar Practice).
- wx/brick.html (iframe) nạp thêm `../js/ai-correct.js` và `../js/gram-plus.js`; ai-correct dùng `window.parent.claude` khi ở trong iframe.
- `WXCHK._grammar(text, {process:true})` (Task 1) bật thêm luật bị động của động từ quy trình (`GRAM_PLUS.check(raw, {process:true})`: is/are + V nguyên mẫu, is + V-ing, "it mix" → "it is mixed", "and packaging"…). Đã bỏ giới hạn cũ "mỗi kiểu lỗi chỉ báo 2 lần cả bài"; câu bắt đầu bằng chữ thường giờ được tách câu đúng.


### gram-plus mục 9 (bổ sung)
- `sg_noun_base`: chủ ngữ số ít (process/machine/digger…) + động từ nguyên mẫu → thêm -s.
- `equip_bare_subj` / `equip_bare_prep` / `repeat_art`: thiết bị/vật thiếu mạo từ; vật đã nhắc "a X" thì lần sau phải "the X".
- `runon_pron` / `comma_splice_noun`: hai mệnh đề ghép liền hoặc nối bằng dấu phẩy → gợi ý and / which / tách câu.

### gram-plus mục 10: danh sách lỗi dự đoán (Task 1 + Task 2)
Bộ test `gq/pred.js` (120 câu sai điển hình của học sinh Việt) + `predrun2.js`. Nhóm: how is X made, số lượng + danh từ số ít, is use to, used for + V, thừa chủ ngữ, trend adj/adv, from/to/between/and, at/in năm-tháng, double comparative, discuss about, one of my + số ít, other + số ít, she go/it have, I has, they was, in Facebook/on TV, return back, want to going, enjoy to, look forward to see, it is difficult learning, their/there, its/it's, loose/lose, weather/whether, to/too, make/do collocation, big different, the important of, noun-as-adj (is danger), 21th, boring/bored, i viết thường, +59 từ chính tả.

### writing-ledger (sổ ngữ pháp từ bài viết)
`js/writing-ledger.js` → `window.WLEDGER`: ghi mọi lỗi của bài Task 1 / body Task 2 / Claude sửa chi tiết theo chủ điểm (i8_wled_<uid>). Sau khi chấm hiện khối 📊 "Ngữ pháp của em qua N bài" (hay sai nhất / đã cải thiện / chưa sai lần nào). Grammar Practice: thẻ "Ngữ pháp từ bài viết của em", chế độ "Sửa lại câu em đã viết sai" (view `own`, kiểm tra bằng WXCHK._grammar), và PRACTICE MY WEAKNESS ưu tiên theo cả lỗi bài viết (đã sửa lỗi trọng số r/100 → r).

## Thi thật trong Weekly Roadmap + theo dõi Writing (30/11)
- `js/exam-mode.js`: Practice không còn tab "Thi thật". Trong Weekly Roadmap, mở Reading/Listening của tuần có đề thi sẽ hiện 2 ô: **Thi thật** (trái) | **Luyện tập** (phải). Chọn Luyện tập mới mở bài của tuần. Nộp bài thi chỉ hiện số câu đúng, band ước lượng và **số câu sai** (không hiện đáp án); nút "Vào Luyện tập làm lại" mở ô Luyện tập. Tuần chưa có đề thi (Tuần 1, 2) vẫn hiện bài luyện tập như cũ.
- `js/writing-ledger.js`: mỗi lần chấm bài viết trong Practice (body, Task 1 process, Claude sửa chi tiết) gửi tóm tắt (số từ, số lỗi, lỗi theo nhóm, vài lỗi tiêu biểu, nội dung bài) lên `books/<uid>/wlog`.
- `js/teacher-class.js`: My Class có mục "Luyện viết trong Practice" cho từng em (lỗi hay gặp nhất, danh sách từng lần chấm).

## gram-plus mục 11–12 (30/11): lỗi từ bài Task 1 "weather forecast" của học sinh
- Section 11: another/other/others (`another_pl`, `other_sing`, `others_noun`, `other_pronoun`, `another_uncount`, `the_another`), after/before/while/without + V-ing (`after_base`, `after_ed`), thiếu "the" ở step/stage (`step_art_*`, `step_no_comma`), `into_sg` (cut into brick → bricks), `with_temperature`, `adj_temperature`, `remove_in`, `pv_missing_be`.
- Section 12: `the_space` (in the space → in space), `sv_pp_base` (a satellite in space take → takes: chủ ngữ số ít + cụm giới từ + động từ nguyên mẫu), `at_the_time` (→ at the same time), `double_prep_loc` (in under), `under_land`, `input → inputted` (PV3), và **chính tả tự động** `spell_auto`.
- `spell_auto`: từ không có trong `js/spell-valid.js` (≈124k từ tiếng Anh hợp lệ, lấy từ từ điển en của vim) mà sai đúng 1 ký tự so với một từ phổ biến trong `js/spell-dict.js` (từ của bài đọc/nghe/từ vựng của lớp) → báo "Sai chính tả". Kiểm tra: 20/20 lỗi chính tả mẫu; 0 báo oan trên bài đọc, 538 câu mẫu và ~3000 câu tiếng Anh ngoài. Hai file từ điển được nạp trong `index.html` và `wx/brick.html`.
- Test lỗi dự đoán: `gq/pred.js` (128 câu) — bắt 127/128.
- Section 13 (30/11): thiếu mạo từ trước danh từ ghép/đồ vật số ít: `art_comp_prep` (on radar screen → on the radar screen), `art_comp_verb` (establish synoptic chart → a synoptic chart).
- Section 14 (30/11, bài body "public transportation"): `transportations` (không đếm được), `less_plural_any` (less + danh từ số nhiều → fewer), `lead_to_the_comp` (leading to the cleaner… → bỏ the), `clearer_air`, `perfect_and_base` (has built … and control → controlled), `amount_of_pl`, `number_of_unc`.
- Section 15 (30/11): many/much/few/little + đếm được/không đếm được: `many_unc` (mở rộng ~70 danh từ không đếm được, bỏ qua danh từ ghép như "many food stalls"), `much_pl` (much/too much/how much + số nhiều → many), `much_more_pl`, `many_sg` (many/several/both… + danh từ số ít → số nhiều; "many time" → "many times"), `little_pl`.

### Section 16 — bộ tình huống thực tế (IELTS Task 1/2)
- Engine nay chạy **từng câu** (tách theo . ! ?) nên các luật neo `^` hoạt động ở MỌI câu, không chỉ câu đầu đoạn.
- Luật mới: did/do + V2 bất quy tắc, don't ngôi 3, gerund làm chủ ngữ + V số nhiều, some/most/different + N số ít, thiếu mạo từ ở chủ ngữ/environment, chất liệu không đếm được + are, avoid/enjoy + to V, encourage + O + V-ing, prevent + O + to V, fragment (because/which/liên từ cuối câu), comma splice, thiếu động từ chính, because of + mệnh đề, not only … but also + modal, whose, đại từ quan hệ thừa, câu hỏi gián tiếp, adj/adv, the more … the …, điều kiện 3/wish/unless, they + V-s, help they → them, each of them have, more convenience, interesting → interested, mốc quá khứ/hiện tại/tương lai sai thì.
- Luật phong cách (start_conj, contraction, informal, to_not) chuyển sang `style:true` → chỉ chạy khi `check(raw,{style:true})`; mặc định KHÔNG báo vì dự án chỉ chấm ngữ pháp.
- Sửa lỗi gợi ý sai: "uses" → "use" (trước đây ra "u").
- Bộ test: gq/spec_cases.js (22 đoạn, 94 lỗi) + spec_fp.js (18 câu đúng). Kết quả: 91/94, 0 báo oan.
