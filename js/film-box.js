/* ---------- Kho lưu của lớp: phim lồng tiếng, câu đã nói, trò đã chơi ----------
   Học sinh làm xong là tự lưu, không phải bấm gửi (Thầy chốt 24/12/2026). Trước khi thu giọng, rạp phim nói rõ là phim được lưu cho Thầy nghe.
   Học sinh không có trang nào để xem lại lịch sử; Thầy xem ở trang Lịch sử học sinh (js/lich-su.js).
   Không lưu video: phim được dựng lại trên máy Thầy, chỉ giọng của em là phải lưu. Giọng nén ADPCM 4 bit, 16 kHz (khoảng 8 KB mỗi giây).
     phim/{mã em}            {n tên, F:{<mã phim>:{f, r, nm, rn, at, d giây, k số khúc, z khu, nl số câu}}, T:{<mã phim>:{see lúc Thầy xem, t lời Thầy nhắn, at}}}
     phim/{mã em}/a/{mã}-{j} {x: base64, m: thông tin dựng phim (chỉ khúc 0)}
     phim/{mã em}.V          {<mã bài nói>: {t tên bài, s sao, b sao cao nhất, c số lần, mic số câu bằng micro, at, L: chuỗi JSON [[câu em nói, sao, micro, việc cần nói, số lần thử, mức gợi ý]…]}}; lời Thầy nhắn về bài nói nằm ở T.noi
     phim/{mã em}.G          chuỗi JSON [[phút (giờ máy / 60000), mã trò, đúng, tổng]…], mới nhất đứng đầu
   Quyền phải khai khi đăng: {path:"phim",read:"owner",write:"owner"}, {path:"phim/{self}",read:"interact",write:"interact"}: chỉ em đó và Thầy đọc được, bạn khác thì không.
   Mỗi máy chỉ mở một đường nghe (trang chỉ được 64 đường nghe cùng lúc). */
(function(){
  var SR = 16000, CH = 184000 /* 184 KB tiếng thành khoảng 245 KB chữ, vừa một mục dữ liệu (tối đa 256 KB) */, MAXF = 24, MAXG = 400, MAXS = 280 /* giây giọng của một em trong kho, khoảng 3 MB: kho của cả lớp chỉ có 100 MB, đầy là không ai lưu được bài nữa */, au = null, own = false, me = '', S = {}, on = [], err = 0, have = false;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function when(iso){ var d = new Date(iso), n = new Date(); if(isNaN(d)) return ''; var h = p2(d.getHours()) + ':' + p2(d.getMinutes()); return d.toDateString() === n.toDateString() ? 'lúc ' + h + ' hôm nay' : 'lúc ' + h + ', ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }
  function fire(){ on.forEach(function(f){ try{ f(); }catch(e){ console.error(e); } }); }
  function has(s){ return !!(s && (typeof s.exists === 'function' ? s.exists() : s.exists)); }

  /* ================= Nén giọng ================= */
  var ST = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767], IX = [-1,-1,-1,-1,2,4,6,8];
  function enc(p){
    var n = p.length + (p.length & 1), o = new Uint8Array(n / 2), v = 0, i = 0;
    for(var k = 0; k < n; k++){ var s = ST[i], d = (p[k] || 0) - v, c = 0, q = s >> 3; if(d < 0){ c = 8; d = -d; } if(d >= s){ c |= 4; d -= s; q += s; } s >>= 1; if(d >= s){ c |= 2; d -= s; q += s; } s >>= 1; if(d >= s){ c |= 1; q += s; } v = Math.max(-32768, Math.min(32767, c & 8 ? v - q : v + q)); i = Math.max(0, Math.min(88, i + IX[c & 7])); o[k >> 1] |= k & 1 ? c << 4 : c; }
    return o;
  }
  function dec(o){
    var n = o.length * 2, p = new Int16Array(n), v = 0, i = 0;
    for(var k = 0; k < n; k++){ var c = k & 1 ? o[k >> 1] >> 4 : o[k >> 1] & 15, s = ST[i], q = s >> 3; if(c & 4) q += s; if(c & 2) q += s >> 1; if(c & 1) q += s >> 2; v = Math.max(-32768, Math.min(32767, c & 8 ? v - q : v + q)); i = Math.max(0, Math.min(88, i + IX[c & 7])); p[k] = v; }
    return p;
  }
  /* đổi về 16 kHz, lọc bớt tần số cao để không bị rè. Hệ số lọc chỉ phụ thuộc phần lẻ của vị trí nên tính một lần rồi dùng lại: phim 2 phút không làm điện thoại đứng máy */
  var FW = {};
  function to16(p, sr){
    if(sr === SR) return p; var k = sr / SR, n = Math.floor(p.length / k), o = new Int16Array(n), fc = Math.min(1, 1 / k) * .94, H = 10, C = FW[sr] || (FW[sr] = {});
    function taps(f){ var w = new Float64Array(2 * H + 1), z = 0; for(var j = 0; j <= 2 * H; j++){ var t = j - H - f; if(Math.abs(t) > H) continue; w[j] = (t === 0 ? fc : Math.sin(Math.PI * t * fc) / (Math.PI * t)) * (.5 + .5 * Math.cos(Math.PI * t / H)); z += w[j]; } for(j = 0; j <= 2 * H; j++) w[j] /= z; return w; }
    for(var i = 0; i < n; i++){ var x = i * k, a = Math.floor(x + 1e-7), f = Math.max(0, x - a), q = Math.round(f * 1e4), w = C[q] || (C[q] = taps(f)), s = 0, b = a - H; for(var j = 0; j <= 2 * H; j++){ var m = b + j; if(m >= 0 && m < p.length) s += p[m] * w[j]; } o[i] = Math.max(-32768, Math.min(32767, s)); }
    return o;
  }
  function b64(u){ var s = ''; for(var i = 0; i < u.length; i += 8190) s += btoa(String.fromCharCode.apply(null, u.subarray(i, Math.min(u.length, i + 8190)))); return s; }
  function un64(s){ s = atob(s); var u = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }

  /* ================= Kho ================= */
  function doc(p){ var a = p.split('/'), id = a.pop(); return au.db.collection(a.join('/')).doc(id); }
  function pick(o, f){ var r = {}; Object.keys(o || {}).slice(0, 300).forEach(function(k){ var x = o[k]; if(x && typeof x === 'object' && /^[\w-]{1,60}$/.test(k)) r[k] = f(x); }); return r; }
  function games(g){ var L = []; try{ L = JSON.parse(g || '[]'); }catch(e){} return (Array.isArray(L) ? L : []).filter(function(q){ return Array.isArray(q) && +q[0] > 0 && q[1]; }).slice(0, MAXG).map(function(q){ return [+q[0], String(q[1]).slice(0, 60), +q[2] || 0, +q[3] || 0]; }); }
  function clean(x){ return { n: String(x && x.n || '').slice(0, 60),
    F: pick(x && x.F, function(f){ return { f: String(f.f || '').slice(0, 20), r: f.r === 'B' ? 'B' : 'A', nm: String(f.nm || 'Phim').slice(0, 60), rn: String(f.rn || '').slice(0, 30), at: String(f.at || ''), d: +f.d || 0, k: Math.max(1, Math.min(12, +f.k || 1)), z: f.z ? 1 : 0, nl: +f.nl || 0 }; }),
    T: pick(x && x.T, function(t){ return { see: String(t.see || ''), t: String(t.t || '').slice(0, 300), at: String(t.at || '') }; }),
    G: games(x && x.G),
    V: pick(x && x.V, function(v){ var L = []; try{ L = JSON.parse(v.L || '[]'); }catch(e){} return { t: String(v.t || 'Bài nói').slice(0, 80), s: +v.s || 0, b: +v.b || 0, c: +v.c || 1, mic: +v.mic || 0, at: String(v.at || ''), L: (Array.isArray(L) ? L : []).slice(0, 60).filter(Array.isArray).map(function(q){ return [String(q[0] || '').slice(0, 200), +q[1] || 0, q[2] ? 1 : 0, String(q[3] || '').slice(0, 120), +q[4] || 1, +q[5] || 0]; }) }; }) }; }
  function nameOf(u){ var n = ''; try{ n = window.I8_CLS_NAME ? I8_CLS_NAME(u) : ''; }catch(e){} return n && n !== u && n.indexOf('Học sinh chưa ghi tên') < 0 ? n : S[u] && S[u].n || (n !== u && n) || 'Học sinh'; }
  function mineF(){ return S[me] && S[me].F || {}; }
  /* ghi thêm vào mục của một em; mục chưa có thì tạo */
  function put(u, d){ var r = doc('phim/' + u); return Promise.resolve(r.get()).then(function(s){ return has(s) ? r.update(d) : r.set(Object.assign({ n: '', F: {}, T: {} }, d)); }); }
  function wipe(u, key, a, b){ for(var j = a; j < b; j++) Promise.resolve(doc('phim/' + u + '/a/' + key + '-' + j).delete()).catch(function(){}); }
  /* phim nào phải nhường chỗ cho phim sắp lưu. Phim mới nhất luôn được giữ; phim Thầy đã xem đi trước, rồi tới phim cũ nhất. Dòng lịch sử vẫn còn, chỉ giọng là không còn */
  function room(key, sec){
    var x = S[me] || { F: {}, T: {} }, K = Object.keys(x.F).filter(function(k){ return k !== key; }), n = K.length + 1, z = K.reduce(function(a, k){ return a + x.F[k].d; }, sec), out = [];
    function saw(k){ return x.T[k] && x.T[k].see >= x.F[k].at ? 0 : 1; }
    K.sort(function(a, b){ return saw(a) - saw(b) || (x.F[a].at < x.F[b].at ? -1 : 1); }).forEach(function(k){ if(z > MAXS || n > MAXF){ out.push(k); z -= x.F[k].d; n--; } });
    return out;
  }
  /* lưu một phim. P = [{i số câu, p Int16Array, sr, d, e}], m: thông tin dựng lại phim. Lần lượt từng phim một, để hai bản của cùng một phim không ghi xen vào nhau */
  var SQ = Promise.resolve();
  function known(c){ return have || err || c > 5 ? Promise.resolve() : new Promise(function(r){ setTimeout(r, 1200); }).then(function(){ return known((c | 0) + 1); }); }
  function send(key, f, P, m, prog){ var r = SQ.then(function(){ return known(0); }).then(function(){ return send1(key, f, P, m, prog); }); SQ = r.catch(function(){}); return r; }
  function send1(key, f, P, m, prog){
    if(!au || !au.db || !me) return Promise.reject(new Error('db')); var L = [], A = [], at = 0; key = key.replace(/[^\w-]/g, '');
    P.forEach(function(q){ var p = to16(q.p, q.sr); if(p.length & 1) p = p.subarray(0, p.length - 1); L.push([q.i, at, p.length, Math.round(p.length / SR * 1000) / 1000, q.e || '']); A.push(p); at += p.length; });
    var out = room(key, at / SR);
    var all = new Int16Array(at), o = 0; A.forEach(function(p){ all.set(p, o); o += p.length; }); var u = enc(all), k = Math.max(1, Math.ceil(u.length / CH)), old = mineF()[key], i = 0;
    m = Object.assign({}, m, { L: L, v: 1 });
    function next(){ if(i >= k) return Promise.resolve(); var j = i++; if(prog) prog(j / (k + 1)); var x = { x: b64(u.subarray(j * CH, (j + 1) * CH)) }; if(!j) x.m = JSON.stringify(m); return Promise.resolve(doc('phim/' + me + '/a/' + key + '-' + j).set(x)).then(next); }
    return next().then(function(){
      var x = S[me] || { n: '', F: {}, T: {} }, F = Object.assign({}, x.F), d = { n: String(window.I8_MYNAME || f.n || x.n || '').trim().slice(0, 60), F: {} };
      F[key] = d.F[key] = { f: f.f, r: f.r, nm: f.nm, rn: f.rn || '', z: f.z ? 1 : 0, at: new Date().toISOString(), d: Math.round(at / SR * 10) / 10, k: k, nl: P.length };
      var gone = out.filter(function(c){ return F[c]; }).map(function(c){ var n = F[c].k; d.F[c] = null; delete F[c]; return [c, n]; });
      return put(me, d).then(function(){ S[me] = { n: d.n, F: F, T: x.T, V: x.V || {}, G: x.G || [] }; if(old) wipe(me, key, k, old.k); gone.forEach(function(g){ wipe(me, g[0], 0, g[1]); }); if(prog) prog(1); fire(); return F[key]; });
    });
  }
  /* một bài luyện nói vừa xong: cất những câu em đã nói để Thầy xem. o = {t tên bài, s sao, mic, L: sổ các lượt nói} */
  function speech(key, o){
    if(!au || !au.db || !me || own) return Promise.resolve(); key = String(key).replace(/[^\w-]/g, '').slice(0, 60); var x = S[me] || clean({}), v = x.V[key] || {}, f = au.db && window.I8_MYNAME, L = (o.L || []).filter(function(l){ return l && l.k !== 'mic'; }).slice(0, 60);
    var q = { t: String(o.t || '').slice(0, 80), s: o.s | 0, b: Math.max(v.b | 0, o.s | 0), c: (v.c | 0) + 1, mic: o.mic | 0, at: new Date().toISOString(), L: JSON.stringify(L.map(function(l){ return [String(l.said || '').slice(0, 200), l.star | 0, l.mic ? 1 : 0, String(l.go || '').slice(0, 120), l.try | 0 || 1, l.hint | 0]; })) };
    var d = { n: String(f || x.n || '').trim().slice(0, 60), V: {} }; d.V[key] = q; var z = q.L.length; Object.keys(x.V).filter(function(k){ return k !== key; }).sort(function(a, b){ return x.V[a].at < x.V[b].at ? 1 : -1; }).forEach(function(k, i){ z += JSON.stringify(x.V[k].L).length + 200; if(i >= 39 || z > 120000){ d.V[k] = null; delete x.V[k]; } }); /* một mục dữ liệu chỉ chứa được 256 KB */
    return put(me, d).then(function(){ x.V[key] = clean({ V: d.V }).V[key]; S[me] = x; fire(); }).catch(function(){});
  }
  /* một màn vừa chơi xong: thêm một dòng vào lịch sử. Đợi đọc được sổ cũ rồi mới ghi, để không đè mất những dòng trước */
  var gq = [], gb = 0;
  function played(id, ok, n){ if(!au || !au.db || !me || own) return; gq.unshift([Math.floor(Date.now() / 60000), String(id).slice(0, 60), ok | 0, n | 0]); flush(); }
  function flush(){
    if(!gq.length || gb) return; if(!have){ gb = setTimeout(function(){ gb = 0; flush(); }, 3000); return; }
    var x = S[me] || (S[me] = clean({})), add = gq, G = add.concat(x.G).slice(0, MAXG); gq = []; gb = 1;
    put(me, { n: String(window.I8_MYNAME || x.n || '').trim().slice(0, 60), G: JSON.stringify(G) }).then(function(){ if(S[me]) S[me].G = G; gb = 0; flush(); }, function(){ gq = gq.concat(add); gb = setTimeout(function(){ gb = 0; flush(); }, 20000); });
  }
  window.addEventListener('i8:sysact', function(e){ var d = e.detail || {}; if(d.k === 'kho' && d.first !== false) played(d.id, d.ok, d.n); });
  /* bài Communication (GT:tuần:phần) và lớp 9 (G9:tuần:tên) tự báo tên đầy đủ */
  window.addEventListener('i8:his', function(e){ var d = e.detail || {}; if(d.id) played(d.id, d.ok, d.n); });
  window.addEventListener('i8:pkend', function(e){ var d = e.detail || {}; played('PK:' + d.r + ':' + String(d.on || '').slice(0, 40), d.r === 'w' ? 1 : 0, d.st); });
  /* mở lại một phim: K[số câu] = {p, d, e} */
  function open(u, key){
    var f = S[u] && S[u].F[key]; if(!f) return Promise.reject(new Error('none')); var J = []; for(var j = 0; j < f.k; j++) J.push(j);
    return Promise.all(J.map(function(j){ return Promise.resolve(doc('phim/' + u + '/a/' + key + '-' + j).get()); })).then(function(R){
      if(!R.every(has)) throw new Error('none'); var U = R.map(function(r){ return un64(r.data().x || ''); }), n = U.reduce(function(a, b){ return a + b.length; }, 0), all = new Uint8Array(n), o = 0; U.forEach(function(b){ all.set(b, o); o += b.length; });
      var p = dec(all), m = JSON.parse(R[0].data().m || '{}'), K = {}; (m.L || []).forEach(function(q){ K[+q[0]] = { p: p.subarray(+q[1], +q[1] + +q[2]), d: +q[3] || q[2] / SR, e: /^\d*$/.test(q[4] || '') ? q[4] || '' : '' }; });
      return { f: f, m: m, K: K, sr: SR };
    });
  }
  /* danh sách cho Thầy: mới nhất lên đầu */
  function list(){ var o = []; Object.keys(S).forEach(function(u){ Object.keys(S[u].F).forEach(function(k){ var f = S[u].F[k], t = S[u].T[k]; o.push(Object.assign({ u: u, key: k, n: nameOf(u), nw: !(t && t.see >= f.at), t: t && t.t || '' }, f)); }); }); return o.sort(function(a, b){ return a.at < b.at ? 1 : -1; }); }
  function note(u, k){ if(k == null){ k = u; u = me; } return S[u] && S[u].T[k] || null; }
  function mark(u, k, d){ var x = Object.assign({ see: '', t: '', at: '' }, note(u, k) || {}, d), T = {}; T[k] = x; if(S[u]) S[u].T[k] = x; fire(); return put(u, { T: T }); }
  function seen(u, k){ var f = S[u] && S[u].F[k], t = note(u, k); if(!own || !f || t && t.see >= f.at) return; mark(u, k, { see: new Date().toISOString() }).catch(function(){}); }
  function say(u, k, t){ var n = new Date().toISOString(); return mark(u, k, { t: String(t).slice(0, 300), at: n, see: n }); }
  function drop(u, k){ var x = S[u]; if(!x || !x.F[k]) return Promise.resolve(); var n = x.F[k].k, F = {}, T = {}; F[k] = T[k] = null; return put(u, { F: F, T: T }).then(function(){ delete x.F[k]; delete x.T[k]; wipe(u, k, 0, n); fire(); }); }
  function start(a){
    au = a || {}; own = !!au.isOwner; me = au.myId || ''; if(!au.db || !me) return;
    try{
      if(own) au.db.collection('phim').onSnapshot(function(q){ err = 0; have = true; var ids = {}; q.docs.forEach(function(d){ ids[d.id] = 1; S[d.id] = clean(d.data()); }); Object.keys(S).forEach(function(k){ if(!ids[k]) delete S[k]; }); fire(); }, function(){ err = 1; fire(); });
      else doc('phim/' + me).onSnapshot(function(s){ have = true; if(has(s)) S[me] = clean(s.data()); fire(); }, function(){ err = 1; fire(); });
    }catch(e){ err = 1; }
  }

  /* ================= Nghe nhanh, không cần mở rạp ================= */
  var ac = null, src = null, cur = null;
  function hush(){ if(src){ try{ src.onended = null; src.stop(); }catch(e){} src = null; } if(cur){ cur.textContent = 'Nghe giọng'; cur.classList.remove('on'); cur = null; } }
  function hear(u, k, b){
    if(cur === b){ hush(); return; } hush(); ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); cur = b; b.textContent = 'Đang tải…'; b.classList.add('on');
    open(u, k).then(function(R){
      if(cur !== b) return; var L = Object.keys(R.K).map(Number).sort(function(a, c){ return a - c; }).map(function(i){ return R.K[i].p; }).filter(function(p){ return p.length; }), G = Math.round(SR * .45), n = L.reduce(function(a, p){ return a + p.length + G; }, 0), f = ac.createBuffer(1, Math.max(1, n), SR), d = f.getChannelData(0), o = 0;
      L.forEach(function(p){ for(var i = 0; i < p.length; i++) d[o + i] = p[i] / 32768; o += p.length + G; }); src = ac.createBufferSource(); src.buffer = f; src.connect(ac.destination); src.onended = hush; src.start(); b.textContent = 'Dừng'; seen(u, k);
    }).catch(function(){ if(cur === b){ hush(); b.textContent = 'Chưa nghe được'; } });
  }

  /* ================= Lời Thầy nhắn: học sinh có chuông ================= */
  function play(u, k){ hush(); window.dispatchEvent(new CustomEvent('i8:play3d', { detail: { id: '@' + u + '/' + k } })); }
  on.push(function(){
    if(!window.I8_FBPUSH || own) return;
    I8_FBPUSH('film', Object.keys(mineF()).filter(function(k){ var t = note(k); return t && t.t; }).map(function(k){ var t = note(k), f = mineF()[k]; return { key: 'film-' + k, stamp: t.at, when: t.at, hd: 'Thầy nhắn em về bộ phim!', label: 'Phim ' + f.nm, what: 'lời nhắn', sub: t.t, run: function(){ location.hash = '#room'; } }; }).concat(function(){ var t = note('noi'); return t && t.t ? [{ key: 'film-noi', stamp: t.at, when: t.at, hd: 'Thầy nhắn em về bài luyện nói!', label: 'Bài luyện nói', what: 'lời nhắn', sub: t.t, run: function(){ location.hash = '#room'; } }] : []; }()));
  });
  function talks(){ return Object.keys(S).filter(function(u){ return Object.keys(S[u].V || {}).length; }).map(function(u){ var V = Object.keys(S[u].V).map(function(k){ return Object.assign({ k: k }, S[u].V[k]); }).sort(function(a, b){ return a.at < b.at ? 1 : -1; }), t = S[u].T.noi || {}; return { u: u, n: nameOf(u), V: V, at: V[0].at, nw: !(t.see >= V[0].at), t: t.t || '', q: V.reduce(function(a, v){ return a + v.L.length; }, 0), m: V.reduce(function(a, v){ return a + v.L.filter(function(l){ return l[2]; }).length; }, 0) }; }).sort(function(a, b){ return a.at < b.at ? 1 : -1; }); }
  function plays(){ return Object.keys(S).filter(function(u){ return (S[u].G || []).length; }).map(function(u){ return { u: u, n: nameOf(u), G: S[u].G }; }); }

  window.I8_PHIM = { SR: SR, enc: enc, dec: dec, to16: to16, send: send, open: open, mine: mineF, note: note, list: list, seen: seen, say: say, drop: drop, speech: speech, talks: talks, plays: plays, mark: mark, hush: hush, hear: hear, get state(){ return err ? 'err' : have ? 'ok' : 'wait'; }, when: when, name: nameOf, play: play, get owner(){ return own; }, get me(){ return me; }, get ok(){ return !!(au && au.db && me); }, on: function(f){ on.push(f); }, news: function(){ return own ? list().filter(function(x){ return x.nw; }) : []; } };
  Promise.resolve(window.CLS_AUTH || {}).then(function(a){ start(a); fire(); }).catch(function(){});
})();
