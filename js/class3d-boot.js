/* ---------- iPhone đời cũ (iOS 15) chưa có vài hàm mới mà thế giới 3D cần: bù vào, máy nào có sẵn thì giữ nguyên ---------- */
(function(){
  function rr(x, y, w, h, r){
    var q = (Array.isArray(r) ? r : [r]).map(function(v){ return Math.max(0, +(v && typeof v === 'object' ? v.x : v) || 0); }), a = q[0] || 0, b = q.length > 1 ? q[1] : a, c = q.length > 2 ? q[2] : a, d = q.length > 3 ? q[3] : b;
    if(w < 0){ x += w; w = -w; } if(h < 0){ y += h; h = -h; } var k = Math.min(1, w / (a + b || 1e-9), h / (b + c || 1e-9), w / (c + d || 1e-9), h / (d + a || 1e-9)); a *= k; b *= k; c *= k; d *= k;
    this.moveTo(x + a, y); this.lineTo(x + w - b, y); this.arcTo(x + w, y, x + w, y + b, b); this.lineTo(x + w, y + h - c); this.arcTo(x + w, y + h, x + w - c, y + h, c); this.lineTo(x + d, y + h); this.arcTo(x, y + h, x, y + h - d, d); this.lineTo(x, y + a); this.arcTo(x, y, x + a, y, a); this.closePath();
  }
  [window.CanvasRenderingContext2D, window.Path2D].forEach(function(K){ if(K && !K.prototype.roundRect) K.prototype.roundRect = rr; });
  if(!Object.hasOwn) Object.hasOwn = function(o, k){ return Object.prototype.hasOwnProperty.call(o, k); };
  function at(n){ n = Math.trunc(n) || 0; if(n < 0) n += this.length; return this[n]; }
  [Array, String, window.Float32Array, window.Uint8Array].forEach(function(K){ if(K && !K.prototype.at) Object.defineProperty(K.prototype, 'at', { value: at, writable: true, configurable: true }); });
})();
/* ---------- Phòng học 3D: mở khi vào tab Phòng học, dùng dữ liệu thật của lớp ---------- */
(function(){
  var room = document.getElementById('tabRoom'), view = document.getElementById('viewRoom'); if(!room || !view) return;
  var base = (document.currentScript && document.currentScript.src || 'js/class3d-boot.js').replace(/class3d-boot\.js.*$/, '');
  function load(src){ return new Promise(function(ok, no){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ s.remove(); no(new Error('tải ' + src)); }; document.head.appendChild(s); }); }
  setTimeout(function(){ load(base + 'chuong.js').catch(function(){ setTimeout(function(){ load(base + 'chuong.js').catch(function(){}); }, 6000); }); }, 1200); /* Rung Chuông Vàng bản nhẹ */
  function pad(n){ return String(n).padStart(2, '0'); }
  function monday(d, n){ d = new Date(d); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + (n || 0) * 7); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function wait(f, ms){ return new Promise(function(ok){ var t0 = Date.now(); (function go(){ if(f() || Date.now() - t0 > ms) return ok(); setTimeout(go, 200); })(); }); }
  /* giờ học lấy từ sổ giờ của lớp; XP tuần của mỗi em thuộc về tuần ghi trong xd */
  function players(){
    var L = []; try{ L = window.I8_HALL_DATA.players(); }catch(e){}
    return L.map(function(p){
      var xp = {}; if(/^\d{4}-\d\d-\d\d$/.test(p.xd || '')){ var d = new Date(p.xd + 'T12:00:00'); xp[monday(d)] = +p.xw || 0; xp[monday(d, -1)] = +p.xl || 0; }
      var h = 0; String(p.id).split('').forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; });
      return { id: p.id, name: p.name, dm: p.dm || {}, xp: xp, ou: p.ou, hc: p.hc, mine: p.mine, av: window.I8_ISO && I8_ISO.av ? I8_ISO.av(p.lk) : null, tone: h % 3, hair: (h >> 3) % 4, hcol: (h >> 6) % 3 };
    });
  }
  var focus = {
    state: function(){ return window.I8_FOCUS ? I8_FOCUS.state() : { running: false, left: 0, min: 25 }; },
    start: function(m){ if(window.I8_FOCUS) I8_FOCUS.start(m); }, pause: function(){ if(window.I8_FOCUS) I8_FOCUS.pause(); },
    clock: function(){ return window.I8_FOCUS && I8_FOCUS.clock ? I8_FOCUS.clock() : null; }, days: function(){ return window.I8_FOCUS ? I8_FOCUS.days() : {}; }, rules: window.I8_FOCUS && I8_FOCUS.rules || [],
    week: function(){ var s = 0, dm = window.I8_FOCUS ? I8_FOCUS.days() : {}, d = new Date(monday(new Date()) + 'T12:00:00'); for(var i = 0; i < 7; i++){ s += +dm[d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())] || 0; d.setDate(d.getDate() + 1); } return s; }
  };
  /* ---- đường dây tới phòng chung của lớp ----
     Mọi nơi trong web dùng LINE thay cho phòng thật: nói gì trước khi nối thì LINE giữ lại, nối được là gửi ngay.
     Luật của phòng thật: presence(patch) trộn từng trường, trường nào null thì xoá, cả gói tối đa 4 KiB, presence(null) bị từ chối, use('room') có thể trả lời chậm cả phút.
     25/12/2026: nền tảng KHÔNG cấp phòng chung cho một số học sinh (use('room') trả về null) dù các em vẫn đọc ghi sổ dữ liệu được. Nên LINE có đường thứ hai qua sổ 'here/{id}':
       máy nào không có phòng chung (nr:1) thì ghi vào sổ; máy khác thấy có người như vậy thì cũng ghi, hết thì thôi. Mỗi lần ghi kèm các bước chân từ lần trước (tr), máy xem phát lại nên vẫn đi mượt, chậm khoảng một giây rưỡi.
     state(): 'wait' đang nối, 'on' (nối bằng đường nào cũng được), 'off' rớt mạng, 'dead' không đường nào vào được */
  var LINE = window.I8_LINE = (function(){
    if(!window.claude || !claude.use) return null;
    var real = null, dead = false, hot = false, coldAt = Date.now(), mine = {}, full = {}, F = [], C = [], none = function(){}, why = '', cnt = 0, was = null, realP = [], myReal = '';
    var col = null, uid = '', tab = Math.random().toString(36).slice(2, 8), P2 = {}, got2 = false, TR = [], busy2 = false, a2 = null, wrote = false, lastW = 0, lastJ = '', lastP = '', gap = 1000, hold = 0, fT = 0;
    function err(e){ if(e) why = String(e.code || e.message || e).slice(0, 40); if(e && /^(revoked|not_granted|capability_|transform_)/.test(String(e.code || ''))){ dead = true; hot = false; coldAt = 0; tell(); } }
    function bad(){ return dead || !hot && Date.now() - coldAt > 5000; }
    function linked(){ return hot && !dead || bad() && got2; }
    function tell(){ var v = linked(); if(v === was) return; was = v; C.slice().forEach(function(f){ try{ f(v); }catch(e){ console.error(e); } }); }
    function conn(v){ if(hot && !v) coldAt = Date.now(); hot = v; tell(); fire(); }
    function send(q){ var t; return Promise.race([Promise.resolve(real.presence(q)), new Promise(function(ok){ t = setTimeout(ok, 4000); })]).then(function(){ clearTimeout(t); }, function(e){ clearTimeout(t); err(e); throw e; }); }
    function pid(){ return myReal || 'db:' + uid + ':' + tab; }
    /* 31/12/2026: tin này gửi lúc nào, tính theo giờ GHI TRONG TIN chứ không theo lúc nhận. Mở web lên là máy nhận bản lưu cũ rồi mới tới sổ mới (máy vừa ngủ dậy cũng vậy):
       tính theo lúc nhận thì ai từng ghé từ lần trước tới giờ đều hoá "vừa vào". Máy nào đồng hồ lệch thì đợi hai tin liền nhau cùng một độ lệch mới tin là đang sống. g là sổ nhớ của máy đó */
    function when(g, t, now){
      t = +t || 0; var L = now - t; if(t === g.xt) return g.at;
      if(g.xt && t > g.xt && Math.abs(L) > 5000 && Math.abs(L - g.L) < 6000 && now - g.now > 1500) g.k = L; else if(g.k !== undefined && L < g.k - 6000) g.k = undefined;
      g.xt = t; g.L = L; g.now = now; return g.at = g.k !== undefined ? Math.min(now, t + g.k) : L < -5000 ? 0 : Math.min(now, t);
    }
    /* đang xem web thì 12 giây báo một lần, quá 45 giây không thấy là đã ra; rời tab (aw) thì máy hay bị ngủ nên chờ 100 giây, nhưng không đếm là đang online */
    function fresh(r){ return r.x.v === 1 && r.s && Date.now() - r.t < (r.s.aw ? 100000 : 45000); }
    /* mọi người đang có mặt, gộp hai đường; ai có ở phòng chung thì lấy tin phòng chung vì nhanh hơn */
    function people(){
      var cut = bad(), out = [], ids = {}, me = false, k, r;
      realP.forEach(function(p){ if(p.sameTab) me = true; if(!p.sameTab && cut) return; ids[p.peer] = out.push(p); });
      if(!me && uid) out.push({ peer: pid(), by: uid, isMe: true, sameTab: true, kind: 'viewer', presence: full, updatedAt: Date.now() });
      for(k in P2){ r = P2[k]; if(!fresh(r) || !r.o || r.o.peer === pid()) continue; var i = ids[r.o.peer]; if(i){ if((out[i - 1].presence || {}).v !== 1) out[i - 1] = r.o; } else out.push(r.o); }
      cnt = out.length; return out;
    }
    function deliver(){ fT = 0; var L = people(); F.slice().forEach(function(f){ try{ f({ peers: L, joined: [], left: [], updated: [] }); }catch(e){ console.error(e); } }); }
    function fire(){ if(!fT) fT = setTimeout(deliver, 12); }
    Promise.resolve(claude.use('room')).then(function(r){
      if(!r){ why = 'khong-co-phong'; dead = true; tell(); return; } real = r;
      real.onPeers(function(c){ realP = c && c.peers || []; if(!myReal) realP.forEach(function(p){ if(p.sameTab) myReal = p.peer; }); clearTimeout(fT); deliver(); }, err);
      if(Object.keys(full).length) send(full).then(function(){ mine = full; }, none);
      if(r.onConnection) r.onConnection(conn, err); else conn(true);
    }, function(e){ why = String(e && (e.code || e.message) || 'loi').slice(0, 40); dead = true; tell(); });

    /* ---- đường thứ hai ---- */
    function mk(r){ var s = r.s, q = r.at; r.o = { peer: String(r.x.pid || 'db:' + r.id), by: r.id, isMe: r.id === uid, sameTab: false, kind: 'viewer', updatedAt: Date.now(), presence: q ? Object.assign({}, s, { c: q[0], p: [q[1], q[2], q[3]], w: q[4] }, q[5] ? { y: q[5] } : s.y ? { y: 0 } : null) : s }; }
    function hear(snap){
      var now = Date.now(), ch = false; got2 = true; if(!uid) return;
      snap.docs.forEach(function(d){
        var x = d.data() || {}, r = P2[d.id], v = x.t + '|' + x.tab, old = r && r.s; if(d.id === uid && x.tab === tab) return;
        if(!r) r = P2[d.id] = { id: d.id, g: {}, Q: [], D: 1100 }; else if(r.v === v) return; if(r.tab !== x.tab){ r.tab = x.tab; r.g = {}; } r.t = when(r.g, x.t, now);
        r.v = v; r.x = x; r.s = x.s && typeof x.s === 'object' ? x.s : null; ch = true; if(!r.s){ r.o = null; return; }
        var L = Array.isArray(x.tr) ? x.tr.filter(function(q){ return Array.isArray(q) && isFinite(q[0]); }).slice(-60) : [];
        if(!old || old.r !== r.s.r || old.z !== r.s.z || r.pid !== x.pid || !L.length){ r.Q = []; r.at = null; if(old && old.r !== r.s.r || r.pid !== x.pid) r.off = undefined; }
        else { var e = L[L.length - 1][0], f = now - e; if(r.off === undefined || f < r.off || f - r.off > 6000) r.off = f; r.D = Math.min(3500, Math.max(r.D * .97, now - r.off - L[0][0] + 90)); r.Q = r.Q.concat(L).slice(-90); if(!r.at) r.at = r.Q[0]; }
        r.pid = x.pid; mk(r);
      });
      tell(); if(ch) fire();
    }
    setInterval(function(){ var k, r, n, ch = false, now = Date.now(); for(k in P2){ r = P2[k]; n = null; while(r.Q.length && r.Q[0][0] + r.off + r.D <= now) n = r.Q.shift(); if(n){ r.at = n; mk(r); ch = true; } if(r.live !== (r.live = fresh(r))) ch = true; } if(ch) fire(); }, 90);
    function put2(x){ wrote = x.v === 1; lastW = Date.now(); busy2 = true; return Promise.resolve(col.doc(uid).set(x)).then(function(){ busy2 = false; gap = Math.max(1000, gap * .9); }, function(e){ var c = String(e && e.code || 'loi'); busy2 = false; gap = Math.min(8000, gap * 2); if(/exhausted|quota/.test(c)) hold = Date.now() + 20000; why = 'so:' + c.slice(0, 30); lastJ = lastP = ''; }); }
    /* chỉ ghi dày khi có người cần xem đang ở cùng phòng; càng đông càng thưa, để không giành hạn mức ghi của việc nộp bài và lưu điểm */
    function pace(b){ var n = 0, k, r; for(k in P2){ r = P2[k]; if(k !== uid && fresh(r) && !r.s.aw && r.s.r === full.r && (r.s.z | 0) === (full.z | 0) && (b || r.x.nr === 1)) n++; } if(!n && b) people().forEach(function(p){ var s = p.presence; if(!p.isMe && s && s.v === 1 && s.r === full.r) n++; }); return n ? Math.max(gap, n * 170) : Math.max(gap, 4000); }
    function helps(){ for(var k in P2) if(k !== uid && P2[k].x.nr === 1 && fresh(P2[k])) return true; return false; }
    setInterval(function(){
      tell(); if(!col || !uid || busy2 || full.v === undefined || Date.now() < hold) return; var b = bad(), now = Date.now(), el = now - lastW, o = P2[uid];
      if(!b && !helps() || full.v !== 1){ if(wrote) put2({ v: 0, pid: pid(), tab: tab, t: now }); lastJ = ''; TR = []; return; }
      var s = JSON.parse(JSON.stringify(full)), p = JSON.stringify([s.p, s.y]), j; delete s.c; j = JSON.stringify(Object.assign({}, s, { p: 0, w: 0, y: 0 }));
      /* cùng tài khoản đang mở ở máy khác và máy kia vừa ghi: máy đứng yên thì nhường */
      if(j === lastJ && p === lastP && (el < (document.hidden ? 25000 : 12000) || o && now - o.t < 15000)) return; if(el < (j !== lastJ ? Math.max(DU && DU.got ? 1500 : 600, gap * .6) : pace(b))) return; /* đang PK bằng đường riêng thì đường chung nhường bớt lượt ghi */
      lastJ = j; lastP = p; put2({ v: 1, pid: pid(), tab: tab, nr: b && !document.hidden ? 1 : 0, t: now, s: s, tr: TR.splice(0) });
    }, 200);
    /* lúc đóng trang thì không kịp ghi gì nữa (đo 31/12: 17 trên 17 máy). Ngay khi trang vừa khuất là báo liền, không đợi lượt */
    document.addEventListener('visibilitychange', function(){ if(!document.hidden){ if(full.aw){ full = Object.assign({}, full); delete full.aw; lastJ = ''; } return; } if(!wrote || !col || !uid || full.v !== 1) return; full = Object.assign({}, full, { aw: 1 }); var s = JSON.parse(JSON.stringify(full)); delete s.c; lastJ = ''; put2({ v: 1, pid: pid(), tab: tab, nr: 0, t: Date.now(), s: s, tr: [] }); });
    if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
      if(!a || !a.db || !a.myId) return; uid = String(a.myId); a2 = a.db; try{ col = a.db.collection('here'); col.onSnapshot(hear, function(e){ why = 'so:' + String(e && e.code || 'loi').slice(0, 30); got2 = false; col = null; tell(); }); }catch(e){ col = null; }
    }, none);
    /* ---- đường tin riêng cho trận PK (30/12/2026) ----
       Phần lớn máy học sinh không được cấp phòng chung nên lời nhắn PK phải đi nhờ sổ 'here', gửi chung với chỗ đứng của cả lớp: chậm và hay phải đợi lượt.
       Giờ mỗi em có một ô riêng 'duel/{id của em}' (ghi đè, không đầy kho). Có tin là ghi ngay, bạn kia nghe đúng ô đó. Luồng nghe bị đứt thì tự hỏi lại (hurry).
       Mỗi tin kèm giờ máy mình để hai máy tính được đồng hồ lệch nhau bao nhiêu, nhờ vậy cùng mở đáp án một lúc. Lời nhắn vẫn gửi song song qua đường cũ để dự phòng và cho người xem. */
    var DU = null;
    function duIn(u, x){
      if(DU !== u || !x || x.id !== u.id || x.to !== uid || !(x.n > u.last)) return; var now = Date.now(); u.last = x.n; u.at = now; u.got = 1;
      if(typeof x.c === 'number') u.d = Math.min(u.d, now - x.c); if(typeof x.d === 'number') u.od = Math.min(u.od, x.d);
      if(x.q && typeof x.q === 'object') try{ u.f(x.q); }catch(e){ console.error(e); }
    }
    function duPut(){
      var u = DU; if(!u || u.busy || !u.q || !a2 || Date.now() < u.wait) return; u.busy = true; u.dirty = false; u.sent = Date.now(); var t, x = { id: u.id, to: u.op, n: ++u.n, c: Date.now(), q: u.q }; if(u.d < 1e11) x.d = u.d;
      Promise.race([Promise.resolve(a2.collection('duel').doc(uid).set(x)), new Promise(function(ok, no){ t = setTimeout(function(){ no({ code: 'cham' }); }, 5000); })]).then(function(){ clearTimeout(t); u.busy = false; u.bad = 0; if(u.dirty) duPut(); }, function(e){ clearTimeout(t); u.busy = false; u.dirty = true; u.bad++; u.wait = Date.now() + Math.min(3000, 250 * u.bad); why = 'pk:' + String(e && e.code || 'loi').slice(0, 30); });
    }
    function duSub(u){ try{ u.off = a2.collection('duel').doc(u.op).onSnapshot(function(s){ duIn(u, s && s.exists !== false && s.data()); }, function(){ u.off = null; u.dead = Date.now(); }); }catch(e){ u.off = null; u.dead = Date.now(); } }
    function duAsk(u, ms){ var now = Date.now(); if(u.poll || now - Math.max(u.at, u.asked) < ms) return; u.poll = true; u.asked = now; Promise.resolve(a2.collection('duel').doc(u.op).get()).then(function(s){ u.poll = false; duIn(u, s && s.exists !== false && s.data()); }, function(){ u.poll = false; }); }
    setInterval(function(){ var u = DU, now = Date.now(); if(!u || !a2) return; if(u.dirty) duPut(); else if(u.q && now - u.sent > 7000) duPut(); if(!u.off && now - u.dead > 3000){ u.dead = now; duSub(u); } duAsk(u, now < u.gap ? 1100 : 5000); }, 200);
    var duel = {
      ok: function(){ return !!(a2 && uid); },
      /* mở đường tới bạn có id là op cho trận id. f nhận từng lời nhắn của bạn */
      open: function(id, op, f){ if(!a2 || !uid || !op || op === uid) return false; if(DU && DU.id === id && DU.op === op){ DU.f = f; return true; } duel.close(); DU = { id: id, op: op, f: f, q: null, n: Date.now(), last: 0, at: 0, got: 0, d: 1e12, od: 1e12, sent: 0, busy: false, dirty: false, bad: 0, wait: 0, off: null, dead: 0, poll: false, asked: Date.now(), gap: 0 }; duSub(DU); return true; },
      say: function(id, q){ if(DU && DU.id === id){ DU.q = q; DU.dirty = true; duPut(); } },
      /* đang chờ bạn: hỏi lại dày hơn trong giây lát */
      hurry: function(){ if(DU) DU.gap = Date.now() + 1500; },
      heard: function(id){ return DU && DU.id === id ? DU.at : 0; },
      /* đồng hồ máy bạn trừ đồng hồ máy mình, tính bằng mili giây; chưa biết thì null */
      clock: function(id){ return DU && DU.id === id && DU.d < 1e11 && DU.od < 1e11 ? (DU.od - DU.d) / 2 : null; },
      close: function(id){ var u = DU; if(!u || id && u.id !== id) return; DU = null; if(u.off) try{ u.off(); }catch(e){} }
    };
    return {
      duel: duel, when: when, last: function(id){ var r = P2[id]; return r ? { t: r.t, on: !!fresh(r) && !r.s.aw } : null; },
      diag: function(){ return { s: dead ? 'dead' : !real ? 'wait' : hot ? 'on' : 'off', m: got2 ? 1 : 0, n: cnt, e: why }; },
      presence: function(q){
        if(!q) q = { v: 0 }; var k, m = {}; for(k in full) m[k] = full[k]; for(k in q) if(q[k] === null) delete m[k]; else if(q[k] !== undefined) m[k] = q[k]; else delete q[k]; full = m;
        if(m.v === 1){ if(Array.isArray(m.p) && col && (wrote || bad())){ TR.push([m.c || Math.round(performance.now()), m.p[0], m.p[1], m.p[2], m.w | 0, m.y || 0]); if(TR.length > 60) TR.shift(); } }
        else if(wrote && col && uid) put2({ v: 0, pid: pid(), tab: tab, t: Date.now() });
        if(dead || !real) return Promise.resolve(); return send(q).then(function(){ mine = m; });
      },
      onPeers: function(f){ F.push(f); setTimeout(function(){ try{ f({ peers: people(), joined: [], left: [], updated: [] }); }catch(e){ console.error(e); } }, 0); }, onConnection: function(f){ C.push(f); setTimeout(function(){ f(linked()); }, 0); },
      connected: linked, state: function(){ return linked() ? 'on' : dead ? 'dead' : !real ? 'wait' : 'off'; }, peers: people
    };
  })();
  var inst = null, busy = false, O = null, own = false;
  /* cửa vào phòng ở trang Phòng học, thay cho khung phòng pixel */
  var door = document.createElement('button'); door.type = 'button'; door.className = 'c3d-door';
  door.innerHTML = '<img src="img/c3d-door.webp" alt=""><span><b>Phòng học 3D</b><em class="c3d-who"></em><i>Vào phòng</i></span>'; door.addEventListener('click', open);
  var iso = document.getElementById('rmIso'); if(iso){ iso.textContent = ''; iso.appendChild(door); } var dk = document.getElementById('rmDesks'); if(dk) dk.hidden = true;
  var wait0 = document.createElement('div'); wait0.className = 'c3d-wait'; wait0.hidden = true; wait0.setAttribute('role', 'status'); wait0.innerHTML = '<b>Phòng học 3D</b><span>Đang mở cửa lớp…</span>'; document.body.appendChild(wait0);
  function close(){ if(inst) inst.hide(); document.documentElement.classList.remove('c3d-on'); window.scrollTo(0, 0); door.focus({ preventScroll: true }); }
  function layer(){ return [].some.call(document.querySelectorAll('.fs-ov,.gate,.thu-ov,.tv-ov,.kho-ov,.kq-ov,.w3-ov,.dv-ov,.vs-panel,.ach-modal,.nt-ov,.nt-panel,body>#rv'), function(x){ return !x.hidden; }); }
  function stage(z, id){ window.dispatchEvent(new CustomEvent('i8:stage', { detail: { zone: z, id: id } })); }
  function pet(){ try{ return window.I8_PET ? I8_PET.cur() | 0 : 0; }catch(e){ return 0; } }
  /* bộ đang mặc: js/daily-tasks.js giữ, web và phòng 3D luôn cùng một bộ */
  function worn(){ return own ? O.ownWorn() : O.worn(); }
  /* đổi đồ, mua đồ, đổi thú cưng ở web: nhân vật 3D đổi theo ngay */
  window.addEventListener('i8:outfit', function(){ setTimeout(function(){ if(inst && inst.sync && O) inst.sync({ skin: worn(), hood: O.hood(), pet: pet() }); }, 0); });
  function menu(){
    var m = [{ t: 'Thú cưng', x: 1, f: function(){ stage('pet'); } }, { t: 'Điểm danh', x: 1, f: function(){ stage('board'); } }];
    if(!own) m.push({ t: 'Thành tích', x: 1, f: function(){ if(window.I8_HALL) I8_HALL.open('wall'); } });
    m.push({ t: 'Video lớp', x: 1, f: function(){ if(window.I8_TV) I8_TV(); } });
    if(window.I8_SND && I8_SND.set) m.push({ t: 'Nhạc nền: ' + (I8_SND.prefs().music ? 'bật' : 'tắt'), f: function(b){ var on = !I8_SND.prefs().music; I8_SND.set('music', on); b.lastChild.textContent = 'Nhạc nền: ' + (on ? 'bật' : 'tắt'); } });
    return m;
  }
  /* bảng nhiệm vụ trong phòng: nội dung ở js/kho-quests.js. Vừa làm bài xong thì nhân vật ăn mừng số XP kiếm được */
  function questKit(){
    if(!window.I8_KHOQ || !window.I8_KHO) return null; var got = 0;
    window.addEventListener('i8:award', function(e){ if(I8_KHO.isOpen()) got += +e.detail.xp || 0; });
    window.addEventListener('i8:kho-close', function(){ var n = got; got = 0; if(n > 0 && inst && inst.cheer && in3d()) setTimeout(function(){ inst.cheer(n); }, 350); });
    return { open: I8_KHOQ.open, did: I8_KHOQ.did, chip: I8_KHOQ.chip, board: I8_KHOQ.board, doing: I8_KHO.doing, cover: function(){ return I8_KHO.isOpen() || !!(window.I8_QS && I8_QS.on) || !!(window.I8_MG && I8_MG.on) || !!(window.I8_SOL && I8_SOL.on); },
      on: function(f){ ['i8:khoq', 'i8:roomdata', 'i8:avt'].forEach(function(k){ window.addEventListener(k, f); }); }, onGoto: function(f){ window.addEventListener('i8:kq-goto', function(e){ f(e.detail); }); } };
  }
  /* trò chơi trong phòng 3D (lồng tiếng, xếp phòng): dữ liệu và XP dùng chung với js/kho-app.js */
  /* tải tệp trong artifact phải đi qua khả năng downloads; không có thì phòng phim tự ẩn nút Lưu phim */
  var DL = null; if(window.claude && claude.use) try{ Promise.resolve(claude.use('downloads')).then(function(d){ DL = d || null; }, function(){}); }catch(e){}
  function playKit(){
    if(!window.I8_KHO || !I8_KHO.report) return null;
    return { films: window.I8_PHIM && I8_PHIM.ok ? I8_PHIM : null, get save(){ return window.claude && claude.use ? DL && DL.save ? function(b, n){ return DL.save({ filename: n, data: b }); } : null : undefined; }, owner: own, report: I8_KHO.report, done: I8_KHO.done, go: function(k){ var n = I8_KHO.gnext(k), L = I8_KHO.games.filter(function(e){ return e.id[0] === k; }); if(!n || I8_KHO.gcount(k) >= L.length) I8_KHO.list('@' + k); else I8_KHO.open(n.id); }, prog: function(id){ return I8_KHO.progress()[id] || null; },
      next: function(id){ var v = id && I8_KHO.vt && I8_KHO.vt(id); if(v) return v.k + v.t + '-' + (v.n + 1); var L = I8_KHO.games.filter(function(e){ return !id || e.id[0] === id[0]; }), i = L.findIndex(function(e){ return e.id === id; }), M = L.slice(i + 1).concat(L.slice(0, Math.max(0, i))); var n = M.filter(function(e){ return !I8_KHO.done(e.id); })[0]; return n ? n.id : ''; },
      data: function(){ return window.I8_PLAY_DATA ? Promise.resolve(window.I8_PLAY_DATA) : load(base + 'play-data.js').then(function(){ return window.I8_PLAY_DATA; }); } };
  }
  /* võ đài PK trong phòng 3D (js/class3d-pk.js). Sổ cược nằm ở js/daily-tasks.js (I8_PKX); mỗi bên còn ghi một dòng vào bộ sưu tập pk để đối chiếu */
  /* nhận lời PK từ bất cứ trang nào: mở thế giới 3D rồi mới vào trận */
  function pk3d(){ var nh = window.I8_WORLD; if(nh && nh.no3 && nh.no3()) return nh.nhe().then(function(n){ if(location.hash !== '#room') location.hash = '#room'; return n.pkInst(); }); /* bản nhẹ có màn đấu riêng */
    if(!in3d()){ if(location.hash === '#room') open(); else location.hash = '#room'; } return new Promise(function(ok, no){ var t = Date.now(); (function w(){ if(inst && in3d() && inst.dbg && inst.dbg.me) return ok(inst); if(Date.now() - t > 60000) return no(new Error('3d')); setTimeout(w, 200); })(); }); }
  /* Phố nói chuyện (js/class3d-street.js): nói chuyện xong với ai lần đầu thì được 10 XP. Sổ XP nhớ giúp nên đổi máy vẫn còn dấu đã nói chuyện */
  var TALKXP = 10;
  function talkKit(){
    function led(){ var L = window.I8_LED; return !own && L && L.ready() ? L : null; }
    function got(){ var L = led(), m = {}; if(L) L.rows().forEach(function(e){ var c = String(e.code || ''); if(c.indexOf('talk_') === 0) m[c.slice(5)] = +e.ok || 1; }); return m; }
    return { xp: own ? 0 : TALKXP, got: got, pay: function(id, who, ok){ var L = led(); if(!L || got()[id]) return 0; L.award('talk_' + id, TALKXP, { ok: ok || 1 }, 'Nói chuyện với ' + who); return TALKXP; } };
  }
  function pkKit(au, room){
    var X = window.I8_PKX, live = {};
    function log(id, u, d){ if(au.db && u) Promise.resolve(au.db.collection('pk').doc(id + '-' + u).set(d)).catch(function(){}); }
    /* trận bỏ dở lần trước (tắt máy, mất mạng): bạn kia đã ghi thắng thì mình thua, còn không thì trả lại XP cược */
    function sweep(){ if(!X || !X.ready() || !au.db) return; X.stuck().forEach(function(e){ var id = String(e.code).slice(3); Promise.resolve(au.db.collection('pk').doc(id + '-' + e.op).get()).then(function(s){ var x = s && s.exists && s.data() || {}; X.done(id, x.r === 'w' ? 'l' : x.r === 'l' ? 'w' : 'd'); }).catch(function(){}); }); }
    /* dòng đối chiếu chỉ cần trong vài ngày: em nào dọn dòng cũ của em đó, để kho dữ liệu của lớp (tối đa 25.000 mục) không đầy dần */
    function tidy(){ if(own || !au.db || !X || !X.me()) return; var lim = new Date(Date.now() - 3 * 864e5).toISOString(); try{ Promise.resolve(au.db.collection('pk').where('u', '==', X.me()).limit(60).get()).then(function(s){ s.docs.forEach(function(d){ var x = d.data() || {}; if(String(x.at || '') < lim) Promise.resolve(au.db.collection('pk').doc(d.id).delete()).catch(function(){}); }); }).catch(function(){}); }catch(e){} }
    wait(function(){ return X && X.ready(); }, 60000).then(function(){ sweep(); setTimeout(tidy, 15000); });
    return { net: !!room, owner: own, max: 50, ready: function(){ return !own && !!X && X.ready(); }, bal: function(){ return X ? X.bal() : 0; },
      hold: function(id, st, op){ return X.hold(id, st, op).then(function(){ live[id] = { m: id, u: X.me(), op: op && op.u || '', on: op && op.n || '', s: st, at: new Date().toISOString(), r: '?' }; log(id, X.me(), live[id]); }); },
      done: function(id, r, x){ var b = X.done(id, r, x); if(live[id]) log(id, X.me(), Object.assign(live[id], { r: r }, x || {})); return b; } };
  }
  /* Đấu trường Chuông Vàng (js/class3d-bell.js): phần thưởng ghi vào sổ XP qua I8_BELLX (js/daily-tasks.js) */
  function bellKit(){ var X = window.I8_BELLX; return { prize: { 1: 'chọn 1 skin', 2: '+1000 XP', 3: '+500 XP', 4: '+500 XP', 5: '+500 XP' }, skins: function(){ return X && !own ? X.skins() : []; }, left: function(){ return X && !own ? X.left() : 0; }, win: function(r, id){ return X && !own ? X.win(r, id) : 0; }, pick: function(id){ return X && !own ? X.pick(id) : Promise.resolve(false); } }; }
  /* mở thẳng một màn từ trang Luyện tập: chơi xong thì về lại chỗ cũ */
  var want = null;
  function play3d(id){ var from = in3d() ? null : location.hash || '#practice'; want = { id: id, back: from === null || from === '#room' ? null : function(){ close(); location.hash = from; } }; if(in3d()) go3d(); else open(); }
  function go3d(){ var w = want; if(!w || !inst || !inst.play) return; want = null; if(w.rm) return inst.go(w.rm); inst.play(w.id, w.back); }
  window.addEventListener('i8:room3d', function(e){ var w = window.I8_WORLD, n = window.I8_NHE; if(w && w.web && w.web()) return w.phong(e.detail.rm); if(n && n.on) return n.can3d('Phần này', e.detail.rm); want = { rm: e.detail.rm }; if(in3d()) go3d(); else open(); }); /* bảng Luyện thêm mở thẳng một phòng: Nhà hàng, Phòng khám, The Long Shower… */
  window.addEventListener('i8:play3d', function(e){ var n = window.I8_NHE; if(n && n.on) return n.can3d('Trò này', null, e.detail.id); var w = window.I8_WORLD; if(w && w.web && w.web() && w.no3() && window.I8_WEB) return I8_WEB.hoi(null, e.detail.id); play3d(e.detail.id); });
  function open(){
    document.body.classList.remove('dsb-open'); if(window.I8_WORLD && I8_WORLD.no3()){ if(location.hash !== '#room') location.hash = '#room'; return; } /* bản nhẹ: js/world-boot.js lo màn hình chính */
    if(location.hash !== '#room'){ location.hash = '#room'; return; }
    if(inst){ document.documentElement.classList.add('c3d-on'); inst.show(); go3d(); return; }
    if(busy) return; busy = true; wait0.hidden = false;
    if(!document.getElementById('c3dFont')){ var l = document.createElement('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
    Promise.all([ window.THREE ? 0 : load('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'), window.C3D ? 0 : Promise.all([['C3D_LONG', 'class3d-long.js'], ['C3D_HERO', 'class3d-hero.js']].map(function(q){ return window[q[0]] ? 0 : Promise.resolve(load(base + q[1])).catch(function(){}); })).then(function(){ return load(base + 'class3d.js'); }), window.CLS_AUTH || Promise.resolve({}), LINE, wait(function(){ return window.I8_OUTFIT && I8_OUTFIT.ready && I8_OUTFIT.ready(); }, 6000) ]).then(function(r){
      if(location.hash !== '#room' || window.I8_WORLD && I8_WORLD.no3()) return; /* em đã sang trang khác, hoặc đã chọn bản nhẹ trong lúc chờ */
      var au = r[2] || {}; own = !!au.isOwner; O = window.I8_OUTFIT; var mine = players().filter(function(p){ return p.mine; })[0], name = String(window.I8_MYNAME || '').trim() || (own ? 'Thầy Long' : mine && mine.name) || 'Em';
      document.documentElement.classList.add('c3d-on');
      inst = window.C3D.open({ demo: !!window.I8_XEMTHU, /* chỉ ở bản xem thử: hai máy cùng tài khoản thấy nhau */ world: window.I8_WORLD || null, keep: true, me: { id: au.myId || '', name: name, owner: own }, owned: function(id){ return O.owned(id); }, worn: worn(), hood: O.hood(), pet: pet(), av: mine && mine.av || (window.I8_ISO && I8_ISO.av ? I8_ISO.av(I8_ISO.look()) : null), onFace: function(a){ if(window.I8_ISO && I8_ISO.setAv) I8_ISO.setAv(a); },
        onAvatar: function(c, s){ if(!own) portrait(au, c, s); if(!own || s.split(',')[0] !== '90') anhTo(au, c, s); },
        duck: function(on){ if(window.I8_SND && I8_SND.duck) I8_SND.duck(on); },
        addWord: function(w){ if(!window.I8_ADDWORD) return 'err'; w.week = window.CLS_CUR_WEEK || 1; w.source = w.source || 'Phòng Food 3D'; return Promise.resolve(I8_ADDWORD(w)).catch(function(){ return 'err'; }); }, players: players, focus: focus, db: au.db, room: r[3], onExit: close, rest: rest, busy: layer, menu: menu().concat(window.I8_WORLD ? I8_WORLD.menu() : []), quest: questKit(), play: playKit(), pk: pkKit(au, r[3]), talk: talkKit(), bell: bellKit(), zone: function(){ return window.I8_GATE ? I8_GATE.id() : 'ielts'; }, au: au,
        petShop: window.I8_PET && I8_PET.buy ? { own: I8_PET.own, price: I8_PET.price, bal: I8_PET.bal, buy: I8_PET.buy, set: I8_PET.set, owner: own } : null, outfits: function(){ return O.sale ? O.sale() : []; },
        shop: function(id, kind){ stage(kind || 'skin', id); }, onHood: function(i){ O.setHood(i); },
        onSkin: function(id){ O.wear(id); } });
      go3d();
    }).catch(function(e){ console.warn(e); document.documentElement.classList.remove('c3d-on'); var w = window.I8_WORLD; if(w) w.fail(); alertBox(w ? 'Máy chưa mở được cảnh 3D nên em dùng bản web nhé. Muốn thử lại thì bấm "Sang bản 3D" trong menu.' : 'Chưa mở được phòng 3D. Em kiểm tra mạng rồi bấm "Vào phòng" lại nhé.'); }).then(function(){ busy = false; wait0.hidden = true; });
  }
  /* gửi ảnh chân dung nhỏ của em (khoảng 5 KB) để bảng xếp hạng hiện đúng mặt; chỉ gửi khi em đổi đồ hoặc đổi mặt */
  function portrait(au, c, s){
    if(!au.db || !au.myId) return; var x = { o: O.worn() | 0, h: O.hood() | 0, i: '', v: 5 }, k = 'v5|' + s + '|' + x.o + '|' + x.h; /* v 5: nhân vật mới từ 24/12/2026 */ try{ if(localStorage.getItem('c3d-avs') === k) return; }catch(e){}
    var t = document.createElement('canvas'); t.width = 104; t.height = 114; var g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 104, 114); x.i = t.toDataURL('image/webp', .82); if(!/^data:image\/(webp|png)/.test(x.i)) return;
    Promise.resolve(au.db.collection('avt').doc(au.myId).set(x)).then(function(){ try{ localStorage.setItem('c3d-avs', k); }catch(e){} if(window.I8_ISO && I8_ISO.setPortrait) I8_ISO.setPortrait(au.myId, x); }).catch(function(){});
  }
  /* cùng tấm đó nhưng giữ nguyên cỡ 208 x 229 (khoảng 10 KB) cho bản nhẹ: người trong lớp hiện đúng mặt, đúng đồ. Bảng xếp hạng vẫn dùng ảnh nhỏ */
  function anhTo(au, c, s){
    if(!au.db || !au.myId || !c.width) return; var k = 'v5|' + s; try{ if(localStorage.getItem('c3d-avl') === k) return; }catch(e){} var q = s.split(','), t = c.toDataURL('image/webp', .8); if(!/^data:image\/(webp|png)/.test(t) || t.length > 58000) return;
    Promise.resolve(au.db.collection('avl').doc(au.myId).set({ o: q[0] | 0, h: q[1] | 0, i: t, v: 5 })).then(function(){ try{ localStorage.setItem('c3d-avl', k); }catch(e){} }).catch(function(){});
  }
  /* ---- em nào mở web là có mặt trong lớp ----
     Mỗi em gửi tên, trang phục, gương mặt và giờ tự học lên phòng chung ngay khi mở web (g: 1 = đang ở trang khác, chưa vào phòng 3D).
     Còn mở web là còn có mặt; đang mở cửa sổ khác thì gửi aw: 1 để máy khác ghi chú. Đóng web mới rời lớp. Thầy ở trang phẳng cũng có mặt (o: 1, g: 1) nhưng không ngồi vào bàn. */
  var RM = null, AU = null, restS = '', off = false, myPeer = null, evs = {}, hiT = 0;
  function in3d(){ return !!inst && document.documentElement.classList.contains('c3d-on'); }
  function myFace(id){
    var h = 7, i, d, a = null; for(i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    d = { tone: h % 3, hair: 0, hc: (h >>> 3) % 3, face: (h >>> 5) % 12, eye: (h >>> 9) % 8 };
    try{ var q = JSON.parse(localStorage.getItem('gt3d-look-' + id) || '{}'); Object.keys(d).forEach(function(k){ if(typeof q[k] === 'number') d[k] = q[k]; }); }catch(e){}
    try{ var m = players().filter(function(p){ return p.mine; })[0]; a = m && m.av || I8_ISO.av(I8_ISO.look()); }catch(e){}
    if(a) Object.keys(d).forEach(function(k){ d[k] = a[k] | 0; }); return d;
  }
  function rest(){
    if(!AU || !AU.myId || !O) return null; var w = window.I8_WORLD, h = w && w.here && w.here(); if(h){ if(AU.isOwner || AU.isEditor) h.d = ''; return h; } if(AU.isEditor && !AU.isOwner) return null; return tinGoc(); }
  /* tin có mặt gốc: tên, đồ đang mặc, giờ tự học. Bản nhẹ (js/ban-nhe.js) thêm phòng và ghế ngồi vào đây */
  function tinGoc(){
    if(!AU || !AU.myId || !O) return null; var w = window.I8_WORLD, boss = !!AU.isOwner; var d = myFace(String(AU.myId)), f = focus.state(), dg = w && w.gated && w.gated() ? 'gate' : !inst && location.hash === '#room' ? 'load' : '';
    return { v: 1, t: { ielts: 1, gt: 2, g9: 3 }[window.I8_GATE ? I8_GATE.id() : ''] || 0, u: AU.myId, n: (String(window.I8_MYNAME || '').trim() || (boss ? 'Thầy Long' : '')).slice(0, 40), o: boss ? 1 : 0, z: window.I8_GATE && I8_GATE.id() === 'gt' ? 1 : 0, aw: document.hidden ? 1 : null, h: null, x: null, y: null, b: null, d: dg, a: '', m: 0, p: [0, 0, 0], w: 0, s: -1, g: 1, r: 0, l: [worn(), O.hood(), d.tone, d.hair, d.hc, pet(), d.face, d.eye], ts: boss && O.tl && O.tl() !== 90 ? O.tl() : null, /* như state() trong class3d.js: thiếu ts thì máy khác cho Thầy mặc bộ 90 */ f: f.running ? Math.round((Date.now() / 1000 + f.left) / 20) * 20 : 0, k: window.I8_KHO && I8_KHO.doing ? I8_KHO.doing() : '' };
  }
  /* em đang ở đâu, và máy em có nối được phòng chung không: js/room-desks.js ghi kèm giờ học. Nhờ vậy máy nào không vào được phòng chung thì Thầy vẫn thấy */
  window.I8_WHERE = function(){
    var s = null, l = LINE && LINE.diag ? LINE.diag() : { s: 'dead', n: 0, e: 'khong-co-claude' }; try{ s = inst && inst.here && inst.here() || rest(); }catch(e){} s = s || {};
    return { v: 3, r: s.r | 0, z: s.z ? 1 : 0, g: s.g ? 1 : 0, d: String(s.d || ''), k: String(s.k || ''), aw: document.hidden ? 1 : 0, s: l.s, m: l.m, n: l.n, e: l.e, t: Date.now() };
  };
  window.I8_KIT = { base: tinGoc, players: players, focus: focus, stage: function(z){ stage(z); }, au: function(){ return AU; }, menu: menu, pk: function(){ return pkKit(AU || {}, LINE); } };
  function beat(force){
    if(!RM || in3d() || off) return; var s = rest(), j = JSON.stringify(s); if(!s || j === restS && force !== true) return; restS = j;
    Promise.resolve(RM.presence(s)).catch(function(){ restS = ''; });
  }
  function soon(){ setTimeout(beat, 300); }
  function gone(){ off = true; restS = ''; if(RM) Promise.resolve(RM.presence({ v: 0 })).catch(function(){}); }
  function seen(){ off = false; restS = ''; beat(); }
  /* bạn trong phòng 3D vẫy hoặc rủ: báo cho em đang ở trang khác. Đang làm bài thi thì không làm phiền */
  function hello(name, invite){
    if(window.I8_NHE && I8_NHE.on && !I8_NHE.S.sau) return; /* đang đứng trong bản nhẹ thì bản nhẹ tự báo */ if(Date.now() - hiT < 20000 || document.hidden || document.querySelector('.xm')) return; hiT = Date.now();
    var t = document.createElement('div'), b = document.createElement('button'); t.className = 'qs-toast'; t.setAttribute('role', 'status');
    t.textContent = name + (invite ? ' rủ em vào Phòng học 3D' : ' đang vẫy chào em trong Phòng học 3D'); b.type = 'button'; b.className = 'qs-join'; b.textContent = 'Vào phòng'; b.addEventListener('click', function(){ t.remove(); open(); });
    t.appendChild(b); document.body.appendChild(t); setTimeout(function(){ t.classList.add('out'); }, 12000); setTimeout(function(){ t.remove(); }, 12600);
  }
  function peersIn(r){
    var who = {}, tk = {}, L = r && r.peers || [];
    L.forEach(function(p){
      if(p.sameTab){ myPeer = p.peer; return; } var s = p.presence, e = s && s.e; if(!s || s.v !== 1 || p.kind === 'agent') return;
      if(!p.isMe && !s.aw){ who[p.by || s.u || p.peer] = String(s.n || 'Bạn mới').slice(0, 40); if(!s.o && s.t) tk[p.by || s.u || p.peer] = ['', 'ielts', 'gt', 'g9'][s.t | 0]; }
      if(!e || typeof e.n !== 'number') return; var was = evs[p.peer]; evs[p.peer] = e.n;
      if(was !== undefined && was !== e.n && myPeer && e.to === myPeer && !in3d() && /^(invite|wave|five)$/.test(e.k)) hello(String(s.n || 'Một bạn').slice(0, 40), e.k === 'invite');
    });
    if(window.I8_GATE){ var nk = {}; Object.keys(tk).forEach(function(k){ nk[tk[k]] = (nk[tk[k]] || 0) + 1; }); I8_GATE.who(nk); }
    var n = Object.keys(who).map(function(k){ return who[k]; }), em = door.querySelector('.c3d-who'), tx = !n.length ? '' : 'Đang có mặt: ' + n.slice(0, 4).join(', ') + (n.length > 4 ? ' và ' + (n.length - 4) + ' bạn nữa' : ''); if(em.dataset.k !== tx){ em.dataset.k = tx; em.textContent = tx; }
  }
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !window.claude || !claude.use) return; AU = a; own = !!a.isOwner;
    /* có mặt ngay khi biết tên; trang phục tải xong thì gửi lại */
    var fit = function(){ return !!(window.I8_OUTFIT && I8_OUTFIT.ready && I8_OUTFIT.ready()); }; wait(fit, 20000).then(function(){ O = O || window.I8_OUTFIT || null; soon(); });
    return wait(fit, 1500).then(function(){
      O = O || window.I8_OUTFIT || null; RM = LINE; if(!RM) return;
      if(window.I8_PKINV) I8_PKINV({ room: RM, open: pk3d, ding: function(){ try{ I8_SND.sfx('coin'); }catch(e){} },
        busy: function(){ if(document.querySelector('.xm')) return 'exam'; var n = window.I8_NHE, k = n && n.on ? n.pkBusy() : inst && inst.pkBusy ? inst.pkBusy() : 0; return k === 2 ? 'pk' : k ? 'busy' : ''; },
        cap: function(){ var X = window.I8_PKX; return !own && X && X.ready() ? Math.min(50, X.bal()) : 0; },
        why: function(){ var X = window.I8_PKX; return own ? 'Thầy đấu thì không tính XP.' : !X || !X.ready() ? '' : 'Em còn ' + X.bal() + ' XP nên chưa cược được mức này.'; } });
      if(RM.onPeers) RM.onPeers(peersIn); if(RM.onConnection) RM.onConnection(function(c){ if(c) beat(true); });
      beat(); setInterval(beat, 4000); window.addEventListener('i8:name', function(){ var n = String(window.I8_MYNAME || '').trim(); if(n && inst && inst.rename) inst.rename(n); }); ['i8:outfit', 'i8:av', 'i8:name', 'i8:roomdata', 'i8:kho-ex', 'i8:kho-close', 'hashchange'].forEach(function(k){ window.addEventListener(k, soon); }); if(window.I8_GATE) I8_GATE.on(soon);
      document.addEventListener('visibilitychange', seen); window.addEventListener('pagehide', gone); window.addEventListener('pageshow', function(){ if(off && !document.hidden){ off = false; beat(true); } });
    });
  }).catch(function(){});
  function alertBox(t){ var b = document.createElement('div'); b.setAttribute('role', 'alert'); b.textContent = t; b.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#8f1d2c;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:14px;z-index:99999;max-width:90vw'; document.body.appendChild(b); setTimeout(function(){ b.remove(); }, 5000); }
  var st = document.createElement('style'); st.textContent = 'html.c3d-on{overflow:hidden}html.c3d-on body>*:not(#c3dHost):not(#cnHost):not(.cn-bar):not(.qs):not(.mg-ov):not(.gate):not(.thu-ov):not(.fs-ov):not(.tv-ov):not(.kho-ov):not(.kq-ov):not(.hn-p):not(.hn-o):not(.qs-toast):not(.pk-inv):not(.w3-ov):not(.dv-ov):not(.vs-panel):not(.ach-modal):not(.nt-ov):not(.nt-panel):not(.fb-toast):not(.fb-panel):not(.w3-esc):not(#rv){visibility:hidden!important}html.c3d-on .fs-ov,html.c3d-on .tv-ov,html.c3d-on .qs-toast{z-index:2147483100!important}html.c3d-on .qs-toast{bottom:auto;top:84px}@media(orientation:portrait){html.c3d-on .qs-toast{top:142px;width:max-content;max-width:calc(100vw - 32px)}}'
    + '.c3d-door{position:relative;display:block;width:100%;padding:0;border:0;border-radius:18px;overflow:hidden;cursor:pointer;background:#b3202c;min-height:260px}.c3d-door img{display:block;width:100%;height:clamp(260px,44vw,520px);object-fit:cover}.c3d-door span{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:50px 20px 18px;background:linear-gradient(#0000,#1a0a10d9);color:#fff;text-align:left}.c3d-door b{font-size:26px;line-height:1.15}.c3d-door b{flex:none}.c3d-who{flex:1;min-width:0;font-style:normal;font-weight:700;font-size:15px;line-height:1.3;color:#ffe3a6;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}@media(max-width:560px){.c3d-door span{flex-wrap:wrap}.c3d-who{order:3;flex-basis:100%}}.c3d-door i{font-style:normal;font-weight:800;font-size:18px;background:#ffc53d;color:#2b2440;border-radius:14px;padding:12px 22px;white-space:nowrap}.c3d-door:focus-visible{outline:4px solid #ffc53d;outline-offset:3px}'
    + '#viewRoom .rm-window,#viewRoom .rm-plant{display:none!important}.c3d-wait{position:fixed;inset:0;z-index:99000;display:grid;place-content:center;text-align:center;background:#b3202c;color:#fff;font:700 18px system-ui,sans-serif}.c3d-wait[hidden]{display:none}.c3d-wait b{font-size:40px;line-height:1.1}'
    + '.fs-pv canvas,.fs-th canvas,.hl-av,.dp-av canvas,.wd-c canvas,#qWard canvas{image-rendering:auto!important}'; document.head.appendChild(st);
  room.addEventListener('click', function(e){ if(location.hash === '#room'){ e.preventDefault(); open(); } });
  function enter(){ if(location.hash === '#room') open(); else if(inst){ inst.hide(); document.documentElement.classList.remove('c3d-on'); } }
  window.addEventListener('hashchange', enter); if(location.hash === '#room') setTimeout(enter, 600);
})();
