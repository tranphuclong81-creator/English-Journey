
/* ---------- Phòng học chung: bàn học của các bạn + đồng hồ Focus/Break riêng của từng em ---------- */
(function(){
  var view = document.getElementById('viewRoom'); if(!view) return;
  var cfg = (function(){ try{ var c = JSON.parse(localStorage.getItem('i8-room-cfg') || 'null'); if(c && typeof c === 'object') return { f: Math.max(10, Math.min(120, +c.f || 25)), b: Math.max(3, Math.min(30, +c.b || 15)), auto: c.auto !== false }; }catch(e){} return { f: 25, b: 15, auto: true }; })();
  function FOCUS_(){ return cfg.f * 60; } function BREAK_(){ return cfg.b * 60; }
  var STALE = 150 * 1000, BEAT = 60 * 1000, SEATS = 6;
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function mmss(s){ s = Math.max(0, Math.ceil(s)); return p2(Math.floor(s / 60)) + ':' + p2(s % 60); }
  function dayKey(d){ d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function ls(k, v){ try{ if(v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } }

  // Thầy reset toàn bộ thời gian: đổi mã mùa này là mọi máy xoá số liệu cũ, bảng xếp hạng chỉ tính số liệu mùa mới
  var EPOCH = 'r2-2026-11-17';
  try{
    ['i8-room', 'i8-room-log', 'i8-room-ses', 'i8-room-bd', 'i8-room-lead'].forEach(function(k){ localStorage.removeItem(k); }); // số liệu trước khi reset
    if(localStorage.getItem('i8-room-epoch') !== EPOCH){ ['i8-rm2-st', 'i8-rm2-log', 'i8-rm2-ses', 'i8-rm2-bd'].forEach(function(k){ localStorage.removeItem(k); }); localStorage.setItem('i8-room-epoch', EPOCH); }
  }catch(e){}
  /* ---- trạng thái riêng của em (lưu trên máy, tải lại trang vẫn chạy tiếp) ---- */
  var st = { mode: 'focus', running: false, end: 0, left: FOCUS_(), seated: false, pending: false, last: 0, since: '', cv: 1, autoP: false, idleP: false };
  var sv = ls('i8-rm2-st'); if(sv && typeof sv === 'object') Object.keys(st).forEach(function(k){ if(k in sv) st[k] = sv[k]; });
  if(!st.running && !st.pending) st.seated = st.idleP = st.autoP = false; /* phiên đếm ngược bỏ dở từ lần trước: thôi, giờ học đã tự tính (xem autoTick) */
  var log = ls('i8-rm2-log') || {}, ses = ls('i8-rm2-ses') || {}, goal = +ls('i8-room-goal') || 100;
  function weekKey(d){ d = new Date(d || Date.now()); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dayKey(d); }
  /* Giờ học trước khi có Phòng học: ước tính từ lịch sử (giờ nộp bài, thời gian làm bài, giờ thêm từ vựng…).
     Mỗi việc là một khoảng thời gian kết thúc lúc nộp; các khoảng cách nhau ≤ 10 phút được nối thành một buổi học. */
  function estimate(D){
    var iv = [];
    function add(at, sec){ var t = Date.parse(at); if(!t || isNaN(t) || t > Date.now() + 60000) return; sec = Math.max(60, Math.min(+sec || 0, 3600)); iv.push([t - sec * 1000, t]); }
    (D.words || []).forEach(function(x){ add(x.at, 90); });
    (D.attempts || []).forEach(function(x){ var sec = typeof x.secs === 'number' && x.secs > 0 ? x.secs : /dict/.test(x.section || '') ? 480 : /listen/.test(x.section || '') ? 1800 : 600; add(x.at, sec); });
    (D.essays || []).forEach(function(x){ add(x.at, Math.max(600, (+x.words || 0) * 7.5)); });
    (D.trans || []).forEach(function(x){ add(x.at, Math.max(300, ((x.items && x.items.length) || 1) * 240)); });
    (D.spsub || []).forEach(function(x){ add(x.at, 300); });
    iv.sort(function(a, b){ return a[0] - b[0]; });
    var out = {}, cur = null;
    function close(){ if(!cur) return; var k = dayKey(new Date(cur[0])); out[k] = Math.min(6 * 3600, (out[k] || 0) + (cur[1] - cur[0]) / 1000); }
    iv.forEach(function(x){ if(cur && x[0] <= cur[1] + 600000){ if(x[1] > cur[1]) cur[1] = x[1]; } else { close(); cur = [x[0], x[1]]; } });
    close();
    Object.keys(out).forEach(function(k){ out[k] = Math.round(out[k]); });
    return out;
  }
  var myBf = {};
  // giờ học từng ngày (giây) cho phần Tiến độ: số lớn hơn giữa giờ đo trực tiếp và giờ ước tính
  window.I8_DAYSECS = function(){ var o = {}, ks = {}; Object.keys(log || {}).forEach(function(k){ ks[k] = 1; }); Object.keys(myBf).forEach(function(k){ ks[k] = 1; }); Object.keys(ks).forEach(function(k){ if(/^\d{4}-\d\d-\d\d$/.test(k)) o[k] = dayVal(log, myBf, k); }); return o; };
  function dayVal(L, B, k){ return Math.min(16 * 3600, Math.max(+(L && L[k]) || 0, +(B && B[k]) || 0)); }
  function sumDays(L, B){ // giờ mỗi ngày = số lớn hơn giữa giờ đo trực tiếp và giờ ước tính (không cộng trùng)
    var tk = dayKey(), wk = weekKey(), t = 0, w = 0, a = 0, best = 0, keys = {};
    Object.keys(L || {}).forEach(function(k){ keys[k] = 1; }); Object.keys(B || {}).forEach(function(k){ keys[k] = 1; });
    Object.keys(keys).forEach(function(k){ if(!/^\d{4}-\d\d-\d\d$/.test(k)) return; var v = dayVal(L, B, k); a += v; if(v > best) best = v; if(k === tk) t = v; if(k >= wk && k <= tk) w += v; });
    return { t: t, w: w, a: a, best: best };
  }
  // tổng hợp thời gian tập trung để xếp hạng
  function totals(){
    var n = 0, sd = sumDays(log, myBf), t = sd.t, w = sd.w, a = sd.a, best = sd.best;
    Object.keys(ses).forEach(function(k){ n += +ses[k] || 0; });
    return { t: Math.round(t), w: Math.round(w), a: Math.round(a), n: n, best: Math.round(best), s: streak() };
  }
  // giờ học từng ngày (giây) của một bạn, dùng cho Đại sảnh thành tích: cùng cách tính với phần Tiến độ, không cộng trùng
  function dmOf(L, B){ var o = {}, ks = {}; Object.keys(L || {}).forEach(function(k){ ks[k] = 1; }); Object.keys(B || {}).forEach(function(k){ ks[k] = 1; }); Object.keys(ks).forEach(function(k){ if(/^\d{4}-\d\d-\d\d$/.test(k)){ var v = dayVal(L, B, k); if(v > 0) o[k] = Math.round(v); } }); return o; }
  function weeksOf(dm){ var o = {}; Object.keys(dm).forEach(function(k){ o[weekKey(new Date(k + 'T12:00:00'))] = 1; }); return Object.keys(o).length; }
  // thành tích của phòng học
  var BADGES = [
    { id: 'first', ic: '🌱', t: 'Phiên đầu tiên', d: 'Hoàn thành 1 phiên Focus', ok: function(x){ return x.n >= 1; } },
    { id: 's10', ic: '🍅', t: '10 phiên Focus', d: 'Hoàn thành 10 phiên Focus', ok: function(x){ return x.n >= 10; } },
    { id: 's50', ic: '🏅', t: '50 phiên Focus', d: 'Hoàn thành 50 phiên Focus', ok: function(x){ return x.n >= 50; } },
    { id: 'd2h', ic: '⚡', t: '2 giờ trong 1 ngày', d: 'Tập trung đủ 120 phút trong một ngày', ok: function(x){ return x.best >= 7200; } },
    { id: 'st3', ic: '🔥', t: 'Chuỗi 3 ngày', d: 'Học liên tục 3 ngày (mỗi ngày từ 5 phút)', ok: function(x){ return x.s >= 3; } },
    { id: 'st7', ic: '🌟', t: 'Chuỗi 7 ngày', d: 'Học liên tục 7 ngày', ok: function(x){ return x.s >= 7; } },
    { id: 'h10', ic: '⛰️', t: '10 giờ tập trung', d: 'Tổng cộng 600 phút Focus', ok: function(x){ return x.a >= 36000; } },
    { id: 'h50', ic: '🏔️', t: '50 giờ tập trung', d: 'Tổng cộng 3.000 phút Focus', ok: function(x){ return x.a >= 180000; } }
  ];
  function badgesOf(x){ return BADGES.filter(function(b){ return b.ok(x); }).map(function(b){ return b.id; }); }
  function save(){ ls('i8-rm2-st', st); }
  function addFocus(sec){ if(sec <= 0) return; var k = dayKey(); log[k] = (log[k] || 0) + sec; if(log[k] > (hi[k] || 0)) hi[k] = log[k]; }
  // Đồng hồ đếm theo thời gian em THẬT SỰ ở trên trang: mỗi giây trang còn mở mới trừ 1 giây.
  // Tắt trang, máy ngủ, đổi giờ máy… thì không được cộng; rời sang tab khác quá 1 phút thì tự dừng.
  var GRACE = 60 * 1000, MAXJ = 5000, hiddenAt = 0, IDLE = 5 * 60 * 1000, lastAct = Date.now();
  var MEDIA = [], _play = HTMLMediaElement.prototype.play; // đang nghe audio bài Listening cũng tính là đang học
  HTMLMediaElement.prototype.play = function(){ if(MEDIA.indexOf(this) < 0) MEDIA.push(this); return _play.apply(this, arguments); };
  function audioOn(){ return MEDIA.some(function(m){ return !m.paused && !m.ended; }); }
  // Chỉ tính là "đang thao tác" khi em THẬT SỰ bấm, gõ, lăn chuột, chạm màn hình hoặc di chuột đi một đoạn.
  // Máy hay tự báo "di chuột" tại chỗ (chuột rung, nội dung đổi dưới con trỏ) hoặc trang tự cuộn: không tính.
  var mx = null, my = null;
  function act(ev){
    if(ev && ev.isTrusted === false) return;
    if(ev && ev.type === 'mousemove'){
      if(mx !== null && Math.abs(ev.clientX - mx) + Math.abs(ev.clientY - my) < 12) return;
      var first = mx === null; mx = ev.clientX; my = ev.clientY; if(first) return;
    }
    lastAct = Date.now();
    if(st.idleP && st.seated && !st.pending && !document.hidden){ start(); note = 'Chào em quay lại! Đồng hồ chạy tiếp (lúc em không thao tác không được tính giờ).'; draw(); }
  }
  ['mousemove', 'mousedown', 'keydown', 'wheel', 'touchstart', 'pointerdown', 'input'].forEach(function(n){ window.addEventListener(n, act, { passive: true, capture: true }); });
  if(st.running && st.end && !st.cv){ st.left = Math.max(0, (st.end - Date.now()) / 1000); st.last = Date.now(); }
  st.cv = 1;
  function remaining(){ return st.running ? Math.max(0, st.left - Math.min(Math.max(0, Date.now() - st.last), 1000) / 1000) : st.left; }
  var TAB = Math.random().toString(36).slice(2);
  function lead(){ // nhiều tab cùng mở: chỉ 1 tab được đếm giờ (ưu tiên tab đang xem)
    var L = ls('i8-rm2-lead'), now = Date.now(), vis = !document.hidden;
    if(!L || L.id === TAB || now - L.at > 4000 || (vis && !L.vis)){ ls('i8-rm2-lead', { id: TAB, at: now, vis: vis }); return true; }
    return false;
  }
  // hi/hiS: số lớn nhất từng thấy của mỗi ngày (từ máy, bảng chung, sổ riêng) → giờ học chỉ tăng, không bao giờ bị giảm
  var hi = {}, hiS = {};
  function keepHigh(){
    Object.keys(log).forEach(function(k){ if((log[k] || 0) > (hi[k] || 0)) hi[k] = log[k]; });
    Object.keys(hi).forEach(function(k){ if((log[k] || 0) < hi[k]) log[k] = hi[k]; });
    Object.keys(ses).forEach(function(k){ if((ses[k] || 0) > (hiS[k] || 0)) hiS[k] = ses[k]; });
    Object.keys(hiS).forEach(function(k){ if((ses[k] || 0) < hiS[k]) ses[k] = hiS[k]; });
  }
  function reload(){ var pl = st.left, pr = st.running, pm = st.mode, ps = st.since, x = ls('i8-rm2-st'); if(x && typeof x === 'object') Object.keys(st).forEach(function(k){ if(k in x) st[k] = x[k]; });
    if(pr && st.running && pm === st.mode && ps === st.since && st.left > pl) st.left = pl; /* đồng hồ đang chạy chỉ được giảm: bản lưu cũ từ tab khác không được kéo giờ lên lại */ log = ls('i8-rm2-log') || log; ses = ls('i8-rm2-ses') || ses; keepHigh(); }
  function status(){ return !st.seated ? (counting() ? 'focus' : 'off') : (st.mode === 'break' || st.pending) ? 'break' : 'focus'; }

  /* ---- đồng bộ với cả lớp qua cơ sở dữ liệu sẵn có ---- */
  var db = null, me = null, myName = '', myAlias = '', isOwner = false, others = {}, demo = false, lastPush = 0, user = null, prof = {}, profAsk = {};
  // Lưu vĩnh viễn: ngoài bảng chung, giờ học còn được cất trong sổ riêng của em (chỉ em và thầy đọc/ghi được).
  // Chỉ ghi sau khi đã đọc xong số liệu cũ (synced), để máy mới không bao giờ ghi đè làm mất giờ đã học.
  var synced = false, gotRoom = false, gotBook = false, bookOk = false, lastBook = 0;
  function maybeSync(){ if(gotRoom && gotBook && !synced){ synced = true; push(); draw(); } }
  function saveBook(force, keep, keepS, tt){
    if(!db || !me || !bookOk || !synced) return;
    if(!force && Date.now() - lastBook < 120000) return;
    lastBook = Date.now();
    if(!keep){ keep = {}; keepS = {}; Object.keys(log).forEach(function(k){ keep[k] = Math.round(log[k]); }); Object.keys(ses).forEach(function(k){ keepS[k] = ses[k]; }); tt = totals(); }
    Promise.resolve(db.collection('books/' + me + '/study').doc('total').set({ ep: EPOCH, log: keep, ses: keepS, a: tt.a, n: tt.n, at: new Date().toISOString() })).catch(function(){});
  }
  // hình nhân vật trong phòng học (chỉ để hiển thị, không ảnh hưởng đến đồng hồ)
  function isoLook(){ try{ var l = window.I8_ISO && window.I8_ISO.look && window.I8_ISO.look(); return (l && l.length === 7) ? l : null; }catch(e){ return null; } }
  var lastSig = '', gotRoom0 = false;
  var myPos = null, lastPosW = 0, posTimer = 0, posRetry = 0;
  function isoPos(pos){
    myPos = Object.assign({}, pos, { t: Date.now() });
    if(!db || !me || !synced || !others[me]){ if(!posRetry) posRetry = setTimeout(function(){ posRetry = 0; if(myPos) isoPos(myPos); }, 1500); return; }
    var wait = 900 - (Date.now() - lastPosW);
    if(wait > 0){ if(!posTimer) posTimer = setTimeout(function(){ posTimer = 0; isoPos(myPos); }, wait); return; }
    lastPosW = Date.now();
    Promise.resolve(db.collection('room').doc(me).update({ pos: myPos })).catch(function(){});
  }
  /* cầu nối dữ liệu cho Đại sảnh thành tích: dùng lại doc room của cả lớp, không tạo kho mới */
  window.I8_HALL_DATA = { players: function(){
    var out = [], mt = null;
    Object.keys(others).forEach(function(id){
      var x = others[id]; if(x.own || id === me) return; var dm = dmOf(x.log, x.bf);
      out.push({ dm: dm, id: id, name: nameFor(id, x), xa: x.xa || 0, xw: x.xw || 0, xl: x.xl || 0, nw: weeksOf(dm), xm: x.xm || 0, lv: x.lv || 0, ach: x.ach || [], hr: x.hr || 0, st: x.st || 0, lk: x.lk, ou: x.ou, hc: x.hc, pt: x.pt, wk: x.wk, xd: x.xd || '', bd: x.bd || [], kn: x.kn || 0, kd: x.kd || '', kc: x.kc || 0, mine: false });
    });
    if(me && !isOwner){ var p = pubNow(), t = totals(), x0 = others[me] || {}; var dm0 = dmOf(log, myBf); out.push({ dm: dm0, id: me, name: myName || nameFor(me, x0) || 'Em', xa: p.xa != null ? p.xa : (x0.xa || 0), xw: p.xw != null ? p.xw : (x0.xw || 0), xl: p.xl != null ? p.xl : (x0.xl || 0), nw: weeksOf(dm0), xm: p.xm != null ? p.xm : (x0.xm || 0), lv: p.lv != null ? p.lv : (x0.lv || 0), ach: p.ach || x0.ach || [], hr: t.a, st: t.s, lk: x0.lk, ou: outfitNow(), hc: hoodNow(), pt: petNow(), xd: p.xd || '', bd: badgesOf(t), kn: p.kn || 0, kd: p.kd || '', kc: p.kc || 0, mine: true }); }
    return out; }, roomBadges: function(){ return BADGES.map(function(b){ return { id: b.id, ic: b.ic, t: b.t, d: b.d }; }); }, myId: function(){ return me; } };
  var pubT = 0;
  function pubSync(){ if(pubT) return; pubT = setTimeout(function(){ pubT = 0; if(db && me && synced && others[me]) Promise.resolve(db.collection('room').doc(me).update(pubNow())).catch(function(){}); }, 2500); }
  window.addEventListener('i8:xp', pubSync); window.addEventListener('i8:ach', pubSync); window.addEventListener('i8:kho', pubSync); window.addEventListener('i8:award', pubSync);
  function isoEmote(to, text, wave){
    if(!db || !me || !synced || !others[me]) return;
    Promise.resolve(db.collection('room').doc(me).update({ em: { to: String(to).slice(0, 80), tx: String(text || '').slice(0, 40), w: wave ? 1 : 0, t: Date.now() } })).catch(function(){});
  }
  function isoLookSave(raw){
    if(!db || !me || !synced || !others[me]) return;
    Promise.resolve(db.collection('room').doc(me).update({ lk: raw })).catch(function(){});
  }
  // đang làm gì: đọc (Reading/Listening/Dictation) hay viết; chỉ để hiện hoạt hình, không ảnh hưởng đồng hồ
  function actNow(){
    try{
      var e = document.elementFromPoint(innerWidth / 2, innerHeight / 2), sec = e && e.closest && e.closest('section[id],div[id^=view]'), id = (sec && sec.id) || '';
      return /read|listen|dict/i.test(id) ? 'read' : /writ|essay|trans/i.test(id) ? 'write' : '';
    }catch(e){ return ''; }
  }
  function petNow(){ try{ return Math.max(0, Math.min(60, (window.I8_PET && I8_PET.cur()) | 0)); }catch(e){ return 0; } }
  function pubNow(){ var o = {}; try{ var x = window.I8_XPSTAT && I8_XPSTAT.get(); if(x && x.loaded){ o.xd = x.d || ''; o.xa = x.a | 0; o.xw = x.w | 0; o.xl = x.l | 0; o.nw = x.nw | 0; o.xm = x.m | 0; o.lv = x.lv | 0; } }catch(e){} try{ if(window.I8_ACH) o.ach = I8_ACH.ids().slice(0, 120); }catch(e){} try{ if(window.I8_KHO) o.kn = Math.max(0, Math.min(100, I8_KHO.count() | 0)); var kq = window.I8_KHOQ && I8_KHOQ.state(); if(kq){ o.kd = kq.today; o.kc = Math.min(100, kq.T.length); } }catch(e){} return o; }
  function hoodNow(){ try{ return Math.max(0, Math.min(7, (window.I8_OUTFIT && I8_OUTFIT.hood()) | 0)); }catch(e){ return 0; } }
  function outfitNow(){ if(isOwner){ try{ return Math.max(0, Math.min(75, (window.I8_OUTFIT && I8_OUTFIT.ownWorn()) | 0)); }catch(e){ return 7; } } try{ return Math.max(0, Math.min(75, (window.I8_OUTFIT && I8_OUTFIT.worn()) | 0)); }catch(e){ return 0; } }
  window.addEventListener('i8:av', function(e){ if(st.seated) push(); else isoLookSave(e.detail); });
  /* em (hoặc Thầy) vừa đổi bộ: ghi ngay vào dòng của mình trong sổ lớp, để bảng xếp hạng, bản nhẹ và máy khác thấy đúng bộ, lần sau vào vẫn còn */
  function wearNow(){ try{ return window.I8_OUTFIT && I8_OUTFIT.rec ? I8_OUTFIT.rec() : null; }catch(e){ return null; } }
  var wearT = 0;
  function wearSync(){ /* gom các lần đổi trong 0,7 giây thành một lần ghi. Đang chờ thì không hẹn lại từ đầu, kẻo lớp đông tin tới dồn dập là không bao giờ ghi được */
    if(wearT) return; wearT = setTimeout(function(){
      wearT = 0; if(!db || !me || !synced || !others[me]) return; var w = wearNow(), o = others[me], q = { ou: outfitNow(), hc: hoodNow(), pt: petNow() }; if(!w) return;
      if(o.wt === w.t && o.ou === q.ou && o.hc === q.hc && o.pt === q.pt) return; q.wr = w; Promise.resolve(db.collection('room').doc(me).update(q)).catch(function(){});
    }, 700);
  }
  window.addEventListener('i8:outfit', function(){ wearSync(); setTimeout(draw, 0); });
  function isoInvite(to){
    if(!db || !me || !synced || !others[me]) return;
    Promise.resolve(db.collection('room').doc(me).update({ inv: { to: String(to).slice(0, 80), t: Date.now() } })).catch(function(){});
  }
  function push(){
    if(!db || !me || !synced) return;
    lastPush = Date.now(); AU.dirty = false;
    var doc = { name: (myName || (isOwner ? 'Thầy Long' : '')).slice(0, 40), alias: myAlias, status: status(), end: st.running ? Date.now() + Math.round(remaining() * 1000) : 0, left: st.running ? 0 : Math.round(st.left),
                since: st.since || '', at: new Date().toISOString(), lk: isoLook(), act: actNow(), ou: outfitNow(), hc: hoodNow(), pt: petNow() };
    var wr0 = wearNow(); if(wr0) doc.wr = wr0; Object.assign(doc, pubNow()); var w3 = where3(); if(w3){ doc.w3 = w3; w3At = Date.now(); }
    var tt = totals(), keep = {}, keepS = {};
    Object.keys(log).forEach(function(k){ keep[k] = Math.round(log[k]); }); // giữ toàn bộ lịch sử, không cắt bớt
    Object.keys(ses).forEach(function(k){ keepS[k] = ses[k]; });
    Object.assign(doc, { own: !!isOwner, bf: myBf, ep: EPOCH, d: dayKey(), wk: weekKey(), t: tt.t, w: tt.w, a: tt.a, n: tt.n, s: tt.s, bd: badgesOf(tt), log: keep, ses: keepS });
    var cu = others[me] || {}; if(cu.em && cu.em.t) doc.em = cu.em; if(cu.inv && cu.inv.t) doc.inv = cu.inv; if(myPos) doc.pos = myPos;
    Promise.resolve(db.collection('room').doc(me).set(doc)).catch(function(){});
    saveBook(false, keep, keepS, tt);
  }
  /* em đang ở đâu trong thế giới 3D (I8_WHERE ở js/class3d-boot.js). Nối được phòng chung thì chỉ ghi kèm giờ học; không nối được thì ghi riêng mỗi phút và mỗi lần đổi chỗ, để bảng của Thầy vẫn thấy em */
  var w3At = 0, w3K = '';
  function where3(){ try{ return window.I8_WHERE ? window.I8_WHERE() : null; }catch(e){ return null; } }
  setTimeout(function(){ setInterval(function(){
    if(!db || !me || !others[me]) return; var w = where3(); if(!w) return; var k = [w.r, w.z, w.g, w.d, w.aw, w.s].join(), gap = Date.now() - w3At;
    if(w.s === 'on' ? w3At : gap < 8000 || k === w3K && gap < 55000) return;
    w3At = Date.now(); w3K = k; Promise.resolve(db.collection('room').doc(me).update({ w3: w })).catch(function(){});
  }, 4000); }, 16000);
  setInterval(function(){ if(st.seated && Date.now() - lastPush > BEAT - 2000 || AU.dirty && Date.now() - lastPush > 2 * BEAT - 2000) push(); }, 15000);
  window.addEventListener('i8:name', function(){
    myName = String(window.I8_MYNAME || '').trim();
    if(st.seated) push();
    else if(db && me && myName && others[me] && others[me].name !== myName) Promise.resolve(db.collection('room').doc(me).update({ name: myName.slice(0, 40) })).catch(function(){});
  });
  /* tên hiển thị của 1 em: tên thầy đặt > tên em tự ghi > tên tài khoản */
  function nameFor(id, x){
    var n = (x && (x.alias || x.name)) || (prof[id] || '');
    if(!n && user && user.profiles && !profAsk[id]){
      profAsk[id] = 1;
      Promise.resolve(user.profiles([id])).then(function(ps){
        var v = ps && ps[id] && ps[id].name; if(v){ prof[id] = String(v).slice(0, 40); draw(); drawRank(); }
      }, function(){});
    }
    return n;
  }

  /* ---- đồng hồ ---- */
  var arc = $('rtArc'), C = 2 * Math.PI * 52;
  arc.style.strokeDasharray = C;
  function beep(){ try{ var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(); [0, 0.35].forEach(function(t){ var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.22); }); setTimeout(function(){ try{ ac.close(); }catch(e){} }, 1200); }catch(e){} }
  // nhạc chúc mừng khi xong 1 phiên Focus: chuỗi nốt đi lên rồi một hợp âm vui
  function celebrate(){
    try{
      var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), t0 = ac.currentTime + 0.05;
      var master = ac.createGain(); master.gain.value = 0.22; master.connect(ac.destination);
      function note(f, at, dur, type){
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = type || 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(1, t0 + at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
        o.connect(g); g.connect(master); o.start(t0 + at); o.stop(t0 + at + dur + 0.05);
      }
      [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.36]].forEach(function(n){ note(n[0], n[1], 0.22); });
      [[783.99, 0.62], [1046.5, 0.74]].forEach(function(n){ note(n[0], n[1], 0.14, 'square'); });
      [523.25, 659.25, 783.99, 1046.5].forEach(function(f){ note(f, 0.95, 1.1); });
      [1567.98, 2093].forEach(function(f, i){ note(f, 1.0 + i * 0.08, 0.5, 'sine'); });
      setTimeout(function(){ try{ ac.close(); }catch(e){} }, 2600);
    }catch(e){}
  }
  var note = '';
  function seat(){ if(!st.seated){ st.seated = true; st.since = new Date().toISOString(); } }
  function start(){
    seat(); st.pending = false; note = '';
    if(st.left <= 0) st.left = st.mode === 'break' ? BREAK_() : FOCUS_();
    st.running = true; st.last = Date.now(); st.autoP = false; st.idleP = false; lastAct = Date.now();
    save(); push(); draw();
  }
  function pause(){ tick(); st.left = remaining(); st.running = false; save(); push(); draw(); }
  function setMode(m){ if(st.running) tick(); st.mode = m; st.running = false; st.pending = false; st.left = m === 'break' ? BREAK_() : FOCUS_(); note = ''; save(); if(st.seated) push(); draw(); }
  /* cầu nối cho phòng 3D: dùng chung một đồng hồ nên giờ học không bị tính hai lần */
  window.I8_FOCUS = {
    start: function(m){ cfg.f = Math.max(10, Math.min(120, +m || cfg.f)); saveCfg(); setMode('focus'); start(); },
    pause: function(){ if(st.running) pause(); },
    state: function(){ return { running: st.running && st.mode === 'focus', left: remaining(), min: cfg.f, done: !!st.pending }; },
    days: function(){ return dmOf(log, myBf); },
    /* đồng hồ giờ học hôm nay ở góc trái. why: '' đang tính, 'idle' em không chạm gì, 'break' đang nghỉ. Tài khoản của thầy: null */
    clock: function(){ return autoOn() ? { s: (log[dayKey()] || 0) + AU.pend, why: AU.why, msg: AU.msg } : null; },
    rules: ['Vào web là tính giờ, ở phòng nào cũng tính.', 'Rời trang quá 1 phút thì ngừng tính.', 'Không chạm gì 5 phút thì đồng hồ tự dừng.', 'Mở nhiều tab vẫn chỉ tính một lần.']
  };
  /* ---- Giờ học tự tính: vào web là đếm, ở trang nào hay phòng nào cũng đếm, không cần ngồi vào bàn ----
     Chỉ cộng giây em thật sự có mặt:
     - chỉ một tab được đếm, mở nhiều tab không được nhân lên;
     - sang tab khác hoặc tắt màn hình: quay lại trong 1 phút thì tính tiếp, lâu hơn thì khoảng đó không tính;
     - không chạm gì quá 1 phút thì thời gian chỉ được giữ tạm (pend). Chạm lại trước 5 phút thì cộng vào, đủ 5 phút thì bỏ và đồng hồ dừng. Đang nghe audio trên trang vẫn tính;
     - phiên đếm ngược (Focus) đang chạy thì chính nó cộng giờ, đồng hồ này đứng ngoài nên không giây nào bị tính hai lần.
     Cứ đủ 25 phút tự tính thì ghi một phiên Focus như trước, trần XP mỗi ngày giữ nguyên. Tài khoản của thầy không tính. */
  var AUK = 'i8-rm2-au', AU = { last: 0, pend: 0, why: 'wait', dirty: false, i0: 0, msg: '' };
  function autoOn(){ return !!authed && !isOwner; }
  function counting(){ return autoOn() && !document.hidden && AU.why === ''; }
  function hhmm(){ var d = new Date(); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function credit(sec, now){
    if(!(sec > 0)) return; addFocus(sec); ls('i8-rm2-log', log); AU.dirty = true;
    var k = dayKey(), r = ls(AUK) || {}; if(r.d !== k) r = { d: k, s: 0 }; r.at = now; r.s = (+r.s || 0) + sec;
    if(r.s >= 1500){ r.s -= 1500; ses[k] = (ses[k] || 0) + 1; ls('i8-rm2-ses', ses); checkBadges(); try{ window.dispatchEvent(new CustomEvent('i8:focusdone', { detail: { day: k, min: 25, verified: Math.round(log[k] || 0), n: ses[k] } })); }catch(e){} }
    ls(AUK, r);
  }
  function autoTick(L){
    var now = Date.now(), prev = AU.last; AU.last = now;
    if(!autoOn()){ AU.why = authed ? 'off' : 'wait'; return; }
    if(st.running){ credit(AU.pend, now); AU.pend = 0; AU.why = st.mode === 'break' ? 'break' : ''; return; }
    if(document.hidden || !L) return;
    if(audioOn()) lastAct = now;
    var idle = now - lastAct;
    if(idle >= IDLE){ if(AU.why !== 'idle') AU.i0 = lastAct; AU.pend = 0; AU.why = 'idle'; return; }
    if(AU.why === 'idle') AU.msg = 'Lúc ' + hhmm() + ': em không chạm gì ' + Math.round((now - AU.i0) / 60000) + ' phút, khoảng đó không tính.';
    AU.why = '';
    var r = ls(AUK), c = prev ? now - prev : 0; if(c > MAXJ || c < 0) c = 1000; // thời gian nhảy vọt: không tính
    if(r && r.at <= now) c = Math.min(c, now - r.at); // tab khác vừa đếm tới đâu thì tab này tính từ đó
    c /= 1000; if(idle > 60000) AU.pend += c; else { credit(AU.pend + c, now); AU.pend = 0; }
  }
  function autoBack(){ // vừa quay lại trang
    if(!autoOn() || st.running || !hiddenAt) return;
    var now = Date.now(), r = ls(AUK), gone = now - hiddenAt, from = r && r.at <= now ? Math.max(hiddenAt, r.at) : hiddenAt;
    if(gone <= GRACE){ if(AU.why !== 'idle') credit((now - from) / 1000, now); }
    else { AU.pend = 0; AU.msg = 'Lúc ' + hhmm() + ': em rời trang ' + Math.round(gone / 60000) + ' phút, khoảng đó không tính.'; }
    AU.why = ''; lastAct = AU.last = now;
  }
  function finish(){
    st.running = false; st.left = 0;
    if(st.mode === 'focus'){ var k0 = dayKey(); ses[k0] = (ses[k0] || 0) + 1; ls('i8-rm2-ses', ses); lastBook = 0; st.pending = true; note = ''; celebrate(); checkBadges(); try{ window.dispatchEvent(new CustomEvent('i8:focusdone', { detail: { day: k0, min: cfg.f, verified: Math.round(log[k0] || 0), n: ses[k0] } })); }catch(e){} var rt = $('rmTimer'); rt.classList.remove('party'); void rt.offsetWidth; rt.classList.add('party'); }
    else { beep(); st.mode = 'focus'; st.left = FOCUS_(); note = 'Hết giờ nghỉ rồi! Bấm Start để vào phiên Focus mới nhé.'; }
    save(); push(); draw();
  }
  function tick(){
    reload();
    var L = lead(); autoTick(L); if(!L) return;
    var now = Date.now();
    if(!st.running){ return; }
    var prev = st.last || now, c; st.last = now;
    if(st.mode === 'focus'){
      if(document.hidden){
        hiddenAt = hiddenAt || (now - prev > MAXJ ? now : prev);
        var endW = hiddenAt + GRACE;
        c = Math.min(GRACE, Math.max(0, Math.min(now, endW) - Math.max(prev, hiddenAt)));
        if(now >= endW){ st.running = false; st.autoP = true; }
      } else {
        if(audioOn()) lastAct = now;
        var endA = lastAct + IDLE;
        c = Math.min(now, endA) - prev; if(c < 0) c = 0; if(c > MAXJ) c = 1000; // thời gian nhảy vọt: không tính
        if(now >= endA){
          st.running = false; st.idleP = true; note = 'Em không bấm, gõ hay cuộn gì trong 5 phút nên đồng hồ tự dừng. Chạm vào trang là chạy tiếp.';
          // 5 phút ngồi im đó chỉ tính 1 phút đầu: trả lại phần còn lại
          var back = Math.max(0, (Math.min(now, endA) - (lastAct + 60000)) - c) / 1000, k = dayKey();
          back = Math.min(back, log[k] || 0); if(back > 0){ log[k] -= back; hi[k] = log[k]; } /* chỉ trừ giờ học đã xác thực; KHÔNG cộng ngược vào đồng hồ để số phút không bao giờ tự nhảy lên */
        }
      }
      var use = Math.min(c / 1000, st.left); st.left -= use; addFocus(use); ls('i8-rm2-log', log);
      if(!st.running){ save(); push(); return; }
    } else {
      c = Math.max(0, now - prev); st.left -= c / 1000; // giờ nghỉ chạy theo giờ thật
    }
    if(st.left <= 0.05) finish(); else save();
  }
  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ tick(); hiddenAt = Date.now(); if(autoOn() && AU.dirty) push(); return; }
    autoBack();
    if(st.running && st.mode === 'focus' && hiddenAt){ // quay lại trong 1 phút: cộng phần thời gian còn trong 1 phút đó
      var now = Date.now(), endW = hiddenAt + GRACE, c = Math.min(GRACE, Math.max(0, Math.min(now, endW) - Math.max(st.last || now, hiddenAt)));
      var use = Math.min(c / 1000, st.left); st.left -= use; addFocus(use); ls('i8-rm2-log', log); st.last = now; save();
    }
    hiddenAt = 0;
    if(st.autoP && st.seated && !st.pending){ start(); note = 'Em rời trang hơn 1 phút nên đồng hồ đã tạm dừng (không tính giờ lúc đó). Giờ chạy tiếp nhé!'; draw(); }
    else tick();
  });
  window.addEventListener('storage', function(e){ if(e.key === 'i8-rm2-st' || e.key === 'i8-rm2-log'){ reload(); draw(); } });
  $('rtStart').addEventListener('click', start);
  // em tự đặt thời gian học / nghỉ
  function saveCfg(){ ls('i8-room-cfg', cfg); }
  function setLen(kind, v){
    v = Math.round(+v || 0); if(kind === 'f') v = Math.max(10, Math.min(120, v)); else v = Math.max(3, Math.min(30, v));
    var old = cfg[kind]; if(v === old) return; cfg[kind] = v; saveCfg();
    var isCur = (kind === 'f' && st.mode === 'focus' && !st.pending) || (kind === 'b' && st.mode === 'break');
    if(isCur){
      st.left = Math.max(st.running ? 1 : 0, st.left + (v - old) * 60);
      save(); if(st.seated) push();
    }
    draw();
  }
  view.querySelectorAll('.rt-set button[data-f]').forEach(function(b){ b.addEventListener('click', function(){ setLen('f', b.dataset.f); }); });
  view.querySelectorAll('.rt-set button[data-b]').forEach(function(b){ b.addEventListener('click', function(){ setLen('b', b.dataset.b); }); });
  $('rtFin').addEventListener('change', function(){ setLen('f', this.value); });
  $('rtAuto').checked = cfg.auto;
  $('rtAuto').addEventListener('change', function(){ cfg.auto = this.checked; saveCfg(); });
  $('rtPause').addEventListener('click', pause);
  $('rtReset').addEventListener('click', function(){ setMode(st.mode); });
  $('rtRest').addEventListener('click', function(){ st.mode = 'break'; st.left = BREAK_(); st.pending = false; start(); });
  $('rtSkip').addEventListener('click', function(){ st.mode = 'focus'; st.left = FOCUS_(); st.pending = false; start(); });
  view.querySelectorAll('.rt-mode').forEach(function(b){ b.addEventListener('click', function(){ if(b.dataset.mode !== st.mode || st.pending) setMode(b.dataset.mode); }); });
  $('rtJoin').addEventListener('click', start);
  $('rtLeave').addEventListener('click', function(){
    lastBook = 0;
    tick(); st = { mode: 'focus', running: false, end: 0, left: FOCUS_(), seated: false, pending: false, last: 0, since: '', cv: 1, autoP: false, idleP: false }; note = '';
    save(); push(); draw();
  });

  /* ---- bảng đen: em tự viết mục tiêu hôm nay (lưu theo ngày, sang ngày mới là bảng trắng) ---- */
  var gs = ls('i8-room-goals') || {};
  if(gs.day !== dayKey() || !Array.isArray(gs.items)) gs = { day: dayKey(), items: [] };
  var gl = $('rmGoals'), MAXG = 6;
  function saveG(){ gs.items = gs.items.filter(function(x, i){ return x.t || i < 3; }); ls('i8-room-goals', gs); try{ window.dispatchEvent(new Event('i8:goals')); }catch(e){} }
  window.I8_GOALS = function(){ return { day: gs.day, items: gs.items.map(function(x){ return { t: x.t, d: x.d, at: x.at || 0, dt: x.dt || 0 }; }) }; };
  function drawGoals(){
    while(gs.items.length < 3) gs.items.push({ t: '', d: 0 });
    gl.textContent = '';
    gs.items.forEach(function(it, i){
      var li = el('li', it.d ? 'done' : ''), cb = el('input'), tx = el('input');
      cb.type = 'checkbox'; cb.checked = !!it.d; cb.disabled = !it.t; cb.setAttribute('aria-label', 'Đã xong mục tiêu ' + (i + 1));
      tx.type = 'text'; tx.className = 'rm-gin'; tx.maxLength = 80; tx.value = it.t; tx.placeholder = i === 0 ? 'Viết mục tiêu của em…' : 'Mục tiêu ' + (i + 1) + '…';
      tx.setAttribute('aria-label', 'Mục tiêu ' + (i + 1)); tx.autocomplete = 'off';
      cb.addEventListener('change', function(){ it.d = cb.checked ? 1 : 0; it.dt = it.d ? Date.now() : 0; li.classList.toggle('done', cb.checked); saveG(); });
      tx.addEventListener('input', function(){ it.t = tx.value.trim(); cb.disabled = !it.t; if(it.t && !it.at) it.at = Date.now(); if(!it.t){ it.d = 0; it.dt = 0; it.at = 0; cb.checked = false; li.classList.remove('done'); } ls('i8-room-goals', gs); });
      tx.addEventListener('keydown', function(e){
        if(e.key !== 'Enter') return; e.preventDefault();
        var nx = gl.querySelectorAll('.rm-gin')[i + 1];
        if(nx) nx.focus(); else if(gs.items.length < MAXG && it.t){ gs.items.push({ t: '', d: 0 }); drawGoals(); gl.querySelectorAll('.rm-gin')[i + 1].focus(); }
      });
      li.appendChild(cb); li.appendChild(tx); gl.appendChild(li);
    });
    if(gs.items.length < MAXG){
      var add = el('button', 'rm-gadd', '+ Thêm mục tiêu'); add.type = 'button';
      add.addEventListener('click', function(){ gs.items.push({ t: '', d: 0 }); drawGoals(); var all = gl.querySelectorAll('.rm-gin'); all[all.length - 1].focus(); });
      var la = el('li', 'rm-gadd-li'); la.appendChild(add); gl.appendChild(la);
    }
  }
  drawGoals();

  /* ---- bàn học ---- */
  var PAL = ['#0F766E', '#C2410C', '#7C3AED', '#2563EB', '#B45309', '#BE185D', '#15803D', '#0E7490'];
  function initials(n){ var w = String(n || '').trim().split(/\s+/).filter(Boolean); if(!w.length) return '?'; var a = w.length > 1 ? w[w.length - 2][0] + w[w.length - 1][0] : w[0].slice(0, 2); return a.toUpperCase(); }
  function short(n){ var w = String(n || '').trim().split(/\s+/).filter(Boolean); return w.length ? w.slice(-2).join(' ') : 'Bạn học'; }
  function color(id){ var h = 0; String(id).split('').forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return PAL[h % PAL.length]; }
  function people(){
    var now = Date.now(), list = [];
    Object.keys(others).forEach(function(id){
      var x = others[id]; if(id === me) return;
      var at = new Date(x.at).getTime() || 0, fresh = now - at < STALE;
      var live = fresh && (x.status === 'focus' || x.status === 'break');
      var rem = x.end ? (x.end - now) / 1000 : x.left;
      var la = live && window.I8_LINE && I8_LINE.last && I8_LINE.last(id); if(la && !la.on && la.t >= at - 65000) live = false; // sổ có mặt báo em đã ra
      if(live && x.end && rem < -60) live = false; // hết giờ lâu rồi mà không thấy báo lại
      if(live || now - at < 3 * 3600 * 1000) list.push({ id: id, name: nameFor(id, x), status: live ? x.status : 'off', rem: rem, paused: !x.end, at: at, lk: x.lk, em: x.em, act: x.act, ou: x.ou, hc: x.hc, pt: x.pt, pos: x.pos, xd: x.xd, xa: x.xa, xw: x.xw, xl: x.xl, nw: x.nw, xm: x.xm, lv: x.lv, ach: x.ach });
    });
    list.sort(function(a, b){ return (a.status === 'off') - (b.status === 'off') || b.at - a.at; });
    if(st.seated) list.unshift({ id: me || 'me', name: myName || (isOwner ? 'Thầy Long' : (me && nameFor(me, others[me])) || 'Em'), status: status(), rem: remaining(), paused: !st.running, mine: true, lk: (others[me] && others[me].lk) || null, em: null, act: actNow(), ou: outfitNow(), hc: hoodNow(), pt: petNow() });
    return list;
  }
  var LBL = { focus: 'Focus', 'break': 'Break', off: 'Not studying' };
  var desksEl = $('rmDesks');
  function drawDesks(){
    var list = people(), n = Math.max(SEATS, list.length + (st.seated ? 0 : 1)); n = Math.ceil(n / 3) * 3;
    var live = list.filter(function(p){ return p.status !== 'off'; }).length;
    $('rmLiveN').textContent = live; $('rmLive').classList.toggle('on', live > 0);
    var tc = $('roomCnt'); if(tc){ tc.hidden = !live; tc.textContent = live; }
    var iso = $('rmIso');
    if(iso && window.I8_ISO){
      if(!view.hidden && !window.I8_ISO.ready()){ window.I8_ISO.mount(iso, { onEmote: isoEmote, onPos: isoPos, onInvite: isoInvite, onLook: function(raw){ if(st.seated) push(); else isoLookSave(raw); }, onSit: start }); view.classList.add('iso'); }
      window.I8_ISO.update(list);
      if(window.I8_ISO.ready()){ desksEl.hidden = true; return; }
    }
    desksEl.textContent = '';
    for(var i = 0; i < n; i++){
      var p = list[i], d = el('div', 'rm-desk' + (p ? ' ' + p.status + (p.mine ? ' mine' : '') : ' empty'));
      var who = el('div', 'rm-who');
      if(p){
        var av = el('div', 'rm-av', initials(p.name)); av.style.background = color(p.id); who.appendChild(av);
      } else who.appendChild(el('div', 'rm-av ghost'));
      d.appendChild(who);
      d.appendChild(el('div', 'rm-table'));
      var tag = el('div', 'rm-tag');
      if(p){
        tag.appendChild(el('b', null, short(p.name) + (p.mine ? ' (em)' : '')));
        var s = el('span', 'rm-st ' + p.status); s.appendChild(el('i'));
        s.appendChild(document.createTextNode(LBL[p.status] + (p.status !== 'off' ? ' · ' + mmss(p.rem) + (p.paused ? ' · dừng' : '') : '')));
        tag.appendChild(s);
      } else {
        tag.appendChild(el('b', null, 'Chỗ trống'));
        if(!st.seated){ var bt = el('button', 'rm-sit', 'Take a seat'); bt.type = 'button'; bt.addEventListener('click', start); tag.appendChild(bt); }
      }
      d.appendChild(tag);
      desksEl.appendChild(d);
    }
  }

  /* ---- đồng hồ hiện cả khi em sang tab khác ---- */
  var mini = el('div', 'rm-mini'); mini.hidden = true; mini.setAttribute('role', 'status'); document.body.appendChild(mini);
  var tabTime = el('span', 'cnt rm-tabtime'); tabTime.hidden = true; var tabRoom = $('tabRoom'); if(tabRoom) tabRoom.appendChild(tabTime);
  mini.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('button');
    if(b && b.dataset.act === 'rest'){ st.mode = 'break'; st.left = BREAK_(); st.pending = false; start(); return; }
    if(b && b.dataset.act === 'go'){ st.mode = 'focus'; st.left = FOCUS_(); st.pending = false; start(); return; }
    if(b && b.dataset.act === 'pause'){ if(st.running) pause(); else start(); return; }
    location.hash = 'room';
  });
  var miniSig = '';
  function outside(){
    var r = remaining(), on = st.seated && (st.running || st.pending || st.mode === 'break' || st.idleP || st.autoP), t = mmss(r), tot = st.mode === 'break' ? BREAK_() : FOCUS_();
    var lbl = st.pending ? '🎉 Đứng dậy nghỉ thôi!' : st.mode === 'break' ? '☕ ' + t + ' nghỉ' : '⏱ ' + t + (st.running ? ' Focus' : ' (dừng)');
    if(window.I8_TITLE) window.I8_TITLE('timer', on ? lbl : '');
    tabTime.hidden = !on; tabTime.textContent = st.pending ? '🎉' : t; tabTime.className = 'cnt rm-tabtime ' + (st.pending ? 'done' : st.mode) + (st.running ? '' : ' paused');
    var tc = $('roomCnt'); if(tc && on) tc.hidden = true;
    mini.hidden = !on || !view.hidden;
    if(mini.hidden) return;
    mini.className = 'rm-mini ' + (st.pending ? 'done' : st.mode) + (st.running ? ' run' : '');
    mini.style.setProperty('--p', st.pending ? 1 : (1 - Math.min(1, r / tot)).toFixed(4));
    var sig = st.pending + '|' + st.mode + '|' + st.running;
    if(sig !== miniSig){
      miniSig = sig; mini.textContent = '';
      var top = el('div', 'rmm-top');
      top.appendChild(el('span', 'rmm-ring'));
      var tx = el('div', 'rmm-tx'); tx.appendChild(el('b', 'rmm-t')); tx.appendChild(el('span', 'rmm-l')); top.appendChild(tx);
      if(!st.pending){ var pb = el('button', 'rmm-pp', st.running ? '❚❚' : '▶'); pb.type = 'button'; pb.dataset.act = 'pause'; pb.setAttribute('aria-label', st.running ? 'Tạm dừng' : 'Chạy tiếp'); top.appendChild(pb); }
      mini.appendChild(top);
      if(st.pending){
        mini.appendChild(el('p', 'rmm-msg', 'Em học xong ' + cfg.f + ' phút rồi! Đứng dậy vươn vai, uống ngụm nước, cho mắt nghỉ nhé 🧘'));
        var row = el('div', 'rmm-btns'), b1 = el('button', 'rmm-rest', 'Nghỉ ' + cfg.b + ' phút'), b2 = el('button', 'rmm-go', 'Học tiếp');
        b1.type = b2.type = 'button'; b1.dataset.act = 'rest'; b2.dataset.act = 'go'; row.appendChild(b1); row.appendChild(b2); mini.appendChild(row);
      }
    }
    mini.querySelector('.rmm-t').textContent = st.pending ? 'Hết giờ học!' : t;
    mini.querySelector('.rmm-l').textContent = st.pending ? '' : st.idleP ? 'Tự dừng vì 5 phút không thao tác' : !st.running ? 'Tạm dừng · bấm ▶ để chạy tiếp' : st.mode === 'break' ? 'Đang nghỉ · còn lại' : 'Đang học · còn lại';
  }

  /* ---- đồng hồ giờ học hôm nay trên các trang phẳng (trong cảnh 3D thì class3d.js tự vẽ) ---- */
  function hms(s){ s = Math.floor(s); return Math.floor(s / 3600) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60); }
  var clk = el('button', 'sclk'), clkT = el('b'), clkL = el('span'), clkP = null; clk.type = 'button'; clk.hidden = true; clk.appendChild(el('i')); { var cw = el('span', 'sclk-x'); cw.appendChild(clkT); cw.appendChild(clkL); clk.appendChild(cw); } document.body.appendChild(clk); window.I8_CLOCKEL = clk;
  { var cs = el('style'); cs.textContent = '.sclk{position:fixed;left:14px;bottom:14px;z-index:86;display:flex;align-items:center;gap:9px;min-height:48px;border:0;border-radius:18px;padding:5px 16px 5px 13px;background:#fffaf0;color:#2b2440;font:700 15px/1.15 "Baloo 2",system-ui,sans-serif;text-align:left;box-shadow:0 4px 0 #2b244030;cursor:pointer}.sclk[hidden]{display:none}.sclk i{width:13px;height:13px;border-radius:50%;background:#1f9d7f;flex:none;animation:sclk 2s steps(4) infinite}.sclk.z i{background:#e0862f;animation:none}@keyframes sclk{50%{box-shadow:0 0 0 6px #1f9d7f33}}.sclk-x{display:grid}.sclk b{font-size:20px;line-height:1;font-variant-numeric:tabular-nums}.sclk-x span{font-size:12.5px;color:#5d5673;white-space:nowrap}.w3-bar .sclk{position:static}'
    + '.sclk-p{position:fixed;left:14px;z-index:96;width:min(330px,calc(100vw - 28px));background:#fffaf0;color:#2b2440;border-radius:20px;padding:14px 18px;box-shadow:0 6px 0 #2b244030,0 20px 50px #2b244040;font:600 15px/1.4 "Baloo 2",system-ui,sans-serif}.sclk-p b{display:block;font-size:18px}.sclk-p ul{margin:6px 0 0;padding-left:18px}.sclk-p p{margin:8px 0 0;color:#8a4a12}@media(prefers-reduced-motion:reduce){.sclk i{animation:none}}@media(max-width:640px){.w3-bar .sclk{padding:5px 11px;gap:7px}.w3-bar .sclk b{font-size:17px}.w3-bar .sclk-x span{display:none}}'; document.head.appendChild(cs); }
  function clkShut(){ if(clkP){ clkP.remove(); clkP = null; } }
  clk.addEventListener('click', function(e){
    e.stopPropagation(); if(clkP){ clkShut(); return; }
    var tt = totals(), r = clk.getBoundingClientRect(), up = r.top > innerHeight / 2; clkP = el('div', 'sclk-p'); clkP.setAttribute('role', 'dialog');
    clkP.appendChild(el('b', null, 'Tuần này: ' + fmtMin(tt.w))); var u = el('ul'); window.I8_FOCUS.rules.forEach(function(t){ u.appendChild(el('li', null, t)); }); clkP.appendChild(u); if(AU.msg) clkP.appendChild(el('p', null, AU.msg));
    clkP.style.left = Math.max(14, Math.min(r.left, innerWidth - 344)) + 'px'; clkP.style[up ? 'bottom' : 'top'] = (up ? innerHeight - r.top + 10 : r.bottom + 10) + 'px'; document.body.appendChild(clkP);
  });
  document.addEventListener('click', function(e){ if(clkP && !clkP.contains(e.target)) clkShut(); });
  function drawClk(){
    var c = window.I8_FOCUS.clock(), h = !c || document.documentElement.classList.contains('c3d-on') && location.hash === '#room'; clk.hidden = h; if(h){ clkShut(); return; }
    clkT.textContent = hms(c.s); clkL.textContent = c.why === 'idle' ? 'Tạm dừng, chạm để học tiếp' : c.why === 'break' ? 'Đang nghỉ' : 'Giờ học hôm nay'; clk.classList.toggle('z', !!c.why);
  }

  /* ---- vẽ đồng hồ + thống kê ---- */
  function streak(){
    var n = 0, d = new Date();
    if(!(dayVal(log, myBf, dayKey(d)) >= 300)) d.setDate(d.getDate() - 1);
    while(dayVal(log, myBf, dayKey(d)) >= 300){ n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function draw(){
    var r = remaining(), tot = st.mode === 'break' ? BREAK_() : FOCUS_();
    $('rtTime').textContent = mmss(r);
    arc.style.strokeDashoffset = C * (1 - Math.min(1, r / tot));
    $('rmTimer').className = 'rm-timer ' + (st.pending ? 'done' : st.mode) + (st.running ? ' run' : '');
    view.querySelectorAll('.rt-mode').forEach(function(b){ b.classList.toggle('on', b.dataset.mode === st.mode && !st.pending); });
    $('rtState').textContent = st.pending ? 'Xong 1 phiên!' : st.running ? (st.mode === 'focus' ? 'Đang tập trung' : 'Đang nghỉ') : (r < tot ? 'Tạm dừng' : 'Sẵn sàng');
    $('rtStart').hidden = st.running || st.pending; $('rtStart').textContent = r < tot && r > 0 ? 'Tiếp tục' : 'Start';
    $('rtPause').hidden = !st.running;
    $('rtChoice').hidden = !st.pending;
    $('rtChoiceT').textContent = 'Hết ' + cfg.f + ' phút rồi, giỏi lắm! Đứng dậy vươn vai, uống ngụm nước nhé. Em muốn:';
    $('rtRest').textContent = 'Nghỉ ' + cfg.b + ' phút';
    view.querySelector('.rt-mode[data-mode=focus]').textContent = 'Focus · ' + cfg.f + '′';
    view.querySelector('.rt-mode[data-mode=break]').textContent = 'Break · ' + cfg.b + '′';
    view.querySelectorAll('.rt-set button[data-f]').forEach(function(b){ b.classList.toggle('on', +b.dataset.f === cfg.f); });
    view.querySelectorAll('.rt-set button[data-b]').forEach(function(b){ b.classList.toggle('on', +b.dataset.b === cfg.b); });
    var fi = $('rtFin'); if(document.activeElement !== fi) fi.value = cfg.f;
    $('rtJoin').hidden = st.seated; $('rtLeave').hidden = !st.seated;
    var nt = $('rmNote'); nt.hidden = !note && !demo; nt.textContent = note || (demo ? 'Đang xem bàn học minh hoạ: em cần mở trang bằng tài khoản thầy đã mời thì mới thấy các bạn thật.' : '');
    var today = Math.floor(dayVal(log, myBf, dayKey()) / 60);
    $('rsToday').textContent = today; $('rsStreak').textContent = streak();
    $('rsGoal').textContent = goal; $('rsGoalN').textContent = Math.min(today, 999);
    $('rsGoalBar').style.width = Math.min(100, today / goal * 100) + '%';
    $('rsGoalBar').parentNode.classList.toggle('full', today >= goal);
    drawDesks();
    outside();
    if(!view.hidden && !drawn){ drawn = true; drawRank(); drawBadges(); }
  }
  var drawn = false;
  window.addEventListener('hashchange', function(){ drawn = false; });
  view.querySelectorAll('.rs-adj').forEach(function(b){ b.addEventListener('click', function(){ goal = Math.max(25, Math.min(300, goal + +b.dataset.d)); ls('i8-room-goal', goal); draw(); }); });
  $('rmBack').addEventListener('click', function(e){ e.preventDefault(); location.hash = ($('tabRoad').getAttribute('href') || '#week-1'); });

  // tải lại trang giữa phiên: cộng phần thời gian tập trung đã trôi qua, hết giờ thì xử lý luôn
  tick();
  setInterval(function(){ tick(); if(!view.hidden) draw(); else outside(); drawClk(); }, 1000);
  var authed = false; { var rtl = $('rtAuto').closest('label'); if(rtl) rtl.hidden = true; } /* nút "tự chạy" thôi dùng: giờ học luôn tự tính */
  window.addEventListener('hashchange', function(){ setTimeout(draw, 0); });
  draw();

  // máy khác của em đã học: gộp số liệu lại (lấy số lớn hơn từng ngày)
  var merged = false;
  /* sổ lớp vừa có giờ nhiều hơn máy này (học ở máy khác, hoặc Thầy cộng thêm): gộp vào luôn, kẻo lần ghi sau của máy này xoá mất */
  function hon(x){ var L = x.ep === EPOCH && x.log && typeof x.log === 'object' ? x.log : {}, k; for(k in L) if((+L[k] || 0) > (log[k] || 0) + 1 && /^\d{4}-\d\d-\d\d$/.test(k)) return true; return false; }
  function mergeMine(x){
    if(x.ep !== EPOCH) return;
    var ch = false;
    if(x.log && typeof x.log === 'object') Object.keys(x.log).forEach(function(k){ var v = +x.log[k] || 0; if(/^\d{4}-\d\d-\d\d$/.test(k) && v > (log[k] || 0)){ log[k] = v; ch = true; } });
    if(x.ses && typeof x.ses === 'object') Object.keys(x.ses).forEach(function(k){ var v = +x.ses[k] || 0; if(/^\d{4}-\d\d-\d\d$/.test(k) && v > (ses[k] || 0)){ ses[k] = v; ch = true; } });
    if(x.bf && typeof x.bf === 'object') Object.keys(x.bf).forEach(function(k){ var v = +x.bf[k] || 0; if(/^\d{4}-\d\d-\d\d$/.test(k) && v > (myBf[k] || 0)) myBf[k] = v; });
    keepHigh();
    if(ch){ ls('i8-rm2-log', log); ls('i8-rm2-ses', ses); }
    badgeSeen = badgesOf(totals()); ls('i8-rm2-bd', badgeSeen);
  }

  // Trang của thầy: khi tải bài của từng em, ước tính luôn giờ học cũ và đưa lên bảng xếp hạng (kể cả em chưa mở trang lại)
  var bfSent = {}, bfWait = {};
  // Trang của thầy: giờ học từng ngày (giây) của một em, dùng cho tin nhắn nhận xét tuần
  window.I8_ROOMLIST = function(){ return Object.keys(others).map(function(id){ var x = others[id]; return { id: id, mine: id === me, name: nameFor(id, x), t: x.t || 0, w: x.w || 0, status: x.status, inv: x.inv || null, at: x.at, own: !!x.own, demo: !!demo, w3: x.w3 || null }; }); };
  window.I8_ROOMJOIN = function(friendId){
    if(st.mode !== 'focus') setMode('focus');
    if(!st.seated || !st.running) start();
    var n = 0, t = setInterval(function(){ n++; if((window.I8_ISO && window.I8_ISO.sitNear && window.I8_ISO.sitNear(friendId)) || n > 20) clearInterval(t); }, 300);
  };
  window.I8_ROOMSTAT = function(){ return { day: dayKey(), verified: Math.round(log[dayKey()] || 0), sessions: ses[dayKey()] || 0, streak: streak(), focusMin: cfg.f }; };
  window.I8_ROOM_SECS = function(uid){ var o = others[uid], r = {}; if(!o || !o.epOk) return r; var ks = {}; Object.keys(o.log || {}).forEach(function(k){ ks[k] = 1; }); Object.keys(o.bf || {}).forEach(function(k){ ks[k] = 1; }); Object.keys(ks).forEach(function(k){ if(/^\d{4}-\d\d-\d\d$/.test(k)) r[k] = dayVal(o.log, o.bf, k); }); return r; };
  window.I8_BF_SYNC = function(uid, name, s){
    if(!uid) return;
    if(!db || !gotRoom){ bfWait[uid] = [name, s]; return; } // chờ tải xong bảng chung rồi làm
    if(!isOwner) return;
    var good = /^Học sinh chưa ghi tên|^Thầy \(/.test(name || '') ? '' : String(name || '').slice(0, 40);
    if(good && others[uid] && others[uid].alias !== good){ others[uid].alias = good; Promise.resolve(db.collection('room').doc(uid).update({ alias: good })).catch(function(){}); }
    var e = estimate({ words: s.words, attempts: s.attempts, essays: s.essays, trans: s.trans, spsub: s.spsub });
    var cur = others[uid], old = (cur && cur.bf) || {}, merged = {}, ch = false;
    Object.keys(old).forEach(function(k){ merged[k] = +old[k] || 0; });
    Object.keys(e).forEach(function(k){ if(e[k] > (merged[k] || 0)){ merged[k] = e[k]; ch = true; } });
    if(!Object.keys(merged).length) return;
    var sig = JSON.stringify(merged); if(bfSent[uid] === sig || (!ch && cur && cur.epOk)) return; bfSent[uid] = sig;
    var ref = db.collection('room').doc(uid);
    if(cur && cur.epOk) Promise.resolve(ref.update({ bf: merged })).catch(function(){});
    else {
      var last = ''; [s.words, s.attempts, s.essays, s.trans].forEach(function(L){ (L || []).forEach(function(x){ if(x.at && x.at > last) last = x.at; }); });
      Promise.resolve(ref.set({ ep: EPOCH, name: good, alias: good, status: 'off', end: 0, left: 0, at: last || new Date(0).toISOString(), log: {}, ses: {}, bf: merged })).catch(function(){});
    }
  };

  /* ---- bảng xếp hạng ---- */
  var period = ls('i8-room-rank') || 'week', rankEl = $('rmRank');
  function fmtMin(sec){ var m = Math.floor(sec / 60); return m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ ' + String(m % 60).padStart(2, '0') + ' phút'; }
  var BMAP = {}; BADGES.forEach(function(b){ BMAP[b.id] = b; });
  var rkPage = 1, PER = 5;
  function drawRank(){
    if(!rankEl) return;
    var tk = dayKey(), wk = weekKey(), rows = [];
    Object.keys(others).forEach(function(id){
      if(id === me) return; var x = others[id]; if(x.own) return; // không xếp hạng tài khoản của thầy
      var v = period === 'today' ? (x.d === tk ? Math.min(x.t, 16 * 3600) : 0) : period === 'week' ? (x.wk === wk ? Math.min(x.w, 7 * 16 * 3600) : 0) : x.a;
      rows.push({ id: id, name: nameFor(id, x), v: v, bd: x.bd || [] });
    });
    var mt = totals();
    if((me || demo) && !isOwner) rows.push({ id: me || 'me', name: myName || (me && nameFor(me, others[me])) || 'Em', v: period === 'today' ? mt.t : period === 'week' ? mt.w : mt.a, bd: badgesOf(mt), mine: true });
    rows.sort(function(a, b){ return b.v - a.v || (a.name > b.name ? 1 : -1); });
    var rank = 0, prev = -1;
    rows.forEach(function(r, i){ if(r.v !== prev){ rank = i + 1; prev = r.v; } r.rank = rank; });
    rankEl.textContent = '';
    if(!rows.length){ rankEl.appendChild(el('p', 'rk-empty', 'Chưa có bạn nào trong bảng xếp hạng.')); return; }
    var pages = Math.max(1, Math.ceil(rows.length / PER)); if(rkPage > pages) rkPage = pages;
    function row(r){
      var top = r.rank <= 3 && r.v;
      var li = el('div', 'rk-row' + (r.mine ? ' mine' : '') + (top ? ' top' + r.rank : ''));
      li.appendChild(el('span', 'rk-n', top ? ['🥇', '🥈', '🥉'][r.rank - 1] : '#' + r.rank));
      var av = el('span', 'rk-av', initials(r.name)); av.style.background = color(r.id); li.appendChild(av);
      var nm = el('span', 'rk-nm'); nm.appendChild(el('b', null, short(r.name) + (r.mine ? ' (em)' : '')));
      var bs = el('span', 'rk-bd'); r.bd.forEach(function(id){ var b = BMAP[id]; if(b){ var x = el('span', null, b.ic); x.title = b.t; bs.appendChild(x); } });
      nm.appendChild(bs); li.appendChild(nm);
      li.appendChild(el('span', 'rk-v', fmtMin(r.v)));
      return li;
    }
    var part = rows.slice((rkPage - 1) * PER, rkPage * PER);
    part.forEach(function(r){ rankEl.appendChild(row(r)); });
    var mine = rows.filter(function(r){ return r.mine; })[0];
    if(mine && part.indexOf(mine) < 0){ rankEl.appendChild(el('div', 'rk-sep', 'Em đang ở hạng #' + mine.rank)); rankEl.appendChild(row(mine)); }
    if(pages > 1){
      var nav = el('div', 'rk-pages'); nav.setAttribute('aria-label', 'Trang bảng xếp hạng');
      for(var i = 1; i <= pages; i++){
        (function(n){
          var b = el('button', 'rk-pg' + (n === rkPage ? ' on' : ''), String(n)); b.type = 'button';
          b.title = 'Hạng ' + ((n - 1) * PER + 1) + '–' + Math.min(n * PER, rows.length);
          b.addEventListener('click', function(){ rkPage = n; drawRank(); });
          nav.appendChild(b);
        })(i);
      }
      rankEl.appendChild(nav);
    }
  }
  view.querySelectorAll('.rk-tab').forEach(function(b){
    b.classList.toggle('on', b.dataset.p === period);
    b.addEventListener('click', function(){ period = b.dataset.p; rkPage = 1; ls('i8-room-rank', period); view.querySelectorAll('.rk-tab').forEach(function(x){ x.classList.toggle('on', x === b); }); drawRank(); });
  });

  /* ---- thành tích của em ---- */
  var badgeSeen = ls('i8-rm2-bd') || null, bdEl = $('rmBadges');
  if(!badgeSeen){ badgeSeen = badgesOf(totals()); ls('i8-rm2-bd', badgeSeen); }
  function drawBadges(){
    if(!bdEl) return;
    var have = badgesOf(totals()); bdEl.textContent = '';
    BADGES.forEach(function(b){
      var on = have.indexOf(b.id) >= 0, c = el('div', 'rb' + (on ? ' on' : ''));
      c.appendChild(el('span', 'rb-ic', b.ic)); var t = el('span', 'rb-t'); t.appendChild(el('b', null, b.t)); t.appendChild(el('span', null, b.d)); c.appendChild(t);
      c.title = on ? 'Đã đạt' : 'Chưa đạt'; bdEl.appendChild(c);
    });
    $('rmBdN').textContent = have.length + '/' + BADGES.length;
  }
  function checkBadges(){
    var have = badgesOf(totals());
    if(!badgeSeen){ badgeSeen = have; ls('i8-rm2-bd', have); return; }
    var fresh = have.filter(function(id){ return badgeSeen.indexOf(id) < 0; });
    if(fresh.length){ note = '🏅 Mở khoá thành tích: ' + fresh.map(function(id){ return BMAP[id].ic + ' ' + BMAP[id].t; }).join(', ') + '!'; badgeSeen = have; ls('i8-rm2-bd', have); }
  }
  setInterval(function(){ if(!view.hidden){ drawRank(); drawBadges(); } }, 20000);

  window.CLS_AUTH.then(function(a){
    isOwner = !!a.isOwner; myName = String(window.I8_MYNAME || '').trim();
    authed = true; lastAct = Date.now();
    if(!a.db || !a.myId){
      demo = true; var t = Date.now();
      var dk = dayKey(), wk0 = weekKey();
      others = { d1: { name: 'Minh', status: 'focus', end: t + 1104000, at: new Date().toISOString(), d: dk, wk: wk0, t: 3000, w: 9000, a: 40000, bd: ['first', 's10', 'st3', 'h10'] }, d2: { name: 'An', status: 'focus', end: t + 755000, at: new Date().toISOString(), d: dk, wk: wk0, t: 1800, w: 6000, a: 12000, bd: ['first', 's10'] },
                 d3: { name: 'Linh', status: 'break', end: t + 310000, at: new Date().toISOString(), d: dk, wk: wk0, t: 1500, w: 4500, a: 4500, bd: ['first'] }, d4: { name: 'David', status: 'focus', end: t + 501000, at: new Date().toISOString(), d: dk, wk: wk0, t: 900, w: 7200, a: 20000, bd: ['first', 'd2h'] } };
      draw(); drawRank(); drawBadges(); return;
    }
    db = a.db; me = a.myId; user = a.user || null;
    var guard = setTimeout(function(){ draw(); }, 10000);
    db.collection('room').onSnapshot(function(snap){
      clearTimeout(guard); var sig0 = snap.docs.map(function(d){ var q = d.data() || {}; return d.id + (q.at || '') + (q.em && q.em.t || '') + (q.inv && q.inv.t || '') + (q.ou || '') + (q.pt || '') + (q.hc || '') + (q.lk || '') + (q.status || ''); }).join('|'), onlyPos = sig0 === lastSig; lastSig = sig0; others = {};
      snap.docs.forEach(function(d){
        var x = d.data() || {};
        others[d.id] = { name: String(x.name || '').slice(0, 40), alias: String(x.alias || '').slice(0, 40), status: String(x.status || 'off'), end: +x.end || 0, left: +x.left || 0, at: String(x.at || ''),
                         d: String(x.d || ''), wk: String(x.wk || ''), t: +x.t || 0, w: +x.w || 0, a: +x.a || 0, bd: Array.isArray(x.bd) ? x.bd.slice(0, 12) : [], bf: (x.bf && typeof x.bf === 'object') ? x.bf : null, log: (x.log && typeof x.log === 'object') ? x.log : null, own: !!x.own, w3: x.w3 && typeof x.w3 === 'object' ? x.w3 : null,
                         lk: (Array.isArray(x.lk) && x.lk.length === 7) ? x.lk.map(function(n){ return n | 0; }) : null, act: /^(read|write)$/.test(x.act) ? x.act : '', ou: (function(v){ v = v | 0; return v === 7 ? (x.own ? 7 : 6) : Math.max(0, Math.min(75, v)); })(+x.ou), hc: Math.max(0, Math.min(7, +x.hc | 0)), pt: Math.max(0, Math.min(60, +x.pt | 0)), xd: String(x.xd || '').slice(0, 10), xa: Math.max(0, +x.xa || 0), xw: Math.max(0, +x.xw || 0), xl: Math.max(0, +x.xl || 0), nw: Math.max(0, +x.nw || 0), xm: Math.max(0, +x.xm || 0), lv: Math.max(0, Math.min(20, +x.lv | 0)), kn: Math.max(0, Math.min(100, +x.kn | 0)), kd: String(x.kd || '').slice(0, 10), kc: Math.max(0, Math.min(100, +x.kc | 0)), ach: Array.isArray(x.ach) ? x.ach.slice(0, 120).map(function(v){ return String(v).slice(0, 8); }) : [], hr: Math.max(0, +x.a || 0), st: Math.max(0, +x.s || 0), pos: (x.pos && typeof x.pos === 'object') ? { x: +x.pos.x || 0, y: +x.pos.y || 0, d: /^(se|sw|ne|nw)$/.test(x.pos.d) ? x.pos.d : 'se', sx: x.pos.sx == null ? -1 : (x.pos.sx | 0), mp: x.pos.mp === 'hall' ? 'hall' : 'lounge', t: +x.pos.t || 0 } : null, inv: (x.inv && typeof x.inv === 'object') ? { to: String(x.inv.to || '').slice(0, 80), t: +x.inv.t || 0 } : null, em: (x.em && typeof x.em === 'object') ? { to: String(x.em.to || '').slice(0, 80), tx: String(x.em.tx || '').slice(0, 40), w: x.em.w ? 1 : 0, t: +x.em.t || 0 } : null };
        var o = others[d.id]; o.epOk = x.ep === EPOCH;
        if(x.ep !== EPOCH){ o.t = o.w = o.a = 0; o.bd = []; } // số liệu trước khi thầy reset: không tính
        else { var sd = sumDays((x.log && typeof x.log === 'object') ? x.log : {}, o.bf || {}); o.t = sd.t; o.w = sd.w; o.a = sd.a; o.d = dayKey(); o.wk = weekKey(); }
        o.wt = x.wr && +x.wr.t || 0;
        if(d.id === me){ myAlias = String(x.alias || '').slice(0, 40); if(!merged || hon(x)){ merged = true; mergeMine(x); } try{ if(window.I8_OUTFIT && I8_OUTFIT.remote && I8_OUTFIT.remote(x.wr, { ou: x.ou, hc: x.hc, pt: x.pt })) wearSync(); }catch(e){} }
      });
      if(!gotRoom){ gotRoom = true; maybeSync(); Object.keys(bfWait).forEach(function(u){ var w = bfWait[u]; delete bfWait[u]; window.I8_BF_SYNC(u, w[0], w[1]); }); }
      if(onlyPos && gotRoom0){ try{ if(window.I8_ISO && window.I8_ISO.ready()) window.I8_ISO.update(people()); }catch(e){} return; }
      gotRoom0 = true; draw(); drawRank(); drawBadges();
      try{ window.dispatchEvent(new Event('i8:roomdata')); }catch(e){}
    }, function(){ draw(); });
    if(!isOwner){
      var D = {}, cols = [['words', 1000], ['attempts', 200], ['essays', 60], ['trans', 60], ['spsub', 30]];
      Promise.all(cols.map(function(c){
        return Promise.resolve(db.collection('books/' + me + '/' + c[0]).orderBy('at', 'desc').limit(c[1]).get()).then(function(snap){
          D[c[0]] = snap.docs.map(function(d){ var x = d.data() || {}; return { at: x.at, secs: x.secs, section: x.section, words: x.words, items: x.items }; });
        }, function(){});
      })).then(function(){
        var e = estimate(D), ch = false;
        Object.keys(e).forEach(function(k){ if(e[k] > (myBf[k] || 0)){ myBf[k] = e[k]; ch = true; } });
        if(ch){ checkBadges(); if(synced) push(); draw(); drawRank(); drawBadges(); }
      });
    }
    db.collection('books/' + me + '/study').doc('total').get().then(function(snap){
      var x = snap && snap.data && snap.data(); if(x) mergeMine(x);
      bookOk = true; gotBook = true; maybeSync();
    }, function(){ gotBook = true; maybeSync(); });
    window.addEventListener('pagehide', function(){ if(synced){ lastBook = 0; saveBook(true); } });
  });
})();
