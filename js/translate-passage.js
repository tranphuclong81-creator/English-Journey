
/* ---------- Dịch đoạn sang tiếng Việt (sau khi nộp Reading), thầy chấm và chỉnh ---------- */
(function(){
  var TR = { reading: ['5', '6'], reading2: ['E', 'G'], reading3: ['2', '10'], w2r1: ['1', '5'], w2r2: ['B', 'F'], w2r3: ['2', '9'], w3r1: ['3', '7'], w3r2: ['A', 'C'], w3r3: ['3', '8'], w4r1: ['3', '7'], w4r2: ['2', '7'], w4r3: ['3', '8'] };
  var db = null, myId = null, done = {}, subs = [], boxes = [];
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }

  Object.keys(TR).forEach(function(sid){
    var sec = document.getElementById(sid); if(!sec) return;
    var sb = sec.querySelector('.submit-box'); if(!sb) return;
    var week = +sb.dataset.week || 1, label = (sb.dataset.label || 'Reading').replace('Reading ', '');
    var box = el('div', 'tr-box'); box.dataset.section = sb.dataset.section;
    box.appendChild(el('div', 'tr-h', 'Dịch sang tiếng Việt'));
    box.appendChild(el('p', 'tr-note', 'Dịch theo ý, câu tiếng Việt phải tự nhiên. Không dùng Google Dịch nhé.'));
    var lockNote = el('p', 'tr-lock', 'Nộp bài Reading xong mới dịch được nhé.'); box.appendChild(lockNote);
    var tas = [];
    TR[sid].forEach(function(p){
      var src = null;
      sec.querySelectorAll('.passage p').forEach(function(x){ var s = x.querySelector('.para'); if(s && s.textContent.trim() === p) src = x; });
      if(!src) return;
      var en = el('div', 'tr-en');
      en.appendChild(el('span', 'tr-p', 'Đoạn ' + p));
      en.appendChild(document.createTextNode(' ' + src.textContent.replace(/^\s*\w+\s+/, '').trim()));
      box.appendChild(en);
      var ta = el('textarea', 'tr-vi'); ta.rows = 4; ta.maxLength = 4000; ta.placeholder = 'Bản dịch đoạn ' + p + '…'; ta.dataset.p = p;
      ta.setAttribute('aria-label', 'Bản dịch đoạn ' + p);
      var KEY = 'i8-tr-w' + week + '-' + sid + '-' + p;
      try{ ta.value = localStorage.getItem(KEY) || ''; }catch(e){}
      ta.addEventListener('input', function(){ try{ localStorage.setItem(KEY, ta.value); }catch(e){} });
      box.appendChild(ta); tas.push(ta);
    });
    var row = el('div', 'sb-row');
    var btn = el('button', 'submit-btn', 'Nộp bài dịch ' + label); btn.type = 'button';
    var st = el('span', 'sb-status'); st.setAttribute('aria-live', 'polite');
    row.appendChild(btn); row.appendChild(st); box.appendChild(row);
    var hist = el('div', 'sb-hist'); hist.appendChild(el('div', 'sb-hist-title', 'Bài dịch đã nộp · thầy chấm'));
    var list = el('div', 'tr-list'); list.appendChild(el('p', 'sb-empty', 'Em chưa nộp lần nào.')); hist.appendChild(list); box.appendChild(hist);
    var mini = sec.querySelector('.wc-mini');
    if(mini) sec.insertBefore(box, mini); else sb.parentNode.insertBefore(box, sb.nextSibling);
    var b = { sid: sid, section: sb.dataset.section, week: week, box: box, tas: tas, btn: btn, st: st, list: list, lockNote: lockNote };
    boxes.push(b);
    btn.addEventListener('click', function(){ send(b); });
  });
  if(!boxes.length) return;

  function setLock(){
    boxes.forEach(function(b){
      var open = !!done[b.section] || !!(window.I8_TIMER && window.I8_TIMER.done && window.I8_TIMER.done(b.section));
      b.lockNote.hidden = open; b.box.classList.toggle('locked', !open);
      b.tas.forEach(function(t){ t.disabled = !open; });
      b.btn.disabled = !open || !db;
    });
  }
  function render(){
    boxes.forEach(function(b){
      var mine = subs.filter(function(d){ return d.section === b.section && d.week === b.week; }), keep = {};
      b.list.querySelectorAll('details[data-fbk]').forEach(function(x){ keep[x.dataset.fbk] = x.open; });
      b.list.textContent = '';
      if(!mine.length){ b.list.appendChild(el('p', 'sb-empty', 'Em chưa nộp lần nào.')); return; }
      mine.forEach(function(d, i){
        var graded = !!(d.score || d.comment);
        var det = el('details', 'att'); det.dataset.fbk = 'trans/' + d.id; if(keep.hasOwnProperty(det.dataset.fbk) ? keep[det.dataset.fbk] : (i === 0 && graded)) det.open = true;
        var sum = el('summary');
        sum.appendChild(el('span', 'att-score', graded && d.score ? d.score : '—'));
        sum.appendChild(el('span', 'att-when', fmtWhen(d.at)));
        sum.appendChild(graded ? el('span', 'pill good', 'Thầy đã chấm') : el('span', 'pill', 'Chờ thầy chấm'));
        det.appendChild(sum);
        d.items.forEach(function(it){
          det.appendChild(el('div', 'tr-k', 'Đoạn ' + it.p + ' · bài của em'));
          det.appendChild(el('div', 'essay-text', it.vi || '(bỏ trống)'));
          if(d.fixes[it.p]){ det.appendChild(el('div', 'tr-k fix', 'Đoạn ' + it.p + ' · thầy chỉnh lại cho tự nhiên')); det.appendChild(el('div', 'tr-fix', String(d.fixes[it.p]).slice(0, 4000))); }
        });
        if(d.comment){ var fb = el('div', 'fb'); fb.appendChild(el('div', 'fb-k', 'Nhận xét')); fb.appendChild(el('div', 'fb-txt', d.comment)); det.appendChild(fb); }
        b.list.appendChild(det);
      });
    });
  }
  function send(b){
    if(!db) return;
    var items = b.tas.map(function(t){ return { p: t.dataset.p, vi: t.value.trim().slice(0, 4000) }; });
    if(!items.some(function(x){ return x.vi; })){ b.st.textContent = 'Em dịch ít nhất một đoạn rồi nộp nhé.'; b.st.className = 'sb-status warn'; return; }
    b.btn.disabled = true; b.st.textContent = 'Đang nộp…'; b.st.className = 'sb-status';
    db.collection('books/' + myId + '/trans').add({ week: b.week, section: b.section, items: items, at: new Date().toISOString() }).then(function(){
      b.btn.disabled = false; b.st.textContent = 'Đã nộp! Thầy chấm xong em sẽ thấy ở dưới.'; b.st.className = 'sb-status good';
    }, function(){ b.btn.disabled = false; b.st.textContent = 'Chưa nộp được, em thử lại sau ít phút nhé.'; b.st.className = 'sb-status warn'; });
  }
  window.addEventListener('i8:submitted', function(ev){ if(ev.detail && ev.detail.section){ done[ev.detail.section] = 1; setLock(); } });
  setLock();
  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId || !a.canWrite){
      boxes.forEach(function(b){ b.list.textContent = ''; b.list.appendChild(el('p', 'sb-empty', 'Nộp bài dịch chỉ được khi em mở trang bằng tài khoản thầy đã mời.')); });
      return;
    }
    db = a.db; myId = a.myId; setLock();
    db.collection('books/' + myId + '/attempts').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      snap.docs.forEach(function(d){ var x = d.data() || {}; if(x.section) done[x.section] = 1; }); setLock();
    }, function(){});
    db.collection('books/' + myId + '/trans').orderBy('at', 'desc').limit(60).onSnapshot(function(snap){
      subs = snap.docs.map(function(d){
        var x = d.data() || {};
        return { id: d.id, seen: String(x.seen || ''), fbAt: String(x.fbAt || ''), week: +x.week || 1, section: String(x.section || ''), at: String(x.at || ''),
                 items: Array.isArray(x.items) ? x.items.map(function(i){ return { p: String((i && i.p) || ''), vi: String((i && i.vi) || '') }; }) : [],
                 score: String(x.score || '').slice(0, 10), comment: String(x.comment || '').slice(0, 6000),
                 fixes: (x.fixes && typeof x.fixes === 'object') ? x.fixes : {} };
      });
      render();
      var NM = { reading: 'P1', reading2: 'P2', reading3: 'P3', w2r1: 'P1', w2r2: 'P2', w2r3: 'P3', w3r1: 'P1', w3r2: 'P2', w3r3: 'P3', w4r1: 'P1', w4r2: 'P2', w4r3: 'P3' };
      try{ window.I8_FBPUSH('trans', subs.filter(function(d){ return d.score || d.comment || Object.keys(d.fixes).length; }).map(function(d){
        return { key: 'trans/' + d.id, path: 'books/' + myId + '/trans/' + d.id, stamp: d.fbAt || d.at, seen: d.seen, week: d.week, when: d.fbAt || d.at,
                 label: 'Bài dịch Reading ' + (NM[d.section] || '') + ' · Tuần ' + d.week, what: d.score ? 'điểm ' + d.score : 'bài chấm' };
      })); }catch(e){}
    }, function(){});
  });
})();
