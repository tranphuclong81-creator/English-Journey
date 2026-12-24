/* ---------- Điện thoại ồn ào: màn hình cuộc gọi ----------
   Giọng nói và tiếng ồn là hai tệp riêng, trộn ngay trên máy em nên chỉnh to nhỏ được trong lúc nghe.
   Dùng trong js/kho-app.js: I8_PHONE.mount(khung, bài, {base, onEnd}) */
(function(){
'use strict';
const $c = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; };
const btn = (c, x, f) => { const b = $c('button', c, x); b.type = 'button'; if(f) b.addEventListener('click', f); return b; };
const svg = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>', mmss = t => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const TEL = 'M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11 11 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11 11 0 0 0 .57 3.600 1 1 0 0 1-.25 1z';
/* mức ồn: hệ số nhân của tiếng ồn; lúc lễ tân nói thì ồn nhỏ hơn một chút */
const LV = [['A little noise', .2], ['Noisy', .46], ['Very noisy', .85]], DUCK = .62, NK = { cafe: .92, party: .8 };
let AC = null, buf = {};
function ctx(){ if(!AC){ try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){} AC = new (window.AudioContext || window.webkitAudioContext)(); } return AC; }
function load(u){ return buf[u] || (buf[u] = fetch(u).then(r => { if(!r.ok) throw new Error(u); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ctx().decodeAudioData(b, ok, no))).catch(e => { delete buf[u]; throw e; })); }
function mount(host, e, O){
  const L = e.L, T = L.T, N = L.end, KEY = 'i8-phone-lv'; let lv = 1; try{ const v = +localStorage.getItem(KEY); if(v >= 0 && v < 3 && localStorage.getItem(KEY) !== null) lv = v; }catch(x){}
  let low = lv, V = null, Z = null, vg = null, ng = null, vs = null, ns = null, t0 = 0, at = 0, mode = 'ring', until = null, after = null, used = [0, 0, 0], tick = 0, soft = 0, dead = false, played = false, clipB = null, ph = 0, bl = 0, bt = 0;
  /* từng lượt lời: ai nói, từ đâu tới đâu */
  const G = []; T.forEach(([w, s, a, b, i]) => { const g = G[G.length - 1]; if(g && g.i === i) g.b = b; else G.push({ i: i, w: w, a: a, b: b }); });
  const w = $c('section', 'pf'), sc = $c('div', 'pf-s fx-' + e.noise), pic = $c('img', 'pf-p'), face = $c('div', 'pf-f'); w.setAttribute('aria-label', 'Phone call'); const im = e.pic || e.id; pic.src = O.base + 'img/play/' + im + '.webp'; pic.alt = e.who + ', ' + e.at;
  face.style.cssText = 'left:' + e.fx[0] + '%;top:' + e.fx[1] + '%;width:' + e.fx[2] + '%;height:' + e.fx[3] + '%;background-image:url(' + O.base + 'img/play/' + im + 'f.webp)'; const art = $c('div', 'pf-a'); art.append(pic, face); sc.appendChild(art);
  const cap = $c('div', 'pf-c'), nm = $c('div', 'pf-n'); nm.append($c('b', null, e.who), $c('span', null, e.at)); const tm = $c('span', 'pf-t', 'Incoming call'); cap.append(nm, tm); sc.appendChild(cap);
  const say = $c('div', 'pf-w'); say.setAttribute('aria-hidden', 'true'); for(let i = 0; i < 5; i++) say.appendChild($c('i')); sc.appendChild(say);
  const ct = $c('div', 'pf-b'), ans = btn('pf-go', null, () => answer()); ans.innerHTML = svg(TEL) + '<span>Answer</span>'; ct.appendChild(ans); sc.appendChild(ct); w.appendChild(sc);
  const nz = $c('div', 'pf-z'); nz.setAttribute('role', 'group'); nz.setAttribute('aria-label', 'Noise level'); const nb = LV.map((q, i) => { const b = btn('', null, () => setLv(i)); b.append($c('span', null, q[0]), $c('i', null, '★'.repeat(i + 1))); nz.appendChild(b); return b; }); w.appendChild(nz);
  const as = $c('div', 'pf-q'), ah = $c('p', 'pf-h'); as.appendChild(ah); const ab = e.ask.map((q, k) => { const b = btn('pf-ask', null, () => ask(k)); b.append($c('b', null, q[0]), $c('span', null, q[1])); as.appendChild(b); return b; }); w.appendChild(as); [ct, nz, as].forEach(x => x.addEventListener('mousedown', ev => ev.preventDefault())); /* giữ bàn phím mở khi em đang ghi mà bấm nút */
  host.appendChild(w);
  function setLv(i){ lv = i; if(mode === 'ring' || mode === 'end') low = i; else low = Math.min(low, i); try{ localStorage.setItem(KEY, i); }catch(x){} ui(); }
  const pos = () => vs ? Math.min(at + (AC.currentTime - t0), until != null ? until : N) : at;
  const turn = p => { let g = null; for(const q of G) if(q.a - .25 <= p) g = q; return g; };
  function halt(){ if(vs){ try{ vs.onended = null; vs.stop(); }catch(x){} vs = null; } }
  function hush(){ if(ns){ const s = ns; ns = null; try{ ng.gain.cancelScheduledValues(AC.currentTime); ng.gain.setTargetAtTime(0, AC.currentTime, .08); s.stop(AC.currentTime + .5); }catch(x){} } }
  function run(a, b, then, sf){ halt(); const c = ctx(); if(c.state !== 'running') c.resume(); vs = c.createBufferSource(); vs.buffer = V; vs.connect(vg); at = a; until = b; after = then; soft = sf || 0; t0 = c.currentTime + .03; vs.start(t0, a, Math.max(.05, b - a)); wind(); }
  function wind(){ if(!ns && Z){ const c = ctx(); ns = c.createBufferSource(); ns.buffer = Z; ns.loop = true; ns.loopStart = .4; ns.loopEnd = .4 + e.nd; ns.connect(ng); ng.gain.setValueAtTime(0, c.currentTime); ns.start(0, .4 + Math.random() * (e.nd - 1)); } clearInterval(tick); tick = setInterval(beat, 60); beat(); }
  function beat(){
    if(dead) return; if(!w.isConnected) return kill(); const p = pos(), g = turn(p), inA = p > N, talk = g && !inA && p < g.b + .05 && p >= g.a - .02 ? g.w : inA ? (e.A.find(q => p >= q[0] && p < q[1]) ? 'r' : 'c') : '';
    if(ns){ const k = LV[lv][1] * (NK[e.noise] || 1) * (soft ? .22 : talk === 'r' ? DUCK : 1); ng.gain.setTargetAtTime(k, AC.currentTime, .09); }
    if(mode === 'talk' && !inA) tm.textContent = mmss(p); w.dataset.say = vs ? talk || '' : ''; mouth(vs && talk === 'c');
    if(vs && AC.currentTime - t0 >= until - at){ const f = after; at = until; halt(); if(clipB){ clipB.classList.remove('on'); clipB = null; } f ? f() : rest(); }
  }
  /* miệng mấp máy khi khách nói, thỉnh thoảng chớp mắt */
  function mouth(on){ const n = Date.now(); let f = -1; if(n > bl){ bl = n + 2200 + Math.random() * 2600; bt = n + 130; } if(on){ if(n - ph > 105){ ph = n; mouth.k = [1, 2, 3, 1, 4, 2, 1, 3, 2, 4][Math.random() * 10 | 0]; } f = mouth.k; } else if(n < bt) f = 0; face.style.visibility = f < 0 ? 'hidden' : 'visible'; if(f >= 0) face.style.backgroundPosition = f * 25 + '% 0'; }
  function rest(){ clearInterval(tick); hush(); w.dataset.say = ''; face.style.visibility = 'hidden'; ui(); }
  function ready(){ return Promise.all([e.mix ? V || load(O.base + 'audio/nghe/' + e.mix.src + '.mp3').then(b => window.I8_VT.mix(ctx(), b, e.mix)) : load(O.base + 'audio/play/' + e.id + '.mp3'), load(O.base + 'audio/play/' + e.noise + '.mp3')]).then(r => { V = r[0]; Z = r[1]; if(!vg){ const c = ctx(); vg = c.createGain(); ng = c.createGain(); vg.connect(c.destination); ng.connect(c.destination); } }); }
  function answer(){
    if(mode === 'load') return; const c = ctx(); if(c.state !== 'running') c.resume(); const m0 = mode; mode = 'load'; ui();
    ready().then(() => { if(dead || !w.isConnected) return; if(m0 === 'ring' || m0 === 'end'){ low = lv; used = [0, 0, 0]; at = 0; } mode = 'talk'; played = true; if(O.onStart) O.onStart(); run(at, N, over); ui(); }, () => { if(dead) return; mode = m0; ui(); tm.textContent = 'No connection. Try again.'; });
  }
  function over(){ mode = 'end'; at = 0; beep(); rest(); if(O.onEnd) O.onEnd(low); }
  function beep(){ try{ const c = ctx(); [0, .42].forEach(d => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 440; g.gain.setValueAtTime(0, c.currentTime + d); g.gain.linearRampToValueAtTime(.07, c.currentTime + d + .02); g.gain.setValueAtTime(.07, c.currentTime + d + .2); g.gain.linearRampToValueAtTime(0, c.currentTime + d + .24); o.connect(g); g.connect(c.destination); o.start(c.currentTime + d); o.stop(c.currentTime + d + .26); }); }catch(x){} }
  function pause(){ if(mode === 'talk'){ at = pos(); halt(); mode = 'hold'; rest(); } else if(mode === 'hold'){ mode = 'talk'; const g = turn(at); run(g && at - g.a < 6 ? Math.max(0, g.a - .1) : at, N, over); ui(); } }
  /* xin nhắc lại: lễ tân nói câu em chọn, khách trả lời rồi nói lại lượt lời vừa rồi, lần này bớt ồn */
  function ask(k){
    if(mode !== 'talk' || used[k]) return; const p = pos(); let c = null; for(const g of G) if(g.w === 'c' && g.a <= p) c = g; if(!c) return; used[k] = 1; mode = 'ask'; ui(); ab[k].classList.add('now'); tm.textContent = 'Asking again';
    const g = turn(p), back = g === c ? c.b + .1 : g.a - .1; run(e.A[k][0], e.A[k][2], () => run(Math.max(0, c.a - .05), c.b + .05, () => { ab[k].classList.remove('now'); mode = 'talk'; run(back, N, over); ui(); }, 1), 1);
  }
  /* nghe lại đúng đoạn có đáp án: ồn rất nhỏ */
  function clip(t, b){ if(clipB === b && b && vs){ halt(); b.classList.remove('on'); clipB = null; rest(); return; } if(clipB) clipB.classList.remove('on'); ready().then(() => { if(dead) return; clipB = b || null; if(b) b.classList.add('on'); if(mode === 'talk' || mode === 'hold'){ at = 0; } mode = 'end'; run(Math.max(0, t[0] - .1), t[1] + .12, rest, 1); ui(); at = Math.max(0, t[0] - .1); }, () => {}); }
  function ui(){
    w.dataset.m = mode; nb.forEach((b, i) => { b.classList.toggle('on', i === lv); b.setAttribute('aria-pressed', i === lv); }); const left = 3 - used.reduce((a, b) => a + b, 0), live = mode === 'talk';
    ah.textContent = mode === 'ring' || mode === 'load' ? 'Not clear? Ask the caller to repeat. You can use each sentence once.' : left ? 'Ask the caller to repeat (' + left + ' left)' : 'No more repeats in this call'; ab.forEach((b, k) => { b.disabled = !live || !!used[k]; b.classList.toggle('used', !!used[k]); });
    ans.className = 'pf-go m-' + mode; const s = ans.querySelector('span'), lab = { ring: 'Answer', load: 'Connecting…', talk: 'Pause', ask: 'Asking…', hold: 'Go on', end: played ? 'Call again' : 'Answer' }[mode]; s.textContent = lab; ans.disabled = mode === 'load' || mode === 'ask';
    if(mode === 'ring') tm.textContent = 'Incoming call'; if(mode === 'load') tm.textContent = 'Connecting…'; if(mode === 'hold') tm.textContent = 'Paused'; if(mode === 'end') tm.textContent = 'Call ended';
  }
  ans.addEventListener('click', ev => { if(mode === 'talk' || mode === 'hold'){ ev.stopImmediatePropagation(); pause(); } }, true);
  function kill(){ if(dead) return; dead = true; clearInterval(tick); halt(); hush(); }
  ui(); ready().catch(() => {});
  return { el: w, clip: clip, stop: () => { if(mode === 'talk') pause(); else if(vs){ halt(); if(clipB) clipB.classList.remove('on'); clipB = null; rest(); } }, kill: kill, level: () => low, played: () => played, live: () => mode === 'talk' || mode === 'ask', dbg: { pos: pos, turn: turn, G: G, get mode(){ return mode; }, ask: ask, seek: x => { run(x, N, over); mode = 'talk'; ui(); } } };
}
window.I8_PHONE = { mount: mount, LV: LV };
})();
