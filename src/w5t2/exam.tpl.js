/* Bài kiểm tra Reading (Test 2) ở đầu Week 5: nút "Làm bài kiểm tra ngay" mở màn hình thi y như IELTS.
   FILE NÀY ĐƯỢC SINH TỪ src/w5t2/build.py (đề nằm ở p1-p3.txt và build.py). Khung thi dùng chung với js/exam-mode.js,
   kiểu chữ .xm và .w4t-* lấy từ js/exam-w4-test1.js (nạp trước file này). */
(function(){
  var ID = 'w5t2';
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];
  EX.push({ id: ID, entry: null, sk: 'r', wk: 5, title: 'Reading · Test 2', minutes: 60, noPrac: true, meta1: '3 passage · 40 câu', meta2: '60 phút',
    note: 'Làm cả 3 passage trong 60 phút, không được tạm dừng. Hết giờ bài tự nộp.',
    parts: /*PARTS*/[] });

  var st = document.createElement('style'); st.textContent = '.xm .plet{margin:16px 0 2px;font-size:16px}.xm .plet b{display:inline-block;min-width:26px;font-weight:800}'; document.head.appendChild(st);

  var uid = 'guest', sub = null, rvb = null;
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function reviewState(){
    if(!rvb) return;
    var can = false; try{ can = !!(window.I8_EXAM_CAN_REVIEW && window.I8_EXAM_CAN_REVIEW(ID)); }catch(e){}
    rvb.classList.toggle('off', !can); rvb.setAttribute('aria-disabled', can ? 'false' : 'true');
    rvb.querySelector('small').textContent = can ? 'Xem lại câu sai và đáp án đúng để học lại' : 'Nộp bài thi xong sẽ xem lại được';
    rvb.title = can ? 'Xem lại bài đã làm: câu đúng, câu sai, đáp án' : 'Làm và nộp bài thi trước nhé';
  }
  function line(){
    if(!sub) return;
    reviewState();
    var txt = '3 passage · 40 câu · 60 phút đếm ngược · nộp xong biết số câu đúng và band';
    try{
      var sv = JSON.parse(localStorage.getItem('i8_exam_state_' + uid + '_' + ID) || 'null'), left = sv && sv.t0 ? Math.round((sv.t0 + 3600000 - Date.now()) / 1000) : 0;
      if(left > 0){ txt = 'Em đang làm dở (còn ' + pad(Math.floor(left / 60)) + ':' + pad(left % 60) + ') · bấm để làm tiếp'; }
      else{
        var hs = (JSON.parse(localStorage.getItem('i8_exam_hist_' + uid) || '[]') || []).filter(function(x){ return x.id === ID; });
        if(hs.length){ var x = hs[hs.length - 1], d = new Date(x.at); txt = 'Lần gần nhất: ' + x.score + '/' + x.total + ' câu · band ' + x.band.toFixed(1) + ' (' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ')'; }
      }
    }catch(e){}
    sub.textContent = txt;
  }
  function mount(){
    var w = document.getElementById('week5'); if(!w || w.querySelector('.w4t-bn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'w4t-bn';
    b.innerHTML = '<span class="w4t-ic" aria-hidden="true">📝</span><span class="w4t-tx"><span class="w4t-k">BÀI KIỂM TRA · IELTS READING TEST 2</span><b>Làm bài kiểm tra ngay</b><span class="w4t-d">Đề thi thật như IELTS: 3 passage, 40 câu, đếm ngược 60 phút.</span><span class="w4t-s"></span></span><span class="w4t-go">Vào thi →</span>';
    sub = b.querySelector('.w4t-s');
    b.addEventListener('click', function(){ if(window.I8_EXAM_OPEN) window.I8_EXAM_OPEN(ID); });
    var row = document.createElement('div'); row.className = 'w4t-row';
    rvb = document.createElement('button'); rvb.type = 'button'; rvb.className = 'w4t-rv off';
    rvb.innerHTML = '<span class="w4t-ri" aria-hidden="true">🔍</span><span><b>Review Reading</b><br><small></small></span>';
    rvb.addEventListener('click', function(){ if(rvb.classList.contains('off')){ alert('Em nộp bài thi xong thì mới xem lại được nhé.'); return; } if(window.I8_EXAM_REVIEW) window.I8_EXAM_REVIEW(ID); });
    row.appendChild(b); row.appendChild(rvb);
    w.insertBefore(row, w.firstChild); line();
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  window.addEventListener('i8:exam-done', line);
  function hookAuth(){ if(window.CLS_AUTH && window.CLS_AUTH.then){ window.CLS_AUTH.then(function(a){ uid = (a && a.myId) || 'guest'; line(); }, function(){}); return true; } return false; }
  if(!hookAuth()) window.addEventListener('load', hookAuth);
  setInterval(line, 1000);
})();
