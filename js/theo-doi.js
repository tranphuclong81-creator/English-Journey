/* Gộp mấy tệp nhỏ thành một vì trang chỉ chứa được 512 tệp. Sửa thẳng tệp này. */
/* ===== phần hom-nay ===== */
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
var GR = { r: 'FPQXC', l: 'kNWnOrmB', s: 'KUJdaTDYVMZ', w: 'SHGCEIAp', v: 'vPQ' }, SKG = { f: 's', p: 'w', c: 'w', d: 's', a: 's', E: 'w', I: 'w', A: 'w', J: 's', C: 'w' };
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
var rvn = 0; ['i8:mg', 'i8:mg-close', 'i8:xp', 'i8:award', 'i8:kho', 'i8:words', 'i8:kho-close', 'i8:zone'].forEach(function(k){ window.addEventListener(k, later); });
/* lồng tiếng xong, nói xong ở Nhà hàng hay Phố nói chuyện */
/* bài Communication (GT:tuần:phần) và Lớp 9 (G9:tuần:tên) báo tên phần: tính vào đúng kỹ năng của phần đó */
window.addEventListener('i8:his', function(e){ var z = String(e.detail && e.detail.id || '').split(':'); if(z[0] === 'SL') mark(['v', 'v', 'w', 's'][z[2]] || 'v'); else if(z[0] === 'GT') mark({ sp: 's', ak: 's', rp: 's', dl: 's', ls: 'l', lg: 'l', rd: 'r', w: 'w', tr: 'w' }[z[2]] || 'v'); else if(z[0] === 'G9') mark(/listen|nghe/i.test(z[2]) ? 'l' : /read|đọc/i.test(z[2]) ? 'r' : /speak|nói|phát âm|pronun/i.test(z[2]) ? 's' : /vocab|từ vựng/i.test(z[2]) ? 'v' : 'w'); });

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
  var q = kho(); if(!q) return null; var t = lvl(), d = dk(), L = GR[k].split('').filter(function(g){ return q.gm[g] && (g !== 'G' || track() === 'ielts') && (!skip || skip.indexOf(g) < 0); }).map(function(g, i){ var v = q.vtk.indexOf(g) >= 0, n = v ? q.vdone(g, t) : q.gcount(g) + 1.5; return { g: g, v: v, n: n * 10 + hash(d + g) % 9 }; }).sort(function(a, b){ return a.n - b.n; }), o = L[0]; if(!o) return null; var m = q.gm[o.g];
  if(o.v){ var n = q.vnext(o.g, t); return { ty: 'vt', g: o.g, t: m[0], s: m[1] + ' · màn ' + n, why: n > 1 ? 'Em đã qua ' + (n - 1) + ' màn mức này' : 'Trò mới, em thử xem', lv: t }; } var e = q.gnext(o.g); return e ? { ty: 'ex', id: e.id, t: m[0], s: m[1] + ' · ' + e.nm, why: q.gcount(o.g) ? 'Màn tiếp theo của em' : 'Trò mới, em thử xem', lv: q.tier(e.id) } : null;
}
function due(){ var t = dk(), now = Date.now(); return (window.I8_WORDS || []).filter(function(d){ return d.stage < 5 && d.due && d.due <= t && !(d.due === t && d.retryAt && new Date(d.retryAt).getTime() > now); }).length; }
/* bài gần mức em đang chọn nhất. low: dạng em hay sai thì không lấy bài khó hơn mức đang chọn, trừ khi hết */
function near(L, low){ var q = kho(), t = lvl(), b = null, bd = 99; L.forEach(function(x){ var d = q.tier(x.id) - t, g = d > 0 ? d + (low ? 4 : .5) : -d; if(g < bd){ bd = g; b = x; } }); return b; }
/* n = 0: việc chính của hôm nay. n > 0: làm thêm */
function choose(k, n, seen){
  var q = kho(), a = null; if(k === 'w' && !n){ a = docTask(); if(a) return a; }
  /* từ vựng: ngày ôn sổ từ, ngày học từ mới, xen kẽ */
  if(k === 'v'){ var d = due(), od = Math.floor((Date.now() + 252e5) / 864e5) % 2; if(d >= 5 && (n + od) % 2 === 0) return { ty: 'words', t: 'Ôn ' + Math.min(d, 20) + ' từ trong sổ', s: d + ' từ tới hạn ôn', why: 'Ôn đúng ngày thì nhớ lâu' }; if(q && (n + od) % 2) return gameTask('v', 'PQ'); }
  if(q && (k === 'r' || k === 'l') && track() !== 'gt'){ var W = weak().filter(function(o){ return o.k === k; }); for(var i = 0; i < W.length; i++){ var e = near(q.ex.filter(function(x){ return x.y === W[i].y && !q.done(x.id) && seen.indexOf(x.id) < 0; }), true); if(e) return exTask(e, 'Dạng em hay sai: đúng ' + Math.round(W[i].f / W[i].n * 100) + '%'); } if((n + hash(dk() + k)) % 2 === 0){ var x = near(q.ex.filter(function(z){ return z.id[0] === (k === 'r' ? 'R' : 'L') && !q.done(z.id) && seen.indexOf(z.id) < 0; })); if(x) return exTask(x, 'Bài mới, đúng mức em chọn'); } }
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
var CSS = '.pk-dau .hn-p,.pk-dau .hn-o{display:none!important}.hn-p{--g1:#ffd34a;--g2:#ff9d2e;position:fixed;z-index:2147482400;display:flex;align-items:center;gap:11px;border:0;border-radius:999px;padding:6px 20px 6px 6px;min-height:54px;font:800 17px/1.2 var(--font-body,Inter,system-ui,sans-serif);color:#2b1c05;cursor:pointer;background:linear-gradient(100deg,var(--g1),#fff3b8 38%,var(--g1) 52%,var(--g2));background-size:260% 100%;box-shadow:0 0 0 3px #fff,0 0 0 6px #ffb52e99,0 8px 26px #ff9d2ecc;text-align:left}.hn-p[hidden],.hn-o[hidden]{display:none}.hn-p small{display:block;font-weight:600;font-size:14px;max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hn-p.all{--g1:#7fe0ac;--g2:#35b39a;box-shadow:0 0 0 3px #fff,0 6px 18px #1f7a5055}.hn-p:focus-visible,.hn-o button:focus-visible{outline:3px solid #2b1c05;outline-offset:3px}'
 + '.hn-r{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-size:15px;font-weight:800;background:radial-gradient(circle,#fffdf6 58%,transparent 60%),conic-gradient(#c2571a var(--p,0%),#ffffffa8 0)}'
 + '.hn-s{position:absolute;width:20px;height:20px;pointer-events:none;color:#fffbe0;filter:drop-shadow(0 0 5px #ffb52e)}.hn-s.a{right:-5px;top:-7px}.hn-s.b{left:30px;bottom:-9px;width:14px}'
 + '@media(prefers-reduced-motion:no-preference){.hn-p:not(.all){box-shadow:0 0 0 3px #fff,0 0 0 7px #ffc53d99,0 0 34px 6px #ffb52ebb;animation:hn1 2.8s linear 4}.hn-p:not(.all) .hn-s{animation:hn3 1.5s ease-in-out infinite alternate}.hn-s.b{animation-delay:.7s!important}@keyframes hn1{from{background-position:130% 0}to{background-position:-130% 0}}@keyframes hn2{to{box-shadow:0 0 0 3px #fff,0 0 0 9px #ffc53d88,0 0 44px 9px #ffb52edd}}@keyframes hn3{from{transform:scale(.35) rotate(-25deg);opacity:.3}to{transform:scale(1.15) rotate(20deg);opacity:1}}}'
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
var pill = btn('hn-p flat', null, function(){ open(); }), ring = el('span', 'hn-r'), lab = el('span'), sub = el('small'); pill.id = 'hnBtn'; pill.hidden = true; pill.setAttribute('data-ugc', '1'); lab.append('Việc hôm nay', sub); pill.append(ring, lab); pill.insertAdjacentHTML('beforeend', STAR.replace('KK', 'a') + STAR.replace('KK', 'b'));
var ov = el('div', 'hn-o'), last = null, box = null; ov.hidden = true; ov.setAttribute('data-ugc', '1'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Việc hôm nay'); ov.addEventListener('click', function(e){ if(e.target === ov) shut(); }); ov.addEventListener('keydown', function(e){ e.stopPropagation(); if(e.key === 'Escape') shut(); }); ['keyup', 'keypress'].forEach(function(k){ ov.addEventListener(k, function(e){ e.stopPropagation(); }); }); B.append(pill, ov);
function short(P){ var n = P.filter(function(p){ return !p.ok; })[0]; return n ? (n.k === 't' ? '' : K[n.k][0] + ': ') + n.a.t : 'Xong hết! Bấm để làm thêm'; }
var sig = '';
function mg(){ return track() === 'g9' && window.I8_MG || null; }
function draw(){
  if(mg()){ var M = mg().brief(); ring.textContent = M.c + '/5'; ring.style.setProperty('--p', M.c * 20 + '%'); lab.firstChild.nodeValue = 'Việc cần làm'; sub.textContent = M.s; pill.classList.remove('all'); pill.setAttribute('aria-label', 'Việc cần làm. ' + M.s); place(); return; } lab.firstChild.nodeValue = 'Việc hôm nay';
  var P = plan(), y = tally(P), d = y[0], n = y[1]; if(!n){ pill.hidden = true; return; } ring.textContent = d + '/' + n; ring.style.setProperty('--p', d / n * 100 + '%'); sub.textContent = short(P); pill.classList.toggle('all', d >= n); pill.setAttribute('aria-label', 'Việc hôm nay: xong ' + d + ' trên ' + n + '. ' + short(P)); place();
  if(!ov.hidden){ var k = JSON.stringify(P.map(function(p){ return [p.k, p.ok, KEY(p.a), p.a.t, p.a.s]; })) + lvl(); if(k !== sig) panel(P); }
}
function open(){ if(mg()) return mg().open(); if(!ov.hidden) return; last = document.activeElement; ov.hidden = false; panel(plan()); try{ window.dispatchEvent(new Event('i8:hn-open')); }catch(e){} setTimeout(function(){ if(box && !ov.hidden) box.focus({ preventScroll: true }); }, 40); }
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
  var lt = H.classList.contains('w3-hubon'), web = H.classList.contains('w3-web'), in3 = !lt && !web && H.classList.contains('w3') && !H.classList.contains('w3-scr'), r = rm(), nh = !!(window.I8_NHE && I8_NHE.on) /* bản nhẹ: chuông nằm cùng chỗ với bản 3D */, hub = in3 && (nh || r === 5 || r === 16), show = !busy() && !(own && /^#(speakcheck|class)/.test(location.hash)) && (in3 ? hub && (nh || !!document.getElementById('c3dHost')) : true); pill.hidden = !show; pill.classList.toggle('hub', in3); pill.classList.toggle('flat', !in3); if(web && H.classList.contains('webt-co')) pill.hidden = true; /* Bản web đã có Việc hôm nay ở thanh trên */ var mn = document.querySelector('.rm-mini'), mh = !in3 && mn && !mn.hidden ? mn.getBoundingClientRect() : null, bt = mh && mh.height ? Math.round(innerHeight - mh.top + 14) + 'px' : ''; if(pill.style.bottom !== bt) pill.style.bottom = bt; /* né bảng đồng hồ và lời nhắc hết giờ học ở cùng góc */
  var h = document.getElementById('c3dHost'), g = h && h.shadowRoot && h.shadowRoot.getElementById('goal'); if(g){ var v = hub ? 'none' : ''; if(g.style.display !== v) g.style.display = v; }
}
/* lần đầu mở web trong ngày: tự mở bảng cho học sinh thấy ngay */
function greet(){ if(own || pill.hidden || busy() || !ov.hidden || document.hidden) return false; var r = rec(); if(r.hi) return true; r.hi = 1; keep(); open(); return true; }
var said = false, n0 = 0; setInterval(function(){ if(document.hidden) return; place(); if(!said && ++n0 > 3) said = greet(); }, 700);
CLS_AUTH.then(function(a){ if(a){ own = !!a.isOwner; me = a.myId || 'x'; day = null; } setTimeout(sync, 400); setTimeout(sync, 3500); }); draw();
window.I8_TODAY = { plan: plan, open: open, close: shut, mark: mark, go: go, weak: weak, state: state, names: K, draw: draw };
})();
;
/* ===== phần theo-doi ===== */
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
  var RM = { 0: 'cls', 1: 'food', 2: 'shop', 3: 'film', 4: 'wr3', 5: 'dao', 6: 'voc', 7: 'wk', 8: 'kho', 9: 'lib', 10: 'home', 11: 'sea', 12: 'pho', 13: 'g9', 14: 'cafe', 17: 'bell', 20: 'pr_w', 21: 'sol' }, SK = { rd: 'pr_r', ls: 'pr_l', wr: 'pr_w', sp: 'pr_s' }, KS = { reading: 'wk_r', listening: 'wk_l', writing: 'wk_w', speaking: 'wk_s', vocab: 'wk_v' };
  /* tên gọn của một bài hay một trò. Trò thì gộp theo trò (S01, S3-12 đều là trò S), bài đọc bài nghe thì để riêng từng bài */
  function gon(id){
    id = String(id || ''); var K = window.I8_KHO; if(!id) return null;
    if(/^[RL]\d/.test(id)){ var e = null; try{ e = (K.ex || []).filter(function(x){ return x.id === id; })[0]; }catch(z){} return [id, (id[0] === 'R' ? 'Reading ' : 'Listening ') + id + (e ? ': ' + e.nm : '')]; }
    var m = K && K.gm && K.gm[id[0]]; if(m && /^[A-Za-z]\d/.test(id)) return ['tro-' + id[0], String(m[1])];
    if(/^GT:/.test(id)){ var q = id.split(':'), N = { gap: 'Điền từ', tr: 'Dịch câu', rp: 'Chọn câu đáp', dl: 'Điền hội thoại', ak: 'Đặt câu hỏi', rd: 'Bài đọc', ls: 'Listening', lg: 'Listening điền từ', sp: 'Speaking', w: 'Writing' }; return ['gt-' + q[1] + '-' + q[2], 'Communication tuần ' + q[1] + ': ' + (N[q[2]] || q[2])]; }
    if(/^SL:/.test(id)){ var sl = id.split(':'); return ['sl-' + sl[1] + '-' + sl[2], 'Solution Unit ' + sl[1] + ': ' + (['Chọn từ', 'Gõ từ', 'Viết câu', 'Mood Hotel'][sl[2]] || '')]; }
    if(/^sp-/.test(id)) return [id, K && K.tenThe ? K.tenThe(id.slice(3)) : id];
    if(/^MG:/.test(id)) return ['mg-' + id.slice(3, 40), 'Lớp mất gốc: ' + id.split(':').slice(2).join(':')];
    if(/^G9:/.test(id)) return ['g9-' + id.slice(3, 40), 'Lớp mất gốc, bài tuần ' + id.split(':')[1] + ': ' + id.split(':').slice(2).join(':')];
    return [id.slice(0, 40), id];
  }
  function noi(){ /* [mã phần, mã bài] */
    var W = window.I8_WORLD, K = window.I8_KHO, c = window.C3D && window.C3D.inst, d = '', r = null;
    try{ if(K && K.isOpen && K.isOpen()){ var pt = K.part && K.part(); if(pt) return pt; var id = K.doing && K.doing() || ''; return [/^R/.test(id) ? 'k_r' : /^L/.test(id) ? 'k_l' : id ? 'arc' : 'kho', id]; } }catch(e){}
    try{ if(document.querySelector('.xm .xm-clock')) return ['exam', '']; }catch(e){}
    try{ if(c && c.pkBusy && c.pkBusy() === 2) return ['pk', '']; }catch(e){}
    try{ var nz = window.I8_NHE && I8_NHE.on ? I8_NHE.noi() : ''; if(nz) return [nz, '']; }catch(e){} /* bản nhẹ */
    try{ d = W && W.doing ? W.doing() : ''; }catch(e){}
    if(window.I8_SOL && I8_SOL.on) return ['sol', '']; if(window.I8_MG && I8_MG.on) return [I8_MG.doing(), '']; if(d === 'voc' || d === 'game' || d === 'word') return [d, ''];
    if(d === 'wk'){ var h = location.hash; if(/^#gt/.test(h)) return ['gt', '']; if(/^#g9/.test(h)) return ['g9', '']; var o = document.querySelector('#content details.skill[open]'), k = ''; try{ k = o && window.I8_FU ? I8_FU.kind(o) : ''; }catch(e){} return [KS[k] || (o ? 'wk_x' : 'wk'), '']; }
    if(SK[d]) return [SK[d], '']; if(d === 'doc') return ['lib', '']; if(d === 'mine') return ['mine', ''];
    if(d === 'web') return [/^#grammar/.test(location.hash) ? 'gr' : /^#fd/.test(location.hash) ? 'fd' : '', ''];
    if(c && c.dbg && document.documentElement.classList.contains('c3d-on') || c && c.dbg && W){
      try{ r = c.dbg.rm; var x = c.here && c.here(), y = x && x.d || ''; if(y === 'pk' || y === 'see' || y === 'look' || y === 'chat') return [y, '']; if(y === 'st') return ['cls', '']; }catch(e){}
      if(r === 16) return ['', '']; if(r === 20) return ['pr_w', window.T1_NOW ? 'sp-' + window.T1_NOW : '']; return [RM[r] || '', ''];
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
  window.addEventListener('i8:sysact', function(e){ var d = e.detail || {}; if(d.k === 'kho' && d.first !== false) xong(/^R/.test(d.id) ? 'k_r' : /^L/.test(d.id) ? 'k_l' : 'arc', d.id, d.ok, d.n); else if(d.k === 'review') xong('voc'); else if(d.k === 'grammar') xong('gr'); });
  window.addEventListener('i8:his', function(e){ var d = e.detail || {}; if(d.id) xong(/^MG:/.test(d.id) ? 'mg_' + d.id[3] : /^G9/.test(d.id) ? 'g9' : /^SL:/.test(d.id) ? 'sol' : 'gt', d.id, d.ok, d.n); });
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
  /* kho trả dữ liệu đã khoá, không cho sửa: chép ra bản riêng rồi mới cộng. Thiếu bước này thì lần gửi nào cũng hỏng (lỗi 25 đến 27/12/2026: cả lớp không ghi được lượt nào) */
  function ban(s){ return has(s) ? JSON.parse(JSON.stringify(s.data() || {})) : {}; }
  /* ================= Độ mượt của máy, cho Đài quan sát =================
     m = {mã máy: {k loại máy, g card, w màn hình, c nhân, r RAM, l chế độ nhẹ, at, d: {ngày: [giây dưới 15 khung, dưới 24, dưới 40, dưới 55, từ 55, số lần khựng, khựng lâu nhất (ms), mức tự giảm, đông nhất]}}}
     Không ghi lượt riêng: đi kèm lần gửi có sẵn. Chỉ Thầy đọc được. */
  var MF = {}, MT = null, MI = null, mid = '';
  function loai(){ var u = navigator.userAgent || '', p = navigator.maxTouchPoints > 1, h = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && p ? 'iPad' : /Android/.test(u) ? (/Mobile/.test(u) ? 'Điện thoại Android' : 'Máy tính bảng Android') : /CrOS/.test(u) ? 'Chromebook' : /Windows/.test(u) ? 'Máy Windows' : /Macintosh/.test(u) ? 'Máy Mac' : /Linux/.test(u) ? 'Máy Linux' : 'Máy khác', b = /Edg\//.test(u) ? 'Edge' : /CocCoc|coc_coc/i.test(u) ? 'Cốc Cốc' : /OPR\//.test(u) ? 'Opera' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : ''; return h + (b ? ', ' + b : ''); }
  function card(R){ try{ var g = R.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'), s = String(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER) || ''), m = /ANGLE \([^,]*, *([^,]*)/.exec(s); s = m ? m[1] : s; return s.replace(/\(0x[0-9a-f]+\)|Direct3D.*|OpenGL.*|ANGLE Metal Renderer: *|\((?:R|TM)\)|, or similar/gi, '').replace(/\s+/g, ' ').trim().slice(0, 48); }catch(x){ return ''; } }
  window.I8_MAY = { nhan: function(fps, giay, kh, lau, lv, dong, R){
    if(!on) return; if(!MI){ try{ mid = localStorage.getItem('i8-may') || ''; }catch(e){} if(!/^[a-z0-9]{6}$/.test(mid)){ mid = ('000000' + Math.random().toString(36).slice(2)).slice(-6); try{ localStorage.setItem('i8-may', mid); }catch(e){} } MI = { k: loai(), g: card(R), w: [window.innerWidth, window.innerHeight], c: navigator.hardwareConcurrency || 0, r: navigator.deviceMemory || 0 }; }
    var d = hom(), q = MF[d] || (MF[d] = [0, 0, 0, 0, 0, 0, 0, 0, 0]); q[fps < 15 ? 0 : fps < 24 ? 1 : fps < 40 ? 2 : fps < 55 ? 3 : 4] += giay; q[5] += kh; q[6] = Math.max(q[6], Math.round(lau * 1000)); q[7] = Math.max(q[7], lv | 0); q[8] = Math.max(q[8], dong | 0);
  } };
  function cm(a, b){ Object.keys(b).forEach(function(d){ var p = a[d] || (a[d] = [0, 0, 0, 0, 0, 0, 0, 0, 0]); b[d].forEach(function(v, i){ v = +v || 0; p[i] = i < 6 ? Math.round(((+p[i] || 0) + v) * 10) / 10 : Math.max(+p[i] || 0, v); }); }); return a; }
  function mayGop(x){ x = ob(x); if(MI && MT && Object.keys(MT).length){ var l = 0, c = x[mid] || {}; try{ l = window.I8_WORLD && I8_WORLD.lite && I8_WORLD.lite() ? 1 : 0; }catch(e){} x[mid] = Object.assign({}, MI, { l: l, at: new Date().toISOString(), d: cm(ob(c.d), MT) }); }
    var g = lui(28); Object.keys(x).forEach(function(k){ var D = ob(x[k] && x[k].d); Object.keys(D).forEach(function(d){ if(d < g) delete D[d]; }); if(!Object.keys(D).length) delete x[k]; }); Object.keys(x).sort(function(a, b){ return String(x[b].at) < String(x[a].at) ? -1 : 1; }).slice(4).forEach(function(k){ delete x[k]; }); return x; }
  /* gửi: đọc số trên kho, cộng phần mới đếm, ghi lại. Mã k để biết lần gửi này kho đã nhận hay chưa */
  function gui(){
    if(!on || !db || busy) return Promise.resolve(false); if(!S && !Object.keys(Q).length) return Promise.resolve(false); busy = true; sent = Date.now(); T = Object.assign({ k: Math.random().toString(36).slice(2, 10) }, Q); Q = {}; MT = MF; MF = {}; giu();
    return Promise.resolve(doc().get()).then(function(s){
      var x = ban(s), o = cong(x, T); o.bt = x.bt; o.nb = x.nb; o.g = x.g; o = don(them(o)); try{ o.m = mayGop(x.m); }catch(e){ o.m = ob(x.m); } o.v = 1; o.n = String(window.I8_MYNAME || x.n || '').trim().slice(0, 60); o.z = window.I8_WORLD && I8_WORLD.track ? I8_WORLD.track() : 'ielts'; o.at = new Date().toISOString(); o.k = T.k; S = o;
      return doc().set(JSON.parse(JSON.stringify(o)));
    }).then(function(){ T = MT = null; busy = false; giu(); return true; }, function(){ Q = cong(T, Q); MF = cm(MT || {}, MF); T = MT = null; busy = false; giu(); return false; });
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
    Promise.resolve(doc().get()).then(function(s){ S = Object.assign({ d: {}, b: {}, h: {} }, ban(s)); nhat(S.k); on = true; last = inter = Date.now(); setTimeout(gui, 25000); }, function(){});
  });
})();
