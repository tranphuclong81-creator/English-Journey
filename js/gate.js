/* ---------- Cổng vào: mở web là em chọn IELTS, Communication hay Lớp mất gốc ----------
   IELTS và Lớp mất gốc chung một sảnh 3D nên thấy nhau. Communication là thế giới riêng: đảo riêng, ít nơi hơn, chỉ gặp người cùng khu.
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
  function img(src, c){ var i = el('img', c); i.alt = ''; i.decoding = 'async'; i.draggable = false; i.src = base + src + '.webp'; return i; }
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
    who: function(o){ who = o || {}; if(ov) ov.count(); }
  };

  function open(o){
    if(ov) return; o = o || {}; css();
    var w = el('div', 'gate'), sn = el('canvas', 'g-sn'), box = el('div', 'g-box'), row = el('div', 'g-row'), h = el('h1', '', 'Hôm nay em học gì?'), last = o.again ? cur : saved;
    h.id = 'gateT'; w.setAttribute('data-ugc', '1'); w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'gateT');
    w.appendChild(sn); w.appendChild(el('div', 'g-land')); box.appendChild(h); box.appendChild(el('p', '', 'IELTS và Lớp mất gốc chung một sảnh. Communication là một thế giới riêng.')); box.appendChild(row); w.appendChild(box);
    var L = T.map(function(t, i){
      var b = el('button', 'g-b' + (t.id === last ? ' was' : '')), a = el('span', 'g-ar'), inn = el('span', 'g-in'), tx = el('span', 'g-tx'), n = el('em'); b.type = 'button'; b.style.setProperty('--c', t.c); b.style.setProperty('--i', i);
      inn.appendChild(img('in-' + t.k)); a.appendChild(inn); a.appendChild(img('arch-' + t.k, 'g-arch')); var m = img('who-' + t.k, 'g-who'); m.style.height = t.h + '%'; m.style.left = t.x + '%'; a.appendChild(m);
      tx.appendChild(el('b', '', t.n)); tx.appendChild(el('i', '', t.d)); tx.appendChild(n); b.appendChild(a); b.appendChild(tx); b.addEventListener('click', function(){ pick(t, inn); }); row.appendChild(b); return { t: t, b: b, n: n };
    });
    if(o.again){ var x = el('button', 'g-x'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; x.addEventListener('click', shut); w.appendChild(x); }
    B.appendChild(w); var lock = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    var raf = 0, dead = false, stop = snow(sn, w, function(){ return dead; });
    ov = { count: function(){ L.forEach(function(e){ var n = who[e.t.id] | 0, s = n ? n + ' bạn đang ở đây' : e.t.id === last ? 'Lần trước em học ở đây' : ''; e.n.textContent = s; e.n.classList.toggle('on', !!n); }); } }; ov.count();
    function key(e){ if(e.key === 'Escape' && o.again && !busy) shut(); var i = L.findIndex(function(q){ return q.b === document.activeElement; }); if(/^Arrow(Left|Right|Up|Down)$/.test(e.key)){ e.preventDefault(); e.stopPropagation(); var d = /Right|Down/.test(e.key) ? 1 : -1; L[(i < 0 ? 0 : i + d + 3) % 3].b.focus(); } else if(e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.stopPropagation(); }
    window.addEventListener('keydown', key, true);
    setTimeout(function(){ var f = L.filter(function(q){ return q.t.id === last; })[0]; if(f && !busy) f.b.focus({ preventScroll: true }); }, 60);
    var busy = false;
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
  /* tuyết rơi trước cổng */
  function snow(c, w, dead){
    var x = c.getContext('2d'), F = [], n = calm ? 0 : innerWidth < 700 ? 60 : 130, raf = 0, t0 = 0, W = 0, H = 0, D = Math.min(2, window.devicePixelRatio || 1);
    for(var i = 0; i < n; i++) F.push([Math.random(), Math.random(), 1 + Math.random() * 3, .03 + Math.random() * .06, Math.random() * 6.3]);
    function go(t){ if(dead()) return; raf = requestAnimationFrame(go); if(document.hidden) return; var dt = Math.min(.05, (t - t0) / 1000 || 0); t0 = t; if(W !== w.clientWidth || H !== w.clientHeight){ W = w.clientWidth; H = w.clientHeight; c.width = W * D; c.height = H * D; } x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.fillStyle = '#ffffffd9'; x.beginPath(); for(var i = 0; i < n; i++){ var f = F[i]; f[1] += f[3] * dt * (.7 + f[2] * .3); if(f[1] > 1.02) f[1] = -.02; var X = (f[0] + Math.sin(t / 1600 + f[4]) * .012) * W, Y = f[1] * H; x.moveTo(X + f[2], Y); x.arc(X, Y, f[2], 0, 7); } x.fill(); }
    if(n) raf = requestAnimationFrame(go); return function(){ cancelAnimationFrame(raf); };
  }
  var styled = false;
  function css(){
    if(styled) return; styled = true;
    if(!document.getElementById('c3dFont')){ var l = el('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
    var s = el('style'); s.textContent =
      '.gate{position:fixed;inset:0;z-index:2147483400;overflow:hidden auto;color:#fff;background:linear-gradient(#0f1a44,#234284 46%,#5f86cf 72%,#b9d0f4);font-family:"Baloo 2",system-ui,sans-serif;transition:opacity .42s;-webkit-tap-highlight-color:transparent}.gate.out{opacity:0;pointer-events:none}'
    + '.g-sn{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.g-land{position:fixed;left:-12%;right:-12%;bottom:0;height:27vh;background:radial-gradient(60% 100% at 24% 100%,#fff 62%,#fff0 62.4%),radial-gradient(58% 92% at 78% 100%,#eef4ff 62%,#eef4ff00 62.4%),linear-gradient(#fff0 46%,#f4f8ff 46.2%)}'
    + '.g-box{position:relative;min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;padding:clamp(18px,4.2vh,44px) 18px clamp(14px,2.6vh,30px)}.gate h1{margin:0;font-size:clamp(34px,6.4vh,68px);font-weight:800;line-height:1.08;text-align:center;text-wrap:balance;color:#fff;letter-spacing:-.01em;text-shadow:0 4px 18px #0a1236a0}.gate p{margin:6px 0 0;font-size:clamp(16px,2.4vh,21px);font-weight:600;line-height:1.35;text-align:center;text-wrap:balance;color:#dfe9ff}'
    + '.g-row{display:flex;justify-content:center;align-items:flex-end;gap:clamp(8px,2.4vw,40px);margin-top:auto;padding-top:14px}.g-b{position:relative;display:block;padding:0;border:0;background:none;font:inherit;color:#1c2a5c;cursor:pointer;width:min(29.500vw,calc((100vh - 272px)*.893),430px);text-align:center;animation:gUp .7s cubic-bezier(.2,.9,.3,1.12) backwards;animation-delay:calc(var(--i)*.1s)}@keyframes gUp{from{transform:translateY(46px);opacity:0}}'
    + '.g-ar{position:relative;display:block;aspect-ratio:720/806;transition:transform .28s cubic-bezier(.2,.9,.3,1.2);transform-origin:50% 96%}.g-in{position:absolute;left:21.500%;top:23%;width:57%;height:72.300%;overflow:hidden;border-radius:50% 50% 0 0/35% 35% 0 0;background:var(--c)}.g-in img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s;transform-origin:50% 70%}.g-arch{position:absolute;inset:0;width:100%;height:100%}.g-who{position:absolute;bottom:2.500%;width:auto;filter:drop-shadow(0 6px 5px #1b244055);transition:transform .28s cubic-bezier(.2,.9,.3,1.5);transform-origin:50% 100%}'
    + '.g-tx{display:grid;justify-items:center;gap:0;padding:2px 4px 0}.g-tx b{font-size:clamp(24px,3.900vh,38px);font-weight:800;line-height:1.1;border-bottom:5px solid var(--c);padding:0 6px 1px}.g-tx i{font-style:normal;font-size:clamp(15px,2.100vh,19px);font-weight:600;line-height:1.3;margin-top:7px;text-wrap:balance}.g-tx em{font-style:normal;font-size:clamp(14px,1.900vh,17px);font-weight:700;line-height:1.3;min-height:1.3em;color:#3f5190}.g-tx em.on{color:#0c7a55}'
    + '@media(hover:hover){.g-b:hover .g-ar{transform:scale(1.045)}.g-b:hover .g-in img{transform:scale(1.09)}.g-b:hover .g-who{transform:translateY(-7px) rotate(-2deg)}}.g-b:active .g-ar{transform:scale(.98)}.g-b:focus{outline:none}.g-b:focus-visible .g-ar{transform:scale(1.045)}.g-b:focus-visible .g-tx b{background:var(--c);border-radius:12px 12px 0 0}'
    + '.g-x{position:fixed;right:16px;top:16px;z-index:3;width:50px;height:50px;border:0;border-radius:17px;background:#fffaf0;color:#1c2a5c;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 0 #0a123660}.g-x svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round}.g-x:focus-visible{outline:4px solid #ffc53d}'
    + '.gate.go .g-b,.gate.go h1,.gate.go p,.gate.go .g-x{transition:opacity .3s;opacity:0}.g-go{position:fixed;inset:0;z-index:4;overflow:hidden}.g-go b{position:absolute;left:50%;bottom:9vh;transform:translateX(-50%);padding:10px 24px;border-radius:18px;background:#fffaf0;color:#1c2a5c;font-size:22px;font-weight:800;opacity:0;transition:opacity .3s;white-space:nowrap}.g-go.w b{opacity:1}'
    /* điện thoại dọc: ba cổng xếp thành ba hàng, chữ nằm cạnh cổng */
    + '@media(orientation:portrait) and (max-width:900px){.g-land{height:15vh}.gate{background:linear-gradient(#0f1a44,#1f3b7b 60%,#2f559f 88%,#b9d0f4)}.g-row{flex-direction:column;align-items:stretch;gap:clamp(2px,1vh,14px);width:min(100%,560px);margin:auto 0;padding-top:8px}.g-b{display:grid;grid-template-columns:min(42%,calc((100vh - 190px)/3*.893)) minmax(0,1fr);align-items:center;width:100%;text-align:left;color:#fff;gap:10px}.g-tx{justify-items:start;padding:0}.g-tx b{font-size:clamp(20px,6.300vw,40px);padding:0 2px 1px}.g-tx i{font-size:clamp(15px,4.200vw,20px);color:#dfe9ff}.g-tx em{color:#a9c4ff}.g-tx em.on{color:#7df0c0}.g-b:focus-visible .g-tx b{color:#1c2a5c;padding:0 10px 1px}}'
    + '@media(orientation:landscape) and (max-height:520px){.gate h1{font-size:30px}.gate p{display:none}.g-box{padding:10px 16px 8px}.g-row{padding-top:4px}.g-b{width:min(28vw,calc((100vh - 128px)*.893))}.g-tx b{font-size:22px;border-bottom-width:4px}.g-tx i{display:none}.g-land{height:30vh}}';
    document.head.appendChild(s);
  }
  /* mở web: hỏi ngay, thế giới 3D cứ tải phía sau nên chọn xong là gần như vào được luôn */
  G.asked = !deep && !ss() && !/[?&](web|nogate)\b/.test(location.search);
  if(G.asked) open();
  else if(!saved && deep) put(KEY, cur);
})();
