
/* Theo dõi hoạt động của em: nghe nhạc (m), game giới thiệu bài (g), luyện tập (p).
   Chỉ đếm thời gian thật sự dùng: nhạc = lúc đang phát; game / luyện tập = tab đang mở, em còn thao tác (2 phút không chạm gì thì dừng đếm).
   Lưu ở sổ riêng của em: books/<em>/act/total (em và thầy đọc được). */
(function(){
  var KEY = 'i8-act2', KEEP_DAYS = 120, IDLE_MS = 120000;
  function p2(n){ return String(n).padStart(2, '0'); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function fresh(){ return { d: {}, it: { m: {}, g: {}, p: {} }, last: {}, first: {} }; }
  function ok(x){ return x && typeof x === 'object' ? x : {}; }
  var A = fresh();
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if(sv && typeof sv === 'object') A = merge(fresh(), sv); }catch(e){}
  function merge(a, b){ // lấy số lớn hơn ở từng ô: giờ chỉ tăng, không bao giờ bị giảm
    b = ok(b);
    var bd = ok(b.d); Object.keys(bd).forEach(function(day){ if(!/^\d{4}-\d{2}-\d{2}$/.test(day)) return; var x = ok(bd[day]), y = a.d[day] = a.d[day] || {};
      ['m', 'g', 'p'].forEach(function(k){ var v = Math.round(+x[k] || 0); if(v > (y[k] || 0)) y[k] = v; }); });
    var bi = ok(b.it); ['m', 'g', 'p'].forEach(function(k){ var src = ok(bi[k]); Object.keys(src).slice(0, 80).forEach(function(key){
      var x = ok(src[key]), y = a.it[k][key] = a.it[k][key] || { l: '', s: 0, n: 0, c: 0 };
      if(!y.l && x.l) y.l = String(x.l).slice(0, 80); if((+x.s || 0) > y.s) y.s = Math.round(+x.s); if((+x.n || 0) > y.n) y.n = Math.round(+x.n); if((+x.c || 0) > (y.c || 0)) y.c = Math.round(+x.c); }); });
    ['last', 'first'].forEach(function(f){ var src = ok(b[f]); ['m', 'g', 'p'].forEach(function(k){ var v = String(src[k] || ''); if(!v) return;
      if(f === 'last' ? v > (a[f][k] || '') : (!a[f][k] || v < a[f][k])) a[f][k] = v; }); });
    return a;
  }
  var dirty = false, synced = false, db = null, me = null, lastFlush = 0;
  function prune(){ var keys = Object.keys(A.d).sort(); while(keys.length > KEEP_DAYS) delete A.d[keys.shift()]; }
  function saveLocal(){ try{ localStorage.setItem(KEY, JSON.stringify(A)); }catch(e){} }
  function add(kind, key, label, sec){
    if(sec <= 0) return;
    var day = today(), d = A.d[day] = A.d[day] || {};
    d[kind] = (d[kind] || 0) + sec;
    var it = A.it[kind][key] = A.it[kind][key] || { l: String(label || key).slice(0, 80), s: 0, n: 0 };
    it.s += sec;
    var iso = new Date().toISOString(); A.last[kind] = iso; if(!A.first[kind]) A.first[kind] = iso;
    dirty = true;
  }
  function hit(kind, key, label){
    var it = A.it[kind][key] = A.it[kind][key] || { l: String(label || key).slice(0, 80), s: 0, n: 0 };
    it.n++; var iso = new Date().toISOString(); A.last[kind] = iso; if(!A.first[kind]) A.first[kind] = iso; dirty = true;
  }
  var inter = Date.now();
  ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function(ev){ window.addEventListener(ev, function(){ inter = Date.now(); }, { passive: true, capture: true }); });
  var cur = {}, pItem = null, lastT = Date.now();
  /* Suy ra học sinh đang ở phần nào của Practice (khi module chưa tự khai báo), để không dồn hết thời gian vào "màn chọn bài". */
  var INF = [['practiceHostR', 'wres', 'Writing · Cứu bài Task 2'], ['practiceHostB', 'wbody', 'Writing · Viết body Task 2'], ['practiceHostLG', 'wlg', 'Writing · Task 1 Line graph'],
             ['practiceHostGP', 'wgp', 'Writing · Grammar Practice'], ['practiceHostW', 'wt1', 'Writing · Task 1 Process diagram']];
  var lastInf = '';
  function inferred(){
    for(var i = 0; i < INF.length; i++){ var h = document.getElementById(INF[i][0]); if(h && !h.hidden) return { key: INF[i][1], label: INF[i][2] }; }
    return null;
  }
  function practiceOpen(){ if(window.I8_KHO && I8_KHO.isOpen()) return true; var v = document.getElementById('viewPractice'); return !!(v && !v.hidden); }
  function tick(){
    var now = Date.now(), dt = Math.min(6, Math.max(0, Math.round((now - lastT) / 1000))); lastT = now;
    if(dt <= 0) return;
    var active = !document.hidden && now - inter < IDLE_MS;
    if(cur.m) add('m', cur.m.key, cur.m.label, dt);               // nhạc chạy nền thì vẫn tính
    if(cur.g && active) add('g', cur.g.key, cur.g.label, dt);
    if(practiceOpen() && active){
      var inf = pItem ? null : inferred(), pi = pItem || inf || { key: 'hub', label: 'Màn chọn bài (Reading / Listening)' };
      if(inf && inf.key !== lastInf){ hit('p', inf.key, inf.label); } lastInf = inf ? inf.key : '';
      add('p', pi.key, pi.label, dt);
    } else lastInf = '';
    if(dirty) saveLocal();
    if(dirty && synced && now - lastFlush > 60000) flush();
  }
  setInterval(tick, 5000);
  function flush(){
    if(!db || !me || !synced || !dirty) return;
    lastFlush = Date.now(); dirty = false; prune(); saveLocal();
    var doc = { ep: 1, d: A.d, it: A.it, last: A.last, first: A.first, at: new Date().toISOString() };
    try{ Promise.resolve(db.collection('books/' + me + '/act').doc('total').set(doc)).catch(function(){ dirty = true; }); }catch(e){ dirty = true; }
  }
  window.addEventListener('pagehide', function(){ tick(); flush(); });
  document.addEventListener('visibilitychange', function(){ if(document.hidden){ tick(); flush(); } });
  window.I8_ACT = {
    begin: function(kind, key, label, noHit){ cur[kind] = { key: key, label: label }; if(!noHit) hit(kind, key, label); },
    end: function(kind){ tick(); delete cur[kind]; },
    hit: hit,
    done: function(key, label){ var it = A.it.p[key] = A.it.p[key] || { l: String(label || key).slice(0, 80), s: 0, n: 0, c: 0 }; it.c = (it.c || 0) + 1; var iso = new Date().toISOString(); A.last.p = iso; if(!A.first.p) A.first.p = iso; dirty = true; },
    practice: function(key, label){ pItem = key ? { key: key, label: label } : null; if(key) hit('p', key, label); },
    snapshot: function(){ return JSON.parse(JSON.stringify(A)); }
  };
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId) return;
    db = a.db; me = a.myId;
    Promise.resolve(db.collection('books/' + me + '/act').doc('total').get()).then(function(snap){
      var x = snap && snap.data && snap.data(); if(x) merge(A, x);
      synced = true; dirty = true; saveLocal();
    }, function(){ synced = false; });
  });
})();
