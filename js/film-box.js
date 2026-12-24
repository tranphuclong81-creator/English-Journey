/* ---------- Hộp phim: học sinh lồng tiếng xong bấm "Gửi Thầy Long xem", Thầy xem lại đúng phim đó bằng giọng của em ----------
   Không gửi video: phim được dựng lại trên máy Thầy, chỉ giọng của em là phải gửi. Giọng nén ADPCM 4 bit, 16 kHz (khoảng 8 KB mỗi giây), cất trong kho dữ liệu của lớp.
   Chỉ em đó và Thầy đọc được:
     phim/{mã em}            {n tên, F:{<mã phim>:{f, r, nm, rn, at, d giây, k số khúc, z khu, nl số câu}}, T:{<mã phim>:{see lúc Thầy xem, t lời Thầy nhắn, at}}}
     phim/{mã em}/a/{mã}-{j} {x: base64, m: thông tin dựng phim (chỉ khúc 0)}
   Quyền phải khai khi đăng: {path:"phim",read:"owner",write:"owner"}, {path:"phim/{self}",read:"interact",write:"interact"}.
   Mỗi máy chỉ mở một đường nghe (trang chỉ được 64 đường nghe cùng lúc).
   Dùng trong: rạp phim 3D (js/class3d-film.js qua A.play.films), trang Chấm Speaking, chuông báo bài mới. */
(function(){
  var SR = 16000, CH = 184000 /* 184 KB tiếng thành khoảng 245 KB chữ, vừa một mục dữ liệu (tối đa 256 KB) */, MAXF = 24, au = null, own = false, me = '', S = {}, on = [], err = 0, have = false;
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
  /* đổi về 16 kHz, lọc bớt tần số cao để không bị rè */
  function to16(p, sr){
    if(sr === SR) return p; var k = sr / SR, n = Math.floor(p.length / k), o = new Int16Array(n), fc = Math.min(1, 1 / k) * .94, H = 10;
    for(var i = 0; i < n; i++){ var x = i * k, a = Math.ceil(x - H), b = Math.floor(x + H), s = 0, w = 0; for(var j = a; j <= b; j++){ var t = j - x, z = t === 0 ? fc : Math.sin(Math.PI * t * fc) / (Math.PI * t), g = z * (.5 + .5 * Math.cos(Math.PI * t / H)); w += g; if(j >= 0 && j < p.length) s += p[j] * g; } o[i] = Math.max(-32768, Math.min(32767, s / w)); }
    return o;
  }
  function b64(u){ var s = ''; for(var i = 0; i < u.length; i += 8190) s += btoa(String.fromCharCode.apply(null, u.subarray(i, Math.min(u.length, i + 8190)))); return s; }
  function un64(s){ s = atob(s); var u = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }

  /* ================= Kho ================= */
  function doc(p){ var a = p.split('/'), id = a.pop(); return au.db.collection(a.join('/')).doc(id); }
  function pick(o, f){ var r = {}; Object.keys(o || {}).slice(0, 300).forEach(function(k){ var x = o[k]; if(x && typeof x === 'object' && /^[\w-]{1,60}$/.test(k)) r[k] = f(x); }); return r; }
  function clean(x){ return { n: String(x && x.n || '').slice(0, 60),
    F: pick(x && x.F, function(f){ return { f: String(f.f || '').slice(0, 20), r: f.r === 'B' ? 'B' : 'A', nm: String(f.nm || 'Phim').slice(0, 60), rn: String(f.rn || '').slice(0, 30), at: String(f.at || ''), d: +f.d || 0, k: Math.max(1, Math.min(12, +f.k || 1)), z: f.z ? 1 : 0, nl: +f.nl || 0 }; }),
    T: pick(x && x.T, function(t){ return { see: String(t.see || ''), t: String(t.t || '').slice(0, 300), at: String(t.at || '') }; }) }; }
  function nameOf(u){ var n = ''; try{ n = window.I8_CLS_NAME ? I8_CLS_NAME(u) : ''; }catch(e){} return n && n !== u && n.indexOf('Học sinh chưa ghi tên') < 0 ? n : S[u] && S[u].n || (n !== u && n) || 'Học sinh'; }
  function mineF(){ return S[me] && S[me].F || {}; }
  /* ghi thêm vào mục của một em; mục chưa có thì tạo */
  function put(u, d){ var r = doc('phim/' + u); return Promise.resolve(r.get()).then(function(s){ return has(s) ? r.update(d) : r.set(Object.assign({ n: '', F: {}, T: {} }, d)); }); }
  function wipe(u, key, a, b){ for(var j = a; j < b; j++) Promise.resolve(doc('phim/' + u + '/a/' + key + '-' + j).delete()).catch(function(){}); }
  /* gửi một phim. P = [{i số câu, p Int16Array, sr, d, e}], m: thông tin dựng lại phim */
  function send(key, f, P, m, prog){
    if(!au || !au.db || !me) return Promise.reject(new Error('db')); var L = [], A = [], at = 0; key = key.replace(/[^\w-]/g, '');
    P.forEach(function(q){ var p = to16(q.p, q.sr); if(p.length & 1) p = p.subarray(0, p.length - 1); L.push([q.i, at, p.length, Math.round(p.length / SR * 1000) / 1000, q.e || '']); A.push(p); at += p.length; });
    var all = new Int16Array(at), o = 0; A.forEach(function(p){ all.set(p, o); o += p.length; }); var u = enc(all), k = Math.max(1, Math.ceil(u.length / CH)), old = mineF()[key], i = 0;
    m = Object.assign({}, m, { L: L, v: 1 });
    function next(){ if(i >= k) return Promise.resolve(); var j = i++; if(prog) prog(j / (k + 1)); var x = { x: b64(u.subarray(j * CH, (j + 1) * CH)) }; if(!j) x.m = JSON.stringify(m); return Promise.resolve(doc('phim/' + me + '/a/' + key + '-' + j).set(x)).then(next); }
    return next().then(function(){
      var x = S[me] || { n: '', F: {}, T: {} }, F = Object.assign({}, x.F), d = { n: String(window.I8_MYNAME || f.n || x.n || '').trim().slice(0, 60), F: {} };
      F[key] = d.F[key] = { f: f.f, r: f.r, nm: f.nm, rn: f.rn || '', z: f.z ? 1 : 0, at: new Date().toISOString(), d: Math.round(at / SR * 10) / 10, k: k, nl: P.length };
      var cut = Object.keys(F).sort(function(a, b){ return F[a].at < F[b].at ? 1 : -1; }).slice(MAXF), gone = cut.map(function(c){ var n = F[c].k; d.F[c] = null; delete F[c]; return [c, n]; });
      return put(me, d).then(function(){ S[me] = { n: d.n, F: F, T: x.T }; if(old) wipe(me, key, k, old.k); gone.forEach(function(g){ wipe(me, g[0], 0, g[1]); }); if(prog) prog(1); fire(); return F[key]; });
    });
  }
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

  /* ================= Chuông báo và thẻ trong trang Chấm Speaking ================= */
  function play(u, k){ hush(); window.dispatchEvent(new CustomEvent('i8:play3d', { detail: { id: '@' + u + '/' + k } })); }
  on.push(function(){
    if(!window.I8_FBPUSH) return;
    if(own) I8_FBPUSH('teacher-film', list().slice(0, 20).map(function(x){ return { key: 'film-' + x.u + '-' + x.key, stamp: x.at, seen: x.nw ? '' : x.at, when: x.at, hd: 'Có phim mới!', label: x.n + ' gửi phim ' + x.nm, sub: (x.rn ? 'Vai ' + x.rn + ', ' : '') + when(x.at), run: function(){ play(x.u, x.key); } }; }));
    else I8_FBPUSH('film', Object.keys(mineF()).filter(function(k){ var t = note(k); return t && t.t; }).map(function(k){ var t = note(k), f = mineF()[k]; return { key: 'film-' + k, stamp: t.at, when: t.at, hd: 'Thầy nhắn em về bộ phim!', label: 'Phim ' + f.nm, what: 'lời nhắn', sub: t.t, run: function(){ play(me, k); } }; }));
  });
  var card = null, sig = '';
  function draw(){
    var v = document.getElementById('viewSpk'); if(!own || !v) return; if(!card){ card = el('section', 'cls-panel phb'); card.setAttribute('data-ugc', '1'); v.insertBefore(card, document.getElementById('spkHost')); css(); }
    var L = list(), nw = L.filter(function(x){ return x.nw; }), s = JSON.stringify(L) + err + have; if(s === sig) return; sig = s; hush();
    var hd = el('div', 'cls-ph'); card.textContent = ''; hd.appendChild(el('h3', '', 'Phim học sinh lồng tiếng')); if(nw.length){ var a = el('button', 'phb-go', nw.length > 1 ? 'Xem ' + nw.length + ' phim mới' : 'Xem phim mới'); a.type = 'button'; a.addEventListener('click', function(){ var z = nw[nw.length - 1]; play(z.u, z.key); }); hd.appendChild(a); } card.appendChild(hd);
    if(!L.length){ card.appendChild(el('p', 'phb-e', err ? 'Chưa tải được danh sách phim. Thầy thử tải lại trang.' : 'Chưa có phim nào. Học sinh lồng tiếng xong trong rạp phim rồi bấm "Gửi Thầy Long xem" là phim hiện ở đây.')); return; }
    var g = el('div', 'phb-l'); L.slice(0, 80).forEach(function(x){ var r = el('div', 'phb-r' + (x.nw ? ' nw' : '')), t = el('span'), b = el('button', '', 'Xem phim'), h = el('button', 'alt', 'Nghe giọng'); t.appendChild(el('b', '', x.n)); t.appendChild(el('span', '', x.nm + (x.rn ? ', vai ' + x.rn : ''))); t.appendChild(el('i', '', (x.nw ? 'Mới, ' : '') + when(x.at) + (x.t ? ', đã nhắn: ' + x.t : ''))); b.type = h.type = 'button'; b.addEventListener('click', function(){ play(x.u, x.key); }); h.addEventListener('click', function(){ hear(x.u, x.key, h); }); r.appendChild(t); r.appendChild(b); r.appendChild(h); g.appendChild(r); }); card.appendChild(g);
  }
  function css(){ var s = el('style'); s.textContent = '.phb{margin-bottom:18px}.phb button{border:0;border-radius:12px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer;background:#b3202c;color:#fff}.phb button.alt{background:none;color:inherit;box-shadow:inset 0 0 0 1.5px currentColor}.phb button.alt.on{background:#1f7a4d;color:#fff;box-shadow:none}.phb-e{margin:6px 0 2px;line-height:1.5}.phb-l{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,430px),1fr));margin-top:10px}.phb-r{display:flex;align-items:center;gap:8px;border:1px solid #0002;border-radius:14px;padding:10px 12px}.phb-r>span{flex:1;min-width:0;display:grid;line-height:1.35}.phb-r i{font-style:normal;font-size:14px;opacity:.78}.phb-r.nw{border:2px solid #b3202c}.phb-r.nw i{color:#b3202c;opacity:1;font-weight:700}html.dk .phb-r{border-color:#fff3}html.dk .phb-r.nw{border-color:#ff8a8f}html.dk .phb-r.nw i{color:#ff8a8f}@media(max-width:520px){.phb-r{flex-wrap:wrap}.phb-r>span{flex-basis:100%}.phb-r button{flex:1}}'; document.head.appendChild(s); }
  on.push(draw); window.addEventListener('hashchange', function(){ if(own && location.hash === '#speakcheck'){ sig = ''; draw(); } }); /* tên học sinh có thể tới sau danh sách phim */

  window.I8_PHIM = { SR: SR, enc: enc, dec: dec, to16: to16, send: send, open: open, mine: mineF, note: note, list: list, seen: seen, say: say, drop: drop, when: when, name: nameOf, play: play, get owner(){ return own; }, get me(){ return me; }, get ok(){ return !!(au && au.db && me); }, on: function(f){ on.push(f); }, news: function(){ return own ? list().filter(function(x){ return x.nw; }) : []; } };
  Promise.resolve(window.CLS_AUTH || {}).then(function(a){ start(a); draw(); }).catch(function(){});
})();
