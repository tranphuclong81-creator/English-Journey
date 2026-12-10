(function(){
  var w = document.getElementById('week5'); if(!w) return;
  w.innerHTML = '' +
  '<div class="coach-note"><span class="mark"><svg viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg></span><div class="txt"><b>Lời nhắn từ thầy Long</b><p>Tuần 5 rồi I8! Tuần này có bài kiểm tra Reading Test 2 trong mục Reading (3 passage, 40 câu, 60 phút) và Writing Task 1 dạng Line graph. Xem video thầy giảng trước, rồi sang mục Luyện tập làm 5 bài Line graph nhé. Writing có thêm Task 2 kèm video Coherence. Các phần khác thầy cập nhật sau.</p></div></div>' +
  '<details class="skill" id="sk-w5reading" data-skill="w5reading" open>' +
  '<summary><span class="sk-name">Reading <span class="sk-cam">IELTS Reading Test 2</span></span><span class="sk-sub">3 passage · 40 câu · 60 phút</span><span class="sk-chev" aria-hidden="true"></span></summary>' +
  '<div class="sk-body"><div class="sk-guide"><b>Cách làm:</b> bấm <b>Làm bài kiểm tra ngay</b> để vào thi như IELTS thật (đếm ngược 60 phút). Nộp bài xong thì có <b>Review Reading</b> để xem lại câu sai và đáp án.</div><div id="w5readhost"></div></div>' +
  '</details>' +
  '<details class="skill" id="sk-w5writing" data-skill="w5writing" open>' +
  '<summary><span class="sk-name">Writing</span><span class="sk-sub">Task 1 · Task 2</span><span class="sk-chev" aria-hidden="true"></span></summary>' +
  '<div class="sk-body"><div class="sk-guide"><b>Cách làm:</b> xem <b>video bài giảng</b> trước. Sau đó vào <a href="#practice"><b>Luyện tập</b></a>, chọn <b>Writing</b>, rồi tab <b>Task 1 · Line graph</b> để làm 5 bài. Viết xong thì bấm kiểm tra và đối chiếu với bài mẫu.</div>' +
  '<section class="card" id="writing5">' +
  '<div class="task-sub">Task 2 — Bài luận</div>' +
  '<div id="w5t2video"></div>' +
  '<div class="doc-ref"><div class="doc-ref-h">📘 Tài liệu đi kèm video</div><a class="doc-card" href="https://drive.google.com/file/d/17kFfh-6qlFOQ7lCAIh_CM9b6u7CGxYGm/view" target="_blank" rel="noopener"><span class="doc-ic" aria-hidden="true">PDF</span><span class="doc-tx"><b>Nối câu trong thân bài (Coherence)</b><span>Từ nối Basic, 3 bước nối từ khoá Advanced, đoạn mẫu và bài tập. Nguồn: Mountain IELTS.</span></span><span class="doc-go">Mở ↗</span></a></div>' +
  '<div class="wtask-box">More and more people are choosing to work or study from home instead of going to an office or a school. Do the advantages of this trend outweigh the disadvantages? Write at least 250 words.</div>' +
  '<details class="ol-d"><summary>Xem dàn ý gợi ý</summary>' +
  '<div class="outline">' +
  '<div class="outline-step"><div class="k">Mở bài: 2 câu</div><p>Câu 1: paraphrase đề <span class="en">(Nowadays, a growing number of people work or study at home rather than commuting to an office or a school.)</span>. Câu 2: nêu rõ quan điểm, ví dụ <b>ưu điểm nhiều hơn nhược điểm</b> <span class="en">(I believe that the advantages of this trend outweigh the disadvantages.)</span>. Đề hỏi 1 câu, em trả lời thẳng vào câu đó.</p></div>' +
  '<div class="outline-step"><div class="k">Thân bài 1: ưu điểm</div><p><b>What:</b> làm hoặc học ở nhà giúp tiết kiệm thời gian và tiền.<br><b>Why:</b> không phải đi lại mỗi ngày, không kẹt xe <span class="en">(no daily commute)</span>.<br><b>How:</b> tự sắp xếp lịch và làm việc ở nơi thoải mái <span class="en">(a flexible schedule)</span>.<br><b>Example:</b> một nhân viên mất 2 tiếng đi lại mỗi ngày, ở nhà thì dùng thời gian đó để làm việc hoặc nghỉ ngơi.<br><b>Result:</b> làm việc hiệu quả hơn và ít mệt hơn.</p></div>' +
  '<div class="outline-step"><div class="k">Thân bài 2: nhược điểm</div><p><b>What:</b> ở nhà dễ bị cô lập và mất tập trung.<br><b>Why:</b> ít gặp đồng nghiệp, bạn bè, nhiều thứ làm phân tâm <span class="en">(feel isolated, be easily distracted)</span>.<br><b>How:</b> khó làm việc nhóm và khó trao đổi nhanh.<br><b>Example:</b> học sinh học online dễ lướt điện thoại thay vì nghe giảng.<br><b>Result:</b> nhưng có thể giảm bằng cách đặt giờ giấc rõ ràng, nên ưu điểm vẫn lớn hơn.</p></div>' +
  '<div class="outline-step"><div class="k">Kết bài: 1-2 câu</div><p>Nhắc lại quan điểm <span class="en">(In conclusion, although working or studying from home has some drawbacks, I believe its benefits are greater.)</span></p></div>' +
  '<div class="outline-step"><div class="k">Lưu ý</div><p>Xem video <b>Coherence</b> ở trên trước khi viết, rồi soát bài xem <b>mỗi câu có liên quan đến câu trước</b> không và đã có từ nối đúng chỗ chưa <span class="en">(First, In addition, However, As a result, For example…)</span>.</p></div>' +
  '</div></details>' +
  '<div class="wr-box" data-week="5" data-task="2" data-min="250" data-label="Task 2">' +
  '<textarea class="essay" id="essayW5T2" placeholder="Em viết bài Task 2 vào đây… (bài tự lưu nháp trên máy)" aria-label="Bài viết Task 2"></textarea>' +
  '<div class="wordcount"><span class="wr-wc">0 từ</span></div>' +
  '<div class="sb-row"><button class="submit-btn wr-send" type="button">Nộp bài Task 2</button><button class="copy-btn wr-copy" type="button" hidden>Sao chép bài viết</button><span class="sb-status wr-status" aria-live="polite"></span></div>' +
  '<div class="sb-confirm wr-confirm" hidden>Bài mới có <b class="wr-n"></b> từ, đề yêu cầu ít nhất 250 từ. Em vẫn muốn nộp?<button class="wr-yes" type="button">Vẫn nộp</button><button class="wr-no" type="button">Viết tiếp</button></div>' +
  '<textarea class="sb-copytext wr-copytext" readonly hidden aria-label="Bài viết để gửi thầy"></textarea>' +
  '<div class="sb-hist"><div class="sb-hist-title">Bài Task 2 em đã nộp · nhận xét của thầy</div><div class="wr-list"><p class="sb-empty">Đang tải…</p></div></div>' +
  '</div>' +
  '</section></div>' +
  '</details>';
})();
