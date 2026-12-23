/* ---------- Hải đăng: thư học sinh gửi Thầy Long, ghi tên hay không tùy em ----------
   Cảnh 3D nằm ở js/class3d-beacon.js; tệp này là tờ giấy viết thư (học sinh) và hộp thư (Thầy), mở được cả khi máy không chạy 3D.
   Nền tảng không cho đặt một bộ dữ liệu mà ai cũng gửi vào được nhưng chỉ Thầy đọc được. Vì vậy thư được khóa ngay trên máy em bằng khóa công khai của Thầy
   (RSA-OAEP + AES-GCM), bạn khác có mở kho dữ liệu ra cũng chỉ thấy chuỗi mã. Khóa riêng nằm trong 'thuR', chỉ Thầy đọc được; trình duyệt của Thầy tự tạo ở lần mở đầu tiên.
   Bộ dữ liệu: 'thu' (thư đã khóa), 'thuK' (khóa công khai), 'thuR' (khóa riêng), 'thuTL' (lời Thầy viết cho cả lớp).
   Khi đăng lên web lớp phải khai quyền: {path:"thu",read:"interact",write:"interact"}, {path:"thuK",read:"view",write:"owner"}, {path:"thuR",read:"owner",write:"owner"}, {path:"thuTL",read:"view",write:"owner"}.
   Thư không ghi tên thì không lưu tên, không lưu mã học sinh, chỉ lưu ngày chứ không lưu giờ, và mã của lá thư là số ngẫu nhiên. */
(function(){
  var MOOD = [
    { k: 'vui', n: 'Vui', c: '#ffc53d', m: 'M8 14.500c1.200 2 6.800 2 8 0', e: 'M8.500 9.800v.2M15.500 9.800v.2' },
    { k: 'on', n: 'Bình thường', c: '#4fc3a1', m: 'M8.500 15h7', e: 'M8.500 9.800v.2M15.500 9.800v.2' },
    { k: 'met', n: 'Mệt', c: '#a99be8', m: 'M9 15.500c1-.8 5-.8 6 0', e: 'M7.300 10.200h2.600M14.100 10.200h2.600' },
    { k: 'lo', n: 'Lo', c: '#5fb0f0', m: 'M8.500 15.500c.9-1 1.700-1 2.300 0s1.600 1 2.400 0 1.600-1 2.300 0', e: 'M8.500 10v.2M15.500 10v.2M7.200 7.900l2.200-.8M16.800 7.900l-2.200-.8' },
    { k: 'buon', n: 'Buồn', c: '#6d8fe0', m: 'M8.500 16.200c1.200-1.900 5.800-1.900 7 0', e: 'M8.500 10v.2M15.500 10v.2M7.200 8.300l2.200-.9M16.800 8.300l-2.200-.9' },
    { k: 'buc', n: 'Bực', c: '#ff7d5c', m: 'M9 16c1-1.200 5-1.200 6 0', e: 'M8.700 10.400v.2M15.300 10.400v.2M7.200 7.600l2.500 1.200M16.800 7.600l-2.500 1.200' }
  ];
  var TOPIC = ['Trang web', 'Học với Thầy', 'Bạn bè', 'Chuyện của em'];
  var ASK = ['Phần nào trên web em thích nhất?', 'Có chỗ nào trên web làm em thấy rối không?', 'Tuần này học tiếng Anh em thấy sao?', 'Có bài nào em thấy khó mà chưa dám hỏi?', 'Em muốn Thầy thêm gì vào lớp mình?', 'Điều gì làm em vui khi học ở đây?', 'Nếu được đổi một thứ trong lớp, em đổi gì?', 'Em mong Thầy hiểu điều gì về em?'];
  var NK = 'i8-thu-n', MAX = 3000, B = document.body, au = null, own = false, ov = null, onL = [], draft = { m: '', t: '', x: '', s: false }, inbox = [], board = [];
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function put(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }
  function p2(n){ return String(n).padStart(2, '0'); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function dmy(s){ var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
  function rid(){ var a = new Uint8Array(15); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function(v, i){ a[i] = Math.random() * 256; }); return [].map.call(a, function(v){ return p2((v % 36).toString(36)).slice(-1) + (v >> 5).toString(36); }).join(''); }
  function mood(k){ return MOOD.filter(function(m){ return m.k === k; })[0] || null; }
  function face(m, s){ return '<svg viewBox="0 0 24 24" width="' + (s || 34) + '" height="' + (s || 34) + '" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="' + m.c + '"/><path d="' + m.e + '" fill="none" stroke="#2b2440" stroke-width="2.100" stroke-linecap="round"/><path d="' + m.m + '" fill="none" stroke="#2b2440" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function fire(){ onL.forEach(function(f){ try{ f(); }catch(e){} }); }
  function myName(){ return String(window.I8_MYNAME || '').trim(); }
  function sent(){ return +(get(NK) || 0) || 0; }

  /* ================= Khóa thư ================= */
  var C = window.crypto && crypto.subtle, OA = { name: 'RSA-OAEP', hash: 'SHA-256' }, PUB = null, PRV = null, OPEN = {};
  function b64(u){ var s = '', i; u = new Uint8Array(u); for(i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }
  function un64(s){ s = atob(s); var u = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function has(s){ return !!(s && (typeof s.exists === 'function' ? s.exists() : s.exists)); }
  function seal(o){ var iv = crypto.getRandomValues(new Uint8Array(12)); return C.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']).then(function(k){ return Promise.all([C.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(o))), C.exportKey('raw', k)]); }).then(function(r){ return C.encrypt({ name: 'RSA-OAEP' }, PUB.key, r[1]).then(function(w){ return { v: 1, k: PUB.id, w: b64(w), i: b64(iv), c: b64(r[0]), d: today() }; }); }); }
  function unseal(x){ return C.decrypt({ name: 'RSA-OAEP' }, PRV.key, un64(x.w)).then(function(r){ return C.importKey('raw', r, 'AES-GCM', false, ['decrypt']); }).then(function(k){ return C.decrypt({ name: 'AES-GCM', iv: un64(x.i) }, k, un64(x.c)); }).then(function(u){ return JSON.parse(new TextDecoder().decode(u)); }); }
  /* khóa công khai: học sinh nào cũng đọc được, dùng để khóa thư */
  function pub(){ if(PUB) return Promise.resolve(PUB); if(!C) return Promise.reject(new Error('subtle')); return Promise.resolve(au.db.collection('thuK').doc('pub').get()).then(function(s){ if(!has(s)) throw new Error('nokey'); var x = s.data(); return C.importKey('jwk', JSON.parse(x.j), OA, false, ['encrypt']).then(function(k){ return PUB = { id: x.id, key: k }; }); }); }
  /* máy của Thầy: chưa có cặp khóa thì tạo, có rồi thì lấy khóa riêng ra để đọc thư */
  function keys(){
    var R = au.db.collection('thuR').doc('priv'), P = au.db.collection('thuK').doc('pub'); if(!C) return Promise.reject(new Error('subtle'));
    return Promise.resolve(R.get()).then(function(s){
      if(has(s) && s.data().j) return s.data(); if(s && s.metadata && s.metadata.fromCache) throw new Error('cache');
      return C.generateKey({ name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']).then(function(k){ return Promise.all([C.exportKey('jwk', k.publicKey), C.exportKey('jwk', k.privateKey)]); }).then(function(j){ var x = { id: rid(), j: JSON.stringify(j[1]), p: JSON.stringify(j[0]) }; return Promise.resolve(R.set(x)).then(function(){ return x; }); });
    }).then(function(x){ return Promise.resolve(P.get()).then(function(s){ if(!has(s) || s.data().id !== x.id) return P.set({ id: x.id, j: x.p }); }).then(function(){ return C.importKey('jwk', JSON.parse(x.j), OA, false, ['decrypt']); }).then(function(k){ return PRV = { id: x.id, key: k }; }); });
  }
  /* mở khóa từng lá, lá nào mở rồi thì nhớ lại */
  function letter(d){
    var x = d.data() || {}, o = { id: d.id, d: String(x.d || ''), r: x.r ? 1 : 0, m: '', t: '', x: '', n: '' }; if(OPEN[d.id]){ var q = OPEN[d.id]; o.m = q.m; o.t = q.t; o.x = q.x; o.n = q.n; return Promise.resolve(o); }
    return unseal(x).then(function(y){ OPEN[d.id] = y = { m: String(y.m || ''), t: String(y.t || ''), x: String(y.x || ''), n: String(y.n || '') }; o.m = y.m; o.t = y.t; o.x = y.x; o.n = y.n; return o; }, function(){ o.bad = 1; o.x = 'Lá thư này không mở được: nó khóa bằng một chìa khác.'; return o; });
  }

  function css(){
    if(document.getElementById('thuCss')) return; var s = el('style'); s.id = 'thuCss';
    s.textContent = '.thu-ov{position:fixed;inset:0;z-index:2147483150;pointer-events:none;font-family:"Baloo 2",system-ui,sans-serif;color:#2b2440;font-size:17px;line-height:1.4}.thu-ov.solo{background:linear-gradient(#16244f,#2c4a8c);pointer-events:auto}.thu-ov *{box-sizing:border-box}.thu-ov button{font:inherit;color:inherit;cursor:pointer;border:0;background:none}'
    + '.thu{pointer-events:auto;position:absolute;right:max(20px,env(safe-area-inset-right));top:20px;bottom:20px;width:min(500px,calc(100vw - 40px));display:flex;flex-direction:column;background:#fffaf0;border-radius:26px;box-shadow:0 10px 0 #0d173655,0 24px 60px #0d173680;overflow:hidden;animation:thuIn .34s cubic-bezier(.2,.9,.3,1.1)}@keyframes thuIn{from{transform:translateX(36px);opacity:0}}.solo .thu{right:auto;left:50%;transform:translateX(-50%);animation:none;width:min(620px,calc(100vw - 40px))}'
    + '.thu-h{display:flex;align-items:center;gap:10px;padding:14px 14px 8px 22px}.thu-h h2{margin:0;flex:1;font-size:25px;font-weight:800;line-height:1.15;color:#2b2440}.thu-h button{min-height:44px;border-radius:15px;padding:4px 16px;font-weight:800;background:#efe4cf}.thu-b{flex:1;overflow-y:auto;padding:0 22px 8px;overscroll-behavior:contain}.thu-b h3{margin:8px 0 6px;font-size:18px;font-weight:800;line-height:1.25;color:#2b2440}'
    + '.thu-m{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.thu-m button{display:grid;justify-items:center;align-content:start;gap:2px;padding:7px 2px 6px;border-radius:16px;font-size:14px;font-weight:700;line-height:1.15;min-height:74px;background:#f3ead8}.thu-m svg{width:38px;height:38px;transition:transform .18s}.thu-m .on{background:#2b2440;color:#fff}.thu-m .on svg{transform:scale(1.12)}.thu-t{display:flex;flex-wrap:wrap;gap:8px}.thu-t button{min-height:42px;border-radius:14px;padding:4px 11px;font-size:15.500px;background:#f3ead8;font-weight:700}.thu-t .on{background:#2b2440;color:#fff}'
    + '.thu-p{position:relative;margin-top:14px;border-radius:14px;background:#fffef8;box-shadow:inset 0 0 0 2px #e6d9bd}.thu-p textarea{display:block;width:100%;min-height:178px;resize:vertical;border:0;outline:0;border-radius:14px;padding:9px 18px 10px;background:repeating-linear-gradient(#0000 0 33px,#cfe0f3 33px 34px) local;font:400 21px/34px "Patrick Hand","Baloo 2",cursive;color:#28335f}.thu-p textarea::placeholder{color:#8b8fa8}.thu-p:focus-within{box-shadow:inset 0 0 0 3px #1f8f86}.thu-a{display:flex;align-items:center;gap:10px;margin:8px 0 0;font-size:16px;color:#5d5673;font-weight:600}.thu-a span{flex:1}.thu-a button{flex:none;min-height:40px;border-radius:13px;padding:4px 13px;background:#f3ead8;color:#2b2440;font-weight:700}'
    + '.thu-s{display:grid;grid-template-columns:1fr 1fr;gap:8px}.thu-s button{min-height:46px;border-radius:15px;padding:4px 12px;white-space:nowrap;font-weight:800;background:#f3ead8;overflow:hidden;text-overflow:ellipsis;line-height:1.2}.thu-s .on{background:#2b2440;color:#fff}.thu-f .thu-n{margin:7px 0 9px;font-size:15px;line-height:1.3;text-align:center}.thu-n{margin:8px 0 0;font-size:16px;color:#4d4766;text-wrap:pretty}.thu-f{padding:10px 22px 18px;position:relative;box-shadow:0 -10px 14px #fffaf0}.thu-go{width:100%;min-height:60px;border-radius:19px!important;background:#ffc53d!important;font-weight:800!important;font-size:21px!important;box-shadow:0 5px 0 #d99a14}.thu-go:active{transform:translateY(3px);box-shadow:0 2px 0 #d99a14}.thu-go:disabled{background:#e9e1d0!important;color:#857d97;box-shadow:none;cursor:default;transform:none}.thu-e{margin:0 0 8px;color:#b3202c;font-weight:700}.thu-w{margin:9px 0 0;font-size:15px;line-height:1.35;color:#5d5673;text-wrap:pretty}'
    + '.thu-ok{display:grid;justify-items:center;text-align:center;gap:8px;padding:34px 10px 20px}.thu-ok b{font-size:29px;font-weight:800;line-height:1.15;text-wrap:balance}.thu-ok p{margin:0;font-size:19px;max-width:24em;text-wrap:balance}.thu-ok svg{width:84px;height:84px}.thu-l{display:grid;gap:12px;padding:4px 0 10px}.thu-c{background:#fff;border-radius:18px;box-shadow:inset 0 0 0 2px #e6d9bd;padding:12px 16px}.thu-c.new{box-shadow:inset 0 0 0 3px #ffc53d}.thu-c header{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px;line-height:1.25}.thu-c header svg{flex:none;width:34px;height:34px}.thu-c header span{flex:1}.thu-c header small{display:block;font-size:14px;font-weight:600;color:#5d5673}.thu-c p{margin:8px 0 0;font:400 20px/1.45 "Patrick Hand","Baloo 2",cursive;white-space:pre-wrap;overflow-wrap:anywhere;color:#28335f}.thu-c footer{display:flex;gap:8px;margin-top:10px}.thu-c footer button,.thu-tb button{min-height:42px;border-radius:14px;padding:4px 16px;font-weight:800;background:#f3ead8}.thu-tb{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 12px}.thu-tb .on{background:#2b2440;color:#fff}'
    + '.thu-ov button:focus-visible{outline:3px solid #1f8f86;outline-offset:2px}@media(max-width:760px),(max-height:460px){.thu{left:0!important;right:0!important;top:auto;bottom:0;width:100%!important;height:min(74vh,680px);border-radius:26px 26px 0 0;transform:none!important}@keyframes thuIn{from{transform:translateY(40px);opacity:0}}.solo .thu{height:100%;border-radius:0}.thu-m{grid-template-columns:repeat(3,1fr)}.thu-m button{grid-template-columns:auto 1fr;justify-items:start;align-items:center;align-content:center;min-height:52px;padding:5px 8px;gap:8px;font-size:15px}.thu-m svg{width:32px;height:32px}.thu-h{padding:12px 12px 6px 18px}.thu-b,.thu-f{padding-inline:18px}.thu-p textarea{min-height:178px}}@media(max-height:460px){.thu{height:94vh}}@media(prefers-reduced-motion:reduce){.thu{animation:none}}';
    document.head.appendChild(s);
    if(!document.getElementById('c3dFont')){ var l = el('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
  }
  function sheet(title, o){
    if(ov) ov.shut(1); css(); var w = el('div', 'thu-ov' + (o.solo ? ' solo' : '')), s = el('section', 'thu'), h = el('div', 'thu-h'), t = el('h2', '', title), b = el('div', 'thu-b'), f = el('div', 'thu-f'), x = el('button', '', 'Đóng'); x.type = 'button';
    w.setAttribute('data-ugc', '1'); /* giữ nguyên tiếng Việt, không để bộ dịch trang đổi vài chữ lẻ */ t.id = 'thuT'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-labelledby', 'thuT'); h.appendChild(t); h.appendChild(x); s.appendChild(h); s.appendChild(b); s.appendChild(f); w.appendChild(s); B.appendChild(w);
    function key(e){ if(e.key === 'Escape'){ e.stopPropagation(); ov.shut(); } } w.addEventListener('keydown', function(e){ e.stopPropagation(); key(e); }); w.addEventListener('keyup', function(e){ e.stopPropagation(); }); document.addEventListener('keydown', key);
    x.addEventListener('click', function(){ ov.shut(); });
    ov = { w: w, s: s, h: h, t: t, b: b, f: f, x: x, o: o, shut: function(q){ document.removeEventListener('keydown', key); w.remove(); ov = null; if(!q && o.closed) o.closed(); } }; return ov;
  }

  /* ================= Học sinh viết ================= */
  function write(o){
    var v = sheet('Thư gửi Thầy Long', o), b = v.b, D = draft, mg = el('div', 'thu-m'), tg = el('div', 'thu-t'), pp = el('div', 'thu-p'), ta = el('textarea'), a = el('div', 'thu-a'), as = el('span'), ab = el('button', '', 'Câu khác'), sg = el('div', 'thu-s'), nt = el('p', 'thu-n'), er = el('p', 'thu-e'), go = el('button', 'thu-go', 'Thả thư xuống biển'), nm = myName(), ai = Math.random() * ASK.length | 0;
    if(board.length){ var tl = el('button', '', 'Thầy trả lời'); tl.type = 'button'; tl.addEventListener('click', function(){ reply(o); }); v.h.insertBefore(tl, v.x); }
    b.appendChild(el('h3', '', 'Hôm nay em thấy sao?')); b.appendChild(mg);
    MOOD.forEach(function(m){ var e = el('button'); e.type = 'button'; e.innerHTML = face(m, 38); e.appendChild(el('span', '', m.n)); e.addEventListener('click', function(){ D.m = D.m === m.k ? '' : m.k; paint(); if(o.mood) o.mood(D.m, D.m ? m.c : ''); }); e.k = m.k; mg.appendChild(e); });
    b.appendChild(el('h3', '', 'Em muốn nói về chuyện gì?')); b.appendChild(tg);
    TOPIC.forEach(function(t){ var e = el('button', '', t); e.type = 'button'; e.addEventListener('click', function(){ D.t = D.t === t ? '' : t; paint(); }); e.k = t; tg.appendChild(e); });
    ta.maxLength = MAX; ta.setAttribute('aria-label', 'Lời em muốn nói'); ta.placeholder = 'Thầy ơi, …'; ta.value = D.x; ta.addEventListener('input', function(){ D.x = ta.value; paint(); }); pp.appendChild(ta); b.appendChild(pp);
    as.textContent = ASK[ai]; ab.type = 'button'; ab.addEventListener('click', function(){ ai = (ai + 1) % ASK.length; as.textContent = ASK[ai]; }); a.appendChild(as); a.appendChild(ab); b.appendChild(a);
    [[false, 'Không ghi tên'], [true, nm ? 'Ghi tên ' + nm.split(/\s+/).slice(-1)[0] : 'Ghi tên em']].forEach(function(q){ var e = el('button', '', q[1]); e.type = 'button'; e.k = q[0]; e.addEventListener('click', function(){ D.s = q[0]; paint(); }); sg.appendChild(e); });
    b.appendChild(el('p', 'thu-w', 'Chuyện cần giúp gấp thì em ghi tên để Thầy biết là ai, hoặc gọi 111 (miễn phí, cả ngày lẫn đêm).'));
    er.hidden = true; er.setAttribute('role', 'alert'); go.type = 'button'; sg.setAttribute('role', 'group'); sg.setAttribute('aria-label', 'Em có muốn ghi tên không?'); v.f.appendChild(sg); v.f.appendChild(nt); v.f.appendChild(er); v.f.appendChild(go); go.addEventListener('click', send);
    function on(p, k){ [].forEach.call(p.children, function(e){ var y = e.k === k; e.classList.toggle('on', y); e.setAttribute('aria-pressed', y); }); }
    function paint(){ on(mg, D.m); on(tg, D.t); on(sg, D.s); nt.textContent = D.s ? 'Thư khóa kín, chỉ Thầy mở được và biết là của em.' : 'Thư khóa kín, chỉ Thầy mở được. Thầy chỉ thấy lời em viết và lúc thư tới.'; go.disabled = !(D.m || D.x.trim()); go.textContent = !D.x.trim() && D.m ? 'Chỉ gửi tâm trạng' : 'Thả thư xuống biển'; }
    var busy = false;
    function send(){
      if(busy) return; var x = D.x.trim(); if(!D.m && !x) return; er.hidden = true;
      if(own){ done(); return; }
      if(!au || !au.db || !au.canWrite){ er.textContent = 'Chưa gửi được vì em chưa đăng nhập. Lời em viết vẫn còn đây.'; er.hidden = false; return; }
      busy = true; go.disabled = true; go.textContent = 'Đang gửi…'; var d = { m: D.m, t: D.t, x: x, n: D.s ? nm || 'Học sinh' : '' }; if(D.s && au.myId) d.u = au.myId;
      var T = setTimeout(fail, 15000), over = false; function fail(e){ if(over) return; over = true; busy = false; clearTimeout(T); var w = e && e.message; er.textContent = w === 'nokey' ? 'Hộp thư chưa mở. Lời em viết vẫn còn đây, em thử lại sau nhé.' : w === 'subtle' ? 'Trình duyệt này không khóa thư được. Em mở web bằng Chrome hoặc Safari bản mới nhé.' : 'Chưa gửi được. Lời em viết vẫn còn đây, em kiểm tra mạng rồi bấm lại nhé.'; er.hidden = false; paint(); }
      pub().then(function(){ return seal(d); }).then(function(q){ return au.db.collection('thu').doc(rid()).set(q); }).then(function(){ if(over) return; over = true; clearTimeout(T); put(NK, sent() + 1); done(); }, fail);
    }
    function done(){
      var k = D.m; draft = { m: '', t: '', x: '', s: false }; busy = false; if(o.sent){ v.shut(1); o.sent(k, function(){ thanks(o, k); }); } else thanks(o, k); fire();
    }
    paint(); if(D.m && o.mood) o.mood(D.m, mood(D.m).c);
  }
  function thanks(o, k){
    var v = sheet('Thư gửi Thầy Long', o), q = el('div', 'thu-ok'), n = el('button', 'thu-go', 'Viết thêm lá nữa'); q.innerHTML = '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M8 66c9-8 18-8 27 0s18 8 27 0 18-8 27 0v18H8z" fill="#7fc4ee"/><g transform="rotate(-24 50 46)"><rect x="24" y="32" width="46" height="26" rx="11" fill="#bfe8dd" stroke="#2b2440" stroke-width="3"/><path d="M70 39h9v12h-9z" fill="#bfe8dd" stroke="#2b2440" stroke-width="3"/><path d="M79 41h8v8h-8z" fill="#c98a4c" stroke="#2b2440" stroke-width="3"/><path d="M34 39h25v12H34z" fill="#fffaf0" stroke="#2b2440" stroke-width="2.500"/></g></svg>';
    q.appendChild(el('b', '', own ? 'Học sinh sẽ thấy như thế này' : 'Thư đã tới tay Thầy')); q.appendChild(el('p', '', own ? 'Đây là bản Thầy xem thử nên không có thư nào được gửi đi.' : /buon|lo|buc|met/.test(k) ? 'Cảm ơn em đã kể. Em không phải ôm chuyện này một mình đâu.' : 'Cảm ơn em đã kể cho Thầy nghe.')); v.b.appendChild(q); n.type = 'button'; n.addEventListener('click', function(){ open(o); }); v.f.appendChild(n);
  }
  function reply(o){
    var v = sheet('Thầy Long trả lời', o), l = el('div', 'thu-l'), n = el('button', 'thu-go', 'Viết thư cho Thầy'); v.b.appendChild(el('p', 'thu-n', 'Lời Thầy viết cho cả lớp, sau khi đọc thư của các em.'));
    board.forEach(function(r){ var c = el('article', 'thu-c'), h = el('header'), s = el('span', '', 'Thầy Long'); s.appendChild(el('small', '', dmy(r.d))); h.appendChild(s); c.appendChild(h); c.appendChild(el('p', '', r.x)); l.appendChild(c); });
    if(!board.length) l.appendChild(el('p', 'thu-n', 'Chưa có lời nào.')); v.b.appendChild(l); n.type = 'button'; n.addEventListener('click', function(){ open(o); }); v.f.appendChild(n);
  }

  /* ================= Thầy đọc ================= */
  function read(o){
    var v = sheet('Hộp thư Hải đăng', o), tb = el('div', 'thu-tb'), l = el('div', 'thu-l'), tab = 'new', T = [['new', 'Thư mới'], ['old', 'Đã đọc'], ['tl', 'Trả lời cả lớp']]; v.b.appendChild(tb); v.b.appendChild(l); v.f.hidden = true;
    var ex = el('button', '', 'Xem như học sinh'); ex.type = 'button'; ex.addEventListener('click', function(){ write(o); }); v.h.insertBefore(ex, v.x);
    T.forEach(function(t){ var e = el('button'); e.type = 'button'; e.k = t[0]; e.addEventListener('click', function(){ tab = t[0]; paint(); v.b.scrollTop = 0; }); tb.appendChild(e); });
    function paint(){
      if(!ov || ov !== v) return; var N = inbox.filter(function(x){ return !x.r; }); [].forEach.call(tb.children, function(e, i){ e.textContent = T[i][1] + (i === 0 && N.length ? ' (' + N.length + ')' : ''); e.classList.toggle('on', e.k === tab); }); l.textContent = '';
      if(tab === 'tl'){ answer(); return; } var L = tab === 'new' ? N : inbox.filter(function(x){ return x.r; }); if(!L.length){ l.appendChild(el('p', 'thu-n', tab === 'new' ? 'Chưa có thư mới.' : 'Thư Thầy đã đọc sẽ nằm ở đây.')); return; }
      L.forEach(function(x){ var c = el('article', 'thu-c' + (x.r ? '' : ' new')), h = el('header'), m = mood(x.m), s = el('span', '', x.n || 'Không ghi tên'), f = el('footer'), k = el('button', '', x.r ? 'Đưa về thư mới' : 'Đánh dấu đã đọc'); if(m) h.innerHTML = face(m, 34); s.appendChild(el('small', '', [m ? m.n : '', x.t, dmy(x.d)].filter(Boolean).join(' · '))); h.appendChild(s); c.appendChild(h); if(x.x) c.appendChild(el('p', '', x.x)); k.type = 'button'; k.addEventListener('click', function(){ x.r = x.r ? 0 : 1; paint(); fire(); if(au && au.db) Promise.resolve(au.db.collection('thu').doc(x.id).update({ r: x.r })).catch(function(){}); }); f.appendChild(k); c.appendChild(f); l.appendChild(c); });
    }
    function answer(){
      var p = el('div', 'thu-p'), t = el('textarea'), g = el('button', 'thu-go', 'Ghim lên bảng cho cả lớp'), er = el('p', 'thu-e'); er.hidden = true; t.maxLength = MAX; t.placeholder = 'Thầy viết cho cả lớp…'; t.setAttribute('aria-label', 'Lời Thầy viết cho cả lớp'); p.appendChild(t); l.appendChild(el('p', 'thu-n', 'Thư không ghi tên thì không trả lời riêng được, nên Thầy viết ở đây cho cả lớp đọc.')); l.appendChild(p); l.appendChild(er); l.appendChild(g); g.type = 'button';
      g.addEventListener('click', function(){ var x = t.value.trim(); if(!x || !au || !au.db) return; g.disabled = true; Promise.resolve(au.db.collection('thuTL').doc(rid()).set({ x: x, d: today(), at: Date.now() })).then(function(){ t.value = ''; g.disabled = false; }, function(){ g.disabled = false; er.textContent = 'Chưa ghim được, Thầy thử lại nhé.'; er.hidden = false; }); });
      board.forEach(function(r){ var c = el('article', 'thu-c'), h = el('header'), s = el('span', '', 'Thầy viết'), f = el('footer'), k = el('button', '', 'Gỡ xuống'); s.appendChild(el('small', '', dmy(r.d))); h.appendChild(s); c.appendChild(h); c.appendChild(el('p', '', r.x)); k.type = 'button'; k.addEventListener('click', function(){ k.disabled = true; Promise.resolve(au.db.collection('thuTL').doc(r.id).delete()).catch(function(){ k.disabled = false; }); }); f.appendChild(k); c.appendChild(f); l.appendChild(c); });
    }
    v.paint = function(){ if(tab !== 'tl' || !l.querySelector('textarea') || !l.querySelector('textarea').value) paint(); }; paint();
  }
  function open(o){ o = o || {}; (own ? read : write)(o); }

  window.I8_THU = { open: open, write: write, close: function(){ if(ov) ov.shut(); }, isOpen: function(){ return !!ov; }, moods: MOOD, sent: sent, unread: function(){ return own ? inbox.filter(function(x){ return !x.r; }).length : 0; }, total: function(){ return own ? inbox.length : sent(); }, board: function(){ return board; }, on: function(f){ onL.push(f); } };
  if(window.CLS_AUTH) CLS_AUTH.then(function(a){
    au = a || {}; own = !!au.isOwner; if(!au.db) return;
    try{ au.db.collection('thuTL').orderBy('at', 'desc').limit(30).onSnapshot(function(s){ board = s.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, x: String(x.x || ''), d: String(x.d || '') }; }).filter(function(x){ return x.x; }); if(ov && ov.paint) ov.paint(); fire(); }, function(){}); }catch(e){}
    if(!au.isReal && !own){ pub().catch(function(){}); return; }
    keys().then(function(){ PUB = null; if(!own) return; au.db.collection('thu').orderBy('d', 'desc').limit(500).onSnapshot(function(s){ Promise.all(s.docs.map(letter)).then(function(L){ inbox = L; if(ov && ov.paint) ov.paint(); fire(); }); }, function(){}); }).catch(function(e){ console.warn('thư', e && e.message); });
  });
})();
