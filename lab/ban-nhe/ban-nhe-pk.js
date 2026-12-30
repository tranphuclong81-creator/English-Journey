/* ---------- Đấu PK của bản nhẹ (27/12/2026) ----------
   Cùng luật, cùng bộ câu hỏi, cùng lời nhắn với võ đài 3D (js/class3d-pk.js, lab/pk/src/net.js), nên máy dùng bản nhẹ đấu được với máy dùng bản 3D và ngược lại.
   Chỉ khác phần hình: nền là ảnh chụp võ đài, nhân vật là ảnh, đòn đánh là vài hình CSS. Không có vòng lặp vẽ; khi đang trong trận mới có một nhịp đếm 20 lần mỗi giây.
   Khối CHUNG (giờ mỗi dạng câu, dạng câu, luật ra đòn, hình đồng hồ, biểu đồ, bản đồ) do lab/ban-nhe/build.py chép thẳng từ js/class3d-pk.js để hai bản không lệch nhau.
   js/ban-nhe.js tải tệp này khi em bấm PK lần đầu hoặc nhận lời PK. */
(function(){
'use strict';
window.I8_NHE_PK = function(N){
const { S, BASE, BAN, el, nut, svg, mat, theAnh, gui, bao, line } = N, B = document.body, H = document.documentElement, ten2 = N.tenNgan, P = N.xp;
const clamp = N.kep, PI = Math.PI, CO = Math.cos, SI = Math.sin, lerp = (a, b, u) => a + (b - a) * u, F4 = '"Baloo 2",system-ui,sans-serif', PKD = () => window.I8_PK_DATA;
/*CHUNG*/
/* tên chiêu và hai màu của từng bộ, lấy từ js/class3d.js bằng lab/ban-nhe/chup/chup_pk.py */
const CHIEU = /*CHIEU*/, chieuCua = f => CHIEU[f.l[0]] || ['Chiêu riêng', '#ffd23a', '#fff3b0'];
const LET = ['A', 'B', 'C', 'D'], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, WAIT = 13;
const X = { loa: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6', dung: 'M5 13l5 5L20 7', sai: 'M6 6l12 12M18 6L6 18', ra: 'M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9', mat: 'M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' };

/* ================= Khung màn hình ================= */
const G = el('section'), U = {}; G.id = 'nhePk'; G.hidden = true; G.setAttribute('data-ugc', '1'); G.setAttribute('aria-label', 'Đấu PK');
{ const s = el('style'); s.textContent = `/*CSS*/`; document.head.appendChild(s); }
[['n', 'p-nen'], ['f0', 'p-f l'], ['f1', 'p-f r'], ['b', 'p-b'], ['h', 'p-h'], ['w', 'p-w'], ['fx', 'p-fx'], ['v', 'p-v'], ['c', 'p-c'], ['k', 'p-k'], ['t', 'p-t'], ['d', 'p-d'], ['e', 'p-e'], ['q', 'p-q'], ['m', 'p-m']].forEach(([k, c]) => { U[k] = el('div', c); U[k].hidden = true; G.appendChild(U[k]); });
U.t.setAttribute('role', 'status'); U.a = el('div', 'p-a'); U.d.appendChild(U.a); const quitB = nut('p-x', null, () => hoiThoat()); quitB.hidden = true; G.appendChild(quitB); B.appendChild(G);
const show = (e, v) => { e.hidden = v === false; };
function mat0(){ const v = !!D || !U.m.hidden; if(G.hidden === v) G.hidden = !v; G.classList.toggle('tran', !!D); H.classList.toggle('nhe-pk', v); }
let doc = false, thap = false;
function khung(){ const w = innerWidth, h = innerHeight; doc = w / h < .86; thap = !doc && h <= 520; const u = doc ? clamp(Math.min(w / 390, h / 800), .78, 1.7) : clamp(Math.min(w / 1366, h / 768), .5, 1.3); G.style.setProperty('--p', u.toFixed(4) + 'px'); G.classList.toggle('doc', doc); G.classList.toggle('thap', thap); if(D){ U.n.style.backgroundImage = nen(); if(D.q && !U.b.hidden) veCau(); cao(); } }
const nen = () => 'url("' + BASE + 'img/nhe/pk-' + (doc ? 'd' : 'n') + '.webp?v=1")';
/* ô trả lời cao bao nhiêu thì bảng và hai bạn đứng cao hơn bấy nhiêu */
function cao(){ const h = U.d.hidden ? 0 : U.d.offsetHeight; G.classList.toggle('trong', !h); if(h) G.style.setProperty('--dh', h + 'px'); }

/* ================= Tiếng =================
   Tải tệp một lần và giữ bản nén, tới lúc phát mới giải mã đúng đoạn cần. Giải mã cả tệp như bản 3D tốn khoảng 100 MB bộ nhớ, máy yếu không kham nổi. */
const AU = { ac: null, out: null, mu: null, F: {}, src: [], run: 0 }, coTieng = () => { try{ return I8_SND.prefs().sfx !== false; }catch(e){ return true; } };
function actx(){ if(!AU.ac){ try{ if(navigator.audioSession) navigator.audioSession.type = 'playback'; }catch(e){} const c = AU.ac = new (window.AudioContext || window.webkitAudioContext)(); AU.out = c.createDynamicsCompressor(); AU.out.threshold.value = -9; AU.out.ratio.value = 5; AU.out.connect(c.destination); AU.mu = c.createGain(); AU.mu.gain.value = 0; AU.mu.connect(AU.out); } return AU.ac; }
function mo_tieng(){ try{ const c = actx(); if(c.state !== 'running') c.resume(); }catch(e){} }
/* tìm từng khung của tệp mp3 để cắt đúng chỗ */
function khungMp3(u){
  const B1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], B2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] }, K = []; let i = 0, sr = 0, spf = 0;
  if(u[0] === 73 && u[1] === 68 && u[2] === 51) i = 10 + ((u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | u[9] & 127);
  while(i + 4 <= u.length){ const v = u[i + 1] >> 3 & 3, b = u[i + 2] >> 4, s = u[i + 2] >> 2 & 3; if(u[i] !== 255 || (u[i + 1] & 224) !== 224 || (u[i + 1] >> 1 & 3) !== 1 || v === 1 || !b || b === 15 || s === 3){ i++; continue; } sr = SR[v][s]; spf = v === 3 ? 1152 : 576; const n = Math.floor((v === 3 ? 144 : 72) * (v === 3 ? B1 : B2)[b] * 1000 / sr) + (u[i + 2] >> 1 & 1); K.push(i); i += n; }
  if(K.length){ const t = String.fromCharCode.apply(null, u.subarray(K[0], K[0] + 48)); if(/Xing|Info/.test(t)) K.shift(); } K.push(Math.min(i, u.length)); return { K, sr, spf };
}
const tepTieng = n => AU.F[n] || (AU.F[n] = fetch(BASE + 'audio/play/' + n + '.mp3').then(r => { if(!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => { const u = new Uint8Array(b), q = Object.assign({ u, D: {} }, khungMp3(u)); if(!AU.F[n]) return q; AU.F[n].q = q; return q; }).catch(e => { delete AU.F[n]; throw e; }));
const giaiMa = b => new Promise((ok, no) => { const p = actx().decodeAudioData(b, ok, no); if(p && p.catch) p.catch(() => {}); });
function doan(n, s, q){
  if(q.D[n]) return q.D[n]; const o = q.D[n] = { off: 0 }, a = Math.max(0, Math.floor(((s[1] - .02) * q.sr + 1105) / q.spf) - 3), b = Math.min(q.K.length - 1, Math.ceil(((s[1] + s[2] + .1) * q.sr + 1105) / q.spf) + 1); o.off = Math.max(0, (s[1] * q.sr + 1105 - a * q.spf) / q.sr);
  const ca = () => (q.ca || (q.ca = giaiMa(q.u.slice().buffer))).then(x => { o.b = x; o.off = s[1]; });
  o.p = q.ca ? ca() : giaiMa(q.u.slice(q.K[a], q.K[b]).buffer).then(x => { if(x.duration < s[2] * .8) return ca(); o.b = x; }, ca); o.p.catch(() => { delete q.D[n]; }); return o;
}
/* phát một tiếng: g độ to, r cao độ, at trễ mấy giây, must: vẫn phát khi đã tắt tiếng (câu nghe) */
function snd(n, g, o){
  o = o || {}; const s = PKD() && PKD().snd[n], f = s && AU.F[s[0]]; if(!s) return 0; if(!AU.ac || AU.ac.state !== 'running' || !f || !f.q || !coTieng() && !o.must) return s[2]; const c = AU.ac, t = c.currentTime + (o.at || 0), d = doan(n, s, f.q), k = AU.run;
  const phat = () => { if(k !== AU.run || c.currentTime - t > .4 && !o.must) return; const a = c.createBufferSource(), v = c.createGain(); a.buffer = d.b; a.playbackRate.value = o.r || 1; v.gain.value = g == null ? 1 : g; a.connect(v); v.connect(AU.out); a.start(Math.max(c.currentTime, t), d.off, s[2] + .04); AU.src.push(a); a.onended = () => { const i = AU.src.indexOf(a); if(i >= 0) AU.src.splice(i, 1); }; if(/^[lw]:/.test(n)) delete f.q.D[n]; };
  if(d.b) phat(); else d.p.then(phat, () => {}); return s[2];
}
function im(){ AU.run++; for(const s of AU.src.splice(0)){ try{ s.onended = null; s.stop(); }catch(e){} } }
function nhac(g, tc){ tc = tc || .6; if(!AU.ac) return; const c = AU.ac, q = AU.nh; if(g > 0 && !AU.ms && q){ const s = AU.ms = c.createBufferSource(); s.buffer = q; s.loop = true; s.loopStart = .3; s.loopEnd = .3 + PKD().loop; s.connect(AU.mu); s.start(0, .3); } AU.mu.gain.cancelScheduledValues(c.currentTime); AU.mu.gain.setTargetAtTime(coTieng() ? g : 0, c.currentTime, tc / 2.5); if(g <= 0 && AU.ms){ const s = AU.ms; AU.ms = null; try{ s.stop(c.currentTime + tc * 2); }catch(e){} } }
const needA = Q => [...new Set(Q.map(q => (PKD().snd['l:' + q.id] || [])[0]).filter(Boolean))], hasA = q => { const s = PKD().snd['l:' + q.id]; return !!(s && AU.F[s[0]] && AU.F[s[0]].q); }, LSN = /^(listen|hear|lsx|tyl)$/;
/* tải câu hỏi và tiếng; gọi mấy lần cũng chỉ tải một lần */
let prep = null, sanSang = 0;
function chuanBi(on){
  if(prep) return prep; const b = v => { sanSang = v; if(chuanBi.on) chuanBi.on(v); }; if(on) chuanBi.on = on;
  return prep = (async () => { b(.1); if(!PKD()) await new Promise((ok, no) => { const s = el('script'); s.src = BASE + 'js/pk-data.js'; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('pk-data')); }; document.head.appendChild(s); }); b(.5); new Image().src = BASE + 'img/nhe/pk-' + (doc ? 'd' : 'n') + '.webp?v=1'; let n = 0; await Promise.all(['pk-fx', 'pk-voice'].map(f => Promise.race([tepTieng(f).catch(() => {}), new Promise(r => setTimeout(r, 9000))]).then(() => b(.5 + ++n * .25)))); b(1);
    tepTieng('pk-music').then(q => giaiMa(q.u.buffer)).then(x => { AU.nh = x; delete AU.F['pk-music']; if(D && /^(go|ask|wait|show)$/.test(D.st)) nhac(.5, 1.2); }).catch(() => {}); ['card', 'pick', 'right', 'wrong', 'charge', 'shoot', 'hit', 'ooh'].forEach(k => { const s = PKD().snd[k], f = AU.F[s[0]]; if(f && f.q) try{ doan(k, s, f.q); }catch(e){} }); })().catch(e => { prep = null; throw e; });
}

/* ================= Hình trong câu hỏi: cắt từ tấm lớn, hoặc vẽ thẳng (đồng hồ, biểu đồ, bản đồ) ================= */
const IMG = {}, SHI = {}, SHM = {}; for(const g in SHT) SHT[g][3].forEach((n, i) => SHM[g[0] + '_' + n] = [g, i]);
function tam(n){ return SHI[n] || (SHI[n] = new Promise((ok, no) => { const i = new Image(); i.onload = () => { ok(i); setTimeout(() => delete SHI[n], 15000); }; i.onerror = () => { delete SHI[n]; no(new Error(n)); }; i.src = BASE + 'img/pk/' + n + '.webp'; })); }
function hinh(k){ const m = SHM[k]; if(!m) return Promise.reject(new Error(k)); return IMG[k] || (IMG[k] = tam(m[0]).then(i => { const [w, h, c] = SHT[m[0]], e = el('canvas'); e.width = w; e.height = h; e.getContext('2d').drawImage(i, m[1] % c * w, (m[1] / c | 0) * h, w, h, 0, 0, w, h); return e; }).catch(e => { delete IMG[k]; throw e; })); }
const vuong = q => typeof q.pic === 'string' ? q.pic[0] !== 'w' : q.pic.t === 'clock';
function theHinh(q){
  const p = q.pic, c = el('canvas', 'p-anh'), sq = vuong(q), w = c.width = sq ? 640 : typeof p === 'string' ? 900 : 1000, h = c.height = sq ? 620 : typeof p === 'string' ? 600 : 618, x = c.getContext('2d'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Hình của câu hỏi');
  if(typeof p === 'string'){ const wh = p[0] === 'w', g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, wh ? '#bfe3ff' : '#ffffff'); g.addColorStop(1, wh ? '#e9f7ff' : '#dcecff'); const ve = e => { x.fillStyle = g; x.fillRect(0, 0, w, h); if(!e) return; const s = wh ? Math.max(w / e.width, h / e.height) : Math.min(w * .94 / e.width, h * .94 / e.height), a = e.width * s, b = e.height * s; x.imageSmoothingQuality = 'high'; x.drawImage(e, (w - a) / 2, (h - b) * (wh ? .62 : .5), a, b); }; ve(); hinh(p).then(ve, () => { ve(); para(x, q.k === 'pic' ? q.vi : 'Không tải được hình', w / 2, h / 2, w * .86, h * .7, 60, '#4d4663', '#c8322a', 800); }); }
  else { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); if(p.t === 'clock') clockPic(x, p, w / 2, h / 2, Math.min(w, h) * .44); else if(p.t === 'map') mapPic(x, p, 0, 0, w, h); else chartPic(x, p, 0, 0, w, h); }
  return c;
}

/* ================= Bảng câu hỏi ================= */
/* chữ có **đậm vàng** và ô trống ___ */
function chu(e, t){ String(t).split('**').forEach((s, i) => { const o = i % 2 ? el('b') : null; s.split('___').forEach((q, j) => { if(j) (o || e).appendChild(el('u')); if(q) (o || e).append(q); }); if(o) e.appendChild(o); }); return e; }
/* q: câu hỏi; st 'show' thì hiện đáp án */
function veCau(){
  const q = D.q, st = D.st === 'show' || D.st === 'fin' ? 'show' : 'ask', a = D.ans, b = U.b, r = el('div', 'p-r'), nd = el('div', 'p-nd'), tx = el('div', 'p-tx'); b.textContent = ''; const n = Math.min(D.n, D.tot);
  r.append(el('i', 'p-so', n + '/' + D.tot), el('span', null, q.ins), el('em', null, D.plq)); b.appendChild(r); nd.className = 'p-nd' + (q.pic ? ' co' + (vuong(q) ? ' vu' : '') : '');
  if(st === 'show'){ const t = el('p', 'dap'); chu(t, a.t.includes('**') ? a.t : '**' + a.t + '**'); tx.appendChild(t); if(a.vi) tx.appendChild(chu(el('p', 'phu'), a.vi)); if(a.en && !q.pic) tx.appendChild(chu(el('p', 'en'), a.en)); }
  else { if(q.main) tx.appendChild(chu(el('p', 'cau'), q.main)); if(q.sub) tx.appendChild(chu(el('p', 'phu'), q.sub)); }
  if(q.pic) nd.appendChild(D.anh || (D.anh = theHinh(q))); if(tx.childNodes.length) nd.appendChild(tx); b.appendChild(nd); const g = el('div', 'p-gi'); g.appendChild(D.vach || (D.vach = el('i'))); b.appendChild(g);
  /* cỡ chữ: bắt đầu to rồi nhỏ dần tới khi vừa bảng */
  const L = String(st === 'show' ? a.t + (a.vi || '') + (a.en || '') : (q.main || '') + (q.sub || '')).length; let f = q.pic ? 36 : q.big && st !== 'show' ? 70 : L < 24 ? 56 : L < 60 ? 46 : L < 110 ? 39 : 33; if(doc) f *= q.pic ? .7 : q.big ? .72 : .66; if(thap) f *= 1.06;
  for(let i = 0; i < 26; i++){ tx.style.fontSize = 'calc(' + f.toFixed(1) + '*var(--p))'; if(tx.scrollHeight <= nd.clientHeight + 1 && tx.scrollWidth <= tx.clientWidth + 1 && (!q.pic || nd.scrollHeight <= nd.clientHeight + 1)) break; f *= .93; }
}
/* vạch giờ ở chân bảng: để trình duyệt tự thu, không vẽ lại từng khung */
function vach(u, s){ const e = D.vach; if(!e) return; e.style.transition = 'none'; e.style.transform = 'scaleX(' + u + ')'; e.classList.remove('gap'); if(s){ void e.offsetWidth; e.style.transition = 'transform ' + s + 's linear'; e.style.transform = 'scaleX(0)'; } }

/* ================= Hai bạn, thanh máu, hiệu ứng ================= */
const FT = s => s ? D.R : D.L; let HB = [];
function dungBan(s){ const f = FT(s), e = U['f' + s], g = el('div', 'p-ng'), i = el('div', 'p-in'); e.textContent = ''; i.appendChild(theAnh(f.uid, f.l, f.o)); g.appendChild(i); e.appendChild(g); e.className = 'p-f ' + (s ? 'r' : 'l') + (f.o && f.l[0] === 90 ? ' th' : ''); f.e = e; f.g = g; }
function dang(s, k){ const f = FT(s); if(!f || !f.g) return; f.g.className = 'p-ng ' + k; }
function dungHud(){
  U.h.textContent = ''; HB = [0, 1].map(s => { const f = FT(s), d = el('div', s ? 'r' : 'l'), x = el('div'), b = el('b'), v = el('i', null, String(Math.max(0, D.hp[s]))), h = el('div', 'hp'), u = el('u'), j = el('i'), c = el('div', 'cb'), st = el('em'), ds = [0, 1, 2].map(() => el('i')); b.append(el('span', null, ten2(f.n)), v); h.append(u, j); c.append(...ds, st); x.append(b, h, c); d.append(mat(f.uid, f.l, f.o), x); U.h.appendChild(d); return { d, v, u, j, ds, st }; }); hud();
}
function hud(){ HB.forEach((h, s) => { const v = Math.max(0, D.hp[s]), k = D.cb[s] > 0 && D.cb[s] % 3 === 0 ? 3 : D.cb[s] % 3; h.v.textContent = v; h.j.style.transform = h.u.style.transform = 'scaleX(' + (v / 100).toFixed(3) + ')'; h.ds.forEach((e, i) => e.classList.toggle('on', i < k)); }); }
const status = (s, t) => { if(HB[s]) HB[s].st.textContent = t; };
let tT = 0; function toast(t, d){ clearTimeout(tT); if(!t){ show(U.t, false); return; } U.t.textContent = t; show(U.t); if(d) tT = setTimeout(() => show(U.t, false), d * 1000); }
/* chữ lớn giữa màn hình */
let cT = 0; function shout(t, o){ o = o || {}; clearTimeout(cT); U.c.textContent = ''; U.c.appendChild(el('b', o.w ? 'w' : '', t)); if(o.sub) U.c.appendChild(el('span', null, o.sub)); show(U.c); U.c.style.animation = 'none'; void U.c.offsetWidth; U.c.style.animation = ''; cT = setTimeout(() => show(U.c, false), (o.d || 1.1) * 1000); }
const them1 = (c, ms, st) => { const e = el('i', c); Object.assign(e.style, st || {}); U.fx.appendChild(e); setTimeout(() => e.remove(), ms); return e; };
/* tâm người trên màn hình */
function tamNguoi(s){ const r = U['f' + s].getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .55, r.height]; }
/* quả cầu sáng bay từ A tới B rồi gọi xong() */
function bay(A, Z, c, pw, ms, xong){
  const k = A[2] * .46 * pw, e = them1('p-cau', ms + 260, { width: k + 'px', height: k + 'px', left: A[0] - k / 2 + 'px', top: A[1] - k / 2 + 'px', background: 'radial-gradient(circle,#fff 0 18%,' + c[1] + ' 34%,' + c[0] + ' 52%,transparent 70%)' });
  if(e.animate) e.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .24 }, { transform: 'translate(' + (Z[0] - A[0]) + 'px,' + (Z[1] - A[1]) + 'px) scale(1.1)', opacity: 1 }], { duration: ms, easing: 'cubic-bezier(.5,.1,.9,.6)', fill: 'forwards' }); setTimeout(() => { e.remove(); }, ms); after(ms / 1000, xong);
}
function no(Z, c, pw){
  const k = Z[2] * 1.05 * pw; them1('p-no', 620, { width: k + 'px', height: k + 'px', left: Z[0] - k / 2 + 'px', top: Z[1] - k / 2 + 'px', background: 'radial-gradient(circle,#fff 0 12%,' + c[1] + ' 26%,' + c[0] + '99 44%,transparent 66%)' }); if(calm) return;
  for(let i = 0; i < 8; i++){ const a = i * PI / 4 + .3, r = k * (.5 + (i % 3) * .1), z = Math.max(7, k * .07), e = them1('p-sao', 720, { width: z * 2 + 'px', height: z * 2 + 'px', left: Z[0] - z + 'px', top: Z[1] - z + 'px', background: i % 2 ? c[0] : c[1] }); if(e.animate) e.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: 'translate(' + (CO(a) * r).toFixed(1) + 'px,' + (SI(a) * r * .9 + 14).toFixed(1) + 'px) rotate(160deg) scale(1)', opacity: 0 }], { duration: 680, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'forwards' }); }
}
function rung(){ if(calm) return; U.b.classList.remove('rung'); void U.b.offsetWidth; U.b.classList.add('rung'); }

/* ================= Tự gõ đáp án ================= */
let TY = null; const touchK = () => matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 560, tyEq = (a, b) => a.toLowerCase().replace(/z/g, 's') === b.toLowerCase().replace(/z/g, 's');
function typeBox(q){
  const a = U.a, w = q.o[0], kb = touchK() && !D.see, row = el('div', 'tyr'); a.className = 'p-a ty'; row.style.setProperty('--n', w.length); TY = { w, L: [...w].map((c, i) => i < (q.fl || 0) ? c : ''), fx: [...w].map((c, i) => i < (q.fl || 0)), B: [...w].map(() => { const e = el('i'); row.appendChild(e); return e; }), row, h: 0, lock: 0 }; a.replaceChildren(row);
  if(kb){ const k = el('div', 'tyk'); ['qwertyuiop', 'asdfghjkl', 'zxcvbnm<'].forEach(r => { const d = el('div'); for(const c of r){ const b = nut(c === '<' ? 'del' : '', c === '<' ? 'Xóa' : c); b.onpointerdown = e => { e.preventDefault(); tyKey(c); }; b.onclick = e => { if(!e.detail) tyKey(c); }; d.appendChild(b); } k.appendChild(d); }); a.appendChild(k); }
  else a.appendChild(el('p', 'tyh', D.see ? 'Hai bạn đang tự gõ đáp án.' : 'Gõ bằng bàn phím. Đủ chữ là tự gửi, sai thì gõ lại.')); tyDraw();
}
function tyDraw(){ const n = TY.L.findIndex(c => !c); TY.B.forEach((e, i) => { e.textContent = TY.L[i]; e.className = (TY.fx[i] ? 'fx' : TY.L[i] ? 'in' : '') + (i === n ? ' cur' : ''); }); }
function tyKey(c){ if(!TY || !D || D.see || D.st !== 'ask' || D.pick[0] >= 0 || D.meNo || D.pause || TY.lock > D.clk) return; if(c === '<'){ for(let i = TY.L.length - 1; i >= 0; i--) if(TY.L[i] && !TY.fx[i]){ TY.L[i] = ''; break; } tyDraw(); return; } const n = TY.L.findIndex(x => !x); if(n < 0) return; TY.L[n] = c; snd('pick', .3, { r: 1.25 }); tyDraw(); tyFull(); }
function tyFull(){ if(D.see || TY.L.some(c => !c)) return; if(tyEq(TY.L.join(''), TY.w)){ choose(0, D.ai); const k = U.a.querySelector('.tyk,.tyh'); if(k) k.remove(); return; } TY.lock = D.clk + .5; TY.row.classList.add('bad'); snd('tock', .9); const t = TY; setTimeout(() => { if(TY !== t) return; t.row.classList.remove('bad'); if(D && D.st === 'ask'){ t.L = t.L.map((c, i) => t.fx[i] ? c : ''); tyDraw(); } }, 430); }
/* gần hết giờ mà chưa ra thì mở thêm một, hai chữ */
function tyTick(u){ if(!TY || D.pick[0] >= 0 || TY.lock > D.clk) return; const st = u > .7 ? 2 : u > .42 ? 1 : 0; if(st <= TY.h) return; TY.h = st; const free = TY.fx.map((f, i) => f ? -1 : i).filter(i => i >= 0); if(free.length < 3) return; const i = TY.fx[0] && st === 1 ? free[free.length - 1] : free[0]; TY.fx[i] = true; TY.L[i] = TY.w[i]; tyDraw(); snd('card', .5, { r: 1.3 }); tyFull(); }
function tyShow(ok){ const k = U.a.querySelector('.tyk,.tyh'); if(k) k.remove(); const g = el('div', 'tyg'); [0, 1].forEach(s => g.appendChild(el('em', (s ? 'b' : 'a') + (ok[s] ? '' : ' x'), whoN(s, 1) + (ok[s] ? ' đúng, ' + D.pt[s].toFixed(1).replace('.', ',') + ' giây' : ' chưa ra')))); TY.L = [...TY.w]; TY.fx = TY.fx.map(() => false); tyDraw(); TY.row.classList.add(ok[0] || D.see && ok[1] ? 'ok' : 'no'); U.a.appendChild(g); TY = null; }

/* ================= Đấu với bạn thật: cùng cách nói chuyện với lab/pk/src/net.js ================= */
let MCH = null, LATE = null, Q0 = null, NT = 0; const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cap1 = t => t[0].toUpperCase() + t.slice(1);
const capX = () => P.owner || !P.ready || !P.ready() ? 0 : Math.min(P.bal(), P.max || 50), note = t => D ? toast(t, 4.5) : bao(t), my = () => S.peer || '';
/* đường tin riêng của trận (js/class3d-boot.js, LINE.duel): có tin là gửi ngay, không xếp hàng chung với chỗ đứng của cả lớp */
const DUN = () => window.I8_LINE && I8_LINE.duel || null, same = (m, a) => !!m && (m.peer === a.peer || !!m.uid && !!a.uid && m.uid === a.uid);
function duOpen(m){ const d = DUN(); if(d) d.open(m.id, m.uid, q => hear(Object.assign({}, m.ng, { peer: m.peer, uid: m.uid, n: m.name, q }), 1)); }
function tell(q){ Q0 = q ? Object.assign({ v: 1 }, q) : null; const l = line(); if(l) Promise.resolve(l.presence({ q: Q0 })).catch(() => {}); if(Q0 && Q0.to){ const d = DUN(); if(d) d.say(Q0.id, Q0); } gui(); }
/* bạn của trận này đang có mặt không, kể cả khi vừa tải lại trang nên mã máy đã khác */
const thoM = m => { const l = line(); return tho(m.peer) || l && m.uid && l.peers().find(p => !p.isMe && p.by === m.uid && p.presence && p.presence.v === 1) || null; }, opOn = m => { if(thoM(m)) return true; const d = DUN(); return !!d && Date.now() - d.heard(m.id) < 20000; };
/* một bạn đang có mặt, theo mã máy */
const tho = id => { const l = line(); return l && l.peers().find(p => p.peer === id && p.presence && p.presence.v === 1) || null; };
function nguoi(p){ const s = p.presence, l = Array.isArray(s.l) ? s.l : [], o = !!s.o; return { peer: p.peer, uid: p.by || String(s.u || p.peer), n: (String(s.n || '').trim() || (o ? 'Thầy Long' : 'Bạn mới')).slice(0, 40), o, l: [o ? (typeof s.ts === 'number' ? s.ts | 0 : 90) : clamp(l[0] | 0, 0, 999), clamp(l[1] | 0, 0, 7)], q: s.q && typeof s.q === 'object' ? s.q : null }; }
const tui = () => { N.doTui(); const t = N.TUI; return { uid: t.uid, n: t.n, o: t.o, l: t.l.slice() }; };
/* hộp nhỏ giữa màn hình */
function nbox(t, p, bs){ const d = el('div', 'p-ho'), z = el('div', 'p-z'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', t); d.append(el('b', null, t)); if(p) d.append(el('p', null, p)); if(bs && bs.length){ bs.forEach(([x, f, go]) => z.appendChild(nut(go ? 'go' : '', x, f))); d.appendChild(z); } U.m.replaceChildren(d); U.m.className = 'p-m'; show(U.m); mat0(); const f = z.querySelector('button'); if(f) f.focus({ preventScroll: true }); return d; }
function nshut(){ show(U.m, false); U.m.textContent = ''; BG = null; mat0(); }
const stakeTx = s => s ? 'cược ' + s + ' XP mỗi bên' : 'đấu vui, không cược XP', modeTx = m => MTX[m] || MTX.mix;
function nhipCho(){ if(!NT) NT = setInterval(cho, 400); }
function sendAsk(a, s, m){ if(!line() || MCH && !(D && D.st === 'end')) return; const id = nid(); MCH = { id, host: true, peer: a.peer, uid: a.uid, name: a.n, ng: a, s, m, st: 'ask', t: Date.now() }; duOpen(MCH); nhipCho(); tell({ k: 'ask', id, to: a.peer, s, m }); const d = nbox('Đã mời ' + a.n + ', chờ bạn trả lời', cap1(stakeTx(s)) + '. ' + cap1(modeTx(m)) + '.', [['Hủy', () => drop()]]), q = el('p', 'p-vt'); d.insertBefore(q, d.lastChild); MCH.lab = q; }
function drop(why){ const m = MCH; MCH = null; nshut(); if(m) tell(m.st === 'ask' ? null : { k: 'no', id: m.id, to: m.peer, w: why || 'no' }); if(why && m) note(why); }
/* nhận lời: hộp mời (js/gop-tien-ich.js) đã gửi "yes", ở đây dựng tiếp trận */
function nhan(o){ if(D && D.see) thoatTran(1); WT = null; if(D && D.st !== 'end'){ tell(null); return false; } const r = tho(o.peer); if(!r){ note('Bạn vừa mời em đã rời lớp.'); tell(null); return false; } const a = nguoi(r); if(D) thoatTran(1); MCH = { id: o.id, host: false, peer: a.peer, uid: a.uid, name: a.n, ng: a, s: clamp(o.s | 0, 0, 50), m: o.m, st: 'yes', t: Date.now() }; duOpen(MCH); nhipCho(); mo_tieng(); tell({ k: 'yes', id: o.id, to: a.peer, s: MCH.s }); nbox('Đang vào trận với ' + a.n, ''); if(a.q) hear(a); return true; }
/* hai bạn cùng lúc mời nhau: coi như đồng ý luôn, bạn có mã nhỏ hơn làm chủ trận */
function asked(a){ const q = a.q; if(!MCH || MCH.st !== 'ask' || !same(MCH, a) || q.id === MCH.id) return; const s = Math.min(MCH.s, q.s | 0); if(String(my()) < String(a.peer)){ MCH.s = s; begin(); } else { MCH = Object.assign({}, MCH, { id: q.id, host: false, s, m: q.m, st: 'yes', t: Date.now() }); duOpen(MCH); tell({ k: 'yes', id: q.id, to: a.peer, s }); nbox('Hai bạn cùng mời nhau', 'Đang vào trận…'); } }
function hear(a, dir){
  const q = a.q; if(!q || q.v !== 1 || typeof q.id !== 'string' || !dir && q.to !== my() && !(MCH && q.id === MCH.id && same(MCH, a))) return;
  if(q.k === 'yes' && !MCH && LATE && LATE.id === q.id && Date.now() - LATE.t < 28000 && !(D && D.st !== 'end')){ MCH = LATE; LATE = null; MCH.st = 'ask'; nhipCho(); } if(q.k === 'ask'){ asked(a); return; } if(!MCH || !same(MCH, a) || q.id !== MCH.id) return; if(!dir) MCH.peer = a.peer; if(q.k === 'wait'){ if(MCH.st === 'yes') MCH.wt = 1; return; }
  if(q.k === 'no'){ const m = MCH; MCH = null; tell(null); nshut(); if(m.st === 'hold' || m.st === 'ready') giveBack(m); const W = { busy: a.n + ' đang bận, em mời lại sau nhé.', exam: a.n + ' đang làm bài thi, em mời lại sau nhé.', time: a.n + ' chưa trả lời trong 10 giây.', no: a.n + ' không nhận lời lần này.', err: 'Máy của ' + a.n + ' chưa mở được võ đài.' }; note(W[q.w] || 'Trận đấu chưa mở được, em thử lại nhé.'); return; }
  if(q.k === 'yes' && MCH.host && MCH.st === 'ask'){ MCH.s = clamp(Math.min(MCH.s, q.s | 0), 0, 50); begin(); return; }
  if(q.k === 'go' && !MCH.host && MCH.st === 'yes'){ MCH.s = clamp(q.s | 0, 0, MCH.s); MCH.m = PAT[q.m] ? q.m : 'mix'; MCH.Q = (Array.isArray(q.Q) ? q.Q : []).slice(0, 13).map(String); setup(); return; }
  if(q.r) MCH.opR = 1; if(Array.isArray(q.A) && q.A.length >= (MCH.A || []).length){ MCH.A = q.A; if(Array.isArray(q.T)) MCH.T = q.T; } if(typeof q.G === 'number') MCH.opGt = q.G; if(q.k === 'play' && (q.g === undefined || q.g || q.A && q.A.length)) MCH.opG = 1; if(q.k === 'end') MCH.end = q; if(q.k === 'quit') MCH.quit = 1; if(q.k === 'play' || q.k === 'go' || q.k === 'in') goIf();
}
async function begin(){ MCH.st = 'go'; tell({ k: 'wait', id: MCH.id, to: MCH.peer }); const m0 = MCH; try{ await chuanBi(); }catch(e){ if(MCH === m0) drop('Chưa mở được trận đấu, em thử lại nhé.'); return; } if(MCH !== m0) return; const rnd = mulR(Math.random() * 1e9 | 0), L = pickQs(MCH.m, 10, rnd), Y = []; for(let i = 0; i < 30 && Y.length < 3; i++){ const q = pickQs(MCH.m, 1, rnd)[0]; if(!L.includes(q) && !Y.includes(q)) Y.push(q); } MCH.Q = L.concat(Y).map(q => q.id); tell({ k: 'go', id: MCH.id, to: MCH.peer, s: MCH.s, m: MCH.m, Q: MCH.Q, r: 0 }); setup(); }
/* giữ XP cược, đợi bạn sẵn sàng rồi cùng bước vào */
async function setup(){
  if(D) thoatTran(1); const m = MCH, me = () => MCH === m, say = r => m.host ? { k: 'go', id: m.id, to: m.peer, s: m.s, m: m.m, Q: m.Q, r } : { k: 'in', id: m.id, to: m.peer, r }; m.st = 'prep'; m.t = Date.now(); const d = nbox('Đang mở võ đài', 'Đấu với ' + m.name + ', ' + stakeTx(m.s) + '.', [['Hủy', () => me() && drop('Em đã hủy trận.')]]), p = el('p', 'p-vt', '0%'); d.insertBefore(p, d.lastChild); tell(say(0));
  try{ chuanBi.on = v => p.textContent = Math.round(v * 100) + '%'; await chuanBi(); if(!me()) return; { const Bk = PKD().q, L = m.Q.map(id => Bk.find(q => q.id === id)).filter(Boolean); if(L.length !== m.Q.length) throw new Error('pk-q'); L.forEach(q => { if(typeof q.pic === 'string') hinh(q.pic).catch(() => {}); }); await Promise.all(needA(L).map(tepTieng)); if(!me()) return; } m.st = 'hold'; if(m.s && P.hold) await P.hold(m.id, m.s, { u: m.uid, n: m.name }); if(!me()){ giveBack(m); return; } m.held = true; }
  catch(e){ console.warn(e); if(me()) drop('Chưa vào trận được. Em kiểm tra mạng rồi thử lại nhé.'); if(m.s) giveBack(m); return; }
  m.st = 'ready'; m.t = Date.now(); p.textContent = 'Chờ ' + m.name + '…'; tell(say(1)); goIf();
}
function goIf(){ const m = MCH; if(!m || m.st !== 'ready' || !m.opR) return; m.st = 'play'; m.t = Date.now(); m.mine = []; m.tm = []; m.g = 0; m.seen = Date.now(); nshut(); tell(Object.assign({ k: 'play', id: m.id, to: m.peer, r: 1, g: 0, A: [] }, forSee(m))); batDau({ me: tui(), op: m.ng, stake: m.s, mode: m.m, fix: m.Q, net: m }); }
function giveBack(m){ if(m.s && !m.paid && P.done){ m.paid = 1; P.done(m.id, 'd'); } }
const forSee = m => ({ h: m.host ? 1 : 0, s: m.s, m: m.m, Q: m.Q }), netSend = () => { const m = D && D.o.net; if(m) tell(Object.assign({ k: 'play', id: m.id, to: m.peer, r: 1, g: m.g ? 1 : 0, G: m.gt || 0, A: m.mine, T: m.tm }, forSee(m))); };
function netVoid(mine){ const m = D.o.net, n = m.name; m.told = 1; if(mine) tell({ k: 'end', id: m.id, to: m.peer, A: [], e: 0, w: 'void' }); giveBack(m); thoatTran(); note((mine ? n + ' chưa vào được trận.' : 'Trận với ' + n + ' đã hủy vì chờ quá lâu.') + (m.s ? ' XP cược đã trả lại cho em.' : '')); }
function netMine(p, t){ const m = D.o.net; if(m.mine.length >= D.n) return; m.mine.push([p, Math.round(t * 100) / 100]); m.tm.push(Date.now()); netSend(); }
/* cả hai cùng mở đáp án ở một thời điểm: 0,9 giây sau câu trả lời cuối, tính theo đồng hồ chung. Tin tới trễ hơn thế thì chạy nhanh một chút (D.sk) cho kịp bạn */
function duAt(mine,his){const m=D.o.net,d=DUN(),c=d&&d.clock(m.id);if(c==null||!mine||!his)return .45;const w=(Math.max(mine,his-c)+900-Date.now())/1000;if(w<0)D.sk=Math.min(2.5,-w);return Math.min(.9,Math.max(.02,w))}
const rvAt=()=>D.o.net?duAt((D.o.net.tm||[])[D.n-1],(D.o.net.T||[])[D.n-1]):.45;
const netOp = () => { const x = (D.o.net.A || [])[D.n - 1]; return Array.isArray(x) && typeof x[0] === 'number' && typeof x[1] === 'number' ? x : null; };
function netAlive(){ const m = D.o.net, l = line(), on = !l || !l.connected || l.connected(), now = Date.now(); if(!on){ m.off = m.off || now; return now - m.off < 25000 ? 1 : -1; } m.off = 0; if(m.quit) return 0; if(m.end || opOn(m)){ m.seen = now; return 1; } return now - m.seen < 6000 ? 1 : now - m.seen < 45000 ? 2 : 0; }
function netEnd(r, w){ const m = D.o.net; if(!m || m.told) return; m.told = 1; m.res = r; tell({ k: 'end', id: m.id, to: m.peer, A: m.mine, e: r, w: w || '' }); }
function netSettle(r){ const m = D.o.net; if(m.end && m.end.w !== 'left' && typeof m.end.e === 'number' && m.end.e !== -r && !m.quit) r = 0; if(m.paid || !m.s) return { r, bal: null }; m.paid = 1; return { r, bal: P.done ? P.done(m.id, r > 0 ? 'w' : r < 0 ? 'l' : 'd', { ok: D.log.filter(l => l.ok).length }) : null }; }
function cho(){
  const n = Date.now(), m = MCH; if(!m || m.st === 'play'){ clearInterval(NT); NT = 0; return; } { const d = DUN(); if(d) d.hurry(); } if(opOn(m)) m.on = n; const gone = n - (m.on || m.t) > 6000;
  if(m.st === 'ask'){ const l = WAIT - Math.floor((n - m.t) / 1000); if(l <= 0 || gone){ LATE = gone ? null : m; MCH = null; tell(null); nshut(); note(gone ? m.name + ' vừa rời lớp.' : m.name + ' chưa trả lời, em thử lại sau nhé.'); } else if(m.lab) m.lab.textContent = 'Còn ' + Math.min(10, l) + ' giây'; }
  else if(m.st === 'yes' && (n - m.t > (m.wt ? 90000 : 25000) || gone)){ MCH = null; tell(null); nshut(); note('Chưa nối được với ' + m.name + ', em thử lại nhé.'); }
  else if(m.st === 'ready'){ if(m.opR) goIf(); else if(n - m.t > 120000 || gone){ MCH = null; tell(null); nshut(); giveBack(m); note(m.name + ' chưa vào được trận. XP cược đã trả lại cho em.'); } }
  else if((m.st === 'prep' || m.st === 'go') && gone && n - m.t > 8000){ MCH = null; tell(null); nshut(); giveBack(m); note(m.name + ' vừa rời lớp.'); }
}
function netLeave(){ const m = D && D.o.net; if(!m) return; if(D.st !== 'end' && !m.told){ m.told = 1; tell({ k: 'quit', id: m.id, to: m.peer, A: m.mine }); if(m.s && !m.paid && P.done){ m.paid = 1; P.done(m.id, 'l', { quit: 1 }); } } if(MCH === m) MCH = null; const id = m.id; setTimeout(() => { const d = DUN(); if(d) d.close(id); if(!MCH && Q0 && Q0.id === id) tell(null); }, 60000); }

/* ================= Trận đấu ================= */
let D = null, TM = 0, LT = 0;
let recent = []; try{ recent = JSON.parse(localStorage.getItem('c3d-pk-q') || '[]'); }catch(e){}
const after = (s, fn) => { if(!D) return; D.ev.push([D.clk + s, fn]); D.ev.sort((a, b) => a[0] - b[0]); };
const whoN = (s, sh) => { if(!s && !D.see) return 'Em'; const n = FT(s).n; return sh ? n.split(' ').pop() : ten2(n); };
function batDau(o){
  const rnd = mulR(o.seed == null ? Math.random() * 1e9 | 0 : o.seed); clearTimeout(cT); D = { o, rnd, clk: 0, st: 'intro', ev: [], hp: [100, 100], cb: [0, 0], n: 0, tot: 10, Q: pickQs(o.mode, 10, rnd, o.fix), log: [], stake: o.stake, fast: 99, see: o.see || null, L: Object.assign({}, o.me), R: Object.assign({}, o.op), pick: [-1, -1], pt: [0, 0] };
  if(D.see){ const a = D.see.at; D.hp = a.hp.slice(); D.cb = a.cb.slice(); D.n = a.n; } D.Q.forEach(q => { if(typeof q.pic === 'string') hinh(q.pic).catch(() => {}); }); needA(D.Q).forEach(n => tepTieng(n).catch(() => {}));
  for(const k in U) if(k !== 'a') show(U[k], false); U.fx.textContent = ''; show(U.fx); show(U.n); show(U.f0); show(U.f1); show(quitB); khung(); U.n.style.backgroundImage = nen(); G.classList.remove('ket', 'w0', 'w1', 'hoa'); dungBan(0); dungBan(1); quitB.innerHTML = svg(X.ra); quitB.appendChild(el('span', null, D.see ? 'Thôi xem' : 'Thoát PK')); quitB.setAttribute('aria-label', D.see ? 'Thôi xem' : 'Thoát PK'); mat0(); try{ I8_SND.duck(true); }catch(e){}
  /* màn giới thiệu ngắn: tên hai bạn, mức cược. Vào xem giữa trận thì bỏ qua */
  const nhanh = D.see && (D.n || D.see.g[0] && D.see.g[1]); if(!nhanh){ U.v.textContent = ''; [D.L, D.R].forEach((f, i) => { const d = el('div', i ? 'r' : 'l'); d.append(el('b', null, ten2(f.n)), el('span', null, f.ai ? 'Máy, mức ' + f.lv.toLowerCase() : f.o ? 'Thầy' : chieuCua(f)[0])); U.v.appendChild(d); }); U.v.appendChild(el('i', null, 'PK')); show(U.v); snd('shoot', .5, { at: .15 }); snd('shoot', .5, { at: .5 }); snd('v:welcome', 1, { at: .6 }); if(D.stake) snd('coins', .8, { at: 1.5 });
    after(1.5, () => D.stake ? shout(D.stake + ' XP mỗi bên', { d: 1.4, w: 1, sub: 'Ai thắng thì lấy hết' }) : shout(D.o.net || D.see ? 'Đấu vui' : 'Đấu tập', { d: 1.4, w: 1, sub: 'Không tính XP' })); } after(nhanh ? .1 : 3, toFight); dang(0, 'thu'); dang(1, 'thu'); clearInterval(TM); LT = performance.now(); TM = setInterval(nhip, 50); gui(); return D;
}
function toFight(){ D.st = 'go'; show(U.v, false); show(U.h); dungHud(); nhac(.5, 1.2); const m = D.o.net; if(m){ m.g = 1; m.gt = m.gt || Date.now(); netSend(); if(!m.opG && !m.quit){ D.gate = Date.now(); status(1, 'Đang vào'); toast('Chờ ' + D.R.n + ' vào trận…'); return; } after(duAt(m.gt, m.opGt), ready2); return; } if(D.see){ seeGo(); return; } ready2(); }
function ready2(){ D.gate = 0; toast(''); status(1, ''); after(.15, () => { shout('Sẵn sàng?', { d: 1, w: 1 }); snd('v:ready'); }); after(1.2, () => { shout('Bắt đầu!', { d: .95 }); snd('v:fight'); snd('gong', .7); }); after(2.1, nextQ); }
/* ---- ra câu hỏi ---- */
function nextQ(){
  if(D.see) seeSkip(); D.n++; if(!D.o.net && !D.see && LSN.test(D.Q[D.n - 1].k) && !hasA(D.Q[D.n - 1])){ const L = PKD().q.filter(q => q.k === (D.o.mode === 'com' || D.o.mode === 'g9' ? 'prep' : 'gap') && !D.Q.includes(q)); D.Q[D.n - 1] = L[Math.floor(D.rnd() * L.length)]; }
  const q = D.q = D.Q[D.n - 1], o = q.fix ? ['True', 'False', 'Not given'] : q.o.slice(); if(!q.fix && !q.ty) for(let i = o.length - 1; i > 0; i--){ const j = Math.floor(D.rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  D.op = o; D.ai = o.indexOf(q.o[0]); D.pick = [-1, -1]; D.pt = [0, 0]; D.meNo = D.opNo = D.wt = 0; D.gs = null; D.st = 'ask'; D.t0 = D.clk; D.lim = LIM[q.k]; D.hold = .35; D.lt = 9; D.anh = D.vach = D.ans = null; D.plq = D.n > D.tot ? 'Câu phụ' : PLQ[q.k] || 'Từ vựng'; dang(0, 'nghi'); dang(1, 'nghi'); snd('card', .8); toast('');
  const a = U.a; TY = null; if(q.ty) typeBox(q); else { a.className = 'p-a' + (o.length === 3 ? ' t3' : ''); a.replaceChildren(...o.map((t, i) => { const b = nut('', null, () => choose(0, i)); b.append(el('i', null, LET[i]), el('span', null, t)); b.style.animationDelay = i * .05 + 's'; return b; })); } show(U.d); show(U.b); if(LSN.test(q.k)){ const r = nut('p-rp', null, () => { nhac(.12, .2); const d = snd('l:' + q.id, 1, { must: 1 }); after(d + .2, () => D.st === 'ask' && nhac(.5, .6)); }); r.innerHTML = svg(X.loa); r.appendChild(el('span', null, 'Nghe lại')); a.appendChild(r); } cao(); veCau(); vach(1); status(0, 'Đang nghĩ…'); status(1, 'Đang nghĩ…');
  if(LSN.test(q.k)){ const d = snd('l:' + q.id, 1, { at: .5, must: 1 }); D.hold = .5 + d + .15; nhac(.12, .3); after(D.hold, () => nhac(.5, .8)); } after(D.hold, () => { if(D.st === 'ask') vach(1, D.lim); }); if(D.n === D.tot && D.tot > 4){ shout('Câu cuối!', { d: .9 }); snd('v:final', .9); }
  /* đối thủ máy: nghĩ một lúc rồi chọn, có lúc sai */
  if(D.o.net || D.see){ D.aiT = 1e9; return; } const ai = D.o.op.ai || { acc: .7, a: 2.6, b: 7 }; D.aiT = D.hold + Math.min(D.lim - 1.2, ai.a + D.rnd() * (ai.b - ai.a) + (/^(read|tfx|hdx)$/.test(q.k) ? 8 : /^(pax|chx)$/.test(q.k) ? 5 : q.ty ? 4 : 0)); const ok = D.rnd() < ai.acc; D.aiP = ok ? D.ai : (D.ai + 1 + Math.floor(D.rnd() * (o.length - 1))) % o.length;
}
function choose(s, i){
  if(D && D.see){ seeGuess(i); return; } if(!D || D.st !== 'ask' || D.pick[s] >= 0 || i < 0 || i >= D.op.length || !s && D.meNo) return; D.pick[s] = i; D.pt[s] = s && D.o.net ? D.opT : Math.round(Math.max(.2, D.clk - D.t0 - D.hold) * 100) / 100; if(!s && D.o.net) netMine(canon(D.q).indexOf(D.op[i]), D.pt[0]); dang(s, 'thu');
  if(s){ status(1, 'Đã chọn'); snd('pick', .35, { r: .8 }); } else { status(0, 'Đã chọn'); snd('pick', .9); U.a.classList.add('xong'); [...U.a.children].forEach((b, j) => { if(j === i) b.classList.add('me'); }); if(D.pick[1] < 0) toast('Đã chọn. Chờ ' + D.R.n + '…'); }
}
/* ---- mở đáp án rồi ra đòn ---- */
function reveal(){
  D.st = 'show'; toast(''); const q = D.q, ok = D.pick.map(p => p === D.ai), Bs = q.ty ? [] : [...U.a.querySelectorAll('button:not(.p-rp)')], ls = U.a.querySelector('.p-rp'); if(ls) ls.remove(); U.a.classList.add('xong'); if(q.ty && TY) tyShow(ok);
  Bs.forEach((b, i) => { b.classList.remove('me'); b.classList.add(i === D.ai ? 'ok' : D.pick[0] === i || D.see && (D.pick[1] === i || D.gs === i) ? 'no' : 'dim'); if(D.see && D.gs === i) b.appendChild(el('em', 'g', 'Em đoán')); [0, 1].forEach(s => { if(D.pick[s] === i) b.appendChild(el('em', s ? 'b' : 'a', whoN(s, 1))); }); });
  D.ans = { t: /^(gap|form|prep|link|cox|gpx|fox|idx|wrx|tyg|tyf)$/.test(q.k) && q.main.includes('___') ? q.main.replace('___', '**' + q.o[0] + '**') : /^(col|col2|qty)$/.test(q.k) ? q.main.replace('___', q.o[0]) : q.k === 'chart' && q.main ? q.main.replace('___', q.o[0]) : /^er[rx]$/.test(q.k) ? q.vi : q.k === 'mean' ? q.w : q.o[0], vi: q.k === 'mean' ? q.o[0] : /^er[rx]$/.test(q.k) ? '' : q.vi, en: q.k === 'mean' ? q.vi : q.k === 'word' || q.k === 'tyw' ? q.main : '' };
  cao(); veCau(); vach(0); D.log.push(D.see ? { q, ok: D.gs == null ? null : D.gs === D.ai, pick: D.gs == null ? '' : D.op[D.gs] } : { q, ok: ok[0], pick: D.pick[0] < 0 ? '' : D.op[D.pick[0]], t: D.pt[0] }); if(ok[0]) D.fast = Math.min(D.fast, D.pt[0]);
  snd(ok[0] || D.see && ok[1] ? 'right' : 'wrong', .9); if(q.w && PKD().snd['w:' + q.w]) snd('w:' + q.w, 1, { at: .35 }); const hit = blow(ok, D.pt, D.lim, D.cb, D.o.net && !D.o.net.host ? 1 : 0), w = hit.w; D.cb = hit.cb; D.hq = D.hp.slice(); if(w >= 0) D.hq[1 - w] -= hit.d; hud(); for(let s = 0; s < 2; s++) status(s, ok[s] ? 'Đúng' : D.pick[s] < 0 ? 'Hết giờ' : 'Sai'); dang(0, ok[0] ? 'vui' : 'buon'); dang(1, ok[1] ? 'vui' : 'buon');
  let end; if(hit.both){ end = clash(w, hit.d, hit.sp[w], .95); toast(whoN(w) + ' nhanh hơn ' + Math.abs(D.pt[0] - D.pt[1]).toFixed(1).replace('.', ',') + ' giây', 2.4); } else if(w >= 0) end = attack(w, hit.d, hit.sp[w], .95); else { end = 2.7; toast('Cả hai đều chưa đúng, không ai ra đòn.', 2.6); snd('aww', .5); }
  after(end, () => { if(D.hq) D.hp = D.hq.slice(); const dead = D.hp.some(h => h <= 0), last = D.n >= D.tot; if(dead || last && (D.hp[0] !== D.hp[1] || D.n >= D.tot + 3)) finish(); else { if(last){ if(!D.see && !D.o.net) D.Q.push(...pickQs(D.o.mode, 1, D.rnd)); shout('Câu phụ!', { d: 1 }); } nextQ(); } });
}
const mau = s => { const c = chieuCua(FT(s)); return [c[1], c[2]]; };
function impact(s, dmg, pw){ const Z = tamNguoi(1 - s), c = mau(s); no(Z, c, pw > 1.3 ? 1.35 : 1); if(D.hq) D.hp[1 - s] = D.hq[1 - s]; hud(); if(HB[1 - s]){ const d = HB[1 - s].d; d.classList.remove('dau'); void d.offsetWidth; d.classList.add('dau'); } dang(1 - s, 'dau'); them1('p-mau', 1150, { left: Z[0] + 'px', top: Z[1] - Z[2] * .45 + 'px', color: s ? '#ff8a7a' : '#ffd34a', fontSize: 'calc(' + (pw > 1.3 ? 66 : 50) + '*var(--p))' }).textContent = '−' + dmg; snd(pw > 1.3 ? 'hit2' : 'hit', 1); snd('ooh', pw > 1.3 ? .9 : .5); if(pw > 1.3) rung(); if(D.hp[1 - s] > 0) after(.62, () => dang(1 - s, 'thu')); after(.5, () => dang(s, 'thu')); }
/* một bên ra đòn; sp: chiêu riêng khi đúng ba câu liền. Độ dài bằng bản 3D để hai máy luôn cùng nhịp */
function attack(s, dmg, sp, dl){
  const go = pw => { dang(s, 'danh'); snd('shoot', .9); bay(tamNguoi(s), tamNguoi(1 - s), mau(s), pw, 520, () => impact(s, dmg, pw)); }; if(!sp){ after(dl, () => { dang(s, 'lay'); snd('charge', .75); }); after(dl + .34, () => go(1)); return dl + 2.35; }
  after(dl, () => goi(s)); after(dl + 1.75, () => { dang(s, 'lay'); }); after(dl + 1.95, () => go(1.75)); return dl + 4.25;
}
function goi(s){ const f = FT(s), n = chieuCua(f)[0]; dang(s, 'chieu'); snd('special', .95); snd('v:combo', .9, { at: .1 }); U.k.textContent = n + '!'; U.k.className = 'p-k ' + (s ? 'r' : 'l'); show(U.k); setTimeout(() => show(U.k, false), 1700); }
/* cả hai cùng đúng: hai đòn chạm nhau, ai nhanh hơn thì đòn đi tiếp */
function clash(w, dmg, sp, dl){
  const pre = sp ? 1.75 : 0; if(sp) after(dl, () => goi(w)); after(dl + pre, () => { dang(0, 'lay'); dang(1, 'lay'); snd('charge', .8); });
  after(dl + pre + .34, () => { const A = tamNguoi(0), Z = tamNguoi(1), M1 = [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2 - A[2] * .1, A[2]]; let n = 0; dang(0, 'danh'); dang(1, 'danh'); snd('shoot', .9); snd('shoot', .7, { r: .84, at: .05 }); [A, Z].forEach((q, s) => bay(q, M1, mau(s), 1, 430, () => { if(++n < 2) return; no(M1, ['#ffd76a', '#ffffff'], .9); snd('clash', 1); after(.16, () => bay(M1, tamNguoi(1 - w), mau(w), sp ? 1.5 : .95, 330, () => impact(w, dmg, sp ? 1.5 : .95))); })); }); return dl + pre + 3.3;
}
/* bạn rời trận, mất mạng hoặc vắng quá lâu: người còn lại thắng */
function forfeit(win, why){ if(!D || D.st === 'fin' || D.st === 'end') return; D.gate = 0; D.ev.length = 0; D.hq = null; im(); if(why !== 'me') netEnd(win ? 1 : -1, why === 'left' ? 'left' : 'gone'); D.hp[win ? 1 : 0] = 0; D.hp[win ? 0 : 1] = Math.max(1, D.hp[win ? 0 : 1]); if(!HB.length || U.h.hidden){ show(U.h); dungHud(); } hud(); D.ff = why === 'me' ? 'Em vắng mặt quá lâu nên thua trận này.' : why === 'quit' ? D.R.n + ' đã rời trận.' : D.R.n + ' mất kết nối.'; finish(); if(D) toast(D.ff, 3.2); }
function finish(){
  D.st = 'fin'; toast(''); show(U.d, false); cao(); show(U.b, false); show(U.v, false); show(quitB, false); show(U.q, false); D.pause = false; const w = D.hp[0] === D.hp[1] ? -1 : D.hp[0] > D.hp[1] ? 0 : 1, ko = D.hp.some(h => h <= 0); D.win = w; if(D.o.net) netEnd(w < 0 ? 0 : w ? -1 : 1); nhac(.2, .5); if(w < 0){ shout('Hòa!', { d: 1.8, sub: D.stake ? 'Hai bạn nhận lại XP cược' : '' }); snd('v:draw'); dang(0, 'thang'); dang(1, 'thang'); after(2.3, () => ended(0)); return; }
  dang(1 - w, 'thua'); dang(w, 'vui'); if(ko){ shout('K.O.!', { d: 1.6 }); snd('ko', 1); snd('v:ko', 1, { at: .15 }); rung(); } else { shout('Hết trận!', { d: 1.4 }); snd('gong', .9); }
  after(ko ? 1.35 : 1.2, () => { dang(w, 'thang'); snd('cheer', 1); snd(w && !D.see ? 'lose' : 'win', .85); snd(D.see ? 'v:great' : w ? 'v:lose' : 'v:win', 1, { at: .5 }); if(D.stake) snd('coins', 1, { at: .6 }); for(let i = 0; i < 3; i++) after(.2 + i * .5, () => { const Z = tamNguoi(w); no([Z[0] + (i - 1) * Z[2] * .5, Z[1] - Z[2] * .7, Z[2] * .8], mau(w), .8); }); }); after(ko ? 3.6 : 3.4, () => ended(w ? -1 : 1));
}
/* danh sách các câu đã hỏi ở bảng kết quả */
function logList(){ const l = el('div', 'p-l'); D.log.forEach((o, k) => { const q = o.q, w = el('div'), i = el('i', o.ok == null ? 'n' : o.ok ? '' : 'x'), s = el('span'); if(o.ok == null) i.textContent = k + 1; else i.innerHTML = svg(o.ok ? X.dung : X.sai); s.appendChild(el('b', null, q.w && q.k !== 'gap' && !q.ty ? q.w : q.o[0])); if(q.k === 'tyl' || q.k === 'tyw') s.append(' ' + q.vi); else if(q.w && (q.k === 'mean' || q.k === 'word')) s.append(' ' + (q.k === 'mean' ? q.o[0] : q.vi)); else if(q.k === 'gap') s.append(' ' + q.vi.replace(/^.*? = /, '')); else s.appendChild(el('small', null, q.vi)); if(!o.ok && o.pick) s.appendChild(el('small', null, (D.see ? 'Em đoán: ' : 'Em chọn: ') + o.pick)); w.append(i, s); if(q.w && PKD().snd['w:' + q.w]){ const v = nut('', null, () => snd('w:' + q.w, 1, { must: 1 })); v.setAttribute('aria-label', 'Nghe ' + q.w); v.innerHTML = svg(X.loa); w.appendChild(v); } l.appendChild(w); }); return l; }
function ended(r){
  D.st = 'end'; gui(); G.classList.add('ket', D.win < 0 ? 'hoa' : 'w' + D.win); if(D.see){ seeEnd(); return; } let nb = null; if(D.o.net){ const q = netSettle(r); r = q.r; nb = q.bal; } const d = r * D.stake, e = U.e, ok = D.log.filter(l => l.ok).length, h = el('h2', null, r > 0 ? 'Em thắng!' : r < 0 ? ten2(D.R.n) + ' thắng' : 'Hai bạn hòa'), x = el('div', 'xp' + (r < 0 ? ' lo' : r ? '' : ' dr'), D.stake ? (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(d) + ' XP' : ''), p = el('p', null, (D.ff ? D.ff + ' ' : '') + 'Đúng ' + ok + ' trên ' + D.log.length + ' câu' + (D.fast < 90 ? ', nhanh nhất ' + D.fast.toFixed(1).replace('.', ',') + ' giây' : '') + '.' + (nb == null ? '' : ' Em còn ' + nb + ' XP.')), z = el('div', 'p-z'); x.hidden = !D.stake;
  z.append(nut('go', 'Đấu lại', rematch), nut('', 'Xong', () => thoatTran())); e.replaceChildren(h, x, p, logList(), z); show(e); z.firstChild.focus({ preventScroll: true }); nhac(.28, 1);
}
function rematch(){ const o = D.o; if(o.net){ const m = o.net, r = thoM(m); if(!r){ toast(m.name + ' đã rời lớp.', 3); return; } sendAsk(nguoi(r), Math.min(o.stake, capX()), o.mode); return; } donTran(); batDau(Object.assign({}, o, { seed: null, fix: null })); }
function donTran(){ if(!D) return; netLeave(); im(); clearInterval(TM); TM = 0; clearTimeout(cT); clearTimeout(tT); U.fx.textContent = ''; }
function thoatTran(keep){ if(D && D.see && Q0 && Q0.k === 'see') tell(null); donTran(); D = null; TY = null; if(!keep && MCH && MCH.st === 'ask') drop(); nhac(0, .3); for(const k in U) if(k !== 'a' && k !== 'm') show(U[k], false); show(quitB, false); mat0(); try{ I8_SND.duck(false); }catch(e){} gui(); if(!keep && AU.ac) setTimeout(() => { if(!D && AU.ac && AU.ac.state === 'running') AU.ac.suspend(); }, 900); }
/* thoát giữa trận: hỏi lại một lần, trận có cược thì mất phần cược */
function hoiThoat(){
  if(D && D.see){ thoatTran(); return; } if(!D || D.st === 'end' || D.st === 'fin') return; const d = el('div'), c = D.stake, n = D.R.n, z = el('div', 'p-z'); d.setAttribute('role', 'dialog'); d.append(el('b', null, 'Thoát PK?'), el('p', null, c ? 'Thoát giữa trận thì em mất ' + c + ' XP đã cược, ' + n + ' lấy phần đó.' : D.o.net ? 'Thoát giữa trận thì ' + n + ' thắng.' : 'Trận đấu tập sẽ dừng ở đây.'));
  const a = nut('go', 'Đấu tiếp', () => { show(U.q, false); if(D) D.pause = false; }); z.append(a, nut('', c ? 'Thoát, chịu mất ' + c + ' XP' : 'Thoát', () => { const m = D.o.net && c; thoatTran(); if(m) note('Em đã thoát PK. ' + n + ' lấy ' + c + ' XP cược.'); })); d.appendChild(z); U.q.replaceChildren(d); show(U.q); D.pause = !D.o.net; a.focus({ preventScroll: true });
}
/* ---- nhịp của trận: 20 lần mỗi giây, chỉ đếm giờ và xem tin mới ---- */
function nhip(){
  if(!D){ clearInterval(TM); TM = 0; return; } const now = performance.now(); let dt = (now - LT) / 1000; LT = now; if(D.pause || document.hidden && !D.o.net && !D.see) dt = 0; if(D.sk > 0){ const g = Math.min(D.sk, dt * .6); D.sk -= g; dt += g; } D.clk += dt; D.sw = (D.sw || 0) + dt; if(D.sw > .6){ D.sw = 0; seeChip(); } const m = D.o.net;
  if(D.st === 'intro' && m && m.end && m.end.w === 'void' && !m.told){ netVoid(0); return; }
  if(D.see && !/^(intro|fin|end)$/.test(D.st) && seeTick(dt)) return;
  if(m && !/^(intro|fin|end)$/.test(D.st)){ if(m.end && m.end.w === 'left'){ forfeit(0, 'me'); return; } if(m.end && m.end.w === 'void' && !m.told){ netVoid(0); return; } if(m.quit){ forfeit(1, 'quit'); return; } D.al = (D.al || 0) + dt; if(D.al > .7){ D.al = 0; const v = netAlive(); if(!v){ forfeit(1, 'gone'); return; } if(v < 0 && !D.lost){ D.lost = 1; toast('Mạng của em đang chập chờn…', 6); } if(v === 2 && D.lost !== 2){ D.lost = 2; toast(D.R.n + ' đang nối lại mạng, chờ chút nhé…', 6); } if(v === 1) D.lost = 0; } if(D.gate){ { const d = DUN(); if(d) d.hurry(); } if(m.opG){ D.gate = 0; toast(''); after(duAt(m.gt, m.opGt), ready2); } else if(Date.now() - D.gate > 90000){ netVoid(1); return; } } }
  { const z = D.clk; /* máy khựng vài giây thì làm lần lượt từng việc đúng giờ của nó, không dồn cục rồi tụt lại */ while(D.ev.length && D.ev[0][0] <= z){ const v = D.ev.shift(); if(m) D.clk = Math.max(v[0], z - 60); try{ v[1](); }catch(q){ console.warn('pk', q); } if(!D) return; if(D.st === 'ask') break; } D.clk = z; }
  if(D.st !== 'ask') return; const e = D.clk - D.t0 - D.hold, l = D.lim; if(TY) tyTick(e / l); const r = Math.ceil(l - e); if(r <= 3 && r < D.lt && r > 0){ D.lt = r; snd(r === 1 ? 'tock' : 'tick', .9); if(D.vach) D.vach.classList.add('gap'); }
  if(D.see) seeAsk(e, l);
  else if(m){ const x = netOp(); if(x && D.pick[1] < 0 && !D.opNo){ if(x[0] < 0){ D.opNo = 1; status(1, 'Hết giờ'); } else { D.opT = x[1]; choose(1, D.op.indexOf(canon(D.q)[x[0]])); } } if(e >= l && D.pick[0] < 0 && !D.meNo){ D.meNo = 1; U.a.classList.add('xong'); toast('Hết giờ!', 1); snd('v:time', .8); netMine(-1, l); } const a0 = D.pick[0] >= 0 || D.meNo, a1 = D.pick[1] >= 0 || D.opNo; if(a0 && a1){ D.st = 'wait'; after(rvAt(), reveal); } else if(a0){ const d = DUN(); if(d) d.hurry(); if(e > l + 1 && !D.wt){ D.wt = 1; toast('Chờ ' + D.R.n + '…'); } else if(e > l + 60) forfeit(1, 'left'); } }
  else { if(D.pick[1] < 0 && D.clk - D.t0 >= D.aiT) choose(1, D.aiP); if(D.pick[0] >= 0 && D.pick[1] >= 0){ D.st = 'wait'; after(.45, reveal); } else if(e >= l){ if(D.pick[0] < 0){ toast('Hết giờ!', 1); snd('v:time', .8); } D.st = 'wait'; after(.35, reveal); } }
}

/* ================= Xem trận của bạn khác: dựng lại đúng trận đó từ các câu hai bạn đã trả lời ================= */
let WT = null; const inG = q => q.k === 'play' && (q.g === undefined || !!q.g || Array.isArray(q.A) && q.A.length > 0), ansOf = q => (q && Array.isArray(q.A) ? q.A : []).slice(0, 13).filter(x => Array.isArray(x) && Number.isInteger(x[0]) && typeof x[1] === 'number' && x[1] >= 0 && x[1] < 999);
/* các trận đang đấu: ghép hai bạn có cùng mã trận, chủ trận đứng trước */
function liveM(){ const M = new Map(); for(const p of BAN.values()){ const q = p.q; if(!q || q.v !== 1 || typeof q.id !== 'string' || !/^(go|in|play|end|quit)$/.test(q.k)) continue; if(!M.has(q.id)) M.set(q.id, { id: q.id, P: [] }); M.get(q.id).P.push(p); } return [...M.values()].filter(m => m.P.length === 2 && m.P.some(p => p.q.k === 'play' && Array.isArray(p.q.Q)) && !m.P.some(p => /^(end|quit)$/.test(p.q.k))).map(m => { const g = m.P.findIndex(p => p.q.k === 'play' && p.q.h); if(g === 1 || g < 0 && m.P[0].q.k === 'play' && m.P[0].q.h === 0) m.P.reverse(); return m; }); }
function seeSum(v, k){ const hp = [100, 100], ok = [0, 0]; let cb = [0, 0], i = 0, over = false; while(i < k && !over){ const q = v.Q[i]; if(!q) break; const A = [v.A[0][i], v.A[1][i]], r = A.map(x => x[0] >= 0 && canon(q)[x[0]] === q.o[0]), h = blow(r, A.map(x => x[1]), LIM[q.k], cb, 0); r.forEach((o, s) => { if(o) ok[s]++; }); cb = h.cb; if(h.w >= 0) hp[1 - h.w] -= h.d; i++; over = hp.some(x => x <= 0) || i >= 10 && (hp[0] !== hp[1] || i >= 13); } return { n: i, hp, cb, ok, over }; }
function seeAt(v){ const s = seeSum(v, Math.min(v.A[0].length, v.A[1].length)); return s.over ? seeSum(v, s.n - 1) : s; }
async function watch(id){
  if(MCH && MCH.st !== 'play'){ note('Em đang chờ vào trận PK của mình, hủy lời mời rồi hẵng xem nhé.'); return; } if(D && !D.see && D.st !== 'end') return; mo_tieng(); const get = () => liveM().find(x => x.id === id), bye = t => { WT = null; nshut(); if(t) note(t); }; let m = get(); if(D) thoatTran(1); if(!m){ bye('Trận này vừa kết thúc.'); return; } const me = WT = { id }; nbox('Đang mở võ đài', ten2(m.P[0].n) + ' đấu với ' + ten2(m.P[1].n) + '.', [['Hủy', () => bye()]]); chuanBi.on = null;
  try{ await chuanBi(); }catch(e){ if(WT === me) bye('Chưa mở được võ đài. Em kiểm tra mạng rồi thử lại nhé.'); return; } if(WT !== me) return; m = get(); if(!m){ bye('Trận này vừa kết thúc.'); return; }
  const q = m.P.map(x => x.q).find(x => Array.isArray(x.Q)), ids = q.Q.slice(0, 13).map(String), Q = ids.map(i => PKD().q.find(z => z.id === i)); if(!Q.length || Q.some(z => !z)){ bye('Em tải lại trang rồi vào xem lại nhé.'); return; } const v = { id, P: m.P.map(x => x.peer), Q, A: [[], []], g: [0, 0], end: [null, null], off: [0, 0], quit: -1, gs: 0, gn: 0 }, rd = () => m.P.forEach((x, s) => { if(!x.q || x.q.id !== id) return; const a = ansOf(x.q); if(a.length >= v.A[s].length) v.A[s] = a; v.g[s] = v.g[s] || (inG(x.q) ? 1 : 0); }); rd();
  await Promise.race([Promise.all(needA(Q.slice(seeAt(v).n)).map(n => tepTieng(n).catch(() => {}))), new Promise(r => setTimeout(r, 4000))]); if(WT !== me) return; if(!get()){ bye('Trận này vừa kết thúc.'); return; } rd(); v.at = seeAt(v); bye(); tell({ k: 'see', id }); const ng = x => ({ uid: x.uid, n: x.n, o: x.o, l: x.l.slice() }); batDau({ me: ng(m.P[0]), op: ng(m.P[1]), stake: clamp(q.s | 0, 0, 50), mode: PAT[q.m] ? q.m : 'mix', fix: ids, see: v });
}
function seeGo(){ const v = D.see; seeChip(); if(D.n){ after(.6, nextQ); return; } if(v.g[0] && v.g[1]){ ready2(); return; } D.gate = 1; toast('Chờ hai bạn vào trận…'); }
/* máy người xem chậm hơn hai bạn từ hai câu trở lên thì nhảy tới câu đang hỏi */
function seeSkip(){ const v = D.see; if(Math.min(v.A[0].length, v.A[1].length) - D.n < 2) return; const s = seeAt(v); if(s.n > D.n){ D.hp = s.hp; D.cb = s.cb; D.n = s.n; hud(); } }
const seeOut = t => { thoatTran(); note(t); return true; };
function seeOver(w, t){ D.gate = 0; D.ev.length = 0; im(); D.hp[1 - w] = 0; D.hp[w] = Math.max(1, D.hp[w]); hud(); D.ff = t; finish(); toast(t, 3.4); return true; }
function seeTick(dt){
  const v = D.see; for(let s = 0; s < 2; s++){ const p = tho(v.P[s]), q = p && p.presence.q && p.presence.q.id === v.id ? p.presence.q : null; if(!q){ v.off[s] += dt; continue; } v.off[s] = 0; if(q !== v['q' + s]){ v['q' + s] = q; const a = ansOf(q); if(a.length > v.A[s].length) v.A[s] = a; if(inG(q)) v.g[s] = 1; if(q.k === 'quit') v.quit = s; if(q.k === 'end') v.end[s] = q; } }
  if(v.end.some(e => e && e.w === 'void')) return seeOut('Trận này đã hủy vì một bạn chưa vào được võ đài.'); if(v.quit >= 0) return seeOver(1 - v.quit, ten2(FT(v.quit).n) + ' đã rời trận.'); for(let s = 0; s < 2; s++){ const e = v.end[s]; if(e && (e.w === 'left' || e.w === 'gone')){ const w = e.e > 0 ? s : 1 - s; return seeOver(w, ten2(FT(1 - w).n) + (e.w === 'gone' ? ' mất kết nối.' : ' vắng mặt quá lâu.')); } }
  if(v.off[0] > 15 && v.off[1] > 15 || v.off[0] > 45 || v.off[1] > 45) return seeOut('Mất liên lạc với trận đấu này.'); if(D.gate && v.g[0] && v.g[1]) ready2(); return false;
}
function seeAsk(e, l){
  const v = D.see, x = [0, 1].map(s => v.A[s][D.n - 1]), in0 = D.clk - D.t0, done = s => D.pick[s] >= 0 || (s ? D.opNo : D.meNo); for(let s = 0; s < 2; s++){ const a = x[s]; if(!a || done(s) || !(e >= a[1] - .05 || x[0] && x[1] && in0 > 1.2 + s * .3)) continue; const i = a[0] < 0 ? -1 : D.op.indexOf(canon(D.q)[a[0]]); D.pt[s] = a[1]; if(i < 0){ if(s) D.opNo = 1; else D.meNo = 1; status(s, 'Hết giờ'); } else { D.pick[s] = i; dang(s, 'thu'); status(s, 'Đã chọn'); snd('pick', .6, { r: s ? .8 : 1 }); } }
  if(done(0) && done(1)){ if(LSN.test(D.q.k) && e < 0) im(); D.st = 'wait'; after(.45, reveal); return; } const n = v.end[0] ? 0 : v.end[1] ? 1 : -1; if(n >= 0 && !x[0] && !x[1] && in0 > 1.5){ const r = v.end[n].e | 0, w = r ? r > 0 ? n : 1 - n : -1; if(w < 0) D.hp[1] = D.hp[0]; else if(D.hp[w] <= D.hp[1 - w]) D.hp[1 - w] = Math.max(0, D.hp[w] - 1); D.ev.length = 0; hud(); finish(); return; } if(e > l + 1.5 && !D.wt){ D.wt = 1; toast('Chờ ' + whoN(done(0) ? 1 : 0) + '…'); }
}
function seeGuess(i){ if(D.st !== 'ask' || D.gs != null || D.q.ty || i < 0 || i >= D.op.length) return; D.gs = i; D.see.gn++; if(i === D.ai) D.see.gs++; snd('pick', .7); [...U.a.children].forEach((b, j) => { if(j === i) b.classList.add('me'); }); toast('Em đoán ' + LET[i] + '. Chờ hai bạn trả lời…', 1.8); }
/* số người đang xem */
function seeChip(){ if(!D) return; const id = D.see ? D.see.id : D.o.net ? D.o.net.id : ''; let n = D.see ? 1 : 0, th = 0; if(id) for(const p of BAN.values()) if(p.q && p.q.k === 'see' && p.q.id === id){ n++; if(p.o) th = 1; } const t = D.see ? n > 1 ? n + ' người đang xem' : 'Đang xem' : !n ? '' : th ? n > 1 ? 'Thầy và ' + (n - 1) + ' bạn đang xem' : 'Thầy đang xem' : n + ' bạn đang xem'; show(U.w, !!t && !/^(intro|fin|end)$/.test(D.st)); if(U.w.dataset.t !== t){ U.w.dataset.t = t; U.w.innerHTML = svg(X.mat); U.w.appendChild(el('span', null, t)); } if(D.see && D.nx){ const m = liveM().find(x => x.id !== D.see.id), b = D.nx; b.hidden = !m; if(m) b.dataset.id = m.id; } }
function seeEnd(){ const v = D.see, w = D.win, s = seeSum(v, Math.min(v.A[0].length, v.A[1].length)), e = U.e, c = D.stake, n = [D.L, D.R].map(f => ten2(f.n)), h = el('h2', null, w < 0 ? 'Hai bạn hòa' : n[w] + ' thắng!'), x = el('div', 'xp' + (w < 0 ? ' dr' : ''), w < 0 ? '' : '+' + c + ' XP'); x.hidden = !c || w < 0; const p = el('p', null, (D.ff ? D.ff + ' ' : '') + n[0] + ' đúng ' + s.ok[0] + ', ' + n[1] + ' đúng ' + s.ok[1] + ' trên ' + s.n + ' câu.' + (w < 0 && c ? ' Mỗi bạn nhận lại ' + c + ' XP.' : '') + (v.gn ? ' Em đoán đúng ' + v.gs + ' trên ' + v.gn + ' câu.' : '')), z = el('div', 'p-z'), b = nut('', 'Xem trận khác', () => watch(b.dataset.id)); b.hidden = true; D.nx = b; z.append(nut('go', 'Xong', () => thoatTran()), b); e.replaceChildren(h, x, p, logList(), z); show(e); seeChip(); nhac(.28, 1); }

/* ================= Bảng thách đấu ================= */
let BG = null, sel = null, stk = 20, mode = null, sigO = ''; const zoneQ = () => ({ gt: 'com', g9: 'g9' })[N.khu()] || 'mix', JOB = { wk: 1, rd: 1, ls: 1, wr: 1, sp: 1, kho: 1 };
const online = () => [...BAN.values()].map(p => ({ p, id: 'u:' + p.uid, no: p.q && /^(go|in|play|yes)$/.test(p.q.k) ? 'đang đấu' : '', at: JOB[p.d] || p.k ? 'đang làm bài' : p.g ? 'đang ở trang khác' : p.q && p.q.k === 'see' ? 'đang xem PK' : p.r === 5 ? 'đang ở sân' : '' }));
const sigOf = () => online().map(o => o.id + o.no + o.at + o.p.n + o.p.l).join() + capX() + liveM().map(m => m.id).join();
const liveTx = m => { const A = m.P.map(p => ansOf(p.q)), n = Math.min(A[0].length, A[1].length), q = m.P.map(p => p.q).find(x => x.Q); let hp = ''; if(PKD() && n){ const Q = q.Q.map(i => PKD().q.find(z => z.id === i)); if(!Q.some(z => !z)){ const s = seeSum({ A, Q }, n); hp = '. Máu ' + Math.max(0, s.hp[0]) + ' và ' + Math.max(0, s.hp[1]); } } return (n < 10 ? 'Câu ' + (n + 1) + ' trên 10' : 'Câu phụ') + hp + (q.s ? ', cược ' + q.s + ' XP' : ''); };
function mo(q){ if(D && D.st !== 'end') return; if(MCH && MCH.st !== 'play') return; if(D) thoatTran(1); if(q && q.uid) sel = 'u:' + q.uid; mode = mode || zoneQ(); veBang(); chuanBi(v => { if(BG) BG.lab(); }).then(() => { if(BG){ BG.bad = 0; BG.lab(); } }, () => { if(BG){ BG.bad = 1; BG.lab(); } }); }
function veBang(){
  const cu = BG ? BG.b.scrollTop : 0, On = online(), b = el('div', 'p-bg'), h = el('h2', null, 'Thách đấu PK'), x = nut('p-dg', null, nshut), g0 = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.id : ''; x.innerHTML = svg(X.sai); x.setAttribute('aria-label', 'Đóng'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Thách đấu PK'); b.append(h, x); sigO = sigOf(); BG = { b, bad: BG ? BG.bad : 0 };
  const chon = (g, L) => L.forEach(o => { const e = nut(o.id === sel ? 'on' : '', null, () => { sel = o.id; b.querySelectorAll('.p-o button').forEach(q => { q.classList.toggle('on', q === e); q.setAttribute('aria-pressed', q === e); }); opts(); }); e.dataset.id = o.id; e.setAttribute('aria-pressed', o.id === sel); e.append(mat(o.uid, o.l, o.o), el('b', null, o.n)); if(o.t) e.appendChild(el('i', null, o.t)); if(o.no) e.disabled = true; g.appendChild(e); });
  const Lo = On.map(o => ({ id: o.id, uid: o.p.uid, l: o.p.l, o: o.p.o, n: ten2(o.p.n), t: o.no || o.at || (o.p.o ? 'Thầy' : 'đang online'), no: o.no })), Lb = BOTS.map(o => ({ id: o.id, uid: '', l: [o.ou, 0], o: false, n: o.name, t: o.lv })), free = Lo.filter(o => !o.no); if(!sel || ![...free, ...Lb].some(o => o.id === sel)) sel = free.length ? free[0].id : 'b2';
  const LV = liveM(); if(LV.length){ b.appendChild(el('h3', null, 'Đang đấu')); LV.forEach(m => { const r = nut('p-lv', null, () => { nshut(); watch(m.id); }), t = el('span'); t.append(el('b', null, ten2(m.P[0].n) + ' và ' + ten2(m.P[1].n)), el('small', null, liveTx(m))); r.append(mat(m.P[0].uid, m.P[0].l, m.P[0].o), mat(m.P[1].uid, m.P[1].l, m.P[1].o), t, el('i', null, 'Xem')); b.appendChild(r); }); }
  b.appendChild(el('h3', null, 'Bạn đang online')); if(Lo.length){ const g = el('div', 'p-o'); chon(g, Lo); b.appendChild(g); } else b.appendChild(el('p', null, 'Chưa có bạn nào online. Rủ bạn mở web lớp rồi thách đấu nhé.')); b.appendChild(el('h3', null, 'Đấu tập với máy')); { const g = el('div', 'p-o'); chon(g, Lb); b.appendChild(g); }
  const bx = el('div'), go = nut('p-go', '', vao), gw = el('div', 'p-gw'); b.appendChild(bx); gw.appendChild(go); b.appendChild(gw);
  const seg = (L, cur, f) => { const s = el('div', 'p-s'); L.forEach(([v, t, dis]) => { const e = nut(v === cur ? 'on' : '', t, () => { f(v); s.querySelectorAll('button').forEach(q => { q.classList.toggle('on', q === e); q.setAttribute('aria-pressed', q === e); }); }); e.disabled = !!dis; e.setAttribute('aria-pressed', v === cur); s.appendChild(e); }); return s; };
  BG.lab = () => { const f = sel[0] === 'u', r = PKD() ? sanSang : Math.min(sanSang, .9); go.disabled = !BG.bad && !f && r < 1; go.textContent = BG.bad ? 'Chưa mở được. Bấm để thử lại' : f ? 'Mời PK' : r < 1 ? 'Đang mở võ đài ' + Math.round(r * 100) + '%' : 'Vào võ đài'; };
  function opts(){
    const f = sel[0] === 'u', cx = capX(); bx.replaceChildren(); if(f){ if(stk > cx) stk = [50, 30, 20, 10, 0].find(n => n <= cx); bx.append(el('h3', null, 'Mỗi bên cược'), seg([[0, 'Đấu vui']].concat([10, 20, 30, 50].map(n => [n, n + ' XP', n > cx])), stk, v => stk = v), el('p', null, P.owner ? 'Thầy đấu với học sinh thì không tính XP.' : !P.ready || !P.ready() ? 'Đang tải số XP, em chờ vài giây rồi mở lại bảng này nhé.' : 'Em có ' + P.bal() + ' XP để tiêu. Mỗi trận cược tối đa ' + (P.max || 50) + ' XP. Ai thắng thì lấy phần của người kia. Cấp độ và bảng xếp hạng không đổi.')); }
    bx.append(el('h3', null, 'Câu hỏi'), seg([['mix', 'IELTS'], ['voc', 'Từ vựng IELTS'], ['com', 'Communication (A2)'], ['g9', 'Lớp mất gốc']], mode, v => mode = v), el('p', null, '10 câu. Đúng thì ra đòn, càng nhanh đòn càng mạnh. Đúng 3 câu liền thì tung chiêu riêng của bộ đang mặc. Hết máu trước là thua.' + (f ? '' : ' Đấu tập với máy thì không tính XP.'))); BG.lab();
  }
  function vao(){ mo_tieng(); if(BG.bad){ mo(); return; } if(sel[0] === 'u'){ const o = online().find(o => o.id === sel); if(!o || o.no){ veBang(); return; } const a = { peer: o.p.peer, uid: o.p.uid, n: o.p.n, o: o.p.o, l: o.p.l.slice() }; nshut(); sendAsk(a, Math.min(stk, capX()), mode); return; } const p = BOTS.find(q => q.id === sel); nshut(); batDau({ me: tui(), op: { uid: '', n: p.name, o: false, l: [p.ou, 0], ai: p.ai, lv: p.lv }, stake: 0, mode }); }
  opts(); U.m.replaceChildren(b); U.m.className = 'p-m bang'; show(U.m); mat0(); b.scrollTop = cu; const f = g0 && b.querySelector('[data-id="' + CSS.escape(g0) + '"]') || b.querySelector('.p-o .on') || go; f.focus({ preventScroll: true });
}
U.m.addEventListener('click', e => { if(e.target === U.m && BG) nshut(); });

/* ================= Phím ================= */
addEventListener('keydown', e => {
  if(G.hidden || document.querySelector('.pk-inv:not([hidden])') && /^(Enter|Tab| )$/.test(e.key)) return; const k = e.key.toUpperCase(), box = !U.m.hidden ? U.m : !U.q.hidden ? U.q : !U.e.hidden ? U.e : null;
  if(e.key === 'Tab'){ const L = [...(box || G).querySelectorAll('button')].filter(b => !b.disabled && b.offsetParent); if(L.length){ const i = L.indexOf(document.activeElement); if(i < 0 || !e.shiftKey && i === L.length - 1 || e.shiftKey && !i){ L[e.shiftKey ? L.length - 1 : 0].focus(); e.preventDefault(); } } e.stopImmediatePropagation(); return; }
  if(k === 'ESCAPE'){ if(!U.m.hidden){ if(BG) nshut(); else if(MCH) drop(); } else if(!U.q.hidden) U.q.querySelector('.go').click(); else if(D && D.st === 'end') thoatTran(); else hoiThoat(); e.preventDefault(); }
  else if(!box && D && D.st === 'ask' && !e.ctrlKey && !e.metaKey && !e.altKey){ if(TY){ if(/^[A-Z]$/.test(k)){ tyKey(k.toLowerCase()); e.preventDefault(); } else if(k === 'BACKSPACE'){ tyKey('<'); e.preventDefault(); } } else { const i = '1234'.indexOf(k) >= 0 ? +k - 1 : LET.indexOf(k); if(i >= 0){ choose(0, i); e.preventDefault(); } } }
  e.stopImmediatePropagation();
}, true);

/* ================= Nối với js/ban-nhe.js ================= */
/* mỗi khi có tin từ phòng chung */
function nghe(){ const id = MCH ? MCH.peer : LATE ? LATE.peer : ''; if(id){ const r = tho(id), q = r && r.presence.q; if(q && q !== nghe.q){ nghe.q = q; hear(nguoi(r)); } } else nghe.q = null; if(BG && !U.m.hidden && !nghe.t) nghe.t = setTimeout(() => { nghe.t = 0; if(BG && !U.m.hidden && sigOf() !== sigO) veBang(); }, 1200); }
{ const l = line(); if(l) l.onPeers(nghe); }
return {
  mo, nghe, nhan, khung, watch, liveM, busy: () => D && (D.st === 'end' || D.see) ? 0 : MCH ? 2 : D ? 1 : 0, tag: () => D && D.st !== 'end' ? D.see ? 'see' : 'pk' : '',
  dau: q => !!(q.q && /^(go|in|play|yes)$/.test(q.q.k)), anh: uid => { if(!D) return; [0, 1].forEach(s => { if(FT(s).uid === uid && !U['f' + s].hidden){ const i = FT(s).g.querySelector('.p-in'); if(i) i.replaceChildren(theAnh(uid, FT(s).l, FT(s).o)); if(HB[s]){ const m = HB[s].d.querySelector('.n-mat'); if(m) m.replaceWith(mat(uid, FT(s).l, FT(s).o)); } } }); },
  thoat: () => { if(D) thoatTran(); else if(MCH) drop(); nshut(); },
  dbg: { get D(){ return D; }, get MCH(){ return MCH; }, get Q0(){ return Q0; }, U, AU, batDau, chuanBi, choose, tyKey, sendAsk, seeSum, snd, doan, tepTieng, khungMp3, giaiMa, blow, LIM, PAT, thoatTran, nhip }
};
};
})();
