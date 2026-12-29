/* ---------- Cổng vào: mở web là em chọn IELTS, Communication hay Lớp mất gốc ----------
   IELTS và Lớp mất gốc chung một sảnh 3D nên thấy nhau. Communication là thế giới riêng: đảo riêng, ít nơi hơn, chỉ gặp người cùng khu.
   Chọn khu xong thì chọn bản: Bản 3D hay Bản web (js/world-boot.js gắn G.ban, máy không mở được 3D thì bỏ qua bước này).
   Lựa chọn nhớ ở localStorage 'i8-track'. Cổng hiện mỗi lần mở web; tải lại trang trong cùng một thẻ thì không hỏi lại.
   Địa chỉ đã chỉ tới một trang cụ thể (#week-5, #gt/week-2...) thì vào thẳng trang đó. Ảnh cổng: img/gate/, nguồn vẽ ở lab/gate/. */
(function(){
  var KEY = 'i8-track', SS = 'i8-gate', B = document.body;
  var base = (document.currentScript && document.currentScript.src || 'js/gate.js').replace(/js\/gate\.js.*$/, '') + 'img/gate/';
  var T = [
    { id: 'ielts', k: 'i', n: 'IELTS', d: 'Bốn kỹ năng, học theo tuần', c: '#ffc53d', h: 47, x: 53 },
    { id: 'gt', k: 'c', n: 'Communication', d: 'Nghe nói hằng ngày, từ vựng A2', c: '#ff8fb0', h: 42, x: 27 },
    { id: 'g9', k: 'n', n: 'Lớp mất gốc', d: 'Ngữ pháp, đọc, nghe từ con số 0', c: '#4fd8a4', h: 47, x: 24 }
  ];
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function put(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }
  function ss(v){ try{ if(v === undefined) return sessionStorage.getItem(SS); sessionStorage.setItem(SS, v); }catch(e){ return null; } }
  function of(id){ return T.filter(function(t){ return t.id === id; })[0] || T[0]; }
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function img(src, c){ var i = el('img', c); i.alt = ''; i.decoding = 'async'; i.draggable = false; i.src = base + src + '.webp?v=2'; return i; }
  var entry = window.I8_ENTRY !== undefined ? window.I8_ENTRY : (location.hash || '').slice(1);
  var deep = /^gt(\/|$)/.test(entry) ? 'gt' : /^g9(\/|$)/.test(entry) ? 'g9' : /^(week-\d+|practice|docs)/.test(entry) ? 'ielts' : '';
  var saved = get(KEY), cur = of(deep || saved || get('i8-zone') || 'ielts').id, calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(deep) put(KEY, cur);
  var ov = null, onset = [], who = {};

  var G = window.I8_GATE = {
    list: T, id: function(){ return cur; }, name: function(id){ return of(id || cur).n; }, color: function(id){ return of(id || cur).c; },
    /* đổi khu mà không mở cổng (trang phẳng bấm công tắc khu) */
    set: function(id){ id = of(id).id; if(id === cur) return; cur = id; put(KEY, id); onset.forEach(function(f){ f(id); }); },
    on: function(f){ onset.push(f); }, open: open, isOpen: function(){ return !!ov; },
    /* nơi em tới sau khi qua cổng: js/world-boot.js thay hàm này bằng lối vào sảnh 3D */
    enter: function(id){ location.hash = id === 'ielts' ? '#week-' + (window.CLS_CUR_WEEK || 1) : '#' + id; window.scrollTo(0, 0); return Promise.resolve(); },
    /* đếm bạn đang có mặt ở từng khu */
    who: function(o){ who = o || {}; if(ov) ov.count(); },
    /* bước chọn bản: { nen(): 'web' nếu máy yếu, last(): bản chọn lần trước, take(k): em chọn 'web' hay '3d' } */
    ban: null
  };

  function open(o){
    if(ov) return; o = o || {}; css();
    var w = el('div', 'gate'), sn = el('canvas', 'g-sn'), box = el('div', 'g-box'), row = el('div', 'g-row'), h = el('h1', '', 'Hôm nay em học gì?'), last = o.again ? cur : saved;
    h.id = 'gateT'; w.setAttribute('data-ugc', '1'); w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'gateT');
    w.appendChild(sn); w.appendChild(el('div', 'g-land')); box.appendChild(h); box.appendChild(el('p', '', 'IELTS và Lớp mất gốc chung một sảnh. Communication là một thế giới riêng.')); box.appendChild(row); w.appendChild(box);
    var L = T.map(function(t, i){
      var b = el('button', 'g-b' + (t.id === last ? ' was' : '')), a = el('span', 'g-ar'), inn = el('span', 'g-in'), tx = el('span', 'g-tx'), n = el('em'); b.type = 'button'; b.style.setProperty('--c', t.c); b.style.setProperty('--i', i);
      inn.appendChild(img('in-' + t.k)); a.appendChild(inn); a.appendChild(img('arch-' + t.k, 'g-arch')); var m = img('who-' + t.k, 'g-who'); m.style.height = t.h + '%'; m.style.left = t.x + '%'; a.appendChild(m);
      tx.appendChild(el('b', '', t.n)); tx.appendChild(el('i', '', t.d)); tx.appendChild(n); b.appendChild(a); b.appendChild(tx); b.addEventListener('click', function(){ if(G.ban && !o.again) hai(t, inn); else pick(t, inn); }); row.appendChild(b); return { t: t, b: b, n: n };
    });
    if(o.again){ var x = el('button', 'g-x'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; x.addEventListener('click', shut); w.appendChild(x); }
    B.appendChild(w); var lock = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    setTimeout(function(){ if(G.ban && !o.again) new Image().src = chon; }, 1500);
    var raf = 0, dead = false, stop = petals(sn, w, function(){ return dead; });
    ov = { count: function(){ L.forEach(function(e){ var n = who[e.t.id] | 0, s = n ? n + ' bạn đang ở đây' : e.t.id === last ? 'Lần trước em học ở đây' : ''; e.n.textContent = s; e.n.classList.toggle('on', !!n); }); } }; ov.count();
    function key(e){ if(e.key === 'Escape' && two && !busy){ mot(); e.stopPropagation(); return; } if(e.key === 'Escape' && o.again && !busy) shut(); var M = two ? two.L : L.map(function(q){ return q.b; }), i = M.indexOf(document.activeElement); if(/^Arrow(Left|Right|Up|Down)$/.test(e.key)){ e.preventDefault(); e.stopPropagation(); var d = /Right|Down/.test(e.key) ? 1 : -1; M[(i < 0 ? 0 : i + d + M.length) % M.length].focus(); } else if(e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.stopPropagation(); }
    window.addEventListener('keydown', key, true);
    setTimeout(function(){ var f = L.filter(function(q){ return q.t.id === last; })[0]; if(f && !busy) f.b.focus({ preventScroll: true }); }, 60);
    var busy = false, two = null;
    /* bước hai: Bản 3D hay Bản web */
    function hai(t, inn){
      if(busy || two) return; var P = G.ban, nen = P.nen(), lan = P.last(), d = el('div', 'g-2'), bx = el('div', 'g-2b'), r = el('div', 'g-2r'), lui = el('button', 'g-2l'), h2 = el('h1', '', 'Em vào bằng bản nào?'); d.style.setProperty('--c', t.c); h2.id = 'gateT2'; w.setAttribute('aria-labelledby', 'gateT2');
      lui.type = 'button'; lui.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg><span>Chọn lại khu</span>'; lui.addEventListener('click', mot);
      function the(k, n, a, c, x){ var b = el('button', 'g-2c'), v = el('span', 'g-2v' + (k === 'web' ? ' n' : '')), g = el('span', 'g-2t'), m = k === 'web' && nen === 'web' ? 'Nên chọn cho máy này' : lan === k ? 'Lần trước em dùng bản này' : ''; b.type = 'button'; v.style.backgroundImage = 'url("' + chon + '")'; g.appendChild(el('b', '', n)); g.appendChild(el('i', '', a)); g.appendChild(el('em', '', c)); if(m) b.appendChild(el('span', 'g-2n' + (m[0] === 'N' ? '' : ' l'), m)); b.appendChild(v); b.appendChild(g); b.addEventListener('click', function(){ if(busy) return; P.take(k); pick(t, inn); }); r.appendChild(b); return b; }
      two = { d: d, t: t, L: [the('3d', 'Bản 3D', 'Tự đi lại trong trường, chơi hết game\u00a03D', 'Hợp với máy mạnh, mạng khỏe'), the('web', 'Bản web', 'Trang web như trước, menu bên trái, bấm là vào bài', 'Hợp với mọi máy, kể cả máy yếu')] };
      bx.appendChild(el('span', 'g-2k', 'Khu ' + t.n)); bx.appendChild(h2); bx.appendChild(r); bx.appendChild(el('p', '', 'Chọn bản nào thì Thầy và các bạn cũng thấy em trong lớp. Đổi lại lúc nào cũng được.')); d.appendChild(bx); d.appendChild(lui); w.appendChild(d); w.classList.add('two'); w.scrollTop = 0;
      two.L[nen === 'web' || lan === 'web' ? 1 : 0].focus({ preventScroll: true });
    }
    function mot(){ if(!two || busy) return; var t = two.t; two.d.remove(); two = null; w.classList.remove('two'); w.setAttribute('aria-labelledby', 'gateT'); L.forEach(function(q){ if(q.t.id === t.id) q.b.focus({ preventScroll: true }); }); }
    function shut(){ dead = true; stop(); window.removeEventListener('keydown', key, true); document.documentElement.style.overflow = lock; w.classList.add('out'); ov = null; setTimeout(function(){ w.remove(); }, 460); if(o.closed) o.closed(); }
    /* bước qua cổng: cảnh trong vòm lớn dần cho tới khi phủ kín màn hình, rồi mở ra sảnh */
    function pick(t, inn){
      if(busy) return; busy = true; ss('1'); saved = t.id; put(KEY, t.id); try{ if(window.I8_SND) I8_SND.sfx('get'); }catch(e){}
      var ch = t.id !== cur; cur = t.id; if(ch) onset.forEach(function(f){ f(cur); });
      var r = inn.getBoundingClientRect(), W = innerWidth, H = innerHeight, z = el('div', 'g-go'), im = img('in-' + t.k), iw = Math.max(W, H * .644), ih = iw / .644, say = el('b', '', 'Đang mở sảnh…'); if(ih < H){ ih = H; iw = H * .644; }
      im.style.cssText = 'position:absolute;left:' + (W - iw) / 2 + 'px;top:' + (H - ih) / 2 + 'px;width:' + iw + 'px;height:' + ih + 'px'; z.appendChild(im); z.appendChild(say); w.appendChild(z); w.classList.add('go');
      var s = r.width / iw, dx = r.left + r.width / 2 - W / 2, dy = r.top + r.height / 2 - H / 2, clip = 'inset(' + r.top + 'px ' + (W - r.right) + 'px ' + (H - r.bottom) + 'px ' + r.left + 'px round ' + r.width / 2 + 'px ' + r.width / 2 + 'px 0 0)', ms = calm ? 1 : 820, ez = 'cubic-bezier(.62,.02,.28,1)';
      var A = z.animate ? z.animate([{ clipPath: clip }, { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0 0)' }], { duration: ms, easing: ez, fill: 'both' }) : null; if(im.animate) im.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }, { transform: 'none' }], { duration: ms, easing: ez, fill: 'both' });
      var T0 = Date.now(), p = Promise.resolve(G.enter(t.id, { again: !!o.again, changed: ch })).catch(function(){}); setTimeout(function(){ z.classList.add('w'); }, 1500);
      /* mạng chậm: chờ tối đa 45 giây rồi vẫn mở, phía sau đã có màn chờ riêng của thế giới 3D */
      Promise.race([p, new Promise(function(k){ setTimeout(k, 45000); })]).then(function(){ setTimeout(shut, Math.max(0, ms + 120 - (Date.now() - T0))); });
    }
  }
  /* cánh hoa bay trước cổng */
  function petals(c, w, dead){
    var x = c.getContext('2d'), F = [], n = calm ? 0 : innerWidth < 700 ? 26 : 54, raf = 0, t0 = 0, W = 0, H = 0, D = Math.min(2, window.devicePixelRatio || 1), C = ['#ffb3c7', '#ffd0dc', '#ffe08a'];
    for(var i = 0; i < n; i++) F.push([Math.random(), Math.random(), 3 + Math.random() * 4, .035 + Math.random() * .05, Math.random() * 6.3]);
    function go(t){ if(dead()) return; raf = requestAnimationFrame(go); if(document.hidden) return; var dt = Math.min(.05, (t - t0) / 1000 || 0); t0 = t; if(W !== w.clientWidth || H !== w.clientHeight){ W = w.clientWidth; H = w.clientHeight; c.width = W * D; c.height = H * D; } x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); for(var k = 0; k < 3; k++){ x.fillStyle = C[k]; x.beginPath(); for(var i = k; i < n; i += 3){ var f = F[i]; f[1] += f[3] * dt; if(f[1] > 1.03) f[1] = -.03; var X = (f[0] + Math.sin(t / 1500 + f[4]) * .02) * W, Y = f[1] * H, a = t / 900 + f[4]; x.moveTo(X + f[2] * Math.cos(a), Y + f[2] * Math.sin(a)); x.ellipse(X, Y, f[2], f[2] * .55, a, 0, 6.3); } x.fill(); } }
    if(n) raf = requestAnimationFrame(go); return function(){ cancelAnimationFrame(raf); };
  }
  var styled = false, chon = base.replace(/gate\/$/, 'nhe/') + 'chon.webp?v=3';
  function css(){
    if(styled) return; styled = true;
    if(!document.getElementById('c3dFont')){ var l = el('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
    var s = el('style'); s.textContent =
      '.gate{position:fixed;inset:0;z-index:2147483400;overflow:hidden auto;color:#fff;background:linear-gradient(#1c2a6b,#4a4fa3 40%,#c9709f 68%,#ffc9a3);font-family:"Baloo 2",system-ui,sans-serif;transition:opacity .42s;-webkit-tap-highlight-color:transparent}.gate.out{opacity:0;pointer-events:none}'
    + '.g-sn{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.g-land{position:fixed;left:-12%;right:-12%;bottom:0;height:27vh;background:radial-gradient(60% 100% at 24% 100%,#cdeea6 62%,#cdeea600 62.4%),radial-gradient(58% 92% at 78% 100%,#bfe694 62%,#bfe69400 62.4%),linear-gradient(#d6f2b400 46%,#c6ea9d 46.2%)}'
    + '.g-box{position:relative;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;padding:clamp(18px,4.2vh,44px) 18px clamp(14px,2.6vh,30px)}.gate h1{margin:0;font-size:clamp(34px,6.4vh,68px);font-weight:800;line-height:1.08;text-align:center;text-wrap:balance;color:#fff;letter-spacing:-.01em;text-shadow:0 4px 18px #0a1236a0}.gate p{margin:6px 0 0;font-size:clamp(16px,2.4vh,21px);font-weight:600;line-height:1.35;text-align:center;text-wrap:balance;color:#dfe9ff}'
    + '.g-row{display:flex;justify-content:center;align-items:flex-end;gap:clamp(8px,2.4vw,40px);margin-top:auto;padding-top:14px}.g-b{position:relative;display:block;padding:0;border:0;background:none;font:inherit;color:#1c2a5c;cursor:pointer;width:min(29.500vw,calc((100vh - 272px)*.893),430px);text-align:center;animation:gUp .7s cubic-bezier(.2,.9,.3,1.12) backwards;animation-delay:calc(var(--i)*.1s)}@keyframes gUp{from{transform:translateY(46px);opacity:0}}'
    + '.g-ar{position:relative;display:block;aspect-ratio:720/806;transition:transform .28s cubic-bezier(.2,.9,.3,1.2);transform-origin:50% 96%}.g-in{position:absolute;left:21.500%;top:23%;width:57%;height:72.300%;overflow:hidden;border-radius:50% 50% 0 0/35% 35% 0 0;background:var(--c)}.g-in img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s;transform-origin:50% 70%}.g-arch{position:absolute;inset:0;width:100%;height:100%}.g-who{position:absolute;bottom:2.500%;width:auto;filter:drop-shadow(0 6px 5px #1b244055);transition:transform .28s cubic-bezier(.2,.9,.3,1.5);transform-origin:50% 100%}'
    + '.g-tx{display:grid;justify-items:center;gap:0;padding:2px 4px 0}.g-tx b{font-size:clamp(24px,3.900vh,38px);font-weight:800;line-height:1.1;border-bottom:5px solid var(--c);padding:0 6px 1px}.g-tx i{font-style:normal;font-size:clamp(15px,2.100vh,19px);font-weight:600;line-height:1.3;margin-top:7px;text-wrap:balance}.g-tx em{font-style:normal;font-size:clamp(14px,1.900vh,17px);font-weight:700;line-height:1.3;min-height:1.3em;color:#2f3f7c}.g-tx em.on{color:#0c7a55}'
    + '@media(hover:hover){.g-b:hover .g-ar{transform:scale(1.045)}.g-b:hover .g-in img{transform:scale(1.09)}.g-b:hover .g-who{transform:translateY(-7px) rotate(-2deg)}}.g-b:active .g-ar{transform:scale(.98)}.g-b:focus{outline:none}.g-b:focus-visible .g-ar{transform:scale(1.045)}.g-b:focus-visible .g-tx b{background:var(--c);border-radius:12px 12px 0 0}'
    + '.g-x{position:fixed;right:16px;top:16px;z-index:3;width:50px;height:50px;border:0;border-radius:17px;background:#fffaf0;color:#1c2a5c;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 0 #0a123660}.g-x svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round}.g-x:focus-visible{outline:4px solid #ffc53d}'
    + '.gate.go .g-b,.gate.go h1,.gate.go p,.gate.go .g-x{transition:opacity .3s;opacity:0}.g-go{position:fixed;inset:0;z-index:4;overflow:hidden}.g-go b{position:absolute;left:50%;bottom:9vh;transform:translateX(-50%);padding:10px 24px;border-radius:18px;background:#fffaf0;color:#1c2a5c;font-size:22px;font-weight:800;opacity:0;transition:opacity .3s;white-space:nowrap}.g-go.w b{opacity:1}'
    /* bước chọn bản */
    + '.gate.two .g-box{visibility:hidden}.g-2{position:fixed;left:0;top:0;right:0;bottom:0;z-index:3;overflow:hidden auto;animation:g2In .32s cubic-bezier(.2,.9,.3,1.1)}@keyframes g2In{from{transform:translateX(36px);opacity:0}}.gate.go .g-2{opacity:0;transition:opacity .25s;animation:none}.g-2b{position:relative;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;padding:clamp(16px,4vh,40px) 18px clamp(14px,2.6vh,28px)}.g-2k{padding:1px 18px;border-radius:13px;background:var(--c);color:#1c2a5c;font-size:clamp(15px,2.3vh,19px);font-weight:800;line-height:1.55;margin-bottom:6px}.gate .g-2b h1{font-size:clamp(30px,6vh,58px)}.gate .g-2b p{color:#15285e;font-size:clamp(15px,2.2vh,19px);text-shadow:none;margin:0}'
    + '.g-2r{display:flex;justify-content:center;gap:clamp(18px,4vw,64px);margin:auto 0;padding:24px 0 14px}.g-2c{position:relative;display:block;width:min(41vw,430px,calc((100vh - 330px)*1.18));min-width:190px;padding:0;border:0;background:none;font:inherit;color:#1c2a5c;text-align:center;cursor:pointer;transition:transform .22s cubic-bezier(.2,.9,.3,1.2)}.g-2v{display:block;aspect-ratio:1.180;border:clamp(6px,1.4vh,11px) solid #fff;border-radius:50% 50% 26px 26px/46% 46% 26px 26px;background:#cfe0ee 0 50%/200% 100% no-repeat;background-origin:padding-box;box-shadow:0 12px 30px #0a123650}.g-2v.n{background-position:100% 50%}.g-2t{display:block;position:relative;margin:clamp(-34px,-3.600vh,-14px) clamp(6px,1.200vw,18px) 0;padding:clamp(6px,1.500vh,13px) 14px clamp(8px,1.600vh,14px);border-radius:24px;background:#fffaf0;box-shadow:0 5px 0 #1c2a5c30;line-height:1.25}.g-2t b{display:block;font-size:clamp(22px,4.300vh,34px);font-weight:800;line-height:1.1}.g-2t i{display:block;font-style:normal;font-size:clamp(14px,2.300vh,18.500px);font-weight:600;text-wrap:balance}.g-2t em{display:block;margin-top:4px;font-style:normal;font-size:clamp(13px,2.050vh,16.500px);font-weight:600;color:#4b5a94}'
    + '.g-2n{position:absolute;z-index:2;left:50%;top:-17px;transform:translateX(-50%);padding:3px 17px;border-radius:15px;background:#7df0c0;color:#0d3f2c;font-size:clamp(14px,2.200vh,17px);font-weight:800;white-space:nowrap}.g-2n.l{background:#fff;color:#1c2a5c}.g-2l{position:fixed;z-index:4;left:16px;top:16px;display:flex;align-items:center;gap:5px;min-height:48px;padding:0 19px 0 10px;border:0;border-radius:17px;background:#fffaf0;color:#1c2a5c;font:800 17px/1.2 "Baloo 2",system-ui,sans-serif;box-shadow:0 4px 0 #0a123660;cursor:pointer}.g-2l svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}@media(hover:hover){.g-2c:hover{transform:translateY(-5px)}}.g-2c:focus{outline:none}.g-2c:focus-visible .g-2v{box-shadow:0 0 0 5px #ffc53d,0 12px 30px #0a123650}.g-2l:focus-visible{outline:4px solid #ffc53d}'
    /* điện thoại dọc: ba cổng xếp thành ba hàng, chữ nằm cạnh cổng */
    + '@media(orientation:portrait) and (max-width:900px){.g-land{height:15vh}.gate.two .g-land{height:20vh}.gate{background:linear-gradient(#1c2a6b,#333f8c 60%,#5a4c97 88%,#e79a9a)}.g-row{flex-direction:column;align-items:stretch;gap:clamp(2px,1vh,14px);width:min(100%,560px);margin:auto 0;padding-top:8px}.g-b{display:grid;grid-template-columns:min(42%,calc((100vh - 190px)/3*.893)) minmax(0,1fr);align-items:center;width:100%;text-align:left;color:#fff;gap:10px}.g-tx{justify-items:start;padding:0}.g-tx b{font-size:clamp(20px,6.300vw,40px);padding:0 2px 1px}.g-tx i{font-size:clamp(15px,4.200vw,20px);color:#dfe9ff}.g-tx em{color:#a9c4ff}.g-tx em.on{color:#7df0c0}.g-b:focus-visible .g-tx b{color:#1c2a5c;padding:0 10px 1px}.g-2b{padding-top:78px}.g-2r{flex-direction:column;gap:26px;width:min(100%,560px);padding:20px 0}.g-2c{display:grid;grid-template-columns:44% minmax(0,1fr);align-items:center;width:100%}.g-2v{aspect-ratio:1.180;border-width:7px}.g-2t{margin:0 0 0 -14px;padding:11px 14px;text-align:left;border-radius:20px}.g-2t b{font-size:26px}.g-2t i{font-size:16px;text-wrap:wrap}.g-2t em{font-size:14px}.g-2n{left:auto;right:10px;top:-14px;transform:none;font-size:14px}.g-2l{left:10px;top:12px}}'
    + '@media(orientation:portrait) and (min-width:640px) and (max-width:900px){.g-2r{flex-direction:row;width:auto;gap:4vw}.g-2c{display:block;width:44vw}.g-2t{margin:-26px 14px 0;padding:13px 14px;text-align:center}.g-2t b{font-size:32px}.g-2t i{font-size:18px;text-wrap:balance}.g-2t em{font-size:16px}.g-2n{left:50%;right:auto;top:-17px;transform:translateX(-50%);font-size:16px}}'
    + '@media(orientation:landscape) and (max-height:520px){.gate h1{font-size:30px}.gate p{display:none}.g-box{padding:10px 16px 8px}.g-row{padding-top:4px}.g-b{width:min(28vw,calc((100vh - 128px)*.893))}.g-tx b{font-size:22px;border-bottom-width:4px}.g-tx i{display:none}.g-land{height:30vh}.g-2b{padding:8px 16px 6px}.g-2k{display:none}.g-2r{padding:18px 0 4px}.g-2c{width:min(38vw,calc((100vh - 178px)*1.18))}.g-2t em{display:none}.g-2l{left:10px;top:8px;min-height:42px;font-size:15px}.gate .g-2b p{font-size:14px}}';
    document.head.appendChild(s);
  }
  /* mở web: hỏi ngay, thế giới 3D cứ tải phía sau nên chọn xong là gần như vào được luôn */
  G.asked = !deep && !ss() && !/[?&](web|nogate)\b/.test(location.search);
  if(G.asked) open();
  else if(!saved && deep) put(KEY, cur);
})();
