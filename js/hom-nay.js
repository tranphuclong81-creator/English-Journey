/* ---------- Việc hôm nay: góc sáng chói báo học sinh nên làm gì, bấm là vào thẳng bài ----------
   Dòng đầu là bài Thầy giao trong tuần (nếu còn). Dưới đó mỗi ngày năm việc: Reading, Listening, Speaking, Writing, từ vựng, dẫn vào 100 bài và các trò chơi mãi. Máy ưu tiên dạng bài em hay sai, rồi tới bài mới đúng mức của em.
   Xong một việc thì việc đó được tích và luôn có gợi ý làm thêm, nên không bao giờ hết. Dấu tích nằm trong sổ XP (mã kd_tr, kd_tl, kd_ts, kd_tw, kd_tv; xong cả năm: kd_tall) nên đổi máy vẫn còn.
   Dùng số liệu có sẵn: I8_KHO (js/kho-app.js), I8_WEEKDATA (js/my-progress.js), I8_TRACKS (js/world-tracks.js), I8_LED (js/daily-tasks.js), sổ từ I8_WORDS. */
(function(){
'use strict';
var B = document.body, H = document.documentElement; if(!B || !window.CLS_AUTH) return;
function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
function btn(c, x, f){ var b = el('button', c, x); b.type = 'button'; if(f) b.addEventListener('click', f); return b; }
function p2(n){ return String(n).padStart(2, '0'); } function dk(d){ d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function dayOf(a){ try{ var d = a && a.toDate ? a.toDate() : new Date(a); return isNaN(d) ? '' : dk(d); }catch(e){ return ''; } }
function get(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } } function put(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function hash(s){ var h = 7; for(var i = 0; i < s.length; i++) h = Math.imul(h, 31) + s.charCodeAt(i) | 0; return h >>> 0; }
var own = false, me = 'x', XP1 = 5, XPALL = 20, PASS = .75;
var K = { r: ['Reading', '#1f7a5c', 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14'], l: ['Listening', '#c2571a', 'M4 13v5M4 14a8 8 0 0 1 16 0v4M4 13h3v7H4zM17 13h3v7h-3z'], s: ['Speaking', '#c02c5b', 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M6 11a6 6 0 0 0 12 0M12 17v4'], w: ['Writing', '#6a48c2', 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'], v: ['Từ vựng', '#1f66b0', 'M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5'] };
K.t = ['Bài Thầy giao', '#b3262e', 'M5 21V4M5 4h13l-3 4.500L18 13H5']; var FIVE = 'rlswv';
var ORD = { ielts: 'rlswv', gt: 'slvrw', g9: 'wvrls' };
/* trò nào luyện kỹ năng nào (mã trò trong js/kho-app.js) */
var GR = { r: 'FPQXC', l: 'kNWnOrmB', s: 'KUJTDYVMZ', w: 'SHGCE', v: 'vPQ' }, SKG = { f: 's', p: 'w', c: 'w', d: 's', a: 's', E: 'w', I: 'w', A: 'w', J: 's', C: 'w' };
function track(){ var w = window.I8_WORLD, g = window.I8_GATE; return w && w.track ? w.track() : window.I8_ZONE && I8_ZONE.get ? ({ gt: 'gt', g9: 'g9', communication: 'gt' }[I8_ZONE.get()] || 'ielts') : g ? g.id() : 'ielts'; }
function kho(){ return window.I8_KHO && I8_KHO.vnext ? I8_KHO : null; } function led(){ var L = window.I8_LED; return L && L.ready() ? L : null; }

/* ================= Đã làm gì hôm nay ================= */
var LS = function(){ return 'i8-hn-' + me; }, day = null;
function rec(){ var d = dk(); if(!day || day.d !== d){ day = get(LS()); if(!day || day.d !== d) day = { d: d, ok: {}, p: {} }; } return day; }
function keep(){ put(LS(), day); }
/* các bài trong tuần không báo qua sự kiện: đọc thẳng từ danh sách bài đã làm */
function fromWeek(){ var W = window.I8_WEEKDATA && I8_WEEKDATA(1), D = W && W.loaded && W.D, t = dk(), o = {}; if(!D) return o; (D.attempts || []).forEach(function(a){ if(dayOf(a.at) === t) o[/listen|dict/i.test(a.section || '') ? 'l' : 'r'] = 1; }); if((D.essays || []).some(function(a){ return dayOf(a.at) === t; })) o.w = 1; if((D.spsub || []).some(function(a){ return dayOf(a.at) === t; })) o.s = 1; if((D.vocabex || []).some(function(a){ return dayOf(a.at) === t; })) o.v = 1; return o; }
function state(){ var r = rec(), o = Object.assign({}, r.ok, fromWeek()), L = led(), n = 0; if(L){ var t = L.today(); L.rows().forEach(function(x){ if(x.day !== t) return; var c = String(x.code || ''), m = /^kd_t([rlswv])$/.exec(c); if(m) o[m[1]] = 1; if(/^k_|^kd_v\d/.test(c)) n++; }); } return { ok: o, n: n }; }
function mark(k){ if(!K[k] || k === 't') return; var r = rec(); if(!r.ok[k]){ r.ok[k] = 1; keep(); } later(); }
var pt = 0; function later(){ clearTimeout(pt); pt = setTimeout(sync, 160); }
/* trao thưởng: mỗi việc một lần trong ngày, xong cả năm thì thêm phần thưởng lớn */
function sync(){ var s = state(), L = led(); if(L){ var t = L.today(), have = {}; L.rows().forEach(function(x){ if(x.day === t) have[x.code] = 1; }); FIVE.split('').forEach(function(k){ if(s.ok[k] && !have['kd_t' + k]) L.award('kd_t' + k, XP1, {}, 'Việc hôm nay: ' + K[k][0]); }); if(FIVE.split('').every(function(k){ return s.ok[k]; }) && !have.kd_tall){ L.award('kd_tall', XPALL, {}, 'Xong cả 5 việc hôm nay'); cheer(); } } draw(); }
window.addEventListener('i8:sysact', function(e){ var d = e.detail || {}, g = d.id ? String(d.id)[0] : ''; if(d.k === 'kho'){ if(!d.pass) return later(); var q = kho(), en = q && q.ent && q.ent(d.id), k = en && !en.g ? (g === 'R' ? 'r' : 'l') : SKG[g] || Object.keys(GR).filter(function(z){ return z !== 'v' && GR[z].indexOf(g) >= 0; })[0] || (g === 'v' ? 'v' : ''); if(g === 'v') k = 'v'; mark(k); } else if(d.k === 'task') mark({ reading: 'r', listening: 'l', dictation: 'l', speaking: 's', writing: 'w', vocab: 'v' }[d.cat]); else if(d.k === 'wself') mark('w'); else if(d.k === 'vocabex' || d.k === 'review' && ++rvn >= 5) mark('v'); else if(d.k === 'practice' && (d.n | 0) >= 5 && /^[rl]$/.test(d.t || '')) mark(d.t); });
var rvn = 0; ['i8:xp', 'i8:award', 'i8:kho', 'i8:words', 'i8:kho-close', 'i8:zone'].forEach(function(k){ window.addEventListener(k, later); });
/* lồng tiếng xong, nói xong ở Nhà hàng hay Phố nói chuyện */
window.addEventListener('i8:his', function(){ mark('s'); });

/* ================= Em còn yếu chỗ nào ================= */
function weak(){ var q = kho(), P = q ? q.progress() : {}, by = {}; if(!q) return []; q.ex.forEach(function(e){ var p = P[e.id]; if(!p || !p.t || !p.n) return; var o = by[e.y] = by[e.y] || { y: e.y, k: e.id[0] === 'R' ? 'r' : 'l', f: 0, n: 0 }; o.f += p.f; o.n += p.n; }); return Object.keys(by).map(function(y){ return by[y]; }).filter(function(o){ return o.n >= 5 && o.f / o.n < PASS; }).sort(function(a, b){ return a.f / a.n - b.f / b.n; }); }
function tyName(y){ var q = kho(), t = q && q.ix.t[y]; return t ? t[1].replace(/^Part [\d, ]+: /, '') : y; }

/* ================= Chọn việc ================= */
/* giữ sẵn cả 12 tuần từ lúc mở trang: trang tuần gỡ các tuần khác ra khi đổi tuần */
var WK = {}; for(var i = 1; i <= 12; i++){ var z = document.getElementById('week' + i); if(z) WK[i] = z; }
/* bài trong tuần Thầy giao mà em chưa xong: tuần này trước, rồi hai tuần liền trước */
function weekTask(){
  var t = track(), T = window.I8_TRACKS && I8_TRACKS[t], cur = window.CLS_CUR_WEEK || 1;
  if(T){ var w = T.week(), Q = T.skills(w).filter(function(q){ return !q.ok; })[0]; return Q ? { ty: 'trk', t: Q.n, s: 'Tuần ' + w + (Q.s && Q.s !== Q.n ? ' · ' + Q.s : ''), why: '', w: w, el: Q.el } : null; }
  var F = window.I8_FU; if(!F) return null;
  for(var n = cur; n > 0 && n > cur - 3; n--){ var box = WK[n]; if(!box) continue; var D = [].slice.call(box.querySelectorAll('details.skill[id]')); for(var j = 0; j < D.length; j++){ var p = null, k = F.kind(D[j]), c = D[j].querySelector('.sk-cam'); if(k === 'writing' || k === 'speaking') continue; try{ p = F.prog(n, k); }catch(e){} if(p && p.d < p.n) return { ty: 'week', t: F.name[k] + ' tuần ' + n, s: [c ? c.textContent.trim() : '', p.n > 1 ? 'xong ' + p.d + '/' + p.n : ''].filter(Boolean).join(' · '), why: n === cur ? '' : 'Còn thiếu từ tuần ' + n, w: n, el: D[j] }; } }
  return null;
}
/* Writing: link Google Docs của tuần, nếu Thầy đã ghim và em chưa viết */
function docTask(){ var cur = window.CLS_CUR_WEEK || 1, F = window.I8_FU, u = window.I8_GDOCS && I8_GDOCS.url && I8_GDOCS.url(cur), p = null; if(!u || track() !== 'ielts') return null; try{ p = F.prog(cur, 'writing'); }catch(e){} return p && p.d >= p.n ? null : { ty: 'doc', t: 'Writing tuần ' + cur, s: 'Viết trên Google Docs, Thầy sửa ngay trong đó', why: '', w: cur, u: u }; }
function lvl(){ var q = kho(); return q ? q.lvOf('*') : 2; }
function exTask(e, why){ var q = kho(); return { ty: 'ex', id: e.id, t: tyName(e.y), s: e.id + ' · ' + e.nm + ' · ' + e.m + ' phút', why: why, lv: q.tier(e.id) }; }
/* trò chơi: lấy trò ít chơi nhất ở mức đang chọn, mỗi ngày khởi đầu ở một trò khác */
function gameTask(k, skip){
  var q = kho(); if(!q) return null; var t = lvl(), d = dk(), L = GR[k].split('').filter(function(g){ return q.gm[g] && (!skip || skip.indexOf(g) < 0); }).map(function(g, i){ var v = q.vtk.indexOf(g) >= 0, n = v ? q.vdone(g, t) : q.gcount(g) + 1.5; return { g: g, v: v, n: n * 10 + hash(d + g) % 9 }; }).sort(function(a, b){ return a.n - b.n; }), o = L[0]; if(!o) return null; var m = q.gm[o.g];
  if(o.v){ var n = q.vnext(o.g, t); return { ty: 'vt', g: o.g, t: m[0], s: m[1] + ' · màn ' + n, why: n > 1 ? 'Em đã qua ' + (n - 1) + ' màn mức này' : 'Trò mới, em thử xem', lv: t }; } var e = q.gnext(o.g); return e ? { ty: 'ex', id: e.id, t: m[0], s: m[1] + ' · ' + e.nm, why: q.gcount(o.g) ? 'Màn tiếp theo của em' : 'Trò mới, em thử xem', lv: q.tier(e.id) } : null;
}
function due(){ var t = dk(), now = Date.now(); return (window.I8_WORDS || []).filter(function(d){ return d.stage < 5 && d.due && d.due <= t && !(d.due === t && d.retryAt && new Date(d.retryAt).getTime() > now); }).length; }
/* n = 0: việc chính của hôm nay. n > 0: làm thêm */
function choose(k, n, seen){
  var q = kho(), a = null; if(k === 'w' && !n){ a = docTask(); if(a) return a; }
  /* từ vựng: ngày ôn sổ từ, ngày học từ mới, xen kẽ */
  if(k === 'v'){ var d = due(), od = Math.floor((Date.now() + 252e5) / 864e5) % 2; if(d >= 5 && (n + od) % 2 === 0) return { ty: 'words', t: 'Ôn ' + Math.min(d, 20) + ' từ trong sổ', s: d + ' từ tới hạn ôn', why: 'Ôn đúng ngày thì nhớ lâu' }; if(q && (n + od) % 2) return gameTask('v', 'PQ'); }
  if(q && (k === 'r' || k === 'l') && track() !== 'gt'){ var W = weak().filter(function(o){ return o.k === k; }); for(var i = 0; i < W.length; i++){ var e = q.ex.filter(function(x){ return x.y === W[i].y && !q.done(x.id) && seen.indexOf(x.id) < 0; })[0]; if(e) return exTask(e, 'Dạng em hay sai: đúng ' + Math.round(W[i].f / W[i].n * 100) + '%'); } if((n + hash(dk() + k)) % 2 === 0){ var x = q.ex.filter(function(z){ return z.id[0] === (k === 'r' ? 'R' : 'L') && !q.done(z.id) && seen.indexOf(z.id) < 0; })[0]; if(x) return exTask(x, 'Bài mới trong 100 bài'); } }
  return gameTask(k, seen);
}
var KEY = function(a){ return a ? a.id || a.g || a.ty + (a.w || '') : ''; };
/* việc chính giữ nguyên cả ngày: chỉ tính lại khi bài đó không còn (đã làm xong ở chỗ khác) */
function plan(){ var s = state(), r = rec(), q = kho(), tk = track(), w = weekTask(); r.x = r.x || {}; return (w ? [{ k: 't', ok: false, a: w }] : []).concat(ORD[tk].split('').map(function(k){ var ok = !!s.ok[k], seen = (r.x[k] || []).slice(), a = choose(k, ok ? seen.length + 1 : 0, ok ? seen : []); if(!a && q) a = gameTask(k); return a ? { k: k, ok: ok, a: a } : null; }).filter(Boolean)); }
function tally(P){ var F = P.filter(function(p){ return p.k !== 't'; }); return [F.filter(function(p){ return p.ok; }).length, F.length]; }
function go(p){
  var a = p.a, q = kho(), r = rec(); r.x = r.x || {}; if(p.ok){ var L = r.x[p.k] = r.x[p.k] || []; L.push(KEY(a)); if(L.length > 6) L.shift(); keep(); } shut(); if(own && a.ty === 'doc'){ window.open(a.u, '_blank', 'noopener'); return; }
  if(a.ty === 'ex') q.open(a.id); else if(a.ty === 'vt') q.open(a.g + a.lv + '-' + q.vnext(a.g, a.lv)); else if(a.ty === 'words') location.hash = '#words'; else if(a.ty === 'doc') window.open(a.u, '_blank', 'noopener'); else if(a.ty === 'trk') I8_TRACKS[track()].open(a.w, a.el);
  else if(a.ty === 'week'){ var W = window.I8_WORLD; if(W && H.classList.contains('w3')) return W.open(a.w, a.el); location.hash = '#week-' + a.w; var n = 0; (function w(){ var m = document.querySelector('.station.selected'); if(m && +m.dataset.week === a.w && B.classList.contains('fu-home')) return setTimeout(function(){ I8_FU.sel(a.el); }, 90); if(n++ < 80) setTimeout(w, 50); })(); }
}

/* ================= Vẽ ================= */
var CSS = '.hn-p{--g1:#ffd34a;--g2:#ff9d2e;position:fixed;z-index:2147482400;display:flex;align-items:center;gap:11px;border:0;border-radius:999px;padding:6px 20px 6px 6px;min-height:54px;font:800 17px/1.2 var(--font-body,Inter,system-ui,sans-serif);color:#2b1c05;cursor:pointer;background:linear-gradient(100deg,var(--g1),#fff3b8 38%,var(--g1) 52%,var(--g2));background-size:260% 100%;box-shadow:0 0 0 3px #fff,0 0 0 6px #ffb52e99,0 8px 26px #ff9d2ecc;text-align:left}.hn-p[hidden],.hn-o[hidden]{display:none}.hn-p small{display:block;font-weight:600;font-size:14px;max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hn-p.all{--g1:#7fe0ac;--g2:#35b39a;box-shadow:0 0 0 3px #fff,0 6px 18px #1f7a5055}.hn-p:focus-visible,.hn-o button:focus-visible{outline:3px solid #2b1c05;outline-offset:3px}'
 + '.hn-r{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-size:15px;font-weight:800;background:radial-gradient(circle,#fffdf6 58%,transparent 60%),conic-gradient(#c2571a var(--p,0%),#ffffffa8 0)}'
 + '.hn-s{position:absolute;width:20px;height:20px;pointer-events:none;color:#fffbe0;filter:drop-shadow(0 0 5px #ffb52e)}.hn-s.a{right:-5px;top:-7px}.hn-s.b{left:30px;bottom:-9px;width:14px}'
 + '@media(prefers-reduced-motion:no-preference){.hn-p:not(.all){animation:hn1 2.8s linear infinite,hn2 1.9s ease-in-out infinite alternate}.hn-p:not(.all) .hn-s{animation:hn3 1.5s ease-in-out infinite alternate}.hn-s.b{animation-delay:.7s!important}@keyframes hn1{from{background-position:130% 0}to{background-position:-130% 0}}@keyframes hn2{to{box-shadow:0 0 0 3px #fff,0 0 0 9px #ffc53d88,0 0 44px 9px #ffb52edd}}@keyframes hn3{from{transform:scale(.35) rotate(-25deg);opacity:.3}to{transform:scale(1.15) rotate(20deg);opacity:1}}}'
 + '.hn-p.hub{left:202px;top:10px}.hn-p.flat{right:22px;bottom:22px}'
 + '.hn-o{position:fixed;inset:0;z-index:2147482450;background:#1a1206b0;display:grid;place-items:center;padding:14px;font:500 16px/1.4 var(--font-body,Inter,system-ui,sans-serif);color:#2b2440}.hn-c{width:min(620px,100%);max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);overflow-y:auto;overscroll-behavior:contain;background:#fffaf0;border-radius:24px;box-shadow:0 0 0 4px #ffc53d,0 0 70px #ffb52e99,0 24px 60px #0007}.hn-c:focus{outline:none}.hn-c p,.hn-c h2{margin:0}'
 + '.hn-h{display:flex;align-items:center;gap:14px;padding:16px 18px 12px 20px;background:linear-gradient(100deg,#ffd34a,#ffe99a 60%,#ffc53d);position:sticky;top:0;z-index:2}.hn-h .hn-r{width:56px;height:56px;font-size:19px}.hn-h h2{font-size:24px;font-weight:800;line-height:1.15;color:#2b1c05}.hn-h p{font-weight:600;color:#4a3208}.hn-x{margin-left:auto;flex:none;width:44px;height:44px;border:0;border-radius:13px;background:#2b1c0518;display:grid;place-items:center;cursor:pointer;color:#2b1c05}.hn-x svg,.hn-i svg,.hn-k svg{fill:none;stroke:currentColor;stroke-width:2.400;stroke-linecap:round;stroke-linejoin:round}.hn-x svg{width:22px;height:22px}'
 + '.hn-w{display:flex;gap:11px;align-items:center;margin:14px 18px 0;padding:11px 14px;border-radius:15px;background:#fde6e0;font-weight:600}.hn-w b{font-weight:800}.hn-w>span{flex:1}.hn-w button{flex:none}.hn-l{display:grid;gap:9px;padding:14px 18px 6px;margin:0}'
 + '.hn-t{display:flex;align-items:center;gap:13px;width:100%;text-align:left;font:inherit;color:inherit;border:2px solid #2b244016;background:#fff;border-radius:17px;padding:10px 12px;cursor:pointer;min-height:70px}.hn-t.nx{border-color:#ffb52e;box-shadow:0 0 0 3px #ffd34a77}.hn-t.ok{background:#eefaf2;border-color:#bfe6cd}.hn-i{flex:none;width:48px;height:48px;border-radius:14px;background:var(--c);color:#fff;display:grid;place-items:center;position:relative}.hn-i svg{width:26px;height:26px}.hn-k{position:absolute;right:-6px;bottom:-5px;width:23px;height:23px;border-radius:50%;background:#1f8a55;display:grid;place-items:center;box-shadow:0 0 0 2px #fff}.hn-k svg{width:14px;height:14px;stroke-width:3.600}'
 + '.hn-b{flex:1;min-width:0;line-height:1.32}.hn-b em{display:block;font-style:normal;font-weight:700;font-size:14px;color:var(--c)}.hn-b strong{display:block;font-size:18px;font-weight:800}.hn-b small{display:block;font-size:14.500px;color:#5d5673}.hn-b small.y{color:#a63c12;font-weight:600}.hn-v{display:inline-block;border-radius:7px;padding:1px 8px;margin-left:7px;font-size:13px;font-weight:700;color:#fff;background:var(--v)}.hn-v.t1{--v:#1f7a50}.hn-v.t2{--v:#1f66b0}.hn-v.t3{--v:#b4560f}.hn-v.t4{--v:#a3223f}'
 + '.hn-g{flex:none;border:0;cursor:pointer;font:inherit;border-radius:12px;padding:10px 15px;font-weight:800;background:#ffc53d;color:#2b1c05}.hn-t.ok .hn-g{background:#dff2e6;color:#17603c}.hn-f{padding:8px 18px 18px;display:grid;gap:10px}.hn-m{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:600}.hn-m button{font:inherit;font-weight:700;border:2px solid #2b244022;background:#fff;color:inherit;border-radius:11px;min-height:42px;padding:0 13px;cursor:pointer}.hn-m button.on{background:#2b2440;border-color:#2b2440;color:#fff}.hn-n{color:#5d5673;font-size:15px}'
 + '@media(max-width:620px){.hn-p{min-height:50px;font-size:15px;padding:4px 14px 4px 4px;gap:8px}.hn-p small{max-width:128px;font-size:13px}.hn-p.hub{left:8px;top:8px;padding:4px;box-shadow:0 0 0 2px #fff,0 0 0 5px #ffb52e99,0 6px 18px #ff9d2ecc}.hn-p.hub>span:not(.hn-r){display:none}.hn-p.flat{right:14px;bottom:calc(14px + env(safe-area-inset-bottom))}.hn-o{place-items:end center;padding:0}.hn-c{border-radius:24px 24px 0 0;max-height:92vh;max-height:92dvh}.hn-h{padding:13px 14px}.hn-h h2{font-size:21px}.hn-l{padding:12px 12px 4px}.hn-w{margin:12px 12px 0;flex-wrap:wrap}.hn-t{padding:9px 10px;gap:10px}.hn-i{width:42px;height:42px}.hn-b strong{font-size:16.500px}.hn-g{padding:9px 11px;font-size:15px}.hn-f{padding:8px 12px calc(16px + env(safe-area-inset-bottom))}}'
 + '@media print{.hn-p,.hn-o{display:none!important}}';
var st = el('style'); st.textContent = CSS; document.head.appendChild(st);
var svg = function(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }, STAR = '<svg class="hn-s KK" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c1.500 8 4 10.500 12 12-8 1.500-10.500 4-12 12-1.500-8-4-10.500-12-12C8 10.500 10.500 8 12 0z"/></svg>';
var pill = btn('hn-p flat', null, function(){ open(); }), ring = el('span', 'hn-r'), lab = el('span'), sub = el('small'); pill.hidden = true; pill.setAttribute('data-ugc', '1'); lab.append('Việc hôm nay', sub); pill.append(ring, lab); pill.insertAdjacentHTML('beforeend', STAR.replace('KK', 'a') + STAR.replace('KK', 'b'));
var ov = el('div', 'hn-o'), last = null, box = null; ov.hidden = true; ov.setAttribute('data-ugc', '1'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Việc hôm nay'); ov.addEventListener('click', function(e){ if(e.target === ov) shut(); }); ov.addEventListener('keydown', function(e){ e.stopPropagation(); if(e.key === 'Escape') shut(); }); ['keyup', 'keypress'].forEach(function(k){ ov.addEventListener(k, function(e){ e.stopPropagation(); }); }); B.append(pill, ov);
function short(P){ var n = P.filter(function(p){ return !p.ok; })[0]; return n ? (n.k === 't' ? '' : K[n.k][0] + ': ') + n.a.t : 'Xong hết! Bấm để làm thêm'; }
var sig = '';
function draw(){
  var P = plan(), y = tally(P), d = y[0], n = y[1]; if(!n){ pill.hidden = true; return; } ring.textContent = d + '/' + n; ring.style.setProperty('--p', d / n * 100 + '%'); sub.textContent = short(P); pill.classList.toggle('all', d >= n); pill.setAttribute('aria-label', 'Việc hôm nay: xong ' + d + ' trên ' + n + '. ' + short(P)); place();
  if(!ov.hidden){ var k = JSON.stringify(P.map(function(p){ return [p.k, p.ok, KEY(p.a), p.a.t, p.a.s]; })) + lvl(); if(k !== sig) panel(P); }
}
function open(){ if(!ov.hidden) return; last = document.activeElement; ov.hidden = false; panel(plan()); try{ window.dispatchEvent(new Event('i8:hn-open')); }catch(e){} setTimeout(function(){ if(box && !ov.hidden) box.focus({ preventScroll: true }); }, 40); }
function shut(){ if(ov.hidden) return; ov.hidden = true; ov.textContent = ''; sig = ''; try{ if(last) last.focus({ preventScroll: true }); }catch(e){} }
function panel(P){
  sig = JSON.stringify(P.map(function(p){ return [p.k, p.ok, KEY(p.a), p.a.t, p.a.s]; })) + lvl(); var top = box ? box.scrollTop : 0; ov.textContent = ''; box = el('div', 'hn-c'); box.tabIndex = -1; ov.appendChild(box); var y = tally(P), d = y[0], n = y[1], S = state(), W = weak(), q = kho(), nm = String(window.I8_MYNAME || '').trim().split(/\s+/).pop();
  var h = el('div', 'hn-h'), r = el('span', 'hn-r', d + '/' + n), t = el('div'), x = btn('hn-x', null, shut); r.style.setProperty('--p', d / n * 100 + '%'); x.innerHTML = svg('M6 6l12 12M18 6L6 18'); x.setAttribute('aria-label', 'Đóng'); t.append(el('h2', null, d >= n ? 'Xong hết việc hôm nay!' : 'Việc hôm nay'), el('p', null, own ? 'Thầy xem thử: học sinh thấy bảng này mỗi ngày.' : d >= n ? 'Muốn học thêm thì cứ bấm, việc mới luôn có sẵn.' : (nm ? 'Chào ' + nm + '! ' : '') + 'Bấm một việc là vào bài ngay.')); h.append(r, t, x); box.appendChild(h);
  if(W[0] && q && track() !== 'gt'){ var w = el('div', 'hn-w'), sp = el('span'); sp.append('Em cần sửa: ', el('b', null, tyName(W[0].y)), ' (đúng ' + Math.round(W[0].f / W[0].n * 100) + '%)' + (W[1] ? ' và ' : '')); if(W[1]) sp.append(el('b', null, tyName(W[1].y)), ' (đúng ' + Math.round(W[1].f / W[1].n * 100) + '%)'); w.appendChild(sp); var e = q.ex.filter(function(z){ return z.y === W[0].y && !q.done(z.id); })[0] || q.ex.filter(function(z){ return z.y === W[0].y; })[0]; if(e) w.appendChild(btn('hn-g', 'Sửa ngay', function(){ shut(); q.open(e.id); })); box.appendChild(w); }
  var L = el('div', 'hn-l'), nx = P.filter(function(p){ return !p.ok; })[0]; P.forEach(function(p){ var b = btn('hn-t' + (p === nx ? ' nx' : '') + (p.ok ? ' ok' : ''), null, function(){ go(p); }), i = el('span', 'hn-i'), c = el('span', 'hn-b'), e = el('em', null, K[p.k][0] + (p.ok ? ': xong rồi, làm thêm nhé' : '')); b.style.setProperty('--c', K[p.k][1]); i.innerHTML = svg(K[p.k][2]); if(p.ok){ var k = el('span', 'hn-k'); k.innerHTML = svg('M5 12.500l4.500 4.500L19 7.500'); i.appendChild(k); } var s = el('strong', null, p.a.t); if(p.a.lv && q) s.appendChild(el('span', 'hn-v t' + p.a.lv, q.TI[p.a.lv][1])); c.append(e, s); if(p.a.s) c.appendChild(el('small', null, p.a.s)); if(p.a.why) c.appendChild(el('small', /hay sai|Còn thiếu/.test(p.a.why) ? 'y' : null, p.a.why)); b.append(i, c, el('span', 'hn-g', p.ok ? 'Làm thêm' : p === nx ? 'Làm ngay' : 'Vào làm')); L.appendChild(b); }); box.appendChild(L);
  var f = el('div', 'hn-f'); if(q){ var m = el('div', 'hn-m'); m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Mức bài luyện'); m.appendChild(el('span', null, 'Mức bài luyện:')); [1, 2, 3, 4].forEach(function(j){ var b = btn(j === lvl() ? 'on' : '', q.TI[j][1], function(){ q.setLv('*', j); panel(plan()); draw(); }); b.setAttribute('aria-pressed', j === lvl()); m.appendChild(b); }); f.appendChild(m); }
  f.appendChild(el('p', 'hn-n', (d >= n ? '' : 'Mỗi việc +' + XP1 + ' XP, xong cả ' + n + ' việc thêm +' + XPALL + ' XP. ') + (S.n ? 'Hôm nay em đã qua ' + S.n + ' bài.' : 'Trong bài còn XP riêng.'))); box.appendChild(f); box.scrollTop = top;
}
/* mưa giấy màu khi xong cả năm việc */
function cheer(){ try{ window.I8_SND && I8_SND.sfx && I8_SND.sfx('unlock'); }catch(e){} try{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){} var c = el('canvas'), x = c.getContext('2d'), W = c.width = innerWidth, Hh = c.height = innerHeight, C = ['#ffc53d', '#ff7a5c', '#35b39a', '#8a6fe0', '#4a90d9'], P = [], t0 = performance.now(); c.style.cssText = 'position:fixed;inset:0;z-index:2147483600;pointer-events:none'; for(var i = 0; i < 130; i++) P.push([Math.random() * W, -Math.random() * Hh * .6, (Math.random() - .5) * 90, 190 + Math.random() * 240, Math.random() * 7, C[i % 5], 6 + Math.random() * 7]); B.appendChild(c); (function f(t){ var s = (t - t0) / 1000; x.clearRect(0, 0, W, Hh); P.forEach(function(p){ x.save(); x.translate(p[0] + p[2] * s, p[1] + p[3] * s); x.rotate(p[4] + s * 4); x.fillStyle = p[5]; x.fillRect(-p[6] / 2, -p[6] / 3, p[6], p[6] * .66); x.restore(); }); if(s < 4.200) requestAnimationFrame(f); else c.remove(); })(t0); }

/* ================= Đặt ở góc nào ================= */
/* sảnh 3D và Trường học: góc trên bên trái, thay ô việc cũ. Trang bài tập và bản nhẹ: góc dưới bên phải. Trong các phòng chơi thì ẩn cho khỏi vướng */
function rm(){ try{ return C3D.inst.dbg.rm; }catch(e){ return null; } }
function busy(){ return B.classList.contains('rv-focus') || H.classList.contains('kho-on') || document.querySelector('.gate,.wu-ov:not([hidden]),.exam-on,.w3-ov') || (window.I8_GATE && I8_GATE.isOpen && I8_GATE.isOpen()); }
function place(){
  var lt = H.classList.contains('w3-hubon'), in3 = !lt && H.classList.contains('w3') && !H.classList.contains('w3-scr'), r = rm(), hub = in3 && (r === 5 || r === 16), show = !busy() && (in3 ? hub && !!document.getElementById('c3dHost') : true); pill.hidden = !show; pill.classList.toggle('hub', in3); pill.classList.toggle('flat', !in3);
  var h = document.getElementById('c3dHost'), g = h && h.shadowRoot && h.shadowRoot.getElementById('goal'); if(g){ var v = hub ? 'none' : ''; if(g.style.display !== v) g.style.display = v; }
}
/* lần đầu mở web trong ngày: tự mở bảng cho học sinh thấy ngay */
function greet(){ if(own || pill.hidden || busy() || !ov.hidden || document.hidden) return false; var r = rec(); if(r.hi) return true; r.hi = 1; keep(); open(); return true; }
var said = false, n0 = 0; setInterval(function(){ place(); if(!said && ++n0 > 3) said = greet(); }, 700);
CLS_AUTH.then(function(a){ if(a){ own = !!a.isOwner; me = a.myId || 'x'; day = null; } setTimeout(sync, 400); setTimeout(sync, 3500); }); draw();
window.I8_TODAY = { plan: plan, open: open, close: shut, mark: mark, go: go, weak: weak, state: state, names: K, draw: draw };
})();
