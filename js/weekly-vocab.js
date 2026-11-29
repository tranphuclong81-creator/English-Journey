
/* ---------- Từ vựng theo tuần: thẻ từ + bài tập (Phần 1 máy chấm, Phần 2 thầy chấm) ---------- */
(function(){
  var cards = document.querySelectorAll('section.vc'), exs = document.querySelectorAll('section.vx');
  if(!cards.length && !exs.length) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' lúc ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function norm(s){ return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function key(w){ return String(w || '').toLowerCase().trim().replace(/\s+/g, ' '); }

  /* ---- thẻ từ: lọc Reading / Listening, che nghĩa, thêm vào sổ ---- */
  cards.forEach(function(sec){
    var tabs = sec.querySelectorAll('.vc-tabs button');
    tabs.forEach(function(b){
      b.addEventListener('click', function(){
        tabs.forEach(function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        var f = b.dataset.f;
        sec.querySelectorAll('.vc-group').forEach(function(g){ g.hidden = !(f === 'all' || g.dataset.grp === f); });
      });
    });
    var hide = sec.querySelector('.vc-hide input');
    if(hide) hide.addEventListener('change', function(){
      sec.classList.toggle('vc-masked', hide.checked);
      sec.querySelectorAll('.vc-card.show').forEach(function(c){ c.classList.remove('show'); });
    });
    sec.addEventListener('click', function(ev){
      if(!sec.classList.contains('vc-masked')) return;
      if(ev.target.closest('button')) return;
      var c = ev.target.closest('.vc-card'); if(c) c.classList.toggle('show');
    });
  });
  function inBook(w){ return (window.I8_WORDS || []).some(function(d){ return key(d.word) === key(w); }); }
  function markAdded(){
    document.querySelectorAll('.vc-card').forEach(function(c){
      var b = c.querySelector('.vc-add'); if(!b || b.classList.contains('busy')) return;
      var has = inBook(c.dataset.word);
      b.classList.toggle('done', has); b.textContent = has ? '✓ Đã có trong sổ' : '＋ Sổ từ'; b.disabled = has;
    });
  }
  document.addEventListener('click', function(ev){
    var b = ev.target.closest && ev.target.closest('.vc-add'); if(!b || b.disabled) return;
    var c = b.closest('.vc-card'), sec = b.closest('section.vc');
    if(!window.I8_ADDWORD){ b.textContent = 'Sổ chưa mở'; return; }
    var ctx = c.querySelector('.vc-ctx');
    b.classList.add('busy'); b.disabled = true; b.textContent = 'Đang lưu…';
    window.I8_ADDWORD({ word: c.dataset.word, pos: c.dataset.pos, lit: c.dataset.vi, example: ctx ? ctx.textContent.trim() : '', week: +sec.dataset.week || 1, source: c.dataset.src })
      .then(function(){ b.classList.remove('busy'); markAdded(); if(!inBook(c.dataset.word)){ b.classList.add('done'); b.textContent = '✓ Đã có trong sổ'; } },
            function(){ b.classList.remove('busy'); b.disabled = false; b.textContent = 'Chưa lưu được, bấm lại'; });
  });
  window.addEventListener('i8:words', markAdded);
  setTimeout(markAdded, 1500);

  /* ---- bài tập ---- */
  var db = null, myId = null, subs = [], boxes = [];
  exs.forEach(function(sec){
    var wk = +sec.dataset.week || 1;
    var ins = Array.prototype.slice.call(sec.querySelectorAll('.vx-in')), tas = Array.prototype.slice.call(sec.querySelectorAll('.vx-ta'));
    var DK = 'i8-vx-w' + wk;
    var draft = {}; try{ draft = JSON.parse(localStorage.getItem(DK) || '{}') || {}; }catch(e){}
    ins.forEach(function(i, k){ if(draft['g' + k]) i.value = draft['g' + k]; });
    tas.forEach(function(t, k){ if(draft['t' + k]) t.value = draft['t' + k]; });
    function saveDraft(){ var o = {}; ins.forEach(function(i, k){ if(i.value) o['g' + k] = i.value; }); tas.forEach(function(t, k){ if(t.value) o['t' + k] = t.value; }); try{ localStorage.setItem(DK, JSON.stringify(o)); }catch(e){} }
    sec.addEventListener('input', function(ev){
      var i = ev.target.closest('.vx-in'); if(i){ i.classList.remove('ok', 'bad'); var r = i.parentNode.querySelector('.vx-res'); if(r) r.textContent = ''; }
      saveDraft(); if(b.confirm){ b.confirm = false; b.btn.textContent = 'Nộp bài tập từ vựng'; }
    });
    var b = { wk: wk, sec: sec, ins: ins, tas: tas, btn: sec.querySelector('.vx-send'), st: sec.querySelector('.vx-st'), hist: sec.querySelector('.vx-hist'), confirm: false };
    b.btn.disabled = true;
    b.btn.addEventListener('click', function(){ send(b); });
    boxes.push(b);
  });
  function grade(b, answers){
    var right = 0;
    b.ins.forEach(function(i, k){
      var ok = String(i.dataset.ans).split('|').some(function(a){ return norm(a) === norm(answers[k]); });
      if(ok) right++;
      i.classList.toggle('ok', ok); i.classList.toggle('bad', !ok);
      var r = i.parentNode.querySelector('.vx-res');
      if(r) r.textContent = ok ? '✓' : '✗ ' + String(i.dataset.ans).split('|')[0];
    });
    return right;
  }
  function send(b){
    if(!db) return;
    var answers = b.ins.map(function(i){ return i.value.trim().slice(0, 60); });
    var en = b.tas.map(function(t){ return t.value.trim().slice(0, 600); });
    var empty = answers.filter(function(a){ return !a; }).length + en.filter(function(a){ return !a; }).length;
    if(empty === answers.length + en.length){ b.st.textContent = 'Em làm bài rồi hãy nộp nhé.'; b.st.className = 'sb-status vx-st warn'; return; }
    if(empty && !b.confirm){
      b.confirm = true; b.btn.textContent = 'Vẫn nộp';
      b.st.textContent = 'Em còn ' + empty + ' câu bỏ trống. Làm nốt, hoặc bấm "Vẫn nộp".'; b.st.className = 'sb-status vx-st warn'; return;
    }
    b.confirm = false; b.btn.textContent = 'Nộp bài tập từ vựng';
    var right = grade(b, answers);
    b.btn.disabled = true; b.st.textContent = 'Đang nộp…'; b.st.className = 'sb-status vx-st';
    db.collection('books/' + myId + '/vocabex').add({ week: b.wk, at: new Date().toISOString(), gap: { score: right, total: answers.length, ans: answers },
      items: en.map(function(t, k){ return { n: String(k + 1), en: t }; }) }).then(function(){
      b.btn.disabled = false; b.btn.textContent = 'Nộp lại';
      b.st.textContent = 'Đã nộp! Phần 1 em đúng ' + right + '/' + answers.length + '. Phần dịch thầy chấm xong em sẽ có thông báo.'; b.st.className = 'sb-status vx-st good';
      b.sec.querySelectorAll('.vx-key').forEach(function(k){ k.hidden = false; });
      try{ window.dispatchEvent(new CustomEvent('i8:submitted', { detail: { section: 'vocab' + b.wk } })); }catch(e){}
    }, function(){ b.btn.disabled = false; b.st.textContent = 'Chưa nộp được, em thử lại sau ít phút nhé.'; b.st.className = 'sb-status vx-st warn'; });
  }
  function render(){
    boxes.forEach(function(b){
      var mine = subs.filter(function(d){ return d.week === b.wk; }), keep = {};
      b.hist.querySelectorAll('details[data-fbk]').forEach(function(x){ keep[x.dataset.fbk] = x.open; });
      b.hist.textContent = '';
      if(!mine.length){ b.hist.appendChild(el('p', 'sb-empty', 'Em chưa nộp lần nào.')); return; }
      b.sec.querySelectorAll('.vx-key').forEach(function(k){ k.hidden = false; });
      if(b.btn.textContent === 'Nộp bài tập từ vựng') b.btn.textContent = 'Nộp lại';
      var last = mine[0];
      if(!b.ins.some(function(i){ return i.classList.contains('ok') || i.classList.contains('bad'); })){
        var cur = b.ins.map(function(i){ return i.value.trim(); });
        if(cur.every(function(v){ return !v; })) b.ins.forEach(function(i, k){ i.value = last.ans[k] || ''; });
        if(b.ins.every(function(i, k){ return i.value.trim() === (last.ans[k] || ''); })) grade(b, last.ans);
      }
      var tr = (window.I8_VEX || {})[b.wk] || { gap: [], tr: [] };
      mine.forEach(function(d, i){
        var graded = !!(d.score || d.comment);
        var det = el('details', 'att'); det.dataset.fbk = 'vocab/' + d.id;
        if(keep.hasOwnProperty(det.dataset.fbk) ? keep[det.dataset.fbk] : (i === 0 && graded)) det.open = true;
        var sum = el('summary');
        sum.appendChild(el('span', 'att-score', 'Phần 1: ' + d.score1 + '/' + d.total1));
        sum.appendChild(el('span', 'att-when', fmtWhen(d.at)));
        sum.appendChild(graded ? el('span', 'pill good', 'Phần dịch: ' + (d.score || 'đã chấm')) : el('span', 'pill', 'Chờ thầy chấm phần dịch'));
        det.appendChild(sum);
        var wrong = d.ans.map(function(a, k){ return { k: k, a: a }; }).filter(function(x){
          var g = tr.gap[x.k]; return g && !String(g[1]).split('|').some(function(v){ return norm(v) === norm(x.a); });
        });
        if(wrong.length){
          det.appendChild(el('div', 'tr-k', 'Phần 1 · câu sai'));
          var ul = el('ul', 'vx-wrong');
          wrong.forEach(function(x){ var li = el('li'); li.appendChild(el('b', null, 'Câu ' + (x.k + 1) + ': ')); li.appendChild(el('s', null, x.a || '(bỏ trống)')); li.appendChild(document.createTextNode(' → ' + String(tr.gap[x.k][1]).split('|')[0])); ul.appendChild(li); });
          det.appendChild(ul);
        }
        det.appendChild(el('div', 'tr-k', 'Phần 2 · bài dịch của em'));
        d.items.forEach(function(it){
          var row = el('div', 'vx-hrow');
          row.appendChild(el('div', 'vx-hvi', it.n + '. ' + ((tr.tr[+it.n - 1] || [])[0] || '')));
          row.appendChild(el('div', 'essay-text', it.en || '(bỏ trống)'));
          if(d.fixes[it.n]){ row.appendChild(el('div', 'tr-k fix', 'Thầy sửa')); row.appendChild(el('div', 'tr-fix', String(d.fixes[it.n]).slice(0, 600))); }
          det.appendChild(row);
        });
        if(d.comment){ var fb = el('div', 'fb'); fb.appendChild(el('div', 'fb-k', 'Nhận xét')); fb.appendChild(el('div', 'fb-txt', d.comment)); det.appendChild(fb); }
        b.hist.appendChild(det);
      });
    });
  }
  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId || !a.canWrite){
      boxes.forEach(function(b){ b.hist.textContent = ''; b.hist.appendChild(el('p', 'sb-empty', 'Nộp bài chỉ được khi em mở trang bằng tài khoản thầy đã mời.')); });
      return;
    }
    db = a.db; myId = a.myId;
    boxes.forEach(function(b){ b.btn.disabled = false; });
    db.collection('books/' + myId + '/vocabex').orderBy('at', 'desc').limit(40).onSnapshot(function(snap){
      subs = snap.docs.map(function(d){
        var x = d.data() || {}, g = (x.gap && typeof x.gap === 'object') ? x.gap : {};
        return { id: d.id, seen: String(x.seen || ''), fbAt: String(x.fbAt || ''), week: +x.week || 1, at: String(x.at || ''),
                 score1: +g.score || 0, total1: +g.total || 0, ans: Array.isArray(g.ans) ? g.ans.map(function(v){ return String(v || ''); }) : [],
                 items: Array.isArray(x.items) ? x.items.map(function(i){ return { n: String((i && i.n) || ''), en: String((i && i.en) || '') }; }) : [],
                 score: String(x.score || '').slice(0, 10), comment: String(x.comment || '').slice(0, 6000), fixes: (x.fixes && typeof x.fixes === 'object') ? x.fixes : {} };
      });
      render();
      try{ window.I8_FBPUSH('vocab', subs.filter(function(d){ return d.score || d.comment || Object.keys(d.fixes).length; }).map(function(d){
        return { key: 'vocab/' + d.id, path: 'books/' + myId + '/vocabex/' + d.id, stamp: d.fbAt || d.at, seen: d.seen, week: d.week, when: d.fbAt || d.at,
                 label: 'Bài tập từ vựng · Tuần ' + d.week, what: d.score ? 'điểm ' + d.score : 'bài chấm' };
      })); }catch(e){}
    }, function(){});
  });
})();
