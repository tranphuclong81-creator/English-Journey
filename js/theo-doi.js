/* ---------- Bộ ghi: học sinh vào phần nào, mấy lần, mấy phút, làm xong gì, thích bài nào ----------
   Thầy chốt 25/12/2026: "mình phải track từng cái, có hệ thống, dễ nhìn". Học sinh không phải bấm gì.
   Chỉ ghi: tên phần (mã trong I8_TK.CN, js/thong-ke.js), số lượt, số giây đang thật sự dùng, số lần làm xong, lượt Thích.
   Không ghi: tin nhắn, câu trả lời, thứ gõ trên bàn phím. Tab ẩn hoặc 2 phút không chạm gì thì ngừng đếm.
   Lưu ở dung/{mã học sinh}, chỉ học sinh đó và Thầy đọc được:
     {v, n tên, z khu, at, d: {ngày: {phần: [lượt, giây, lần xong]}}, b: {thứ Hai: {mã bài: [lượt, giây, lần xong, điểm cao nhất %, tên]}},
      h: {mã bài: [ngày bấm Thích, tên]}, bt: {tuần: [xong, tổng]}, nb: {thứ Hai: số bài tuần nộp trong tuần đó}, g: {thứ Hai: giây học}, k: mã lần gửi cuối}
   Quyền phải khai khi đăng: {path:"dung",read:"owner",write:"owner"}, {path:"dung/{self}",read:"interact",write:"interact"}.
   Dùng hai máy cùng lúc vẫn đúng: mỗi máy chỉ gửi phần mới đếm, cộng vào số đang có trên kho. */
(function(){
  'use strict';
  var TICK = 5000, IDLE = 120000, GUI = 150000, GIU = 75 /* ngày */, db = null, me = '', on = false, S = null, busy = false, last = Date.now(), inter = Date.now(), cur = '', bai = '', since = {}, tag = 'i8-dung-' + Math.random().toString(36).slice(2, 8), Q = {}, T = null, sent = 0;
  function p2(n){ return String(n).padStart(2, '0'); }
  function ngay(d){ return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function hom(){ return ngay(new Date()); }
  function hai(t){ var d = t ? new Date(t + 'T12:00:00') : new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ngay(d); }
  function lui(n){ var d = new Date(); d.setDate(d.getDate() - n); return ngay(d); }
  function ob(x){ return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function num(x){ x = Math.round(+x || 0); return x > 0 ? x : 0; }

  /* cộng phần mới vào số cũ */
  function cong(a, b){
    a = { d: ob(a.d), b: ob(a.b), h: ob(a.h) }; b = ob(b);
    Object.keys(ob(b.d)).forEach(function(k){ var x = a.d[k] = ob(a.d[k]), y = ob(b.d[k]); Object.keys(y).forEach(function(f){ var o = x[f] || [0, 0, 0], n = y[f] || []; x[f] = [num(o[0]) + num(n[0]), num(o[1]) + num(n[1]), num(o[2]) + num(n[2])]; }); });
    Object.keys(ob(b.b)).forEach(function(k){ var x = a.b[k] = ob(a.b[k]), y = ob(b.b[k]); Object.keys(y).forEach(function(f){ var o = x[f] || [0, 0, 0, 0, ''], n = y[f] || []; x[f] = [num(o[0]) + num(n[0]), num(o[1]) + num(n[1]), num(o[2]) + num(n[2]), Math.max(num(o[3]), num(n[3])), String(n[4] || o[4] || '').slice(0, 60)]; }); });
    Object.keys(ob(b.h)).forEach(function(k){ if(b.h[k]) a.h[k] = b.h[k]; else a.h[k] = 0; }); return a;
  }
  function giu(){ try{ localStorage.setItem(tag, JSON.stringify({ q: Q, t: T, u: me, hb: Date.now() })); }catch(e){} }
  /* phần chưa kịp gửi của lần trước (đóng trang giữa chừng): nhận lại, nhưng đừng cộng hai lần nếu kho đã nhận rồi */
  function nhat(k){
    var L = []; try{ for(var i = 0; i < localStorage.length; i++){ var n = localStorage.key(i); if(n && n.indexOf('i8-dung-') === 0 && n !== tag) L.push(n); } }catch(e){}
    L.forEach(function(n){ try{ var x = JSON.parse(localStorage.getItem(n) || 'null'); if(x && x.u === me && Date.now() - (+x.hb || 0) < 30000) return; localStorage.removeItem(n); if(!x || x.u && x.u !== me) return; Q = cong(Q, ob(x.q)); if(x.t && x.t.k !== k) Q = cong(Q, ob(x.t)); }catch(e){} });
  }
  function f(id, n, s, x){ var d = hom(), D = Q.d || (Q.d = {}), k = D[d] || (D[d] = {}), o = k[id] || (k[id] = [0, 0, 0]); o[0] += n; o[1] += s; o[2] += x; }
  function g(id, ten, n, s, x, p){ if(!id) return; var w = hai(), B = Q.b || (Q.b = {}), k = B[w] || (B[w] = {}), o = k[id] || (k[id] = [0, 0, 0, 0, '']); o[0] += n; o[1] += s; o[2] += x; if(p > o[3]) o[3] = p; if(ten) o[4] = String(ten).slice(0, 60); }

  /* ================= Đang ở phần nào ================= */
  var RM = { 0: 'cls', 1: 'food', 2: 'shop', 3: 'film', 4: 'wr3', 5: 'dao', 6: 'voc', 7: 'wk', 8: 'kho', 9: 'lib', 10: 'home', 11: 'sea', 12: 'pho', 13: 'g9', 14: 'cafe', 17: 'bell' }, SK = { rd: 'pr_r', ls: 'pr_l', wr: 'pr_w', sp: 'pr_s' }, KS = { reading: 'wk_r', listening: 'wk_l', writing: 'wk_w', speaking: 'wk_s', vocab: 'wk_v' };
  /* tên gọn của một bài hay một trò. Trò thì gộp theo trò (S01, S3-12 đều là trò S), bài đọc bài nghe thì để riêng từng bài */
  function gon(id){
    id = String(id || ''); var K = window.I8_KHO; if(!id) return null;
    if(/^[RL]\d/.test(id)){ var e = null; try{ e = (K.ex || []).filter(function(x){ return x.id === id; })[0]; }catch(z){} return [id, (id[0] === 'R' ? 'Reading ' : 'Listening ') + id + (e ? ': ' + e.nm : '')]; }
    var m = K && K.gm && K.gm[id[0]]; if(m && /^[A-Za-z]\d/.test(id)) return ['tro-' + id[0], String(m[1])];
    if(/^GT:/.test(id)){ var q = id.split(':'), N = { gap: 'Điền từ', tr: 'Dịch câu', rp: 'Chọn câu đáp', dl: 'Điền hội thoại', ak: 'Đặt câu hỏi', rd: 'Bài đọc', ls: 'Listening', lg: 'Listening điền từ', sp: 'Speaking', w: 'Writing' }; return ['gt-' + q[1] + '-' + q[2], 'Communication tuần ' + q[1] + ': ' + (N[q[2]] || q[2])]; }
    if(/^G9:/.test(id)) return ['g9-' + id.slice(3, 40), 'Lớp 9 tuần ' + id.split(':')[1] + ': ' + id.split(':').slice(2).join(':')];
    return [id.slice(0, 40), id];
  }
  function noi(){ /* [mã phần, mã bài] */
    var W = window.I8_WORLD, K = window.I8_KHO, c = window.C3D && window.C3D.inst, d = '', r = null;
    try{ if(K && K.isOpen && K.isOpen()){ var id = K.doing && K.doing() || ''; return [/^R/.test(id) ? 'k_r' : /^L/.test(id) ? 'k_l' : id ? 'arc' : 'kho', id]; } }catch(e){}
    try{ if(document.querySelector('.xm .xm-clock')) return ['exam', '']; }catch(e){}
    try{ if(c && c.pkBusy && c.pkBusy() === 2) return ['pk', '']; }catch(e){}
    try{ d = W && W.doing ? W.doing() : ''; }catch(e){}
    if(d === 'voc' || d === 'game' || d === 'word') return [d, ''];
    if(d === 'wk'){ var h = location.hash; if(/^#gt/.test(h)) return ['gt', '']; if(/^#g9/.test(h)) return ['g9', '']; var o = document.querySelector('#content details.skill[open]'), k = ''; try{ k = o && window.I8_FU ? I8_FU.kind(o) : ''; }catch(e){} return [KS[k] || (o ? 'wk_x' : 'wk'), '']; }
    if(SK[d]) return [SK[d], '']; if(d === 'doc') return ['lib', '']; if(d === 'mine') return ['mine', ''];
    if(d === 'web') return [/^#grammar/.test(location.hash) ? 'gr' : /^#fd/.test(location.hash) ? 'fd' : '', ''];
    if(c && c.dbg && document.documentElement.classList.contains('c3d-on') || c && c.dbg && W){
      try{ r = c.dbg.rm; var x = c.here && c.here(), y = x && x.d || ''; if(y === 'pk' || y === 'see' || y === 'look' || y === 'chat') return [y, '']; if(y === 'st') return ['cls', '']; }catch(e){}
      if(r === 16) return ['', '']; return [RM[r] || '', ''];
    }
    return ['', ''];
  }
  function tick(){
    var now = Date.now(), dt = Math.min(8, Math.max(0, Math.round((now - last) / 1000))); last = now; if(!on || dt <= 0) return;
    if(document.hidden || now - inter > IDLE){ cur = bai = ''; return; }
    var z = noi(), id = z[0], b = gon(z[1]); if(id){ /* vào một phần từ 5 giây trở lên mới tính là một lượt; quay lại trong vòng một phút vẫn là lượt cũ */
      if(id === cur){ var moi = !since[id] || now - since[id] > 60000; f(id, moi ? 1 : 0, moi ? dt + 5 : dt, 0); since[id] = now; }
      if(b){ if(b[0] === bai){ var m2 = !since['b' + b[0]] || now - since['b' + b[0]] > 60000; g(b[0], b[1], m2 ? 1 : 0, m2 ? dt + 5 : dt, 0, 0); since['b' + b[0]] = now; } bai = b[0]; } else bai = '';
    }
    cur = id; giu(); if(now - sent > GUI) gui();
  }
  setInterval(tick, TICK);
  ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function(e){ window.addEventListener(e, function(){ inter = Date.now(); }, { passive: true, capture: true }); });
  document.addEventListener('timeupdate', function(){ inter = Date.now(); }, true); /* đang nghe, đang xem thì vẫn tính là đang học */

  /* ================= Việc làm xong, nghe từ các sự kiện có sẵn ================= */
  function xong(p, id, ok, n){ if(!on) return; if(p) f(p, 0, 0, 1); var b = gon(id); if(b) g(b[0], b[1], 0, 0, 1, n > 0 ? Math.round(ok / n * 100) : 0); giu(); }
  window.addEventListener('i8:sysact', function(e){ var d = e.detail || {}; if(d.k === 'kho' && d.first !== false) xong(/^R/.test(d.id) ? 'k_r' : /^L/.test(d.id) ? 'k_l' : 'arc', d.id, d.ok, d.n); else if(d.k === 'review') xong('voc'); else if(d.k === 'grammar' || d.k === 'gpq') xong('gr'); });
  window.addEventListener('i8:his', function(e){ var d = e.detail || {}; if(d.id) xong(/^G9/.test(d.id) ? 'g9' : 'gt', d.id, d.ok, d.n); });
  window.addEventListener('i8:pkend', function(){ xong('pk'); }); window.addEventListener('i8:focusdone', function(){ xong('cls'); }); window.addEventListener('i8:exam-done', function(){ xong('exam'); });
  window.addEventListener('i8:submitted', function(e){ var s = String(e.detail && e.detail.section || ''); xong(/^vocab/.test(s) ? 'wk_v' : /listen|dict/.test(s) ? 'wk_l' : /writing|essay/.test(s) ? 'wk_w' : 'wk_r'); });
  /* mấy nút bấm rất nhanh, nhịp 5 giây không thấy được: đếm theo lần bấm */
  var NUT = { bMap: 'map', bWord: 'word', aQ: 'chieu', hnBtn: 'td', bFame: 'fame' };
  document.addEventListener('click', function(e){ if(!on || !e.composedPath) return; var L = e.composedPath(); for(var i = 0; i < Math.min(7, L.length); i++){ var x = L[i] && L[i].id; if(x && NUT[x]){ f(NUT[x], 1, 0, 0); giu(); return; } } }, true);

  /* ================= Bài tuần và giờ học, tính bằng đúng số học sinh đang thấy ================= */
  function them(o){
    var W = window.I8_WORLD, P = window.I8_PROG; o.bt = ob(o.bt); o.nb = ob(o.nb); o.g = ob(o.g);
    try{ if(W && W.skills){ var c = Math.min(30, W.cur()); for(var n = 1; n <= c; n++){ var a = 0, b = 0; W.skills(n).forEach(function(q){ if(q.x) return; if(q.p && q.p.n){ a += Math.min(q.p.d, q.p.n); b += q.p.n; } else { b++; if(q.ok) a++; } }); if(b) o.bt[n] = [a, b]; } } }catch(e){}
    try{ var D = window.I8_WEEKDATA && I8_WEEKDATA(1), H = hai(), z = 0; if(D && D.loaded){ D = D.D; ['attempts', 'essays', 'trans', 'vocabex', 'spsub', 'exams'].forEach(function(k){ (D[k] || []).forEach(function(x){ if(x.at && ngay(new Date(x.at)) >= H) z++; }); }); o.nb[H] = z; } }catch(e){}
    try{ if(window.I8_DAYSECS){ var S2 = I8_DAYSECS(), G = {}; Object.keys(S2).forEach(function(k){ if(k >= lui(GIU)){ var h = hai(k); G[h] = (G[h] || 0) + (S2[k] || 0); } }); Object.keys(G).forEach(function(h){ o.g[h] = Math.round(G[h]); }); } }catch(e){}
    return o;
  }
  function don(o){ var c = lui(GIU), w = hai(c); Object.keys(o.d).forEach(function(k){ if(k < c) delete o.d[k]; }); ['b', 'nb', 'g'].forEach(function(x){ Object.keys(ob(o[x])).forEach(function(k){ if(k < w) delete o[x][k]; }); }); return o; }
  function doc(){ return db.collection('dung').doc(me); }
  function has(s){ return !!(s && (typeof s.exists === 'function' ? s.exists() : s.exists)); }
  /* gửi: đọc số trên kho, cộng phần mới đếm, ghi lại. Mã k để biết lần gửi này kho đã nhận hay chưa */
  function gui(){
    if(!on || !db || busy) return Promise.resolve(false); if(!S && !Object.keys(Q).length) return Promise.resolve(false); busy = true; sent = Date.now(); T = Object.assign({ k: Math.random().toString(36).slice(2, 10) }, Q); Q = {}; giu();
    return Promise.resolve(doc().get()).then(function(s){
      var x = has(s) ? s.data() || {} : {}, o = cong(x, T); o.bt = x.bt; o.nb = x.nb; o.g = x.g; o = don(them(o)); o.v = 1; o.n = String(window.I8_MYNAME || x.n || '').trim().slice(0, 60); o.z = window.I8_WORLD && I8_WORLD.track ? I8_WORLD.track() : 'ielts'; o.at = new Date().toISOString(); o.k = T.k; S = o;
      return doc().set(JSON.parse(JSON.stringify(o)));
    }).then(function(){ T = null; busy = false; giu(); return true; }, function(){ Q = cong(T, Q); T = null; busy = false; giu(); return false; });
  }
  document.addEventListener('visibilitychange', function(){ if(document.hidden){ tick(); if(Object.keys(Q).length) gui(); } else last = Date.now(); });
  window.addEventListener('pagehide', function(){ giu(); });

  /* ================= Nút Thích, gắn ở màn kết quả ================= */
  function daThich(k){ return !!(Q.h && k in Q.h ? Q.h[k] : T && T.h && k in T.h ? T.h[k] : S && S.h && S.h[k]); }
  window.I8_TIM = function(id, cls){
    var b = gon(id); if(!on || !b) return null; var e = document.createElement('button'), s = document.createElement('span'); e.type = 'button'; e.className = (cls || 'kh-2') + ' i8-tim'; e.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.300C5.500 15.800 3 12.400 3 8.900A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9 2.600c0 3.500-2.500 6.900-9 11.400z"/></svg>'; e.appendChild(s);
    function ve(){ var y = daThich(b[0]); e.classList.toggle('on', y); e.setAttribute('aria-pressed', y); s.textContent = y ? 'Liked' : 'Like'; } ve();
    e.addEventListener('click', function(){ (Q.h || (Q.h = {}))[b[0]] = daThich(b[0]) ? 0 : [hom(), b[1]]; ve(); giu(); if(e.classList.contains('on')){ e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } }); return e;
  };
  var st = document.createElement('style'); st.textContent = '.i8-tim{display:inline-flex;align-items:center;justify-content:center;gap:8px}.i8-tim svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}.i8-tim.on svg{fill:#e0334d;stroke:#e0334d}.i8-tim.pop svg{animation:i8tim .45s ease-out}@keyframes i8tim{40%{transform:scale(1.5)}}@media(prefers-reduced-motion:reduce){.i8-tim.pop svg{animation:none}}'; document.head.appendChild(st);

  window.I8_DUNG = { gui: gui, gon: gon, noi: noi, get on(){ return on; }, get so(){ return cong(cong(S ? JSON.parse(JSON.stringify(S)) : {}, T || {}), Q); }, hai: hai };
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || a.isOwner || a.isEditor) return; db = a.db; me = a.myId;
    Promise.resolve(doc().get()).then(function(s){ S = has(s) ? Object.assign({ d: {}, b: {}, h: {} }, s.data()) : { d: {}, b: {}, h: {} }; nhat(S.k); on = true; last = inter = Date.now(); setTimeout(gui, 25000); }, function(){});
  });
})();
