/* ---------- Nhiệm vụ của "Đường lên đỉnh 100 bài" và Bảng nhiệm vụ ----------
   Mở từ bảng trong lớp 3D, từ trang Phòng học, từ Practice, hoặc I8_KHOQ.open('day').
   Mọi con số đọc từ sổ XP (I8_LED trong js/daily-tasks.js) nên đổi máy vẫn đúng và không việc nào được thưởng hai lần.
   Mã trong sổ: k_R05 xong bài · kx_R05 trọn điểm ngay lần đầu · kd_* nhiệm vụ ngày · kw_*_<thứ Hai> nhiệm vụ tuần · kc_* trại · ks_* trọn bộ · kb_* huy hiệu */
(function(){
'use strict';
const IX = window.I8_KHO_IX; if(!IX) return;
const EX = IX.e.map(a => ({ id: a[0], y: a[1], on: a[2], lv: a[3], tr: a[7] || 0 })), BY = {}, GX = (IX.g || []).map(a => ({ id: a[0], y: a[1], on: '', lv: a[3], g: 1 })); EX.concat(GX).forEach(e => BY[e.id] = e);
/* trò chơi: trò nghe tính là Listening, trò đọc và từ vựng tính là Reading, trò viết và nói thì không tính vào hai kỹ năng này */
const sk = i => BY[i] && BY[i].g ? ((IX.gs || []).find(g => g[3].includes(i[0])) || [0, 0, 'l'])[2] === 'r' ? 'R' : /[NBWOTYMZDJ]/.test(i[0]) ? 'L' : '' : /[RL]/.test(i[0]) ? i[0] : '', GN = Object.fromEntries(Object.keys(IX.gm).map(k => [k, ({ N: '6 cuộc gọi từ chỗ ồn', B: '6 căn phòng', D: '12 phim lồng tiếng' })[k] || 'Xong cả ' + GX.filter(e => e.id[0] === k).length + ' màn']));
const ids = f => EX.filter(f).map(e => e.id), SETXP = 30, MINIXP = 60, ROOMXP = 5;
const SETS = Object.keys(IX.s).map(s => ({ k: s, n: IX.s[s][0], d: (s[0] === 'P' ? 'Bài đọc ' : 'Bài nghe ') + s.slice(1), xp: SETXP, ids: ids(e => e.on === s) }))
  .concat([['sR', '12 bài Reading nhỏ', 'Mỗi bài một kỹ năng', 'R'], ['sL', '10 bài rèn tai', 'Tên, số, âm khó', 'L']].map(a => ({ k: a[0], n: a[1], d: a[2], xp: MINIXP, ids: ids(e => !e.on && e.y[0] !== 'x' && e.id[0] === a[3]) })))
  .concat(Object.keys(GN).filter(k => GX.some(e => e.id[0] === k)).map(k => ({ k: 'g' + k, n: IX.gm[k][1], d: GN[k], xp: MINIXP, ids: GX.filter(e => e.id[0] === k && !(k === 'D' && +e.id.slice(1) > 12)).map(e => e.id) })))
  /* 8 phim 2 phút là một bộ riêng: bộ 12 phim giữ nguyên đích cũ cho em đang làm dở */
  .concat([{ k: 'gD2', n: 'Phim 2 phút', d: '8 phim lồng tiếng dài 2 phút', xp: MINIXP, ids: GX.filter(e => e.id[0] === 'D' && +e.id.slice(1) > 12).map(e => e.id) }]).filter(a => a.ids.length);
const SKILL = IX.skill.map(a => ({ k: a[0], n: a[1], d: a[2], ys: a[3], xp: a[4], ids: ids(e => !e.tr && a[3].includes(e.y)) })); /* bài mức Khó, Siêu khó thêm sau không làm đổi đích của huy hiệu cũ */
/* bài khó có thêm XP: Khó +5, Siêu khó +10 */
const exXp = id => IX.xp.ex + (BY[id] && BY[id].tr > 2 ? (BY[id].tr - 2) * 5 : 0);
/* việc làm ngay trong phòng 3D: mỗi việc một lần mỗi ngày */
const ROOM = [['c1', 'Bài trên bảng', 'Trả lời hết các câu của bài trên bảng', 'les'], ['c2', 'Câu đố ở cây thông', 'Trả lời đúng 1 câu đố Giáng sinh', 'san'], ['c3', 'Nấu một món', 'Phòng Food: nấu xong 1 món với bếp trưởng', 'cook'], ['c4', 'Nói một câu', 'Phòng Food: trả lời 1 câu Speaking', 'speak'], ['c5', 'Đi chợ', 'Phòng Food: tìm đủ 5 món bếp trưởng nhờ', 'find']];
const LED = () => window.I8_LED, KHO = () => window.I8_KHO;
const $c = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; };
const btn = (c, x, f) => { const b = $c('button', c, x); b.type = 'button'; if(f) b.addEventListener('click', f); return b; };
const ls = (k, v) => { try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(e){ return null; } };
const nf = n => Number(n).toLocaleString('vi-VN');

/* ---- tính tiến độ ---- */
let memo = null, mv = '';
function st(){
  const L = LED(); if(!L || !L.ready()) return null; const today = L.today(), v = L.ver() + today; if(v === mv && memo) return memo;
  const mon = L.monday(today), codes = new Set(), now = new Set(), first = {}, per = {};
  L.rows().forEach(r => { const c = String(r.code || ''); if(c[0] !== 'k') return; codes.add(c); if(r.day === today) now.add(c); const m = /^(kx?)_([A-Za-z]\d\d)$/.exec(c); if(!m || !BY[m[2]]) return; const o = m[1] === 'k' ? first : per; if(!o[m[2]] || r.day < o[m[2]]) o[m[2]] = r.day; });
  const all = Object.keys(first), T = all.filter(i => first[i] === today), W = all.filter(i => first[i] >= mon), S = { today, mon, codes, first, all, T, W, n: all.filter(i => !BY[i].g).length, vt: [...now].filter(c => /^kd_v\d+$/.test(c)).length };
  const q = (code, id, t, d, cur, max, xp, got) => ({ code, id, t, d, max, xp, got, cur: got ? max : Math.min(max, cur) });
  const dn = { k1: T.length, k2: (T.some(i => sk(i) === 'R') ? 1 : 0) + (T.some(i => sk(i) === 'L') ? 1 : 0), k3: T.length, k5: T.length, kf: 0, ks: 0 };
  S.day = IX.day.map(a => q('kd_' + a[0], a[0], a[1], a[2], dn[a[0]], a[3], a[4], now.has('kd_' + a[0])));
  S.room = ROOM.map(a => q('kd_' + a[0], a[0], a[1], a[2], 0, 1, ROOMXP, now.has('kd_' + a[0])));
  const wn = { w7: W.length, w15: W.length, w25: W.length, wd: new Set(W.map(i => first[i])).size, wt: new Set(W.map(i => BY[i].y)).size, wp: Object.keys(per).filter(i => per[i] >= mon).length };
  S.week = IX.week.map(a => { const c = 'kw_' + a[0] + '_' + mon; return q(c, a[0], a[1], a[2], wn[a[0]], a[3], a[4], codes.has(c)); });
  S.camp = IX.camp.map(a => q('kc_' + a[0], 'c' + a[0], a[2], 'Xong ' + a[0] + ' bài', S.n, a[0], a[1], codes.has('kc_' + a[0])));
  const part = (a, p) => q(p + a.k, a.k, a.n, a.d, a.ids.filter(i => first[i]).length, a.ids.length, a.xp, codes.has(p + a.k));
  S.sets = SETS.map(a => part(a, 'ks_')); S.skill = SKILL.map(a => part(a, 'kb_')); S.types = new Set(W.map(i => BY[i].y));
  mv = v; return memo = S;
}

/* ---- trao thưởng ---- */
let wait = [];
/* màn chơi mãi: 10 màn mới đầu tiên trong ngày có XP, càng khó càng nhiều. Sau đó vẫn chơi, vẫn có sao */
const VMAX = 10, VXP = [0, 4, 6, 8, 10];
function take(d){
  const L = LED(), S = st(); if(!S){ if(wait.length < 20) wait.push(d); return; } if(d.v){ if(d.pass && !d.had && S.vt < VMAX) L.award('kd_v' + (S.vt + 1), VXP[d.t] || 4, {}, 'Màn ' + (KHO().TI[d.t] || ['', 'mới'])[1]); return; } const kx = d.first && d.t === 1 && d.all;
  if(d.pass && !S.codes.has('k_' + d.id)) L.award('k_' + d.id, exXp(d.id), {}, KHO() && KHO().lab ? KHO().lab(d.id) : d.id);
  if(kx && !S.codes.has('kx_' + d.id)) L.award('kx_' + d.id, IX.xp.perfect, {}, 'Trọn điểm');
  if(d.y === 'phone' && d.pass && d.s === 3 && !S.codes.has('kn_' + d.id)) L.award('kn_' + d.id, IX.xp.perfect, {}, 'Tai thính');
  const D = k => IX.day.find(a => a[0] === k);
  if(d.all && !kx && d.y !== 'shad') L.award('kd_kf', D('kf')[4], {}, D('kf')[1]);
  if(d.pass && (d.y === 'dict' || d.y === 'shad')) L.award('kd_ks', D('ks')[4], {}, D('ks')[1]);
}
function check(){
  const S = st(), L = LED(); if(!S) return;
  if(wait.length){ const w = wait; wait = []; w.forEach(take); }
  /* bài đã đạt mà chưa vào sổ (mất mạng lúc nộp): ghi bù */
  const P = KHO() && KHO().progress ? KHO().progress() : {}; Object.keys(P).forEach(i => { if(BY[i] && P[i].ok && !S.first[i]) L.award('k_' + i, exXp(i), {}, i); });
  [S.day, S.week, S.camp, S.sets, S.skill].forEach(A => A.forEach(q => { if(!q.got && q.cur >= q.max) L.award(q.code, q.xp, {}, q.t); }));
}
/* việc trong phòng 3D báo về */
function did(k){ const a = ROOM.find(r => r[3] === k), L = LED(); if(a && L && L.ready()) L.award('kd_' + a[0], ROOMXP, {}, a[1]); }
let pt = 0; function pulse(){ clearTimeout(pt); pt = setTimeout(() => { check(); draw(); try{ window.dispatchEvent(new Event('i8:khoq')); }catch(e){} }, 90); }
window.addEventListener('i8:sysact', e => { const d = e.detail || {}; if(d.k === 'kho' && (BY[d.id] || d.v)) take(d); });
['i8:xp', 'i8:award', 'i8:kho', 'i8:quests', 'i8:roomdata'].forEach(k => window.addEventListener(k, pulse));

/* ---- chọn bài cho từng nhiệm vụ ---- */
const free = f => EX.find(e => !KHO().done(e.id) && (!f || f(e)));
function pick(id){
  const S = st(), K = KHO(), P = K.progress(), bal = () => { const r = S ? S.all.filter(i => sk(i) === 'R').length : 0, l = S ? S.all.length - r : 0; return K.next(r <= l ? 'R' : 'L'); };
  if(id === 'k2' && S && S.T.length) return K.next(S.T.some(i => sk(i) === 'R') ? 'L' : 'R');
  if(id === 'kf'){ const i = Object.keys(P).find(z => BY[z] && P[z].b < P[z].n); return i ? BY[i] : bal(); }
  if(id === 'ks') return free(e => e.y === 'dict' || e.y === 'shad') || EX.find(e => e.y === 'dict');
  if(id === 'wt' && S) return free(e => !S.types.has(e.y)) || bal();
  if(id === 'wp') return free(e => e.lv === 1) || bal();
  const s = SETS.find(z => z.k === id) || SKILL.find(z => z.k === id); if(s) return BY[s.ids.find(i => !K.done(i)) || s.ids[0]];
  return bal();
}
function go(id){ const e = pick(id); if(e) KHO().open(e.id); }
/* nhiệm vụ nên làm ngay: việc của hôm nay trước, xong hết thì tới trại gần nhất */
function next(){ const S = st(); if(!S) return null; return S.day.find(q => !q.got) || S.camp.find(q => !q.got) || null; }
/* sau khi xong một bài: thứ gần đạt nhất */
function hint(){
  const S = st(); if(!S) return ''; const L = [], add = (q, left, x) => { if(!q.got && left > 0) L.push([left, -q.xp, left + ' ' + x + ': +' + q.xp + ' XP']); }, D = {}; S.day.forEach(q => D[q.id] = q);
  if(S.T.length) add(D.k2, D.k2.max - D.k2.cur, 'more ' + (S.T.some(i => sk(i) === 'R') ? 'Listening' : 'Reading') + ' today');
  const d = [D.k1, D.k3, D.k5].find(q => !q.got), w = S.week.slice(0, 3).find(q => !q.got), c = S.camp.find(q => !q.got);
  if(d) add(d, d.max - d.cur, 'more today'); if(w) add(w, w.max - w.cur, 'more this week'); if(c) add(c, c.max - c.cur, 'more to ' + c.t);
  L.sort((a, b) => a[0] - b[0] || a[1] - b[1]); return L.length && L[0][0] <= 5 ? L[0][2] : '';
}

/* ---- vẽ ngọn núi: dùng cho bảng nhiệm vụ và cho tấm bảng trong lớp 3D ---- */
const UP = [[0, .10, .97], [5, .29, .915], [10, .60, .86], [25, .80, .715], [50, .39, .575], [75, .67, .405], [100, .59, .16]], SIDE = [[0, .09, .92], [5, .19, .86], [10, .30, .78], [25, .46, .70], [50, .61, .53], [75, .745, .36], [100, .87, .16]];
const HILL = { up: [[0, .78], [.14, .66], [.25, .52], [.36, .38], [.47, .22], [.59, .125], [.70, .25], [.82, .42], [.93, .56], [1, .62]], side: [[0, .88], [.18, .79], [.34, .67], [.48, .56], [.60, .43], [.73, .28], [.87, .125], [.95, .28], [1, .34]] };
function at(P, n){ let i = 0; while(i < P.length - 2 && n > P[i + 1][0]) i++; const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], t = Math.max(0, Math.min(1, (n - p1[0]) / (p2[0] - p1[0]))), f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t); return [f(1), f(2)]; }
/* o: n số bài đã xong, side: tranh ngang, top/bot: phần chừa trên dưới (điểm ảnh), font, k: tỉ lệ nét */
function paint(c, W, H, o){
  o = o || {}; const side = !!o.side, P = side ? SIDE : UP, top = o.top || 0, h = H - top - (o.bot || 0), X = x => x * (W - (o.right || 0)), Y = y => top + y * h, k = o.k || Math.min(W, H) / 340, F = o.font || 'system-ui,sans-serif', n = o.n || 0;
  const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); c.lineTo(W, Y(pts[pts.length - 1][1])); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill(); };
  c.save(); c.lineJoin = c.lineCap = 'round'; c.fillStyle = '#d8ebe6'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#f6c65b'; c.beginPath(); c.arc(X(side ? .10 : .17), Y(side ? .24 : .26), 24 * k, 0, 7); c.fill();
  poly(side ? [[0, .62], [.10, .46], [.20, .60], [.33, .34], [.45, .50], [.58, .30], [1, .5]] : [[0, .50], [.13, .37], [.24, .48], [.40, .30], [.62, .44], [.84, .27], [1, .40]], '#b5d6cc'); poly(HILL[side ? 'side' : 'up'], '#1c6b5b');
  /* sườn sáng và chỏm tuyết */
  const q = HILL[side ? 'side' : 'up'], pi = side ? 6 : 5, pk = q[pi]; c.fillStyle = '#2a8372'; c.beginPath(); c.moveTo(X(pk[0]), Y(pk[1])); for(let i = pi + 1; i < q.length; i++) c.lineTo(X(q[i][0]), Y(q[i][1])); c.lineTo(W, Y(q[q.length - 1][1])); c.lineTo(W, H); c.lineTo(X(pk[0] + (side ? .04 : .10)), H); c.quadraticCurveTo(X(pk[0] - (side ? .03 : .02)), Y(pk[1] + .4), X(pk[0]), Y(pk[1])); c.fill();
  const a = q[pi - 1], b = q[pi + 1], m = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], s1 = m(pk, a, .8), s2 = m(pk, b, .75); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(X(pk[0]), Y(pk[1])); c.lineTo(X(s2[0]), Y(s2[1])); const dx = (s1[0] - s2[0]) / 4; for(let i = 1; i < 4; i++) c.lineTo(X(s2[0] + dx * i), Y(s2[1] + (s1[1] - s2[1]) * i / 4 + (i % 2 ? .035 : -.012))); c.lineTo(X(s1[0]), Y(s1[1])); c.closePath(); c.fill();
  /* đường leo: đoạn đã đi tô vàng */
  const line = (u, v) => { c.beginPath(); for(let i = 0; i <= 90; i++){ const p = at(P, u + (v - u) * i / 90); c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); } c.stroke(); };
  c.lineWidth = 9 * k; c.strokeStyle = '#0f473c66'; line(0, 100); c.setLineDash([.1 * k, 10 * k]); c.lineWidth = 4.5 * k; c.strokeStyle = '#ffffffd0'; line(0, 100); c.setLineDash([]); if(n > 0){ c.lineWidth = 6 * k; c.strokeStyle = '#ffc94f'; line(0, Math.min(100, n)); }
  /* cờ các trại */
  P.slice(1).forEach(p => { const x = X(p[1]), y = Y(p[2]), ok = n >= p[0], w = (p[0] === 100 ? 42 : p[0] > 9 ? 36 : 28) * k, fh = 21 * k; c.strokeStyle = '#12302a'; c.lineWidth = 3.2 * k; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 38 * k); c.stroke(); c.fillStyle = ok ? '#e2572b' : '#fff'; c.beginPath(); c.moveTo(x, y - 40 * k); c.lineTo(x + w, y - 40 * k); c.lineTo(x + w - 6 * k, y - 40 * k + fh / 2); c.lineTo(x + w, y - 40 * k + fh); c.lineTo(x, y - 40 * k + fh); c.closePath(); c.fill(); c.lineWidth = 1.6 * k; c.stroke(); c.fillStyle = ok ? '#fff' : '#12302a'; c.font = '800 ' + 14 * k + 'px ' + F; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(p[0], x + 6 * k, y - 40 * k + fh / 2 + .8 * k); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 5.5 * k, 0, 7); c.fill(); c.lineWidth = 2.6 * k; c.strokeStyle = '#12302a'; c.stroke(); });
  if(o.pin !== false){ const p = at(P, Math.min(100, n)), r = 14 * k, t = -.62, L = r * 1.75; c.save(); c.translate(X(p[0]), Y(p[1])); c.rotate(t); c.fillStyle = '#ffc94f'; c.strokeStyle = '#12302a'; c.lineWidth = 3 * k; c.beginPath(); c.arc(0, -L, r, .78 * Math.PI, .22 * Math.PI); c.lineTo(0, 0); c.closePath(); c.fill(); c.stroke(); c.translate(0, -L); c.rotate(-t); c.fillStyle = '#12302a'; c.font = '800 ' + 13 * k + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.lab || 'Em', 0, .8 * k); c.restore(); }
  c.restore();
}

/* ---- để dành mua đồ ---- */
function goods(){ const L = []; try{ I8_PET.list().forEach(p => { if(!p.own && p.price > 0) L.push({ k: 'p' + p.id, id: p.id, z: 'pet', n: p.n, price: p.price }); }); }catch(e){} try{ I8_OUTFIT.sale().forEach(p => { if(!p.own && p.price > 0) L.push({ k: 's' + p.id, id: p.id, z: 'skin', n: p.n, price: p.price }); }); }catch(e){} return L.sort((a, b) => a.price - b.price); }
function wish(G){ G = G || goods(); const L = LED(), k = ls('i8-wish-' + L.me()), b = L.bal(); return G.find(g => g.k === k) || G.find(g => g.price > b) || G[G.length - 1] || null; }

/* ---- bảng nhiệm vụ ---- */
let ov = null, box, tab = 'day', big, cv, lf, rt, keep = null;
function build(){
  ov = $c('div', 'kq-ov'); ov.hidden = true; ov.setAttribute('data-ugc', '1'); box = $c('div', 'kq'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Bảng nhiệm vụ'); ov.appendChild(box); lf = $c('div', 'kq-l'); rt = $c('div', 'kq-r'); box.append(lf, rt); document.body.appendChild(ov);
  ov.addEventListener('click', e => { if(e.target === ov) close(); }); ov.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.stopPropagation(); close(); } }); ['keydown', 'keyup', 'keypress'].forEach(k => ov.addEventListener(k, e => e.stopPropagation()));
  window.addEventListener('resize', () => { if(!ov.hidden) art(); }); window.addEventListener('i8:avt', () => { if(!ov.hidden) art(); });
}
function open(t){ if(!ov) build(); if(t) tab = t; keep = document.activeElement; ov.hidden = false; draw(1); const x = ov.querySelector('.kq-x'); if(x) x.focus({ preventScroll: true }); }
function close(){ if(!ov || ov.hidden) return; ov.hidden = true; try{ keep && keep.focus({ preventScroll: true }); }catch(e){} }
const isOwner = () => { const L = LED(); return !!(window.I8_PET && I8_PET.isOwner && I8_PET.isOwner()) || !L; };
let sig = '';
function draw(force){
  if(!ov || ov.hidden) return; const L0 = LED(), sg = [mv, tab, L0 && L0.ready() ? L0.bal() + ':' + L0.dayq().map(q => q.cur).join() : '', kns()].join('|'); if(!force && sg === sig) return; sig = sg; const S = st(), own = isOwner(), sc = rt.querySelector('.kq-b'), y = sc && !force ? sc.scrollTop : 0; lf.textContent = ''; rt.textContent = '';
  const n = S ? S.n : 0, c = S && S.camp.find(q => !q.got && q.cur < q.max);
  cv = $c('canvas'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Đường lên đỉnh: ' + n + ' trên 100 bài'); lf.appendChild(cv); const pins = $c('div', 'kq-pins'); lf.appendChild(pins);
  const h = $c('div', 'kq-n'); if(own){ h.append($c('b', null, 'Cả lớp'), $c('span', null, 'Đường lên đỉnh 100 bài')); } else { const b = $c('b', null, n); b.appendChild($c('i', null, '/100 bài')); h.append(b, $c('span', null, !S ? 'Đang tải…' : c ? 'Còn ' + (c.max - c.cur) + ' bài tới ' + c.t + ': +' + c.xp + ' XP' : 'Em đã lên tới đỉnh!')); } lf.appendChild(h);
  const e = !own && KHO() ? pick(S && S.T.length === 1 && !S.day[1].got ? 'k2' : '') : null; big = btn('kq-go', null, () => { if(e) KHO().open(e.id); else KHO().list('R'); }); big.append(own ? 'Xem 100 bài' : (n ? 'Làm bài tiếp: ' : 'Bắt đầu: ') + (e ? e.id : '')); lf.appendChild(big); if(!own) lf.appendChild(btn('kq-all', 'Tự chọn trong 100 bài', () => KHO().list()));
  /* cột phải */
  const hd = $c('header', 'kq-h'); hd.appendChild($c('h2', null, 'Bảng nhiệm vụ')); const x = btn('kq-x', null, close); x.setAttribute('aria-label', 'Đóng'); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; hd.appendChild(x); rt.appendChild(hd);
  const b = $c('div', 'kq-b'); if(own){ b.appendChild(KHO().teacher()); rt.appendChild(b); art(); return; }
  if(S) b.appendChild(save());
  const TB = [['day', 'Hôm nay', S && S.day], ['week', 'Tuần này', S && S.week], ['set', 'Trọn bộ', S && S.sets], ['skill', 'Huy hiệu', S && S.skill]], tb = $c('div', 'kq-t'); tb.setAttribute('role', 'tablist');
  TB.forEach(([k, t, A]) => { const z = btn(k === tab ? 'on' : '', null, () => { tab = k; draw(1); const o = rt.querySelector('.kq-t .on'); if(o) o.focus({ preventScroll: true }); }); z.setAttribute('role', 'tab'); z.setAttribute('aria-selected', k === tab); z.appendChild($c('span', null, t)); if(A) z.appendChild($c('i', null, A.filter(q => q.got).length + '/' + A.length)); tb.appendChild(z); }); b.appendChild(tb);
  if(!S) b.appendChild($c('p', 'kq-w', 'Đang tải sổ XP của em…')); else if(tab === 'day'){ list(b, S.day, go); group(b, 'Trong phòng 3D', S.room, room); const W = LED().dayq().map(q => ({ id: q.id, t: q.t, d: q.d, cur: q.cur, max: q.max, xp: q.xp, got: q.cur >= q.max })); group(b, 'Việc khác trên web', W, web); }
  else if(tab === 'week'){ list(b, S.week, go); b.appendChild($c('p', 'kq-w', 'Nhiệm vụ tuần tính từ thứ Hai tới hết Chủ nhật.')); } else if(tab === 'set') list(b, S.sets.slice().sort((p, q) => (p.got - q.got) || q.cur / q.max - p.cur / p.max), go); else list(b, S.skill, go);
  rt.appendChild(b); b.scrollTop = y; art();
}
function kns(){ try{ return I8_HALL_DATA.players().map(p => p.kn | 0).join(); }catch(e){ return ''; } }
function group(b, t, A, f){ b.appendChild($c('h3', null, t)); list(b, A, f); }
function list(b, A, f){
  const u = $c('div', 'kq-i'); A.forEach(q => { const r = f && !q.got ? btn('kq-q', null, () => f(q.id)) : $c('div', 'kq-q'); if(q.got) r.classList.add('ok'); const g = $c('span', 'kq-g'); g.style.setProperty('--p', Math.round(q.cur / q.max * 100) + '%'); if(q.got) g.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'; else g.textContent = q.cur + '/' + q.max; const m = $c('span', 'kq-m'); m.append($c('b', null, q.t), $c('small', null, q.d)); r.append(g, m, $c('span', 'kq-xp', q.got ? 'Đã nhận' : '+' + q.xp + ' XP')); u.appendChild(r); }); b.appendChild(u);
}
/* việc trong phòng 3D: mũi tên chỉ tới đúng chỗ */
function room(id){ const a = ROOM.find(r => r[0] === id); close(); if(document.documentElement.classList.contains('c3d-on')) window.dispatchEvent(new CustomEvent('i8:kq-goto', { detail: a[3] })); else location.hash = '#room'; }
/* việc khác trên web: đưa em tới đúng trang */
function web(id){ if(/^(pr|pr3|rl)$/.test(id)) return go(id === 'rl' ? 'k2' : ''); close(); const h = { focus: 'room', vocab: 'words', rv: 'words', vx: 'week-' + (window.CLS_CUR_WEEK || 1), vt: 'week-' + (window.CLS_CUR_WEEK || 1), task: 'week-' + (window.CLS_CUR_WEEK || 1) }[id] || 'practice'; if(h === 'room' && location.hash === '#room') return; location.hash = '#' + h; if(h === 'practice') setTimeout(() => { const w = document.getElementById('prSkW'); if(w) w.click(); }, 300); }
function save(){
  const G = goods(), w = wish(G), L = LED(), d = $c('section', 'kq-s'); if(!w){ d.hidden = true; return d; } const b = L.bal(), ok = b >= w.price, s = $c('select'); s.setAttribute('aria-label', 'Món em muốn mua'); G.forEach(g => s.appendChild(new Option(g.n + ' · ' + nf(g.price) + ' XP', g.k))); s.value = w.k; s.addEventListener('change', () => { ls('i8-wish-' + L.me(), s.value); draw(1); });
  const t = $c('div', 'kq-st'); t.append($c('span', null, 'Để dành mua'), s); d.appendChild(t); const br = $c('div', 'kq-br'), i = $c('i'); i.style.width = Math.min(100, b / w.price * 100) + '%'; br.appendChild(i); d.appendChild(br);
  const f = $c('div', 'kq-sf'); f.appendChild($c('span', null, ok ? 'Đủ XP rồi!' : 'Đang có ' + nf(b) + ' XP, còn thiếu ' + nf(w.price - b))); if(ok) f.appendChild(btn('kq-buy', 'Mua ngay', () => { close(); window.dispatchEvent(new CustomEvent('i8:stage', { detail: { zone: w.z, id: w.id } })); })); d.appendChild(f); return d;
}
/* tranh núi và các bạn cùng lớp đang ở đâu */
function art(){
  if(!cv || !lf.clientWidth) return; const W = lf.clientWidth, H = lf.clientHeight, side = W > H * 1.05, dp = Math.min(2, window.devicePixelRatio || 1), S = st(), own = isOwner(), n = S ? S.n : 0; cv.width = W * dp; cv.height = H * dp; const c = cv.getContext('2d'); c.scale(dp, dp);
  const rx = side && W < 640 ? 46 : 0, top = side ? 46 : 96, bot = side ? 74 : 134, k = side ? Math.min(.92, H / 300) : 1.02; paint(c, W, H, { n: n, side: side, right: rx, top: top, bot: bot, k: k, font: getComputedStyle(box).fontFamily, pin: !own }); lf.classList.toggle('side', side);
  const pins = lf.querySelector('.kq-pins'); pins.textContent = ''; let L = []; try{ L = I8_HALL_DATA.players().filter(p => !p.mine && p.kn > 0); }catch(e){} const seen = {}; L.sort((a, b) => a.kn - b.kn).forEach(p => { const q = at(side ? SIDE : UP, Math.min(100, p.kn)), z = Math.round(p.kn / 4), j = seen[z] = (seen[z] || 0) + 1, d = $c('div', 'kq-p' + (j % 2 ? '' : ' up')); if(j > 4) return; d.style.left = q[0] * (W - rx) + (j - 1) * 21 - 4 + 'px'; d.style.top = top + q[1] * (H - top - bot) + 'px'; try{ const a = I8_ISO.thumbLook(p.lk, p.ou, p.hc, 2, p.id); if(a) d.appendChild(a); }catch(e){} d.appendChild($c('span', null, p.name.split(' ').pop() + ' ' + p.kn)); d.title = p.name + ': ' + p.kn + '/100 bài'; pins.appendChild(d); });
}

/* ---- mặt tấm bảng trong lớp 3D: tên, ngọn núi có cả lớp đang leo, việc hôm nay ---- */
function board(c, W, H, font){
  const S = st(), own = isOwner(), n = S ? S.n : 0, k = W / 780, F = font || 'system-ui,sans-serif', T = (x, a, y, z, col, al) => { c.font = '800 ' + z * k + 'px ' + F; c.fillStyle = col; c.textAlign = al || 'left'; c.textBaseline = 'alphabetic'; let q = z; while(c.measureText(x).width > W - a - 40 * k && al !== 'right' && q > 24){ q -= 2; c.font = '800 ' + q * k + 'px ' + F; } c.fillText(x, a, y); };
  const top = 190 * k, bot = 200 * k; c.clearRect(0, 0, W, H); paint(c, W, H, { n: n, top: top, bot: bot, k: 2.05 * k, font: F, pin: !own && !!S });
  let L = []; try{ L = I8_HALL_DATA.players().filter(p => !p.mine && p.kn > 0).sort((a, b) => b.kn - a.kn); }catch(e){} const seen = {};
  L.slice().reverse().forEach(p => { const q = at(UP, Math.min(100, p.kn)), z = Math.round(p.kn / 4), j = seen[z] = (seen[z] || 0) + 1; if(j > 3) return; const x = q[0] * W + ((j - 1) * 42 + 26) * k, y = top + q[1] * (H - top - bot); try{ const a = I8_ISO.thumbLook(p.lk, p.ou, p.hc, 2, p.id); if(a) c.drawImage(a, x - 34 * k, y - 74 * k, 68 * k, 74 * k); }catch(e){} });
  T('Đường lên đỉnh', 40 * k, 84 * k, 66, '#12302a'); T(own ? 'Cả lớp cùng leo 100 bài' : n + '/100 bài', 40 * k, 150 * k, 50, '#b0421c');
  c.fillStyle = '#12302a'; c.fillRect(0, H - bot, W, bot); const y = H - bot, d = S && next();
  if(own || !S){ T('Dẫn đầu lớp', 40 * k, y + 74 * k, 40, '#ffc94f'); T(L.length ? L.slice(0, 3).map(p => p.name.split(' ').pop() + ' ' + p.kn).join(' · ') : 'Chưa em nào bắt đầu', 40 * k, y + 142 * k, 48, '#fff'); }
  else { T('Hôm nay ' + S.day.filter(q => q.got).length + '/' + S.day.length + ' nhiệm vụ', 40 * k, y + 74 * k, 40, '#ffc94f'); T(d ? d.t + (d.max > 1 ? ' ' + d.cur + '/' + d.max : '') + ' · +' + d.xp + ' XP' : 'Xong hết rồi, giỏi lắm!', 40 * k, y + 142 * k, 50, '#fff'); }
}

/* ---- dòng mở bảng nhiệm vụ ở trang Phòng học ---- */
function strip(){ const q = document.getElementById('qList'); if(!q || document.getElementById('kqRow')) return; const b = btn('kq-row', null, () => open('day')); b.id = 'kqRow'; b.append($c('b', null, 'Climb to 100'), $c('span', null, 'Open the mission board')); q.parentNode.insertBefore(b, q); }
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', strip); else strip();

window.I8_KHOQ = { has: c => { const S = st(); return !!S && S.codes.has(c); }, state: st, next: next, hint: hint, open: open, close: close, go: go, did: did, paint: paint, board: board, isOpen: () => !!ov && !ov.hidden,
  /* cho phòng 3D: chữ trên nút nhiệm vụ và trên tấm bảng */
  chip: () => { const S = st(); if(!S && isOwner()){ let L = []; try{ L = I8_HALL_DATA.players(); }catch(e){} const t = LED() ? LED().today() : ''; return { n: 0, done: L.filter(p => p.kd === t && p.kc > 0).length, all: L.length, t: 'em đã làm bài hôm nay', xp: 0, day: [] }; } if(!S) return null; const q = next(), d = S.day.filter(z => z.got).length; return { n: S.n, done: d, all: S.day.length, t: q ? q.t : 'Xong hết rồi!', xp: q ? q.xp : 0, day: S.day.map(z => [z.t, z.got, z.cur + '/' + z.max, z.xp]) }; } };
pulse();
})();
