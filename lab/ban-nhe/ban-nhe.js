/* ---------- Bản nhẹ: cùng sân trường, Trường học và lớp học như bản 3D, nhưng nền là ảnh chụp sẵn (27/12/2026) ----------
   Dành cho máy yếu, mạng chậm. Học sinh chọn ở cổng vào (js/gate.js); js/world-boot.js chỉ tải tệp này khi máy dùng bản nhẹ, máy dùng bản 3D không tải.
   Ảnh nền nằm ở img/nhe/, chụp từ chính thế giới 3D (cách chụp lại: lab/ban-nhe/README.md). Người, biển cửa, bảng "Hôm nay em học", cờ tuần và bục vinh danh
   vẽ chồng lên theo đúng máy quay lúc chụp, nên tên và số liệu luôn là số thật.
   Chỗ đứng gửi lên phòng chung y như bản 3D (g 0, r số phòng, s số ghế, p chỗ đứng), nên hai bản thấy nhau. Không có vòng lặp vẽ: có gì đổi mới vẽ lại.
   Đấu PK nằm ở js/ban-nhe-pk.js, bấm PK mới tải. */
(function(){
'use strict';
if(window.I8_NHE) return;
const W = window.I8_WORLD, K = window.I8_KIT, B = document.body, H = document.documentElement, PI = Math.PI;
if(!W || !K) return;
const BASE = (document.currentScript && document.currentScript.src || 'js/ban-nhe.js').replace(/js\/ban-nhe\.js.*$/, ''), IMG = BASE + 'img/nhe/';
const el = (t, c, x) => { const e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; };
const nut = (c, x, f) => { const b = el('button', c, x); b.type = 'button'; if(f) b.addEventListener('click', f); return b; };
const svg = d => '<svg class="n-i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
const p2 = n => String(n).padStart(2, '0'), r2 = v => Math.round(v * 100) / 100, kep = (v, a, b) => Math.max(a, Math.min(b, v)), so = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? kep(v, a, b) : d || 0;
const IC = { lui: 'M14 6l-6 6 6 6', cong: 'M12 5v14M5 12h14', chat: 'M4 5h16v11H11l-5 4v-4H4z', them: 'M5 12h.01M12 12h.01M19 12h.01', pk: 'M4 4h3l10 10M20 4h-3L7 14M5 13l6 6M19 13l-6 6M7 16l-3 3M17 16l3 3', tay: 'M8 13V5.500a1.500 1.500 0 0 1 3 0V11M11 11V4a1.500 1.500 0 0 1 3 0v7M14 11V5.500a1.500 1.500 0 0 1 3 0V14c0 4-2.500 7-6 7-3 0-4.500-1.500-6-4l-2-3.500a1.500 1.500 0 0 1 2.500-1.600L8 13', vay: 'M7 12l-1.500-3.500a1.400 1.400 0 0 1 2.600-1L10 11M10 11L8 6a1.400 1.400 0 0 1 2.600-1L13 10.500M13 10.500L11.500 7a1.400 1.400 0 0 1 2.600-1l2.400 6c1 3-.5 6.500-3.500 7.700-2.700 1-5.500 0-7-2.200L3.500 14.500a1.400 1.400 0 0 1 2-1.800M17 3.500c1.500.6 2.600 1.700 3.200 3.200M3 18c.5 1.500 1.600 2.600 3 3.200', gio: 'M12 21a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 8v5l3.200 2M9 2h6', long: 'M5 19c0-8 5-13 15-14 0 10-5 14-12 14M5 21c1-5 4-8 9-10', loa: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6' };

/* ================= Máy quay của từng tấm ảnh: n là màn ngang, d là màn dọc =================
   Chỗ đứng trong thế giới 3D đổi ra chỗ trên ảnh, và ngược lại khi em bấm xuống sân */
const CAM = {
  san: { n: { p: [0, 6.5, 22], t: [0, 2.2, 0], f: 46, a: 16 / 9 }, d: { p: [1.4, 8.2, 25], t: [1.4, 2.1, -4], f: 52, a: 960 / 900 } },
  truong: { n: { p: [0, 3.45, 9.4], t: [0, 3.25, -6], f: 50, a: 16 / 9 }, d: { p: [0, 3.7, 9.6], t: [0, 3.75, -6], f: 63, a: 960 / 900 } },
  lop: { n: { p: [0, 8.1, -11], t: [0, .3, .75], f: 38, a: 16 / 9 }, d: { p: [0, 13.4, -11.2], t: [0, .1, .35], f: 41, a: 960 / 900 } }
};
const tru = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dv = a => { const n = Math.hypot(a[0], a[1], a[2]); return a.map(v => v / n); };
Object.keys(CAM).forEach(k => ['n', 'd'].forEach(v => { const c = CAM[k][v]; c.w = dv(tru(c.t, c.p)); c.r = dv(cheo(c.w, [0, 1, 0])); c.u = cheo(c.r, c.w); c.k = Math.tan(c.f * PI / 360); }));
/* x, y: phần trăm trên ảnh; s: một mét cao bao nhiêu phần trăm ảnh; z: cách máy quay bao xa */
const chieu = (c, X) => { const d = tru(X, c.p), z = Math.max(.1, cham(d, c.w)); return { x: 50 + 50 * cham(d, c.r) / (z * c.k * c.a), y: 50 - 50 * cham(d, c.u) / (z * c.k), s: 50 / (z * c.k), z }; };
const nguoc = (c, x, y) => { const a = (x - .5) * 2 * c.k * c.a, b = (.5 - y) * 2 * c.k, d = [0, 1, 2].map(i => c.w[i] + c.r[i] * a + c.u[i] * b), t = -c.p[1] / d[1]; return t > 0 && d[1] < 0 ? [c.p[0] + d[0] * t, c.p[2] + d[2] * t] : null; };

/* ================= Các chỗ trong thế giới 3D (đo từ js/class3d-world.js, class3d-school.js, class3d.js) ================= */
const PHONG = { san: 5, truong: 16, lop: 0 };
/* 12 bàn, 4 ghế tự học, 2 chỗ trên ghế sofa: đúng thứ tự SE trong class3d.js */
const GHE = []; [-1.8, .9, 3.6].forEach(z => [-4.8, -1.6, 1.6, 4.8].forEach(x => GHE.push([x, z]))); [[5.7, 5.5], [7.3, 5.5], [5.7, 7.1], [7.3, 7.1], [7.95, 2.1], [8.65, 2.1]].forEach(q => GHE.push(q));
const CUA = { school: [0, -9.6], home: [-9.8, -7.6], shop: [9.8, -7.8], sea: [15.4, -4.4], dai: [-13, 9] }, TRUOC = { school: [0, -7.4], home: [-8, -5.6], shop: [8, -5.8], sea: [13, -3.4], dai: [-9, 8] };
const CUA1 = [-8.6, -5.77, 5.77, 8.6], CUA2 = n => n === 2 ? [-3.4, 3.4] : [-7.6, -2.6, 2.6, 7.6];
const BIEN = { home: [[-10.917, 4.54, -4.852], [-6.674, 4.54, -9.908], [-6.674, 2.94, -9.908], [-10.917, 2.94, -4.852]] };
const BUC = [{ k: 'last', c: '#ff7a5c', x: -14.1, z: -3.4, q: [[-14.626, 1.515, -2.136], [-12.745, 1.515, -3.596], [-12.745, .245, -3.596], [-14.626, .245, -2.136]] }, { k: 'all', c: '#8a6fe0', x: -13.9, z: 2.1, q: [[-14.244, 1.515, 3.425], [-12.586, 1.515, 1.717], [-12.586, .245, 1.717], [-14.244, .245, 3.425]] }];
/* cờ tuần trên núi: cờ nào không bị mái trường che thì mới vẽ. Số đầu cho cờ thường, số sau cho cờ to của tuần đang học */
const CO = { n: '00 00 00 00 01 11 11 11 00 11 11 11'.split(' '), d: '00 01 00 01 11 11 10 11 01 11 11 11'.split(' ') };
const coO = i => { const h = .9 + i * 1.12, f = (i % 2 ? 1 : -1) * (.62 - i * .028), r = 14.2 * Math.pow(Math.max(0, 1 - h / 16.5), .86) * (1 + .09 * Math.sin(3 * f + h * .55) + .055 * Math.sin(7 * f - h * 1.2)) + .25; return [Math.sin(f) * r, h, -37 + Math.cos(f) * r]; };
/* lớp học: nền và ba hàng bàn nằm chung một tệp ảnh. b: [x, y, rộng, cao, chỗ cất trong tệp] */
const LOP = { n: { w: 1600, h: 900, H: 1229, b: [[134, 594, 1332, 119, 904], [249, 423, 1102, 103, 1027], [330, 299, 940, 91, 1134]] }, d: { w: 960, h: 900, H: 1133, b: [[38, 567, 884, 78, 904], [84, 412, 792, 72, 986], [122, 285, 716, 67, 1062]] } };
/* chỗ chỉ có ở bản 3D */
const CAN3D = { film: 1, vai: 1, food: 1, talk: 1, rest: 1, clinic: 1, nine: 1 };
/* việc đang làm: cùng bộ mã với DO trong class3d.js */
const DO = { st: 'đang tự học', wk: 'đang làm bài tuần', rd: 'đang làm Reading', ls: 'đang làm Listening', wr: 'đang viết bài', sp: 'đang luyện Speaking', voc: 'đang ôn từ', word: 'đang thêm từ mới', game: 'đang chơi trò từ vựng', doc: 'đang xem tài liệu', kho: 'đang làm bài luyện', mine: 'đang xem tiến độ', look: 'đang thay đồ', chat: 'đang nhắn tin', cook: 'đang nấu ăn', shop: 'đang xem đồ', film: 'đang lồng tiếng', shower: 'đang viết ở vòi sen', pk: 'đang PK', see: 'đang xem PK', web: 'đang xem bài', gate: 'đang chọn khu học', load: 'đang vào lớp', hand: 'đang giơ tay' };

/* ================= Trạng thái ================= */
const S = { on: false, sau: false, man: 'san', doc: false, x: 0, z: 9.4, ry: PI, ghe: -1, di: 0, tay: 0, ev: { n: 0 }, peer: null, moi: 0, goi: false };
let G = null, C = null, U = null;/* G khung cả bản nhẹ, C cảnh đang mở, U lớp nút của cảnh đó */
const LINE = () => window.I8_LINE, AU = () => K.au() || {}, own = () => !!AU().isOwner, khu = () => W.track(), vung = () => khu() === 'gt' ? 1 : 0;
const bam = id => { let h = 7; for(const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const tenNgan = n => { const w = String(n || '').trim().split(/\s+/); return w.length > 2 && w.every(x => x[0] !== x[0].toLowerCase()) ? w.slice(-2).join(' ') : w.join(' '); };
const tenTui = () => (String(window.I8_MYNAME || '').trim() || (own() ? 'Thầy Long' : 'Em')).slice(0, 40);

/* ---- gửi chỗ đứng của em: cùng khuôn với state() trong class3d.js. lt: 1 để bảng của Thầy ghi "bản nhẹ" ---- */
function state(){
  const b = K.base(); if(!b || !S.on) return null; const d = PKM && PKM.tag() || (W.gated() ? 'gate' : W.doing() || (S.tay ? 'hand' : S.go ? 'chat' : ''));
  return Object.assign(b, { d, a: S.tay ? 'hand' : '', p: [r2(S.x), r2(S.z), r2(S.ry)], w: S.di ? 1 : 0, s: S.man === 'lop' ? S.ghe : -1, g: 0, r: PHONG[S.man], e: { n: S.ev.n, k: S.ev.k || '', to: S.ev.to || '' }, lt: 1 });
}
let guiT = 0, guiJ = '';
function gui(){ clearTimeout(guiT); guiT = setTimeout(guiNgay, 40); }
function guiNgay(){ const l = LINE(), s = state(); if(!l || !s) return; const j = JSON.stringify(s); if(j === guiJ) return; guiJ = j; s.c = Math.round(performance.now()); Promise.resolve(l.presence(s)).catch(() => { guiJ = ''; }); }
function sk(k, to){ S.ev = { n: S.ev.n + 1, k, to: to || '' }; guiJ = ''; guiNgay(); }

/* ================= Bạn cùng lớp ================= */
const BAN = new Map(), zof = s => s.z != null ? s.z ? 1 : 0 : s.t === 2 ? 1 : 0, hang = p => (p.presence.g ? 2 : 0) + (p.presence.aw ? 1 : 0);
const hon = (p, o) => { const d = hang(p) - hang(o); if(d) return d < 0; const u = (p.updatedAt || 0) - (o.updatedAt || 0); return Math.abs(u) > 8000 ? u > 0 : String(p.peer) < String(o.peer); };
/* bạn dùng bản 3D chạy nhảy thì tin tới vài chục lần mỗi giây: gom lại, xem tối đa 9 lần mỗi giây */
let gtT = 0, gtR = null; function gomTin(r){ gtR = r; if(!gtT) gtT = setTimeout(() => { gtT = 0; nghe(gtR); }, S.on && !(S.sau && document.hidden) ? 110 : 900); }
function nghe(r){
  const z = vung(), one = new Map(); let doi = 0;
  for(const p of r && r.peers || []){ if(p.sameTab){ S.peer = p.peer; continue; } const s = p.presence; if(!s || s.v !== 1 || p.kind === 'agent' || p.isMe) continue; if(zof(s) !== z || s.g && s.o) continue; const k = p.by || String(s.u || p.peer), o = one.get(k); if(!o || hon(p, o)) one.set(k, p); }
  for(const [k, q] of BAN) if(!one.has(k)){ BAN.delete(k); boNguoi(q); doi = 1; }
  for(const [k, p] of one){ let q = BAN.get(k); const s = p.presence; if(q && q.src === s && q.peer === p.peer) continue; doi = 1; const la = !q; if(la){ q = { uid: k, en: s.e && s.e.n | 0 }; BAN.set(k, q); } if(q.peer !== p.peer) q.en = s.e && s.e.n | 0; doc(q, p, s); }
  if(doi){ xepGhe(); ve(); if(PKM) PKM.nghe(); }
}
function doc(q, p, s){
  const l = Array.isArray(s.l) ? s.l : [], v = Array.isArray(s.p) ? s.p : [], o = !!s.o; q.src = s; q.peer = p.peer; q.o = o; q.n = (String(s.n || '').trim() || (o ? 'Thầy Long' : 'Bạn mới')).slice(0, 40); q.g = !!s.g; q.r = so(s.r, 0, 20) | 0; q.aw = !!s.aw; q.d = typeof s.d === 'string' ? s.d : ''; q.k = /^[RL]\d\d$/.test(s.k) ? s.k : ''; q.f = so(s.f, 0, 1e11); q.lt = s.lt ? 1 : 0; q.q = s.q && typeof s.q === 'object' ? s.q : null;
  q.l = [o ? so(s.ts, 0, 999, 90) | 0 : so(l[0], 0, 999) | 0, so(l[1], 0, 7) | 0]; q.lk = l.slice(0, 8); q.p = [so(v[0], -80, 80), so(v[1], -80, 80)]; q.w = !!s.w; q.s = q.g ? -1 : so(s.s, -1, GHE.length - 1, -1) | 0; q.tay = s.a === 'hand' || q.d === 'hand';
  const e = s.e; if(e && typeof e.n === 'number' && e.n !== q.en){ q.en = e.n; if(/^(hand|wave|five|dance|shine|invite)$/.test(e.k)) nghePhan(q, e.k, !!S.peer && e.to === S.peer); }
}
/* bạn vẫy, đập tay, rủ: hiện bóng lời trên đầu bạn, và báo cho em nếu bạn làm với em */
function nghePhan(q, k, toi){
  const o = trongCanh(q); if(k === 'wave' && o) noi(q, 'Hello!'); if(k === 'five' && o) noi(q, 'High five!'); if(k === 'dance' && o) noi(q, '♪ ♫ ♪'); if(!toi || !S.on || S.sau) return;
  if(k === 'wave') bao(q.n + ' vẫy chào em.', 'Vẫy lại', () => vay(q)); if(k === 'five') bao(q.n + ' đập tay với em.', 'Đập tay lại', () => { sk('five', q.peer); noi(TUI, 'High five!'); });
  if(k === 'invite') bao(q.n + ' rủ em cùng tự học.', 'Vào lớp', () => mo('lop'));
}
/* em nào mở web mà không đứng trong thế giới thì ngồi sẵn ở bàn: tính giống seatBg của bản 3D nên máy nào cũng thấy cùng một chỗ */
const that = i => [...BAN.values()].some(q => !q.g && q.s === i);
function choTheoMa(uid, used){ let i = bam(uid) % 12, k = 0; while(used.has(i) && ++k < 12) i = (i + 1) % 12; if(used.has(i)) i = [12, 13, 14, 15].find(v => !used.has(v)); return i == null ? -1 : i; }
function xepGhe(){
  const A = [...BAN.values()], used = new Set(A.filter(q => !q.g && q.s >= 0).map(q => q.s)); if(S.man === 'lop' && S.ghe >= 0) used.add(S.ghe);
  A.filter(q => q.g).sort((a, b) => String(a.uid) < String(b.uid) ? -1 : 1).forEach(q => { const i = choTheoMa(q.uid, used); q.sg = i; if(i >= 0) used.add(i); });
  /* hai người cùng chọn một ghế: người có mã lớn hơn nhường */
  if(S.man === 'lop' && S.ghe >= 0){ const q = A.find(q => !q.g && q.s === S.ghe && q.r === 0); if(q && String(q.peer) < String(S.peer || '')){ const i = gheTrong(); if(i >= 0){ S.ghe = i; gui(); bao(tenNgan(q.n) + ' vừa ngồi chỗ đó, nên em qua bàn kế bên.'); } } }
}
/* chỗ ngồi sẵn cho em: bàn trống ở hàng đầu trước, để thấy mình rõ nhất */
function gheTrong(){ const used = new Set([...BAN.values()].map(q => q.g ? q.sg : q.s).filter(i => i >= 0)), h = bam(AU().myId || 'x') % 4; for(let k = 0; k < 12; k++){ const i = (k / 4 | 0) * 4 + (h + k) % 4; if(!used.has(i)) return i; } return [12, 13, 14, 15].find(i => !used.has(i)) ?? -1; }
/* bạn có đứng trong cảnh em đang xem không */
const trongCanh = q => q === TUI || (q.g ? S.man === 'lop' && q.sg >= 0 : q.r === PHONG[S.man]);
const demPhong = r => { let n = 0; for(const q of BAN.values()) if(!q.g && q.r === r) n++; return n; };
function nhan(q, ngan){
  if(ngan) return ''; const left = q.f - Date.now() / 1000; if(q.aw && !(left > 0)) return 'đang mở cửa sổ khác'; if(q.k) return 'đang làm bài ' + q.k; if(q.tay) return DO.hand; if(DO[q.d]) return DO[q.d]; if(left > 0) return 'tự học, còn ' + Math.ceil(left / 60) + ' phút'; return q.g ? 'đang học trên web' : '';
}

/* ================= Ảnh nhân vật =================
   Ảnh toàn thân do máy của từng em chụp khi vào bản 3D: avl/{mã} (208 x 229), chưa có thì avt/{mã} (104 x 114). Bộ đang mặc khác lúc chụp thì dùng ảnh bộ đồ chung của cửa hàng. */
const HN = { h: 2.02, w: 138 / 152, g: .9192 }, HT = { h: 3.424, w: 700 / 620, g: .8355 }, AV = new Map();
function layAnh(uid, lai){
  if(!uid || !lai && AV.has(uid)) return AV.get(uid) || null; const db = AU().db; if(!db) return null; if(!lai) AV.set(uid, null);
  const doc1 = c => Promise.resolve(db.collection(c).doc(uid).get()).then(s => { const x = s && (typeof s.exists === 'function' ? s.exists() : s.exists) && s.data() || null, i = x && String(x.i || ''); return x && (x.v | 0) >= 5 && /^data:image\/(webp|png);base64,/.test(i) && i.length < 60000 ? { o: x.o | 0, h: x.h | 0, i } : null; }).catch(() => null);
  doc1('avl').then(x => x || doc1('avt')).then(x => { if(!x) return; const c = AV.get(uid); if(c && c.i === x.i) return; AV.set(uid, x); ve(); if(PKM) PKM.anh(uid); }); return null;
}
/* bạn vừa đổi bộ: tạm vẽ ảnh bộ đồ chung cho đúng skin, rồi hỏi lại ảnh có mặt bạn mà máy bạn vừa chụp. Mỗi người mỗi bộ chỉ hỏi hai lần */
const HOI = {}; function hoiLai(uid, sk){ const k = uid + '|' + sk; if(HOI[k]) return; HOI[k] = 1; [5000, 20000].forEach(t => setTimeout(() => layAnh(uid, 1), t)); }
/* trả về một thẻ ảnh mới của nhân vật và khoá để biết khi nào phải vẽ lại */
function khoaAnh(uid, l, o){ if(o && l[0] === 90) return 't'; const a = layAnh(uid), dung = a && a.o === l[0] && (a.o !== 2 || a.h === l[1]); if(a && !dung) hoiLai(uid, l[0] + '.' + l[1]); return dung ? 'a' + a.o + '.' + a.i.length : 'c' + l[0] + (window.I8_ISO && I8_ISO.ready && I8_ISO.ready() ? '' : '?'); }
function theAnh(uid, l, o){ const k = khoaAnh(uid, l, o); if(k === 't' || k[0] === 'a'){ const i = el('img'); i.alt = ''; i.draggable = false; i.src = k === 't' ? THAY : AV.get(uid).i; return i; } const c = window.I8_ISO && I8_ISO.thumb ? I8_ISO.thumb(l[0], 3) : null; return c || el('span', 'n-bong'); }
/* mặt tròn nhỏ: phần đầu của ảnh toàn thân */
function mat(uid, l, o, c){ const m = el('span', 'n-mat' + (c ? ' ' + c : '')), i = theAnh(uid, l, o); m.appendChild(i); if(o && l[0] === 90) m.classList.add('t'); return m; }
const TUI = { uid: '', n: '', p: [0, 0], toi: 1, l: [0, 0] };
function doTui(){ const b = K.base(); TUI.uid = AU().myId || ''; TUI.n = tenTui(); TUI.o = own(); TUI.l = b ? [own() ? window.I8_OUTFIT.tl() : b.l[0] | 0, b.l[1] | 0] : TUI.l; TUI.lk = b ? b.l : []; TUI.f = b ? b.f : 0; TUI.tay = S.tay; TUI.d = S.tay ? 'hand' : ''; TUI.s = S.man === 'lop' ? S.ghe : -1; TUI.p = [S.x, S.z]; TUI.k = ''; return TUI; }

/* ================= Một cảnh: ảnh nền và mọi thứ vẽ chồng lên ================= */
/* i: sân ngày Tết, x: sân ngày thường, đổi theo ngày giống js/class3d-world.js (Tết tới hết 21/2/2027); c: khu Communication */
const tet = !/tet=0/.test(location.search) && (/tet=1/.test(location.search) || window.C3D_TET_ON !== false && Date.now() < Date.UTC(2027, 1, 21, 17));
const san = { ielts: tet ? 'i' : 'x', g9: tet ? 'i' : 'x', gt: 'c' }, truongA = { ielts: 'i', gt: 'c', g9: 'n' };
const tep = (man, d) => IMG + (man === 'san' ? 'san-' + san[khu()] : man === 'truong' ? 'truong-' + truongA[khu()] : 'lop') + '-' + (d ? 'd' : 'n') + '.webp?v=2';
const DA = {};
function tai(u){ return DA[u] || (DA[u] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(u); i.onerror = () => { delete DA[u]; no(new Error('ảnh nền')); }; i.src = u; })); }
function dungCanh(man){
  const v = S.doc ? 'd' : 'n', c = CAM[man][v], kv = el('div', 'n-kv n-' + man), k = el('div', 'n-canh'), u = tep(man, S.doc); kv.appendChild(k); U.appendChild(kv);
  const o = { man, c, v, k, kv, w: 0, h: 0, P: new Map() };
  o.fit = () => { const w = kv.clientWidth, h = kv.clientHeight; o.w = Math.max(w, h * c.a); o.h = o.w / c.a; o.x = (w - o.w) / 2; o.y = (h - o.h) * (man === 'truong' && S.doc ? .55 : .5); Object.assign(k.style, { width: o.w + 'px', height: o.h + 'px', left: o.x + 'px', top: o.y + 'px' }); };
  const nen = man === 'lop' ? el('div', 'n-nen') : el('img', 'n-nen');
  if(man === 'lop'){ const M = LOP[v]; manh(nen, u, M.w, M.H, 0, 0, M.w, M.h); M.b.forEach((b, i) => { const e = el('div', 'n-ban'); Object.assign(e.style, { left: b[0] / M.w * 100 + '%', top: b[1] / M.h * 100 + '%', width: b[2] / M.w * 100 + '%', height: b[3] / M.h * 100 + '%', zIndex: 10 * (3 - i) + 1 }); manh(e, u, M.w, M.H, b[0], b[4], b[2], b[3]); k.appendChild(e); }); }
  else { nen.alt = ''; nen.draggable = false; nen.decoding = 'async'; nen.src = u; }
  k.insertBefore(nen, k.firstChild);
  /* hình chữ nhật trong thế giới 3D đổi ra phần trăm trên ảnh */
  o.khung = (x0, x1, y0, y1, z) => { const L = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(p => chieu(c, [p[0], p[1], z])), X = L.map(p => p.x), Y = L.map(p => p.y), a = Math.min.apply(0, X), b = Math.min.apply(0, Y); return [a, b, Math.max.apply(0, X) - a, Math.max.apply(0, Y) - b]; };
  o.dat = (e, r) => { Object.assign(e.style, { left: r[0] + '%', top: r[1] + '%', width: r[2] + '%', height: r[3] + '%' }); k.appendChild(e); return e; };
  o.o = (r, ten, f, t) => { const b = nut('n-o', null, f); b.setAttribute('aria-label', ten); if(t) b.appendChild(el('span', 'n-d3', t)); return o.dat(b, r); };
  o.fit(); return o;
}
/* một mảnh của tệp ảnh phủ kín ô e */
function manh(e, u, W1, H1, x, y, w, h){ Object.assign(e.style, { backgroundImage: 'url("' + u + '")', backgroundSize: W1 / w * 100 + '% ' + H1 / h * 100 + '%', backgroundPosition: (W1 > w ? x / (W1 - w) * 100 : 0) + '% ' + (H1 > h ? y / (H1 - h) * 100 : 0) + '%' }); }
/* tấm phẳng nằm nghiêng trong ảnh (bục vinh danh, biển tên): kéo bốn góc cho khớp */
function nghieng(o, e, w, h, Q){
  const p = Q.map(q => chieu(o.c, q)).map(q => [q.x / 100 * o.w, q.y / 100 * o.h]), [a, b, c, d] = p, dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, i = (dx1 * sy - sx * dy1) / D;
  const m = [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + i * d[0]) / h, (d[1] - a[1] + i * d[1]) / h, 0, i / h, 0, 0, 1, 0, a[0], a[1], 0, 1];
  Object.assign(e.style, { left: 0, top: 0, width: w + 'px', height: h + 'px', transformOrigin: '0 0', transform: 'matrix3d(' + m.map(v => +v.toFixed(8)).join() + ')' });
}
/* ---- người trong cảnh ---- */
function boNguoi(q){ if(q.e){ q.e.remove(); q.t.remove(); if(q.b) q.b.remove(); q.e = q.t = q.b = null; } }
let DAT = [];/* chỗ đã có người trong lượt vẽ này */
function cho(q){
  const gh = q === TUI ? q.s : q.g ? q.sg : q.s; if(S.man === 'lop' && gh >= 0) return { x: GHE[gh][0], z: GHE[gh][1], g: gh }; let x = q.p[0], z = q.p[1]; const h = bam(q.uid);
  /* bạn đứng ngoài khung hình (sát máy quay) thì kéo vào trong cho thấy */
  const gan = S.man === 'truong' ? 1.1 : S.man === 'san' ? S.doc ? 13 : 11.2 : 99; if(z > gan) z = gan - (h % 4) * .45; if(S.man === 'truong') x = kep(x, -9, 9);
  /* hai người đứng trùng chỗ thì tránh nhau sang hai bên; em luôn giữ đúng chỗ của em */
  if(q !== TUI){ const D = S.man === 'lop' ? .9 : 1.5, dung = v => DAT.some(p => Math.abs(p[0] - v) < D && Math.abs(p[1] - z) < 1.1); for(let k = 1, b = h % 2 ? 1 : -1, x0 = x; k < 13 && dung(x); k++) x = kep(x0 + b * (k % 2 ? 1 : -1) * Math.ceil(k / 2) * D, S.man === 'truong' ? -9 : -99, S.man === 'truong' ? 9 : 99); }
  DAT.push([x, z]); return { x, z, g: -1 };
}
/* bàn phía trước che chân người đứng trong lớp */
const tangLop = z => 10 * (3 - [-2.6, .1, 2.8].filter(b => b < z - .3).length) + 5;
function veNguoi(q, ms){
  const c = C.c, w = cho(q), N = q.o && q.l[0] === 90 ? HT : HN, ngoi = w.g >= 0, f = chieu(c, [w.x, ngoi ? -.06 : 0, w.z]), an = f.x < -6 || f.x > 106 || f.y > 125 || S.man === 'san' && w.z < -10.5 || S.man === 'lop' && !ngoi && w.z < -4.6;
  if(an && q !== TUI){ boNguoi(q); q.an = 1; return; } q.an = 0;
  if(!q.e){ q.e = q === TUI ? el('div', 'n-ng') : nut('n-ng', null, () => gap(q)); q.t = el('div', 'n-ten' + (q === TUI ? ' toi' : q.o ? ' th' : '')); q.k0 = q.t0 = ''; C.k.appendChild(q.e); C.k.appendChild(q.t); if(q !== TUI) q.e.setAttribute('aria-label', q.n); ms = 0; }
  const k0 = khoaAnh(q.uid, q.l, q.o); if(k0 !== q.k0){ q.k0 = k0; q.e.textContent = ''; q.e.appendChild(theAnh(q.uid, q.l, q.o)); }
  const px = C.w / 100, py = C.h / 100, Hh = N.h * f.s * py, Ww = Hh * N.w, tren = f.y * py - Hh * N.g; let cao = Hh * N.g;
  if(ngoi) cao = w.g < 12 ? chieu(c, [w.x, .74, w.z - .8]).y * py - tren : Hh * .66;
  const s = q.e.style; s.transition = ms ? 'transform ' + ms + 'ms linear' : 'none'; s.width = Ww + 'px'; s.height = cao + 'px'; s.transform = 'translate3d(' + (f.x * px - Ww / 2).toFixed(1) + 'px,' + tren.toFixed(1) + 'px,0)'; s.zIndex = S.man === 'lop' ? ngoi && w.g < 12 ? 10 * (3 - (w.g / 4 | 0)) : tangLop(w.z) : Math.round(60 - f.z);
  q.e.classList.toggle('ngoi', ngoi);
  const dau = chieu(c, [w.x, N.h * N.g * (N === HT ? .8 : .93), w.z]), T = q.t.style; q.hx = dau.x * px; q.hy = dau.y * py - 3;
  const lb = nhan(q, S.doc && q !== TUI || S.man === 'lop' && w.g > 7 && q !== TUI), ten = S.doc || S.man === 'lop' ? tenNgan(q.n) : q.n, t0 = ten + '|' + lb; if(t0 !== q.t0){ q.t0 = t0; q.t.textContent = ''; q.t.append(ten); if(lb) q.t.appendChild(el('small', null, lb)); }
  T.transition = s.transition; T.transform = 'translate3d(' + q.hx.toFixed(1) + 'px,' + q.hy.toFixed(1) + 'px,0) translate(-50%,-100%)'; T.zIndex = q === TUI ? 72 : 70;
  if(q.b) datBong(q); tayNguoi(q);
}
function datBong(q){ q.b.style.transform = 'translate3d(' + kep(q.hx, 60 - C.x, C.w + C.x - 60).toFixed(1) + 'px,' + (q.hy - (q.t.offsetHeight || 22) - 6).toFixed(1) + 'px,0) translate(-50%,-100%)'; }
/* bóng lời trên đầu; giơ tay thì hiện dấu bàn tay tới khi hạ tay */
function noi(q, t, ms){ if(!q || !C || !q.e) return; if(q.b) q.b.remove(); clearTimeout(q.bt); q.b = el('div', 'n-noi', String(t).slice(0, 110)); C.k.appendChild(q.b); datBong(q); q.bt = setTimeout(() => { if(q.b){ q.b.remove(); q.b = null; tayNguoi(q); } }, ms || Math.min(7000, 2600 + String(t).length * 45)); }
function tayNguoi(q){ if(!C || !q.e) return; const co = q.b && q.b.classList.contains('n-tay'); if(q.tay && !q.b){ q.b = el('div', 'n-tay'); q.b.innerHTML = svg(IC.tay); C.k.appendChild(q.b); datBong(q); } else if(!q.tay && co){ q.b.remove(); q.b = null; } }
/* gom lại: nhiều tin tới cùng lúc thì vẽ một lần. Bạn dùng bản 3D gửi chỗ đứng khá dày nên vẽ tối đa 5 lần mỗi giây */
let veT = 0, veL = 0;
function ve(){ if(veT || !S.on) return; veT = setTimeout(veNgay, Math.max(16, 200 - (Date.now() - veL))); }
function veNgay(){
  clearTimeout(veT); veT = 0; veL = Date.now(); if(!S.on || !C || S.sau && document.hidden) return; doTui(); DAT = [[S.x, S.z]];
  [...BAN.values()].sort((a, b) => String(a.uid) < String(b.uid) ? -1 : 1).forEach(q => { if(trongCanh(q)) veNguoi(q, q.e ? 220 : 0); else boNguoi(q); });
  if(!S.di) veNguoi(TUI, 0); if(C.ve) C.ve(); soTran();
}

/* ================= Đi lại ================= */
let diT = 0;
function di(x, z, xong){
  clearInterval(diT); const x0 = S.x, z0 = S.z, d = Math.hypot(x - x0, z - z0), ms = d < .05 ? 0 : kep(d / 8 * 1000, 220, 1500), t0 = performance.now(); if(d > .05) S.ry = Math.atan2(x - x0, z - z0);
  if(!ms || !C){ S.di = 0; S.x = x; S.z = z; ve(); gui(); if(xong) xong(); return; }
  S.di = 1; S.x = x; S.z = z; doTui(); veNguoi(TUI, ms); const man = S.man;
  /* người dùng bản 3D thấy em bước đi: gửi vài chỗ ở giữa đường */
  const buoc = () => { const u = Math.min(1, (performance.now() - t0) / ms); if(S.man !== man){ clearInterval(diT); S.di = 0; return; } S.x = x0 + (x - x0) * u; S.z = z0 + (z - z0) * u; if(u >= 1){ clearInterval(diT); S.di = 0; } guiNgay(); if(u >= 1){ ve(); if(xong) xong(); } };
  diT = setInterval(buoc, 150); buoc();
}

/* ================= Vẽ biển cửa, bảng: đúng nét chữ của bản 3D ================= */
const F = (x, s, w) => { x.font = (w || 800) + ' ' + s + 'px "Baloo 2",system-ui,sans-serif'; }, vua = (x, t, s, w, k) => { F(x, s, k); while(x.measureText(t).width > w && s > 14) F(x, --s, k); return s; };
const giay = (w, h, k) => { const c = el('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d'); x.scale(k, k); return [c, x]; };
const RR = (x, a, b, w, h, r) => { x.beginPath(); if(x.roundRect) x.roundRect(a, b, w, h, r); else { x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); } };
function bienCua(i, q, s){ const [c, x] = giay(616, 216, .6); x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 616, 216); x.fillStyle = q.c; x.fillRect(0, 0, 616, 14); x.beginPath(); x.arc(62, 84, 42, 0, 7); x.fill(); x.textAlign = 'center'; x.fillStyle = '#fff'; F(x, 56); x.fillText(i + 1, 62, 104); x.fillStyle = '#2b2440'; vua(x, q.n, 84, 480); x.fillText(q.n, 358, 112); x.fillStyle = q.due ? '#c02f2a' : '#5d5673'; vua(x, s, 50, 570, 700); x.fillText(s, 308, 186); return c; }
function bangHomNay(PL, left){
  const w = 1460, h = 640, [c, x] = giay(w, h, .62), nx = PL.find(p => !p.ok) || null; x.fillStyle = '#24564e'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.fillStyle = '#ffe9a8'; F(x, 84); x.fillText(nx ? own() ? 'Hôm nay học sinh học' : 'Hôm nay em học' : 'Hôm nay xong hết rồi!', w / 2, 92);
  PL.forEach((p, i) => { const y = 126 + i * 146, on = p === nx; x.fillStyle = p.ok ? '#ffffff24' : '#fffaf0'; RR(x, 36, y, w - 72, 130, 30); x.fill(); if(on){ x.lineWidth = 8; x.strokeStyle = '#ffc53d'; x.stroke(); } x.fillStyle = p.ok ? '#4bc08d' : on ? '#ffc53d' : '#d9cdb4'; x.beginPath(); x.arc(108, y + 65, 44, 0, 7); x.fill(); x.fillStyle = p.ok ? '#fff' : '#2b2440';
    if(p.ok){ x.lineWidth = 12; x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(88, y + 66); x.lineTo(103, y + 82); x.lineTo(130, y + 50); x.stroke(); } else { F(x, 60); x.fillText(i + 1, 108, y + 86); }
    x.textAlign = 'left'; x.fillStyle = p.ok ? '#fff' : '#2b2440'; vua(x, p.t, 62, 880); x.fillText(p.t, 180, y + 62); x.fillStyle = p.ok ? '#ffffffc0' : '#5d5673'; vua(x, p.s || '', 42, 880, 700); x.fillText(p.s || '', 180, y + 110); x.textAlign = 'center';
    if(p.ok){ x.fillStyle = '#bff0d6'; F(x, 46); x.fillText('Xong', w - 190, y + 82); } else { x.fillStyle = on ? '#ffc53d' : '#e9dfca'; RR(x, w - 342, y + 20, 290, 90, 28); x.fill(); x.fillStyle = '#2b2440'; F(x, 50); x.fillText(on ? 'Bắt đầu' : 'Vào làm', w - 197, y + 83); } });
  x.fillStyle = left ? '#ffd9a0' : '#ffffffa0'; F(x, 44, 700); x.fillText(left ? 'Còn ' + left + ' bài chưa làm. Bấm vào đây để xem.' : 'Không còn bài nào chưa làm.', w / 2, 612); return c;
}
const gioChu = v => v >= 3600 ? (v / 3600).toFixed(1).replace('.', ',') + ' giờ' : Math.max(1, Math.round(v / 60)) + ' phút';
function bangBuc(f, r){
  const [c, x] = giay(960, 512, .3), fit = (t, w) => { let n = t; while(x.measureText(n).width > w && n.length > 4) n = n.slice(0, -2); return n === t ? n : n + '…'; }; x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 960, 512); x.textAlign = 'center'; x.fillStyle = '#2b2440';
  if(!r.length){ F(x, 76); x.fillText('Đang chờ', 480, 235); x.fillText('người đầu tiên', 480, 325); return c; }
  F(x, 104); x.fillText(fit(r[0].p.name, 880), 480, 120); x.fillStyle = f.c; F(x, 92); x.fillText(gioChu(r[0].v), 480, 232); x.fillStyle = '#ead9b8'; x.fillRect(60, 272, 840, 6);
  r.slice(1).forEach((q, i) => { const y = 364 + i * 96; F(x, 66, 700); x.fillStyle = '#5d5673'; x.textAlign = 'left'; x.fillText(fit(i + 2 + '. ' + q.p.name, 540), 60, y); x.textAlign = 'right'; x.fillText(gioChu(q.v), 900, y); }); return c;
}
function bienNha(p){ const [c, x] = giay(1080, 280, .4); x.fillStyle = p.c; x.fillRect(0, 0, 1080, 280); x.fillStyle = '#fffaf0'; RR(x, 12, 12, 1056, 256, 44); x.fill(); x.fillStyle = p.c; x.beginPath(); x.arc(140, 140, 92, 0, 7); x.fill(); x.save(); x.translate(72, 72); x.scale(5.7, 5.7); x.strokeStyle = '#fff'; x.lineWidth = 2; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(p.ic)); x.restore(); x.textAlign = 'center'; x.fillStyle = '#2b2440'; vua(x, p.n, 136, 780); x.fillText(p.n, 658, 150); x.fillStyle = '#5d5673'; vua(x, p.d || '', 68, 780, 700); x.fillText(p.d || '', 658, 236); return c; }

/* ================= Vinh danh: cùng số với bục ngoài sân của bản 3D ================= */
function vinhDanh(k){
  const P = K.players() || [], dk = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), D = []; if(k === 'last'){ const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 7); for(let i = 0; i < 7; i++){ D.push(dk(d)); d.setDate(d.getDate() + 1); } }
  return P.map(p => ({ p, v: k === 'last' ? D.reduce((a, d) => a + (+(p.dm || {})[d] || 0), 0) : Object.keys(p.dm || {}).reduce((a, d) => a + (+p.dm[d] || 0), 0) })).filter(r => r.v > 0).sort((a, b) => b.v - a.v);
}

/* ================= Vào từng nơi ================= */
function vao(q){
  if(!q || q.soon) return; if(q.k === 'cls') return mo('lop'); if(q.k === 'pk') return pk(); if(CAN3D[q.k]) return can3d(q.n, q.k === 'vai' ? null : q.rm);
  if(q.f) return q.f(); const f = W.hg[q.k]; if(f) f(); else can3d(q.n, q.rm);
}
const em = () => own() ? 'Thầy' : 'Em';
function can3d(ten, rm, id){
  /* đang có trang bài che phía trước thì về trường rồi mới hỏi, để thấy được hộp hỏi */
  if(S.sau && location.hash !== '#room'){ location.hash = '#room'; setTimeout(() => can3d(ten, rm, id), 420); return; }
  hop(ten + ' cần bản 3D', W.co3d() ? 'Chỗ này làm bằng cảnh 3D nên bản nhẹ chưa có. ' + em() + ' đổi sang bản 3D lúc này, xong đổi lại cũng được.' : 'Chỗ này làm bằng cảnh 3D, mà máy của em không mở được 3D. Em học các phần khác trong bản nhẹ nhé.', W.co3d() ? [['Đổi sang bản 3D', () => W.sang3d(rm, id)], ['Ở lại bản nhẹ']] : [['Đã hiểu']]);
}
const doi3d = () => W.web && W.web() ? W.sang3d(0) : hop('Đổi sang bản 3D', em() + ' tự đi lại trong trường và chơi được các game 3D. Máy chạy chậm thì vào Thêm, chọn Đổi sang bản nhẹ.', [['Đổi sang bản 3D', () => W.sang3d()], ['Ở lại bản nhẹ']]);
/* một tòa nhà ngoài sân: mở danh sách việc của tòa đó */
const STAGE = z => () => K.stage(z), DOI = { skin: STAGE('skin'), pet: STAGE('pet'), chieu: STAGE('chieu'), home: STAGE('skin') };
function nha(p){
  if(p.k === 'school') return mo('truong'); if(p.k === 'dai' || p.f && !p.l) return p.f();
  const L = (p.l || []).map(q => [q.n, p.k === 'shop' ? DOI[q.k] : q.f && q.f !== p.f ? q.f : W.hg[q.k] || q.f, q.ic]); hop(p.n, p.d + '.', L, { ds: 1, c: p.c });
}

/* ================= Hộp hỏi, lời báo ================= */
function dongHop(){ if(!U) return; const m = G.querySelector('.n-mo'); if(m) m.remove(); H.classList.remove('nhe-mo'); }
/* L: [chữ, việc, hình]. o.ds: xếp thành danh sách; o.them: nội dung chèn giữa */
function hop(h, p, L, o){
  dongHop(); o = o || {}; const cu = document.activeElement, m = el('div', 'n-mo'), d = el('div'), g = el('div', o.ds ? 'n-ds' : 'n-hg'), x = f => { dongHop(); if(f) f(); else if(cu && cu.isConnected) cu.focus({ preventScroll: true }); }; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', h);
  const t = el('h3', null, h), dong = nut('n-x', null, () => x()); dong.setAttribute('aria-label', 'Đóng'); dong.innerHTML = svg('M6 6l12 12M18 6L6 18'); d.append(dong, t); if(p) d.appendChild(el('p', null, p)); if(o.them) d.appendChild(o.them);
  L.forEach((q, i) => { const b = nut(!o.ds && !i ? 'ch' : '', null, () => x(q[1])); if(q[2]){ const s = el('span', 'n-ic'); s.style.background = o.c || '#2f9f88'; s.innerHTML = svg(q[2]); b.appendChild(s); } b.appendChild(el('span', null, q[0])); g.appendChild(b); }); if(L.length) d.appendChild(g);
  m.appendChild(d); m.addEventListener('click', e => { if(e.target === m) x(); }); G.appendChild(m); H.classList.add('nhe-mo'); const f = g.querySelector('button') || dong; f.focus({ preventScroll: true }); return d;
}
let baoT = 0;
function bao(t, b, f){ if(!G) return; G.querySelectorAll('.n-bao').forEach(e => e.remove()); const e = el('div', 'n-bao'); e.setAttribute('role', 'status'); e.appendChild(el('span', null, t)); if(b) e.appendChild(nut('', b, () => { e.remove(); f(); })); G.appendChild(e); clearTimeout(baoT); baoT = setTimeout(() => e.remove(), b ? 9000 : 4600); }

/* ---- bấm vào một bạn ---- */
function vay(q){ sk('wave', q ? q.peer : ''); noi(TUI, q ? 'Hi, ' + tenNgan(q.n) + '!' : 'Hello!'); }
function gap(q){
  const m = el('div', 'n-gap'), t = el('div'), pkQ = PKM && PKM.dau(q); m.append(mat(q.uid, q.l, q.o), t); t.append(el('b', null, q.n), el('small', null, nhan(q) || (q.o ? 'Thầy đang ở đây' : 'đang ở cùng chỗ với em')));
  hop('Chào ' + tenNgan(q.n), '', [['Vẫy chào', () => vay(q), IC.vay], [pkQ ? 'Đang đấu PK' : 'Thách đấu PK', () => pk(q), IC.pk], ['Rủ cùng tự học', () => { sk('invite', q.peer); noi(TUI, "Let's study together!"); bao('Đã rủ ' + tenNgan(q.n) + '.'); }, 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 2.500-6 6-6s6 2 6 6M16 11a2.700 2.700 0 1 0 0-5.400M17 14c3 0 5 2 5 6'], ['Nhắn tin', () => tin('@' + tenNgan(q.n) + ' '), IC.chat]], { ds: 1, them: m });
}

/* ================= Tin nhắn của lớp: cùng sổ c3d_chat với bản 3D ================= */
let MS = [], chuaDoc = 0, chatOn = false, t0 = Date.now(), lastMsg = 0; const thayTin = {};
function ngheTin(){
  const db = AU().db; if(chatOn || !db) return; chatOn = true;
  try{ db.collection('c3d_chat').orderBy('at', 'desc').limit(60).onSnapshot(s => { MS = s.docs.map(d => { const x = d.data() || {}; return { id: d.id, u: String(x.u || ''), n: String(x.n || 'Bạn').slice(0, 40), o: !!x.o, t: String(x.t || '').slice(0, 200), z: x.z ? 1 : 0, at: String(x.at || '') }; }).filter(m => m.t).reverse(); veTin(); cua().forEach(tinMoi); }, () => {}); }catch(e){ chatOn = false; }
}
const cua = () => MS.filter(m => m.z === vung());
function tinMoi(m){ if(thayTin[m.id]) return; thayTin[m.id] = 1; if(new Date(m.at).getTime() < Math.max(t0, Date.now() - 15000)) return; if(m.u === AU().myId){ noi(TUI, m.t); return; } const q = BAN.get(m.u); if(q && trongCanh(q)) noi(q, m.t); if(!G || !G.querySelector('.n-tin')){ chuaDoc++; dau(); } }
/* mấy trận PK đang đấu trong lớp: hiện trên nút PK, bấm vào là xem được */
function soTran(){ if(!G) return; const M = {}; for(const q of BAN.values()) if(q.q && q.q.k === 'play' && typeof q.q.id === 'string') M[q.q.id] = (M[q.q.id] || 0) + 1; const n = Object.keys(M).filter(k => M[k] > 1).length; G.querySelectorAll('.n-tr').forEach(e => { e.hidden = !n; if(e.textContent !== String(n)) e.textContent = n; }); }
function dau(){ if(G) G.querySelectorAll('.n-cu').forEach(e => { e.hidden = !chuaDoc; e.textContent = chuaDoc > 9 ? '9+' : chuaDoc; }); soTran(); }
function tin(moi){
  const cu = G.querySelector('.n-tin'); if(cu && typeof moi !== 'string'){ cu.remove(); S.go = false; gui(); return; } if(cu) cu.remove(); chuaDoc = 0; dau();
  const t = el('div', 'n-tin'), h = el('h3', null, 'Tin nhắn của lớp'), u = el('ul'), f = el('form'), i = el('input'), x = nut('n-x', null, () => { t.remove(); S.go = false; gui(); }); x.innerHTML = svg('M6 6l12 12M18 6L6 18'); x.setAttribute('aria-label', 'Đóng tin nhắn'); h.appendChild(x); t.setAttribute('role', 'dialog'); t.setAttribute('aria-label', 'Tin nhắn của lớp');
  i.maxLength = 200; i.placeholder = 'Nhắn cho cả lớp'; i.setAttribute('aria-label', 'Nhắn cho cả lớp'); i.addEventListener('focus', () => { S.go = true; gui(); }); i.addEventListener('blur', () => { S.go = false; gui(); }); const g = nut('', 'Gửi'); g.type = 'submit'; f.append(i, g);
  f.addEventListener('submit', e => { e.preventDefault(); const v = i.value.trim().slice(0, 200), db = AU().db; if(!v || Date.now() - lastMsg < 900) return; if(!db){ bao('Chưa nối được sổ của lớp, em thử lại sau nhé.'); return; } lastMsg = Date.now(); i.value = ''; Promise.resolve(db.collection('c3d_chat').add({ u: AU().myId || '', n: tenTui(), o: own() ? 1 : 0, t: v, z: vung(), at: new Date().toISOString() })).catch(() => { i.value = v; bao('Tin chưa gửi được, em thử lại nhé.'); }); });
  t.append(h, u, f); G.appendChild(t); veTin(); if(typeof moi === 'string') i.value = moi; if(!S.doc || typeof moi === 'string') i.focus({ preventScroll: true });
}
function veTin(){
  const u = G && G.querySelector('.n-tin ul'); if(!u) return; u.textContent = ''; const L = cua(); if(!L.length) u.appendChild(el('li', 'r', 'Chưa có tin nhắn nào. Chào cả lớp một câu đi em!'));
  L.forEach(m => { const l = el('li', m.u === AU().myId ? 'm' : m.o ? 'th' : ''), d = new Date(m.at), b = el('b', null, m.n); if(!isNaN(d)) b.appendChild(el('small', null, p2(d.getHours()) + ':' + p2(d.getMinutes()))); l.append(b, el('span', null, m.t)); if(own() || m.u === AU().myId) l.appendChild(nut('x', 'Xóa', () => { Promise.resolve(AU().db.collection('c3d_chat').doc(m.id).delete()).catch(() => bao('Chưa xóa được, thử lại nhé.')); })); u.appendChild(l); }); u.scrollTop = 1e9;
}

/* ================= Đồng hồ giờ học và phiên tự học ================= */
const gio = s => { s = Math.floor(s); return (s / 3600 | 0) + ':' + p2((s / 60 | 0) % 60) + ':' + p2(s % 60); }, mm = s => p2(s / 60 | 0) + ':' + p2(Math.floor(s % 60));
const hms = s => { const m = Math.round(s / 60); return m < 60 ? m + ' phút' : (m / 60 | 0) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : ''); };
let chay = false, phutN = '';
function nhip(){
  if(!S.on || document.hidden) return; const f = K.focus.state(), c = K.focus.clock(), e = U && U.querySelector('.n-dh');
  if(e){ e.hidden = !f.running && !c; if(!e.hidden){ const t = f.running ? mm(f.left) : gio(c.s), s = f.running ? 'Đang tự học' : c.why === 'idle' ? 'Tạm dừng' : c.why === 'break' ? 'Đang nghỉ' : S.hep ? 'Giờ học' : 'Giờ học hôm nay', b = e.querySelector('b'), m = e.querySelector('small'); if(b.textContent !== t) b.textContent = t; if(m.textContent !== s) m.textContent = s; e.classList.toggle('z', !f.running && !!(c && c.why)); } }
  if(chay && !f.running){ if(f.done){ bao('Xong một phiên tự học ' + f.min + ' phút. Giỏi lắm!', 'Học tiếp', () => { K.focus.start(f.min); gui(); }); noi(TUI, 'Xong rồi!'); sk('shine'); } gui(); ve(); } if(chay !== f.running){ chay = f.running; gui(); ve(); nutHen(); }
  /* chữ "còn mấy phút" trên đầu mỗi bạn: mỗi phút đổi một lần */
  const p = String(Math.floor(Date.now() / 20000)); if(p !== phutN){ phutN = p; ve(); }
}
function nutHen(){ if(U) U.querySelectorAll('[data-a=hen]').forEach(b => { b.setAttribute('aria-pressed', chay); b.classList.toggle('on', chay); }); }
function hen(){
  const f = K.focus.state(); if(f.running) return hop('Đang tự học', 'Còn ' + mm(f.left) + '. Dừng bây giờ thì giờ đã học vẫn được tính.', [['Học tiếp'], ['Dừng đồng hồ', () => { K.focus.pause(); chay = false; nutHen(); gui(); ve(); }]]);
  hop('Hẹn giờ học', 'Em muốn học bao lâu? Bạn cùng lớp thấy em đang tự học.', [15, 25, 45, 60].map(m => [m + ' phút', () => { K.focus.start(m); chay = true; nutHen(); noi(TUI, "Let's focus!"); gui(); ve(); nhip(); }]));
}
function bangGio(){
  const c = K.focus.clock(), f = K.focus.state(); if(f.running || !c) return hen(); const dm = K.focus.days(), d = new Date(), W7 = el('div', 'n-7'), nay = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), L = []; d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  for(let i = 0; i < 7; i++){ const k = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); L.push([['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i], k === nay ? Math.max(+dm[k] || 0, c.s) : +dm[k] || 0, k === nay]); d.setDate(d.getDate() + 1); }
  const mx = Math.max.apply(0, [1800].concat(L.map(q => q[1]))), tong = L.reduce((a, q) => a + q[1], 0); L.forEach(q => { const e = el('div', q[2] ? 'nay' : ''), i = el('i'); i.style.height = Math.round(q[1] / mx * 78) + 'px'; e.append(el('span', null, q[1] >= 60 ? q[1] >= 3600 ? (q[1] / 3600).toFixed(1).replace('.', ',') + 'h' : Math.round(q[1] / 60) + 'p' : ''), i, el('span', null, q[0])); W7.appendChild(e); });
  const o = el('div'); o.appendChild(W7); const ul = el('ul', 'n-luat'); (K.focus.rules || []).forEach(t => ul.appendChild(el('li', null, t))); o.appendChild(ul); hop('Giờ học của em', 'Tuần này: ' + hms(tong) + '.', [['Hẹn giờ học', () => setTimeout(hen, 0)], ['Đóng']], { them: o });
}

/* ================= Nút Thêm ================= */
function them(){
  const L = [[W.web && W.web() ? 'Mở phòng 3D' : 'Đổi sang bản 3D', doi3d, 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500']]; K.menu().concat(W.menu()).forEach(m => { if(/^(Đổi sang bản|Bớt hiệu ứng)/.test(m.t)) return; L.push([m.t, () => { const b = { lastChild: {} }; m.f(b); if(b.lastChild.textContent) bao(b.lastChild.textContent); }, '']); }); if(!W.co3d()) L.shift(); if(!vung() && window.I8_CHUONG && I8_CHUONG.open) L.push(['Rung Chuông Vàng', () => I8_CHUONG.open(), '']);
  hop('Thêm', em() + ' đang dùng bản nhẹ.', L, { ds: 1 });
}

/* ================= Các nút nổi, cùng chỗ và cùng kiểu với bản 3D ================= */
function dinh(ui, lui){
  const a = nut('n-v n-dh', null, bangGio), w = el('span'); a.setAttribute('aria-label', 'Giờ học của em'); a.hidden = true; w.append(el('b'), el('small')); a.append(el('i'), w); ui.appendChild(a);
  const t = nut('n-v n-tu', null, () => W.word()); t.innerHTML = svg(IC.cong); t.appendChild(el('span', null, S.hep ? 'Từ' : 'Thêm từ')); t.setAttribute('aria-label', 'Thêm từ mới vào sổ'); ui.appendChild(t); if(!S.doc) ui.appendChild(nhom());
  if(lui){ const l = nut('n-v n-lui', null, lui[1]); l.innerHTML = svg(IC.lui); l.setAttribute('aria-label', 'Về ' + lui[0]); if(!(S.hep && S.man === 'lop')) l.appendChild(el('span', null, lui[0])); else l.classList.add('gon'); ui.appendChild(l); }
}
function nhom(){
  const g = el('div', 'n-v n-nh'); [['PK', IC.pk, () => pk(), 'pk'], ['Chat', IC.chat, () => tin()], ['Thêm', IC.them, them]].forEach(q => { const b = nut(q[3] || '', null, q[2]); b.innerHTML = svg(q[1]); b.appendChild(el('span', null, q[0])); if(q[0] === 'Chat' || q[3]){ const c = el('em', q[3] ? 'n-cd n-tr' : 'n-cd n-cu'); c.hidden = true; b.appendChild(c); } g.appendChild(b); }); return g;
}
const oIc = (d, c) => { const i = el('span', 'n-ic'); i.style.background = c; i.innerHTML = svg(d); return i; };
const luoi = (n, L) => { const l = el('div', 'n-ln'); l.style.gridTemplateColumns = 'repeat(' + n + ',minmax(0,1fr))'; L.forEach(b => l.appendChild(b)); return l; };

/* ================= Ngoài sân ================= */
function canhSan(ui){
  const N = W.nav(), gt = khu() === 'gt', c = C, toi = p => { const t = TRUOC[p.k] || [0, 0]; di(t[0], t[1], () => { if(S.man !== 'san') return; if(p.k === 'school'){ S.x = 0; S.z = -9; } nha(p); }); };
  /* chỗ bấm lên từng tòa nhà */
  const R = S.doc ? { school: [27, 13, 34, 39], home: [0, 26, 28, 30], shop: [64, 23, 28, 33] } : { school: [35, 5, 31, 45], home: [18, 17, 18, 34], shop: [66, 14, 20, 40], sea: [86.5, 9, 13.5, 47] };
  N.places.forEach(p => { if(R[p.k]) c.o(R[p.k], p.n + ': ' + p.d, () => toi(p)); });
  /* tên nhà của Thầy khác học sinh nên vẽ đè biển */
  if(own()){ const p = N.places.find(q => q.k === 'home'), e = p && bienNha(p); if(e){ e.className = 'n-tam'; nghieng(c, e, 300, 73, BIEN.home); c.k.appendChild(e); } }
  /* cờ tuần trên núi */
  const co = () => { const cu = c.k.querySelector('.n-co'); if(cu) cu.remove(); const cur = W.week(), w = 1000, h = w / c.c.a, P = (x, y, z) => { const q = chieu(c.c, [x, y, z]); return (q.x * w / 100).toFixed(1) + ' ' + (q.y * h / 100).toFixed(1); }; let o = '', cuoi = '';
    CO[c.v].forEach((q, i) => { const n = i + 1, now = n === cur; if(q[now ? 1 : 0] !== '1') return; let g = null; try{ g = W.prog(n); }catch(e){} const k = now ? 'now' : n < cur && g && g.n && g.d >= g.n ? 'ok' : n < cur ? 'old' : 'next', b = now ? 1.65 : 1.05, a = coO(i), x0 = a[0] + .03 * b, x1 = x0 + 1.46 * b, y0 = a[1] + (1.75 + .5) * b, y1 = a[1] + (1.75 - .5) * b, m = (y0 + y1) / 2, t = chieu(c.c, [x0 + .56 * b, m, a[2]]), fs = chieu(c.c, a).s * .62 * b * h / 100;
      const v = '<path d="M' + P(a[0], a[1], a[2]) + 'L' + P(a[0], a[1] + 2.3 * b, a[2]) + '" stroke="#fff" stroke-width="2.200"/><path d="M' + P(x0, y0, a[2]) + 'L' + P(x1, m + .19 * b, a[2]) + 'L' + P(x1, m - .19 * b, a[2]) + 'L' + P(x0, y1, a[2]) + 'Z" fill="' + (k === 'now' ? '#ffc53d' : k === 'ok' ? '#35b39a' : '#fffaf0') + '"/><text x="' + (t.x * w / 100).toFixed(1) + '" y="' + (t.y * h / 100 + fs * .36).toFixed(1) + '" font-size="' + fs.toFixed(1) + '" font-weight="800" text-anchor="middle" fill="' + (k === 'ok' ? '#fff' : '#2b2440') + '">' + n + '</text>'; if(now) cuoi = v; else o += v; });
    const s = el('div', 'n-co'); s.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h.toFixed(1) + '" aria-hidden="true">' + o + cuoi + '</svg>'; c.k.insertBefore(s, c.k.children[1] || null); }; co(); c.lam = co;
  /* bục vinh danh: chỉ thấy ở màn ngang của khu IELTS và Lớp mất gốc */
  let bs = ''; const buc = () => { if(S.doc || gt) return; const D = BUC.map(f => vinhDanh(f.k).slice(0, 3)), s = JSON.stringify(D.map(r => r.map(q => [q.p.id, q.p.name, gioChu(q.v), q.p.ou, q.p.hc]))) + c.w; if(s === bs) return; bs = s; c.k.querySelectorAll('.n-buc').forEach(e => e.remove());
    BUC.forEach((f, i) => { const e = bangBuc(f, D[i]); e.className = 'n-tam n-buc'; nghieng(c, e, 240, 128, f.q); c.k.appendChild(e); const r = D[i][0]; if(r){ const a = chieu(c.c, [f.x, 1.79, f.z]), hh = HN.h * a.s, b = el('div', 'n-ng n-buc'); b.appendChild(theAnh(r.p.id, [r.p.ou | 0, r.p.hc | 0], false)); Object.assign(b.style, { left: a.x - hh * HN.w / c.c.a / 2 + '%', top: a.y - hh * HN.g + '%', width: hh * HN.w / c.c.a + '%', height: hh * HN.g + '%', zIndex: 20 }); c.k.appendChild(b); }
      const z = chieu(c.c, [f.x, 4, f.z]), d = chieu(c.c, [f.x, 0, f.z]); const n = c.o([Math.max(0, z.x - 5), z.y - 3, 9, d.y - z.y], 'Bảng vinh danh ' + (f.k === 'last' ? 'tuần qua' : 'từ trước đến nay'), () => W.hg.fame()); n.classList.add('n-buc'); }); }; c.ve = buc;
  /* bấm xuống sân thì đi tới đó */
  c.k.addEventListener('click', e => { if(e.target.closest('button')) return; const b = c.k.getBoundingClientRect(), g = nguoc(c.c, (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); if(!g || g[1] < -11) return; di(kep(g[0], -13, 13), kep(g[1], -8.6, 12)); });
  dinh(ui);
  if(S.doc){ const d = el('div', 'n-duoi'), L = N.places.map(p => { const b = nut('to', null, () => toi(p)); b.append(oIc(p.ic, p.c), el('b', null, p.n), el('small', null, p.d)); return b; }); d.append(el('h2', null, 'Em muốn đi đâu?'), luoi(2, L), nhom()); ui.appendChild(d); }
  else { const d = el('div', 'n-v n-day'); N.places.forEach(p => { const b = nut('', null, () => toi(p)), t = el('span'); t.append(el('b', null, p.n), el('small', null, p.d)); b.append(oIc(p.ic, p.c), t); d.appendChild(b); }); ui.appendChild(d); chip(ui, N.places.length > 4); }
}
function chip(ui, cao){ if(!W.co3d()) return; const b = nut('n-v n-chip' + (cao ? ' cao' : ''), null, doi3d); b.innerHTML = svg(IC.long); b.appendChild(el('span', null, W.web && W.web() ? 'Mở phòng 3D' : 'Bản nhẹ, đổi sang 3D')); ui.appendChild(b); }

/* ================= Trong Trường học ================= */
function dsViec(){ const M = W.me(W.week()).todo || []; if(!M.length) return hop('Bài chưa làm', 'Em không còn bài nào chưa làm. Giỏi quá!', [['Đóng']]); hop('Bài chưa làm', '', M.slice(0, 30).map(t => [t.label, () => { if(t.kind === 'words') W.hg.voc(); else W.task(t); }, t.kind === 'words' ? 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14' : 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4']), { ds: 1 }); }
const theoPhong = { 8: 'prac', 7: 'week', 6: 'voc', 9: 'lib' };
function lamViec(p){ if(!p) return; if(p.f) return p.f(); const k = theoPhong[p.rm]; if(k) W.hg[k](); else can3d(p.t, p.rm); }
function canhTruong(ui){
  const c = C, N = W.nav().places[0], T1 = N.t1.l.slice(0, 4), T2 = N.t2.l.slice(0, 4), X2 = CUA2(T2.length), chu = q => { const n = q.k === 'cls' ? demPhong(0) : 0; return n ? n + ' bạn đang học' : q.s || ''; };
  const buoc = (q, x) => { if(x == null) return vao(q); di(x, -5.4, () => { if(S.man === 'truong') vao(q); }); };
  const D = T1.map((q, i) => ({ q, i, x: CUA1[i], y: 0 })).concat(T2.map((q, i) => ({ q, i: 4 + i, x: X2[i], y: 4.8 })));
  D.forEach(o => { c.o(c.khung(o.x - 1.35, o.x + 1.35, o.y, o.y + 3.95, -6.75), 'Vào ' + o.q.n, () => buoc(o.q, o.y ? null : o.x), CAN3D[o.q.k] ? 'Cần bản 3D' : ''); });
  let sg = ''; const veBien = () => D.forEach(o => { const s = chu(o.q); if(o.s === s) return; o.s = s; if(o.e) o.e.remove(); o.e = bienCua(o.i, o.q, s); o.e.className = 'n-tam'; c.dat(o.e, c.khung(o.x - 1.33, o.x + 1.33, o.y + 2.91, o.y + 3.81, -6.75)); });
  const bang = () => { let PL = [], left = 0; try{ PL = W.plan(); }catch(e){} try{ left = W.me(W.week()).todo.length; }catch(e){} const s = JSON.stringify([PL.map(p => [p.t, p.s, p.ok]), left]); if(s === sg) return; sg = s; c.k.querySelectorAll('.n-bg').forEach(e => e.remove()); const e = bangHomNay(PL, left); e.className = 'n-tam n-bg'; c.dat(e, c.khung(-3.65, 3.65, .9, 4.1, -6.765));
    PL.forEach((p, i) => { const b = c.o(c.khung(-3.45, 3.45, 2.75 - i * .73, 3.44 - i * .73, -6.75), (p.ok ? 'Làm lại: ' : 'Vào làm: ') + p.t, () => lamViec(p)); b.classList.add('n-bg'); }); c.o(c.khung(-3.45, 3.45, .92, 1.3, -6.75), 'Xem bài chưa làm', dsViec).classList.add('n-bg');
    if(hopV){ const p = PL.find(q => !q.ok) || PL[0]; hopV.textContent = ''; if(p){ hopV.append(el('span', null, p.t), el('small', null, p.ok ? 'Đã xong' : 'Bắt đầu')); hopV.onclick = () => lamViec(p); } hopV.hidden = !p; } };
  let hopV = null; dinh(ui, ['Ra sân', () => { S.x = 0; S.z = -7; mo('san'); }]);
  if(S.doc){ const d = el('div', 'n-duoi'); hopV = nut('n-hop'); d.appendChild(hopV); [[N.t1.n, T1], [N.t2.n, T2]].forEach(g => { d.append(el('h2', null, g[0]), luoi(g[1].length, g[1].map(q => { const b = nut(CAN3D[q.k] ? 'mo' : '', null, () => vao(q)); b.append(oIc(q.ic, CAN3D[q.k] ? '#8c8799' : q.c), el('b', null, q.n)); if(CAN3D[q.k]) b.appendChild(el('small', null, 'Cần 3D')); else if(q.due) b.appendChild(el('small', 'do', q.due + ' từ')); return b; }))); }); ui.appendChild(d); } else chip(ui);
  c.ve = veBien; c.lam = () => { D.forEach(o => { const n = W.nav().places[0], q = n.t1.l.concat(n.t2.l).find(v => v.k === o.q.k); if(q) o.q = q; }); veBien(); bang(); }; c.lam();
}

/* ================= Lớp học ================= */
function canhLop(ui){
  const c = C, O = {}; if(S.ghe < 0 || that(S.ghe)) S.ghe = gheTrong(); ngoiVao(S.ghe, 1);
  for(let i = 0; i < 12; i++){ const g = GHE[i], f = chieu(c.c, [g[0], .95, g[1]]), b = nut('n-ghe', '+', () => { S.tay = 0; ngoiVao(i); }); b.appendChild(el('span', null, 'Ngồi đây')); b.setAttribute('aria-label', 'Ngồi vào bàn ' + (i + 1)); b.style.left = f.x + '%'; b.style.top = f.y + '%'; c.k.appendChild(b); O[i] = b; }
  dinh(ui, [W.web && W.web() ? 'Trang web' : 'Trường học', () => { S.x = X0(); S.z = -3.2; mo('truong'); }]); const th = el('div', 'n-v n-thay'); th.hidden = true; ui.appendChild(th);
  const L = [['tay', 'Giơ tay', IC.tay, () => gioTay()], ['vay', 'Vẫy chào', IC.vay, () => vay()], ['hen', 'Hẹn giờ học', IC.gio, hen], ['tin', 'Nhắn tin', IC.chat, () => tin()]]; let tt = null;
  if(S.doc){ const d = el('div', 'n-duoi'); tt = el('h2'); d.append(tt, luoi(2, L.map(q => { const b = nut('to mot', null, q[3]); b.dataset.a = q[0]; b.append(oIc(q[2], '#2f9f88'), el('b', null, q[1])); if(q[0] === 'tin'){ const e = el('em', 'n-cd n-cu'); e.hidden = true; b.appendChild(e); } return b; }))); ui.appendChild(d); }
  else { const d = el('div', 'n-v n-day'); L.forEach(q => { const b = nut('hd', null, q[3]); b.dataset.a = q[0]; b.innerHTML = svg(q[2]); b.appendChild(el('span', null, q[1])); d.appendChild(b); }); ui.appendChild(d); chip(ui); }
  c.ve = () => {
    const co = new Set(); let thay = null, n = 0; for(const q of BAN.values()){ if(!trongCanh(q)) continue; const g = q.g ? q.sg : q.s; if(g >= 0) co.add(g); if(q.o) thay = q; else n++; } for(const i in O) O[i].hidden = +i === S.ghe || co.has(+i);
    const k = thay ? thay.n : ''; if(th.dataset.k !== k){ th.dataset.k = k; th.textContent = ''; if(thay){ th.append(mat(thay.uid, thay.l, true), el('span', null, 'Thầy đang ở lớp')); } } th.hidden = !thay || own(); if(tt){ const t = (thay ? 'Thầy và ' : '') + (n ? n + ' bạn đang ở lớp. ' : thay ? 'em đang ở lớp. ' : 'Chưa có bạn nào ở lớp. ') + 'Chạm + để đổi bàn.'; if(tt.textContent !== t) tt.textContent = t; }
    ui.querySelectorAll('[data-a=tay]').forEach(b => { b.setAttribute('aria-pressed', !!S.tay); b.classList.toggle('on', !!S.tay); }); nutHen();
  };
}
const X0 = () => { const N = W.nav().places[0].t2.l.slice(0, 4), i = N.findIndex(q => q.k === 'cls'); return i < 0 ? 0 : kep(CUA2(N.length)[i], -5, 5); };
function ngoiVao(i, im){ if(i < 0) return; if(that(i)){ bao('Bàn này có bạn ngồi rồi, em chọn bàn khác nhé.'); return; } S.ghe = i; S.x = GHE[i][0]; S.z = GHE[i][1]; S.ry = PI; S.di = 0; xepGhe(); gui(); if(!im) veNgay(); }
let tayT = 0; function gioTay(){ S.tay = S.tay ? 0 : 1; clearTimeout(tayT); if(S.tay){ sk('hand'); tayT = setTimeout(() => { if(S.tay){ S.tay = 0; gui(); veNgay(); } }, 180000); } else gui(); veNgay(); }

/* ================= Mở một cảnh ================= */
function doKhung(){ const w = innerWidth, h = innerHeight; S.doc = w / h < .86; S.hep = w <= 620; const u = S.doc ? kep(Math.min(w / 390, h / 700), .8, 1.55) : kep(Math.min(w / 1366, h / 768), .56, 1.3); G.style.setProperty('--u', u.toFixed(4) + 'px'); G.classList.toggle('doc', S.doc); G.classList.toggle('hep', S.hep); }
function mo(man, giu){
  if(!S.on) return; if(man !== 'lop' && W.web && W.web()) return W.veWeb(); /* Bản web chỉ dùng phòng học */ clearInterval(diT); S.di = 0; const cu = S.man; if(man !== 'lop' && !giu) S.tay = 0; S.man = man; dongHop(); for(const q of BAN.values()) boNguoi(q); boNguoi(TUI);
  if(!giu && man === 'san' && cu !== 'san' && cu !== 'truong'){ S.x = 0; S.z = 9.4; } if(!giu && man === 'truong' && cu !== 'lop'){ S.x = 0; S.z = .6; } S.ry = PI; if(man === 'san' && S.z < -7.4) S.z = -7.4;
  G.classList.remove('n-loi'); if(U) U.remove(); U = el('div', 'n-ui'); G.insertBefore(U, G.firstChild); C = dungCanh(man); ({ san: canhSan, truong: canhTruong, lop: canhLop })[man](U); veNgay(); dau(); nhip(); gui(); const c = C; tai(tep(man, S.doc)).catch(() => { if(C === c){ G.classList.add('n-loi'); setTimeout(() => { if(C === c && S.on) mo(man, 1); }, 6000); } }); taiTruoc();
}
/* tải sẵn hai ảnh kia lúc rảnh để bấm là hiện ngay */
let ttT = 0; function taiTruoc(){ clearTimeout(ttT); ttT = setTimeout(() => { ['truong', 'lop', 'san'].reduce((p, m) => p.then(() => tai(tep(m, S.doc)).catch(() => {})), Promise.resolve()); }, 1200); }

/* ================= Nối với phần còn lại của web ================= */
function dungG(){
  if(G) return; css(); G = el('main'); G.id = 'nhe'; G.setAttribute('data-ugc', '1'); G.setAttribute('aria-label', 'Bản nhẹ'); G.hidden = true; B.appendChild(G); doKhung();
  let rT = 0; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if(!S.on) return; const g = document.activeElement; /* bàn phím điện thoại hiện lên cũng đổi chiều cao: đang gõ thì không dựng lại */ if(g && /^(INPUT|TEXTAREA)$/.test(g.tagName) && G.contains(g)) return; doKhung(); mo(S.man, 1); if(PKM) PKM.khung(); }, 160); });
  addEventListener('keydown', e => { if(e.key !== 'Escape' || !S.on || S.sau) return; const kh = window.I8_KHO && I8_KHO.isOpen && I8_KHO.isOpen() && document.querySelector('.kho-ov'); /* bảng Luyện thêm chỉ nghe phím khi con trỏ nằm trong bảng: chuyển phím Esc vào giúp */ if(kh){ if(!kh.contains(e.target)) kh.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return; } if(G.querySelector('.n-mo')){ dongHop(); e.stopPropagation(); } else if(G.querySelector('.n-tin')) tin(); });
  W.on.push(k => { if(!S.on) return; if(k === 'track'){ for(const q of BAN.values()) boNguoi(q); BAN.clear(); S.tay = 0; if(LINE()) nghe({ peers: LINE().peers() }); mo(S.man === 'lop' ? 'lop' : 'san'); veTin(); return; } if(/^(words|back|kho|reviewed|did|free)$/.test(k) && C && C.lam) C.lam(); });
  ['i8:outfit', 'i8:av', 'i8:name'].forEach(k => addEventListener(k, () => { ve(); gui(); })); ['i8:roomdata', 'i8:avt'].forEach(k => addEventListener(k, ve)); ['i8:kho-ex', 'i8:kho', 'i8:kho-close', 'hashchange'].forEach(k => addEventListener(k, () => setTimeout(gui, 80)));
  /* làm xong bài luyện, quay lại trường: hiện số XP vừa kiếm */
  let xp = 0; addEventListener('i8:award', e => { if(window.I8_KHO && I8_KHO.isOpen && I8_KHO.isOpen()) xp += +(e.detail && e.detail.xp) || 0; }); addEventListener('i8:kho-close', () => { const n = xp; xp = 0; if(n > 0 && S.on && !S.sau) setTimeout(() => { noi(TUI, '+' + n + ' XP!'); sk('shine'); }, 350); });
  document.addEventListener('visibilitychange', () => { if(!document.hidden && S.on){ guiJ = ''; veNgay(); nhip(); } }); setInterval(nhip, 1000);
  const l = LINE(); if(l){ l.onPeers(gomTin); l.onConnection(c => { if(c){ guiJ = ''; gui(); } }); } Promise.resolve(window.CLS_AUTH).then(() => { ngheTin(); setTimeout(soCuoc, 3000); if(S.on){ doTui(); ve(); gui(); } });
  if(document.fonts && document.fonts.load) document.fonts.load('800 40px "Baloo 2"', 'Aăâđ').then(() => { if(S.on && C) mo(S.man, 1); }).catch(() => {});
}
/* on: đang ở bản nhẹ. sau: một trang bài đang mở phía trước, trường đứng yên phía sau */
function show(on, sau){
  dungG(); const moi = on && !S.on; S.on = on; S.sau = on && !!sau; H.classList.toggle('nhe-on', on && !sau); H.classList.toggle('nhe-sau', S.sau); G.hidden = !on; if(!on){ if(PKM) PKM.thoat(); dongHop(); const l = LINE(); guiJ = ''; if(l) l.presence({ lt: null }).catch(() => {}); return; }
  if(moi || !C){ doKhung(); mo(S.man, 1); } else if(!sau){ if(C.lam) C.lam(); veNgay(); } if(S.sau) dongHop(); gui(); nhip();
}

/* ================= Đấu PK: tệp riêng, bấm mới tải ================= */
let PKM = null, pkP = null;
function taiPK(){ if(PKM) return Promise.resolve(PKM); return pkP || (pkP = new Promise((ok, no) => { const s = el('script'); s.src = BASE + 'js/ban-nhe-pk.js'; s.onload = () => { if(!window.I8_NHE_PK) return no(new Error('pk')); PKM = I8_NHE_PK(KIT); PKM.nghe(); ok(PKM); }; s.onerror = () => { s.remove(); no(new Error('pk')); }; document.head.appendChild(s); }).catch(e => { pkP = null; throw e; })); }
function pk(q){ taiPK().then(m => m.mo(q)).catch(() => bao('Chưa mở được Đấu PK. Em kiểm tra mạng rồi thử lại nhé.')); }
const KIT = { S, BASE, BAN, IC, el, nut, svg, hop, dongHop, bao, noi, sk, gui, ve, mat, layAnh, theAnh, khoaAnh, tenNgan, tenTui, own, khu, AU, K, W, TUI, doTui, giay, F, vua, RR, kep, line: LINE, get G(){ return G; }, get xp(){ return soCuoc(); } };
/* sổ cược PK: mở sẵn để trả lại XP của trận bỏ dở lần trước (tắt máy giữa trận), giống bản 3D */
let PKK = null; const soCuoc = () => PKK || (PKK = K.pk());

const N = window.I8_NHE = {
  get on(){ return S.on; }, show, here: state, ve, mo, S, BAN, C: () => C, can3d, bao,
  /* tải xong ảnh đầu tiên mới mở cổng, nhưng không chờ quá 8 giây */
  san: () => { dungG(); return Promise.race([tai(tep(S.man, S.doc)).catch(() => {}), new Promise(k => setTimeout(k, 8000))]); },
  /* cho Đài quan sát (js/theo-doi.js): em đang ở phần nào */
  noi: () => PKM && PKM.tag() === 'pk' ? 'pk' : S.man === 'lop' && K.focus.state().running ? 'cls' : '',
  /* nhận lời PK từ hộp mời (js/gop-tien-ich.js) */
  pkBusy: () => PKM ? PKM.busy() : 0, pkInst: () => { dungG(); const l = LINE(); if(l) nghe({ peers: l.peers() }); return taiPK().then(m => ({ pkAccept: m.nhan })); }, get pk(){ return PKM; }
};
function css(){
  if(!document.getElementById('c3dFont')){ const l = el('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
  const s = el('style'); s.id = 'nheCss'; s.textContent = CSS; document.head.appendChild(s);
}
const CSS = `/*CSS*/`;
const THAY = '/*THAY*/';
})();
