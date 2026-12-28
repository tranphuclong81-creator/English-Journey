/* ===== phần hai-o (dựng từ src/reading/hai-o.js) ===== */
/* Reading của tuần (từ tuần 6): hai ô Thi thật | Review Reading trong mục Reading, cùng dạng với tuần 5. Đề đăng ký ngay dưới, dựng bằng src/reading/dung.py */
window.I8_RD_WEEK = function(wk, title, parts){
  var ID = 'w' + wk + 'rd', EX = window.I8_EXAMS = window.I8_EXAMS || [], uid = 'guest', sub = null, rvb = null;
  EX.push({ id: ID, entry: null, sk: 'r', wk: wk, title: title, minutes: 60, noPrac: true, hlMenu: true, meta1: '3 passage · 40 câu', meta2: '60 phút', note: 'Làm cả 3 passage trong 60 phút, không được tạm dừng. Hết giờ bài tự nộp.', parts: parts });
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function line(){
    if(!sub) return;
    var can = false; try{ can = !!(window.I8_EXAM_CAN_REVIEW && I8_EXAM_CAN_REVIEW(ID)); }catch(e){}
    rvb.classList.toggle('off', !can); rvb.setAttribute('aria-disabled', can ? 'false' : 'true');
    var r = rvb.querySelector('.xt-s'), rt = can ? 'Bấm để xem lại bài đã làm' : 'Nộp bài thi xong sẽ xem lại được'; if(r.textContent !== rt) r.textContent = rt;
    var txt = 'Chưa thi lần nào';
    try{
      var sv = JSON.parse(localStorage.getItem('i8_exam_state_' + uid + '_' + ID) || 'null'), left = sv && sv.t0 ? Math.round((sv.t0 + 3600000 - Date.now()) / 1000) : 0;
      if(left > 0) txt = 'Em đang làm dở (còn ' + pad(Math.floor(left / 60)) + ':' + pad(left % 60) + ') · bấm để làm tiếp';
      else{
        var hs = (JSON.parse(localStorage.getItem('i8_exam_hist_' + uid) || '[]') || []).filter(function(x){ return x.id === ID; });
        if(hs.length){ var x = hs[hs.length - 1], d = new Date(x.at); txt = 'Lần gần nhất: ' + x.score + '/' + x.total + ' câu · band ' + x.band.toFixed(1) + ' (' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ')'; }
      }
    }catch(e){}
    if(sub.textContent !== txt) sub.textContent = txt;
  }
  function mount(){
    var host = document.getElementById('w' + wk + 'readhost'); if(!host || host.querySelector('.xm-choose')) return;
    var box = document.createElement('div'); box.className = 'xm-choose';
    box.innerHTML = '<button type="button" class="xm-tile t-exam"><span class="xt-ic">📝</span><b>Thi thật</b><span class="xt-d">' + title + ' · 3 passage, 40 câu · 60 phút đếm ngược · nộp xong biết số câu đúng và band</span><span class="xt-s"></span></button>' +
      '<button type="button" class="xm-tile t-prac off"><span class="xt-ic">🔍</span><b>Review Reading</b><span class="xt-d">Xem lại câu sai và đáp án đúng của bài đã thi để học lại</span><span class="xt-s"></span></button>';
    var b = box.querySelector('.t-exam'); sub = b.querySelector('.xt-s'); rvb = box.querySelector('.t-prac');
    b.addEventListener('click', function(){ if(window.I8_EXAM_OPEN) I8_EXAM_OPEN(ID); });
    rvb.addEventListener('click', function(){ if(rvb.classList.contains('off')){ alert('Em nộp bài thi xong thì mới xem lại được nhé.'); return; } if(window.I8_EXAM_REVIEW) I8_EXAM_REVIEW(ID); });
    host.appendChild(box); line();
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  window.addEventListener('i8:exam-done', line);
  function auth(){ if(window.CLS_AUTH && CLS_AUTH.then){ CLS_AUTH.then(function(a){ uid = (a && a.myId) || 'guest'; line(); }, function(){}); return true; } return false; }
  if(!auth()) window.addEventListener('load', auth);
  setInterval(line, 1000);
};
/* ===== hết hai-o ===== */
