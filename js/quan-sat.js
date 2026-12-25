/* ---------- Đài quan sát: ngôi nhà riêng của Thầy trên đảo ----------
   Chỉ chủ trang vào được. Mở I8_QS.open(). Học sinh không thấy nhà này, tệp này cũng không làm gì ở máy học sinh.
   Số đếm lấy từ hồ sơ thật, không chỉ từ bộ ghi mới có ngày 25/12:
     PK          sổ XP books/{u}/xp (dòng pk_<mã trận>, dòng gộp pk_sum) và pk/{mã trận}-{u}; cùng một mã trận chỉ đếm một lần
     bài đã làm  bài tuần đã nộp, sổ XP (k_ là một bài hay một màn đạt lần đầu, pgram_ body_ là ngữ pháp, q_ là ôn từ)
     giờ học     phòng học chung (I8_ROOM_SECS)
     thời gian từng phần  dung/{u}, có từ 25/12
   Tệp này không ghi gì. */
(function(){
  'use strict';
  if(!window.CLS_AUTH) return;
  var own = false, db = null, box = null, w = '', tab = 'lop', who = '', X = {}, PK = {}, at = 0, busy = 0, DG = {}, DU = null, T = 0, hoi = 0;
  var C1 = '#257de0', MAU = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#6a4ce2', '#9aa3b2'];
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n){ return String(n).padStart(2, '0'); }
  function ngay(d){ return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function nay(){ return ngay(new Date()); }
  function dt(k){ return new Date(k + 'T12:00:00'); }
  function cg(k, n){ var d = dt(k); d.setDate(d.getDate() + n); return ngay(d); }
  function hai(k){ return cg(k, -((dt(k).getDay() + 6) % 7)); }
  function dm(k){ return k.slice(8) + '/' + k.slice(5, 7); }
  function dayOf(t){ var d = new Date(t); return isNaN(d) ? '' : ngay(d); }
  function so(n, d){ return (d && Math.abs(n) < 100 ? (+n).toFixed(d).replace(/\.0+$/, '') : String(Math.round(n))).replace('.', ','); }
  function gio(s){ var m = Math.round(s / 60); return m < 60 ? m + ' phút' : so(m / 60, 1) + ' giờ'; }
  function goi(t){ var p = String(t || '').trim().split(/\s+/); return p.length > 2 ? p.slice(-2).join(' ') : p.join(' '); }
  var TH = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  /* ================= Đọc số ================= */
  function doc(u){
    var tu = new Date(Date.now() - 62 * 864e5).toISOString();
    return Promise.resolve(db.collection('books/' + u + '/xp').where('at', '>=', tu).orderBy('at', 'desc').limit(1000).get()).then(function(s){ X[u] = s.docs.map(function(d){ return d.data() || {}; }); }, function(){ X[u] = X[u] || null; });
  }
  function tai(ep){
    if(!db || busy || !ep && Date.now() - at < 6e5) return; var C = window.I8_CLS_ALL ? I8_CLS_ALL() : { s: {} }, Q = Object.keys(C.s).filter(function(u){ return u !== C.me; }); if(!Q.length){ if(hoi++ < 40) setTimeout(function(){ tai(ep); }, 1500); return; } busy = Q.length; ve();
    Promise.resolve(db.collection('pk').get()).then(function(s){ s.docs.forEach(function(d){ var x = d.data() || {}; if(x.u && x.m) (PK[x.u] || (PK[x.u] = {}))[x.m] = x; }); }, function(){});
    Promise.resolve(db.collection('dung').get()).then(function(s){ s.docs.forEach(function(d){ DG[d.id] = d.data() || {}; }); }, function(){});
    function chay(){ var u = Q.shift(); if(!u) return; doc(u).then(function(){ busy--; if(!busy){ at = Date.now(); window.dispatchEvent(new Event('i8:clsdata')); } later(); chay(); }); } chay(); chay(); chay();
  }
  /* từng trận PK của một học sinh: {mã trận: [ngày, w|l|d|?, đối thủ, cược]} */
  function tran(u){
    var o = {}; (X[u] || []).forEach(function(e){ var c = String(e.code || ''); if(c === 'pk_sum') (e.ids || []).forEach(function(i){ if(!o[i]) o[i] = [e.day, '', '', 0]; }); else if(c.indexOf('pk_') === 0) o[c.slice(3)] = [e.day, e.r, e.on || '', +e.st || 0]; });
    var P = PK[u] || {}; Object.keys(P).forEach(function(i){ var x = P[i], q = o[i]; o[i] = [q && q[0] || dayOf(x.at), q && q[1] && q[1] !== '?' ? q[1] : x.r, x.on || q && q[2] || '', +x.s || 0]; }); return o;
  }
  /* đếm trận trong khoảng ngày [a, b): số trận, thắng, thua. Dòng gộp giữ số thắng thua của cả ngày */
  function demPK(u, a, b){
    var o = tran(u), r = { n: 0, w: 0, l: 0, d: 0, ai: {}, ng: {} }, gop = {}; (X[u] || []).forEach(function(e){ if(e.code === 'pk_sum' && e.day >= a && e.day < b) gop[e.day] = e; });
    Object.keys(o).forEach(function(i){ var x = o[i]; if(!(x[0] >= a && x[0] < b) || x[1] === '?') return; r.n++; r.ng[x[0]] = (r.ng[x[0]] || 0) + 1; if(x[2]) r.ai[x[2]] = (r.ai[x[2]] || 0) + 1; if(x[1] === 'w' || x[1] === 'l' || x[1] === 'd') r[x[1]]++; });
    /* trận đã gộp mà bản ghi riêng không còn: thắng thua lấy từ dòng gộp */
    Object.keys(gop).forEach(function(d){ var e = gop[d], thieu = (e.ids || []).filter(function(i){ return !o[i][1]; }).length; if(!thieu) return; var co = { w: 0, l: 0, d: 0 }; (e.ids || []).forEach(function(i){ var k = o[i][1]; if(co[k] != null) co[k]++; }); ['w', 'l', 'd'].forEach(function(k){ r[k] += Math.max(0, (+e[k] || 0) - co[k]); }); });
    return r;
  }
  var NH = [['bt', 'Bài tuần'], ['rl', 'Luyện Reading, Listening'], ['tv', 'Từ vựng'], ['np', 'Ngữ pháp'], ['tro', 'Trò chơi học'], ['pk', 'Đấu PK, Chuông Vàng'], ['kh', 'Việc khác']];
  var PH = { wk_r: 'bt', wk_l: 'bt', wk_w: 'bt', wk_s: 'bt', wk_v: 'bt', wk_x: 'bt', wk: 'bt', exam: 'bt', gt: 'bt', g9: 'bt', voc: 'tv', word: 'tv', game: 'tv', k_r: 'rl', k_l: 'rl', pr_r: 'rl', pr_l: 'rl', arc: 'tro', film: 'tro', food: 'tro', cafe: 'tro', pho: 'tro', gr: 'np', mg_g: 'np', mg_r: 'rl', mg_l: 'rl', pk: 'pk', see: 'pk', bell: 'pk' };
  /* những việc đã làm trong [a, b): theo nhóm và theo ngày */
  function viec(u, s, a, b){
    var r = { bt: 0, rl: 0, tv: 0, np: 0, tro: 0, pk: 0, n: 0 }, ng = {};
    function c(k, d, n){ if(!(d >= a && d < b)) return; n = n || 1; r[k] += n; r.n += n; ng[d] = (ng[d] || 0) + n; }
    ['attempts', 'essays', 'vocabex', 'spsub', 'exams'].forEach(function(k){ (s[k] || []).forEach(function(x){ if(x.at) c('bt', dayOf(x.at)); }); });
    (X[u] || []).forEach(function(e){ var k = String(e.code || ''), d = e.day; if(/^k_[RL]\d/.test(k) || /^m9_[RL]/.test(k)) c('rl', d); else if(/^k_[A-Za-z]/.test(k)) c('tro', d); else if(/^(pgram_|body_|m9_G)/.test(k)) c('np', d); else if(/^(q_vocab|q_s_rv|q_s_vt|q_s_vx)$/.test(k)) c('tv', d); else if(/^bell_/.test(k)) c('pk', d); });
    var P = demPK(u, a, b); Object.keys(P.ng).forEach(function(d){ c('pk', d, P.ng[d]); }); r.ng = ng; r.P = P; return r;
  }
  function phan(g, a, b){ var o = {}, z = 0, D = g && g.d || {}; Object.keys(D).forEach(function(k){ if(!(k >= a && k < b)) return; Object.keys(D[k]).forEach(function(f){ var n = +D[k][f][1] || 0, q = PH[f] || 'kh'; o[q] = (o[q] || 0) + n; z += n; }); }); o.z = z; return o; }

  /* ================= Điểm mạnh yếu ================= */
  var DANG = { skim: 'ý chính của đoạn', tfng: 'True / False / Not given', ynng: 'Yes / No / Not given', short: 'trả lời ngắn', note: 'điền ghi chú', diag: 'gắn nhãn hình', scan: 'tìm nhanh thông tin', flow: 'điền sơ đồ', info: 'tìm đoạn chứa ý', sent: 'điền câu', bank: 'điền từ cho sẵn', mcq: 'chọn đáp án', head: 'nối tiêu đề', ends: 'nối vế câu', two: 'chọn 2 đáp án', feat: 'nối tên người', summ: 'điền tóm tắt', lform: 'nghe điền mẫu đơn', trap: 'nghe câu bẫy', dict: 'chép chính tả', map: 'nghe bản đồ', lmatch: 'nghe nối ý', para: 'nghe câu nói lại', lmcq: 'nghe chọn đáp án', ltwo: 'nghe chọn 2 đáp án', lnote: 'nghe điền ghi chú', lflow: 'nghe điền sơ đồ', who: 'nghe ai nói gì', num: 'nghe số', spell: 'nghe đánh vần' }, YX = null;
  function suc(s, tu){
    var o = { R: [0, 0], L: [0, 0], V: [0, 0], N: [0, 0] }, y = {}; if(!YX){ YX = {}; ((window.I8_KHO || {}).ex || []).forEach(function(e){ YX[e.id] = e.y; }); }
    function c(k, a, b){ if(b > 0 && a >= 0){ o[k][0] += Math.min(a, b); o[k][1] += b; } }
    (s.attempts || []).forEach(function(a){ if(dayOf(a.at) < tu) return; var q = String(a.section || ''); c(/dict/.test(q) ? 'N' : /listen/.test(q) ? 'L' : 'R', +a.score, +a.total); });
    (s.vocabex || []).forEach(function(x){ if(dayOf(x.at) >= tu) c('V', x.score1, x.total1); }); (s.exams || []).forEach(function(x){ if(dayOf(x.at) >= tu) c(x.sk === 'l' ? 'L' : 'R', x.score, x.total); });
    var K = s.kho || {}; Object.keys(K).forEach(function(id){ var z = K[id], f = +z.f, n = +z.n; if(!(n > 0) || !(f >= 0) || !/^[RL]\d/.test(id) || String(z.d || '') < tu) return; c(id[0], f, n); var t = YX[id]; if(t && DANG[t]){ var q = y[t] || (y[t] = [0, 0]); q[0] += f; q[1] += n; } });
    var r = { y: y }; Object.keys(o).forEach(function(k){ r[k] = o[k][1] >= 8 ? o[k][0] / o[k][1] : null; }); r.yeu = Object.keys(y).filter(function(k){ return y[k][1] >= 4 && y[k][0] / y[k][1] < .65; }).sort(function(a, b){ return y[a][0] / y[a][1] - y[b][0] / y[b][1]; }).slice(0, 3).map(function(k){ return [DANG[k], y[k][0] / y[k][1]]; }); return r;
  }
  var KN = [['R', 'Reading'], ['L', 'Listening'], ['N', 'Chép chính tả'], ['V', 'Từ vựng']];

  /* ================= Gom một lần cho cả trang ================= */
  function gom(){
    if(window.I8_QS_MAU) return window.I8_QS_MAU; var C = window.I8_CLS_ALL ? I8_CLS_ALL() : { s: {} }, G = window.I8_TKT && I8_TKT.gop ? I8_TKT.gop() : { hs: [] }, N = {}, H = nay(), W = w || hai(H), B = cg(W, 7), A = cg(W, -7); G.hs.forEach(function(h){ N[h.u] = h; });
    var L = Object.keys(C.s).filter(function(u){ return u !== C.me; }).map(function(u){
      var s = C.s[u], h = N[u] || { log: {}, khu: 'ielts' }, log = h.log || {}, g = DG[u] || h.dung, a = 0, b = 0, d7 = [], cuoi = ''; for(var i = 0; i < 7; i++){ var x = +log[cg(W, i)] || 0; d7.push(x); a += x; b += +log[cg(A, i)] || 0; }
      Object.keys(log).forEach(function(k){ if(log[k] >= 60 && k > cuoi) cuoi = k; }); (X[u] || []).forEach(function(e){ if(e.day > cuoi && !/^(gift_|buy_|pk_sum)/.test(e.code)) cuoi = e.day; }); (s.days || []).forEach(function(k){ if(String(k) > cuoi && /^\d{4}-/.test(k)) cuoi = String(k).slice(0, 10); });
      var due = 0, tt = nay(); (s.words || []).forEach(function(q){ if(q.due && q.due <= tt && q.stage < 6) due++; });
      var ten = C.name(u); if(!ten || /^u_/.test(ten)) ten = String(g && g.n || '').trim() || 'Chưa ghi tên'; return { u: u, ten: ten, khu: h.khu, log: log, gio: a, gioT: b, d7: d7, v: viec(u, s, W, B), vT: viec(u, s, A, W), ph: phan(g, W, B), suc: suc(s, cg(H, -42)), cuoi: cuoi, due: due, tu: (s.words || []).length, bt: h.bt, s: s, xp: (X[u] || []).reduce(function(z, e){ return e.day >= W && e.day < B && !/^gift_/.test(e.code) ? z + (+e.xp || 0) : z; }, 0), co: X[u] != null };
    }).filter(function(x){ return x.ten; });
    L.forEach(function(x){ x.can = can(x, H, W); }); return { L: L, w: W, nay: H, het: B <= H, busy: busy || C.busy };
  }
  /* học sinh này cần gì: nhiều nhất ba việc, việc gấp trước. [mức 1 gấp | 2 nên | 3 tốt, chữ to, chữ nhỏ] */
  function can(x, H, W){
    var o = [], ng = x.cuoi ? Math.round((dt(H) - dt(x.cuoi)) / 864e5) : 99, bt = x.bt || {}, K = Object.keys(bt).map(Number).sort(function(a, b){ return a - b; }), k = K[K.length - 2], q = k && bt[k], s = x.s; /* tuần mới nhất vừa giao thì chưa nhắc, xét tuần trước đó */
    if(ng >= 4) o.push([1, 'Nhắc vào học lại', ng > 60 ? 'Chưa thấy học buổi nào.' : 'Đã ' + ng + ' ngày không học.']);
    if(q && q[1] && q[0] / q[1] < .5) o.push([1, 'Làm nốt bài tuần ' + k, 'Mới xong ' + q[0] + '/' + q[1] + ' phần.']);
    var S = KN.filter(function(z){ return x.suc[z[0]] != null; }).sort(function(a, b){ return x.suc[a[0]] - x.suc[b[0]]; })[0]; if(S && x.suc[S[0]] < .65) o.push([x.suc[S[0]] < .5 ? 1 : 2, 'Luyện thêm ' + S[1], 'Đúng ' + Math.round(x.suc[S[0]] * 100) + '%' + (x.suc.yeu.length ? ', yếu nhất dạng ' + x.suc.yeu[0][0] + ' (' + Math.round(x.suc.yeu[0][1] * 100) + '%)' : '') + '.']);
    if(x.due >= 30) o.push([2, 'Ôn từ vựng', x.due + ' từ đã đến ngày ôn mà chưa ôn.']);
    if(x.khu === 'ielts'){ var m = cg(H, -14); if(!(s.essays || []).some(function(e){ return dayOf(e.at) >= m; })) o.push([2, 'Viết một bài Writing', 'Hai tuần nay chưa nộp bài viết nào.']); if(!(s.spsub || []).some(function(e){ return dayOf(e.at) >= m; })) o.push([2, 'Luyện nói', 'Hai tuần nay chưa nộp bài nói nào.']); }
    if(x.v.n > 8 && x.v.pk / x.v.n > .6) o.push([2, 'Bớt PK, làm thêm bài', x.v.pk + ' trong ' + x.v.n + ' việc tuần này là đấu PK.']);
    o.sort(function(a, b){ return a[0] - b[0]; }); if(!o.length) o.push([3, 'Đang học tốt', 'Giữ nhịp như bây giờ là ổn.']); return o.slice(0, 3);
  }

  /* ================= Vẽ biểu đồ (SVG) ================= */
  function cot(V, o){ /* V: [[nhãn, số, chữ trên cột, số tuần trước, chữ khi rê]] */
    o = o || {}; var W = o.w || (window.innerWidth < 700 ? 430 : 640), H = o.h || 250, B = 34, Tt = 26, n = V.length, st = W / n, mx = Math.max.apply(null, V.map(function(v){ return Math.max(v[1], v[3] || 0); }).concat([o.min || 1])), cw = Math.min(o.cw || 46, st * .62), y = function(v){ return Tt + (H - Tt - B) * (1 - v / mx); }, z = y(0);
    var h = '<svg class="qs-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.t || '') + '"><line x1="0" x2="' + W + '" y1="' + z + '" y2="' + z + '" stroke="var(--ql)" stroke-width="1.5"/>';
    V.forEach(function(v, i){ var cx = st * (i + .5), t = v[1] ? Math.min(y(v[1]), z - 3) : z, r = Math.min(4, (z - t) / 2), x = cx - cw / 2; h += '<g><title>' + esc(v[4] || v[0] + ': ' + v[2]) + '</title><rect x="' + (cx - st / 2) + '" y="0" width="' + st + '" height="' + H + '" fill="transparent"/>'; if(v[1]) h += '<path d="M' + x + ' ' + z + 'V' + (t + r) + 'Q' + x + ' ' + t + ' ' + (x + r) + ' ' + t + 'H' + (x + cw - r) + 'Q' + (x + cw) + ' ' + t + ' ' + (x + cw) + ' ' + (t + r) + 'V' + z + 'Z" fill="' + (v[5] || C1) + '"/>';
      if(v[3] != null) h += '<line x1="' + (cx - cw / 2 - 5) + '" x2="' + (cx + cw / 2 + 5) + '" y1="' + y(v[3]) + '" y2="' + y(v[3]) + '" stroke="var(--qi)" stroke-width="2.5" stroke-dasharray="5 4"/>';
      h += '<text x="' + cx + '" y="' + ((v[3] != null && t - y(v[3]) > -4 && t - y(v[3]) < 26 ? y(v[3]) : t) - 7) + '" text-anchor="middle" class="s">' + esc(v[2]) + '</text><text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" class="n">' + esc(v[0]) + '</text></g>'; }); return h + '</svg>';
  }
  function tron(V, giua, nho){ /* V: [[tên, số, chữ]] theo thứ tự màu cố định */
    var z = V.reduce(function(a, v){ return a + v[1]; }, 0); if(!z) return ''; var R = 82, r = 52, a = -Math.PI / 2, h = '<svg viewBox="-100 -100 200 200" class="qs-tr" role="img" aria-label="Biểu đồ tròn">';
    V.forEach(function(v){ if(!v[1]) return; var b = a + Math.PI * 2 * v[1] / z, lg = b - a > Math.PI ? 1 : 0, c = Math.cos, s = Math.sin, tip = '<title>' + esc(v[0] + ': ' + v[2] + ', ' + Math.round(v[1] / z * 100) + '%') + '</title>'; if(v[1] / z > .999) h += '<circle r="' + (R + r) / 2 + '" fill="none" stroke="' + v[3] + '" stroke-width="' + (R - r) + '">' + tip + '</circle>'; else h += '<path d="M' + R * c(a) + ' ' + R * s(a) + 'A' + R + ' ' + R + ' 0 ' + lg + ' 1 ' + R * c(b) + ' ' + R * s(b) + 'L' + r * c(b) + ' ' + r * s(b) + 'A' + r + ' ' + r + ' 0 ' + lg + ' 0 ' + r * c(a) + ' ' + r * s(a) + 'Z" fill="' + v[3] + '" stroke="var(--qs)" stroke-width="2">' + tip + '</path>'; a = b; });
    h += '<text y="2" text-anchor="middle" class="g">' + esc(giua) + '</text><text y="20" text-anchor="middle" class="n">' + esc(nho) + '</text></svg><ul class="qs-cg">'; V.slice().sort(function(a, b){ return b[1] - a[1]; }).forEach(function(v){ if(v[1]) h += '<li><i style="background:' + v[3] + '"></i><span>' + esc(v[0]) + '</span><b>' + Math.round(v[1] / z * 100) + '%</b><small>' + esc(v[2]) + '</small></li>'; }); return '<div class="qs-dn">' + h + '</ul></div>';
  }
  function thanh(V, mx){ return '<div class="qs-th">' + V.map(function(v){ return '<div' + (v[4] ? ' data-u="' + esc(v[4]) + '" role="button" tabindex="0"' : '') + ' title="' + esc(v[3] || '') + '"><span>' + esc(v[0]) + '</span><em><i style="width:' + Math.max(v[1] ? 1 : 0, v[1] / mx * 100).toFixed(1) + '%"></i></em><b>' + esc(v[2]) + '</b></div>'; }).join('') + '</div>'; }
  function the(t, p, h, c){ return '<section class="qs-k ' + (c || '') + '"><h3>' + esc(t) + '</h3>' + (p ? '<p>' + esc(p) + '</p>' : '') + h + '</section>'; }
  function hon(a, b, dv){ if(!b) return a ? 'tuần trước chưa có' : ''; var d = a - b; return d === 0 ? 'bằng tuần trước' : (d > 0 ? '▲ hơn ' : '▼ kém ') + 'tuần trước ' + dv(Math.abs(d)); }
  function nhom(o, f){ return NH.map(function(n, i){ return [n[1], o[n[0]] || 0, f(o[n[0]] || 0), MAU[i]]; }); }
  var DAU = { 1: ['!', 'Gấp'], 2: ['→', 'Nên'], 3: ['✓', 'Tốt'] };
  function canH(c){ return '<ul class="qs-cn">' + c.map(function(x){ return '<li class="m' + x[0] + '"><em title="' + DAU[x[0]][1] + '">' + DAU[x[0]][0] + '</em><span><b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></span></li>'; }).join('') + '</ul>'; }

  function lop(D){
    var L = D.L, t = function(f){ return L.reduce(function(z, x){ return z + f(x); }, 0); }, hoc = L.filter(function(x){ return x.gio >= 300 || x.v.n; }).length, hocT = L.filter(function(x){ return x.gioT >= 300 || x.vT.n; }).length, g = t(function(x){ return x.gio; }), gT = t(function(x){ return x.gioT; }), bai = t(function(x){ return x.v.n - x.v.pk; }), baiT = t(function(x){ return x.vT.n - x.vT.pk; });
    /* một trận có hai người: mỗi mã trận chỉ đếm một lần cho cả lớp */
    var M = {}, MT = {}; L.forEach(function(x){ var o = tran(x.u); Object.keys(o).forEach(function(i){ if(o[i][1] === '?') return; if(o[i][0] >= D.w && o[i][0] < cg(D.w, 7)) M[i] = 1; else if(o[i][0] >= cg(D.w, -7) && o[i][0] < D.w) MT[i] = 1; }); }); var pk = D.pk != null ? D.pk : Object.keys(M).length, pkT = D.pkT != null ? D.pkT : Object.keys(MT).length;
    var h = '<div class="qs-so">' + [[hoc + '<small>/' + L.length + '</small>', 'học sinh vào học', hon(hoc, hocT, function(d){ return d + ' học sinh'; })], [so(g / 3600, 1) + '<small> giờ</small>', 'cả lớp ngồi học', hon(Math.round(g / 60), Math.round(gT / 60), function(d){ return gio(d * 60); })], [so(bai), 'bài đã làm xong', hon(bai, baiT, function(d){ return d + ' bài'; })], [so(pk), 'trận PK', hon(pk, pkT, function(d){ return d + ' trận'; })]].map(function(x){ return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span><i>' + esc(x[2]) + '</i></div>'; }).join('') + '</div>';
    var gap = L.filter(function(x){ return x.can[0][0] === 1; }).sort(function(a, b){ return b.can.filter(function(c){ return c[0] === 1; }).length - a.can.filter(function(c){ return c[0] === 1; }).length || a.gio - b.gio; });
    h += the('Cần Thầy để ý trước', gap.length ? gap.length + ' học sinh. Bấm vào tên để xem kỹ.' : '', gap.length ? '<div class="qs-gp">' + gap.slice(0, 8).map(function(x){ return '<button type="button" data-u="' + esc(x.u) + '"><b>' + esc(x.ten) + '</b><span>' + esc(x.can[0][1]) + '</span><small>' + esc(x.can[0][2]) + '</small></button>'; }).join('') + '</div>' + (gap.length > 8 ? '<p class="qs-c">Còn ' + (gap.length - 8) + ' học sinh nữa: ' + esc(gap.slice(8).map(function(x){ return goi(x.ten); }).join(', ')) + '.</p>' : '') : '<p>Không có học sinh nào cần nhắc gấp.</p>', 'r');
    h += the('Lớp học ngày nào nhiều', 'Cột xanh là tuần này, vạch đứt là cùng ngày tuần trước.', cot(TH.map(function(n, i){ var a = t(function(x){ return x.d7[i]; }), b = t(function(x){ return +x.log[cg(D.w, i - 7)] || 0; }); return [n, a / 60, a >= 60 ? (a >= 3600 ? so(a / 3600, 1) + 'g' : Math.round(a / 60) + 'p') : cg(D.w, i) > D.nay ? '' : '0', b / 60, n + ' ' + dm(cg(D.w, i)) + ': ' + gio(a) + '. Tuần trước: ' + gio(b)]; }), { t: 'Giờ học của cả lớp theo từng ngày' }));
    var P = {}; L.forEach(function(x){ Object.keys(x.ph).forEach(function(k){ P[k] = (P[k] || 0) + x.ph[k]; }); }); var V = {}; L.forEach(function(x){ NH.forEach(function(n){ V[n[0]] = (V[n[0]] || 0) + (x.v[n[0]] || 0); }); });
    var coPh = P.z >= 1800, tr = coPh ? tron(nhom(P, function(s){ return gio(s); }), gio(P.z), 'đo được') : tron(nhom(V, function(n){ return n + ' lần'; }), so(t(function(x){ return x.v.n; })), 'việc đã làm');
    h += the('Lớp dành thời gian cho gì', coPh ? 'Tính theo số phút ở trong từng phần' + (D.w <= '2026-12-25' ? '. Web bắt đầu đo từ chiều 25/12.' : '.') : 'Tính theo số việc đã làm trong tuần.', tr || '<p>Tuần này chưa có số.</p>');
    var S = L.slice().sort(function(a, b){ return b.gio - a.gio || b.v.n - a.v.n; }), mx = Math.max(3600, S.length ? S[0].gio : 0); h += the('Ai học nhiều, ai học ít', 'Giờ học trong tuần. Bấm vào tên để xem riêng học sinh đó.', thanh(S.map(function(x){ return [x.ten, x.gio, x.gio >= 60 ? gio(x.gio) : x.v.n ? x.v.n + ' việc' : 'chưa học', x.ten + ': ' + gio(x.gio) + ', ' + x.v.n + ' việc đã làm', x.u]; }), mx), 'r');
    var K = KN.map(function(k){ var A = L.map(function(x){ return x.suc[k[0]]; }).filter(function(v){ return v != null; }); return [k[1], A.length ? A.reduce(function(a, b){ return a + b; }, 0) / A.length * 100 : 0, A.length ? Math.round(A.reduce(function(a, b){ return a + b; }, 0) / A.length * 100) + '%' : 'chưa đủ bài', null, A.length + ' học sinh có đủ bài để tính']; }); h += the('Lớp mạnh gì, yếu gì', 'Phần trăm câu đúng, tính 6 tuần gần nhất.', cot(K, { min: 100, h: 230, cw: 64, t: 'Phần trăm đúng theo kỹ năng' }));
    var Q = L.filter(function(x){ return x.v.P.n; }).sort(function(a, b){ return b.v.P.n - a.v.P.n || b.v.P.w - a.v.P.w; }); h += the('Đấu PK trong tuần', Q.length ? pk + ' trận, ' + Q.length + ' học sinh tham gia.' : '', Q.length ? '<table class="qs-b"><thead><tr><th>Học sinh</th><th>Trận</th><th>Thắng</th><th>Thua</th></tr></thead><tbody>' + Q.slice(0, 8).map(function(x){ var p = x.v.P; return '<tr data-u="' + esc(x.u) + '"><td>' + esc(x.ten) + '</td><td><b>' + p.n + '</b></td><td>' + p.w + '</td><td>' + p.l + '</td></tr>'; }).join('') + '</tbody></table>' + (Q.length > 8 ? '<p class="qs-c">Còn lại: ' + esc(Q.slice(8).map(function(x){ return goi(x.ten) + ' ' + x.v.P.n; }).join(', ')) + '.</p>' : '') : '<p>Tuần này chưa có trận nào.</p>');
    return h;
  }
  function rieng(D){
    var L = D.L.slice().sort(function(a, b){ return a.ten.localeCompare(b.ten, 'vi'); }); if(!L.length) return ''; var x = L.filter(function(q){ return q.u === who; })[0] || L[0]; who = x.u;
    var h = '<div class="qs-ds">' + L.map(function(q){ return '<button type="button" data-u="' + esc(q.u) + '" class="' + (q.u === who ? 'on' : '') + '" aria-pressed="' + (q.u === who) + '"><i class="m' + q.can[0][0] + '"></i>' + esc(q.ten) + '</button>'; }).join('') + '</div>';
    h += '<section class="qs-k r qs-hs"><div><h2>' + esc(x.ten) + '</h2><p>' + (x.cuoi ? 'Học gần nhất: ' + (x.cuoi === D.nay ? 'hôm nay' : x.cuoi === cg(D.nay, -1) ? 'hôm qua' : dm(x.cuoi)) : 'Chưa thấy buổi học nào') + (x.tu ? ' · Sổ từ có ' + x.tu + ' từ' : '') + '</p><div class="qs-s3">' + [[gio(x.gio), 'giờ học'], [x.v.n - x.v.pk, 'bài đã làm'], [x.v.P.n, 'trận PK'], [so(x.xp), 'XP nhận được']].map(function(q){ return '<span><b>' + esc(q[0]) + '</b>' + q[1] + '</span>'; }).join('') + '</div></div><div><h3>Học sinh này cần</h3>' + canH(x.can) + '</div></section>';
    var d14 = []; for(var i = 13; i >= 0; i--){ var k = cg(D.het ? cg(D.w, 6) : D.nay, -i), v = +x.log[k] || 0; d14.push([k.slice(8), v / 60, v >= 60 ? Math.round(v / 60) + '' : '', null, dm(k) + ': ' + gio(v)]); } h += the('14 ngày gần nhất', 'Mỗi cột là số phút học trong một ngày.', cot(d14, { cw: 26, min: 30, t: 'Số phút học mỗi ngày' }));
    var coPh = x.ph.z >= 600; h += the('Dành thời gian cho gì', coPh ? 'Theo số phút trong tuần.' : 'Theo số việc đã làm trong tuần.', (coPh ? tron(nhom(x.ph, gio), gio(x.ph.z), 'đo được') : tron(nhom(x.v, function(n){ return n + ' lần'; }), String(x.v.n), 'việc đã làm')) || '<p>Tuần này chưa làm gì.</p>');
    var tbk = {}; KN.forEach(function(k){ var A = D.L.map(function(q){ return q.suc[k[0]]; }).filter(function(v){ return v != null; }); tbk[k[0]] = A.length ? A.reduce(function(a, b){ return a + b; }, 0) / A.length * 100 : null; });
    h += the('Mạnh gì, yếu gì', 'Phần trăm đúng trong 6 tuần. Vạch đứt là trung bình của lớp.', cot(KN.map(function(k){ var v = x.suc[k[0]]; return [k[1], v == null ? 0 : v * 100, v == null ? 'chưa đủ bài' : Math.round(v * 100) + '%', tbk[k[0]], k[1] + ': ' + (v == null ? 'chưa đủ bài để tính' : Math.round(v * 100) + '%') + (tbk[k[0]] != null ? ', cả lớp ' + Math.round(tbk[k[0]]) + '%' : '')]; }), { min: 100, h: 230, cw: 60, t: 'Phần trăm đúng' }) + (x.suc.yeu.length ? '<p class="qs-c"><b>Hay sai:</b> ' + esc(x.suc.yeu.map(function(y){ return y[0] + ' (đúng ' + Math.round(y[1] * 100) + '%)'; }).join(', ')) + '.</p>' : ''));
    var bt = x.bt || {}, T = Object.keys(bt).map(Number).sort(function(a, b){ return a - b; }).slice(-6); h += the('Bài tuần đã xong', T.length ? 'Số phần đã xong trên số phần được giao.' : '', T.length ? cot(T.map(function(k){ var q = bt[k]; return ['Tuần ' + k, q[1] ? q[0] / q[1] * 100 : 0, q[0] + '/' + q[1]]; }), { min: 100, h: 220, cw: 54, t: 'Phần trăm bài tuần đã xong' }) : '<p>Chưa có bài tuần nào.</p>');
    var P = x.v.P, ai = Object.keys(P.ai).sort(function(a, b){ return P.ai[b] - P.ai[a]; }); if(P.n) h += the('Đấu PK trong tuần', '', '<div class="qs-s3"><span><b>' + P.n + '</b>trận</span><span><b>' + P.w + '</b>thắng</span><span><b>' + P.l + '</b>thua</span></div>' + (ai.length ? '<p class="qs-c">Hay đấu với: ' + esc(ai.slice(0, 4).map(function(a){ return a + ' (' + P.ai[a] + ')'; }).join(', ')) + '.</p>' : ''));
    return h;
  }

  /* ================= Trang ================= */
  function css(){ var s = el('style'); s.textContent = '.qs{--qs:#fff;--qi:#1d2433;--qm:#5a6476;--ql:#dde3ec;--qb:#eef3fa;position:fixed;inset:0;z-index:2147482500;background:var(--qb);color:var(--qi);overflow:auto;font-size:16px;line-height:1.45;-webkit-overflow-scrolling:touch}html.dk .qs{--qs:#1c2230;--qi:#f1f4fa;--qm:#a9b3c6;--ql:#36405a;--qb:#121723}.qs *{box-sizing:border-box}.qs h2,.qs h3,.qs p{margin:0;color:inherit}.qs button{font:inherit;color:inherit;cursor:pointer}.qs button:focus-visible,.qs [role=button]:focus-visible{outline:3px solid #f2a600;outline-offset:2px}' +
    '.qs-d{position:sticky;top:0;z-index:2;background:var(--qs);border-bottom:1px solid var(--ql);display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;padding:12px clamp(14px,3vw,34px)}.qs-d h1{margin:0;font-size:24px;line-height:1.1;color:var(--qi)}.qs-tb{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--qb)}.qs-tb button{border:0;background:none;border-radius:11px;padding:9px 16px;font-weight:700;min-height:44px}.qs-tb button.on{background:#257de0;color:#fff}.qs-w{display:flex;align-items:center;gap:6px;margin-left:auto;font-weight:700}.qs-w button,.qs-x{border:1.5px solid var(--ql);background:var(--qs);border-radius:12px;min-width:44px;min-height:44px;font-size:20px;font-weight:700}.qs-w button:disabled{opacity:.35;cursor:default}.qs .qs-x{padding:0 16px;font-size:16px;background:var(--qi);color:var(--qs);border:0}' +
    '.qs-m{max-width:1240px;margin:0 auto;padding:18px clamp(12px,3vw,34px) 60px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.qs-m>*{min-width:0}.qs-m>.r,.qs-so,.qs-ds,.qs-n{grid-column:1/-1}.qs-n{color:var(--qm)}.qs-k{background:var(--qs);border:1px solid var(--ql);border-radius:20px;padding:20px 22px}.qs-k h3{font-size:20px;line-height:1.25}.qs-k h3+p{color:var(--qm);margin:3px 0 12px}.qs-c{color:var(--qm);margin-top:10px!important}' +
    '.qs-so{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.qs-so div{background:var(--qs);border:1px solid var(--ql);border-radius:20px;padding:16px 20px;display:grid;gap:2px}.qs-so b{font-size:42px;line-height:1.05;font-variant-numeric:tabular-nums}.qs-so small{font-size:22px}.qs-so span{font-weight:700;font-size:17px}.qs-so i{font-style:normal;color:var(--qm);font-size:14.5px;min-height:1.4em}' +
    '.qs-gp{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.qs-gp button{text-align:left;border:1.5px solid var(--ql);border-left:6px solid #dc3c3d;border-radius:14px;background:none;padding:12px 14px;display:grid;gap:2px;align-content:start}.qs-gp b{font-size:17px}.qs-gp span{font-weight:600}.qs-gp small{color:var(--qm);font-size:14.5px}.qs-gp button:hover,.qs-th [data-u]:hover,.qs-b tr[data-u]:hover{background:var(--qb)}' +
    '.qs-svg{display:block;width:100%;height:auto}.qs-svg .s{font-size:17px;font-weight:800;fill:var(--qi)}.qs-svg .n{font-size:15.5px;fill:var(--qm);font-weight:600}.qs-dn{display:grid;grid-template-columns:minmax(150px,220px) minmax(0,1fr);gap:20px;align-items:center}.qs-tr .g{font-size:21px;font-weight:800;fill:var(--qi)}.qs-tr .n{font-size:12px;fill:var(--qm);font-weight:600}.qs-cg{list-style:none;margin:0;padding:0;display:grid;gap:8px}.qs-cg li{display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:0 10px;align-items:center;line-height:1.25}.qs-cg i{width:16px;height:16px;border-radius:5px}.qs-cg b{font-variant-numeric:tabular-nums;font-size:17px}.qs-cg small{grid-column:2;color:var(--qm);font-size:14px}' +
    '.qs-th{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:2px 34px}.qs-th>div{display:grid;grid-template-columns:minmax(0,170px) minmax(0,1fr) 78px;gap:12px;align-items:center;padding:6px 8px;border-radius:10px;min-height:40px}.qs-th [data-u]{cursor:pointer}.qs-th span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}.qs-th em{height:18px;display:block}.qs-th em i{display:block;height:100%;background:#257de0;border-radius:0 4px 4px 0}.qs-th b{font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.qs-b{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.qs-b th{text-align:right;font-size:14px;color:var(--qm);font-weight:600;padding:6px 8px}.qs-b td{text-align:right;padding:9px 8px;border-top:1px solid var(--ql);font-size:16px}.qs-b th:first-child,.qs-b td:first-child{text-align:left;font-weight:600}.qs-b tr[data-u]{cursor:pointer}' +
    '.qs-ds{display:flex;flex-wrap:wrap;gap:8px}.qs-ds button{border:1.5px solid var(--ql);background:var(--qs);border-radius:99px;padding:8px 15px;min-height:42px;font-weight:600;display:inline-flex;gap:8px;align-items:center}.qs-ds button.on{background:#257de0;border-color:#257de0;color:#fff}.qs-ds i{width:10px;height:10px;border-radius:50%;background:#0aac23;box-shadow:0 0 0 2px var(--qs)}.qs-ds .m1{background:#dc3c3d}.qs-ds .m2{background:#f2a600}.qs-hs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 30px;align-items:start}.qs-hs h2{font-size:32px;line-height:1.15}.qs-hs p{color:var(--qm);margin:4px 0 14px}.qs-s3{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}.qs-s3 span{background:var(--qb);border-radius:14px;padding:10px 14px;font-size:15px;color:var(--qm);font-weight:600}.qs-s3 b{display:block;font-size:24px;line-height:1.2;color:var(--qi)}' +
    '.qs-cn{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:10px}.qs-cn li{display:flex;gap:12px;align-items:center}.qs-cn em{font-style:normal;font-weight:800;width:38px;height:38px;flex:none;border-radius:12px;display:grid;place-items:center;font-size:19px;background:#fdeaea;color:#a81f20}.qs-cn .m2 em{background:#fff0cc;color:#7a5200}.qs-cn .m3 em{background:#dff5e3;color:#086b17}.qs-cn b{display:block;font-size:18px;line-height:1.25}.qs-cn small{font-size:15px;color:var(--qm)}@media(max-width:820px){.qs-m{grid-template-columns:minmax(0,1fr);gap:12px}.qs-so{grid-template-columns:repeat(2,minmax(0,1fr))}.qs-so b{font-size:32px}.qs-hs{grid-template-columns:minmax(0,1fr)}.qs-k{padding:16px 14px}.qs-w{margin-left:0;width:100%;justify-content:space-between}.qs-d .qs-x{order:-1;margin-left:auto}.qs-d h1{order:-2;font-size:21px}.qs-tb{width:100%}.qs-tb button{flex:1}.qs-th>div{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}.qs-th em{grid-column:1/-1;grid-row:2;height:12px}.qs-dn{grid-template-columns:minmax(0,1fr);justify-items:center}.qs-cg{width:100%}}'; document.head.appendChild(s); }
  function mo(){
    if(!own && !window.I8_QS_MAU) return; if(!box){ css(); box = el('div', 'qs'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Đài quan sát'); box.setAttribute('data-ugc', '1'); box.tabIndex = -1; box.addEventListener('click', bam); box.addEventListener('keydown', function(e){ e.stopPropagation(); if(e.key === 'Escape') dong(); else if((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute('role') === 'button'){ e.preventDefault(); bam(e); } }); }
    if(!box.parentNode) document.body.appendChild(box); document.documentElement.classList.add('qs-on'); w = w || hai(nay()); ve(); box.focus(); tai();
  }
  function dong(){ if(box && box.parentNode) box.remove(); document.documentElement.classList.remove('qs-on'); }
  function later(){ clearTimeout(T); T = setTimeout(ve, 500); }
  function ve(){
    if(!box || !box.parentNode) return; var D = gom(), y = box.scrollTop, H = hai(nay()); w = D.w;
    var h = '<header class="qs-d"><h1>Đài quan sát</h1><div class="qs-tb" role="tablist">' + [['lop', 'Cả lớp'], ['hs', 'Từng học sinh']].map(function(t){ return '<button type="button" role="tab" data-t="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div><div class="qs-w"><button type="button" data-w="-7" aria-label="Tuần trước"' + (cg(w, -7) < '2026-11-16' ? ' disabled' : '') + '>‹</button><span>' + (w === H ? 'Tuần này, ' : '') + dm(w) + ' đến ' + dm(cg(w, 6)) + '</span><button type="button" data-w="7" aria-label="Tuần sau"' + (w >= H ? ' disabled' : '') + '>›</button></div><button type="button" class="qs-x">Đóng</button></header><main class="qs-m">';
    if(D.busy) h += '<p class="qs-n">Đang đọc bài của từng học sinh' + (busy ? ', còn ' + busy + ' học sinh' : '') + '. Số sẽ đủ sau vài giây.</p>'; h += D.L.length ? tab === 'lop' ? lop(D) : rieng(D) : '<p class="qs-n">Đang mở danh sách lớp…</p>'; box.innerHTML = h + '</main>'; box.scrollTop = y;
  }
  function bam(e){ var t = e.target.closest('button,[data-u]'); if(!t || !box.contains(t)) return; if(t.classList.contains('qs-x')) return dong(); if(t.dataset.t){ tab = t.dataset.t; box.scrollTop = 0; return ve(); } if(t.dataset.w){ w = cg(w, +t.dataset.w); return ve(); } if(t.dataset.u){ who = t.dataset.u; if(tab !== 'hs'){ tab = 'hs'; } box.scrollTop = 0; ve(); } }
  window.addEventListener('i8:clsdata', later);
  window.I8_QS = { open: mo, close: dong, get on(){ return !!(box && box.parentNode); }, tai: tai, pk: function(u){ var o = {}, x = demPK(u, '2026-01-01', '2999-01-01'); Object.keys(x.ng).forEach(function(k){ o[k] = x.ng[k]; }); return o; }, get co(){ return at > 0; }, gom: gom };
  window.CLS_AUTH.then(function(a){ own = !!a.isOwner; db = a.db || null; });
})();
