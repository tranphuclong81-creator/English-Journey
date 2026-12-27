/* Grammar Practice – tab con trong Practice → Writing.
   Màn hình: Home · Giới thiệu bài test · Câu hỏi test · Báo cáo · Random Practice (chọn chế độ / làm bài) · Tổng kết luyện tập.
   Dữ liệu lưu theo từng học sinh: localStorage (cache) + books/<myId>/gramprac/state. Bài test chính thức và luyện tự do tách riêng. */
(function(){
  'use strict';
  var hostW = document.getElementById('practiceHostW'), btnW = document.getElementById('prSkW');
  if(!hostW || !btnW || !window.GP_BANK || !window.GPG) return;
  var GPG = window.GPG, BANK = window.GP_BANK.filter(function(q){ return q.d === 've'; }), BY = {};
  BANK.forEach(function(q){ BY[q.id] = q; });
  var FOCUS_N = 20, TOTAL = 30, HALF = 15, XP_FIRST = 3, XP_FIX = 1, XP_DAY_Q = 20;

  /* ---------- tiện ích DOM ---------- */
  function h(tag, cls, kids, attrs){
    var e = document.createElement(tag); if(cls) e.className = cls;
    if(attrs) Object.keys(attrs).forEach(function(k){ if(k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function(c){ if(c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function t(s){ return document.createTextNode(s); }
  function btn(label, cls, fn, dis){ var b = h('button', 'gp-btn ' + (cls || ''), label, { type: 'button' }); if(dis) b.disabled = true; b.addEventListener('click', fn); return b; }
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function fmtT(sec){ sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m >= 60 ? Math.floor(m / 60) + ' giờ ' + pad(m % 60) + ' phút' : pad(m) + ':' + pad(s); }
  function dayKey(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pct(a, b){ return b ? Math.round(100 * a / b) : 0; }

  /* ---------- giao diện (CSS) ---------- */
  var css = '' +
  '.gp{--gp-ink:var(--ink,#2b2118);--gp-mut:var(--ink-muted,#7a6a58);--gp-line:var(--line,#e2d6bd);--gp-sur:var(--surface,#fff);--gp-ok:#2f9e5b;--gp-bad:#d64541;--gp-warn:#d98a1f;--gp-acc:#7a4b22;color:var(--gp-ink);max-width:780px;margin:0 auto;font-family:inherit}' +
  '.gp *{box-sizing:border-box}' +
  '.gp-sub{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}' +
  '.gp-st{flex:1 1 180px;border:1.5px solid var(--line,#e2d6bd);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#2b2118);font:inherit;font-weight:800;font-size:15px;padding:10px 14px;cursor:pointer;text-align:left}' +
  '.gp-st.on{border-color:#7a4b22;box-shadow:0 0 0 2px rgba(122,75,34,.18);background:var(--surface,#fff)}' +
  '.gp-card{background:var(--gp-sur);border:1.5px solid var(--gp-line);border-radius:16px;padding:16px;margin:0 0 12px}' +
  '.gp h2{font-size:22px;margin:0 0 4px}.gp h3{font-size:17px;margin:0 0 8px}.gp p{margin:6px 0}' +
  '.gp-mut{color:var(--gp-mut);font-size:14px}' +
  '.gp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1.5px solid var(--gp-line);background:var(--gp-sur);color:var(--gp-ink);font:inherit;font-weight:800;font-size:15px;border-radius:12px;padding:11px 18px;cursor:pointer}' +
  '.gp-btn:hover{border-color:var(--gp-acc)}.gp-btn[disabled]{opacity:.5;cursor:not-allowed}' +
  '.gp-btn.pri{background:#7a4b22;border-color:#7a4b22;color:#fff}.gp-btn.ok{background:var(--gp-ok);border-color:var(--gp-ok);color:#fff}.gp-btn.sm{padding:6px 12px;font-size:13px}' +
  '.gp-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.gp-row>*{flex:0 0 auto}' +
  '.gp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}' +
  '.gp-big{font-size:54px;font-weight:900;line-height:1}.gp-big small{font-size:22px;font-weight:700;color:var(--gp-mut)}' +
  '.gp-stat{border:1.5px solid var(--gp-line);border-radius:12px;padding:10px 12px;text-align:center}.gp-stat b{display:block;font-size:22px}.gp-stat span{font-size:12px;color:var(--gp-mut)}' +
  '.gp-prog{height:10px;border-radius:99px;background:var(--gp-line);overflow:hidden;margin:6px 0 14px}.gp-prog i{display:block;height:100%;background:#7a4b22;border-radius:99px}' +
  '.gp-dir{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.04em;padding:4px 10px;border-radius:99px;background:rgba(122,75,34,.12);color:var(--gp-acc)}' +
  '.gp-q{font-size:20px;font-weight:700;line-height:1.5;margin:10px 0 12px}' +
  '.gp textarea{width:100%;min-height:110px;font:inherit;font-size:17px;line-height:1.5;padding:12px;border:1.5px solid var(--gp-line);border-radius:12px;background:var(--gp-sur);color:var(--gp-ink);resize:vertical}' +
  '.gp textarea:focus{outline:2px solid rgba(122,75,34,.35);border-color:#7a4b22}' +
  '.gp-chip{display:inline-block;font-size:12px;font-weight:800;border-radius:99px;padding:3px 9px;margin:0 4px 4px 0;background:rgba(214,69,65,.12);color:var(--gp-bad)}' +
  '.gp-ok{color:var(--gp-ok)}.gp-bad{color:var(--gp-bad)}' +
  '.gp mark{background:rgba(214,69,65,.22);color:inherit;border-radius:4px;padding:0 2px;text-decoration:underline wavy var(--gp-bad)}' +
  '.gp-bar{display:grid;grid-template-columns:minmax(120px,230px) 1fr 80px;gap:10px;align-items:center;margin:7px 0;font-size:14px}' +
  '.gp-bar .tr{height:16px;border-radius:99px;background:var(--gp-line);overflow:hidden}.gp-bar .tr i{display:block;height:100%;border-radius:99px}' +
  '.gp-bar.low{opacity:.6}.gp-bar.low .tr i{background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.55) 0 5px,transparent 5px 10px)}' +
  '.gp-err{border:1.5px solid var(--gp-line);border-left:5px solid var(--gp-bad);border-radius:12px;padding:12px;margin:0 0 10px}' +
  '.gp-err blockquote{margin:6px 0;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.04);font-size:15px}' +
  '.gp-fb{border:1.5px solid var(--gp-bad);border-radius:12px;padding:12px;margin:10px 0;background:rgba(214,69,65,.06)}' +
  '.gp-fb.good{border-color:var(--gp-ok);background:rgba(47,158,91,.08)}' +
  '.gp details{margin:6px 0}.gp summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--gp-acc)}' +
  '.gp-rec{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed var(--gp-line);padding:8px 0;font-size:15px}.gp-rec:last-child{border:0}' +
  '.gp-lv{font-weight:800;font-size:13px;border-radius:99px;padding:3px 10px}' +
  '@media (max-width:560px){.gp-bar{grid-template-columns:1fr 60px}.gp-bar .tr{grid-column:1/3;order:3}.gp-big{font-size:44px}.gp-q{font-size:18px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- dữ liệu học sinh ---------- */
  var uid = 'guest', db = null, canW = false, S, saveT = null, view = 'home', viewArg = null, root, bar, GPH;
  function key(){ return 'gp_v1_' + uid; }
  function fresh(){ return { v: 1, at: '', tests: [], active: null, tag: {}, ptag: {}, pr: { n: 0, ok: 0, first: 0, time: 0, fixed: 0, sessions: 0 }, seen: {}, recent: [], pdone: {}, ser: 0, xpq: {}, xpDay: {}, flags: [] }; }
  function norm(x){
    var f = fresh(); x = x && typeof x === 'object' ? x : {};
    Object.keys(f).forEach(function(k){ if(x[k] == null) x[k] = f[k]; });
    Object.keys(f.pr).forEach(function(k){ if(x.pr[k] == null) x.pr[k] = f.pr[k]; });
    /* học sinh cũ: coi các câu luyện gần đây là đã làm (cũ nhất) */
    (x.recent || []).forEach(function(id, i){ if(x.pdone[id] == null) x.pdone[id] = -500 + i; });
    return x;
  }
  function loadLocal(){ try{ var x = JSON.parse(localStorage.getItem(key())); if(x && x.v === 1) return norm(x); }catch(e){} return fresh(); }
  function saveLocal(){ try{ localStorage.setItem(key(), JSON.stringify(S)); }catch(e){} }
  function push(){ if(!db || !canW || !uid || uid === 'guest') return; try{ var p = db.collection('books/' + uid + '/gramprac').doc('state').set(JSON.parse(JSON.stringify(S))); if(p && p.catch) p.catch(function(){}); }catch(e){} }
  function persist(){ S.at = new Date().toISOString(); saveLocal(); clearTimeout(saveT); saveT = setTimeout(push, 700); }
  S = fresh();

  /* ---------- thống kê chủ điểm ---------- */
  function tagStat(items){          // items: [{q, errs, ...}] -> {tag:{o,e}}
    var m = {};
    items.forEach(function(it){
      var q = BY[it.q], set = {}, er = {};
      (q ? q.tags : []).forEach(function(x){ set[x] = 1; });
      (it.errs || []).forEach(function(e){ (e.t || []).forEach(function(x){ set[x] = 1; er[x] = 1; }); });
      Object.keys(set).forEach(function(x){ var o = m[x] || (m[x] = { o: 0, e: 0 }); o.o++; if(er[x]) o.e++; });
    });
    return m;
  }
  function addStat(dst, src){ Object.keys(src).forEach(function(x){ var o = dst[x] || (dst[x] = { o: 0, e: 0 }); o.o += src[x].o; o.e += src[x].e; }); }
  function combinedRate(tag){
    var a = S.tag[tag] || { o: 0, e: 0 }, b = S.ptag[tag] || { o: 0, e: 0, r: [] };
    var recent = (b.r || []).slice(-8), re = recent.reduce(function(s, v){ return s + v; }, 0);
    var o = a.o + recent.length, e = a.e + re;
    var gp = o >= 2 ? e / o : null, ws = wstat(), wr = ws ? ws.rate(tag) : null;
    if(gp == null) return wr; if(wr == null) return gp;
    return (gp + wr) / 2;
  }
  var WSC = null, WST = 0;
  function wstat(){ if(!window.WLEDGER) return null; var now = Date.now(); if(!WSC || now - WST > 1200){ try{ WSC = window.WLEDGER.stats(); }catch(e){ WSC = null; } WST = now; } return WSC; }
  function levelOf(rate){ return rate >= 50 ? ['Cần cải thiện nhiều', '#d64541'] : rate >= 25 ? ['Cần luyện thêm', '#d98a1f'] : rate > 0 ? ['Gần đạt', '#5b8f2a'] : ['Tốt', '#2f9e5b']; }

  /* ---------- chọn câu hỏi ---------- */
  function isFocus(q){ return q.tags.indexOf(1) >= 0 || q.tags.indexOf(5) >= 0; }
  function pickTest(){
    var last = (S.tests[0] && S.tests[0].items || []).reduce(function(m, it){ m[it.q] = 1; return m; }, {});
    function take(n, focus){
      var pool = BANK.filter(function(q){ return isFocus(q) === focus; });
      var fresh1 = pool.filter(function(q){ return !last[q.id]; });
      var src = fresh1.length >= n ? fresh1 : pool;
      var cnt = function(q){ return (S.seen[q.id] || 0) + (S.pdone[q.id] != null ? 1 : 0); };
      var rnd = shuffle(src).sort(function(a, b){ return cnt(a) - cnt(b); });
      // ưu tiên câu ít được làm nhất, giữ ngẫu nhiên trong cùng mức
      var grp = {}, order = [];
      rnd.forEach(function(q){ var k = cnt(q); if(!grp[k]){ grp[k] = []; order.push(k); } grp[k].push(q); });
      var out = []; order.sort(function(a, b){ return a - b; }).forEach(function(k){ out = out.concat(shuffle(grp[k])); });
      return out.slice(0, n).map(function(q){ return q.id; });
    }
    return shuffle(take(FOCUS_N, true).concat(take(TOTAL - FOCUS_N, false)));
  }
  /* Luyện tập: mỗi học sinh có "sổ câu đã gặp" (S.pdone, S.seen). Câu đã làm KHÔNG hiện lại cho tới khi hết câu mới trong phạm vi đang luyện;
     khi hết câu mới, chỉ mời lại câu làm LÂU NHẤT (và cách ít nhất GAP câu), có ghi chú "câu ôn lại". */
  var GAP = 12, REPEAT_POOL = 4, LASTREP = false;
  function isSeen(id){ return S.pdone[id] != null || (S.seen[id] || 0) > 0; }
  function lastSer(id){ return S.pdone[id] != null ? S.pdone[id] : -1000; }
  function markSeen(id){ S.ser = (S.ser || 0) + 1; S.pdone[id] = S.ser; }
  function inTag(tg){ return BANK.filter(function(q){ return !tg || q.tags.indexOf(tg) >= 0; }); }
  function freshIn(tg){ return inTag(tg).filter(function(q){ return !isSeen(q.id); }); }
  function wpick(arr){
    var w = arr.map(function(q){ return isFocus(q) ? 1.6 : 1; }), tot = w.reduce(function(a, b){ return a + b; }, 0), r = Math.random() * tot, acc = 0;
    for(var i = 0; i < arr.length; i++){ acc += w[i]; if(r <= acc) return arr[i]; }
    return arr[arr.length - 1];
  }
  function oldestIn(tg){
    var all = inTag(tg).slice().sort(function(a, b){ return (lastSer(a.id) - lastSer(b.id)) || (Math.random() - 0.5); });
    var far = all.filter(function(q){ return (S.ser || 0) - lastSer(q.id) >= GAP; });
    var src = far.length ? far : all;
    return src[Math.floor(Math.random() * Math.min(REPEAT_POOL, src.length))];
  }
  function pickPractice(mode, forceTag){
    var tg = 0, q, f;
    LASTREP = false;
    if(forceTag) tg = +forceTag;
    else if(mode === 'weak'){
      var tags = [], w = [];
      for(var i = 1; i <= 20; i++){
        if(!freshIn(i).length) continue;
        var r = combinedRate(i); tags.push(i);
        w.push((r == null ? 0.25 : Math.max(0.05, r) + 0.05) * (i === 1 || i === 5 ? 2 : 1));
      }
      if(tags.length){
        var tot = w.reduce(function(a, b){ return a + b; }, 0), x = Math.random() * tot, acc = 0; tg = tags[tags.length - 1];
        for(var j = 0; j < w.length; j++){ acc += w[j]; if(x <= acc){ tg = tags[j]; break; } }
      }
    }
    f = freshIn(tg);
    if(f.length) q = wpick(f);
    else {
      LASTREP = true; q = oldestIn(tg);
      if(!forceTag){ f = freshIn(0); if(f.length){ q = wpick(f); LASTREP = false; } }
    }
    markSeen(q.id);
    return q.id;
  }

  /* ---------- hiển thị ---------- */
  function setView(v, arg){ view = v; viewArg = arg == null ? null : arg; render(); try{ root.scrollIntoView({ block: 'start', behavior: 'smooth' }); }catch(e){} }
  function render(){
    if(!root) return; root.textContent = '';
    var fn = { home: rHome, intro: rIntro, test: rTest, result: rResult, pmode: rPMode, practice: rPractice, psum: rPSum, own: rOwn }[view] || rHome;
    root.appendChild(fn());
  }
  function title(sub){ return h('div', null, [h('h2', null, '🧩 Grammar Practice'), h('p', 'gp-mut', sub || 'Practice writing sentences. Understand your mistakes. Build grammatical accuracy.')]); }

  function rHome(){
    var w = h('div', 'gp-wrap'), last = S.tests[0];
    w.appendChild(h('div', 'gp-card', [title(),
      h('p', 'gp-mut', 'Chỉ có một kiểu bài: đọc câu tiếng Việt rồi viết lại thành câu tiếng Anh. Không học lý thuyết, em làm luôn và xem lỗi của mình.')]));
    var cards = h('div', 'gp-grid');
    var c1 = h('div', 'gp-card', [h('h3', null, '📝 GRAMMAR TEST'), h('p', 'gp-mut', '30 câu Việt → Anh, tập trung vào hòa hợp chủ–vị và danh từ số ít / số nhiều. Làm xong có báo cáo lỗi theo từng chủ điểm.')]);
    if(S.active){
      var a = S.active;
      c1.appendChild(h('p', 'gp-mut', 'Em đang làm dở: câu ' + (a.i + 1) + ' / ' + TOTAL + '.'));
      c1.appendChild(h('div', 'gp-row', [btn('▶ TIẾP TỤC BÀI TEST', 'pri', function(){ setView('test'); }), (function(){ var b = btn('Bỏ bài này', 'sm', function(){ if(!b.dataset.arm){ b.dataset.arm = '1'; b.textContent = 'Bấm lần nữa để bỏ bài (mất kết quả đã làm)'; setTimeout(function(){ if(b.isConnected){ delete b.dataset.arm; b.textContent = 'Bỏ bài này'; } }, 5000); return; } S.active = null; persist(); render(); }); return b; })()]));
    } else c1.appendChild(btn('BẮT ĐẦU', 'pri', function(){ setView('intro'); }));
    var c2 = h('div', 'gp-card', [h('h3', null, '🎲 RANDOM PRACTICE'), h('p', 'gp-mut', 'Luyện không giới hạn. Sai thì sửa ngay, đúng thì nhận XP.'), btn('LUYỆN TẬP', 'pri', function(){ setView(S.prAct ? 'practice' : 'pmode'); })]);
    cards.appendChild(c1); cards.appendChild(c2); w.appendChild(cards);
    // thống kê
    var pr = S.pr, st = h('div', 'gp-card', [h('h3', null, 'Tiến độ của em')]);
    var g = h('div', 'gp-grid'); g.style.gridTemplateColumns = 'repeat(auto-fit,minmax(130px,1fr))';
    function stat(v, l){ return h('div', 'gp-stat', [h('b', null, String(v)), h('span', null, l)]); }
    g.appendChild(stat(S.tests.length, 'bài test đã làm')); g.appendChild(stat(last ? last.score + '/100' : '—', 'điểm test gần nhất'));
    g.appendChild(stat(pr.n, 'câu luyện tập')); g.appendChild(stat(pr.n ? pct(pr.first, pr.n) + '%' : '—', 'đúng ngay lần đầu')); g.appendChild(stat(pr.fixed, 'lỗi đã sửa được')); g.appendChild(stat(fmtT(pr.time), 'thời gian luyện'));
    st.appendChild(g);
    var wsx = wstat(), wtags = wsx ? wsx.list.map(function(x){ return String(x.t); }) : [];
    var weak = Object.keys(S.tag).concat(Object.keys(S.ptag)).concat(wtags).filter(function(x, i, a){ return a.indexOf(x) === i; }).map(function(x){ return [x, combinedRate(+x)]; }).filter(function(p){ return p[1] != null && p[1] > 0; }).sort(function(a, b){ return b[1] - a[1]; }).slice(0, 3);
    if(weak.length) st.appendChild(h('p', 'gp-mut', 'Chủ điểm còn yếu: ' + weak.map(function(p){ return GPG.TAGNAME[p[0]] + ' (' + Math.round(p[1] * 100) + '%)'; }).join(' · ')));
    w.appendChild(st);
    w.appendChild(rWriting());
    if(S.tests.length){
      var hs = h('div', 'gp-card', [h('h3', null, 'Lịch sử bài test')]);
      S.tests.forEach(function(x){ var d = new Date(x.at);
        hs.appendChild(h('div', 'gp-rec', [h('span', null, pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' · ' + x.score + '/100 · ' + x.correct + '/30 đúng'), btn('Xem báo cáo', 'sm', function(){ setView('result', x.id); })]));
      });
      w.appendChild(hs);
    }
    if(!canW) w.appendChild(h('p', 'gp-mut', 'Lưu ý: đang chưa đăng nhập tài khoản học sinh nên kết quả chỉ lưu trên máy này và không nhận XP.'));
    return w;
  }


  /* ---------- từ bài VIẾT: thống kê + sửa lại câu đã viết sai ---------- */
  function escH(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hlHtml(sent, errs){
    var out = escH(sent);
    (errs || []).forEach(function(e){
      if(!e.f) return;
      try{ var rx = new RegExp('(^|[^A-Za-z])(' + escH(e.f).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + ')(?![A-Za-z])', 'i'); out = out.replace(rx, function(_, a, b){ return a + '<mark>' + b + '</mark>'; }); }catch(_){}
    });
    return out;
  }
  function rWriting(){
    var c = h('div', 'gp-card', [h('h3', null, '✍️ Ngữ pháp từ bài viết của em')]);
    var ws = wstat();
    if(!ws || !ws.N){ c.appendChild(h('p', 'gp-mut', 'Chưa có bài viết nào được chấm. Làm bài ở Task 1 hoặc Viết body Task 2: mọi lỗi em mắc sẽ được ghi lại ở đây để em luyện lại đúng chỗ sai.')); return c; }
    c.appendChild(h('p', 'gp-mut', 'Tổng hợp từ ' + ws.N + ' bài viết em đã chấm (Task 1 + body Task 2).'));
    if(ws.N < 2) c.appendChild(h('p', 'gp-mut', 'Viết thêm ít nhất 2 bài để biết chủ điểm em hay sai nhất.'));
    else if(ws.list.length){
      c.appendChild(h('p', null, [h('b', null, 'Hay sai nhất')]));
      ws.list.slice(0, 5).forEach(function(x, i){
        c.appendChild(h('div', 'gp-rec', [h('span', null, (i + 1) + '. ' + GPG.TAGNAME[x.t] + ' — sai ở ' + x.subs + '/' + ws.N + ' bài (' + x.errs + ' lỗi)'), btn('Luyện', 'sm', function(){ startPractice('weak', x.t); })]));
      });
    } else c.appendChild(h('p', 'gp-ok', 'Chưa ghi nhận lỗi nào. Rất tốt!'));
    if(ws.improved.length) c.appendChild(h('p', 'gp-ok', '✅ Đã cải thiện (không sai ở 3 bài gần nhất): ' + ws.improved.slice(0, 6).map(function(t){ return GPG.TAGNAME[t]; }).join(' · ')));
    if(ws.good.length) c.appendChild(h('p', 'gp-ok', '✅ Chưa sai lần nào: ' + ws.good.slice(0, 6).map(function(t){ return GPG.TAGNAME[t]; }).join(' · ')));
    if(ws.pend) c.appendChild(h('div', 'gp-row', [btn('✍️ SỬA LẠI ' + ws.pend + ' CÂU EM ĐÃ VIẾT SAI', 'pri', function(){ OWN.id = null; setView('own'); })]));
    else if(ws.done) c.appendChild(h('p', 'gp-ok', '🎉 Em đã sửa lại hết các câu từng viết sai (' + ws.done + ' câu).'));
    return c;
  }
  var OWN = { id: null, tries: 0 };
  function wordSet(sx){ var m = {}; String(sx).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).forEach(function(x){ if(x) m[x] = 1; }); return m; }
  function similar(a, b){ var A = wordSet(a), B = wordSet(b), i = 0, u = 0; Object.keys(A).forEach(function(k){ if(B[k]) i++; }); u = Object.keys(A).length + Object.keys(B).length - i; return u ? i / u : 0; }
  function nrm(sx){ return String(sx || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function ownCheck(it, txt){
    var errs = [];
    try{ var G = window.WXCHK ? window.WXCHK._grammar(txt, { process: it.src === 'task1' }) : { list: [] }; G.list.forEach(function(x){ x.e.forEach(function(e){ errs.push(e); }); }); }catch(e){}
    var words = nrm(txt).split(' ').filter(Boolean).length, sim = similar(it.s, txt), same = nrm(txt) === nrm(it.s);
    var hit = !!it.fixed && nrm(txt) === nrm(it.fixed);
    return { errs: errs, words: words, sim: sim, same: same, ok: hit || (!same && !errs.length && sim >= 0.45 && words >= 3) };
  }
  function rOwn(){
    var w = h('div', 'gp-card'), L = window.WLEDGER ? window.WLEDGER.own() : [];
    w.appendChild(h('h2', null, '✍️ Sửa lại câu em đã viết sai'));
    if(!L.length){
      w.appendChild(h('p', 'gp-ok', '🎉 Không còn câu sai nào cần sửa. Viết thêm bài ở Task 1 hoặc body Task 2, câu sai mới sẽ được lưu ở đây.'));
      w.appendChild(btn('← Về Grammar Practice', '', function(){ setView('home'); })); return w;
    }
    var it = L.filter(function(x){ return x.id === OWN.id; })[0] || L[0];
    if(OWN.id !== it.id){ OWN.id = it.id; OWN.tries = 0; }
    w.appendChild(h('p', 'gp-mut', 'Còn ' + L.length + ' câu. Đây là câu em đã viết trong bài trước. Tự sửa HẾT lỗi (phần tô vàng là chỗ sai) rồi bấm KIỂM TRA.'));
    var bq = h('blockquote'); bq.innerHTML = hlHtml(it.s, it.e); w.appendChild(bq);
    var tg = {}; it.e.forEach(function(e){ (e.t || []).forEach(function(x){ tg[x] = 1; }); });
    if(Object.keys(tg).length) w.appendChild(h('div', 'gp-row', Object.keys(tg).map(function(x){ return h('span', 'gp-chip', GPG.TAGNAME[x] || 'Grammar'); })));
    var det = h('details', null, [h('summary', null, '💡 Gợi ý: em sai ở đâu? (' + it.e.length + ' lỗi)')]);
    it.e.forEach(function(e){ det.appendChild(h('p', 'gp-mut', e.m)); });
    w.appendChild(det);
    var ta = h('textarea', null, null, { 'aria-label': 'Câu đã sửa', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off' }); ta.value = it.s; ta.style.cssText = 'width:100%;min-height:70px;margin:8px 0';
    w.appendChild(ta);
    var fb = h('div');
    function next(){ var rest = window.WLEDGER.own().filter(function(x){ return x.id !== it.id; }); OWN.id = rest.length ? rest[0].id : null; OWN.tries = 0; render(); }
    var go = btn('✅ KIỂM TRA', 'pri', function(){
      var v = ta.value.trim(); if(!v) return;
      var r = ownCheck(it, v); OWN.tries++; fb.textContent = '';
      if(r.ok){
        window.WLEDGER.markDone(it.id); S.pr.fixed += it.e.length; persist();
        fb.appendChild(h('div', 'gp-fb good', [h('b', 'gp-ok', '✅ Chính xác! Em đã sửa hết lỗi trong câu này.'), h('p', 'gp-mut', 'Nhớ: ' + it.e.map(function(e){ return e.m; }).slice(0, 2).join(' ')),
          h('div', 'gp-row', [btn('Câu tiếp theo ➜', 'ok', next)])]));
        go.disabled = true; ta.disabled = true; return;
      }
      var box = h('div', 'gp-fb', [h('b', 'gp-bad', 'Chưa đúng — em sửa tiếp nhé.')]);
      if(r.same) box.appendChild(h('p', null, 'Em chưa sửa gì trong câu. Xem phần tô vàng và gợi ý bên trên.'));
      else if(r.sim < 0.45) box.appendChild(h('p', null, 'Câu mới khác câu gốc quá nhiều. Giữ ý của câu cũ và chỉ sửa chỗ sai.'));
      else if(r.words < 3) box.appendChild(h('p', null, 'Câu quá ngắn. Viết lại thành câu hoàn chỉnh.'));
      var seen = {};
      r.errs.forEach(function(e){ if(seen[e.m]) return; seen[e.m] = 1; var ln = h('p', null, []); (e.t || []).forEach(function(tg2){ ln.appendChild(h('span', 'gp-chip', GPG.TAGNAME[tg2] || '')); }); ln.appendChild(t(' ' + e.m)); box.appendChild(ln); });
      if(OWN.tries >= 2){
        var sug = ''; try{ sug = window.WXCHK && window.WXCHK._suggest ? window.WXCHK._suggest(it.s, it.e) : ''; }catch(e){}
        var ans = h('p'); ans.innerHTML = '<b>Gợi ý đáp án: </b>' + (it.fixed ? escH(it.fixed) : (sug || '(xem các gợi ý ở trên)'));
        box.appendChild(ans);
        box.appendChild(btn('Bỏ qua câu này', 'sm', next));
      }
      fb.appendChild(box);
    });
    w.appendChild(h('div', 'gp-row', [go, btn('← Về Grammar Practice', '', function(){ setView('home'); })]));
    w.appendChild(fb);
    return w;
  }

  function rIntro(){
    var w = h('div', 'gp-card', [h('h2', null, 'GRAMMAR ACCURACY TEST'),
      h('p', null, 'Kiểm tra khả năng viết câu tiếng Anh của bạn. Bài kiểm tra gồm 30 câu hỏi được lựa chọn ngẫu nhiên từ các chủ điểm ngữ pháp thường gặp trong IELTS Writing Task 1 và Task 2.'),
      h('ul', null, ['Tổng số câu: 30.', 'Hình thức: Viết câu tiếng Anh từ câu tiếng Việt (Vietnamese → English).', 'Trọng tâm: hòa hợp chủ ngữ – động từ và danh từ số ít / số nhiều, từ cơ bản đến nâng cao (khoảng 2/3 số câu).', 'Tất cả câu hỏi đều được trộn ngẫu nhiên.', 'Không hiển thị đáp án trong quá trình làm bài.'].map(function(x){ return h('li', null, x); })),
      h('p', 'gp-mut', 'Mỗi câu chấm trên 10 điểm. Em không được bỏ qua câu nào. Nếu đóng trang giữa chừng, bài vẫn được lưu để làm tiếp.'),
      h('div', 'gp-row', [btn('START TEST', 'pri', startTest), btn('← Quay lại', '', function(){ setView('home'); })])]);
    return w;
  }

  function startTest(){
    S.active = { id: 't' + Date.now(), start: Date.now(), qids: pickTest(), i: 0, ans: [] };
    persist(); setView('test');
  }

  function dirLabel(q){ return q.d === 've' ? 'VIETNAMESE → ENGLISH · Viết câu tiếng Anh' : 'ENGLISH → VIETNAMESE · Dịch sang tiếng Việt'; }
  function draftKey(id){ return 'gp_draft_' + uid + '_' + id; }

  function rTest(){
    var a = S.active; if(!a){ view = 'home'; return rHome(); }
    if(a.i >= a.qids.length){ setTimeout(finishTest, 0); return h('div', 'gp-card', 'Đang chấm bài...'); }
    var q = BY[a.qids[a.i]], w = h('div', 'gp-card');
    w.appendChild(h('div', 'gp-row', [h('b', null, 'CÂU ' + pad(a.i + 1) + ' / ' + TOTAL), h('span', 'gp-dir', dirLabel(q))]));
    w.appendChild(h('div', 'gp-prog', h('i', null, null, { style: 'width:' + Math.round(100 * a.i / TOTAL) + '%' })));
    w.appendChild(h('div', 'gp-q', q.d === 've' ? q.vi : q.en));
    var ta = h('textarea', null, null, { placeholder: q.d === 've' ? 'Viết câu tiếng Anh của em ở đây...' : 'Viết bản dịch tiếng Việt của em ở đây...', 'aria-label': 'Câu trả lời', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off' });
    try{ ta.value = localStorage.getItem(draftKey(q.id)) || ''; }catch(e){}
    ta.addEventListener('input', function(){ try{ localStorage.setItem(draftKey(q.id), ta.value); }catch(e){} });
    w.appendChild(ta);
    var msg = h('p', 'gp-bad', ''), sub = btn('SUBMIT ANSWER', 'pri', function(){
      var v = ta.value.trim(); if(!v){ msg.textContent = 'Em hãy viết câu trả lời trước khi nộp nhé.'; return; }
      sub.disabled = true; submitTest(q, v);
    });
    w.appendChild(h('div', 'gp-row', [sub])); w.appendChild(msg);
    setTimeout(function(){ try{ ta.focus(); }catch(e){} }, 50);
    return w;
  }

  /* ---- sửa chi tiết bằng Claude (js/ai-correct.js) ---- */
  function aiOn(q){ return !!(window.AICORR && q && q.d === 've'); }
  function aiHints(res){ return (res.errors || []).filter(function(e){ return e.f; }).map(function(e){ return { f: e.f, m: e.m }; }); }
  function aiErrs(r){ var out = []; r.sentences.forEach(function(x){ x.errors.forEach(function(e){ out.push({ t: [e.t], m: (e.wrong ? '"' + e.wrong + '" → "' + e.right + '": ' : '') + e.why, f: e.wrong || '' }); }); }); return out; }
  function aiBad(r){ return window.AICORR.count(r) > 0 || r.meaningOk === false; }
  function aiSlim(r){ return { sentences: r.sentences, meaningOk: r.meaningOk, meaningNote: r.meaningNote, summary: r.summary, kind: 'sentence' }; }
  function applyAI(rec, r){
    rec.ai = aiSlim(r);
    var n = window.AICORR.count(r);
    if(aiBad(r)){ rec.pass = false; rec.sc = Math.min(rec.sc, Math.max(0, 10 - 2 * n - (r.meaningOk === false ? 3 : 0))); rec.errs = aiErrs(r); rec.meaning = r.meaningOk === false; }
    else if(!rec.pass){ rec.pass = true; rec.sc = Math.max(rec.sc, 9); rec.errs = []; rec.meaning = false; }
  }
  function recalcTest(T){
    var sum = T.items.reduce(function(a, x){ return a + x.sc; }, 0);
    T.sum = sum; T.score = Math.round(sum / (TOTAL * 10) * 100); T.correct = T.items.filter(function(x){ return x.pass; }).length; T.max = T.items.filter(function(x){ return x.sc === 10; }).length;
  }
  function testAI(q, ans, res){
    if(!aiOn(q)) return;
    window.AICORR.run({ text: ans, kind: 'sentence', vi: q.vi, ref: q.ref, hints: aiHints(res) }).then(function(r){
      if(!window.AICORR.ok(r)) return;
      window.AICORR.log(r, 'gtest');
      var hit = false;
      if(S.active) S.active.ans.forEach(function(x){ if(x.q === q.id && x.ans === ans && !x.ai){ applyAI(x, r); hit = true; } });
      S.tests.forEach(function(T){ T.items.forEach(function(x){ if(x.q === q.id && x.ans === ans && !x.ai){ applyAI(x, r); hit = true; recalcTest(T); } }); });
      if(hit){ persist(); if(view === 'result') render(); }
    });
  }

  function recOf(q, res, ans, sec){
    return { q: q.id, d: q.d, ans: ans, sc: res.score, pass: !!res.pass, meaning: !!res.meaning, t: Math.round(sec),
      errs: res.errors.map(function(e){ return { t: e.t || [], m: e.m, f: e.f || '' }; }), miss: (res.missing || []).slice(0, 4) };
  }
  function submitTest(q, ans){
    var a = S.active; if(!a || a.qids[a.i] !== q.id) return;                  // chống nộp trùng
    if(a.ans.some(function(x){ return x.q === q.id; })) return;
    var res = GPG.grade(q, ans, {});
    var last = a.ans.length ? a.last : a.start; var now = Date.now();
    a.ans.push(recOf(q, res, ans, Math.min(600, (now - last) / 1000))); a.last = now; a.i++;
    testAI(q, ans, res);
    try{ localStorage.removeItem(draftKey(q.id)); }catch(e){}
    persist(); render();
  }

  function finishTest(){
    var a = S.active; if(!a || a.i < a.qids.length) return;
    try{ window.I8_ACT && I8_ACT.done('wgp', 'Writing · Grammar Practice', a.qids.length); }catch(e){} 
    var sum = a.ans.reduce(function(s, x){ return s + x.sc; }, 0);
    var rec = { id: a.id, at: new Date().toISOString(), start: a.start, dur: Math.round((Date.now() - a.start) / 1000), score: Math.round(sum / (TOTAL * 10) * 100),
      sum: sum, correct: a.ans.filter(function(x){ return x.pass; }).length, max: a.ans.filter(function(x){ return x.sc === 10; }).length, items: a.ans };
    if(S.tests.some(function(x){ return x.id === rec.id; })){ S.active = null; persist(); setView('result', rec.id); return; }
    S.tests.unshift(rec); if(S.tests.length > 10) S.tests.length = 10;
    addStat(S.tag, tagStat(a.ans));
    a.qids.forEach(function(id){ S.seen[id] = (S.seen[id] || 0) + 1; });
    S.active = null; persist(); setView('result', rec.id);
  }

  function evalText(sc){
    return sc >= 90 ? 'Rất tốt: hầu hết câu em viết và hiểu đều chính xác, rất ít lỗi ngữ pháp.' :
      sc >= 75 ? 'Tốt: nền tảng ngữ pháp khá chắc, còn một vài lỗi lặp lại cần sửa.' :
      sc >= 60 ? 'Khá: em viết được nhiều câu đúng nhưng còn nhiều lỗi ở một số chủ điểm.' :
      sc >= 40 ? 'Cần cải thiện: lỗi ngữ pháp còn nhiều, nên luyện đều từng chủ điểm yếu bên dưới.' :
      'Cần ôn lại nền tảng: hãy luyện từng chủ điểm yếu, bắt đầu bằng câu đơn giản.';
  }

  function hlAnswer(text, frag){
    var box = h('blockquote', null, null);
    var m = null;
    if(frag){ try{ var parts = frag.split(' ').filter(Boolean).map(function(x){ return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }); m = new RegExp(parts.join("[^A-Za-z0-9]+"), 'i').exec(text); }catch(e){} }
    if(m){ box.appendChild(t(text.slice(0, m.index))); box.appendChild(h('mark', null, m[0])); box.appendChild(t(text.slice(m.index + m[0].length))); }
    else box.appendChild(t(text));
    return box;
  }

  function rResult(){
    var id = viewArg || (S.tests[0] && S.tests[0].id), T = S.tests.filter(function(x){ return x.id === id; })[0];
    if(!T) return rHome();
    var w = h('div', 'gp-wrap');
    var head = h('div', 'gp-card', [h('h2', null, 'Kết quả Grammar Test'),
      h('div', 'gp-big', [String(T.score), h('small', null, '/100')]),
      h('p', null, T.items.length + '/' + TOTAL + ' câu đã hoàn thành'), h('p', null, evalText(T.score))]);
    var g = h('div', 'gp-grid'); g.style.gridTemplateColumns = 'repeat(auto-fit,minmax(120px,1fr))';
    [[T.correct, 'câu đúng'], [T.items.length - T.correct, 'câu chưa đúng'], [T.max, 'câu đạt 10/10'], [fmtT(T.dur), 'thời gian làm bài']].forEach(function(p){ g.appendChild(h('div', 'gp-stat', [h('b', null, String(p[0])), h('span', null, p[1])])); });
    head.appendChild(g);
    head.appendChild(h('p', 'gp-mut', 'Điểm này chỉ đo độ chính xác ngữ pháp khi viết và dịch câu; không quy đổi sang band IELTS.'));
    w.appendChild(head);

    // biểu đồ tỉ lệ lỗi theo chủ điểm
    var ts = tagStat(T.items), keys = Object.keys(ts).map(Number).sort(function(a, b){ return (ts[b].e / ts[b].o) - (ts[a].e / ts[a].o) || a - b; });
    var ch = h('div', 'gp-card', [h('h3', null, 'Tỉ lệ lỗi theo chủ điểm'), h('p', 'gp-mut', 'Tỉ lệ = số câu em mắc lỗi ở chủ điểm đó ÷ số câu có chủ điểm đó × 100. Chỉ hiện các chủ điểm đã xuất hiện trong bài.')]);
    keys.forEach(function(k){
      var o = ts[k], r = pct(o.e, o.o), low = o.o < 3, col = levelOf(r)[1];
      ch.appendChild(h('div', 'gp-bar' + (low ? ' low' : ''), [h('span', null, k + '. ' + GPG.TAGNAME[k] + (low ? ' (chưa đủ dữ liệu)' : '')), h('div', 'tr', h('i', null, null, { style: 'width:' + Math.max(r, r ? 3 : 0) + '%;background:' + col })), h('span', null, r + '% (' + o.e + '/' + o.o + ')')]));
    });
    w.appendChild(ch);

    // phân tích lỗi cá nhân
    var bad = T.items.map(function(x, i){ return { x: x, n: i + 1 }; }).filter(function(p){ return p.x.errs.length || !p.x.pass; });
    var pend = window.AICORR ? T.items.filter(function(x){ return x.d === 've' && !x.ai; }).length : 0;
    var an = h('div', 'gp-card', [h('h3', null, 'Phân tích lỗi của em (' + bad.length + ' câu)')]);
    if(pend && (Date.now() - new Date(T.at).getTime()) < 5 * 60000){ an.appendChild(h('p', 'gp-mut', '🤖 Claude đang sửa chi tiết ' + pend + ' câu còn lại, kết quả sẽ tự cập nhật…')); }
    if(window.AICORR) window.AICORR.css();
    if(!bad.length) an.appendChild(h('p', 'gp-ok', 'Không có lỗi nào. Rất tốt!'));
    bad.forEach(function(p){
      var x = p.x, q = BY[x.q]; if(!q) return;
      var card = h('div', 'gp-err');
      card.appendChild(h('div', 'gp-mut', 'Câu ' + p.n + ' · ' + (q.d === 've' ? 'Việt → Anh' : 'Anh → Việt') + ' · ' + x.sc + '/10'));
      card.appendChild(h('div', null, [h('b', null, q.d === 've' ? q.vi : q.en)]));
      if(x.ai && window.AICORR){ var ab = h('div'); ab.innerHTML = window.AICORR.html(x.ai); card.appendChild(ab);
        card.appendChild(h('details', null, [h('summary', null, 'Xem đáp án mẫu'), h('p', null, [h('b', null, 'Đáp án: '), q.ref])])); an.appendChild(card); return; }
      var first = x.errs.filter(function(e){ return e.f; })[0];
      card.appendChild(h('div', 'gp-mut', 'Câu của em:')); card.appendChild(q.d === 've' ? hlAnswer(x.ans, first && first.f) : h('blockquote', null, x.ans));
      var seen = {};
      x.errs.forEach(function(e){
        var k = e.m; if(seen[k]) return; seen[k] = 1;
        var line = h('p', null, []);
        (e.t || []).forEach(function(tg){ line.appendChild(h('span', 'gp-chip', GPG.TAGNAME[tg] || ('#' + tg))); });
        if(!(e.t || []).length) line.appendChild(h('span', 'gp-chip', 'Ý nghĩa'));
        line.appendChild(t(' ' + e.m)); card.appendChild(line);
      });
      if(!x.errs.length || (x.meaning && !x.errs.some(function(e){ return !(e.t || []).length; }) && q.d === 've')) card.appendChild(h('p', null, 'Ý nghĩa: câu của em chưa diễn đạt đủ ý của câu gốc.'));
      var det = h('details', null, [h('summary', null, 'Xem đáp án mẫu'), h('p', null, [h('b', null, 'Đáp án: '), q.ref])]);
      if(q.acc && q.acc.length) det.appendChild(h('p', 'gp-mut', 'Cách viết khác cũng đúng: ' + q.acc.slice(0, 2).join(' / ')));
      card.appendChild(det);
      var fl = S.flags.some(function(f){ return f.q === x.q && f.test === T.id; });
      var fb = btn(fl ? 'Đã báo thầy' : 'Em viết đúng mà bị chấm sai', 'sm', function(){
        if(fb.disabled) return; S.flags.push({ q: x.q, test: T.id, ans: x.ans, at: new Date().toISOString() }); if(S.flags.length > 60) S.flags.shift(); persist(); fb.textContent = 'Đã báo thầy'; fb.disabled = true; });
      if(fl) fb.disabled = true; card.appendChild(fb);
      an.appendChild(card);
    });
    w.appendChild(an);

    // đề xuất
    var rec = h('div', 'gp-card', [h('h3', null, 'Gợi ý luyện tập')]);
    var rs = keys.filter(function(k){ return ts[k].e > 0; }).slice(0, 6);
    if(!rs.length) rec.appendChild(h('p', null, 'Em chưa có chủ điểm yếu nào trong bài này. Hãy tiếp tục Random Practice để giữ phong độ.'));
    rs.forEach(function(k){ var r = pct(ts[k].e, ts[k].o), lv = levelOf(r); rec.appendChild(h('div', 'gp-rec', [h('span', null, GPG.TAGNAME[k]), h('span', 'gp-lv', lv[0], { style: 'color:' + lv[1] + ';background:' + lv[1] + '22' })])); });
    rec.appendChild(h('div', 'gp-row', [btn('PRACTICE MY WEAKNESS', 'pri', function(){ startPractice('weak'); }), btn('RANDOM PRACTICE', '', function(){ setView('pmode'); }), btn('RETAKE TEST', '', function(){ startTest(); })]));
    rec.appendChild(h('div', 'gp-row', [btn('← Về Grammar Practice', 'sm', function(){ setView('home'); })]));
    w.appendChild(rec);
    return w;
  }

  /* ---------- Random Practice ---------- */
  var SESS = null, curStart = 0;
  function newSess(){ SESS = { n: 0, first: 0, ok: 0, xp: 0, time: 0, err: {}, opp: {}, t0: Date.now() }; }
  function rPMode(){
    var w = h('div', 'gp-card', [h('h2', null, 'RANDOM PRACTICE'), h('p', 'gp-mut', 'Không giới hạn số câu. Mỗi lần một câu: sai thì sửa ngay rồi mới sang câu tiếp.'), (function(){ var n = BANK.filter(function(q){ return isSeen(q.id); }).length; return h('p', 'gp-mut', '📚 Kho có ' + BANK.length + ' câu (thiên về Writing Task 1 & 2) · em đã gặp ' + n + ' câu · còn ' + (BANK.length - n) + ' câu mới. Câu đã làm sẽ không hiện lại cho tới khi em làm hết câu mới.'); })()]);
    var g = h('div', 'gp-grid');
    g.appendChild(h('div', 'gp-card', [h('h3', null, 'A. PRACTICE MY WEAKNESS'), h('p', 'gp-mut', 'Ưu tiên các chủ điểm em hay sai trong bài test và các câu luyện gần đây.'), btn('PRACTICE MY WEAKNESS', 'pri', function(){ startPractice('weak'); })]));
    g.appendChild(h('div', 'gp-card', [h('h3', null, 'B. FULL RANDOM PRACTICE'), h('p', 'gp-mut', 'Ngẫu nhiên trên 20 chủ điểm, nhưng ra nhiều hơn về hòa hợp chủ–vị và danh từ số ít / số nhiều.'), btn('FULL RANDOM PRACTICE', 'pri', function(){ startPractice('full'); })]));
    w.appendChild(g); w.appendChild(btn('← Quay lại', '', function(){ setView('home'); }));
    return w;
  }
  function startPractice(mode, forceTag){
    newSess(); var nid = pickPractice(mode, forceTag); S.prAct = { mode: mode, ft: forceTag || 0, q: nid, rep: LASTREP, tries: 0, errTags: [], hadErr: false, shown: false };
    persist(); setView('practice');
  }
  function nextPractice(){ var m = S.prAct ? S.prAct.mode : 'full', ft = S.prAct ? S.prAct.ft : 0; var nid = pickPractice(m, ft); S.prAct = { mode: m, ft: ft, q: nid, rep: LASTREP, tries: 0, errTags: [], hadErr: false, shown: false }; persist(); render(); try{ root.scrollIntoView({ block: 'start' }); }catch(e){} }

  function rPractice(){
    var A = S.prAct; if(!A){ return rPMode(); }
    if(!SESS) newSess();
    var q = BY[A.q]; if(!q){ S.prAct = null; return rPMode(); }
    curStart = curStart || Date.now();
    var w = h('div', 'gp-card');
    w.appendChild(h('div', 'gp-row', [h('b', null, A.ft ? '🎯 Luyện chủ điểm: ' + (GPG.TAGNAME[A.ft] || '') : A.mode === 'weak' ? '🎯 Luyện chủ điểm yếu' : '🎲 Random Practice'), h('span', 'gp-dir', dirLabel(q)), h('span', 'gp-mut', 'Đã làm ' + SESS.n + ' câu trong lượt này')]));
    if(A.rep) w.appendChild(h('p', 'gp-mut', '🔁 Em đã làm hết câu mới ở phần này, nên hệ thống mời lại một câu em làm đã lâu.'));
    w.appendChild(h('div', 'gp-q', q.d === 've' ? q.vi : q.en));
    var ta = h('textarea', null, null, { placeholder: q.d === 've' ? 'Viết câu tiếng Anh...' : 'Dịch sang tiếng Việt...', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off' });
    if(A.last) ta.value = A.last;
    if(window.AICORR && q.d === 've'){ window.AICORR.css(); var rem = window.AICORR.reminder(3); if(rem){ var rb = h('div'); rb.innerHTML = rem; w.appendChild(rb); } }
    w.appendChild(ta);
    var fb = h('div', 'gp-fbx', null);
    if(A.fb) fb.appendChild(renderFb(A, q));
    w.appendChild(fb);
    var sub = btn(A.tries ? 'SUBMIT AGAIN' : 'SUBMIT ANSWER', 'pri', function(){
      var v = ta.value.trim(); if(!v){ fb.textContent = ''; fb.appendChild(h('p', 'gp-bad', 'Em hãy viết câu trả lời trước khi nộp nhé.')); return; }
      sub.disabled = true; submitPractice(q, v);
    });
    w.appendChild(h('div', 'gp-row', [sub, btn('Kết thúc & xem tổng kết', 'sm', function(){ setView('psum'); })]));
    setTimeout(function(){ try{ ta.focus(); }catch(e){} }, 50);
    return w;
  }

  function renderFb(A, q){
    var b = h('div', 'gp-fb');
    var r = A.fb;
    b.appendChild(h('b', 'gp-bad', 'Chưa đúng — em xem lỗi rồi viết lại nhé.'));
    if(r.ai && window.AICORR){ window.AICORR.css(); var ab = h('div'); ab.innerHTML = window.AICORR.html(r.ai); b.appendChild(ab); }
    else if(r.errors.length){
      var first = r.errors.filter(function(e){ return e.f; })[0];
      if(q.d === 've'){ b.appendChild(h('div', 'gp-mut', 'Chỗ sai được đánh dấu:')); b.appendChild(hlAnswer(A.last || '', first && first.f)); }
      if(q.d === 've' && window.WXCHK && window.WXCHK._suggest){
        try{
          var fx = window.WXCHK._suggest(A.last || '', r.errors.map(function(e){ return { t: e.t, m: e.m, f: e.f, x: e.fix || '' }; }));
          if(fx){ var fb2 = h('div', 'gp-fix'); fb2.style.cssText = 'background:#eefaf1;border:2px solid #9ad3a8;border-radius:8px;padding:6px 9px;margin:4px 0 6px'; fb2.innerHTML = '✏️ Gợi ý sửa: ' + fx; b.appendChild(fb2); }
        }catch(e){}
      }
      var seen = {};
      r.errors.forEach(function(e){ if(seen[e.m]) return; seen[e.m] = 1; var line = h('p', null, []); (e.t || []).forEach(function(tg){ line.appendChild(h('span', 'gp-chip', GPG.TAGNAME[tg] || '')); }); if(!(e.t || []).length) line.appendChild(h('span', 'gp-chip', 'Ý nghĩa')); line.appendChild(t(' ' + e.m)); b.appendChild(line); });
    }
    if(!r.ai && (r.meaning || !r.errors.length)) b.appendChild(h('p', null, 'Ý nghĩa: câu của em chưa diễn đạt đủ ý của câu gốc. Hãy đọc lại đề và bổ sung ý còn thiếu.'));
    if(r.aifail) b.appendChild(h('p', 'gp-mut', r.aifail));
    if(A.tries >= 2){
      b.appendChild(h('p', null, [h('b', null, 'Đáp án mẫu: '), q.ref]));
      b.appendChild(h('p', 'gp-mut', 'Em hãy tự viết lại câu đúng theo đáp án mẫu để tiếp tục.'));
      var rp = btn('Em viết đúng mà bị chấm sai → bỏ qua câu này', 'sm', function(){
        S.flags.push({ q: q.id, test: 'practice', ans: A.last || '', at: new Date().toISOString() }); if(S.flags.length > 60) S.flags.shift();
        SESS.n++; S.pr.n++; persist(); nextPractice(); });
      b.appendChild(rp);
    }
    return b;
  }

  function addPtag(q, errTags){
    var set = {}; q.tags.forEach(function(x){ set[x] = 1; }); errTags.forEach(function(x){ set[x] = 1; });
    Object.keys(set).forEach(function(x){ var o = S.ptag[x] || (S.ptag[x] = { o: 0, e: 0, r: [] }); o.o++; var bad = errTags.indexOf(+x) >= 0 ? 1 : 0; o.e += bad; o.r.push(bad); if(o.r.length > 12) o.r.shift(); SESS.opp[x] = (SESS.opp[x] || 0) + 1; if(bad) SESS.err[x] = (SESS.err[x] || 0) + 1; });
  }

  var pseq = 0;
  function submitPractice(q, ans){
    var A = S.prAct; if(!A || A.q !== q.id) return;
    try{ window.I8_ACT && I8_ACT.done('wgp', 'Writing · Grammar Practice'); }catch(e){} 
    var res = GPG.grade(q, ans, {});
    if(!aiOn(q)) return finishPractice(q, ans, res, null);
    window.AICORR.css();
    var my = ++pseq, fbx = root.querySelector('.gp-fbx');
    var ld = h('div'); ld.innerHTML = window.AICORR.LOADING.replace('khoảng 10–30 giây', 'vài giây');
    if(fbx){ fbx.textContent = ''; fbx.appendChild(ld); } else root.appendChild(ld);
    window.AICORR.run({ text: ans, kind: 'sentence', vi: q.vi, ref: q.ref, hints: aiHints(res) }).then(function(r){
      if(my !== pseq || !S.prAct || S.prAct.q !== q.id) return;
      finishPractice(q, ans, res, r);
    });
  }
  function finishPractice(q, ans, res, ai){
    var A = S.prAct; if(!A || A.q !== q.id) return;
    var secs = Math.min(300, (Date.now() - curStart) / 1000);
    if(ai && window.AICORR.ok(ai)){
      window.AICORR.log(ai, 'gprac');
      if(aiBad(ai)) res = { pass: false, meaning: ai.meaningOk === false, errors: aiErrs(ai), score: res.score };
      else res = { pass: true, meaning: false, errors: [], score: Math.max(res.score || 0, 9) };
      res.ai = aiSlim(ai);
    }
    A.tries++; A.last = ans;
    var tg = []; res.errors.forEach(function(e){ (e.t || []).forEach(function(x){ if(tg.indexOf(x) < 0) tg.push(x); }); });
    if(A.tries === 1){ addPtag(q, tg); A.errTags = tg; A.hadErr = !res.pass; SESS.n++; S.pr.n++; S.recent.push(q.id); if(S.recent.length > 40) S.recent.shift(); }
    if(res.pass){
      var first = A.tries === 1;
      if(first){ S.pr.first++; SESS.first++; } else { S.pr.fixed += A.errTags.length || 1; }
      SESS.ok++; S.pr.ok++; S.pr.time += Math.round(secs); SESS.time += Math.round(secs); curStart = 0;
      var xp = first ? XP_FIRST : XP_FIX, gained = awardXp(q, xp);
      A.fb = null; A.last = '';
      persist(); try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'gpq', id: q.id } })); }catch(e){} showCorrect(q, res, first, gained);
      return;
    }
    A.fb = { meaning: !!res.meaning, errors: res.errors.map(function(e){ return { t: e.t || [], m: e.m, f: e.f || '' }; }), ai: res.ai || null, aifail: ai && !window.AICORR.ok(ai) ? window.AICORR.failMsg(ai) : '' };
    persist(); render();
  }

  function awardXp(q, xp){
    var d = dayKey(); if(S.xpq[q.id]) return 0;
    if((S.xpDay[d] || 0) >= XP_DAY_Q) return 0;
    if(typeof window.I8_XPAWARD !== 'function') return 0;
    var ok = false; try{ ok = window.I8_XPAWARD('pgram_' + q.id, xp, { q: q.id }, 'Grammar Practice đúng 1 câu'); }catch(e){}
    if(!ok) return 0;
    S.xpq[q.id] = d; S.xpDay = (function(o){ var n = {}; n[d] = (o[d] || 0) + 1; return n; })(S.xpDay); SESS.xp += xp; persist(); return xp;
  }

  function showCorrect(q, res, first, gained){
    root.textContent = '';
    var w = h('div', 'gp-card');
    w.appendChild(h('div', 'gp-fb good', [h('b', 'gp-ok', first ? '✅ Chính xác! Em viết đúng ngay lần đầu.' : '✅ Đúng rồi! Em đã sửa được lỗi.'), h('p', null, [h('b', null, 'Đáp án chuẩn: '), q.ref]),
      (q.acc && q.acc.length && q.d === 've') ? h('p', 'gp-mut', 'Cách viết khác cũng đúng: ' + q.acc.slice(0, 2).join(' / ')) : null,
      gained ? h('p', 'gp-ok', '+' + gained + ' XP') : h('p', 'gp-mut', S.xpq[q.id] ? 'Câu này đã nhận XP trước đó nên không cộng thêm.' : (canW ? 'Hôm nay đã đủ XP từ Grammar Practice.' : 'Đăng nhập tài khoản học sinh để nhận XP.'))]));
    w.appendChild(h('div', 'gp-row', [btn('CÂU TIẾP THEO →', 'pri', nextPractice), btn('Kết thúc & xem tổng kết', 'sm', function(){ setView('psum'); })]));
    root.appendChild(w); try{ root.scrollIntoView({ block: 'start' }); }catch(e){}
  }

  function rPSum(){
    var s = SESS || { n: 0, first: 0, ok: 0, xp: 0, time: 0, err: {}, opp: {} };
    var w = h('div', 'gp-wrap'), c = h('div', 'gp-card', [h('h2', null, 'Tổng kết luyện tập')]);
    var g = h('div', 'gp-grid'); g.style.gridTemplateColumns = 'repeat(auto-fit,minmax(120px,1fr))';
    [[s.n, 'câu đã làm'], [s.first, 'đúng ngay lần đầu'], [s.n ? pct(s.first, s.n) + '%' : '—', 'tỉ lệ đúng lần đầu'], [s.xp, 'XP nhận được'], [fmtT(s.time), 'thời gian']].forEach(function(p){ g.appendChild(h('div', 'gp-stat', [h('b', null, String(p[0])), h('span', null, p[1])])); });
    c.appendChild(g); w.appendChild(c);
    var ks = Object.keys(s.err).map(Number).sort(function(a, b){ return s.err[b] / s.opp[b] - s.err[a] / s.opp[a]; });
    var e = h('div', 'gp-card', [h('h3', null, 'Chủ điểm em còn sai trong lượt này')]);
    if(!ks.length) e.appendChild(h('p', 'gp-ok', s.n ? 'Không có lỗi nào. Tuyệt vời!' : 'Em chưa làm câu nào trong lượt này.'));
    ks.slice(0, 6).forEach(function(k){ var r = pct(s.err[k], s.opp[k]); e.appendChild(h('div', 'gp-rec', [h('span', null, GPG.TAGNAME[k]), h('span', 'gp-bad', s.err[k] + '/' + s.opp[k] + ' câu (' + r + '%)')])); });
    w.appendChild(e);
    w.appendChild(h('div', 'gp-row', [btn('TIẾP TỤC LUYỆN', 'pri', function(){ if(S.prAct) nextPractice(); view = 'practice'; render(); }), btn('PRACTICE MY WEAKNESS', '', function(){ startPractice('weak'); }), btn('GRAMMAR TEST', '', function(){ S.prAct = null; persist(); setView('intro'); }), btn('← Về Grammar Practice', 'sm', function(){ S.prAct = null; persist(); setView('home'); })]));
    return w;
  }

  /* ---------- gắn tab con vào Practice → Writing ---------- */
  var sub = 'w', GP = document.createElement('div'), pr = btnW.parentNode;
  GP.id = 'practiceHostGP'; GP.hidden = true; GP.className = 'gp';
  root = h('div', null, null); GP.appendChild(root);
  root.addEventListener('click', function(ev){ var j = ev.target.closest && ev.target.closest('.ac [data-jump]'); if(j && window.GP_JUMP) window.GP_JUMP(j.getAttribute('data-jump')); });
  hostW.parentNode.insertBefore(GP, hostW.nextSibling);
  bar = h('div', 'gp-sub'); bar.hidden = true; bar.setAttribute('role', 'tablist');
  var b1 = h('button', 'gp-st on', '✍️ Task 1 · Process diagram', { type: 'button', role: 'tab', 'aria-selected': 'true' });
  var b2 = h('button', 'gp-st', '🧩 Grammar Practice', { type: 'button', role: 'tab', 'aria-selected': 'false' });
  bar.appendChild(b1); bar.appendChild(b2);
  hostW.parentNode.insertBefore(bar, hostW);
  var EXT = [];
  window.GP_ADDTAB = function(id, label, host, onShow){
    var b = h('button', 'gp-st', label, { type: 'button', role: 'tab', 'aria-selected': 'false' });
    bar.appendChild(b); host.hidden = true;
    EXT.push({ id: id, b: b, host: host });
    b.addEventListener('click', function(){ sub = id; sync(); if(onShow) onShow(); });
    sync();
  };
  function sync(){
    var wOn = btnW.classList.contains('on');
    bar.hidden = !wOn;
    var hw = !(wOn && sub === 'w'), hg = !(wOn && sub === 'gp');
    if(hostW.hidden !== hw) hostW.hidden = hw;
    if(GP.hidden !== hg) GP.hidden = hg;
    EXT.forEach(function(x){ var hx = !(wOn && sub === x.id); if(x.host.hidden !== hx) x.host.hidden = hx; x.b.classList.toggle('on', sub === x.id); x.b.setAttribute('aria-selected', String(sub === x.id)); });
    b1.classList.toggle('on', sub === 'w'); b2.classList.toggle('on', sub === 'gp');
    b1.setAttribute('aria-selected', String(sub === 'w')); b2.setAttribute('aria-selected', String(sub === 'gp'));
  }
  b1.addEventListener('click', function(){ sub = 'w'; sync(); if(!hostW.firstChild) btnW.click(); });
  b2.addEventListener('click', function(){ sub = 'gp'; sync(); render(); });
  try{ new MutationObserver(sync).observe(btnW, { attributes: true, attributeFilter: ['class'] }); new MutationObserver(sync).observe(hostW, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){}
  pr.addEventListener('click', function(){ setTimeout(sync, 30); });

  /* lối tắt từ bài tự chấm Writing: mở Grammar Practice, luyện đúng chủ điểm đã sai */
  window.GP_JUMP = function(tag){
    tag = +tag; if(!(tag >= 1 && tag <= 20)) return;
    if(!btnW.classList.contains('on')) btnW.click();
    sub = 'gp'; sync();
    startPractice('weak', tag);
    try{ bar.scrollIntoView({ block: 'start', behavior: 'smooth' }); }catch(e){}
  };

  window.GP_OWN = function(){
    if(!btnW.classList.contains('on')) btnW.click();
    sub = 'gp'; sync(); OWN.id = null; setView('own');
    try{ bar.scrollIntoView({ block: 'start', behavior: 'smooth' }); }catch(e){}
  };

  /* ---------- đăng nhập + đồng bộ ---------- */
  function boot(a){
    a = a || {};
    uid = a.myId || 'guest';
    if(window.AICORR) window.AICORR.setUid(uid);
    if(window.WLEDGER) window.WLEDGER.setUid(uid);
    S = loadLocal();
    if(a.db && a.myId && a.canWrite){
      db = a.db; canW = true;
      try{
        db.collection('books/' + uid + '/gramprac').orderBy('at', 'desc').limit(3).onSnapshot(function(snap){
          var srv = null; snap.docs.forEach(function(d){ if(d.id === 'state') srv = d.data(); });
          if(srv && srv.v === 1 && (srv.at || '') > (S.at || '')){ S = norm(srv); saveLocal(); if(view === 'home') render(); }
          else if(!srv || (S.at || '') > (srv.at || '')){ if(S.at) push(); }
        }, function(){});
      }catch(e){}
    }
    if(S.active) view = 'home';
    render();
  }
  render();
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(boot, function(){ boot({}); }); else boot({});
  sync();
})();
