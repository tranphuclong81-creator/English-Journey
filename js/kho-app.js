/* ---------- Đường lên đỉnh 100 bài: 50 Reading + 50 Listening ----------
   Danh mục nhẹ ở js/kho-index.js, đề và đáp án ở js/kho-data.js (chỉ tải khi mở bài). Nguồn soạn: lab/kho/.
   Mở từ Practice, từ bảng nhiệm vụ trong lớp 3D, hoặc I8_KHO.open('R05').
   Làm lần đầu: câu sai chỉ có gợi ý. Sửa rồi kiểm tra lại mới hiện đáp án. Đúng từ 70% là được tính và cộng XP. */
(function(){
'use strict';
const IX = window.I8_KHO_IX; if(!IX) return;
/* ---- chơi mãi: bốn mức khó, mã màn S3-12 = trò S, mức 3, màn 12 (js/vo-tan.js dựng đề). VTK: những trò có chơi mãi ---- */
Object.assign(IX.gm, { v: ['Word Sprint', 'Chạy bền từ vựng', 'Học 8 từ mới một màn: nghe, đọc, điền, gõ lại'], n: ['Number Rush', 'Nghe số, tên, ngày giờ', 'Nghe một lần, gõ lại cho đúng'], k: ['Changed My Mind', 'Đổi ý phút chót', 'Hai người nói chuyện rồi đổi ý: cuối cùng họ chọn gì?'], r: ['Radio Dial', 'Dò đài', 'Vặn núm tìm đúng đài rồi trả lời'], m: ['Map Guide', 'Theo chân hướng dẫn viên', 'Nghe chỉ đường, bấm đúng chỗ trên bản đồ'] });
IX.gs.forEach(g => { if(g[2] === 'l' && !g[3].includes('n')) g[3] = 'NBWOnkrm'; if(g[2] === 'r' && !g[3].includes('v')) g[3] = 'vPQFX'; });
const TI = [null, ['Easy', 'Dễ', '4 đến 5'], ['Medium', 'Vừa', '5 đến 6'], ['Hard', 'Khó', '6 đến 7'], ['Expert', 'Siêu khó', '8']], VTK = 'vSWHCPQXOFGJnkrmNBUKdacpEIATYZMV';
const BASE = (document.currentScript && document.currentScript.src || 'js/kho-app.js').replace(/js\/kho-app\.js.*$/, '');
const EX = IX.e.map(a => ({ id: a[0], y: a[1], on: a[2], lv: a[3], m: a[4], nm: a[5], n: a[6], tr: a[7] || 0 })), BY = {};
/* 18 màn trò chơi (N điện thoại ồn ào, D lồng tiếng, B xếp phòng): tính XP như bài thường nhưng không nằm trong 100 bài */
const GX = (IX.g || []).map(a => ({ id: a[0], y: a[1], on: '', lv: a[3], m: a[4], nm: a[5], n: a[6], g: 1 })), GM = IX.gm || {}, GK = Object.keys(GM).filter(k => VTK.includes(k) || GX.some(e => e.id[0] === k)); EX.concat(GX).forEach(e => BY[e.id] = e);
const GS = IX.gs || [], GSK = k => { const g = GS.find(z => z[3].includes(k)); return g ? g[2] : 'l'; }, tabOf = id => BY[id] && BY[id].g ? 'G' : id[0], isL = e => e.id[0] === 'L' || e.y === 'phone', track = e => e.L || (e.on && D.L[e.on]) || null, SK = id => BY[id] && BY[id].g ? (k => k === 'c' ? 'w' : k)(GSK(id[0])) : id[0] === 'R' ? 'r' : 'l';
const vt = id => { const m = /^([A-Za-z])([1-4])-(\d{1,5})$/.exec(id || ''); return m && VTK.includes(m[1]) ? { k: m[1], t: +m[2], n: +m[3] } : null; };
const ent = id => { if(BY[id]) return BY[id]; const z = vt(id); return z ? BY[id] = { id: id, y: { N: 'phone', B: 'room' }[z.k] || 'vt', on: '', lv: z.t, m: 5, nm: TI[z.t][0] + ' ' + z.n, n: 0, g: 1, v: z } : null; };
/* mức của màn và bài có sẵn: một sao là Dễ, hai ba sao là Vừa */
/* mức khó của một bài: bài có bài đọc, bài nghe thì theo bài đó; bài lẻ theo số sao cũ */
const sTier = s => { const I = IX.s[s]; return I ? I[4] || (I[2] > 1 ? 2 : 1) : 0; }, tier = e => e.v ? e.v.t : e.tr || sTier(e.on) || (e.lv > 1 ? 2 : 1);
const NR = EX.filter(e => e.id[0] === 'R').length, SETS = Object.keys(IX.s), LI = { P: 'Reading', A: 'Listening' };
const PASS = .7;
const $c = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; };
const btn = (c, x, f) => { const b = $c('button', c, x); b.type = 'button'; if(f) b.addEventListener('click', f); return b; };
const SV = { x: 'M6 6l12 12M18 6L6 18', play: 'M8 5v14l11-7z', pause: 'M7 5h3.5v14H7zM13.500 5H17v14h-3.500z', back: 'M11 7L6 12l5 5M6 12h12', b5: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4', f5: 'M20 12a8 8 0 1 1-2.500-5.800M20 4v4h-4', ok: 'M5 12.500l4.500 4.500L19 7.500', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', find: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500L20 20', flag: 'M6 21V4M6 5h11l-2.500 3.500L17 12H6' };
const ic = (n, fill) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'ki' + (fill ? ' f' : '')); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', SV[n]); s.appendChild(p); return s; };
const day = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
const mmss = t => { t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const emit = (k, d) => { try{ window.dispatchEvent(new CustomEvent(k, { detail: d })); }catch(e){} };

/* ---- tiến độ: máy này + sổ riêng của em (books/<em>/act/kho) để đổi máy vẫn còn ---- */
let db = null, me = '', own = false, P = {}, saveT = 0;                       // P[id] = {b: điểm cao nhất, n: tổng, f: điểm lần đầu, t: số lần, ok: đã đạt, d: ngày}
const KEY = () => 'i8-kho-' + (me || 'x'), DK = id => 'i8-kho-d-' + (me || 'x') + '-' + id;
const lsGet = k => { try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } }, lsSet = (k, v) => { try{ v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
function mergeP(o){ let ch = false; Object.keys(o || {}).forEach(id => { const a = o[id], b = P[id]; if(!BY[id] || !a || typeof a !== 'object') return; if(!b){ P[id] = { b: +a.b || 0, n: +a.n || BY[id].n, f: +a.f || 0, t: +a.t || 1, ok: a.ok ? 1 : 0, d: String(a.d || ''), o: String(a.o || '') }; if(+a.s) P[id].s = +a.s; ch = true; } else { if((+a.b || 0) > b.b){ b.b = +a.b; ch = true; } if(a.ok && !b.ok){ b.ok = 1; ch = true; } if(a.o && (!b.o || a.o < b.o)){ b.o = String(a.o); ch = true; } if((+a.t || 0) > b.t){ b.t = +a.t; ch = true; } if((+a.s || 0) > (b.s || 0)){ b.s = +a.s; ch = true; } if(a.d && (!b.d || a.d < b.d)) { b.d = a.d; b.f = +a.f || 0; ch = true; } } }); return ch; }
/* E[trò + mức] = mỗi màn một chữ số: 0 chưa qua, 1 đến 3 là số sao */
let E = {}; const EK = () => KEY() + '-e';
function mergeE(o){ Object.keys(o || {}).forEach(k => { if(!/^[A-Za-z_][1-4]$/.test(k) || typeof o[k] !== 'string') return; const a = E[k] || '', b = o[k].replace(/[^0-3]/g, '0').slice(0, 2000); let r = ''; for(let i = 0; i < Math.max(a.length, b.length); i++) r += Math.max(+a[i] || 0, +b[i] || 0); E[k] = r; }); }
const vdone = (k, t) => (E[k + t] || '').replace(/0/g, '').length, vstar = z => +((E[z.k + z.t] || '')[z.n - 1] || 0), vnext = (k, t) => { const q = E[k + t] || '', i = q.indexOf('0'); return (i < 0 ? q.length : i) + 1; };
const vall = (k, t) => Object.keys(E).reduce((a, z) => a + (z[0] === '_' || k && z[0] !== k || t && +z[1] !== t ? 0 : vdone(z[0], z[1])), 0);
function vmark(z, st){ const k = z.k + z.t, q = (E[k] || '').padEnd(z.n, '0').split(''); q[z.n - 1] = String(Math.max(+q[z.n - 1] || 0, st)); E[k] = q.join(''); }
/* từ đã thuộc: E['_3'] = mỗi từ của mức 3 một chữ số, 2 trở lên là thuộc (đúng cả hai câu ở hai lần chơi) */
function knew(t, L){ const k = '_' + t, m = Math.max(...L) + 1, q = (E[k] || '').padEnd(m, '0').split(''); L.forEach(i => q[i] = String(Math.min(3, +q[i] + 1))); E[k] = q.join(''); save(); }
const known = t => (E['_' + t] || '').replace(/[01]/g, '').length, met = t => (E['_' + t] || '').replace(/0/g, '').length;
/* mức đang chọn của từng trò: nhớ trên máy, trò mới lấy theo mức chọn gần nhất */
const LVK = () => 'i8-kho-lv-' + (me || 'x'); function lvOf(k){ const o = lsGet(LVK()) || {}; return +o[k] || +o['*'] || 2; } function setLv(k, t){ const o = lsGet(LVK()) || {}; o[k] = t; o['*'] = t; lsSet(LVK(), o); }
function save(){ lsSet(KEY(), P); lsSet(EK(), E); clearTimeout(saveT); saveT = setTimeout(push, 1500); }
function push(){ if(!db || !me || own) return; try{ Promise.resolve(db.collection('books/' + me + '/act').doc('kho').set({ v: 1, p: P, e: E, at: new Date().toISOString() })).catch(() => {}); }catch(e){} }
const led = c => { try{ return !!(window.I8_KHOQ && I8_KHOQ.has(c)); }catch(e){ return false; } };
const done = id => { const z = vt(id); return z ? vstar(z) > 0 : !!(P[id] && P[id].ok) || led('k_' + id); }, perfect = id => !!(P[id] && P[id].b >= P[id].n && P[id].n);
const count = f => EX.filter(e => done(e.id) && (!f || f(e))).length;
const gcount = k => GX.filter(e => (!k || e.id[0] === k) && done(e.id)).length, gnext = k => GX.find(e => (!k || e.id[0] === k) && !done(e.id)) || GX.find(e => !done(e.id)) || GX.find(e => !k || e.id[0] === k);
const next = sk => EX.find(e => (!sk || e.id[0] === sk) && !done(e.id)) || EX.find(e => !done(e.id)) || EX.find(e => !sk || e.id[0] === sk);

/* ---- tải đề ---- */
let D = null, dataP = null;
function data(){ return dataP || (dataP = new Promise((ok, no) => { if(window.I8_KHO_DATA) return ok(); const s = document.createElement('script'); s.src = BASE + 'js/kho-data.js'; s.onload = ok; s.onerror = () => { dataP = null; s.remove(); no(new Error('data')); }; document.head.appendChild(s); }).then(() => { { const o = D && D.by; D = window.I8_KHO_DATA; D.by = o || {}; } D.e.forEach(e => D.by[e.id] = e); return D; })); }
const js1 = {}; function script1(f, ok){ return ok() ? Promise.resolve() : js1[f] || (js1[f] = new Promise((y, n) => { const s = document.createElement('script'); s.src = BASE + 'js/' + f; s.onload = y; s.onerror = () => { delete js1[f]; s.remove(); n(new Error(f)); }; document.head.appendChild(s); })); }
/* dữ liệu trò chơi tải riêng, chỉ khi mở */
const isArc = e => e.g && !/^(phone|dub|room|film)$/.test(e.y); let artP = null;
const css1 = f => { if(document.querySelector('link[data-k="' + f + '"]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'css/' + f; l.dataset.k = f; document.head.appendChild(l); };
function adata(){ css1('arc.css'); return Promise.all([script1('arc-data.js', () => window.I8_ARC_DATA), script1('arc-art.js', () => window.I8_ARCART), script1('voice-lab.js', () => window.I8_VOICE), script1('arc-app.js', () => window.I8_ARC && I8_ARC.G && I8_ARC.G.tone).then(() => script1('arc-app3.js', () => window.I8_ARC && I8_ARC.G.sprint))]).then(() => { D = D || {}; D.by = D.by || {}; I8_ARC_DATA.forEach(e => D.by[e.id] = e); I8_ARC.uid = me || 'x'; return D; }); }
const art = () => artP || (artP = script1('arc-art.js', () => window.I8_ARCART).catch(() => { artP = null; }));
function pict(k, c){ if(/[NDB]/.test(k)){ const im = $c('img', c); im.src = pic(k); im.alt = ''; im.loading = 'lazy'; return im; } const d = $c('span', c + ' sv'); art().then(() => { if(window.I8_ARCART) d.innerHTML = I8_ARCART.pic(k === 'f' ? '$' : k); }); return d; }
function gdata(){ return Promise.all([data(), script1('play-data.js', () => window.I8_PLAY_DATA), script1('play-phone.js', () => window.I8_PHONE)]).then(() => { I8_PLAY_DATA.forEach(e => D.by[e.id] = e); return D; }); }

/* ---- khung ---- */
let ov = null, top, main, foot, S = null, tick = 0, lastFocus = null;
function build(){
  if(ov) return; ov = $c('div', 'kho-ov'); ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Practice'); ov.setAttribute('data-ugc', '1');
  top = $c('header', 'kh-top'); main = $c('main', 'kh-main'); foot = $c('footer', 'kh-foot'); ov.append(top, main, foot); document.body.appendChild(ov);
  ov.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.stopPropagation(); if(S && !S.home) home(BY[S.e.id].g ? '@' + S.e.id[0] : tabOf(S.e.id)); else if(S && S.gk) home('G'); else close(); } });
  ['keydown', 'keyup', 'keypress'].forEach(k => ov.addEventListener(k, e => e.stopPropagation()));
}
function show(){ build(); if(ov.hidden){ lastFocus = document.activeElement; ov.hidden = false; document.documentElement.classList.add('kho-on'); try{ const b = document.querySelector('.mu-mini .mu-pp'); if(b && b.textContent.indexOf('⏸') >= 0) b.click(); }catch(e){} hushRoom(true); emit('i8:kho-open'); } }
function hushRoom(v){ try{ window.I8_SND && I8_SND.duck && I8_SND.duck(v); }catch(e){} }
function close(){ if(!ov || ov.hidden) return; stop(); clearInterval(tick); ov.hidden = true; document.documentElement.classList.remove('kho-on'); try{ I8_ACT.practice(null); }catch(e){} hushRoom(false); S = null; emit('i8:kho-close'); card(); try{ lastFocus && lastFocus.focus({ preventScroll: true }); }catch(e){} }
const stars = n => { const s = $c('span', 'kh-st'); s.setAttribute('aria-label', 'Level ' + n + ' of 3'); s.append('★'.repeat(n)); s.appendChild($c('i', null, '★'.repeat(3 - n))); return s; };

/* ---- băng nghe ---- */
let au = null, auSrc = '', stopAt = null, onTime = null, blobs = {}, clipBtn = null;
function audio(){ if(au) return au; au = new Audio(); au.preload = 'auto'; au.addEventListener('timeupdate', () => { if(stopAt != null && au.currentTime >= stopAt){ au.pause(); stopAt = null; } onTime && onTime(); }); ['play', 'pause', 'ended', 'loadedmetadata'].forEach(k => au.addEventListener(k, () => { if(k !== 'play' && k !== 'loadedmetadata' && clipBtn){ clipBtn.classList.remove('on'); clipBtn = null; } onTime && onTime(); })); return au; }
function setSrc(n){ const u = BASE + 'audio/kho/' + n + '.mp3'; if(auSrc === n) return Promise.resolve(); auSrc = n; const a = audio(); if(blobs[n]){ a.src = blobs[n]; return Promise.resolve(); } return fetch(u).then(r => { if(!r.ok) throw 0; return r.blob(); }).then(b => { blobs[n] = URL.createObjectURL(b); if(auSrc === n) a.src = blobs[n]; }).catch(() => { if(auSrc === n) a.src = u; }); }
function stop(){ if(S && S.pk){ S.pk.kill(); S.pk = null; } if(au){ au.pause(); } stopAt = null; clipBtn = null; onTime = null; }
function clip(t, b){ if(S && S.pk) return S.pk.clip(t, b); const a = audio(); if(clipBtn === b && b && !a.paused){ a.pause(); return; } if(clipBtn) clipBtn.classList.remove('on'); a.pause(); const go = () => { try{ a.currentTime = Math.max(0, t[0] - .08); }catch(e){} stopAt = t[1] + .12; clipBtn = b || null; if(b) b.classList.add('on'); a.play().catch(() => { if(b) b.classList.remove('on'); }); }; a.readyState >= 1 ? go() : a.addEventListener('loadedmetadata', go, { once: true }); }
const playBtn = (t, x, c) => { const b = btn('kh-pl ' + (c || ''), null, () => { b.dataset.n = (+b.dataset.n || 0) + 1; clip(t, b); }); b.appendChild(ic('play', 1)); if(x) b.appendChild($c('span', null, x)); else b.setAttribute('aria-label', 'Listen'); return b; };
function player(L){
  const w = $c('div', 'kh-au'), a = audio(), pp = btn('kh-pb', null, () => { stopAt = null; a.paused ? a.play().catch(() => {}) : a.pause(); }), r = $c('input'), t = $c('span', 'kh-t'), sp = btn('kh-sp', '1×', () => { const v = [1, .85, 1.15], k = (v.indexOf(a.playbackRate) + 1) % 3; a.playbackRate = v[k]; sp.textContent = v[k] + '×'; });
  a.playbackRate = 1; r.type = 'range'; r.min = 0; r.max = Math.round((L.dur || 120) * 10); r.value = 0; r.setAttribute('aria-label', 'Position'); r.addEventListener('input', () => { a.currentTime = r.value / 10; });
  const jump = (d, i, n) => { const b = btn('kh-j', null, () => { a.currentTime = Math.max(0, a.currentTime + d); }); b.appendChild(ic(i)); b.appendChild($c('span', null, '5')); b.setAttribute('aria-label', n); return b; };
  w.append(jump(-5, 'b5', 'Back 5 seconds'), pp, jump(5, 'f5', 'Forward 5 seconds'), r, t, sp);
  onTime = () => { const on = !a.paused; pp.textContent = ''; pp.appendChild(ic(on ? 'pause' : 'play', 1)); pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); if(document.activeElement !== r || on) r.value = Math.round(a.currentTime * 10); r.style.setProperty('--p', (a.currentTime / (L.dur || a.duration || 1) * 100).toFixed(1) + '%'); t.textContent = mmss(a.currentTime) + ' / ' + mmss(L.dur || a.duration || 0); lineNow(a.currentTime, on); };
  onTime(); return w;
}
function lineNow(t, on){ if(!S || !S.tr) return; S.tr.forEach(x => x.el.classList.toggle('now', on && t >= x.t[0] - .1 && t < x.t[1] + .2)); }

/* ---- màn hình 100 bài ---- */
const TYPE = y => (IX.t[y] || [y, y])[1];
function home(sk, gf){
  show(); stop(); clearInterval(tick); sk = sk || (S && S.e && tabOf(S.e.id)) || 'R'; let gk = ''; if(sk[0] === '@'){ gk = sk[1]; sk = 'G'; } else if(sk !== 'G' && GK.includes(sk)){ gk = sk; sk = 'G'; } S = { home: 1, sk: sk, gk: gk, f: gf || '' }; const all = count();
  top.textContent = ''; const x = btn('kh-x', null, close); x.appendChild(ic('x')); x.setAttribute('aria-label', 'Close'); const h = $c('div', 'kh-ti'); h.appendChild($c('strong', null, 'Climb to 100')); h.appendChild($c('span', null, 'Đường lên đỉnh 100 bài')); top.append(x, h); if(window.I8_MG) top.appendChild(btn('kh-ms', '⚡ Quick drills', () => { close(); I8_MG.open('i'); })); if(window.I8_KHOQ && !own) top.appendChild(btn('kh-ms', 'Missions', () => I8_KHOQ.open()));
  main.className = 'kh-main list'; main.textContent = ''; foot.textContent = ''; foot.hidden = false;
  const w = $c('div', 'kh-w'); main.appendChild(w); w.appendChild(climb(all));
  const tb = $c('div', 'kh-tabs'); [['R', 'Reading'], ['L', 'Listening']].forEach(([k, n]) => { const b = btn('kh-tab' + (k === sk ? ' on' : ''), null, () => home(k)); b.append(n + ' '); b.appendChild($c('i', null, count(e => e.id[0] === k) + '/' + EX.filter(e => e.id[0] === k).length)); b.setAttribute('aria-pressed', k === sk); tb.appendChild(b); }); if(GK.length){ const b = btn('kh-tab' + (sk === 'G' ? ' on' : ''), null, () => home('G')); b.append('Games '); b.appendChild($c('i', null, gcount() + '/' + GX.length)); b.setAttribute('aria-pressed', sk === 'G'); tb.appendChild(b); } w.appendChild(tb);
  if(sk === 'G') return gk ? game(w, gk) : games(w);
  const all0 = EX.filter(e => e.id[0] === sk), box = $c('div', 'lv-x'), lb = $c('div', 'lv-b n5'); lb.setAttribute('role', 'group'); lb.setAttribute('aria-label', 'Difficulty');
  const TT = [0, 1, 2, 3, 4], lvC = i => all0.filter(e => !i || tier(e) === i), B = TT.map(i => { const L = lvC(i), z = btn('lv t' + i, null, () => { setF(sk, i); draw(i); }); z.append($c('b', null, i ? TI[i][1] : 'Tất cả'), $c('span', null, i ? 'Band ' + TI[i][2] : 'Bốn mức'), $c('em', null, L.filter(e => done(e.id)).length + '/' + L.length)); lb.appendChild(z); return z; });
  w.append($c('p', 'lv-h', 'Chọn độ khó. Khó hơn là vì từ vựng khó hơn.'), lb, box); if(own) w.appendChild(teacher());
  function draw(f){
    B.forEach((z, i) => { z.classList.toggle('on', i === f); z.setAttribute('aria-pressed', i === f); }); box.textContent = ''; foot.textContent = '';
    SETS.filter(s => (s[0] === 'P') === (sk === 'R') && (!f || sTier(s) === f)).sort((a, b) => sTier(a) - sTier(b)).forEach(s => { const I = IX.s[s], t = sTier(s), L = EX.filter(e => e.on === s), c = L.filter(e => done(e.id)).length, r = $c('section', 'kh-set' + (c === L.length ? ' ok' : '')); const hd = $c('div', 'kh-sh'); hd.appendChild($c('strong', null, I[0])); const sm = $c('span'); sm.append(I[1]); if(I[3]) sm.prepend('Part ' + I[3] + ' · '); hd.append(tag(t), sm); r.appendChild(hd); const g = $c('div', 'kh-g'); L.forEach(e => g.appendChild(chip(e))); r.appendChild(g); box.appendChild(r); });
    const ml = all0.filter(e => !e.on && (!f || tier(e) === f)); if(ml.length){ const mi = $c('section', 'kh-set mi'), mh = $c('div', 'kh-sh'); mh.appendChild($c('strong', null, sk === 'R' ? 'Small skills' : 'Ear training')); if(f) mh.appendChild(tag(f)); mh.appendChild($c('span', null, ml.length + ' bài ngắn, mỗi bài một kỹ năng')); mi.appendChild(mh); const mg = $c('div', 'kh-g'); ml.forEach(e => mg.appendChild(chip(e))); mi.appendChild(mg); box.appendChild(mi); }
    box.appendChild(forever(sk, f || lvOf('*')));
    const L = lvC(f), n = L.find(e => !done(e.id)), go = btn('kh-go', null, () => { if(n) return open(n.id); const k = VR[sk].find(z => GM[z]), t = f || lvOf('*'); open(k + t + '-' + vnext(k, t)); }); go.append(n ? 'Next: ' + n.id + ' · ' + TYPE(n.y) : 'All done here. Play on: ' + TI[f || lvOf('*')][0]); foot.appendChild(go);
  }
  draw(fOf(sk)); main.scrollTop = 0;
}
/* mức đang lọc ở tab Reading, Listening: 0 là tất cả, nhớ trên máy */
function fOf(k){ const o = lsGet(LVK()) || {}; return +o['=' + k] || 0; } function setF(k, i){ const o = lsGet(LVK()) || {}; o['=' + k] = i; if(i) o['*'] = i; lsSet(LVK(), o); }
const tag = t => { const b = $c('em', 'lv-t t' + t, TI[t][1] + ' · Band ' + TI[t][2]); return b; };
/* hết bài soạn sẵn thì còn các trò không bao giờ hết màn, cùng kỹ năng và cùng mức */
const VR = { R: [...'FPQXC'], L: [...'NWnOrmkB'] };
function forever(sk, t){ const s = $c('section', 'kh-set fv t' + t), h = $c('div', 'kh-sh'), g = $c('div', 'fv-g'); h.append($c('strong', null, 'Endless'), tag(t), $c('span', null, 'Không bao giờ hết bài, mỗi màn vài phút')); VR[sk].filter(k => GM[k] && VTK.includes(k)).forEach(k => { const n = vnext(k, t), c = vdone(k, t), b = btn('fv-c', null, () => { setLv(k, t); open(k + t + '-' + n); }), x = $c('span'); x.append($c('b', null, GM[k][0]), $c('small', null, GM[k][1]), $c('i', null, c ? 'Đã qua ' + c + ' màn' : 'Màn 1')); b.append(pict(k, 'fv-i'), x); g.appendChild(b); }); s.append(h, g); return s; }
/* ba trò chơi: mỗi trò một khung tranh và các màn */
const pic = k => BASE + 'img/play/' + k + '.webp';
function games(w){
  const cur = S.f || '', mk = $c('div', 'gm-all'), bar = $c('div', 'gm-f'); w.append(bar, mk); if(own) w.appendChild(teacher());
  const F = [['', 'All games']].concat(GS.map(g => [g[2], g[0]])), draw = f => { S.f = f; [...bar.children].forEach((b, i) => { b.classList.toggle('on', F[i][0] === f); b.setAttribute('aria-pressed', F[i][0] === f); }); mk.textContent = ''; GS.filter(g => !f || g[2] === f).forEach(g => { const s = $c('section', 'gm-s k-' + g[2]), h = $c('div', 'kh-sh'); h.append($c('strong', null, g[0]), $c('span', null, g[1])); const r = $c('div', 'gm-r'); s.append(h, r); [...g[3]].filter(k => GK.includes(k)).forEach(k => r.appendChild(gcard(k))); mk.appendChild(s); }); };
  F.forEach(([k, n]) => bar.appendChild(btn('gm-fb', n, () => draw(k)))); draw(cur);
  const n = gnext(), go = btn('kh-go', null, () => open(n.id)); go.append((gcount() >= GX.length ? 'Play again: ' : 'Next: ') + n.id + ' · ' + n.nm); foot.appendChild(go); main.scrollTop = 0;
}
function gcard(k){ const L = GX.filter(e => e.id[0] === k), c = gcount(k), v = VTK.includes(k), b = btn('gm-c' + (L.length && c === L.length ? ' ok' : ''), null, () => home('@' + k)), t = $c('span', 'gm-t'), p = $c('span', 'gm-pr' + (v ? ' vt' : '')); t.append($c('b', null, GM[k][0]), $c('small', null, GM[k][1])); if(v){ TI.forEach((z, i) => { if(z) p.appendChild($c('em', 't' + i + (vdone(k, i) ? ' on' : ''), vdone(k, i) || '')); }); p.appendChild($c('u', null, '4 mức, chơi mãi')); } else L.forEach(e => p.appendChild($c('i', done(e.id) ? 'on' : null))); t.appendChild(p); b.append(pict(k, 'gm-i'), t); b.setAttribute('aria-label', GM[k][0] + (v ? ', 4 levels, endless' : ', ' + c + ' of ' + L.length + ' done')); return b; }
/* một trò: tranh, cách chơi, chọn mức khó, các màn của mức đó rồi chơi mãi */
function game(w, k){
  const all = GX.filter(e => e.id[0] === k), v = VTK.includes(k), T = [1, 2, 3, 4].filter(t => v || all.some(e => tier(e) === t)); let t = lvOf(k); if(!T.includes(t)) t = T.includes(2) ? 2 : T[0];
  const bk = btn('gm-bk', null, () => home('G')); bk.append(ic('back'), 'All games'); w.appendChild(bk); const r = $c('section', 'kh-set gm'), b = $c('div', 'gm-b'), hd = $c('div', 'kh-sh'); hd.append($c('strong', null, GM[k][0]), $c('span', null, GM[k][1])); b.append(hd, $c('p', 'gm-d', GM[k][2])); r.append(pict(k, 'gm-p'), b); w.appendChild(r);
  const lb = $c('div', 'lv-b n' + T.length); lb.setAttribute('role', 'group'); lb.setAttribute('aria-label', 'Difficulty'); b.append($c('p', 'lv-h', 'Chọn độ khó. Khó hơn là vì từ vựng khó hơn.'), lb); const box = $c('div', 'lv-x'); w.appendChild(box);
  const B = T.map(i => { const z = btn('lv t' + i, null, () => { setLv(k, i); draw(i); }); z.append($c('b', null, TI[i][1]), $c('span', null, 'Band ' + TI[i][2])); lb.appendChild(z); return z; });
  function draw(i){
    B.forEach((z, j) => { z.classList.toggle('on', T[j] === i); z.setAttribute('aria-pressed', T[j] === i); }); box.textContent = ''; foot.textContent = ''; const L = all.filter(e => tier(e) === i), left = L.find(e => !done(e.id));
    if(L.length){ const s = $c('section', 'kh-set'), h = $c('div', 'kh-sh'); h.append($c('strong', null, 'Special levels'), $c('span', null, 'Màn soạn riêng: ' + L.filter(e => done(e.id)).length + '/' + L.length)); const g = $c('div', 'kh-g'); L.forEach(e => g.appendChild(gchip(e))); s.append(h, g); box.appendChild(s); }
    if(v){ const n = vnext(k, i), c = vdone(k, i), s = $c('section', 'kh-set vt t' + i), h = $c('div', 'kh-sh'); h.append($c('strong', null, 'Endless'), $c('span', null, c ? 'Chơi mãi, không bao giờ hết màn. Đã qua ' + c + ' màn.' : 'Chơi mãi, không bao giờ hết màn')); const g = $c('div', 'kh-g'), from = Math.max(1, n - 4); for(let m = from; m < from + 5; m++) g.appendChild(vchip(k, i, m, n)); s.append(h, g); box.appendChild(s); }
    const go = btn('kh-go', null, () => open(left ? left.id : v ? k + i + '-' + vnext(k, i) : L[0].id)); go.append(left ? 'Next: ' + left.id + ' · ' + left.nm : v ? 'Play: ' + TI[i][0] + ' ' + vnext(k, i) : 'Play again: ' + L[0].id + ' · ' + L[0].nm); foot.appendChild(go);
  }
  draw(t); main.scrollTop = 0;
}
function vchip(k, t, m, n){ const id = k + t + '-' + m, st = vstar({ k: k, t: t, n: m }), b = btn('kh-c v t' + t + (st ? ' ok' : '') + (m === n ? ' nx' : ''), null, () => open(id)); b.append($c('b', null, String(m)), $c('span', null, m === n ? 'Next' : st ? 'Done' : 'Stage')); if(st) b.appendChild(ic(st > 2 ? 'flag' : 'ok')); const i = $c('i', st ? 'kh-lvs' : null, st ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''); b.appendChild(i); b.setAttribute('aria-label', TI[t][0] + ' ' + m + (st ? ', done' : '')); return b; }
function gchip(e){ const ok = done(e.id), b = btn('kh-c ' + e.id[0] + (ok ? ' ok' : '') + (perfect(e.id) ? ' pf' : ''), null, () => open(e.id)), p = P[e.id]; b.appendChild($c('b', null, e.id)); if(ok) b.appendChild(ic(perfect(e.id) ? 'flag' : 'ok')); b.appendChild($c('span', null, e.nm)); const i = $c('i', null, p && p.s ? '★'.repeat(p.s) + '☆'.repeat(3 - p.s) : p && p.t ? p.b + '/' + p.n : e.m + ' min'); if(p && p.s) i.className = 'kh-lvs'; b.appendChild(i); b.setAttribute('aria-label', e.id + ' ' + e.nm + (ok ? ', done' : '')); return b; }
function chip(e){ const ok = done(e.id), b = btn('kh-c ' + e.id[0] + (ok ? ' ok' : '') + (perfect(e.id) ? ' pf' : ''), null, () => open(e.id)); const t = $c('b', null, e.id); b.appendChild(t); if(ok) b.appendChild(ic(perfect(e.id) ? 'flag' : 'ok')); b.appendChild($c('span', null, TYPE(e.y).replace(/^Part [\d, ]+: /, ''))); const p = P[e.id]; b.appendChild($c('i', null, p && p.t ? p.b + '/' + p.n : e.m + ' min')); b.setAttribute('aria-label', e.id + ' ' + e.nm + (ok ? ', done' : '')); return b; }
const CX = [[0, 0], [5, 9], [10, 22], [25, 40], [50, 60], [75, 80], [100, 100]], cx = n => { let i = 0; while(i < 5 && n > CX[i + 1][0]) i++; const a = CX[i], b = CX[i + 1]; return a[1] + (b[1] - a[1]) * Math.min(1, (n - a[0]) / (b[0] - a[0])); };
function climb(n){
  const w = $c('div', 'kh-climb'), nx = IX.camp.find(c => n < c[0]), t = $c('div', 'kh-ct'); t.appendChild($c('b', null, n > 100 ? n + ' bài' : n + ' / 100')); t.appendChild($c('span', null, nx ? (nx[0] - n) + ' more to the next camp: +' + nx[1] + ' XP' : n > 100 ? 'Beyond the top: ' + n + ' of ' + EX.length + ' exercises' : 'You reached the top!')); w.appendChild(t);
  const b = $c('div', 'kh-bar'), f = $c('i'); f.style.width = cx(n) + '%'; b.appendChild(f); IX.camp.forEach(c => { const m = $c('span', n >= c[0] ? 'on' : null, c[0]); m.style.left = cx(c[0]) + '%'; b.appendChild(m); }); w.appendChild(b); return w;
}
/* thầy: em nào đã làm tới đâu */
function teacher(){
  const w = $c('section', 'kh-set th'), hd = $c('div', 'kh-sh'); hd.appendChild($c('strong', null, 'Cả lớp')); hd.appendChild($c('span', null, 'Số bài đã đạt của từng em')); w.appendChild(hd); const box = $c('div', 'kh-tb'); box.textContent = 'Đang tải…'; w.appendChild(box);
  let L = []; try{ L = window.I8_HALL_DATA.players(); }catch(e){} if(!db || !L.length){ box.textContent = 'Chưa có dữ liệu học sinh.'; return w; }
  Promise.all(L.map(p => Promise.resolve(db.collection('books/' + p.id + '/act').doc('kho').get()).then(s => ({ p: p, x: s && s.data && s.data() || null }), () => ({ p: p, x: null })))).then(R => { box.textContent = '';
    R.map(r => { const o = r.x && r.x.p || {}, k = Object.keys(o).filter(i => o[i] && o[i].ok); const mon = (() => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })(); return { td: k.filter(i => (o[i].o || o[i].d) === day()).length, wk: k.filter(i => (o[i].o || o[i].d) >= mon).length, n: r.p.name, k: k, h: k.filter(i => BY[i] && !BY[i].g).length, g: k.filter(i => BY[i] && BY[i].g).length, r: k.filter(i => i[0] === 'R').length, l: k.filter(i => i[0] === 'L').length, o: o, e: r.x && r.x.e || {}, at: r.x && r.x.at }; }).sort((a, b) => b.k.length - a.k.length).forEach(r => { const d = $c('details'), s = $c('summary'); s.appendChild($c('b', null, r.n)); const b = $c('span', 'kh-mb'), f = $c('i'); f.style.width = Math.min(100, r.h) + '%'; b.appendChild(f); s.append(b, $c('em', null, r.h + '/100'), $c('small', null, 'Hôm nay ' + r.td + ' · tuần này ' + r.wk)); d.appendChild(s); const q = $c('p'); q.textContent = r.k.length || Object.keys(r.o).length ? 'Reading ' + r.r + '/' + NR + ' · Listening ' + r.l + '/' + (EX.length - NR) + ' · Trò chơi ' + r.g + '/' + GX.length + (r.at ? ' · làm gần nhất ' + new Date(r.at).toLocaleDateString('vi-VN') : '') : 'Chưa làm bài nào.'; d.appendChild(q); const vz = [1, 2, 3, 4].map(t => Object.keys(r.e).reduce((a, k) => a + (+k[1] === t ? String(r.e[k]).replace(/0/g, '').length : 0), 0)); if(vz.some(Boolean)) d.appendChild($c('p', null, 'Chơi mãi: ' + vz.map((c, i) => TI[i + 1][1] + ' ' + c).join(' · '))); const weak = Object.keys(r.o).filter(i => BY[i] && r.o[i].n && r.o[i].f / r.o[i].n < .6).sort((a, b) => r.o[a].f / r.o[a].n - r.o[b].f / r.o[b].n).slice(0, 6); if(weak.length) d.appendChild($c('p', null, 'Lần đầu dưới 60%: ' + weak.map(i => i + ' ' + (IX.t[BY[i].y] || [''])[0] + ' (' + r.o[i].f + '/' + r.o[i].n + ')').join(', '))); box.appendChild(d); }); });
  return w;
}

/* ---- so đáp án ---- */
const nz = s => String(s == null ? '' : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”"]/g, '').replace(/\s+/g, ' ').replace(/^[\s.,;:!?$£]+|[\s.,;:!?]+$/g, '').trim(), sq = s => nz(s).replace(/[\s\-.]/g, '');
const FU = { T: 'TRUE', F: 'FALSE', Y: 'YES', N: 'NO', NG: 'NOT GIVEN' };
const textOK = (v, a) => { const x = nz(v); if(!x) return false; return String(a).split('|').some(k => { const y = nz(k); return x === y || x.replace(/^(the|a|an) /, '') === y.replace(/^(the|a|an) /, '') || (/\d/.test(y) && sq(x) === sq(y)); }); };
const NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const wd = s => { let t = nz(s).replace(/'/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)\b/g, (_, a, b) => NUM[a] + NUM[b]).replace(/\b(\w+) hundred\b/g, (m, a) => a in NUM ? NUM[a] * 100 : a === 'a' ? 100 : m); return t.split(/\s+/).filter(Boolean).map(w => w in NUM && w !== 'one' ? String(NUM[w]) : w === 'dr' ? 'doctor' : w === 'ok' ? 'okay' : w === 'cafe' ? 'café' : w); };
const words = s => wd(String(s).replace(/é/g, 'e'));
function lcs(a, b){ const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1)); for(let i = m - 1; i >= 0; i--) for(let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]); const hit = new Set(); let i = 0, j = 0; while(i < m && j < n){ if(a[i] === b[j]){ hit.add(i); i++; j++; } else if(d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return hit; }

/* ---- một bài ---- */
const CHO = { T: ['T', 'F', 'NG'] };
function open(id){
  const E0 = ent(id); if(!E0) return; if(E0.v) setLv(E0.v.k, E0.v.t); if(/^[DBf]/.test(id)) return E0.v ? vload(E0).then(() => go3d(id), () => {}) : go3d(id); show(); stop(); clearInterval(tick); top.textContent = ''; main.className = 'kh-main'; main.textContent = ''; foot.textContent = ''; main.appendChild($c('p', 'kh-wait', 'Loading…'));
  (E0.v ? (E0.y === 'phone' ? gdata() : adata()).then(() => vload(E0)).then(() => { const x = D.by[id] = I8_VT.make(id); if(x.pic) x.fx = D.by[x.pic].fx; }) : isArc(E0) ? adata() : E0.g ? gdata() : data()).then(() => { if(!ov.hidden) play(id); }, () => { main.textContent = ''; const p = $c('div', 'kh-wait'); p.appendChild($c('p', null, 'Could not load this exercise. Check your connection.')); p.appendChild(btn('kh-go', 'Try again', () => open(id))); main.appendChild(p); });
}
const vload = e => script1('vo-tan.js', () => window.I8_VT).then(() => I8_VT.load(e.v.k, BASE));
const actName = e => BY[e.id] && BY[e.id].g ? GM[e.id[0]][1] : '100 bài · ' + (e.id[0] === 'R' ? 'Reading' : 'Listening');
function playArc(id){
  const e = D.by[id]; S = { e: e, v: [], n: 1, t0: Date.now(), row: [], st: [], arc: 1 }; emit('i8:kho-ex', { id: id }); try{ I8_ACT.practice('kho' + SK(id), GM[id[0]][1]); }catch(x){}
  top.textContent = ''; const bk = btn('kh-x', null, () => home('@' + id[0])); bk.appendChild(ic('back')); bk.setAttribute('aria-label', 'All levels'); const h = $c('div', 'kh-ti'); h.append($c('strong', null, GM[id[0]][0]), $c('span', null, e.nm)); const x = btn('kh-x', null, close); x.appendChild(ic('x')); x.setAttribute('aria-label', 'Close'); const vz = BY[id].v; top.append(bk, $c('b', 'kh-code a-' + GSK(id[0]) + (vz ? ' lvc t' + vz.t : ''), vz ? TI[vz.t][1] + ' ' + vz.n : id), h, x); if(vz) h.lastChild.textContent = GM[id[0]][1] + ' · Band ' + TI[vz.t][2];
  delete main.dataset.side; if(vz) e.src0 = GM[id[0]][0]; const b = vz ? null : P[id]; S.pk = I8_ARC.mount(main, foot, e, { base: BASE, own: own, best: b && b.t ? b : null, report: (got, tot, z, f) => { const ok = got / tot >= PASS; if(own || !z.slow){ if(z.slow || !ok) report(id, got, tot, { s: 0, first: true }, f); return () => {}; } return report(id, got, tot, { s: z.s, first: true }, f); }, next: () => { const n = nextAfter(id); return n && n.id !== id ? n : null; }, open: open, knew: vz && !own ? L => knew(vz.t, L) : null }); S.arc1 = 1;
}
function play(id){
  if(isArc(BY[id])) return playArc(id);
  const e = D.by[id], L = track(e), R = e.on && D.P[e.on], y = e.y, dr = lsGet(DK(id));
  S = { e: e, v: dr && dr.v && dr.v.length === e.i.length ? dr.v : e.i.map(() => null), n: 0, t0: Date.now(), row: [], st: e.i.map(() => 0), tr: null }; emit('i8:kho-ex', { id: id });
  try{ I8_ACT.practice('kho' + SK(id), actName(e)); }catch(x){}
  /* thanh trên */
  top.textContent = ''; const bk = btn('kh-x', null, () => home(BY[id].g ? '@' + id[0] : tabOf(id))); bk.appendChild(ic('back')); bk.setAttribute('aria-label', 'All exercises'); const h = $c('div', 'kh-ti'); const s1 = $c('strong'); s1.append(TYPE(y)); h.appendChild(s1); const tn = BY[id].g ? 0 : tier(BY[id]); h.appendChild($c('span', null, tn ? TI[tn][1] + ', band ' + TI[tn][2] + ' · ' + e.nm : e.nm)); const vb = BY[id].v; top.append(bk, $c('b', 'kh-code ' + id[0] + (vb ? ' lvc t' + vb.t : ''), vb ? TI[vb.t][1] + ' ' + vb.n : id), h); if(vb){ s1.textContent = e.sub || GM[id[0]][0]; h.lastChild.textContent = e.vi + ' · Band ' + TI[vb.t][2]; }
  if(e.timer){ const tm = $c('span', 'kh-tm', mmss(e.timer)); top.appendChild(tm); tick = setInterval(() => { if(!S || S.e !== e || S.n) { clearInterval(tick); return; } const l = e.timer - (Date.now() - S.t0) / 1000; tm.textContent = l > 0 ? mmss(l) : 'Time is up'; tm.classList.toggle('late', l <= 0); if(l <= 0) clearInterval(tick); }, 500); }
  const x = btn('kh-x', null, close); x.appendChild(ic('x')); x.setAttribute('aria-label', 'Close'); top.appendChild(x);
  /* thân */
  main.textContent = ''; main.className = 'kh-main ' + (R ? 'two' : 'one'); const q = $c('div', 'kh-q'); S.q = q;
  if(R){ const p = passage(R, e.on); S.pass = p; const sg = $c('div', 'kh-seg'); const b1 = btn('', 'Passage', () => side('p')), b2 = btn('on', 'Questions', () => side('q')); sg.append(b1, b2); S.seg = [b1, b2]; main.append(sg, p, q); main.dataset.side = dr && dr.v ? 'q' : 'p'; side(main.dataset.side); }
  else if(y === 'phone'){ delete main.dataset.side; main.className = 'kh-main ph'; const w = $c('div', 'ph-w'); main.appendChild(w); S.pk = I8_PHONE.mount(w, e, { base: BASE, onStart: () => { if(S && S.e === e && !S.t1) S.t1 = Date.now(); }, onEnd: () => { const c = foot.querySelector('.kh-cnt'); if(c && !S.n) c.textContent = 'The call is over. Check your notes.'; } }); w.appendChild(q); }
  else { main.appendChild(q); delete main.dataset.side; }
  if(id[0] === 'L' && y !== 'predict'){ const src = L ? e.on : id; setSrc(src).then(() => onTime && onTime()); if(L && y !== 'dict' && y !== 'shad' && y !== 'para') q.appendChild(player(L)); }
  if(L && L.w && y !== 'dict' && y !== 'shad'){ q.appendChild(gloss(L, e.on, 'Words to know first')); }
  const ins = $c('p', 'kh-ins', e.q); q.appendChild(ins); if(y === 'phone') q.appendChild($c('p', 'kh-tip', 'Em trực điện thoại. Đọc phiếu trước rồi bấm Answer. Như thi thật: khách hay đổi ý, nghe hết câu rồi mới ghi.')); if(y === 'shad') q.appendChild($c('p', 'kh-tip', 'CHỮ IN HOA là âm được nhấn. Vòng cung nối hai từ đọc dính vào nhau. Nghe ít nhất 2 lần, nói cùng lúc với băng, theo kịp thì bấm nút.'));
  body(e, q, L); foot.hidden = false; footer(); main.scrollTop = 0; q.scrollTop = 0; restore();
}
function side(k){ main.dataset.side = k; if(S && S.seg){ S.seg[0].classList.toggle('on', k === 'p'); S.seg[1].classList.toggle('on', k === 'q'); } }
function gloss(o, key, t){ const d = $c('details', 'kh-gl'); d.appendChild($c('summary', null, t)); const u = $c('ul'); (o.w || []).forEach(w => { const li = $c('li'), a = $c('span'); a.appendChild($c('b', null, w[0])); a.append(' '); a.appendChild($c('i', null, w[1])); a.append(' ' + w[2]); li.appendChild(a); if(window.I8_ADDWORD && !own){ const b = btn('kh-sv', 'Save', () => { b.disabled = true; Promise.resolve(I8_ADDWORD({ week: window.CLS_CUR_WEEK || 1, source: '100 bài · ' + o.t, word: w[0], pos: w[1], lit: w[2], example: '' })).then(r => { b.textContent = r === 'dup' ? 'In your words' : 'Saved'; }, () => { b.disabled = false; b.textContent = 'Try again'; }); }); li.appendChild(b); } u.appendChild(li); }); d.appendChild(u); return d; }
function passage(R, key){ const s = $c('section', 'kh-p'); s.appendChild($c('h2', null, R.t)); s.appendChild($c('p', 'kh-pv', R.v)); const T = {}; R.p.forEach(([k, t]) => { const d = $c('div', 'kh-pp'), p = $c('p', null, t); d.append($c('b', null, k), p); T[k] = { el: d, p: p, t: t }; s.appendChild(d); }); S.para = T; s.appendChild(gloss(R, key, 'Words to remember')); return s; }
const letters = n => 'ABCDEFGH'.slice(0, n).split('');
function setV(k, v){ S.v[k] = v; lsSet(DK(S.e.id), { v: S.v }); footer(); }
function choice(k, opts, vals, c){ const g = $c('div', 'kh-op ' + (c || '')); g.setAttribute('role', 'group'); const B = opts.map((o, j) => { const b = btn('kh-o', null, () => { if(S.row[k].lock) return; B.forEach(z => { const on = z === b; z.classList.toggle('on', on); z.setAttribute('aria-pressed', on); }); setV(k, vals[j]); }); b.setAttribute('aria-pressed', 'false'); if(Array.isArray(o)){ b.appendChild($c('b', null, o[0])); b.appendChild($c('span', null, o[1])); } else b.textContent = o; g.appendChild(b); return b; }); g.set = v => B.forEach((z, j) => { const on = vals[j] === v; z.classList.toggle('on', on); z.setAttribute('aria-pressed', on); }); g.mark = (v, cls) => { const j = vals.indexOf(v); if(j >= 0) B[j].classList.add(cls); }; g.clear = () => B.forEach(z => z.classList.remove('right', 'wrong')); g.dis = d => B.forEach(z => z.disabled = d); return g; }
function select(k, bank, short){ const s = $c('select', 'kh-sel'); s.appendChild(new Option(short ? '…' : 'Choose…', '')); bank.forEach(b => s.appendChild(new Option(b[0] + '  ' + b[1], b[0]))); s.addEventListener('change', () => setV(k, s.value || null)); s.set = v => { s.value = v || ''; }; s.mark = (v, c) => s.classList.add(c); s.clear = () => s.classList.remove('right', 'wrong'); s.dis = d => s.disabled = d; return s; }
function input(k, wide, lab){ const i = $c(wide ? 'textarea' : 'input', 'kh-in' + (wide ? ' w' : '')); if(wide){ i.rows = 1; i.grow = () => { i.style.height = 'auto'; i.style.height = i.scrollHeight + 3 + 'px'; }; } else i.type = 'text'; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.spellcheck = false; i.setAttribute('aria-label', lab || 'Answer ' + (k + 1)); i.addEventListener('input', () => { if(wide) i.grow(); setV(k, i.value.trim() ? i.value : null); }); i.addEventListener('keydown', ev => { if(ev.key === 'Enter'){ ev.preventDefault(); const L = [...S.q.querySelectorAll('.kh-in:not([disabled])')], n = L[L.indexOf(i) + 1]; if(n) n.focus(); else check(); } }); i.set = v => { i.value = v || ''; if(wide) setTimeout(i.grow, 0); }; i.mark = (v, c) => i.classList.add(c); i.clear = () => i.classList.remove('right', 'wrong'); i.dis = d => i.disabled = d; return i; }
function rich(el, s){ String(s).replace(/___ (?=[.,;?!])/g, '___').split(/(\*\*.+?\*\*)/).forEach(p => { if(/^\*\*/.test(p)) el.appendChild($c('mark', 'kh-k', p.slice(2, -2))); else if(p) el.append(p); }); return el; }
/* câu có chỗ trống: thay ___ bằng ô điền */
function gapText(el, s, ctl){ const p = String(s).replace(/___ (?=[.,;?!])/g, '___').split('___'); rich(el, p[0]); el.appendChild(ctl); if(p[1]){ if(/^\s*[.,;?!]/.test(p[1])){ (ctl.querySelector('input,select') || ctl).classList.add('pu'); p[1] = p[1].trimStart(); } rich(el, p[1]); } return el; }
function row(k, q, ctl, o){ o = o || {}; const r = $c('div', 'kh-r ' + (o.c || '')), n = $c('span', 'kh-n', k + 1), b = $c('div', 'kh-b'); r.append(n, b); if(o.src) b.appendChild($c('p', 'kh-src', o.src)); if(q) b.appendChild(q); if(ctl) b.appendChild(ctl); const f = $c('div', 'kh-f'); f.hidden = true; b.appendChild(f); S.row[k] = { r: r, c: o.ctl || ctl, f: f, lock: false }; return r; }
const para = t => rich($c('p', 'kh-t0'), t);
function bankBox(b, t){ const u = $c('ul', 'kh-bk' + (Math.max(...b.map(x => x[1].length)) < 18 ? ' s' : '')); b.forEach(x => { const l = $c('li'); l.append($c('b', null, x[0]), $c('span', null, x[1])); u.appendChild(l); }); return u; }
const TIE = s => { const p = $c('p', 'kh-mk'); s.split('‿').forEach((w, i) => { if(i) p.appendChild($c('i', 'tie')); p.append(w); }); return p; };
function body(e, q, L){
  const y = e.y, I = e.i, A = q.appendChild.bind(q);
  if(y === 'tfng' || y === 'ynng' || y === 'tfpair'){ const v = y === 'ynng' ? ['Y', 'N', 'NG'] : e.only || ['T', 'F', 'NG']; I.forEach((i, k) => A(row(k, para(i.q), choice(k, v.map(z => FU[z]), v, 'in'), { src: i.s }))); }
  else if(y === 'info' || y === 'map'){ if(y === 'map'){ const m = $c('div', 'kh-map'); m.innerHTML = D.farm; A(m); } const v = e.letters.split(''); I.forEach((i, k) => A(row(k, para(i.q), choice(k, v, v, 'in lt')))); }
  else if(e.bank && y !== 'bank'){ const few = e.bank.length <= 4; if(!few) A(bankBox(e.bank)); I.forEach((i, k) => { const c = few ? choice(k, e.bank.map(b => b), e.bank.map(b => b[0])) : select(k, e.bank); const r = row(k, para(i.q), c); if(i.t && y === 'sign') r.querySelector('.kh-t0').appendChild(playBtn(i.t)); A(r); }); }
  else if(y === 'bank' || y === 'summ'){ if(y === 'bank') A(bankBox(e.bank)); const p = $c('p', 'kh-sum'); A(p); const fs = $c('div'); I.forEach((i, k) => { const c = y === 'bank' ? select(k, e.bank, 1) : input(k), w = $c('span', 'kh-gw'); w.append($c('i', null, k + 1), c); gapText(p, i.q, w); p.append(' '); const f = $c('div', 'kh-f sm'); f.hidden = true; fs.appendChild(f); S.row[k] = { r: w, c: c, f: f, no: k + 1 }; }); A(fs); }
  else if(y === 'flow' || y === 'lflow' || y === 'note' || y === 'lform' || y === 'lnote' || y === 'phone'){ const bx = $c('div', 'kh-nt ' + (/flow/.test(y) ? 'fl' : '')); if(e.head) bx.appendChild($c('h3', null, e.head)); const gr = {}; (e.groups || []).forEach(g => gr[g[0]] = g[1]); I.forEach((i, k) => { if(gr[k]) bx.appendChild($c('h4', null, gr[k])); const c = input(k); let t = i.q; const d = $c('div'); if(e.table){ const s = t.split('|'); d.appendChild($c('b', 'kh-th', s[0].trim())); t = s[1].trim(); } gapText(d, t, c); bx.appendChild(row(k, d, null, { ctl: c, c: 'nt' })); }); A(bx); }
  else if(y === 'diag'){ const w = $c('div', 'kh-dg'), g = $c('img'); g.src = BASE + e.pic; g.alt = 'Capybara'; w.appendChild(g); const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('preserveAspectRatio', 'none'); e.pins.forEach(p => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ['x1', 'y1', 'x2', 'y2'].forEach((a, j) => l.setAttribute(a, p[j])); s.appendChild(l); }); w.appendChild(s); e.pins.forEach((p, k) => { const b = $c('b', null, k + 1); b.style.left = p[2] + '%'; b.style.top = p[3] + '%'; w.appendChild(b); }); A(w); I.forEach((i, k) => { const c = input(k); A(row(k, gapText($c('p', 'kh-t0'), i.q, c), null, { ctl: c })); }); }
  else if(y === 'two' || y === 'ltwo') I.forEach((i, k) => { const g = $c('div', 'kh-op'); const B = i.o.map((o, j) => { const b = btn('kh-o', null, () => { if(S.row[k].lock) return; let v = (S.v[k] || []).slice(); v = v.includes(j) ? v.filter(z => z !== j) : v.concat(j).slice(-2); g.set(v); setV(k, v.length ? v : null); }); b.append($c('b', null, 'ABCDE'[j]), $c('span', null, o)); g.appendChild(b); return b; }); g.set = v => B.forEach((b, j) => { const on = (v || []).includes(j); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); g.mark = (v, c) => (Array.isArray(v) ? v : [v]).forEach(j => B[j].classList.add(c)); g.clear = () => B.forEach(b => b.classList.remove('right', 'wrong')); g.dis = d => B.forEach(b => b.disabled = d); A(row(k, para(i.q), g)); });
  else if(y === 'order') I.forEach((i, k) => { const g = $c('div', 'kh-op or'), hint = $c('p', 'kh-tip', 'Tap the sentences in the right order.'); const B = i.a.map(j => { const b = btn('kh-o', null, () => { if(S.row[k].lock) return; let v = (S.v[k] || []).slice(); v = v.includes(j) ? v.filter(z => z !== j) : v.concat(j); g.set(v); setV(k, v.length ? v : null); }); b.append($c('b', null, ''), $c('span', null, i.o[j])); g.appendChild(b); b.j = j; return b; }); g.set = v => B.forEach(b => { const p = (v || []).indexOf(b.j); b.classList.toggle('on', p >= 0); b.firstChild.textContent = p >= 0 ? p + 1 : ''; }); g.mark = (v, c) => B.forEach(b => { const p = (S.v[k] || []).indexOf(b.j); if(c === 'right' && v === 'all') b.classList.add('right'); else if(p !== b.j) b.classList.add('wrong'); }); g.clear = () => B.forEach(b => b.classList.remove('right', 'wrong')); g.dis = d => B.forEach(b => b.disabled = d); const h = $c('p', 'kh-t0'); h.appendChild($c('b', null, i.q)); const w = $c('div'); w.append(hint, g); A(row(k, h, w, { ctl: g })); });
  else if(y === 'dict') I.forEach((i, k) => { const c = input(k, 1), h = $c('div', 'kh-dl'); h.append(playBtn(i.t), c); A(row(k, h, null, { ctl: c, c: 'dc' })); });
  else if(y === 'shad') I.forEach((i, k) => { const p = playBtn(i.t, 'Listen'), h = $c('div', 'kh-sd'), t = btn('kh-kt', 'I can keep up', () => { if((+p.dataset.n || 0) < 2 && !S.v[k]){ t.textContent = 'Listen twice first'; setTimeout(() => { if(!S.v[k]) t.textContent = 'I can keep up'; }, 1600); return; } const v = S.v[k] ? null : 1; t.classList.toggle('on', !!v); t.textContent = v ? 'Got it' : 'I can keep up'; setV(k, v); }); t.set = v => { t.classList.toggle('on', !!v); t.textContent = v ? 'Got it' : 'I can keep up'; }; t.mark = t.clear = () => {}; t.dis = d => t.disabled = d; h.append(p, t); A(row(k, TIE(i.mk), h, { ctl: t })); });
  else if(y === 'para') I.forEach((i, k) => A(row(k, playBtn(i.t, 'Listen', 'big'), choice(k, i.o.map((o, j) => ['ABC'[j], o]), i.o.map((_, j) => j)))));
  else if(i0(I).t && I[0].o){ I.forEach((i, k) => { const h = $c('div', 'kh-lh'); h.appendChild(playBtn(i.t, L ? null : '')); if(L){ h.textContent = ''; h.appendChild(para(i.q)); } else h.appendChild(rich($c('p', 'kh-t0'), i.q)); const sh = i.o.every(o => o.length < 22); A(row(k, h, choice(k, sh && !L || y === 'who' ? i.o : i.o.map((o, j) => ['ABCDE'[j], o]), i.o.map((_, j) => j), sh ? 'in' : ''))); }); }
  else if(i0(I).t){ I.forEach((i, k) => { const c = input(k), h = $c('div', 'kh-lh'); h.appendChild(playBtn(i.t)); h.appendChild(gapText($c('p', 'kh-t0'), i.q, c)); A(row(k, h, null, { ctl: c })); }); }
  else if(I[0].o) { I.forEach((i, k) => { const sh = i.o.every(o => o.length < 26) && i.o.join('').length < 70; const t = rich($c('p', 'kh-t0'), i.q); A(row(k, t, choice(k, sh && y !== 'mcq' && y !== 'mcqx' ? i.o : i.o.map((o, j) => ['ABCDE'[j], o]), i.o.map((_, j) => j), sh ? 'in' : ''), { src: i.s })); }); }
  else { if(e.grid) A(grid(e.grid)); I.forEach((i, k) => { const c = input(k); if(/___/.test(i.q)) A(row(k, gapText($c('p', 'kh-t0'), i.q, c), null, { ctl: c })); else A(row(k, para(i.q), c)); }); }
}
const i0 = I => I[0] || {};
function grid(G){ const w = $c('div', 'kh-gd'), t = $c('table'); w.appendChild($c('h3', null, G.title)); const r = $c('tr'); G.head.forEach(x => r.appendChild($c('th', null, x))); t.appendChild(r); G.rows.forEach(a => { const z = $c('tr'); a.forEach(x => z.appendChild($c('td', null, x))); t.appendChild(z); }); const s = $c('div', 'kh-gs'); s.appendChild(t); w.append(s, $c('p', null, G.foot)); return w; }
function restore(){ S.v.forEach((v, k) => { if(v != null && S.row[k]) S.row[k].c.set(v); }); }

/* ---- chấm ---- */
const isTwo = y => y === 'two' || y === 'ltwo';
function judge(e, k){ const i = e.i[k], v = S.v[k], y = e.y;
  if(isTwo(y)){ const g = (v || []).filter(z => i.a.includes(z)).length; return { g: g, n: 2 }; }
  if(y === 'order') return { g: v && v.length === 5 && v.every((z, j) => z === j) ? 1 : 0, n: 1 };
  if(y === 'shad') return { g: v ? 1 : 0, n: 1 };
  if(y === 'dict'){ const a = words(i.a), b = words(v || ''), h = lcs(a, b), r = h.size / a.length; return { g: r >= .9 && b.length <= a.length + 2 ? 1 : 0, n: 1, hit: h, a: a }; }
  if(typeof i.a === 'string' && (e.bank || e.letters || y === 'tfng' || y === 'ynng' || y === 'tfpair')) return { g: v === i.a ? 1 : 0, n: 1 };
  if(typeof i.a === 'number') return { g: v === i.a ? 1 : 0, n: 1 };
  return { g: textOK(v, i.a) ? 1 : 0, n: 1 }; }
const answered = () => S.v.filter((v, k) => v != null && !(isTwo(S.e.y) && v.length < 2) && !(S.e.y === 'order' && v.length < 5)).length;
function footer(){
  if(!S || S.home) return; if(S.n && !S.fixing) return; foot.textContent = ''; const n = S.e.i.length, a = answered(); foot.className = 'kh-foot';
  foot.appendChild($c('span', 'kh-cnt', S.fixing ? S.st.filter(x => x === 1).length + ' to try again' : a + ' of ' + n + ' answered')); const b = btn('kh-go', S.e.y === 'shad' ? 'Finish' : 'Check answers', check); foot.appendChild(b);
}
function ansText(e, k){ const i = e.i[k], y = e.y; if(isTwo(y)) return i.a.map(j => 'ABCDE'[j]).join(' and '); if(FU[i.a] && (y === 'tfng' || y === 'ynng' || y === 'tfpair')) return FU[i.a]; if(typeof i.a === 'number') return i.o[i.a]; if(e.bank){ const b = e.bank.find(z => z[0] === i.a); return i.a + (b ? ' ' + b[1] : ''); } return String(i.a).split('|')[0]; }
function check(){
  if(!S || !S.e) return; const e = S.e, blank = e.i.length - answered();
  if(!S.n && blank === e.i.length){ const c = foot.querySelector('.kh-cnt'); if(c){ c.textContent = 'Answer at least one question first'; c.classList.add('warn'); } return; }
  if(!S.n && blank && !S.sure){ S.sure = 1; const c = foot.querySelector('.kh-cnt'); if(c){ c.textContent = e.y === 'shad' ? blank + (blank > 1 ? ' sentences' : ' sentence') + ' left' : blank + (blank > 1 ? ' answers are' : ' answer is') + ' empty'; c.classList.add('warn'); } foot.querySelector('.kh-go').textContent = e.y === 'shad' ? 'Finish anyway' : 'Check anyway'; return; }
  const first = !S.n; S.n++; S.fixing = false; side('q'); if(S.pk) S.pk.stop(); else if(e.id[0] !== 'L' || e.y === 'predict'){} else if(au) au.pause();
  let got = 0, tot = 0; e.i.forEach((i, k) => { const r = judge(e, k); got += r.g; tot += r.n; S.st[k] = r.g === r.n ? 2 : 1; S.last = S.last || []; S.last[k] = r; });
  const all = got === tot, reveal = all || !first || e.y === 'shad'; S.got = got; S.tot = tot; if(first) S.first = got;
  e.i.forEach((i, k) => paint(k, S.st[k] === 2, reveal));
  if(isL(e) && track(e) && reveal && e.y !== 'dict' && e.y !== 'shad') script();
  finish(first, reveal);
}
/* tô một câu: đúng thì hiện lý do, sai thì gợi ý trước, đáp án sau */
function paint(k, ok, reveal){
  const e = S.e, i = e.i[k], r = S.row[k], f = r.f, y = e.y; f.textContent = ''; f.hidden = false; f.className = 'kh-f' + (r.no ? ' sm' : '') + (ok ? ' ok' : ' bad'); r.c.clear();
  if(y !== 'shad'){ if(isTwo(y)){ (S.v[k] || []).forEach(j => r.c.mark(j, i.a.includes(j) ? 'right' : 'wrong')); if(reveal) r.c.mark(i.a, 'right'); } else if(y === 'order') r.c.mark(ok ? 'all' : '', ok ? 'right' : 'wrong'); else if(S.v[k] != null || r.c.tagName) r.c.mark(S.v[k], ok ? 'right' : 'wrong'); if(reveal && !ok && r.c.mark && typeof i.a !== 'object' && y !== 'dict' && !/INPUT|SELECT|TEXTAREA/.test(r.c.tagName)) r.c.mark(i.a, 'right'); }
  r.lock = ok || reveal; r.c.dis(r.lock);
  if(y === 'shad'){ f.hidden = true; return; }
  const t = $c('p'); if(r.no) t.appendChild($c('b', 'kh-no', r.no)); t.appendChild($c('b', reveal && !ok ? 'kh-an' : null, ok ? 'Correct' : reveal ? 'Answer: ' : y === 'order' ? 'Not yet. The red sentences are in the wrong place.' : 'Not yet')); if(reveal && !ok && y !== 'dict' && y !== 'order') t.appendChild($c('b', 'kh-a', ansText(e, k))); f.appendChild(t);
  if(y === 'dict' && !ok){ /* mỗi chữ trong câu gốc ứng với một hoặc vài chữ đã chuẩn hoá (twenty-first, two hundred): đúng hết mới tính là nghe được */
    const h = S.last[k].hit, src = i.a.split(/\s+/), p = $c('p', 'kh-df'); let c0 = 0; src.forEach((w, j) => { const c1 = words(src.slice(0, j + 1).join(' ')).length, ix = []; for(let z = c1 > c0 ? c0 : c1 - 1; z < c1; z++) ix.push(z); c0 = Math.max(c0, c1); const g = ix.every(z => h.has(z)); p.append($c(g ? 'span' : reveal ? 'u' : 's', null, g || reveal ? w : '___'), ' '); }); f.appendChild(p); if(!reveal) t.append(' ' + h.size + '/' + S.last[k].a.length + ' words'); }
  else if(y === 'order' && reveal && !ok){ const o = $c('ol', 'kh-ol'); i.o.forEach(s => o.appendChild($c('li', null, s))); f.appendChild(o); }
  if(ok || reveal){ if(i.c && (y === 'para' || (!e.on && e.id[0] === 'L'))) f.appendChild($c('p', 'kh-cq', '“' + i.c + '”')); if(i.w) f.appendChild($c('p', 'kh-w', i.w)); if(i.x && reveal){ const u = $c('ul', 'kh-tr'); i.x.forEach((z, j) => { if(z){ const l = $c('li'); l.append($c('b', null, 'ABCD'[j]), ' ' + z); u.appendChild(l); } }); f.appendChild(u); } }
  const ac = $c('div', 'kh-ac');
  if(i.ev && S.para){ const pk = Object.keys(S.para).find(z => S.para[z].t.replace(/\s+/g, ' ').indexOf(i.ev) >= 0); if(pk && !(y === 'info' && !ok && !reveal)){ const b = btn('kh-lk', ok || reveal ? 'Show in the passage' : 'Hint: read paragraph ' + pk + ' again', () => seek(pk, ok || reveal ? i.ev : null)); b.prepend(ic('find')); ac.appendChild(b); } }
  if(i.t && isL(e) && y !== 'para' && y !== 'dict' && track(e)){ ac.appendChild(playBtn(i.t, ok || reveal ? 'Hear it' : 'Hint: listen to this part', 'lk')); }
  if(ac.firstChild) f.appendChild(ac);
}
function seek(pk, ev){ side('p'); const T = S.para; Object.keys(T).forEach(z => { T[z].p.textContent = T[z].t; T[z].el.classList.remove('hot'); }); const x = T[pk]; if(ev){ const j = x.t.indexOf(ev); x.p.textContent = ''; x.p.append(x.t.slice(0, j)); const m = $c('mark', null, ev); x.p.append(m, x.t.slice(j + ev.length)); } else x.el.classList.add('hot'); const box = S.pass, o = getComputedStyle(box).overflowY; (o === 'auto' || o === 'scroll' ? box : main).scrollTo({ top: Math.max(0, x.el.offsetTop - 70), behavior: 'smooth' }); }
function script(){ if(S.tr) return; const e = S.e, L = track(e); if(!L || !L.T) return; const d = $c('details', 'kh-sc'); d.appendChild($c('summary', null, 'Read the script')); S.tr = []; let li = -2, p = null; const EV = e.i.map(i => i.t).filter(Boolean); L.T.forEach(([w, s, a, b, i]) => { if(i !== li){ li = i; p = $c('p'); if(w) p.appendChild($c('b', null, (e.y === 'phone' ? w === 'c' ? e.who : 'You' : w) + ' ')); d.appendChild(p); } const z = btn('kh-ln' + (EV.some(t => a >= t[0] - .05 && b <= t[1] + .05) ? ' ev' : ''), s + ' ', () => clip([a, b])); p.appendChild(z); S.tr.push({ el: z, t: [a, b] }); }); S.q.appendChild(d); }

/* ---- kết quả ---- */
let shownAt = 0;
function finish(first, reveal){
  const e = S.e, id = e.id, r = S.got / S.tot, ok = r >= PASS, had = done(id), secs = (Date.now() - S.t0) / 1000, slow = secs >= 20 || own, vz = ent(id).v, p = vz ? { b: 0, n: S.tot, f: S.got, t: 0, ok: 0, d: day() } : P[id] || (P[id] = { b: 0, n: S.tot, f: S.got, t: 0, ok: 0, d: day() }); if(first){ p.t++; if(p.t === 1){ p.f = S.got; p.d = day(); } } p.n = S.tot; if(slow || S.got < S.tot) p.b = Math.max(p.b, S.got); if(ok && slow && !p.ok){ p.ok = 1; p.o = day(); } const st = S.pk && ok && first && S.pk.played() ? S.pk.level() + 1 : 0; if(st && slow) p.s = Math.max(p.s || 0, st); if(vz && ok && slow) vmark(vz, st || 1); save(); shownAt = Date.now();
  const aw = []; const on = ev => { aw.push(ev.detail); draw(); }; window.addEventListener('i8:award', on); setTimeout(() => window.removeEventListener('i8:award', on), 9000);
  if(!own){ if(slow){ emit('i8:sysact', { k: 'kho', id: id, y: e.y, v: vz ? 1 : 0, had: had, on: e.on || '', n: S.tot, ok: S.got, pass: ok, first: first, t: vz ? vz.t : p.t, all: S.got === S.tot, s: st }); if(first || ok && !S.sent){ S.sent = ok; emit('i8:sysact', { k: 'practice', t: SK(id), n: Math.max(5, S.tot), ok: S.tot >= 5 ? S.got : ok ? 5 : 0 }); } if(e.y === 'dict' && ok && !had) emit('i8:sysact', { k: 'task', cat: 'dictation' }); } }
  try{ if(ok) I8_ACT.done('kho' + SK(id), actName(e)); }catch(x){}
  if(reveal){ lsSet(DK(id), null); }
  function draw(){ if(!S || S.e !== e) return; foot.textContent = ''; foot.className = 'kh-foot res ' + (ok ? 'ok' : 'no'); const L = $c('div', 'kh-rs'); L.appendChild($c('b', null, S.got + '/' + S.tot)); const t = $c('div'); t.appendChild($c('strong', null, e.y === 'shad' ? (ok ? 'Good job! Your ears and mouth are working together.' : 'Keep going: try the other sentences.') : S.got === S.tot ? (first ? 'Perfect on the first try!' : 'All correct now!') : !reveal ? fixText() : ok ? 'Well done!' : 'You need ' + Math.ceil(S.tot * PASS) + ' to pass. Read the answers, then try again.'));
    const x = aw.filter(a => a.xp > 0), sum = x.reduce((a, b) => a + b.xp, 0); if(sum) t.appendChild($c('span', 'kh-xp', '+' + sum + ' XP: ' + x.map(a => a.label.replace(/^(Nhiệm vụ|Hoàn thành): /, '')).join(', '))); else if(ok && !slow) t.appendChild($c('span', null, 'That was too quick to count. Do it again and take your time to earn the XP.')); else if(ok && had && !own) t.appendChild($c('span', null, 'You already earned the XP for this one.')); else if(own) t.appendChild($c('span', null, 'Thầy xem thử: không cộng XP.')); if(st) t.appendChild($c('span', 'kh-lvl', '★'.repeat(st) + ' ' + I8_PHONE.LV[st - 1][0] + (st < 3 ? '. Next time, try ' + '★'.repeat(st + 1) + '.' : ': the hardest one!'))); let hn = ''; try{ hn = !own && ok && slow ? I8_KHOQ.hint() : ''; }catch(x){} if(hn) t.appendChild($c('span', 'kh-hn', hn)); L.appendChild(t); foot.appendChild(L);
    const B = $c('div', 'kh-bt'); const bad = S.st.filter(z => z === 1).length;
    if(bad && !reveal){ B.appendChild(btn('kh-go', 'Try ' + (bad > 1 ? 'them' : 'it') + ' again', fix)); B.appendChild(btn('kh-2', 'Show answers', () => { S.n++; e.i.forEach((i, k) => paint(k, S.st[k] === 2, true)); if(isL(e) && track(e) && e.y !== 'dict') script(); lsSet(DK(id), null); reveal = true; draw(); })); }
    else { const n = nextAfter(id), again = btn(ok ? 'kh-2' : 'kh-go', 'Do it again', () => { lsSet(DK(id), null); play(id); }), g = n && btn(ok ? 'kh-go' : 'kh-2', 'Next: ' + (n.v ? n.nm : n.id), () => open(n.id)); B.append(...(ok ? [g, again] : [again, g]).filter(Boolean)); }
    const tm = window.I8_TIM && I8_TIM(id); if(tm) B.appendChild(tm);
    foot.appendChild(B); }
  draw(); if(ok && first){ try{ window.I8_SND && I8_SND.sfx && I8_SND.sfx('coin'); }catch(x){} } emit('i8:kho', { id: id, ok: ok, n: count() });
  const bf = S.row.find((z, k) => S.st[k] === 1); if(bf && !reveal) setTimeout(() => { side('q'); bf.r.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
}
function fixText(){ const n = S.st.filter(x => x === 1).length, h = S.row.some((r, k) => S.st[k] === 1 && r.f.querySelector('.kh-ac')); return n === 1 ? 'Now fix the one you missed.' + (h ? ' There is a hint under it.' : '') : 'Now fix the ' + n + ' you missed.' + (h ? ' There is a hint under each one.' : ''); }
function nextAfter(id){ const e = ent(id); if(e.v) return ent(e.v.k + e.v.t + '-' + (e.v.n + 1)); if(e.g){ const L = GX.filter(z => z.id[0] === id[0]), i = L.indexOf(e); return L.slice(i + 1).find(z => !done(z.id)) || L.find(z => !done(z.id) && z !== e) || L[(i + 1) % L.length]; } const set = EX.filter(z => z.on === e.on && z.id[0] === id[0]), i = set.indexOf(e), T = tier(e); return set.slice(i + 1).find(z => !done(z.id)) || EX.find(z => z.id[0] === id[0] && z !== e && tier(z) === T && !done(z.id)) || next(id[0]); }
function fix(){ S.fixing = true; S.sure = 1; S.st.forEach((s, k) => { if(s !== 1) return; const r = S.row[k]; r.c.clear(); if(S.e.y !== 'dict' && !isTwo(S.e.y) && S.e.y !== 'order' && !/INPUT/.test(r.c.tagName || '')){ S.v[k] = null; r.c.set(null); } }); footer(); const k = S.st.indexOf(1); const r = S.row[k]; if(r){ side('q'); r.r.scrollIntoView({ block: 'center', behavior: 'smooth' }); if(/INPUT|TEXTAREA/.test(r.c.tagName)) setTimeout(() => r.c.focus({ preventScroll: true }), 300); } }

/* ---- hai trò chạy trong phòng 3D: lồng tiếng, xếp phòng ---- */
function go3d(id){ close(); emit('i8:play3d', { id: id }); }
/* phòng 3D báo kết quả: ghi tiến độ và cộng XP y như bài thường. Trả về hàm gỡ, f nhận từng phần thưởng */
let repAt = 0;
function report(id, got, tot, x, f){
  const e = ent(id); if(!e) return () => {}; repAt = Date.now(); x = x || {}; if(e.v) return reportV(e, got, tot, x, f); const ok = got / tot >= PASS, p = P[id] || (P[id] = { b: 0, n: tot, f: got, t: 0, ok: 0, d: day() }), first = x.first !== false; if(first){ p.t++; if(p.t === 1){ p.f = got; p.d = day(); } } p.n = tot; p.b = Math.max(p.b, got); if(ok && !p.ok){ p.ok = 1; p.o = day(); } if(x.s && ok) p.s = Math.max(p.s || 0, x.s); save();
  const on = ev => f && f(ev.detail); window.addEventListener('i8:award', on); const off = () => window.removeEventListener('i8:award', on); setTimeout(off, 9000);
  if(!own){ emit('i8:sysact', { k: 'kho', id: id, y: e.y, on: '', n: tot, ok: got, pass: ok, first: first && x.all1 !== false, t: p.t, all: got === tot, s: x.s || 0 }); if(ok) emit('i8:sysact', { k: 'practice', t: SK(id), n: Math.max(5, tot), ok: tot >= 5 ? got : 5 }); }
  try{ if(ok) I8_ACT.done('kho' + SK(id), GM[id[0]][1]); }catch(z){} emit('i8:kho', { id: id, ok: ok, n: count() }); return off;
}

/* màn chơi mãi: ghi sao, XP có trần mỗi ngày (js/kho-quests.js lo) */
function reportV(e, got, tot, x, f){
  const id = e.id, ok = got / tot >= PASS, had = done(id), first = x.first !== false, st = ok ? Math.max(1, Math.min(3, x.s || (got === tot ? 3 : got / tot >= .85 ? 2 : 1))) : 0; if(ok){ vmark(e.v, st); save(); }
  const on = ev => f && f(ev.detail); window.addEventListener('i8:award', on); const off = () => window.removeEventListener('i8:award', on); setTimeout(off, 9000);
  if(!own){ emit('i8:sysact', { k: 'kho', id: id, y: 'vt', v: 1, t: e.v.t, on: '', n: tot, ok: got, pass: ok, first: first, had: had, all: got === tot, s: st }); if(ok) emit('i8:sysact', { k: 'practice', t: SK(id), n: Math.max(5, tot), ok: tot >= 5 ? got : 5 }); }
  try{ if(ok) I8_ACT.done('kho' + SK(id), GM[id[0]][1]); }catch(z){} emit('i8:kho', { id: id, ok: ok, n: count() }); return off;
}

/* ---- thẻ ở trang Practice ---- */
let cardEl = null, gameEl = null;
/* hàng trò chơi ở trang Practice: trò của kỹ năng đang xem đứng trước, cuối hàng là nút xem hết */
function tiles(hide, sk){
  if(!GK.length || !cardEl) return; if(!gameEl){ gameEl = $c('section', 'kho-games'); gameEl.setAttribute('data-ugc', '1'); cardEl.after(gameEl); } gameEl.hidden = hide; if(hide) return; const key = GK.map(k => gcount(k) + vall(k)).join() + own + sk; if(gameEl.dataset.k === key) return; gameEl.dataset.k = key; gameEl.textContent = '';
  const PICK = { R: 'vFPQXC', L: 'NWnkrB', W: 'SHfGpc' }[sk] || GK.join(''), h = $c('div', 'kg-h'); h.append($c('h3', null, 'Games'), btn('kg-all', 'See all ' + GK.length + ' games', () => home('G'))); gameEl.appendChild(h); const r = $c('div', 'kg-r'); gameEl.appendChild(r);
  [...PICK].filter(k => GK.includes(k)).slice(0, 6).forEach(k => { const n = gnext(k), L = GX.filter(e => e.id[0] === k), b = btn('kg', null, () => VTK.includes(k) || gcount(k) >= L.length ? home('@' + k) : open(n.id)), t = $c('span', 'kg-t'); t.append($c('b', null, GM[k][0]), $c('span', null, GM[k][1])); const c = $c('i', null, VTK.includes(k) ? (vall(k) + gcount(k)) + ' done' : gcount(k) + '/' + L.length); b.append(pict(k, 'kg-p'), t, c); b.setAttribute('aria-label', GM[k][0] + ', ' + gcount(k) + ' of ' + L.length + ' done'); r.appendChild(b); });
}
function card(){
  const host = document.getElementById('practiceHost'); if(!host || !host.parentNode) return; const R = document.getElementById('practiceHostL'), sk = R && !R.hidden ? 'L' : 'R', wr = host.hidden && (!R || R.hidden), playing = !!(host.querySelector('.pr-back') || (R && R.querySelector('.pr-back')));
  if(!cardEl){ cardEl = $c('section', 'kho-card'); cardEl.setAttribute('data-ugc', '1'); host.parentNode.insertBefore(cardEl, host); }
  const pw = wr && (() => { const h = document.getElementById('practiceHostW'); return !!h && !h.hidden && !h.querySelector('.pr-back'); })(); cardEl.hidden = wr || playing; tiles(playing || wr && !pw, wr ? 'W' : sk); if(cardEl.hidden) return; const n = count(), c = count(e => e.id[0] === sk), nx = next(sk), key = [n, c, sk, nx.id, own].join(); if(cardEl.dataset.k === key) return; cardEl.dataset.k = key; cardEl.textContent = '';
  const g = $c('div', 'kc-t'); g.appendChild($c('h3', null, 'Climb to 100')); const camp = IX.camp.find(z => n < z[0]); g.appendChild($c('p', null, (sk === 'R' ? 'Reading ' + c + '/' + NR : 'Listening ' + c + '/' + (EX.length - NR)) + (camp ? ' · next camp at ' + camp[0] + ': +' + camp[1] + ' XP' : ' · you reached the top!'))); const b = $c('div', 'kh-bar mini'), f = $c('i'); f.style.width = cx(n) + '%'; b.appendChild(f); IX.camp.forEach(z => { const m = $c('span', n >= z[0] ? 'on' : null); m.style.left = cx(z[0]) + '%'; b.appendChild(m); }); g.appendChild(b); cardEl.appendChild(g);
  const a = $c('div', 'kc-a'), go = btn('kc-go', null, () => open(nx.id)); go.append($c('b', null, (P[nx.id] || n ? 'Next' : 'Start') + ': ' + nx.id), $c('span', null, TYPE(nx.y).replace(/^Part [\d, ]+: /, '') + ' · ' + nx.m + ' min')); const ln = $c('div', 'kc-ln'); ln.appendChild(btn('kc-all', 'See all 100', () => home(sk))); if(window.I8_MG) ln.appendChild(btn('kc-all', '⚡ Quick drills', () => I8_MG.open('i'))); if(window.I8_KHOQ) ln.appendChild(btn('kc-all', own ? 'Class progress' : 'Missions', () => I8_KHOQ.open())); a.append(go, ln); cardEl.appendChild(a);
}
function boot(){
  P = lsGet(KEY()) || {}; mergeE(lsGet(EK())); card(); ['practiceHost', 'practiceHostL', 'practiceHostW'].forEach(i => { const h = document.getElementById(i); if(h) new MutationObserver(() => { clearTimeout(boot.t); boot.t = setTimeout(card, 60); }).observe(h, { childList: true, attributes: true, attributeFilter: ['hidden'] }); });
  document.addEventListener('i8-prac-tab', () => setTimeout(card, 0)); window.addEventListener('i8:xp', card);
  if(window.CLS_AUTH) window.CLS_AUTH.then(a => { if(!a) return; db = a.db || null; me = a.myId || ''; own = !!a.isOwner; const old = P, oe = E; P = lsGet(KEY()) || {}; mergeP(old); E = {}; mergeE(lsGet(EK())); mergeE(oe); card(); if(!db || !me || own) return; Promise.resolve(db.collection('books/' + me + '/act').doc('kho').get()).then(s => { const x = s && s.data && s.data(); if(x && x.p) mergeP(x.p); if(x && x.e) mergeE(x.e); lsSet(KEY(), P); lsSet(EK(), E); card(); if(Object.keys(P).length && !(x && x.p) || Object.keys(E).length && JSON.stringify(E) !== JSON.stringify(x && x.e || {})) push(); emit('i8:kho', { n: count() }); }, () => {}); });
}
window.I8_KHO = { open: open, list: home, next: next, done: done, count: count, close: close, isOpen: () => !!ov && !ov.hidden, doing: () => S && S.e && !S.home && ov && !ov.hidden ? S.e.id : '', scoring: () => Date.now() - repAt < 9000 || !!ov && !ov.hidden && Date.now() - shownAt < 8500, teacher: teacher, byType: t => EX.find(e => t.includes(e.y) && !done(e.id)), bySet: s => EX.find(e => e.on === s && !done(e.id)), games: GX, gcount: gcount, gnext: gnext, report: report, art: pict, gs: GS, me: () => me, gm: GM, ex: EX, ix: IX, progress: () => P, TI: TI, vt: vt, vtk: VTK, vdone: vdone, vnext: vnext, vall: vall, known: known, met: met, lvOf: lvOf, setLv: setLv, tier: id => tier(ent(id)), ent: ent };
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
