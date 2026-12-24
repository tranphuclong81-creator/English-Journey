/* ---------- Chơi mãi: mỗi trò bốn mức khó, mức nào cũng không bao giờ hết màn ----------
   Dễ (band 4 đến 5) · Vừa (5 đến 6) · Khó (6 đến 7) · Siêu khó (band 8). Khó hơn là vì TỪ VỰNG khó hơn.
   make(trò, mức, màn) dựng một màn từ kho từ (js/word-bank.js) và kho nghe (js/nghe-data.js). Cùng một số màn thì ai mở cũng ra đề giống nhau,
   đi hết một vòng kho từ thì xáo lại, đổi bẫy và gặp lại từ cũ. Mã màn: S3-12 = Đoàn tàu câu, mức Khó, màn 12. js/kho-app.js gọi. */
(function(){
'use strict';
const TIER = [null, { k: 1, n: 'Easy', vi: 'Dễ', b: '4 đến 5', c: 'e' }, { k: 2, n: 'Medium', vi: 'Vừa', b: '5 đến 6', c: 'm' }, { k: 3, n: 'Hard', vi: 'Khó', b: '6 đến 7', c: 'h' }, { k: 4, n: 'Expert', vi: 'Siêu khó', b: '8', c: 'x' }];

/* ---- ngẫu nhiên có hạt giống: cùng mã thì cùng đề ---- */
const seed = s => { let h = 2166136261; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = s => { let a = seed(s); const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; for(let i = 0; i < 4; i++) f(); return f; };
const ri = (r, n) => Math.floor(r() * n), one = (r, a) => a[ri(r, a.length)];
const mix = (r, a) => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = ri(r, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* chia bài: màn 1 lấy m thứ đầu, màn 2 lấy m thứ kế…, hết vòng thì xáo lại */
function deck(key, L, m, n){ const c = Math.max(1, Math.floor(L.length / m)), cy = Math.floor((n - 1) / c), i = (n - 1) % c; return { L: mix(rng(key + '#' + cy), L).slice(i * m, i * m + m), cy: cy, i: i, c: c }; }
/* như trên nhưng giữ các câu cùng một băng đứng gần nhau, để mỗi màn chỉ tải một hai băng */
function deckT(key, L, m, n, src){ const c = Math.max(1, Math.floor(L.length / m)), cy = Math.floor((n - 1) / c), i = (n - 1) % c, r = rng(key + '#' + cy), G = {}; L.forEach(x => (G[src(x)] = G[src(x)] || []).push(x)); const A = []; mix(r, Object.keys(G).sort()).forEach(k => A.push(...mix(r, G[k]))); return { L: A.slice(i * m, i * m + m), cy: cy, i: i, c: c }; }

/* ---- kho từ ---- */
let WL = null;
function words(t){
  if(!WL){ WL = {}; window.I8_BANK.w.forEach((a, i) => { const w = { i: i, w: a[0], p: a[1], vi: a[2], d: a[3], sy: a[4], co: a[5], c: a[6], s: a[6].join(' '), sv: a[7], er: a[8], fk: a[9], tp: a[10], tn: a[11], ipa: a[12], lv: a[13], sf: a[14], g: a[15], src: a[16], t: a[17], h: a[18], v: a[19], alt: a[20] }; w.word = [w.w, w.p, w.vi, w.s]; (WL[w.lv] = WL[w.lv] || []).push(w); }); }
  return WL[t] || [];
}
const ACC = { uk: 'British', us: 'American', au: 'Australian', nz: 'New Zealand', ie: 'Irish', sc: 'Scottish', in: 'Indian', za: 'South African', ca: 'Canadian', wa: 'Welsh', no: 'Northern English', co: 'British', am: 'American', e: 'American' };
const acc = v => ACC[String(v || '').replace(/\d+$/, '')] || '';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), RX = w => new RegExp('(?<![\\w-])' + esc(w) + '(?![\\w-])');
const swap = (s, a, b) => s.replace(RX(a), () => b);
const why = w => w.er[4] + ' **' + w.w + '**: ' + w.vi + '.';
const strip = x => x.replace(/^[^A-Za-z0-9À-ỹ']+|[^A-Za-z0-9À-ỹ']+$/g, '');
const TOP = { travel: 'Du lịch, đi lại', life: 'Đời sống', health: 'Sức khoẻ', env: 'Môi trường', food: 'Ăn uống', work: 'Công việc', money: 'Tiền bạc', city: 'Thành phố', edu: 'Học hành', mind: 'Cảm xúc, suy nghĩ', soc: 'Xã hội', art: 'Nghệ thuật', tech: 'Công nghệ', crime: 'Pháp luật', sci: 'Khoa học' };
const topics = L => { const c = {}; L.forEach(w => c[w.tp] = (c[w.tp] || 0) + 1); return Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 2).map(k => TOP[k]).join(' · '); };

const M = {};
/* ===== S · Đoàn tàu câu: toa thừa chính là lỗi hay gặp ===== */
M.S = { y: 'train', m: 5, make(t, n, r, e){
  const d = deck('S' + t, words(t), 8, n); e.vi = topics(d.L); e.tip = 'Toa thừa là **lỗi hay gặp**. Mỗi câu có một từ mới của mức này.';
  e.i = d.L.map(w => {
    let c = w.c.slice(); const k = c.findIndex(z => RX(w.er[1]).test(z)), bad = j => k >= 0 ? swap(c[k], w.er[1], w.er[j]) : w.er[j];
    const x = [bad(0)]; if(t > 1) x.push(bad(2)); if(t > 3) x.push(bad(3));
    /* vòng sau: cắt nhỏ toa để khó hơn */
    if(d.cy){ const o = []; c.forEach(z => { const a = z.split(' '); if(a.length > 2 && c.length + o.length < 9){ const h = Math.ceil(a.length / 2); o.push(a.slice(0, h).join(' '), a.slice(h).join(' ')); } else o.push(z); }); c = o; }
    const it = { vi: w.sv, c: c, x: [...new Set(x)].filter(z => !c.includes(z)), w: why(w), word: w.word, src: w.src, t: w.t }; if(w.alt && !d.cy) it.alt = [w.alt]; return it; }); } };

/* ===== W · Nghe rồi ghép: chữ bẫy nghe na ná ===== */
const NEAR = { a: 'the', the: 'a', an: 'and', and: 'an', is: 'was', was: 'is', are: 'were', were: 'are', in: 'on', on: 'in', at: 'and', to: 'too', of: 'have', for: 'from', from: 'for', their: 'there', there: 'their', this: 'these', these: 'this', his: 'this', he: 'she', she: 'he', it: 'its', her: 'their', our: 'are', will: 'well', can: "can't", than: 'then', then: 'than', live: 'leave', work: 'walk', walk: 'work', has: 'is', had: 'has', have: 'had', as: 'has', but: 'by', so: 'saw', we: "we've", you: "you're", they: "they're", i: "I'll", my: 'may', no: 'not', not: 'no', more: 'most', most: 'more', when: 'where', where: 'when', by: 'buy', be: 'been', do: 'did', did: 'do', if: 'it', every: 'very', very: 'every', that: 'the', with: 'without', before: 'after', after: 'before', some: 'same', all: 'old', one: 'when', two: 'to', bus: 'boss', only: 'lonely', during: 'doing', about: 'above', until: 'and till', new: 'knew' };
M.W = { y: 'chain', m: 5, make(t, n, r, e){
  const d = deckT('W' + t, words(t).filter(w => w.src), 7, n, w => w.src); e.vi = 'Câu có từ ' + ['', 'dễ', 'vừa', 'khó', 'band 8'][t] + ', nhiều giọng khác nhau'; e.tip = 'Mỗi câu một giọng: Anh, Mỹ, Úc, Scotland, Ấn Độ… Nghe **cả cụm**, đừng nghe từng chữ.';
  e.i = d.L.map(w => {
    const c = w.s.split(' ').map(strip).map((z, i) => i || /^(I|I'.+|London|Vietnam's)$/.test(z) ? z : z[0].toLowerCase() + z.slice(1)), low = c.map(z => z.toLowerCase()), x = [];
    const add = z => { if(z && !/ /.test(z) && !low.includes(z.toLowerCase()) && !x.some(q => q.toLowerCase() === z.toLowerCase()) && x.length < t + 1) x.push(z); };
    add(w.fk[0]); add(w.er[d.cy % 2 ? 2 : 0]); mix(r, low).forEach(z => add(NEAR[z])); add(w.er[3]);
    return { src: w.src, t: w.t, c: c, x: x, f: w.s, w: '**' + w.w + '**: ' + w.vi + '.', vi: acc(w.v) + ' voice', word: w.word }; }); } };

/* ===== H · Thợ săn lỗi: vở của một bạn, có câu đúng xen vào ===== */
const WHO = ['Minh', 'Lan', 'Huy', 'Thảo', 'Khoa', 'Vy', 'Nam', 'Trang', 'Bảo', 'Linh', 'Phúc', 'Quỳnh', 'Đức', 'My', 'Tuấn', 'Ngân'];
M.H = { y: 'hunt', m: 5, make(t, n, r, e){
  const m = t < 3 ? 7 : 9, ok = t < 3 ? 1 : 2, d = deck('H' + t, words(t), m, n), clean = new Set(mix(r, d.L.map((_, i) => i)).slice(0, ok)), nm = one(r, WHO); e.vi = 'Vở của ' + nm + ' · ' + topics(d.L); e.tip = 'Có **' + ok + ' câu đúng hoàn toàn**. Đọc kỹ rồi mới bấm.';
  e.i = [{ h: nm + '’s notebook, page ' + n, p: d.L.map((w, i) => clean.has(i) ? w.s : swap(w.s, w.er[1], '{' + w.er.slice(0, 4).concat(why(w)).join('|') + '}')) }]; } };

/* ===== C · Hứng từ: nhiều kiểu rổ thay phiên ===== */
const RO = { gt: ['Giới từ nào?', 'Từ này đi với **giới từ** nào? Học cả cụm, đừng học từng chữ.'], dv: ['Đi với động từ nào?', 'Tiếng Anh có cặp cố định: **make** a mistake, không phải do a mistake.'], dn: ['Nói cách khác', 'Bỏ từ vào rổ **cùng nghĩa**. Đây là vốn từ để paraphrase.'], dd: ['Đổi thành danh từ', 'Thêm đuôi nào để thành **danh từ**?'], pd: ['Tiền tố nào?', 'Thêm tiền tố nào vào đầu để đổi nghĩa?'], po: ['Loại từ', 'Danh từ, động từ hay tính từ? Nhìn **đuôi** của từ.'], tn: ['Khen hay chê?', 'Từ này mang nghĩa **tốt** hay **xấu**?'] };
const KIND = ['gt', 'dn', 'dv', 'po', 'dd', 'gt', 'dn', 'tn', 'dv', 'pd'], NOUNVERB = 'delay order return rent share save taste drop repair promise cough benefit damage experience influence lack process source support trend waste decrease approach transport produce volunteer surge decline highlight trigger advocate implement harness lament foster stem curb overhaul exploit barrier patient expert guest late empty tidy commute schedule device'.split(' ');
M.C = { y: 'catch', m: 4, make(t, n, r, e){
  let k = KIND[(n - 1) % KIND.length]; const cy = Math.floor((n - 1) / KIND.length), P = RO[k]; e.vi = P[0]; e.tip = P[1];
  if(k === 'po'){ const L = words(t).filter(w => /^(n|v|adj)$/.test(w.p) && !NOUNVERB.includes(w.w)), q = { n: 0, v: 1, adj: 2 }; e.b = ['Noun (danh từ)', 'Verb (động từ)', 'Adjective (tính từ)']; e.i = []; [0, 1, 2].forEach(z => mix(rng('po' + t + z + (cy >> 1)), L.filter(w => q[w.p] === z)).slice((cy & 1) * 5, (cy & 1) * 5 + 5).forEach(w => e.i.push({ t: w.w, a: z, w: '**' + w.w + '** /' + w.ipa + '/ ' + w.vi, word: w.word }))); return; }
  if(k === 'tn'){ const L = words(t).filter(w => w.tn !== '0' && /^(adj|v|n)$/.test(w.p) && w.p === 'adj'); e.b = ['Good (nghĩa tốt)', 'Bad (nghĩa xấu)']; e.i = []; ['+', '-'].forEach((z, a) => mix(rng('tn' + t + z + cy), L.filter(w => w.tn === z)).slice(0, 7).forEach(w => e.i.push({ t: w.w, a: a, w: '**' + w.w + '** ' + w.vi, word: w.word }))); if(e.i.filter(z => z.a === 0).length >= 4 && e.i.filter(z => z.a === 1).length >= 4) return; k = 'gt'; e.vi = RO.gt[0]; e.tip = RO.gt[1]; }
  const G = mix(rng('ro' + k + t + n), window.I8_BANK.ro[k][t]).slice(0, 4), max = G.length > 3 ? 4 : 5; e.b = G.map(g => g[0]); e.i = [];
  G.forEach((g, a) => mix(r, g[1]).slice(0, max).forEach(([x, z]) => e.i.push(k === 'dn' ? { t: x, a: a, w: '**' + x + '** gần nghĩa với **' + g[0] + '**' } : k === 'dd' || k === 'pd' ? { t: x, a: a, w: x + ' → **' + z + '**' } : { t: x, a: a, w: x.replace('___', '**' + g[0] + '**') + ': ' + z }))); } };

/* ===== P · Cặp đồng nghĩa: bốn kiểu ghép thay phiên, không để hai từ gần nghĩa chung một bàn ===== */
function calm(L, m, r){ const out = [], rest = []; mix(r, L).forEach(w => { const clash = out.length % m && out.slice(Math.floor(out.length / m) * m).some(q => near(q, w)); clash || out.length >= 1e3 ? rest.push(w) : out.push(w); }); return out.concat(rest); }
const near = (a, b) => a.w !== b.w && (a.g && a.g === b.g || a.sy === b.sy || a.sy === b.w || b.sy === a.w || a.vi === b.vi);
const PM = [['Từ và từ dễ hơn', w => w.sy], ['Từ và nghĩa tiếng Việt', w => w.vi], ['Từ và định nghĩa', w => w.d.length < 46 ? w.d : w.sy], ['Điền vào cụm từ', w => { const c = swap(w.co, w.sf && RX(w.sf).test(w.co) ? w.sf : w.w, '___'); return c === w.co ? w.sy : c; }]];
M.P = { y: 'twins', m: 4, make(t, n, r, e){
  const L = words(t), c = Math.floor(L.length / 12), cy = Math.floor((n - 1) / c), mo = PM[(n - 1 + cy) % 4], A = calm(L, 6, rng('P' + t + '#' + cy)), at = (n - 1) % c * 12; e.vi = mo[0]; e.tip = 'Đề IELTS không lặp lại chữ trong bài: họ **đổi lời**. Thuộc cặp này là nhận ra ngay.'; let S = A.slice(at, at + 12);
  /* hai bàn, mỗi bàn 6 cặp: gặp cặp dễ lẫn thì thay bằng từ khác */
  for(let b = 0; b < 12; b += 6) for(let i = b; i < b + 6; i++) for(let k = 0; k < 60 && S.slice(b, i).some(q => near(q, S[i]) || mo[1](q) === mo[1](S[i])); k++){ const z = L[ri(r, L.length)]; if(!S.includes(z)) S[i] = z; }
  e.i = S.map(w => ({ a: w.w, b: mo[1](w), vi: w.vi, wd: w.w, word: w.word })); } };

/* ===== Q · Ba gợi ý ===== */
const hole = w => w.sf.toLowerCase() === w.w ? swap(w.s, w.sf, '_____') : swap(w.co, w.w, '_____');
M.Q = { y: 'clues', m: 5, make(t, n, r, e){ const d = deck('Q' + t, words(t).filter(w => w.w.length < 13), 6, n); e.vi = topics(d.L); e.tip = 'Gợi ý 1 là định nghĩa. Nhớ ra ngay thì được **3 sao**.'; e.i = d.L.map(w => ({ a: w.w, p: w.p, vi: w.vi, c: [cap(w.d) + '.', hole(w), 'Nearly the same as “' + w.sy + '”. It starts with ' + w.w[0].toUpperCase() + '.'], e: w.s })); } };
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ===== X · Ô chữ: máy tự xếp ===== */
function grid(L, r, want){
  let best = null; for(let k = 0; k < 40; k++){ const C = {}, P = [], key = (y, x) => y + ',' + x, Z = { y0: 0, x0: 0, y1: 0, x1: 0 }, put = (w, y, x, d) => { [...w.w].forEach((ch, i) => { C[key(y + (d ? i : 0), x + (d ? 0 : i))] = ch; }); P.push({ w: w, y: y, x: x, d: d }); Z.y0 = Math.min(Z.y0, y); Z.x0 = Math.min(Z.x0, x); Z.y1 = Math.max(Z.y1, y + (d ? w.w.length - 1 : 0)); Z.x1 = Math.max(Z.x1, x + (d ? 0 : w.w.length - 1)); };
    const fit = (w, y, x, d) => { let hit = 0; const n = w.w.length, at = (i, o) => C[key(y + (d ? i : o), x + (d ? o : i))]; if(at(-1, 0) || at(n, 0)) return 0; for(let i = 0; i < n; i++){ const c = at(i, 0); if(c){ if(c !== w.w[i]) return 0; hit++; } else if(at(i, 1) || at(i, -1)) return 0; } const H = Math.max(Z.y1, y + (d ? n - 1 : 0)) - Math.min(Z.y0, y) + 1, V = Math.max(Z.x1, x + (d ? 0 : n - 1)) - Math.min(Z.x0, x) + 1; if(H > 12 || V > 12) return 0; return hit === n ? 0 : hit * 10 - H - V; };
    const A = mix(r, L); put(A[0], 0, 0, ri(r, 2)); for(let g = 0; g < 2; g++) for(const w of A){ if(P.length >= want) break; if(P.some(p => p.w === w)) continue; let b = null; for(const p of P) for(let i = 0; i < p.w.w.length; i++) for(let j = 0; j < w.w.length; j++){ if(p.w.w[i] !== w.w[j]) continue; const d = p.d ? 0 : 1, y = p.d ? p.y + i : p.y - j, x = p.d ? p.x - j : p.x + i, s = fit(w, y, x, d); if(s && (!b || s > b.s)) b = { s: s, y: y, x: x, d: d }; } if(b) put(w, b.y, b.x, b.d); }
    const sc = P.length * 100 - (Z.y1 - Z.y0) - (Z.x1 - Z.x0); if(!best || sc > best.sc) best = { sc: sc, P: P.map(p => ({ w: p.w, r: p.y - Z.y0, c: p.x - Z.x0, d: p.d })) }; if(best.P.length >= want && k > 11) break; }
  const N = {}; let no = 0; best.P.sort((a, b) => a.r - b.r || a.c - b.c).forEach(p => { const k = p.r + ',' + p.c; if(!N[k]) N[k] = ++no; p.no = N[k]; }); return best.P;
}
M.X = { y: 'cross', m: 7, make(t, n, r, e){ const d = deck('X' + t, words(t).filter(w => w.w.length < 12), 13, n), P = grid(d.L, r, 9); e.vi = topics(d.L); e.tip = 'Số trong ngoặc là số chữ cái. Chữ nào chung ô thì giúp được từ kia.'; e.i = P.map(p => ({ a: p.w.w, p: p.w.p, vi: p.w.vi, q: d.cy % 2 ? cap(p.w.d) : hole(p.w).indexOf('___') >= 0 ? hole(p.w).replace('_____', '___') : cap(p.w.d), r: p.r, c: p.c, d: p.d, no: p.no })); } };

/* ===== O · Nghe bắt chữ sai: năm người nói năm câu ===== */
M.O = { y: 'spot', m: 5, make(t, n, r, e){
  const G = {}; words(t).filter(w => w.src).forEach(w => (G[w.src] = G[w.src] || []).push(w)); Object.values(G).forEach(L => L.sort((a, b) => a.t[0] - b.t[0])); const A = []; Object.keys(G).sort().forEach(s => { for(let i = 0; i + 5 <= G[s].length; i += 5) A.push([s, i]); });
  const c = Math.floor(A.length / 2), cy = Math.floor((n - 1) / c), S = mix(rng('O' + t + '#' + cy), A), k = (n - 1) % c * 2; e.vi = 'Mười người nói, tám chữ sai'; e.tip = 'Chữ sai thường là **danh từ, con số, ngày tháng**. Đọc trước một lượt rồi hãy bấm nghe.';
  e.i = [S[k], S[k + 1]].map(([s, i], q) => { const o = Math.min(cy % 3, G[s].length - 5 - i), L = G[s].slice(i + o, i + o + 5), skip = ri(r, 5); return { src: s, h: 'Speakers ' + (q * 5 + 1) + ' to ' + (q * 5 + 5), n: 4, T: L.map((w, j) => ({ w: String(q * 5 + j + 1), s: j === skip ? w.s : swap(w.s, w.fk[1], '{' + w.fk[0] + '|' + w.fk[1] + '}'), f: w.s, t: w.t })) }; }); } };

/* ===== F · Đọc chớp: bài viết riêng, xen với các mẩu ghép từ kho từ ===== */
M.F = { y: 'flash', m: 4, make(t, n, r, e){
  const T = window.I8_BANK.ch.filter(c => c[0] === t), half = n % 2 === 1, i = (n - 1) >> 1;
  if(half && i < T.length){ const c = mix(rng('F' + t), T)[i]; e.nm = c[1]; e.vi = c[2]; e.tx = c[3]; e.tip = 'Đọc theo cụm. Chữ lạ thì **bỏ qua**, bắt ý chính trước.'; e.i = c[4].map(q => { const o = mix(r, q.slice(1, 4)); return { q: q[0], o: o, a: o.indexOf(q[1]), ev: q[4], w: q[5] }; }); return; }
  /* năm câu cùng mức, hỏi nghĩa của từ và hỏi chi tiết */
  const d = deck('Fk' + t, words(t), 5, half ? n - T.length : i + 1), L = d.L, all = words(t); e.vi = 'Năm câu, năm từ mới'; e.tip = 'Vừa nhớ **chi tiết**, vừa đoán **nghĩa của từ mới** trong câu.'; e.tx = L.map(w => w.s).join(' ');
  e.i = L.map((w, k) => { if(k % 2){ const ok = r() < .5, s = ok ? w.s : swap(w.s, w.fk[1], w.fk[0]); return { q: 'True or false? “' + s.replace(/[.!?]$/, '') + '”', o: ['True', 'False'], a: ok ? 0 : 1, ev: w.s, w: '**' + w.w + '**: ' + w.vi }; } const x = [...new Set(mix(r, all.filter(z => z.p === w.p && z !== w && !near(z, w) && z.sy !== w.sy)).map(z => z.sy))].slice(0, 2), o = mix(r, [w.sy, ...x]); return { q: 'What does “' + w.sf.toLowerCase() + '” mean?', o: o, a: o.indexOf(w.sy), ev: w.s, w: '**' + w.w + '**: ' + w.vi }; }); } };

/* ===== G · Vẽ theo lời: máy đặt số rồi tả bằng từ của từng mức ===== */
const AX = [['1990', '1995', '2000', '2005', '2010', '2015'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['8 am', '10 am', 'noon', '2 pm', '4 pm', '6 pm'], ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], ['2019', '2020', '2021', '2022', '2023', '2024']];
const SUB = [['Visitors to a small museum', 'the number of visitors', 'visitors a day', 100, 10], ['Ice creams sold on a beach', 'ice cream sales', 'ice creams', 200, 20], ['Books borrowed from a village library', 'the number of books borrowed', 'books', 100, 10], ['Bicycles repaired at one shop', 'the number of repairs', 'bicycles', 50, 5], ['Students in a cooking club', 'the number of members', 'students', 60, 5], ['Cars using an old bridge', 'traffic on the bridge', 'cars an hour', 200, 20], ['Water used by a hotel', 'water consumption', 'litres a guest', 200, 20], ['Homes with solar panels in one town', 'the share of homes with solar panels', '% of homes', 100, 10], ['Emails received by an office', 'the number of emails', 'emails a day', 100, 10], ['Tickets sold for a jazz festival', 'ticket sales', 'hundreds of tickets', 50, 5], ['Bears seen in a national park', 'the number of bears seen', 'bears', 40, 4], ['Price of a kilo of coffee beans', 'the price of coffee', 'dollars', 40, 4]];
const PAIR = [['Two cafés on the same street', 'customers an hour', 100, 10, ['Café Luna', 'the Tea Room']], ['Fish and meat eaten in one town', 'grams a day', 100, 10, ['fish consumption', 'meat consumption']], ['Print and online newspapers', 'thousands of readers', 100, 10, ['the print edition', 'the website']], ['Bus and bike trips to one school', '% of students', 100, 10, ['bus travel', 'bike travel']], ['Two rival video games', 'thousands of players', 200, 20, ['Dragon Farm', 'Moon Racer']], ['Tourists in two seaside towns', 'thousands of tourists', 50, 5, ['Port Bay', 'Sandhill']]];
/* mỗi cách tả: nhận mức đang có, trả về [số mới, lời, nghĩa] hoặc null nếu không hợp */
const SAY = {
  1: [(v, c) => c.up && [c.up, ['went up to **' + c.up + '**', 'rose to **' + c.up + '**', 'climbed to **' + c.up + '**'], 'tăng lên ' + c.up], (v, c) => c.dn != null && [c.dn, ['went down to **' + c.dn + '**', 'fell to **' + c.dn + '**', 'dropped to **' + c.dn + '**'], 'giảm xuống ' + c.dn], v => [v, ['**stayed the same**', '**did not change**'], 'không đổi']],
  2: [(v, c) => c.up && [c.up, ['**rose by ' + (c.up - v) + '**', '**increased by ' + (c.up - v) + '**', '**grew by ' + (c.up - v) + '**'], 'tăng thêm ' + (c.up - v)], (v, c) => c.dn != null && [c.dn, ['**fell by ' + (v - c.dn) + '**', '**decreased by ' + (v - c.dn) + '**', '**dropped by ' + (v - c.dn) + '**'], 'giảm đi ' + (v - c.dn)], v => [v, ['**remained stable**', '**stayed at the same level**'], 'giữ nguyên'], v => v && [v * 2, ['**doubled**'], 'gấp đôi'], v => v && [v / 2, ['**fell by half**', '**halved**'], 'giảm một nửa']],
  3: [(v, c) => c.up && [c.up, ['**climbed by a further ' + (c.up - v) + '**', '**gained ' + (c.up - v) + '**'], 'tăng thêm ' + (c.up - v)], (v, c) => c.dn != null && [c.dn, ['**dipped by ' + (v - c.dn) + '**', '**declined by ' + (v - c.dn) + '**'], 'giảm ' + (v - c.dn)], v => [v, ['**levelled off**', '**showed no significant change**'], 'chững lại, không đổi'], v => v && [v * 2, ['**was twice as high**', '**doubled**'], 'gấp đôi'], v => v && [v * 3, ['**tripled**'], 'gấp ba'], v => v && [v / 2, ['**was half the previous figure**', '**halved**'], 'bằng một nửa kỳ trước'], (v, c) => c.k > 1 && c.v0 !== v && [c.v0, ['**returned to the ' + c.x0 + ' figure**', '**recovered to its ' + c.x0 + ' level**'], 'trở lại mức của ' + c.x0], (v, c) => c.max && c.max !== v && c.max > v && [c.max + c.st, ['**reached a new peak, ' + c.st + ' above the previous one**'], 'lập đỉnh mới, cao hơn đỉnh cũ ' + c.st]],
  4: [(v, c) => c.up && [c.up, ['**edged up by ' + (c.up - v) + '**', '**saw a rise of ' + (c.up - v) + '**'], 'nhích lên ' + (c.up - v)], (v, c) => c.dn != null && [c.dn, ['**shed ' + (v - c.dn) + '**', '**slipped by ' + (v - c.dn) + '**'], 'mất ' + (v - c.dn)], v => [v, ['**plateaued**', '**stagnated**'], 'đứng yên'], v => v && [v * 3, ['**underwent a threefold increase**'], 'tăng gấp ba'], v => v && [v * 2, ['**experienced a twofold rise**'], 'tăng gấp đôi'], v => v && [v / 4, ['**plummeted by three quarters**'], 'rơi mất ba phần tư, còn một phần tư'], v => v && [v / 3, ['**was slashed by two thirds**', '**dwindled to a third of the previous figure**'], 'còn một phần ba'], v => v && [v / 2, ['**was cut in half**'], 'còn một nửa'], (v, c) => c.k > 1 && c.v0 !== v && [c.v0, ['**reverted to the ' + c.x0 + ' figure**', c.v0 > v ? '**recouped all the ground lost since ' + c.x0 + '**' : '**relinquished every gain made since ' + c.x0 + '**'], 'về lại đúng mức của ' + c.x0], (v, c) => c.max > v && [c.max - c.st, ['**came within ' + c.st + ' of its earlier peak**'], 'chỉ thấp hơn đỉnh cũ ' + c.st]]
};
/* vẽ thử nhiều lần, lấy đường nhấp nhô nhất */
function series(r, t, X, max, st){ let b = null, bs = -1; for(let k = 0; k < 30; k++){ const z = walk(r, t, X, max, st), u = new Set(z.v).size, f = z.v.filter((v, i) => i && v === z.v[i - 1]).length, q = u * 10 - (f > 1 ? f * 12 : 0); if(q > bs){ bs = q; b = z; } if(u >= X.length - 1 && f < 2) break; } return b; }
function walk(r, t, X, max, st){
  const n = X.length, U = max / st; let v = st * (2 + ri(r, Math.max(2, Math.floor(U * .4)))); const V = [v], T = [], W = []; let last = -1;
  for(let k = 1; k < n; k++){ const c = { k: k, v0: V[0], x0: xn(X[0]).replace(/^(in|on|at) /, ''), st: st, max: Math.max(...V) }, up = v + st * (1 + ri(r, 4)), dn = v - st * (1 + ri(r, 4)); c.up = up <= max ? up : 0; c.dn = dn >= 0 && dn > 0 ? dn : null; let o = null; const S = SAY[t]; for(let g = 0; g < 60 && !o; g++){ const j = g < 40 && t > 1 && r() < .55 ? 2 + ri(r, S.length - 2) : ri(r, S.length); if(j === last && g < 50) continue; const z = S[j](v, c); if(!z || z[0] < st || z[0] > max || Math.abs(z[0] / st - Math.round(z[0] / st)) > 1e-9 || (j === 2 && V.length > 1 && V[V.length - 1] === V[V.length - 2])) continue; o = z; last = j; } if(!o) o = [v, ['**stayed the same**'], 'không đổi']; v = o[0]; V.push(v); T.push(one(r, o[1])); W.push(X[k] + ': ' + o[2] + ' → ' + v); }
  return { v: V, t: T, w: W };
}
const XN = { Mon: 'on Monday', Tue: 'on Tuesday', Wed: 'on Wednesday', Thu: 'on Thursday', Fri: 'on Friday', Sat: 'on Saturday', Jan: 'in January', Feb: 'in February', Mar: 'in March', Apr: 'in April', May: 'in May', Jun: 'in June', noon: 'at noon' };
const xn = x => XN[x] || (/am|pm/.test(x) ? 'at ' + x : /^Week/.test(x) ? 'in w' + x.slice(1) : 'in ' + x);
/* một đường: câu mở đầu cho sẵn số, mỗi mốc sau là một câu */
function tell(nm, z, X, r, bold){ const go = [(bold ? (bold > 1 ? 'As for **' + nm + '**, it' : '**' + cap(nm) + '**') : cap(nm)) + ' started at **' + z.v[0] + '** ' + xn(X[0]) + '.']; z.t.forEach((x, k) => { const w = xn(X[k + 1]), it = k % 3 === 1 ? 'the figure' : 'it'; go.push(k % 2 && r() < .6 ? 'Then, ' + w + ', ' + it + ' ' + x + '.' : cap(w) + ', ' + it + ' ' + x + '.'); }); return go.join(' '); }
M.G = { y: 'line', m: 6, make(t, n, r, e){
  const two = t > 2, src = two ? PAIR : SUB, cnt = two ? 2 : 3, c = src.length / cnt, A = mix(rng('G' + t + '#' + Math.floor((n - 1) / c)), src), off = (n - 1) % c * cnt; e.vi = two ? 'Hai đường, lời tả khó' : 'Ba biểu đồ'; e.tip = t === 1 ? '**to** là tới mức đó. Kéo chấm tới đúng số.' : t === 2 ? '**by** là thêm hoặc bớt, **to** là tới. Khác nhau hoàn toàn.' : t === 3 ? 'Tính ra nháp: **half**, **twice**, **a further**…' : 'Hiểu sai một chữ là lệch cả đường. Tính từng chặng.';
  e.i = A.slice(off, off + cnt).map(p => { const X = one(r, AX).slice(0, t === 1 ? 5 : 6), max = two ? p[2] : p[3], st = two ? p[3] : p[4], N = two ? p[4] : [p[1]], u = two ? p[1] : p[2], S = N.map(nm => ({ nm: nm, z: series(r, t, X, max, st) }));
    return { t: p[0] + ' (' + u + ')', d: S.map((s, i) => tell(s.nm, s.z, X, r, two ? i + 1 : 0)).join(' '), x: X, max: max, step: st, grid: st * 2, u: u, s: S.map(s => ({ n: cap(s.nm), v: s.z.v, g: [0] })), w: S.map(s => (two ? cap(s.nm) + ': ' : '') + s.z.w.join(' · ')).join(' | ') }; }); } };

/* ===== J · Đáp lại cho hợp ===== */
M.J = { y: 'reply', m: 3, nghe: 1, make(t, n, r, e){ const L = window.I8_NGHE.dap[t], d = deck('J' + t, L, 7, n); e.vi = 'Bảy câu, bảy giọng'; e.tip = 'Đáp **đúng ý và đúng phép lịch sự**, đừng chỉ bắt được một chữ quen.'; e.i = d.L.map(x => { return { src: x.src, t: x.t, s: x.s, who: acc(x.v) + ' voice', o: x.o, w: x.w, t2: x.t2 }; }); } };

/* ===== v · Chạy bền từ vựng: 8 từ một màn, mỗi từ hỏi hai kiểu ===== */
const opt = (r, a, L) => { const o = mix(r, [a].concat([...new Set(L)].filter(z => z !== a).slice(0, 3))); return [o, o.indexOf(a)]; };
M.v = { y: 'sprint', m: 5, make(t, n, r, e){
  const all = words(t).filter(w => w.src && w.h.length), d = deckT('v' + t, all, 8, n, w => w.src), at = {}; words(t).forEach((w, i) => at[w.w] = i); e.vi = 'Tám từ mới · ' + topics(d.L); e.tip = 'Đọc to theo loa ngay lúc xem thẻ. **Miệng nhớ giúp đầu**.';
  e.i = d.L.map((w, k) => { const far = mix(r, words(t).filter(z => z !== w && !near(z, w))), sp = far.filter(z => z.p === w.p), base = w.sf.toLowerCase() === w.w, x = { i: at[w.w], w: w.w, p: w.p, vi: w.vi, d: cap(w.d), co: w.co, s: w.s, sv: w.sv, sf: w.sf, ipa: w.ipa, src: w.src, t: w.t, hs: 'w' + t, h: w.h, word: w.word };
    [x.oV, x.aV] = opt(r, w.vi, far.map(z => z.vi)); [x.oW, x.aW] = opt(r, w.w, sp.map(z => z.w)); [x.oS, x.aS] = opt(r, w.sf, sp.map(z => w.sf[0] === w.sf[0].toUpperCase() && w.sf !== w.w ? cap(z.w) : z.w)); x.q1 = (k + n) % 2 ? 'def' : 'hear'; x.q2 = base && (k + n) % 3 ? 'gap' : 'spell'; return x; }); } };

/* ===== các trò nghe: đề ở js/nghe-data.js ===== */
const N = () => window.I8_NGHE;
M.n = { y: 'num', m: 4, nghe: 1, make(t, n, r, e){ const d = deckT('n' + t, N().so[t], 8, n, x => x.src); e.vi = ['', 'Số đếm, ngày tháng, số điện thoại', 'Giờ đổi, năm, đánh vần tên', 'Mã số, phần trăm, họ khó', 'Vừa nghe vừa tính'][t]; e.tip = ['', '**-teen** nhấn đuôi, **-ty** nhấn đầu: fifTEEN, FIFty.', 'Nghe **but now**, **instead** là biết sắp đổi số.', '**double**, **treble**, **oh** rất hay gặp trong Part 1.', 'Có câu phải **cộng, trừ** rồi mới ra đáp án. Viết ra nháp.'][t]; e.i = d.L.map(x => ({ q: x.q, a: x.a, w: x.w, f: x.f, src: x.src, t: x.t, v: acc(x.v) + ' voice' })); } };
M.k = { y: 'mind', m: 5, nghe: 1, make(t, n, r, e){ const d = deckT('k' + t, N().doiy[t], 5, n, x => x.src); e.vi = 'Năm đoạn hội thoại'; e.tip = 'Đây là bẫy số một của IELTS Listening: **đáp án nghe trước thường sai**. Đợi hai người chốt.'; e.i = d.L.map(x => { const o = mix(r, x.o); return { q: x.q, o: o, a: o.indexOf(x.o[0]), w: x.w, src: x.src, T: x.T }; }); } };
M.r = { y: 'radio', m: 6, nghe: 1, make(t, n, r, e){ const L = N().dai[t], d = deck('r' + t, L, 4, n), S = d.L, cy = d.cy; e.vi = 'Bốn đài, bốn câu hỏi'; e.tip = 'Nghe vài giây là biết đài nói về gì. Không đúng thì **vặn tiếp**, đừng nghe hết.'; e.st = S.map(x => ({ st: x.st, h: x.h, src: x.src, T: x.T })); e.i = mix(r, S.map((x, s) => { const q = x.Q[cy % x.Q.length], o = mix(r, q.o); return { s: s, q: q.q, o: o, a: o.indexOf(q.o[0]), w: q.w }; })); } };
M.m = { y: 'guide', m: 4, nghe: 1, make(t, n, r, e){ const K = Object.keys(N().bd), k = mix(rng('m' + t + '#' + Math.floor((n - 1) / K.length)), K)[(n - 1) % K.length], m = N().bd[k], P = mix(r, m.p.map((_, i) => i)), S = mix(r, Object.keys(m.s)).slice(0, t < 3 ? 6 : 7); e.map = { n: m.n, d: m.d, s: m.s }; e.src = 'bd-' + k; e.vi = m.vi + ' · ' + m.n; e.tip = ['', 'Nghe **next to, behind, between, opposite**.', 'Nghe **on your left**, **halfway between**, **the far side**.', 'Người ta tả bằng **vật bên cạnh**, không nói tên chỗ.', 'Nhiều từ khó, nhưng chỉ cần bắt được **một mốc** là ra.'][t]; e.i = S.map((c, i) => { const p = m.p[P[i]], v = i % 2 ? 'b' : 'a'; return { a: c, p: p[0], vi: p[1], e: p[2], t: m.t['p' + P[i] + v], t2: m.t[c + t], f: (v === 'a' ? cap(p[0]) + (/(toilets|tables|animals)$/.test(p[0]) ? ' are ' : ' is ') : 'You’ll find ' + p[0] + ' ') + m.f[c + t] }; }); } };

/* ===== N · Điện thoại ồn ào: mỗi cuộc gọi 8 chỗ trống, mỗi chỗ bốc một trong năm câu trả lời, ghép băng ngay trên máy ===== */
/* ghép: thêm từng khúc [a, b] của băng gốc vào băng mới, trả về chỗ bắt đầu và kết thúc trong băng mới */
const tapeOf = src => { const m = { src: src, P: [], dur: .35 }; m.add = (a, b, g) => { const t = m.dur, l = b - a + .06; m.P.push([Math.max(0, a - .03), b + .03, t]); m.dur = t + l + (g == null ? .3 : g); return [+(t + .03).toFixed(3), +(t + l - .03).toFixed(3)]; }; return m; };
function mixBuf(ctx, V, m){ const sr = V.sampleRate, O = ctx.createBuffer(1, Math.ceil((m.dur + .4) * sr), sr), d = O.getChannelData(0), s = V.getChannelData(0); m.P.forEach(([a, b, t]) => { const i = Math.max(0, Math.floor(a * sr)), x = s.subarray(i, Math.min(s.length, Math.floor(b * sr))); d.set(x, Math.floor(t * sr)); }); return O; }
M.N = { y: 'phone', m: 4, nghe: 1, make(t, n, r, e){
  const L = N().goi.filter(g => g.lv === t), g = L[(n - 1) % L.length], m = tapeOf('gd-' + g.id), T = []; let i = 0; const turn = (w, S) => { const o = []; S.forEach(([s, a, b], k) => { const q = m.add(a, b, k < S.length - 1 ? .24 : .55); T.push([w, s, q[0], q[1], i]); o.push(q); }); i++; return [o[0][0], o[o.length - 1][1]]; };
  /* mỗi chỗ trống đi hết năm câu trả lời rồi mới lặp */
  const k = Math.floor((n - 1) / L.length), pickV = (z, j) => z.V[mix(rng('N' + g.id + j + '#' + Math.floor(k / 5)), [0, 1, 2, 3, 4])[k % 5]];
  g.open.forEach(([w, S]) => turn(w, S)); e.i = g.s.map((z, j) => { turn('r', z.ask); const v = pickV(z, j), q = turn('c', v.T); return { q: z.q, a: v.a, w: v.w, t: q }; }); g.close.forEach(([w, S]) => turn(w, S)); const end = m.dur; e.A = g.ask.map(([a, b]) => { const x = m.add(a[1], a[2], .3), y = m.add(b[1], b[2], .5); return [x[0], y[0], y[1]]; });
  Object.assign(e, { q: 'Answer the phone and complete the notes. Write ONE WORD OR A NUMBER for each answer.', vi: g.vi, head: g.head, who: g.who, at: g.at, pic: g.pic, noise: g.noise, nd: g.noise === 'party' ? 32 : 30, ask: g.ask.map(([a]) => [a[0].split(/[,?]/)[0].replace(/^Sorry$/, 'Say it again?').replace(/^Could you speak up a little$/, 'Speak up?').replace(/^Sorry.*$/, 'Didn’t catch that'), a[0]]), L: { T: T, end: end }, mix: m }); e.sub = g.nm; } };

/* ===== B · Xếp phòng: sáu căn phòng, món và chỗ bốc ngẫu nhiên. Mức cao gọi món và chỉ chỗ bằng lời vòng, lại hay đổi ý ===== */
const WALL = { B01: ['above'], B02: ['fire', 'above'], B03: ['hook'], B04: ['above', 'hook'], B05: ['wallC'], B06: ['ceil'] }, FLOOR = { B01: ['cornerL', 'cornerR', 'front'], B02: ['cornerR', 'cornerS', 'behind', 'rug'], B03: ['floorF'], B04: ['corner', 'cornerB'], B05: ['doorL', 'doorR', 'corner'], B06: ['plat', 'window', 'floorD'] };
const HANG = 'clock picture wreath board guitar pan kite menu socks phones'.split(' '), HONLY = 'picture wreath board socks'.split(' '), BIG = 'tree tplant coat horse'.split(' '), PLU = 'candles biscuits gifts socks herbs books phones cakes news'.split(' ');
const ROOMS = { B01: ['Ella', 'phòng ngủ'], B02: ['Harry', 'nhà bà'], B03: ['Kate', 'bếp dùng chung'], B04: ['Ben', 'góc làm việc'], B05: ['Maria', 'quán cà phê'], B06: ['The guide', 'bảo tàng đồ chơi'] };
M.B = { y: 'room', m: 4, nghe: 1, make(t, n, r, e){
  const K = Object.keys(ROOMS), k = mix(rng('B' + t + '#' + Math.floor((n - 1) / 6)), K)[(n - 1) % 6], ph = N().ph[k], IT = N().it, FL = N().fill, S = Object.keys(ph.spots), m = tapeOf('ph-' + k), T = []; let i = 0; const say = (c, s, g) => { const q = m.add(ph.t[c][0], ph.t[c][1], g); T.push([i, s, q[0], q[1]]); return q; };
  const ok = (it, s) => { const w = WALL[k].includes(s); if(w && !HANG.includes(it) || s === 'ceil' && !/^(kite|wreath)$/.test(it)) return false; if(!w && HONLY.includes(it)) return false; if(it === 'rug') return s === 'front'; if(BIG.includes(it)) return FLOOR[k].includes(s); return true; };
  let A = null; for(let g = 0; g < 200 && !A; g++){ const L = mix(r, ph.items).slice(0, 7), used = [], o = []; for(const it of L){ const s = mix(r, S).find(z => !used.includes(z) && ok(it, z)); if(!s) break; used.push(s); o.push([it, s]); } if(o.length === 7) A = o; }
  const trap = new Set(mix(r, [1, 2, 3, 4, 5, 6]).slice(0, [0, 0, 1, 2, 3][t])), free = S.filter(z => !A.some(q => q[1] === z)), nm = it => IT[it][0].replace(/^the /, ''), hard = j => t > 3 || t === 3 && j % 2 === 0, hp = j => t > 2 || t === 2 && j % 2 === 1;
  say(n % 2 ? 'hi1' : 'hi2', FL[n % 2 ? 'hi1' : 'hi2'], .5); let no = 0;
  e.items = A.map(([it, s], j) => { i = j + 1; const h = hard(j), a = say((h ? 'h:' : 'a:') + it, (h ? (ph.items.indexOf(it) % 2 ? 'Now, ' : 'Next, ') + IT[it][1] : cap(IT[it][0])) + '.', .12); let was = ''; if(trap.has(j)){ const w = free.filter(z => ok(it, z)); if(w.length){ const z = one(r, w), H = hp(j); say((H ? 'd:' : 's:') + z, ph.spots[z][H ? 1 : 0], .3); const c = 'no' + (no++ % 3 + 1); say(c, FL[c], .25); was = 'Đổi ý: chỗ nói trước không tính. '; } } const H = hp(j), tx = ph.spots[s][H ? 1 : 0], b = say((H ? 'd:' : 's:') + s, tx, .6); return { k: it, n: nm(it), pl: PLU.includes(it) ? 1 : 0, sp: s, t: [a[0], b[1]], ph: tx.replace(/[.,]?( please)?\.$/, ''), w: IT[it][2] + (h ? ' (' + IT[it][1] + ')' : '') + '. ' + was + '“' + tx.replace(/\.$/, '') + '”' + (H ? ' là ' + ph.spots[s][0].replace(/,? please\.$/, '').replace(/\.$/, '').toLowerCase() : '') + '.' }; });
  i = 9; say('end', FL.end, .2); const nms = {}; S.forEach(z => nms[z] = ph.spots[z][0].replace(/,? please\.$/, '').replace(/\.$/, '')); Object.assign(e, { room: k, vi: 'Xếp ' + ROOMS[k][1], who: ROOMS[k][0], spots: nms, tray: mix(r, e.items.map(z => z.k)), L: { T: T, dur: m.dur }, mix: m }); e.i = e.items; } };

/* ---- cửa vào ---- */
const need = {}; function get(f, ok, base){ return ok() ? Promise.resolve() : need[f] || (need[f] = new Promise((y, n) => { const s = document.createElement('script'); s.src = base + 'js/' + f; s.onload = y; s.onerror = () => { delete need[f]; s.remove(); n(new Error(f)); }; document.head.appendChild(s); })); }
const parse = id => { const m = /^([A-Za-z])([1-4])-(\d{1,5})$/.exec(id); return m ? { k: m[1], t: +m[2], n: +m[3] } : null; };
window.I8_VT = {
  TIER: TIER, M: M, parse: parse, mix: mixBuf, has: k => !!M[k], acc: acc, words: words, kit: { rng: rng, ri: ri, one: one, mix: mix, deck: deck, deckT: deckT, near: near, swap: swap, RX: RX, cap: cap, why: why, topics: topics },
  id: (k, t, n) => k + t + '-' + n,
  load: (k, base) => Promise.all([get('word-bank.js', () => window.I8_BANK, base), M[k] && M[k].nghe ? get('nghe-data.js', () => window.I8_NGHE, base) : 0]),
  make(id){ const p = parse(id); if(!p || !M[p.k] || !p.n) return null; const g = M[p.k], T = TIER[p.t], e = { id: id, y: g.y, k: p.k, t: p.t, v: p.n, lv: p.t, nm: T.n + ' ' + p.n, vi: '', m: g.m, tip: '', i: [] }; g.make(p.t, p.n, rng(id), e); return e; }
};
})();
