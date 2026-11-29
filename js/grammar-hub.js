
/* ---------- Grammar hub: bài học, bài tập tự chấm, lưu tiến độ, bảng theo dõi của thầy ---------- */
(function(){
  var G = window.I8_GRAMMAR, view = document.getElementById('viewGrammar');
  if(!G || !view) return;
  var hub = document.getElementById('grHub'), les = document.getElementById('grLesson'), trk = document.getElementById('grTrack');
  var FDG = window.I8_GRAMMAR_FD || { cats: [], lessons: {} };
  Object.keys(FDG.lessons).forEach(function(k){ G.lessons[k] = FDG.lessons[k]; });
  var CATS = G.cats, ORDER = [], TOTAL = 0, CATN = {}, zoneNow = '';
  function zsync(){
    var z = document.body.classList.contains('zone-fd') ? 'fd' : 'ielts';
    if(z === zoneNow) return false; zoneNow = z;
    CATS = z === 'fd' ? FDG.cats : G.cats; ORDER = []; CATN = {};
    CATS.forEach(function(c){ CATN[c.id] = c.name; c.lessons.forEach(function(id){ ORDER.push(id); }); });
    TOTAL = ORDER.length; current = null; return true;
  }
  zsync();
  var db = null, myId = null, isOwner = false, P = {}, loaded = false, current = null;
  var CK = 'i8-gr-cache';
  try{ P = JSON.parse(localStorage.getItem(CK) || '{}') || {}; }catch(e){ P = {}; }

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function h(tag, cls, html){ var e = el(tag, cls); e.innerHTML = html; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmt(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function status(id){ var x = P[id]; return !x ? 'none' : x.status === 'done' ? 'done' : 'progress'; }
  var SL = { none: 'Not Started', progress: 'In Progress', done: 'Completed' };
  var BTN = { none: 'Start', progress: 'Continue', done: 'Review' };
  function norm(s){
    s = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"');
    s = s.replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bshan't\b/g, 'shall not')
         .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');
    s = s.replace(/(\d)\s*°\s*c\b/g, '$1 degrees').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
    return s;
  }
  function same(a, list){ var n = norm(a); return list.some(function(x){ return norm(x) === n; }); }

  /* ---- lưu tiến độ ---- */
  function cache(){ try{ localStorage.setItem(CK, JSON.stringify(P)); }catch(e){} }
  function save(id, patch){
    var now = new Date().toISOString(), x = P[id] || { lesson: id, status: 'progress', started: now, tries: 0, practiced: [] };
    Object.keys(patch).forEach(function(k){ x[k] = patch[k]; });
    x.lesson = id; x.at = now; P[id] = x; cache();
    if(db && myId){ try{ Promise.resolve(db.collection('books/' + myId + '/grammar').doc(id).set(x)).catch(function(){}); }catch(e){} }
    return x;
  }
  function openLesson(id){
    if(!P[id]) save(id, { status: 'progress', started: new Date().toISOString(), tries: 0, practiced: [] });
    else if(db && myId) save(id, {});
  }

  /* ---- trang chủ ---- */
  function counts(){ var c = { done: 0, progress: 0, none: 0 }; ORDER.forEach(function(id){ c[status(id)]++; }); return c; }
  function renderHub(){
    hub.textContent = '';
    var c = counts(), pct = Math.round(c.done / TOTAL * 100);
    var ov = el('div', 'gr-over');
    var ring = h('div', 'gr-ring', '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="gr-ring-bg"/><circle cx="22" cy="22" r="19" class="gr-ring-fg" stroke-dasharray="' + (119.4 * pct / 100).toFixed(1) + ' 200"' + (pct ? '' : ' style="display:none"') + '/></svg><b>' + pct + '%</b>');
    ov.appendChild(ring);
    var ot = el('div', 'gr-over-t');
    ot.appendChild(el('div', 'gr-over-h', 'Tiến độ của em'));
    ot.appendChild(el('div', 'gr-over-n', c.done + ' / ' + TOTAL + ' bài đã hoàn thành'));
    var bar = el('div', 'gr-bar'); var fill = el('span'); fill.style.width = pct + '%'; bar.appendChild(fill); ot.appendChild(bar);
    var chips = el('div', 'gr-over-c');
    [['done', c.done + ' Completed'], ['progress', c.progress + ' In Progress'], ['none', c.none + ' Not Started']].forEach(function(z){ chips.appendChild(el('span', 'gr-st gr-st-' + z[0], z[1])); });
    ot.appendChild(chips); ov.appendChild(ot);
    var nx = ORDER.filter(function(id){ return status(id) === 'progress'; })[0] || ORDER.filter(function(id){ return status(id) === 'none'; })[0];
    if(nx){ var go = el('a', 'gr-go', (status(nx) === 'progress' ? 'Học tiếp: ' : 'Bắt đầu: ') + G.lessons[nx].title + ' →'); go.href = '#grammar/' + nx; ov.appendChild(go); }
    hub.appendChild(ov);
    var nav = el('div', 'gr-catnav');
    CATS.forEach(function(cat){ var a = el('a', null, cat.name); a.href = '#'; a.addEventListener('click', function(ev){ ev.preventDefault(); var t = document.getElementById('grc-' + cat.id); if(t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); nav.appendChild(a); });
    hub.appendChild(nav);
    CATS.forEach(function(cat, ci){
      var sec = el('section', 'gr-cat'); sec.id = 'grc-' + cat.id;
      var hd = el('div', 'gr-cat-h');
      hd.appendChild(el('span', 'gr-cat-no', String(ci + 1)));
      var ht = el('div'); ht.appendChild(el('h3', null, cat.name)); ht.appendChild(el('p', null, cat.sub)); hd.appendChild(ht);
      var dn = cat.lessons.filter(function(id){ return status(id) === 'done'; }).length;
      if(cat.lessons.length) hd.appendChild(el('span', 'gr-cat-c', dn + '/' + cat.lessons.length));
      sec.appendChild(hd);
      var grid = el('div', 'gr-grid');
      cat.lessons.forEach(function(id){ grid.appendChild(card(G.lessons[id])); });
      cat.soon.forEach(function(t){
        var cd = el('div', 'gr-card soon'); cd.appendChild(el('div', 'gr-card-t', t)); cd.appendChild(el('p', 'gr-card-d', 'Bài này thầy sẽ mở sau.'));
        var ft = el('div', 'gr-card-f'); ft.appendChild(el('span', 'gr-st gr-st-soon', 'Sắp có')); cd.appendChild(ft); grid.appendChild(cd);
      });
      sec.appendChild(grid); hub.appendChild(sec);
    });
  }
  function card(L){
    var st = status(L.id), cd = el('article', 'gr-card st-' + st);
    var top = el('div', 'gr-card-top');
    top.appendChild(el('span', 'gr-lv', L.level)); top.appendChild(el('span', 'gr-min', '⏱ ' + L.mins + ' phút'));
    cd.appendChild(top);
    cd.appendChild(el('div', 'gr-card-t', L.title));
    cd.appendChild(el('p', 'gr-card-d', L.desc));
    var ft = el('div', 'gr-card-f');
    ft.appendChild(el('span', 'gr-st gr-st-' + st, SL[st]));
    var a = el('a', 'gr-btn' + (st === 'done' ? ' ghost' : ''), BTN[st]); a.href = '#grammar/' + L.id; ft.appendChild(a);
    cd.appendChild(ft);
    return cd;
  }

  /* ---- trang bài học ---- */
  function partH(n, t, sub){ var d = el('div', 'gr-ph'); d.appendChild(el('span', 'gr-pn', n)); var w = el('div'); w.appendChild(el('h3', null, t)); if(sub) w.appendChild(el('p', null, sub)); d.appendChild(w); return d; }
  function renderLesson(id){
    var L = G.lessons[id]; les.textContent = '';
    if(!L){ les.appendChild(el('p', 'nb-empty', 'Không tìm thấy bài này.')); return; }
    var top = el('div', 'gr-ltop');
    var back = el('a', 'gr-back', '← Ngữ pháp'); back.href = '#grammar'; top.appendChild(back);
    les.appendChild(top);
    var head = el('div', 'gr-lhead');
    head.appendChild(el('div', 'gr-lcat', CATN[L.cat]));
    head.appendChild(el('h2', null, L.title));
    head.appendChild(el('p', 'gr-ldesc', L.desc));
    var meta = el('div', 'gr-lmeta');
    meta.appendChild(el('span', 'gr-lv', L.level)); meta.appendChild(el('span', 'gr-min', '⏱ ' + L.mins + ' phút'));
    var stc = el('span', 'gr-st gr-st-' + status(id), SL[status(id)]); stc.id = 'grLst'; meta.appendChild(stc);
    head.appendChild(meta);
    var steps = el('nav', 'gr-steps');
    [['u', '1 Understand'], ['s', '2 Structure'], ['e', '3 Examples'], ['m', '4 Mistakes'], ['i', L.z === 'fd' ? '5 Kiểm tra' : '5 IELTS'], ['p', 'Practice']].forEach(function(z){
      var a = el('a', null, z[1]); a.href = '#'; a.addEventListener('click', function(ev){ ev.preventDefault(); var t = document.getElementById('grp-' + z[0]); if(t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); steps.appendChild(a);
    });
    head.appendChild(steps);
    les.appendChild(head);

    var u = el('section', 'card gr-part'); u.id = 'grp-u';
    u.appendChild(partH('1', 'Understand', 'What is ' + L.title + '? When do we use it?'));
    u.appendChild(h('p', 'gr-what', L.what));
    var ul = el('div', 'gr-uses');
    L.uses.forEach(function(x){ var r = el('div', 'gr-use'); r.appendChild(h('div', 'gr-use-k', x[0])); r.appendChild(h('div', 'gr-use-ex', x[1])); ul.appendChild(r); });
    u.appendChild(ul);
    if(L.signals){ var sg = el('div', 'gr-sig'); sg.appendChild(el('b', null, 'Dấu hiệu / từ hay đi kèm: ')); sg.appendChild(h('span', null, L.signals)); u.appendChild(sg); }
    les.appendChild(u);

    var s = el('section', 'card gr-part'); s.id = 'grp-s';
    s.appendChild(partH('2', 'Structure', 'Công thức'));
    s.appendChild(h('div', 'gr-legend', '<span class="gf gf-s">Chủ ngữ</span><span class="gf gf-a">Trợ động từ / từ chức năng</span><span class="gf gf-v">Động từ / phần chính</span><span class="gf gf-n">not</span><span class="gf gf-w">Từ nối</span>'));
    var tb = el('div', 'gr-forms');
    L.structure.forEach(function(x){ var r = el('div', 'gr-form'); r.appendChild(h('div', 'gr-form-k', x[0])); var b = el('div', 'gr-form-b'); b.appendChild(h('div', 'gr-form-f', x[1])); b.appendChild(h('div', 'gr-form-ex', x[2])); r.appendChild(b); tb.appendChild(r); });
    s.appendChild(tb);
    if(L.note) s.appendChild(h('div', 'gr-note', '💡 ' + L.note));
    les.appendChild(s);

    var e = el('section', 'card gr-part'); e.id = 'grp-e';
    e.appendChild(partH('3', 'Examples', 'Ví dụ thực tế theo chủ đề'));
    var el2 = el('ul', 'gr-exs');
    L.examples.forEach(function(x){ var li = el('li'); li.appendChild(el('span', 'gr-topic', x[0])); li.appendChild(h('span', 'gr-ex', x[1])); el2.appendChild(li); });
    e.appendChild(el2); les.appendChild(e);

    var m = el('section', 'card gr-part'); m.id = 'grp-m';
    m.appendChild(partH('4', 'Common Mistakes', 'Lỗi hay gặp, đừng mắc nhé'));
    L.mistakes.forEach(function(x){ var b = el('div', 'gr-mis'); b.appendChild(el('div', 'gr-bad', '❌ ' + x[0])); b.appendChild(el('div', 'gr-good', '✅ ' + x[1])); b.appendChild(h('div', 'gr-why', x[2])); m.appendChild(b); });
    les.appendChild(m);

    var i = el('section', 'card gr-part'); i.id = 'grp-i';
    i.appendChild(partH('5', L.z === 'fd' ? 'Trong bài kiểm tra' : 'Grammar in IELTS', null));
    i.appendChild(h('p', 'gr-tip', L.ielts.tip));
    L.ielts.items.forEach(function(x){ var r = el('div', 'gr-ie'); r.appendChild(el('span', 'gr-topic', x[0])); r.appendChild(h('span', 'gr-ex', '“' + x[1] + '”')); i.appendChild(r); });
    les.appendChild(i);

    les.appendChild(practice(L));

    var k = ORDER.indexOf(id), pn = el('div', 'gr-pn2');
    if(k > 0){ var pv = el('a', 'gr-btn ghost', '← ' + G.lessons[ORDER[k - 1]].title); pv.href = '#grammar/' + ORDER[k - 1]; pn.appendChild(pv); } else pn.appendChild(el('span'));
    if(k < ORDER.length - 1){ var nx = el('a', 'gr-btn ghost', G.lessons[ORDER[k + 1]].title + ' →'); nx.href = '#grammar/' + ORDER[k + 1]; pn.appendChild(nx); }
    les.appendChild(pn);
  }

  /* ---- bài tập ---- */
  var TYPE = { mc: 'Choose the correct answer', fill: 'Complete the sentence', err: 'Find and correct the mistake', tr: 'Rewrite the sentence', open: 'Complete with your own ideas' };
  function practice(L){
    var sec = el('section', 'card gr-part gr-prac'); sec.id = 'grp-p';
    sec.appendChild(partH('✎', 'Practice', L.practice.length + ' câu · bấm "Kiểm tra đáp án" để tự chấm'));
    var last = P[L.id] && P[L.id].last;
    if(last && last.total) sec.appendChild(el('p', 'gr-lastsc', 'Lần làm gần nhất: ' + last.score + '/' + last.total + (P[L.id].done ? ' · hoàn thành lúc ' + fmt(P[L.id].done) : '')));
    var DK = 'i8-gr-d-' + L.id, draft = {};
    try{ draft = JSON.parse(localStorage.getItem(DK) || '{}') || {}; }catch(e){}
    var items = [];
    var ol = el('ol', 'gr-qs');
    L.practice.forEach(function(q, k){
      var li = el('li', 'gr-q'); li.dataset.t = q.t; li.dataset.n = String(k + 1);
      li.appendChild(el('div', 'gr-qt', TYPE[q.t]));
      var it = { q: q, li: li, get: null, set: null };
      if(q.t === 'mc'){
        li.appendChild(el('div', 'gr-qq', q.q));
        var opts = el('div', 'gr-opts'), name = 'gq-' + L.id + '-' + k;
        q.o.forEach(function(o, j){
          var lb = el('label', 'gr-opt'); var r = el('input'); r.type = 'radio'; r.name = name; r.value = String(j);
          lb.appendChild(r); lb.appendChild(el('span', 'gr-optl', String.fromCharCode(65 + j) + '.')); lb.appendChild(el('span', null, o)); opts.appendChild(lb);
        });
        li.appendChild(opts);
        it.get = function(){ var c = opts.querySelector('input:checked'); return c ? c.value : ''; };
        it.set = function(v){ opts.querySelectorAll('input').forEach(function(r){ r.checked = r.value === String(v); }); };
      } else if(q.t === 'fill'){
        var parts = q.q.split('_____'), row = el('div', 'gr-qq');
        row.appendChild(document.createTextNode(parts[0]));
        var inp = el('input', 'gr-in'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('aria-label', 'Câu ' + (k + 1));
        row.appendChild(inp); row.appendChild(document.createTextNode(parts[1] || '')); li.appendChild(row);
        it.get = function(){ return inp.value.trim(); }; it.set = function(v){ inp.value = v || ''; };
      } else {
        li.appendChild(el('div', 'gr-qq' + (q.t === 'err' ? ' gr-errq' : ''), q.t === 'err' ? '“' + q.q + '”' : q.q));
        var w = el('div', 'gr-wr');
        if(q.t === 'tr') w.appendChild(el('span', 'gr-pre', '→ ' + q.p + ' …'));
        var ta = el('textarea', 'gr-ta'); ta.rows = 2; ta.maxLength = 400; ta.spellcheck = false;
        ta.placeholder = q.t === 'err' ? 'Viết lại cả câu đã sửa' : q.t === 'tr' ? 'Viết cả câu, bắt đầu bằng "' + q.p + '"' : 'Viết câu của em';
        ta.setAttribute('aria-label', 'Câu ' + (k + 1)); w.appendChild(ta); li.appendChild(w);
        it.get = function(){ return ta.value.trim(); }; it.set = function(v){ ta.value = v || ''; };
      }
      li.appendChild(el('div', 'gr-res'));
      if(draft[k] != null) it.set(draft[k]);
      items.push(it); ol.appendChild(li);
    });
    sec.appendChild(ol);
    var bar = el('div', 'gr-pbar');
    var chk = el('button', 'submit-btn', 'Kiểm tra đáp án'); chk.type = 'button';
    var st = el('span', 'sb-status'); st.setAttribute('aria-live', 'polite');
    bar.appendChild(chk); bar.appendChild(st); sec.appendChild(bar);
    var sum = el('div', 'gr-sum'); sum.hidden = true; sec.insertBefore(sum, ol);
    sec.addEventListener('input', function(){ var d = {}; items.forEach(function(it, k){ var v = it.get(); if(v !== '') d[k] = v; }); try{ localStorage.setItem(DK, JSON.stringify(d)); }catch(e){} });
    sec.addEventListener('change', function(){ sec.dispatchEvent(new Event('input')); });
    chk.addEventListener('click', function(){
      var miss = []; items.forEach(function(it, k){ if(it.get() === '') miss.push(k + 1); });
      if(miss.length){ st.textContent = 'Em còn câu ' + miss.join(', ') + ' chưa làm. Làm đủ hết rồi kiểm tra nhé.'; st.className = 'sb-status warn';
        items[miss[0] - 1].li.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      st.textContent = ''; st.className = 'sb-status';
      var right = 0, total = 0;
      items.forEach(function(it){
        var q = it.q, v = it.get(), ok = null, res = it.li.querySelector('.gr-res'); res.innerHTML = '';
        if(q.t === 'mc') ok = +v === q.a;
        else if(q.t === 'fill' || q.t === 'err') ok = same(v, q.a);
        else if(q.t === 'tr') ok = same(v, q.a) || same(q.p + ' ' + v, q.a);
        it.li.classList.remove('ok', 'bad', 'self');
        if(ok === null){ it.li.classList.add('self'); res.appendChild(el('div', 'gr-r-h self', '✍ Câu tự viết: so sánh với câu mẫu')); res.appendChild(el('div', 'gr-r-a', 'Câu mẫu: ' + q.s)); }
        else {
          total++; if(ok) right++;
          it.li.classList.add(ok ? 'ok' : 'bad');
          res.appendChild(el('div', 'gr-r-h ' + (ok ? 'ok' : 'bad'), ok ? '✓ Đúng' : '✗ Chưa đúng'));
          if(!ok || q.t !== 'mc') res.appendChild(el('div', 'gr-r-a', 'Đáp án: ' + (q.t === 'mc' ? String.fromCharCode(65 + q.a) + '. ' + q.o[q.a] : q.a[0])));
          if(!ok && q.a.length > 1 && q.t !== 'mc' && q.t !== 'fill') res.appendChild(el('div', 'gr-r-alt', 'Cũng đúng: ' + q.a.slice(1, 3).join(' · ')));
        }
        res.appendChild(el('div', 'gr-r-e', q.e));
      });
      sec.classList.add('checked'); sec.classList.remove('only-wrong');
      try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'grammar', id: DK } })); }catch(e){}
      sum.hidden = false; sum.textContent = '';
      sum.appendChild(el('div', 'gr-sum-sc', 'You got ' + right + '/' + total + '.'));
      var selfN = items.length - total;
      if(selfN) sum.appendChild(el('div', 'gr-sum-t', '+ ' + selfN + ' câu tự viết: không chấm điểm, em so với câu mẫu nhé.'));
      sum.appendChild(el('div', 'gr-sum-t', right === total ? 'Tuyệt vời! Em đã hoàn thành bài này.' : 'Xem lại những câu sai bên dưới rồi làm lại nhé. Bài này đã được ghi là hoàn thành.'));
      var sb = el('div', 'gr-sum-b');
      if(right < total){ var ow = el('button', 'gr-btn ghost', 'Chỉ xem câu sai'); ow.type = 'button'; ow.addEventListener('click', function(){ var on = sec.classList.toggle('only-wrong'); ow.textContent = on ? 'Xem tất cả câu' : 'Chỉ xem câu sai'; }); sb.appendChild(ow); }
      var rt = el('button', 'gr-btn', 'Làm lại'); rt.type = 'button';
      rt.addEventListener('click', function(){
        items.forEach(function(it){ it.set(''); it.li.classList.remove('ok', 'bad', 'self'); it.li.querySelector('.gr-res').innerHTML = ''; });
        try{ localStorage.removeItem(DK); }catch(e){}
        sec.classList.remove('checked', 'only-wrong'); sum.hidden = true; ol.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      sb.appendChild(rt); sum.appendChild(sb);
      sum.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var now = new Date().toISOString(), x = P[L.id] || {};
      var pr = (x.practiced || []).concat([now]).slice(-20);
      save(L.id, { status: 'done', done: x.done || now, tries: (+x.tries || 0) + 1, practiced: pr, last: { score: right, total: total } });
      var sc = document.getElementById('grLst'); if(sc){ sc.className = 'gr-st gr-st-done'; sc.textContent = SL.done; }
    });
    return sec;
  }

  /* ---- bảng theo dõi của thầy ---- */
  var tq = '', tl = '', ts = '';
  function students(){ return (window.I8_CLS_DATA ? window.I8_CLS_DATA() : []).filter(function(s){ return !s.self; }); }
  function gmap(s){ var m = {}; (s.grammar || []).forEach(function(x){ m[x.lesson] = x; }); return m; }
  function gst(x){ return !x ? 'none' : x.status === 'done' ? 'done' : 'progress'; }
  function renderTrack(){
    trk.textContent = '';
    var list = students();
    var hd = el('div', 'gr-th');
    hd.appendChild(el('h3', null, 'Theo dõi Ngữ pháp'));
    hd.appendChild(el('p', null, 'Học sinh tự học và tự chấm. Bảng này chỉ cho thầy biết em nào đã mở bài, đã làm xong bài nào và vào lúc nào.'));
    trk.appendChild(hd);
    var ctl = el('div', 'gr-tctl');
    var q = el('input', 'gr-tq'); q.type = 'search'; q.placeholder = 'Tìm học sinh…'; q.value = tq; q.setAttribute('aria-label', 'Tìm học sinh');
    var sl = el('select'); sl.setAttribute('aria-label', 'Lọc theo bài');
    var o0 = el('option', null, 'Tất cả bài học'); o0.value = ''; sl.appendChild(o0);
    CATS.forEach(function(c){ if(!c.lessons.length) return; var og = document.createElement('optgroup'); og.label = c.name; c.lessons.forEach(function(id){ var o = el('option', null, G.lessons[id].title); o.value = id; og.appendChild(o); }); sl.appendChild(og); });
    sl.value = tl;
    var ss = el('select'); ss.setAttribute('aria-label', 'Lọc theo trạng thái');
    [['', 'Mọi trạng thái'], ['done', 'Completed'], ['progress', 'In Progress'], ['none', 'Not Started']].forEach(function(z){ var o = el('option', null, z[1]); o.value = z[0]; ss.appendChild(o); });
    ss.value = ts;
    ctl.appendChild(q); ctl.appendChild(sl); ctl.appendChild(ss); trk.appendChild(ctl);
    q.addEventListener('input', function(){ tq = q.value; draw(); });
    sl.addEventListener('change', function(){ tl = sl.value; draw(); });
    ss.addEventListener('change', function(){ ts = ss.value; draw(); });
    var box = el('div', 'gr-tbox'); trk.appendChild(box);
    function draw(){
      box.textContent = '';
      if(!window.I8_CLS_DATA){ box.appendChild(el('p', 'nb-empty', 'Đang tải danh sách lớp…')); return; }
      var rows = list.filter(function(s){ return !tq || s.name.toLowerCase().indexOf(tq.toLowerCase().trim()) >= 0; });
      if(!list.length){ box.appendChild(el('p', 'nb-empty', 'Đang tải danh sách lớp, hoặc chưa có học sinh nào vào trang.')); return; }
      if(tl){
        var L = G.lessons[tl], tb = el('table', 'gr-table');
        tb.appendChild(h('thead', null, '<tr><th>Học sinh</th><th>Trạng thái</th><th>Bắt đầu</th><th>Hoàn thành</th><th>Lần làm bài gần nhất</th><th>Số lần làm</th></tr>'));
        var body = el('tbody'), n = 0;
        rows.forEach(function(s){
          var x = gmap(s)[tl], stv = gst(x); if(ts && ts !== stv) return; n++;
          var tr = el('tr'); tr.appendChild(el('td', 'gr-tn', s.name));
          var td = el('td'); td.appendChild(el('span', 'gr-st gr-st-' + stv, SL[stv])); tr.appendChild(td);
          tr.appendChild(el('td', null, x ? fmt(x.started) : '–'));
          tr.appendChild(el('td', null, x && x.done ? fmt(x.done) : '–'));
          tr.appendChild(el('td', null, x && x.practiced && x.practiced.length ? fmt(x.practiced[x.practiced.length - 1]) : '–'));
          tr.appendChild(el('td', null, x ? String(+x.tries || 0) : '0'));
          body.appendChild(tr);
        });
        tb.appendChild(body);
        box.appendChild(el('div', 'gr-tcap', L.title + ' · ' + n + ' học sinh'));
        var wrap = el('div', 'gr-twrap'); wrap.appendChild(tb); box.appendChild(wrap);
        if(!n) box.appendChild(el('p', 'nb-empty', 'Không có học sinh nào khớp bộ lọc.'));
        return;
      }
      // tổng quan từng học sinh
      var tb2 = el('table', 'gr-table');
      tb2.appendChild(h('thead', null, '<tr><th>Học sinh</th><th>Overall progress</th><th>Completed</th><th>In Progress</th><th>Not Started</th><th>Hoạt động gần nhất</th></tr>'));
      var b2 = el('tbody'), n2 = 0;
      rows.forEach(function(s){
        var m = gmap(s), c = { done: 0, progress: 0, none: 0 }, lastAt = '';
        ORDER.forEach(function(id){ c[gst(m[id])]++; if(m[id] && m[id].at > lastAt) lastAt = m[id].at; });
        if(ts && !c[ts]) return; n2++;
        var pct = Math.round(c.done / TOTAL * 100);
        var tr = el('tr', 'gr-trow'); tr.tabIndex = 0;
        tr.appendChild(el('td', 'gr-tn', s.name));
        var pg = el('td'); var pb = el('div', 'gr-tpb'); var bb = el('div', 'gr-bar'); var f = el('span'); f.style.width = pct + '%'; bb.appendChild(f); pb.appendChild(bb); pb.appendChild(el('b', null, pct + '%')); pg.appendChild(pb); tr.appendChild(pg);
        tr.appendChild(el('td', 'gr-tc done', String(c.done))); tr.appendChild(el('td', 'gr-tc progress', String(c.progress))); tr.appendChild(el('td', 'gr-tc none', String(c.none)));
        tr.appendChild(el('td', null, lastAt ? fmt(lastAt) : '–'));
        var det = el('tr', 'gr-tdet'); det.hidden = true; var dtd = el('td'); dtd.colSpan = 6; det.appendChild(dtd);
        function toggle(){
          det.hidden = !det.hidden; tr.classList.toggle('open', !det.hidden);
          if(!det.hidden && !dtd.firstChild){
            var ul = el('div', 'gr-tlist');
            ORDER.forEach(function(id){
              var x = m[id], stv = gst(x), r = el('div', 'gr-tli');
              r.appendChild(el('span', 'gr-tli-n', G.lessons[id].title));
              r.appendChild(el('span', 'gr-st gr-st-' + stv, SL[stv]));
              r.appendChild(el('span', 'gr-tli-t', x ? (x.done ? 'Xong ' + fmt(x.done) : 'Mở ' + fmt(x.started)) + (x.practiced && x.practiced.length ? ' · làm bài ' + x.practiced.length + ' lần, gần nhất ' + fmt(x.practiced[x.practiced.length - 1]) : '') : ''));
              ul.appendChild(r);
            });
            dtd.appendChild(ul);
          }
        }
        tr.addEventListener('click', toggle); tr.addEventListener('keydown', function(ev){ if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); toggle(); } });
        b2.appendChild(tr); b2.appendChild(det);
      });
      tb2.appendChild(b2);
      box.appendChild(el('div', 'gr-tcap', 'Tổng quan · ' + n2 + ' học sinh · bấm vào một em để xem từng bài'));
      var w2 = el('div', 'gr-twrap'); w2.appendChild(tb2); box.appendChild(w2);
      // bảng chi tiết theo bài
      var mt = el('table', 'gr-table gr-matrix');
      var hr = '<tr><th class="gr-sticky">Học sinh</th>' + ORDER.map(function(id, k){ return '<th title="' + G.lessons[id].title.replace(/"/g, '&quot;') + '"><span>' + (k + 1) + '</span></th>'; }).join('') + '</tr>';
      mt.appendChild(h('thead', null, hr));
      var mb = el('tbody');
      rows.forEach(function(s){
        var m = gmap(s), tr = el('tr'); tr.appendChild(el('td', 'gr-sticky gr-tn', s.name));
        ORDER.forEach(function(id){ var x = m[id], stv = gst(x), td = el('td', 'gr-mc ' + stv, stv === 'done' ? '✓' : stv === 'progress' ? '◐' : '·');
          td.title = G.lessons[id].title + ': ' + SL[stv] + (x && x.done ? ' · ' + fmt(x.done) : x ? ' · mở ' + fmt(x.started) : ''); tr.appendChild(td); });
        mb.appendChild(tr);
      });
      mt.appendChild(mb);
      box.appendChild(el('div', 'gr-tcap', 'Bảng chi tiết theo bài (số = thứ tự bài, xem danh sách bên dưới; rê chuột vào ô để xem giờ)'));
      var w3 = el('div', 'gr-twrap'); w3.appendChild(mt); box.appendChild(w3);
      var lg = el('div', 'gr-legend2');
      lg.appendChild(h('span', null, '<b class="gr-mc done">✓</b> Completed')); lg.appendChild(h('span', null, '<b class="gr-mc progress">◐</b> In Progress')); lg.appendChild(h('span', null, '<b class="gr-mc none">·</b> Not Started'));
      box.appendChild(lg);
      var keyl = el('ol', 'gr-keyl'); ORDER.forEach(function(id){ keyl.appendChild(el('li', null, G.lessons[id].title)); }); box.appendChild(keyl);
    }
    draw();
    trk._draw = function(){ list = students(); draw(); };
  }

  /* ---- điều hướng ---- */
  var seg = document.getElementById('grSeg');
  function route(){
    var hs = (location.hash || '').replace(/^#/, '');
    if(!/^grammar(\/|$)/.test(hs)) return;
    zsync();
    var sub = hs.slice(8);
    if(seg) seg.hidden = !isOwner;
    if(sub === 'track' && isOwner){
      hub.hidden = true; les.hidden = true; trk.hidden = false; current = null; renderTrack();
    } else if(sub && G.lessons[sub]){
      hub.hidden = true; trk.hidden = true; les.hidden = false;
      if(current !== sub){ current = sub; renderLesson(sub); window.scrollTo(0, 0); openLesson(sub); }
    } else {
      les.hidden = true; trk.hidden = true; hub.hidden = false; current = null; renderHub();
    }
    if(seg) seg.querySelectorAll('a').forEach(function(a){ a.classList.toggle('on', (sub === 'track') === (a.dataset.k === 'track')); });
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('i8:clsdata', function(){ if(!trk.hidden && trk._draw) trk._draw(); });
  route();
  window.CLS_AUTH.then(function(a){
    isOwner = !!a.isOwner;
    if(!a.db || !a.myId || !a.canWrite){ route(); return; }
    db = a.db; myId = a.myId;
    // đẩy tiến độ đã có trên máy (nếu trước đó chưa lưu được) lên hệ thống
    var pending = Object.keys(P);
    db.collection('books/' + myId + '/grammar').orderBy('at', 'desc').limit(200).onSnapshot(function(snap){
      var srv = {};
      snap.docs.forEach(function(d){ var x = d.data() || {}; if(x.lesson || d.id) srv[d.id] = {
        lesson: String(x.lesson || d.id), status: x.status === 'done' ? 'done' : 'progress', started: String(x.started || ''), at: String(x.at || ''),
        done: String(x.done || ''), tries: +x.tries || 0, practiced: Array.isArray(x.practiced) ? x.practiced.map(String).slice(-20) : [],
        last: (x.last && typeof x.last === 'object') ? { score: +x.last.score || 0, total: +x.last.total || 0 } : null }; });
      if(!loaded){
        loaded = true;
        pending.forEach(function(id){ var l = P[id], s = srv[id]; if(!G.lessons[id] || !l) return;
          if(!s || (l.status === 'done' && s.status !== 'done') || (l.tries || 0) > (s.tries || 0)){ srv[id] = l; try{ db.collection('books/' + myId + '/grammar').doc(id).set(l); }catch(e){} } });
      }
      P = srv; cache();
      if(!hub.hidden) renderHub();
      var sc = document.getElementById('grLst'); if(sc && current){ var stv = status(current); sc.className = 'gr-st gr-st-' + stv; sc.textContent = SL[stv]; }
    }, function(){});
    if(current && !P[current]) openLesson(current);
    route();
  });
})();
