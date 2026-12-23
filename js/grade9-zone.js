/* ---------- Khu Lớp 9: lộ trình theo tuần → chủ đề → Khái niệm + Bài tập ----------
   Học sinh: làm bài ngay trên web, tự lưu nháp (máy + sổ của em), nộp bài, xem đúng sai và giải thích.
   Thầy (chủ trang / người sửa trang): #g9/class xem mọi bài đã nộp và bài đang làm dở của từng em.
   Dữ liệu: books/<uid>/g9/drafts = { w1_<chủ đề>: { a:[…], at } }, books/<uid>/g9/a_<thời gian> = một lần nộp. */
(function(){
  var G9 = window.I8_G9, view = document.getElementById('viewG9');
  if(!G9 || !view) return;
  var W = G9.weeks, WN = Object.keys(W).map(Number).sort(function(a, b){ return a - b; });
  var me = null, db = null, isOwner = false, teacher = false;

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function A(href, cls, text){ var a = el('a', cls, text); a.href = href; return a; }
  function html(tag, cls, h){ var e = el(tag, cls); e.innerHTML = h; return e; }
  function plain(h){ var d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function p2(n){ return String(n).padStart(2, '0'); }
  function when(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getHours()) + ':' + p2(d.getMinutes()) + ' · ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }
  /* so đáp án: không phân biệt hoa thường, dấu câu, viết tắt (don't = do not) */
  function nz(s){
    s = String(s == null ? '' : s).toLowerCase().replace(/[’‘`]/g, "'");
    s = s.replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/n't\b/g, ' not').replace(/'ll\b/g, ' will').replace(/'re\b/g, ' are').replace(/'m\b/g, ' am').replace(/'ve\b/g, ' have');
    s = s.replace(/\bcan not\b/g, 'cannot').replace(/[.,!?;:"“”…]/g, ' ').replace(/\s+/g, ' ').trim();
    return s;
  }
  function topic(n, id){ var w = W[n]; if(!w) return null; for(var i = 0; i < w.topics.length; i++) if(w.topics[i].id === id) return w.topics[i]; return null; }
  function key(n, id){ return 'w' + n + '_' + id; }
  function speak(t){ try{ var s = window.speechSynthesis; if(!s) return; s.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.85; s.speak(u); }catch(e){} }

  /* ===== nháp ===== */
  var DR = {};
  function drKey(){ return 'i8-g9-dr-' + (me || 'anon'); }
  function drLoad(){ try{ DR = JSON.parse(localStorage.getItem(drKey()) || '{}') || {}; }catch(e){ DR = {}; } }
  function drStore(){ try{ localStorage.setItem(drKey(), JSON.stringify(DR)); }catch(e){} }
  function drMerge(o){ var ch = false; Object.keys(o || {}).forEach(function(k){ var x = o[k]; if(!/^w\d+_/.test(k)) return; if(x === null || (x && x.del)){ if(DR[k] && (!x || String(x.at || '') >= String(DR[k].at || ''))){ delete DR[k]; ch = true; } return; } if(x && x.a && (!DR[k] || String(x.at || '') > String(DR[k].at || ''))){ DR[k] = x; ch = true; } }); if(ch) drStore(); return ch; }
  var drT = 0, drPend = {}, onSaved = null;
  function drPush(){
    var o = drPend; drPend = {};
    if(!Object.keys(o).length || !db || !me || isOwner){ if(onSaved) onSaved(!db || isOwner ? 'local' : 'ok'); return; }
    try{ Promise.resolve(db.collection('books/' + me + '/g9').doc('drafts').set(JSON.parse(JSON.stringify(o)), { merge: true })).then(function(){ if(onSaved) onSaved('ok'); }, function(){ if(onSaved) onSaved('err'); }); }catch(e){ if(onSaved) onSaved('err'); }
  }
  function drSave(k, a){ var x = { a: a, at: new Date().toISOString() }; DR[k] = x; drStore(); drPend[k] = x; clearTimeout(drT); drT = setTimeout(drPush, 1200); }
  function drClear(k){ var at = new Date().toISOString(); delete DR[k]; drStore(); drPend[k] = { del: 1, at: at }; clearTimeout(drT); drT = setTimeout(drPush, 300); }

  /* ===== bài đã nộp ===== */
  var ATT = [], ATTID = {};
  function atKey(){ return 'i8-g9-att-' + (me || 'anon'); }
  function atAdd(a){ if(!a || !a.id || ATTID[a.id]) return false; ATTID[a.id] = 1; ATT.push(a); return true; }
  function atLoad(){ ATT = []; ATTID = {}; try{ (JSON.parse(localStorage.getItem(atKey()) || '[]') || []).forEach(atAdd); }catch(e){} }
  function atStore(){ try{ localStorage.setItem(atKey(), JSON.stringify(ATT)); }catch(e){} }
  function lastAtt(k){ var b = null; ATT.forEach(function(a){ if(a.k === k && (!b || String(a.at) > String(b.at))) b = a; }); return b; }

  /* ===== chấm ===== */
  function answered(q, v){
    if(q.k === 'mc') return v != null && v !== '';
    if(q.k === 'gap') return !!(v && v.length && v.every(function(x){ return String(x || '').trim(); }));
    return !!String(v || '').trim();
  }
  function check(q, v){
    if(q.k === 'mc') return v === q.a;
    if(q.k === 'gap') return !!(v && q.a.every(function(acc, j){ var s = nz(v[j]); return acc.some(function(x){ return nz(x) === s; }); }));
    var s = nz(v); return q.a.some(function(x){ return nz(x) === s; });
  }
  function rightTxt(q){ if(q.k === 'mc') return plain(q.o[q.a]); if(q.k === 'gap') return q.a.map(function(x){ return x[0]; }).join(' / '); return q.a[0]; }
  function mineTxt(q, v){
    if(!answered(q, v) && !(q.k === 'gap' && v && v.some(function(x){ return String(x || '').trim(); }))) return '(bỏ trống)';
    if(q.k === 'mc') return plain(q.o[v]); if(q.k === 'gap') return v.map(function(x){ return String(x || '').trim() || '…'; }).join(' / '); return String(v).trim();
  }
  function qText(q){ return plain(q.q) + (q.k === 'mc' && q.say ? '' : ''); }

  /* ===== khung trang ===== */
  function head(kick, title, sub){
    var h = el('div', 'g9-head'); if(kick) h.appendChild(kick); h.appendChild(el('h2', null, title)); if(sub) h.appendChild(el('p', null, sub)); return h;
  }
  function back(href, text){ return A(href, 'g9-back', '← ' + text); }

  function statusOf(n, t){
    var k = key(n, t.id), d = DR[k], la = lastAtt(k);
    if(d && d.a){ var c = 0; t.qs.forEach(function(q, i){ if(answered(q, d.a[i])) c++; }); return { c: 'draft', t: 'Đang làm · ' + c + '/' + t.qs.length + ' câu' }; }
    if(la) return { c: la.ok / la.tot >= 0.8 ? 'good' : 'done', t: 'Đã nộp · ' + la.ok + '/' + la.tot + ' đúng' };
    return { c: '', t: 'Chưa làm' };
  }

  /* ===== lộ trình ===== */
  function drawRoad(){
    view.textContent = '';
    view.appendChild(head(null, 'Lớp 9', 'Mỗi tuần có vài chủ đề. Mỗi chủ đề: đọc Khái niệm, rồi làm Bài tập và nộp cho thầy.'));
    var list = el('div', 'g9-weeks');
    WN.forEach(function(n){
      var w = W[n], done = 0; w.topics.forEach(function(t){ if(lastAtt(key(n, t.id))) done++; });
      var a = A('#g9/week-' + n, 'g9-week');
      a.appendChild(el('span', 'g9-wn', String(n)));
      var tx = el('span', 'g9-wt'); tx.appendChild(el('b', null, w.t)); tx.appendChild(el('span', null, w.sub)); a.appendChild(tx);
      var pr = el('span', 'g9-wp'); pr.appendChild(el('b', null, done + '/' + w.topics.length)); pr.appendChild(el('span', null, 'đã nộp')); a.appendChild(pr);
      list.appendChild(a);
    });
    var nx = el('div', 'g9-week soon'); nx.appendChild(el('span', 'g9-wn', String((WN[WN.length - 1] || 0) + 1)));
    var t2 = el('span', 'g9-wt'); t2.appendChild(el('b', null, 'Week ' + ((WN[WN.length - 1] || 0) + 1))); t2.appendChild(el('span', null, 'Sắp có')); nx.appendChild(t2); list.appendChild(nx);
    view.appendChild(list);
  }

  /* ===== tuần ===== */
  function drawWeek(n){
    var w = W[n]; if(!w){ location.replace('#g9'); return; }
    view.textContent = '';
    view.appendChild(back('#g9', 'Lộ trình'));
    view.appendChild(head(null, w.t, w.sub));
    var list = el('div', 'g9-topics');
    w.topics.forEach(function(t, i){
      var a = A('#g9/week-' + n + '/' + t.id, 'g9-topic');
      a.appendChild(el('span', 'g9-tic', t.ic));
      var tx = el('span', 'g9-tt'); tx.appendChild(el('b', null, (i + 1) + '. ' + t.t)); tx.appendChild(el('span', null, t.vi + ' · ' + t.qs.length + ' câu')); a.appendChild(tx);
      var st = statusOf(n, t); a.appendChild(el('span', 'g9-st ' + st.c, st.t));
      list.appendChild(a);
    });
    view.appendChild(list);
  }

  /* ===== chủ đề: khái niệm + bài tập ===== */
  function drawTopic(n, id, mode){
    var t = topic(n, id); if(!t){ location.replace('#g9/week-' + n); return; }
    var k = key(n, id);
    view.textContent = '';
    view.appendChild(back('#g9/week-' + n, W[n].t));
    view.appendChild(head(el('div', 'g9-kick', t.ic + ' ' + W[n].t), t.t, t.vi));
    var seg = el('div', 'g9-seg'); seg.setAttribute('role', 'tablist');
    var bC = el('button', null, '📘 Khái niệm'), bE = el('button', null, '✏️ Bài tập');
    bC.type = bE.type = 'button'; seg.appendChild(bC); seg.appendChild(bE); view.appendChild(seg);
    var pC = html('div', 'g9-concept', t.concept), pE = el('div', 'g9-ex-wrap');
    view.appendChild(pC); view.appendChild(pE);
    var goEx = el('button', 'g9-btn', 'Làm bài tập ✏️'); goEx.type = 'button'; pC.appendChild(goEx);
    function show(m){ var c = m === 'c'; pC.hidden = !c; pE.hidden = c; bC.classList.toggle('on', c); bE.classList.toggle('on', !c); bC.setAttribute('aria-selected', c); bE.setAttribute('aria-selected', !c); }
    bC.addEventListener('click', function(){ show('c'); });
    bE.addEventListener('click', function(){ show('e'); });
    goEx.addEventListener('click', function(){ show('e'); window.scrollTo(0, seg.getBoundingClientRect().top + window.scrollY - 70); });
    var la = lastAtt(k);
    if(DR[k] && DR[k].a) form(t, n, k, pE, DR[k].a);
    else if(la && mode !== 'new') result(t, n, k, pE, la);
    else form(t, n, k, pE, null);
    show(mode || (DR[k] || la ? 'e' : 'c'));
  }

  function form(t, n, k, box, saved){
    box.textContent = '';
    var ans = t.qs.map(function(q, i){ var v = saved ? saved[i] : null; if(q.k === 'gap'){ var nb = (q.q.match(/___/g) || []).length; v = (v && v.slice ? v.slice(0, nb) : []); while(v.length < nb) v.push(''); } return v == null ? null : v; });
    var bar = el('div', 'g9-bar'), prog = el('div', 'g9-prog'), pf = el('i'), info = el('div', 'g9-info'), cnt = el('b'), sv = el('span', 'g9-sv');
    prog.appendChild(pf); info.appendChild(cnt); info.appendChild(sv);
    var sub = el('button', 'g9-btn g9-sub', 'Nộp bài'); sub.type = 'button';
    var cards = [];
    function count(){ var c = 0; t.qs.forEach(function(q, i){ if(answered(q, ans[i])) c++; }); return c; }
    function paint(){ var c = count(); cnt.textContent = 'Đã làm ' + c + '/' + t.qs.length + ' câu'; pf.style.width = (c / t.qs.length * 100) + '%'; cards.forEach(function(cd, i){ cd.classList.toggle('did', answered(t.qs[i], ans[i])); }); sub.dataset.sure = ''; sub.textContent = 'Nộp bài'; }
    onSaved = function(s){ sv.textContent = s === 'err' ? '⚠️ Chưa lưu lên mạng, vẫn lưu trên máy' : s === 'local' ? '💾 Đã lưu nháp trên máy · ' + when(new Date().toISOString()).slice(0, 5) : '💾 Đã lưu nháp · ' + when(new Date().toISOString()).slice(0, 5); };
    function changed(){ paint(); sv.textContent = 'Đang lưu…'; drSave(k, ans); }
    if(saved && DR[k]) sv.textContent = '💾 Nháp lưu lúc ' + when(DR[k].at);

    var intro = el('p', 'g9-hint', 'Bài làm tự lưu nháp. Em có thể thoát ra rồi vào làm tiếp. Làm xong bấm “Nộp bài” ở cuối trang.');
    box.appendChild(intro);
    t.qs.forEach(function(q, i){
      var cd = el('div', 'g9-q'); cards.push(cd);
      var top = el('div', 'g9-qh'); top.appendChild(el('span', 'g9-qn', 'Câu ' + (i + 1)));
      top.appendChild(el('span', 'g9-qk', q.k === 'mc' ? 'Chọn đáp án' : q.k === 'gap' ? 'Điền vào chỗ trống' : 'Viết lại câu'));
      cd.appendChild(top);
      if(q.k === 'mc'){
        var qr = el('div', 'g9-qt'); qr.innerHTML = q.q;
        if(q.say){ var sp = el('button', 'g9-say', '🔊'); sp.type = 'button'; sp.setAttribute('aria-label', 'Nghe từ'); sp.addEventListener('click', function(){ speak(q.say); }); qr.appendChild(sp); }
        cd.appendChild(qr);
        var ops = el('div', 'g9-ops' + (q.row ? ' row' : '')), btns = [];
        q.o.forEach(function(o, j){
          var b = el('button', 'g9-op'); b.type = 'button'; b.innerHTML = (q.row ? '' : '<span class="g9-ol">' + 'ABCD'[j] + '</span>') + '<span>' + o + '</span>';
          if(ans[i] === j) b.classList.add('on');
          b.addEventListener('click', function(){ ans[i] = j; btns.forEach(function(x, jj){ x.classList.toggle('on', jj === j); }); changed(); });
          btns.push(b); ops.appendChild(b);
        });
        cd.appendChild(ops);
      } else if(q.k === 'gap'){
        var parts = q.q.split('___'), qt = el('div', 'g9-qt g9-gapq');
        parts.forEach(function(p, j){
          qt.appendChild(document.createTextNode(p));
          if(j < parts.length - 1){
            var inp = el('input', 'g9-in'); inp.type = 'text'; inp.value = ans[i][j] || ''; inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.spellcheck = false; inp.setAttribute('aria-label', 'Chỗ trống ' + (j + 1));
            inp.addEventListener('input', function(){ ans[i][j] = inp.value; changed(); });
            qt.appendChild(inp);
          }
        });
        cd.appendChild(qt);
      } else {
        cd.appendChild(el('div', 'g9-qt g9-orig', q.q));
        if(q.lead) cd.appendChild(el('div', 'g9-lead', '→ ' + q.lead));
        var ta = el('textarea', 'g9-ta'); ta.rows = 2; ta.value = ans[i] || ''; ta.placeholder = 'Viết câu của em ở đây…'; ta.setAttribute('autocapitalize', 'sentences'); ta.spellcheck = false;
        ta.addEventListener('input', function(){ ans[i] = ta.value; changed(); });
        cd.appendChild(ta);
      }
      box.appendChild(cd);
    });
    bar.appendChild(prog); bar.appendChild(info); bar.appendChild(sub); box.appendChild(bar);
    paint();
    sub.addEventListener('click', function(){
      var c = count(), miss = t.qs.length - c;
      if(miss > 0 && !sub.dataset.sure){ sub.dataset.sure = '1'; sub.textContent = 'Còn ' + miss + ' câu trống · Bấm lần nữa để nộp'; return; }
      submit(t, n, k, box, ans);
    });
  }

  function submit(t, n, k, box, ans){
    var at = new Date().toISOString(), ok = 0;
    var rows = t.qs.map(function(q, i){ var g = check(q, ans[i]); if(g) ok++; return { q: qText(q), a: mineTxt(q, ans[i]), c: rightTxt(q), ok: g }; });
    var att = { id: 'a_' + Date.now(), k: k, wk: n, tp: t.id, title: t.t, ok: ok, tot: t.qs.length, ans: JSON.parse(JSON.stringify(ans)), rows: rows, at: at };
    atAdd(att); atStore(); clearTimeout(drT); drPend = {}; drClear(k);
    if(db && me && !isOwner){
      try{ Promise.resolve(db.collection('books/' + me + '/g9').doc(att.id).set(JSON.parse(JSON.stringify(att)))).catch(function(){}); }catch(e){}
      try{ Promise.resolve(db.collection('books').doc(me).update({ g9at: at })).catch(function(){}); }catch(e){}
    }
    try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', n: t.qs.length, ok: ok } })); }catch(e){}
    result(t, n, k, box, att, true);
    window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 80);
  }

  function result(t, n, k, box, att, fresh){
    box.textContent = '';
    var pct = att.tot ? att.ok / att.tot : 0;
    var sc = el('div', 'g9-score ' + (pct >= 0.8 ? 'good' : pct >= 0.5 ? 'mid' : 'low'));
    sc.appendChild(el('b', null, att.ok + '/' + att.tot));
    var st = el('div'); st.appendChild(el('strong', null, fresh ? (pct >= 0.8 ? 'Giỏi lắm! Đã nộp cho thầy 🎉' : 'Đã nộp cho thầy ✓') : 'Lần nộp gần nhất'));
    st.appendChild(el('span', null, when(att.at) + ' · Xem lại câu sai bên dưới, đọc giải thích rồi làm lại nhé.')); sc.appendChild(st);
    box.appendChild(sc);
    t.qs.forEach(function(q, i){
      var r = att.rows[i] || {}, cd = el('div', 'g9-q res ' + (r.ok ? 'ok' : 'no'));
      var top = el('div', 'g9-qh'); top.appendChild(el('span', 'g9-qn', 'Câu ' + (i + 1))); top.appendChild(el('span', 'g9-mark', r.ok ? '✓ Đúng' : '✗ Sai')); cd.appendChild(top);
      var qt = el('div', 'g9-qt'); qt.innerHTML = q.k === 're' ? '' : q.q; if(q.k === 're') qt.textContent = q.q;
      if(q.say){ var sp = el('button', 'g9-say', '🔊'); sp.type = 'button'; sp.addEventListener('click', function(){ speak(q.say); }); qt.appendChild(sp); }
      cd.appendChild(qt);
      var ln = el('div', 'g9-ln'); ln.appendChild(el('span', null, 'Em chọn / viết: ')); ln.appendChild(el('b', r.ok ? 'g9-ok' : 'g9-bad', r.a || '')); cd.appendChild(ln);
      if(!r.ok){ var ln2 = el('div', 'g9-ln'); ln2.appendChild(el('span', null, 'Đáp án: ')); ln2.appendChild(el('b', 'g9-ok', r.c || rightTxt(q))); cd.appendChild(ln2); }
      if(q.why) cd.appendChild(el('div', 'g9-why', '💡 ' + q.why));
      box.appendChild(cd);
    });
    var bar = el('div', 'g9-bar end');
    var again = el('button', 'g9-btn', '🔁 Làm lại'); again.type = 'button';
    again.addEventListener('click', function(){ form(t, n, k, box, null); window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 80); });
    bar.appendChild(again);
    var nx = null, ts = W[n].topics; for(var i = 0; i < ts.length - 1; i++) if(ts[i].id === t.id) nx = ts[i + 1];
    bar.appendChild(nx ? A('#g9/week-' + n + '/' + nx.id, 'g9-btn ghost', 'Chủ đề tiếp →') : A('#g9/week-' + n, 'g9-btn ghost', 'Về ' + W[n].t));
    box.appendChild(bar);
  }

  /* ===== bài đã nộp: học sinh xem của mình, thầy xem của cả lớp ===== */
  function attBox(a, label){
    var d = el('details', 'g9-att'), s = el('summary');
    s.appendChild(el('span', 'g9-as ' + (a.ok / a.tot >= 0.8 ? 'good' : a.ok / a.tot >= 0.5 ? 'mid' : 'low'), a.ok + '/' + a.tot));
    var tx = el('span', 'g9-at'); tx.appendChild(el('b', null, label || ('Week ' + a.wk + ' · ' + a.title))); tx.appendChild(el('span', null, when(a.at))); s.appendChild(tx); d.appendChild(s);
    var ol = el('ol', 'g9-rows');
    (a.rows || []).forEach(function(r){
      var li = el('li', r.ok ? 'ok' : 'no'); li.appendChild(el('div', 'g9-rq', r.q));
      var l2 = el('div', 'g9-ra'); l2.appendChild(el('span', null, (r.ok ? '✓ ' : '✗ ') + r.a)); if(!r.ok){ l2.appendChild(el('span', 'g9-rc', '→ ' + r.c)); } li.appendChild(l2);
      ol.appendChild(li);
    });
    d.appendChild(ol); return d;
  }
  function draftBox(k, x){
    var m = /^w(\d+)_(.+)$/.exec(k), t = m && topic(+m[1], m[2]); if(!t || !x || !x.a) return null;
    var c = 0; t.qs.forEach(function(q, i){ if(answered(q, x.a[i])) c++; });
    var d = el('details', 'g9-att draft'), s = el('summary');
    s.appendChild(el('span', 'g9-as', c + '/' + t.qs.length));
    var tx = el('span', 'g9-at'); tx.appendChild(el('b', null, 'Đang làm (chưa nộp) · Week ' + m[1] + ' · ' + t.t)); tx.appendChild(el('span', null, 'Lưu lúc ' + when(x.at))); s.appendChild(tx); d.appendChild(s);
    var ol = el('ol', 'g9-rows');
    t.qs.forEach(function(q, i){ var li = el('li', answered(q, x.a[i]) ? '' : 'empty'); li.appendChild(el('div', 'g9-rq', qText(q))); li.appendChild(el('div', 'g9-ra', mineTxt(q, x.a[i]))); ol.appendChild(li); });
    d.appendChild(ol); return d;
  }
  function drawMine(){
    view.textContent = '';
    view.appendChild(head(null, 'Bài đã nộp', 'Mỗi lần nộp được giữ lại. Bấm vào từng bài để xem câu đúng, câu sai.'));
    var list = el('div', 'g9-atts');
    var arr = ATT.slice().sort(function(a, b){ return String(b.at).localeCompare(String(a.at)); });
    Object.keys(DR).forEach(function(k){ var b = draftBox(k, DR[k]); if(b) list.appendChild(b); });
    arr.forEach(function(a){ list.appendChild(attBox(a)); });
    if(!list.firstChild) list.appendChild(el('div', 'g9-empty', 'Em chưa nộp bài nào. Vào Lộ trình để bắt đầu nhé.'));
    view.appendChild(list);
  }
  function drawClass(){
    view.textContent = '';
    view.appendChild(head(null, 'Bài của học sinh', 'Chỉ thầy thấy trang này. Bấm tên học sinh, rồi bấm từng bài để xem em làm đúng sai câu nào. Bài đang làm dở (chưa nộp) cũng hiện ở đây.'));
    var host = el('div', 'g9-atts'); view.appendChild(host); host.appendChild(el('p', 'g9-hint', 'Đang tải…'));
    if(!db){ host.textContent = ''; host.appendChild(el('div', 'g9-empty', 'Chưa kết nối được dữ liệu lớp (trang chạy thử).')); return; }
    Promise.resolve(db.collection('books').get()).then(function(snap){
      var rows = []; snap.docs.forEach(function(d){ var b = d.data() || {}; if(b.zone === 'g9' || b.g9at) rows.push({ uid: d.id, name: b.alias || b.name || ('Học sinh ' + d.id.slice(2, 6)), last: b.g9at || '' }); });
      host.textContent = '';
      if(!rows.length){ host.appendChild(el('div', 'g9-empty', 'Chưa có học sinh nào vào khu Lớp 9.')); return; }
      return Promise.all(rows.map(function(r){
        return Promise.resolve(db.collection('books/' + r.uid + '/g9').get()).then(function(sn){
          r.att = []; r.dr = {};
          (sn && sn.docs || []).forEach(function(d){ var x = d.data() || {}; if(d.id === 'drafts') r.dr = x; else if(/^a_/.test(d.id)) r.att.push(x); });
        }, function(){ r.att = []; r.dr = {}; });
      })).then(function(){
        rows.sort(function(a, b){ return String(b.last).localeCompare(String(a.last)); });
        rows.forEach(function(r){
          var d = el('details', 'g9-stu'), s = el('summary');
          s.appendChild(el('b', null, r.name));
          s.appendChild(el('span', null, r.att.length + ' bài đã nộp' + (r.last ? ' · nộp gần nhất ' + when(r.last) : '')));
          d.appendChild(s);
          var inner = el('div', 'g9-atts');
          Object.keys(r.dr || {}).forEach(function(k){ var x = r.dr[k]; if(x && !x.del){ var b = draftBox(k, x); if(b) inner.appendChild(b); } });
          r.att.sort(function(a, b){ return String(b.at).localeCompare(String(a.at)); }).forEach(function(a){ inner.appendChild(attBox(a)); });
          if(!inner.firstChild) inner.appendChild(el('div', 'g9-empty', 'Em này chưa làm bài nào.'));
          d.appendChild(inner); host.appendChild(d);
        });
      });
    }, function(){ host.textContent = ''; host.appendChild(el('div', 'g9-empty', 'Không tải được danh sách.')); });
  }

  /* ===== thanh tab + điều hướng ===== */
  var tabsIelts = document.querySelector('nav.tabs');
  var nav = el('nav', 'tabs g9-tabs'); nav.id = 'g9Tabs'; nav.setAttribute('aria-label', 'Chọn trang Lớp 9');
  var TAB = {};
  [['road', '#g9', 'Lộ trình'], ['class', '#g9/class', 'Bài đã nộp']].forEach(function(d){ var a = A(d[1], 'tab'); a.appendChild(el('span', null, d[2])); TAB[d[0]] = a; nav.appendChild(a); });
  var after = document.getElementById('gtTabs') || document.getElementById('fdTabs') || tabsIelts;
  if(after) after.parentNode.insertBefore(nav, after.nextSibling);
  var last = '';
  function route(){
    var h = (location.hash || '').replace(/^#/, '');
    var cur = /^g9\/class/.test(h) ? 'class' : /^g9(\/|$)/.test(h) ? 'road' : '';
    Object.keys(TAB).forEach(function(k){ if(k === cur) TAB[k].setAttribute('aria-current', 'page'); else TAB[k].removeAttribute('aria-current'); });
    if(!/^g9(\/|$)/.test(h)){ last = ''; return; }
    if(h === last) return; last = h;
    var m;
    if(h === 'g9/class') (teacher ? drawClass : drawMine)();
    else if((m = /^g9\/week-(\d+)\/([\w-]+)$/.exec(h))){ drawTopic(+m[1], m[2]); window.scrollTo(0, 0); }
    else if((m = /^g9\/week-(\d+)$/.exec(h))){ drawWeek(+m[1]); window.scrollTo(0, 0); }
    else { drawRoad(); window.scrollTo(0, 0); }
  }
  window.addEventListener('hashchange', function(){ setTimeout(route, 0); });
  window.addEventListener('i8:zone', function(){ last = ''; });
  window.addEventListener('pagehide', function(){ if(Object.keys(drPend).length) drPush(); });
  document.addEventListener('visibilitychange', function(){ if(document.hidden && Object.keys(drPend).length) drPush(); });
  /* cho thế giới 3D (js/world-tracks.js) biết từng chủ đề đã làm tới đâu */
  window.I8_G9Z = { weeks: Object.keys(W).map(Number).sort(function(a, b){ return a - b; }), topics: function(n){ return W[n] ? W[n].topics.map(function(t){ var k = key(n, t.id), d = DR[k], a = lastAtt(k), c = 0; if(d && d.a) t.qs.forEach(function(q, i){ if(answered(q, d.a[i])) c++; }); return { id: t.id, t: t.t, vi: t.vi, n: t.qs.length, done: a && !(d && d.a) ? t.qs.length : c, ok: !!a && a.ok / a.tot >= .8, best: a ? [a.ok, a.tot] : null }; }) : []; } };
  function redraw(){ var h = (location.hash || '').replace(/^#/, ''); if(/^g9(\/|$)/.test(h) && !/^g9\/week-\d+\/[\w-]+$/.test(h)){ last = ''; route(); } }

  window.CLS_AUTH.then(function(a){
    me = a.myId; db = a.db; isOwner = !!a.isOwner; teacher = !!(a.isOwner || a.isEditor);
    TAB['class'].querySelector('span').textContent = teacher ? 'Bài của học sinh' : 'Bài đã nộp';
    drLoad(); atLoad(); last = ''; route();
    if(db && me && !isOwner){
      try{ Promise.resolve(db.collection('books/' + me + '/g9').get()).then(function(sn){
        var ch = false;
        (sn && sn.docs || []).forEach(function(d){ var x = d.data() || {}; if(d.id === 'drafts'){ if(drMerge(x)) ch = true; } else if(/^a_/.test(d.id) && atAdd(x)) ch = true; });
        if(ch){ atStore(); redraw(); }
      }, function(){}); }catch(e){}
    }
  });
  drLoad(); atLoad(); route();
})();
