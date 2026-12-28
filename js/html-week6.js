(function(){
  var w = document.getElementById('week6'); if(!w) return;
  w.innerHTML = '' +
  '<div class="coach-note"><span class="mark"><svg viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg></span><div class="txt"><b>Lời nhắn từ thầy Long</b><p>Tuần 6 rồi I8! Tuần này có bài Reading mới trong mục Reading: 3 passage, 40 câu, 60 phút. Làm xong em bấm Review Reading để xem lại từng câu nhé. Các phần khác thầy cập nhật sau.</p></div></div>' +
  '<details class="skill" id="sk-w6reading" data-skill="w6reading" open>' +
  '<summary><span class="sk-name">Reading <span class="sk-cam">IELTS Reading Test 3</span></span><span class="sk-sub">3 passage · 40 câu · 60 phút</span><span class="sk-chev" aria-hidden="true"></span></summary>' +
  '<div class="sk-body"><div class="sk-guide"><b>Cách làm:</b> bấm <b>Thi thật</b> để vào thi như IELTS (đếm ngược 60 phút, nộp xong biết điểm). Muốn tô chữ thì bôi đen rồi <b>bấm chuột phải, chọn Highlight</b>. Thi xong thì bấm <b>Review Reading</b> để xem lại câu sai và đáp án.</div><div id="w6readhost"></div></div>' +
  '</details>';
})();
