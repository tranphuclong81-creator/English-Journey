
/* ---------- Viết: nộp bài và xem bài thầy đã chữa (mỗi em một sổ riêng) ---------- */
(function(){
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.wr-box'));
  var retBoxes = Array.prototype.slice.call(document.querySelectorAll('.ret-box'));
  var db = null, myId = null, isOwner = false, essays = [], returns = [];
  var GOOD = ['Đã nộp! Viết xong một bài là một bậc lớn rồi, làm tốt lắm!', 'Đã nộp! Em giỏi quá, thầy sẽ chữa sớm cho em nha.', 'Đã nộp! Cố gắng lên, thầy chữa xong em sẽ thấy ngay dưới bài.'];

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }
  function countWords(t){ t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function q(box, sel){ return box.querySelector(sel); }
  function setStatus(box, text, kind){ var s = q(box, '.wr-status'); s.textContent = text || ''; s.className = 'sb-status wr-status' + (kind ? ' ' + kind : ''); }
  function safeUrl(r){
    var u = typeof r.url === 'string' ? r.url : '';
    if(/^https:\/\//.test(u) || /^\/_blob\//.test(u)) return u;
    return (typeof r.assetId === 'string' && /^[A-Za-z0-9_-]+$/.test(r.assetId)) ? '/_blob/' + r.assetId : '';
  }

  /* --- nháp tự lưu + đếm chữ --- */
  boxes.forEach(function(box){
    var ta = q(box, 'textarea.essay'), wc = q(box, '.wr-wc'), min = +box.dataset.min || 0;
    var KEY = 'i8-draft-w' + box.dataset.week + '-t' + box.dataset.task;
    function upd(){
      var n = countWords(ta.value);
      wc.textContent = n + ' từ' + (min ? (n >= min ? ' · đủ ' + min + ' từ ✓' : ' · cần ít nhất ' + min) : '');
      wc.className = 'wr-wc' + (min && n >= min ? ' ok' : '');
    }
    try{ var saved = localStorage.getItem(KEY); if(saved) ta.value = saved; }catch(e){}
    upd();
    ta.addEventListener('input', function(){ upd(); try{ localStorage.setItem(KEY, ta.value); }catch(e){} });
    box._key = KEY;
  });

  /* --- lịch sử bài nộp + nhận xét của thầy --- */
  function renderEssays(){
    boxes.forEach(function(box){
      var list = q(box, '.wr-list'), keep = {};
      list.querySelectorAll('details[data-fbk]').forEach(function(x){ keep[x.dataset.fbk] = x.open; });
      list.textContent = '';
      var wk = +box.dataset.week, tk = +box.dataset.task;
      var mine = essays.filter(function(d){ return d.week === wk && d.task === tk; });
      if(!mine.length){ list.appendChild(el('p', 'sb-empty', 'Em chưa nộp lần nào.')); return; }
      mine.forEach(function(d, i){
        var det = el('details', 'att'); det.dataset.fbk = 'essay/' + d.id;
        var done = !!(d.comment || d.band || d.link);
        if(keep.hasOwnProperty(det.dataset.fbk) ? keep[det.dataset.fbk] : (i === 0 && done)) det.open = true;
        var sum = el('summary');
        sum.appendChild(el('span', 'att-score', d.words + ' từ'));
        sum.appendChild(el('span', 'att-when', fmtWhen(d.at)));
        sum.appendChild(done ? el('span', 'pill good', 'Thầy đã chữa' + (d.band ? ' · Band ' + d.band : '')) : el('span', 'pill', 'Chờ thầy chữa'));
        det.appendChild(sum);
        if(d.link){
          var lk = el('a', 'wr-fixlink', '📄 Mở bài thầy đã chữa'); lk.href = d.link; lk.target = '_blank'; lk.rel = 'noopener';
          det.appendChild(lk);
        }
        det.appendChild(el('div', 'essay-text', d.text));
        if(d.comment || d.band){
          var fb = el('div', 'fb');
          fb.appendChild(el('div', 'fb-k', 'Nhận xét của thầy' + (d.fbAt ? ' · ' + fmtWhen(d.fbAt) : '')));
          if(d.band) fb.appendChild(el('div', 'fb-band', 'Band ' + d.band));
          if(d.comment) fb.appendChild(el('div', 'fb-txt', d.comment));
          det.appendChild(fb);
        }
        list.appendChild(det);
      });
    });
  }

  /* --- bài thầy chữa gửi lại (PDF / ảnh) --- */
  function renderReturns(){
    retBoxes.forEach(function(box){
      var list = q(box, '.ret-list'); list.textContent = '';
      var wk = +box.dataset.week;
      var mine = returns.filter(function(r){ return r.week === wk; });
      box.hidden = !mine.length;
      if(!mine.length) return;
      mine.forEach(function(r){
        var row = el('div', 'ret-item'); row.dataset.fbk = 'ret/' + r.id;
        var url = safeUrl(r);
        var isImg = /^image\//.test(r.contentType || '');
        var t = el('div', 'ret-t');
        t.appendChild(el('b', null, r.title || r.name || 'Bài đã chữa'));
        t.appendChild(el('span', null, (r.name && r.title ? r.name + ' · ' : '') + 'thầy gửi ' + fmtWhen(r.at)));
        row.appendChild(t);
        if(r.note) row.appendChild(el('div', 'ret-note', r.note));
        if(url){
          if(isImg){ var img = el('img', 'ret-img'); img.src = url; img.alt = r.title || 'Bài đã chữa'; row.appendChild(img); }
          var a = el('a', 'ret-open', isImg ? 'Mở ảnh cỡ lớn' : /pdf/.test(r.contentType || '') ? 'Mở bài đã chữa (PDF)' : 'Mở bài đã chữa');
          a.href = url; a.target = '_blank'; a.rel = 'noopener';
          row.appendChild(a);
        }
        list.appendChild(row);
      });
    });
  }

  /* --- nộp bài --- */
  function send(box){
    var ta = q(box, 'textarea.essay'), btn = q(box, '.wr-send');
    var text = ta.value.trim().slice(0, 12000), n = countWords(text);
    btn.disabled = true; setStatus(box, 'Đang nộp…');
    db.collection('books/' + myId + '/essays').add({
      week: +box.dataset.week, task: +box.dataset.task, text: text, words: n, at: new Date().toISOString()
    }).then(function(){
      btn.disabled = false;
      setStatus(box, GOOD[Math.floor(Math.random()*GOOD.length)], 'good');
    }, function(err){
      btn.disabled = false;
      var code = err && err.code;
      if(code === 'invalid_argument' || code === 'not_granted' || code === 'revoked'){
        btn.hidden = true; q(box, '.wr-copy').hidden = false;
        setStatus(box, 'Em chưa có quyền nộp trên trang này. Em bấm "Sao chép bài viết" rồi gửi thầy qua Zalo nha.', 'warn');
      } else if(code === 'quota_exceeded'){
        setStatus(box, 'Kho lưu bài đã đầy, em nhắn thầy nha.', 'warn');
      } else setStatus(box, 'Chưa nộp được do mạng. Em bấm nộp lại sau ít phút nha. Bài vẫn còn nháp trên máy.', 'warn');
    });
  }
  boxes.forEach(function(box){
    var ta = q(box, 'textarea.essay'), conf = q(box, '.wr-confirm'), min = +box.dataset.min || 0;
    q(box, '.wr-send').addEventListener('click', function(){
      if(!db) return;
      var n = countWords(ta.value);
      if(!n){ setStatus(box, 'Em viết bài trước rồi mới nộp nha.', 'warn'); ta.focus(); return; }
      if(min && n < min){ q(box, '.wr-n').textContent = n; conf.hidden = false; return; }
      send(box);
    });
    q(box, '.wr-yes').addEventListener('click', function(){ conf.hidden = true; send(box); });
    q(box, '.wr-no').addEventListener('click', function(){ conf.hidden = true; ta.focus(); });
    q(box, '.wr-copy').addEventListener('click', function(){
      var text = box.dataset.label + ' – Tuần ' + box.dataset.week + ' – ' + countWords(ta.value) + ' từ\n\n' + ta.value.trim();
      var out = q(box, '.wr-copytext');
      function show(){ out.hidden = false; out.value = text; out.focus(); out.select(); setStatus(box, 'Em chọn hết đoạn bên dưới, sao chép rồi gửi thầy qua Zalo nha.', 'warn'); }
      try{ navigator.clipboard.writeText(text).then(function(){ setStatus(box, 'Đã sao chép. Em dán gửi thầy qua Zalo nha.', 'good'); }, show); }catch(e){ show(); }
    });
  });

  function noDb(note){
    boxes.forEach(function(box){
      q(box, '.wr-send').hidden = true; q(box, '.wr-copy').hidden = false;
      setStatus(box, note, 'warn');
      var list = q(box, '.wr-list'); list.textContent = '';
      list.appendChild(el('p', 'sb-empty', 'Bài nộp và nhận xét của thầy chỉ hiện khi em mở trang bằng tài khoản được mời.'));
    });
    retBoxes.forEach(function(box){ box.hidden = true; });
  }

  boxes.forEach(function(box){ q(box, '.wr-send').disabled = true; });
  window.CLS_AUTH.then(function(a){
    db = a.db; myId = a.myId; isOwner = a.isOwner;
    if(!db || !myId){ noDb('Trang này chưa nộp bài trực tiếp được (em cần mở bằng tài khoản Claude thầy đã mời). Em bấm "Sao chép bài viết" rồi gửi thầy qua Zalo nha.'); return; }
    if(!a.canWrite){ noDb('Em đang chỉ có quyền xem nên chưa nộp bài được. Em bấm "Sao chép bài viết" rồi gửi thầy qua Zalo nha.'); return; }
    boxes.forEach(function(box){ q(box, '.wr-send').disabled = false; });
    db.collection('books/' + myId + '/essays').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      essays = snap.docs.map(function(d){
        var x = d.data() || {};
        return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, task: +x.task || 2, text: String(x.text || ''), words: +x.words || countWords(x.text),
                 at: String(x.at || ''), band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), fbAt: String(x.fbAt || ''),
                 link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' };
      });
      renderEssays();
      try{ window.I8_FBPUSH('essay', essays.filter(function(d){ return d.comment || d.band || d.link; }).map(function(d){
        return { key: 'essay/' + d.id, path: 'books/' + myId + '/essays/' + d.id, stamp: d.fbAt || d.at, seen: d.seen, week: d.week, when: d.fbAt || d.at,
                 label: 'Writing Task ' + d.task + ' · Tuần ' + d.week, what: d.link ? 'bài chữa trên Drive' : (d.band ? 'Band ' + d.band : 'nhận xét') };
      })); }catch(e){}
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { essays: essays.length } })); }catch(e){}
    }, function(){ boxes.forEach(function(box){ var l = q(box, '.wr-list'); l.textContent = ''; l.appendChild(el('p', 'sb-empty', 'Chưa tải được bài đã nộp lúc này.')); }); });
    db.collection('books/' + myId + '/returns').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      returns = snap.docs.map(function(d){
        var x = d.data() || {};
        return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, title: String(x.title || '').slice(0, 120), name: String(x.name || '').slice(0, 160), note: String(x.note || '').slice(0, 2000),
                 url: x.url, assetId: x.assetId, contentType: String(x.contentType || ''), at: String(x.at || '') };
      });
      renderReturns();
      try{ window.I8_FBPUSH('ret', returns.map(function(r){
        return { key: 'ret/' + r.id, path: 'books/' + myId + '/returns/' + r.id, stamp: r.at, seen: r.seen, week: r.week, when: r.at,
                 label: (r.title || 'Bài đã chữa') + ' · Tuần ' + r.week, what: 'file bài chữa' };
      })); }catch(e){}
    }, function(){ retBoxes.forEach(function(box){ var l = q(box, '.ret-list'); l.textContent = ''; l.appendChild(el('p', 'sb-empty', 'Chưa tải được bài chữa lúc này.')); }); });
  });
})();
