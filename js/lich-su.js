/* Gộp mấy tệp nhỏ thành một vì trang chỉ chứa được 512 tệp. Sửa thẳng tệp này. */
/* ===== phần lich-su ===== */
/* ---------- Lịch sử học sinh: chỉ Thầy (chủ trang) thấy ----------
   Gộp vào một dòng thời gian: phim lồng tiếng (nghe giọng, xem phim), bài nói ở khu Communication (đọc từng câu), trò chơi, và bài học (Reading, Listening, viết, tự luyện nói).
   Nguồn: I8_PHIM (js/film-box.js, bộ sưu tập phim) và số liệu trang Lớp của Thầy đã tải (I8_CLS_ALL, js/teacher-class.js). Trang này không ghi gì ngoài lời Thầy nhắn.
   Mã trong dòng trò chơi (G): D01, W03, R05… là bài trong js/kho-index.js; PK:w:<tên bạn>; GT:<tuần>:<phần> là bài Communication; G9:<tuần>:<tên chủ đề> là bài lớp 9. */
(function(){
  var view = document.getElementById('viewSpk'), spk = document.getElementById('spkHost'); if(!view || !window.CLS_AUTH) return;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function dayOf(t){ var d = new Date(t); return isNaN(d) ? '' : d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function hm(t){ var d = new Date(t); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function dayName(k){ var n = new Date(), a = dayOf(n), b = dayOf(new Date(n.getFullYear(), n.getMonth(), n.getDate() - 1)), q = k.split('-'), t = q[2] + '/' + q[1]; return k === a ? 'Hôm nay, ' + t : k === b ? 'Hôm qua, ' + t : ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][new Date(+q[0], q[1] - 1, +q[2]).getDay()] + ', ' + t; }
  function sec(s){ s = Math.round(s || 0); return s < 60 ? s + ' giây' : Math.floor(s / 60) + ' phút' + (s % 60 ? ' ' + s % 60 + ' giây' : ''); }
  function stars(n){ n = Math.max(0, Math.min(3, n | 0)); return '★'.repeat(n) + '☆'.repeat(3 - n); }
  var KIND = { film: ['Phim', '#c8322a', 'M3 6h18v12H3zM7 6v12M17 6v12M3 12h4M17 12h4'], talk: ['Bài nói', '#1f7a5c', 'M4 5h16v10h-9l-4.500 4V15H4z'], game: ['Trò chơi', '#6a4fc4', 'M7 8h10a5 5 0 0 1 0 10c-2 0-3-2-5-2s-3 2-5 2A5 5 0 0 1 7 8zM8 11v4M6 13h4M16 12v.01M18 14v.01'], work: ['Bài học', '#a8620c', 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14'] };
  var own = false, who = '', kind = '', more = 60, opn = '', box = null, T = 0, sig = '', since = '', LS = 'i8-his-seen';
  try{ since = localStorage.getItem(LS) || ''; }catch(e){}

  /* ================= Gom dữ liệu ================= */
  var KX = null, GTN = { gap: 'Điền từ', tr: 'Dịch câu', rp: 'Chọn câu đáp', dl: 'Điền hội thoại', ak: 'Đặt câu hỏi', rd: 'Bài đọc', ls: 'Listening', lg: 'Listening điền từ', sp: 'Speaking', w: 'Writing' };
  function kho(id){ var K = window.I8_KHO; if(!K) return null; if(!KX){ KX = {}; (K.ex || []).concat(K.games || []).forEach(function(e){ KX[e.id] = e; }); } return KX[id] || null; }
  function game(id, r){
    if(id.indexOf('PK:') === 0){ var q = id.split(':'); r.t = 'Đấu PK' + (q[2] ? ' với ' + q.slice(2).join(':') : ''); r.r = q[1] === 'w' ? 'Thắng' : q[1] === 'l' ? 'Thua' : 'Hòa'; r.good = q[1] === 'w'; r.s = 'Cược ' + r.n0 + ' XP'; return r; }
    if(/^GT:/.test(id)){ var z = id.split(':'); r.k = 'work'; r.t = 'Communication tuần ' + z[1] + ': ' + (GTN[z[2]] || z[2]) + (z[2] === 'ls' && z[3] ? ' phần ' + (+z[3] + 1) : ''); r.s = ''; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r; }
    if(/^SL:/.test(id)){ var sl = id.split(':'); r.k = sl[2] === '3' ? 'game' : 'work'; r.t = 'Solution Unit ' + sl[1] + ': ' + (['Nhìn hình chọn từ', 'Nhìn hình gõ từ', 'Viết câu', 'Mood Hotel'][sl[2]] || ''); r.s = 'How do you feel?'; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r; }
    if(/^MG:/.test(id)){ r.k = 'work'; r.t = id[3] === 'i' ? 'Bài luyện ngắn' : 'Lớp mất gốc: ' + id.split(':').slice(2).join(':'); r.s = { g: 'Ngữ pháp', r: 'Reading', l: 'Listening', v: 'Từ vựng' }[id[3]] || ''; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r; }
    if(/^G9:/.test(id)){ r.k = 'work'; r.t = 'Lớp mất gốc, bài tuần ' + id.split(':')[1] + ': ' + id.split(':').slice(2).join(':'); r.s = ''; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r; }
    /* màn chơi mãi (S3-12: trò S, mức 3, màn 12) */
    var K = window.I8_KHO, v = K && K.vt && K.vt(id); if(v && K.gm[v.k]){ r.t = K.gm[v.k][1] + ': ' + K.TI[v.t][1] + ', màn ' + v.n; r.s = K.gm[v.k][0] + ', band ' + K.TI[v.t][2]; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r; }
    var e = kho(id), g = e && e.g && window.I8_KHO.gm[id[0]]; if(e && !e.g) r.k = 'work'; r.t = e ? (g ? g[1] + ': ' : 'Luyện thêm ' + id + ': ') + e.nm : 'Bài ' + id; r.s = g ? g[0] : e ? (id[0] === 'R' ? 'Reading' : 'Listening') + (K && K.tier && K.TI ? ', ' + K.TI[K.tier(id)][1] : '') : ''; r.r = r.ok + '/' + r.n0; r.good = r.n0 > 0 && r.ok / r.n0 >= .7; return r;
  }
  function rows(){
    var P = window.I8_PHIM, C = window.I8_CLS_ALL ? I8_CLS_ALL() : { s: {}, sect: {} }, out = [], filmed = {}, logged = {};
    if(P){
      P.list().forEach(function(f){ filmed[f.u + '/' + f.f + '/' + dayOf(f.at)] = 1; out.push({ u: f.u, n: f.n, k: 'film', at: f.at, id: 'f/' + f.u + '/' + f.key, f: f, t: (f.f === 'studio' ? 'Phim tự viết: ' : 'Lồng tiếng: ') + f.nm, s: (f.rn ? 'Vai ' + f.rn + ', ' : '') + f.nl + ' câu, ' + sec(f.d) + (f.t ? '. Đã nhắn: ' + f.t : ''), nw: f.nw }); });
      P.talks().forEach(function(x){ x.V.forEach(function(v){ var m = v.L.filter(function(l){ return l[2]; }).length; out.push({ u: x.u, n: x.n, k: 'talk', at: v.at, id: 't/' + x.u + '/' + v.k, v: v, x: x, t: v.t, s: v.L.length + ' câu' + (m ? ', ' + m + ' câu bằng micro' : ', gõ chữ') + (v.c > 1 ? ', làm ' + v.c + ' lần' : ''), r: stars(v.s), good: v.s > 1, st: 1 }); }); });
      /* cùng một trò chơi nhiều lần trong ngày thì gộp một dòng, ghi lần tốt nhất */
      P.plays().forEach(function(x){ var by = {}; x.G.forEach(function(g){ var at = new Date(g[0] * 60000).toISOString(), d = dayOf(at), k = d + '/' + g[1], o = by[k]; logged[x.u + '/' + g[1]] = 1; if(/^D\d/.test(g[1]) && filmed[x.u + '/' + g[1] + '/' + d]) return; if(o && g[1].indexOf('PK:') < 0){ o.c++; if(g[2] > o.ok) o.ok = g[2]; o.n0 = g[3]; return; } by[o ? k + g[0] : k] = { u: x.u, n: x.n, k: 'game', at: at, id: 'g/' + x.u + '/' + k + (o ? g[0] : ''), g: g[1], ok: g[2], n0: g[3], c: 1 }; });
        Object.keys(by).forEach(function(k){ var o = game(by[k].g, by[k]); if(o.c > 1) o.s += (o.s ? ', ' : '') + (o.k === 'work' ? 'làm ' : 'chơi ') + o.c + ' lần'; if(/^D\d/.test(o.g)){ o.k = 'film'; o.t = 'Lồng tiếng: ' + (kho(o.g) || { nm: o.g }).nm; o.s = 'Không có giọng lưu'; o.r = ''; } out.push(o); }); });
    }
    Object.keys(C.s).forEach(function(u){
      var s = C.s[u]; if(u === C.me && !(P && P.list().some(function(f){ return f.u === u; }))) return; var n = C.name(u);
      function w(at, t, r, good, x){ if(at) out.push({ u: u, n: n, k: 'work', at: at, id: 'w/' + u + '/' + at + t, t: t, s: x || '', r: r || '', good: good }); }
      (s.attempts || []).forEach(function(a){ var c = typeof a.score === 'number' && typeof a.total === 'number', q = C.sect[a.section] || a.section; w(a.at, (/^P\d$/.test(q) ? 'Reading ' + q : q.replace('Chép CT', 'Chép chính tả')) + ', tuần ' + (+a.week || 1), c ? a.score + '/' + a.total : '', c && a.score / a.total >= .7); });
      (s.essays || []).forEach(function(e){ e.self ? w(e.at, 'Writing tuần ' + e.week, 'Viết xong', 1, 'Trên Google Docs') : w(e.at, 'Writing Task ' + e.task + ', tuần ' + e.week, e.band ? 'Band ' + e.band : '', !!e.band, e.words + ' từ, viết trên web'); });
      (s.spsub || []).forEach(function(x){ w(x.at, 'Tự luyện Speaking tuần ' + x.week, x.sec ? Math.floor(x.sec / 60) + ':' + p2(x.sec % 60) : 'Đã nói', x.sec >= 120, x.sec ? 'Nói liền' : ''); });
      (s.vocabex || []).forEach(function(x){ w(x.at, 'Bài tập từ vựng tuần ' + x.week, x.score1 + '/' + x.total1, x.total1 && x.score1 / x.total1 >= .7); });
      /* trước khi có dòng thời gian, web chỉ nhớ ngày đạt chứ không nhớ giờ */
      var K = s.kho || {}; Object.keys(K).forEach(function(id){ var z = K[id], d = z && (z.o || z.d); if(!d || logged[u + '/' + id] || !kho(id) || /^D\d/.test(id) && P && P.list().some(function(f){ return f.u === u && f.f === id; })) return; var o = game(id, { u: u, n: n, k: /^D\d/.test(id) ? 'film' : 'game', at: d + 'T00:00:00', nt: 1, id: 'k/' + u + '/' + id, g: id, ok: +z.b || 0, n0: +z.n || 0 }); if(o.k === 'film'){ o.t = 'Lồng tiếng: ' + kho(id).nm; o.s = 'Không có giọng lưu'; o.r = ''; } else if(z.t > 1) o.s += (o.s ? ', ' : '') + 'làm ' + z.t + ' lần'; out.push(o); });
    });
    return out.filter(function(r){ return r.at; }).sort(function(a, b){ return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
  }

  /* ================= Vẽ ================= */
  function icon(k){ var i = el('span', 'ls-i'); i.style.background = KIND[k][1]; i.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + KIND[k][2] + '"/></svg>'; i.title = KIND[k][0]; return i; }
  function say(r){
    var f = el('form', 'ls-say'), i = el('input'), b = el('button', '', 'Nhắn'); i.type = 'text'; i.maxLength = 300; i.placeholder = 'Nhắn ' + r.n + ' một câu về bài nói'; i.setAttribute('aria-label', i.placeholder); i.value = r.x.t; b.type = 'submit'; f.append(i, b);
    f.addEventListener('submit', function(e){ e.preventDefault(); var t = i.value.trim(); if(!t) return i.focus(); b.disabled = true; b.textContent = 'Đang gửi…'; I8_PHIM.say(r.u, 'noi', t).then(function(){ b.textContent = 'Đã nhắn'; }, function(){ b.disabled = false; b.textContent = 'Thử lại'; }); }); i.addEventListener('input', function(){ b.disabled = false; b.textContent = 'Nhắn'; }); return f;
  }
  function said(r){
    var d = el('div', 'ls-t'), o = el('ol'); r.v.L.forEach(function(l){ var i = el('li'); i.append(el('b', '', l[0] || '(bỏ qua)'), el('u', '', '★'.repeat(l[1])), el('i', '', l[3] + (l[2] ? '' : l[0] ? ' · gõ chữ' : '') + (l[4] > 1 ? ' · thử ' + l[4] + ' lần' : '') + (l[5] >= 3 ? ' · có xem câu mẫu' : ''))); o.appendChild(i); }); d.append(o, say(r)); return d;
  }
  function line(r){
    var d = el('div', 'ls-r' + (since && !r.nt && r.at > since ? ' nw' : '')), m = el('div', 'ls-m'), a = el('div', 'ls-a'); d.append(el('span', 'ls-h', r.nt ? '' : hm(r.at)), icon(r.k)); if(!who) m.appendChild(el('b', 'ls-n', r.n)); m.append(el('span', 'ls-x', r.t), el('small', '', r.s)); d.appendChild(m); if(r.r) a.appendChild(el('span', 'ls-p' + (r.st ? ' st' : r.good ? ' ok' : ''), r.r));
    if(r.f){ var p = el('button', 'go', 'Xem phim'), h = el('button', '', 'Nghe giọng'); p.type = h.type = 'button'; p.addEventListener('click', function(){ I8_PHIM.play(r.f.u, r.f.key); }); h.addEventListener('click', function(){ I8_PHIM.hear(r.f.u, r.f.key, h); }); a.append(p, h); }
    if(r.v){ var q = el('button', 'go', opn === r.id ? 'Đóng' : 'Xem câu nói'); q.type = 'button'; q.setAttribute('aria-expanded', opn === r.id); q.addEventListener('click', function(){ opn = opn === r.id ? '' : r.id; draw(1); }); a.appendChild(q); } d.appendChild(a); return d;
  }
  function draw(force){
    if(!own || view.hidden && !force) return; if(!box){ box = el('section', 'cls-panel ls'); box.setAttribute('data-ugc', '1'); view.insertBefore(box, view.querySelector('.ls-old') || spk); css(); }
    var a = document.activeElement; if(!force && a && box.contains(a) && /^(INPUT|SELECT)$/.test(a.tagName)) return;
    var P = window.I8_PHIM, C = window.I8_CLS_ALL ? I8_CLS_ALL() : { busy: 0 }, A = rows(), N = {}; A.forEach(function(r){ N[r.u] = r.n; }); if(who && !N[who]) who = '';
    var W = who ? A.filter(function(r){ return r.u === who; }) : A, L = kind ? W.filter(function(r){ return r.k === kind; }) : W, s = JSON.stringify([who, kind, more, opn, L.length, L.slice(0, more).map(function(r){ return [r.id, r.r, r.s, r.n]; }), Object.keys(N).length, C.busy > 0, P && P.state]); if(!force && s === sig) return; sig = s; if(P) P.hush(); box.textContent = '';
    var f = el('div', 'ls-f'), sl = el('select'), o = el('option', '', 'Tất cả học sinh'), ks = el('div', 'ls-k'); o.value = ''; sl.setAttribute('aria-label', 'Chọn học sinh'); sl.appendChild(o); Object.keys(N).sort(function(x, y){ return N[x].localeCompare(N[y], 'vi'); }).forEach(function(u){ var q = el('option', '', N[u]); q.value = u; sl.appendChild(q); }); sl.value = who; sl.addEventListener('change', function(){ who = sl.value; more = 60; opn = ''; draw(1); });
    [['', 'Tất cả']].concat(Object.keys(KIND).map(function(k){ return [k, KIND[k][0]]; })).forEach(function(k){ var n = k[0] ? W.filter(function(r){ return r.k === k[0]; }).length : W.length, b = el('button', kind === k[0] ? 'on' : '', k[1] + ' ' + n); b.type = 'button'; b.setAttribute('aria-pressed', kind === k[0]); b.addEventListener('click', function(){ kind = k[0]; more = 60; opn = ''; draw(1); }); ks.appendChild(b); }); var up = el('button', 'ls-up', C.busy ? 'Đang tải…' : 'Cập nhật'); up.type = 'button'; up.disabled = !!C.busy; up.addEventListener('click', function(){ if(C.refresh) C.refresh(); draw(1); }); f.append(sl, ks); if(C.refresh) f.appendChild(up); box.appendChild(f);
    if(who){ var tk = W.filter(function(r){ return r.k === 'talk'; }), kk = (C.s && C.s[who] || {}).kho || {}, ok = Object.keys(kk).filter(function(i){ return kk[i] && kk[i].ok && kho(i); }), g = ok.filter(function(i){ return kho(i).g; }).length, u = el('div', 'ls-u'); [[W.filter(function(r){ return r.k === 'film'; }).length, 'phim lồng tiếng'], [tk.reduce(function(x, r){ return x + r.v.L.length; }, 0), 'câu đã nói'], [g, 'màn trò chơi đạt'], [ok.length - g, 'trên 100 bài luyện thêm']].forEach(function(x){ var c = el('div'); c.append(el('b', '', String(x[0])), el('span', '', x[1])); u.appendChild(c); }); box.appendChild(u); }
    if(!L.length){ box.appendChild(el('p', 'ls-e', P && P.state === 'err' ? 'Chưa tải được phim và bài nói. Thầy thử tải lại trang.' : C.busy || P && P.state === 'wait' ? 'Đang tải lịch sử của lớp…' : kind ? 'Chưa có gì trong mục này.' : 'Chưa có gì. Học sinh lồng tiếng, nói hay chơi xong là tự hiện ở đây.')); return; }
    var day = '', g2 = null; L.slice(0, more).forEach(function(r){ var k = r.nt ? r.at.slice(0, 10) : dayOf(r.at); if(k !== day){ day = k; box.appendChild(el('h4', 'ls-d', dayName(k))); g2 = el('div', 'ls-g'); box.appendChild(g2); } g2.appendChild(line(r)); if(r.v && opn === r.id) g2.appendChild(said(r)); });
    if(L.length > more){ var b = el('button', 'ls-more', 'Xem thêm ' + Math.min(60, L.length - more) + ' dòng cũ hơn'); b.type = 'button'; b.addEventListener('click', function(){ more += 60; draw(1); }); box.appendChild(b); }
  }
  function css(){ var s = el('style'); s.textContent = '.ls{padding-top:16px}.ls button{font:inherit;font-weight:700;cursor:pointer}.ls button:focus-visible,.ls select:focus-visible,.ls input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.ls-f{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.ls-f select{font:inherit;font-weight:700;font-size:16px;padding:10px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);max-width:100%}.ls-k{display:flex;flex-wrap:wrap;gap:6px}.ls-k button{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;padding:8px 15px;font-size:15px}.ls-k button.on{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}' +
    '.ls-u{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:14px 0 4px}.ls-u div{display:grid;border:1px solid var(--line);border-radius:14px;padding:10px 14px;background:var(--surface-2)}.ls-u b{font-size:26px;line-height:1.15;font-variant-numeric:tabular-nums}.ls-u span{font-size:14px;color:var(--ink-muted)}.ls-d{margin:20px 0 8px;font-size:17px}.ls-g{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface)}' +
    '.ls-r{display:grid;grid-template-columns:46px 34px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}.ls-g>.ls-r:first-child{border-top:0}.ls-r.nw{background:var(--surface-2);box-shadow:inset 4px 0 0 var(--primary)}.ls-h{font-size:14.5px;font-variant-numeric:tabular-nums;color:var(--ink-muted)}.ls-i{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;color:#fff}.ls-i svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ls-m{min-width:0;display:grid;line-height:1.35;overflow-wrap:anywhere}.ls-n{font-size:15px}.ls-x{font-size:16px}.ls-m small{font-size:14px;color:var(--ink-muted)}.ls-m small:empty{display:none}.ls-a{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}' +
    '.ls-a button,.ls-say button,.ls-more,.ls-up{border:0;border-radius:11px;padding:9px 14px;font-size:15px;background:none;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}.ls-a button.go,.ls-say button{background:var(--primary);color:var(--on-primary);box-shadow:none}.ls-a button.on{background:var(--good);color:#fff;box-shadow:none}.ls-p{font-weight:800;font-size:16px;font-variant-numeric:tabular-nums;white-space:nowrap}.ls-p.ok{color:var(--good)}.ls-p.st{color:#9a6200;letter-spacing:1px}html.dk .ls-p.st{color:#ffd27a}.ls-t{padding:4px 16px 16px 62px;border-top:1px dashed var(--line)}.ls-t ol{margin:10px 0;padding:0 0 0 22px;display:grid;gap:8px}.ls-t li{line-height:1.4}.ls-t li u{margin-left:8px;text-decoration:none;color:#9a6200;font-size:14px}html.dk .ls-t li u{color:#ffd27a}.ls-t li i{display:block;font-style:normal;font-size:14px;color:var(--ink-muted)}' +
    '.ls-say{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.ls-say input{flex:1;min-width:min(240px,100%);box-sizing:border-box;font:inherit;font-size:16px;padding:9px 13px;border-radius:11px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)}.ls-e{margin:16px 0 4px;line-height:1.5;color:var(--ink-muted)}.ls-more{display:block;margin:14px auto 0}.ls-up{margin-left:auto}.ls-up:disabled{opacity:.6;cursor:default}.ls-old{margin-top:18px;border:1px solid var(--line);border-radius:14px;padding:0 16px;background:var(--surface)}.ls-old>summary{cursor:pointer;padding:14px 0;font-weight:700}.ls-old[open]{padding-bottom:16px}' +
    '@media(max-width:640px){.ls-f select,.ls-k{width:100%}.ls-r{grid-template-columns:34px minmax(0,1fr) auto;padding:11px 12px;gap:4px 10px}.ls-h{grid-column:2;grid-row:2;font-size:13.5px}.ls-i{grid-column:1;grid-row:1}.ls-m{grid-column:2;grid-row:1}.ls-a{grid-column:3;grid-row:1}.ls-a:has(button){grid-column:1/-1;grid-row:3;justify-content:stretch;padding-top:6px}.ls-a:has(button) button{flex:1}.ls-t{padding-left:16px}}'; document.head.appendChild(s); }
  function later(){ clearTimeout(T); T = setTimeout(draw, 350); }
  /* vào trang: những dòng mới hơn lần xem trước được đánh dấu; rời trang thì ghi lại lúc xem */
  function route(){ var on = location.hash === '#speakcheck'; if(on) setTimeout(function(){ draw(1); }, 0); else if(route.was && own){ since = new Date().toISOString(); try{ localStorage.setItem(LS, since); }catch(e){} if(window.I8_PHIM) I8_PHIM.hush(); } route.was = on; }
  window.addEventListener('hashchange', route); window.addEventListener('i8:clsdata', later); if(window.I8_PHIM) I8_PHIM.on(later);
  window.CLS_AUTH.then(function(a){
    own = !!a.isOwner;
    if(own){ var d = el('details', 'ls-old'); d.appendChild(el('summary', '', 'Hỏi Speaking trên lớp (công cụ cũ)')); spk.parentNode.insertBefore(d, spk); d.appendChild(spk); route(); return; }
    /* Editor được Thầy cho vào chỉ dùng công cụ hỏi Speaking, không thấy lịch sử */
    if(a.isEditor){ view.querySelector('h2').textContent = 'Hỏi Speaking trên lớp'; view.querySelector('.nb-head p').textContent = 'Chọn học sinh, hỏi ngẫu nhiên Part 1, 2, 3, bấm giờ và ghi nhận xét.'; var t = document.querySelector('#tabSpk span'); if(t) t.textContent = 'Hỏi Speaking'; }
  });
})();
;
/* ===== phần thong-ke-trang ===== */
/* ---------- Trang Thống kê của Thầy (cùng chỗ với Lịch sử học sinh, #speakcheck) ----------
   Số do js/theo-doi.js ghi ở dung/{mã học sinh}; giờ học lấy từ phòng học chung; phần trăm bài tuần tính ngay trên máy Thầy từ bài học sinh đã nộp.
   Hình vẽ nằm ở js/thong-ke.js, dùng chung với tệp PDF gửi mỗi cuối tuần. Trang này chỉ ghi một mục: dung/_lop {at, ten, khu, bt}, để báo cáo cuối tuần biết đủ tên và bài của cả lớp. */
(function(){
  'use strict';
  var view = document.getElementById('viewSpk'), TK = window.I8_TK; if(!view || !TK || !window.CLS_AUTH) return;
  var own = false, db = null, DG = null, err = false, w = '', box = null, tab = 'tk', opn = '', luu = 0, LS = 'i8-tk-tab', T = 0, P;
  try{ tab = localStorage.getItem(LS) || 'tk'; }catch(e){}
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function nay(){ var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }

  /* phần trăm bài tuần của một học sinh IELTS, cùng cách tính với js/focus-ui.js nhưng đọc bài của học sinh đó */
  function baiTuan(s){
    var M = window.I8_WEEKMSG, F = window.I8_FU, o = {}, cur = Math.min(30, window.CLS_CUR_WEEK || 1); if(!M || !F) return null;
    function week(x){ return +x.week || 1; }
    for(var n = 1; n <= cur; n++){
      var box = document.getElementById('week' + n) || (window.I8_WORLD && I8_WORLD.wkBox ? I8_WORLD.wkBox(n) : null), K = box ? [].map.call(box.querySelectorAll('details.skill[id]'), F.kind) : [], tk = M.tasks(n), a = 0, b = 0;
      K.forEach(function(k){
        var re = k === 'reading' ? /^Reading|^Dịch/ : k === 'listening' ? /^Listening|^Chép/ : k === 'writing' ? /^Writing/ : null, L = re ? tk.filter(function(t){ return re.test(t.label); }) : [];
        if(L.length){ b += L.length; a += L.filter(function(t){ return t.kind === 'read' ? (s.attempts || []).some(function(x){ return week(x) === n && x.section === t.key; }) : t.kind === 'trans' ? (s.trans || []).some(function(x){ return week(x) === n && x.section === t.key; }) : (s.essays || []).some(function(x){ return week(x) === n && +x.task === t.key; }); }).length; return; }
        var hit = function(A, f){ return (A || []).some(function(x){ return week(x) === n && (!f || f(x)); }); }, ok = k === 'vocab' ? hit(s.vocabex) : k === 'writing' ? hit(s.essays) : k === 'speaking' ? hit(s.spsub) || hit(s.spfb) : hit(s.attempts, function(x){ return (k === 'listening') === /listen|dict/i.test(x.section || ''); }) || hit(s.exams, function(x){ return (x.sk === 'l') === (k === 'listening') && x.score > 0; });
        if(k === 'vocab' && !(window.I8_VEX && window.I8_VEX[n])) return; b++; if(ok) a++;
      });
      if(b) o[n] = [a, b];
    }
    return o;
  }
  function gop(){
    if(window.I8_TK_MAU) return window.I8_TK_MAU(nay()); /* chỉ ở bản xem thử: số liệu mẫu */
    var C = window.I8_CLS_ALL ? I8_CLS_ALL() : { s: {} }, L = [], H = new Date(), old = DG && DG._lop || {};
    Object.keys(C.s).forEach(function(u){
      var s = C.s[u], g = DG && DG[u] || null; if(u === C.me) return; var khu = g && g.z || s.zone || 'ielts'; if(!/^(ielts|gt|g9)$/.test(khu)) khu = 'ielts';
      L.push({ u: u, ten: C.name(u), khu: khu, dung: g, log: window.I8_ROOM_SECS ? I8_ROOM_SECS(u) : {}, bt: khu === 'ielts' && s.pulled ? baiTuan(s) : g && g.bt || old.bt && old.bt[u] || null, pkn: window.I8_QS && I8_QS.co ? I8_QS.pk(u) : null });
    });
    return { nay: nay(), gio: p2(H.getHours()) + ':' + p2(H.getMinutes()), hs: L, busy: C.busy };
  }
  /* bản danh sách lớp cho báo cáo cuối tuần: chỉ ghi khi đã tải đủ, nhiều nhất mỗi giờ một lần */
  function luuLop(D){
    if(!db || D.mau || !D.hs.length || D.busy || window.I8_QS && !I8_QS.co || Date.now() - luu < 36e5) return; luu = Date.now(); var o = { v: 1, at: new Date().toISOString(), ten: {}, khu: {}, bt: {}, pk: {} };
    D.hs.forEach(function(s){ o.ten[s.u] = String(s.ten).slice(0, 60); o.khu[s.u] = s.khu; if(s.bt) o.bt[s.u] = s.bt; if(s.pkn) o.pk[s.u] = s.pkn; });
    Promise.resolve(db.collection('dung').doc('_lop').set(o)).catch(function(){ luu = 0; });
  }
  function tai(){ if(!db) return; if(window.I8_QS) I8_QS.tai(); Promise.resolve(db.collection('dung').get()).then(function(s){ DG = {}; err = false; s.docs.forEach(function(d){ DG[d.id] = d.data() || {}; }); ve(); }, function(){ err = true; DG = DG || {}; ve(); }); }

  function dung(){
    if(box) return; var b = el('div', 'tk-tab'); b.setAttribute('role', 'tablist');
    [['tk', 'Thống kê'], ['his', 'Lịch sử']].forEach(function(x){ var q = el('button', '', x[1]); q.type = 'button'; q.setAttribute('role', 'tab'); q.dataset.t = x[0]; q.addEventListener('click', function(){ chon(x[0]); }); b.appendChild(q); });
    box = el('section', 'tk-tr'); box.setAttribute('data-ugc', '1'); var h = view.querySelector('.nb-head'); h.parentNode.insertBefore(b, h.nextSibling); b.parentNode.insertBefore(box, b.nextSibling);
    var s = el('style'); s.textContent = TK.css + '.tk-tab{display:inline-flex;gap:4px;padding:5px;margin:0 0 14px;border:1px solid var(--line);border-radius:16px;background:var(--surface)}.tk-tab button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:12px;padding:10px 20px;min-height:44px;background:none;color:var(--ink);cursor:pointer}.tk-tab button.on{background:var(--primary);color:var(--on-primary)}#viewSpk.tk-on .ls,#viewSpk.tk-on .ls-old{display:none!important}#viewSpk:not(.tk-on) .tk-tr{display:none}' +
      '.tk-h{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.tk-h b{font-size:18px;min-width:min(290px,60vw);text-align:center}.tk-h button{font:inherit;font-weight:700;font-size:15.5px;min-height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);padding:8px 16px;cursor:pointer}.tk-h button:disabled{opacity:.4;cursor:default}.tk-h .up{margin-left:auto}.tk-h small{color:var(--ink-muted);font-size:14px}@media(max-width:700px){.tk-h{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:8px 6px}.tk-h b{min-width:0;font-size:17px}.tk-h .tr,.tk-h .sa{padding:0;font-size:24px;line-height:1}.tk-h .tr span,.tk-h .sa span{display:none}.tk-h small{grid-column:1/3;align-self:center}.tk-h .up{grid-column:3;padding:0;width:auto;margin:0;justify-self:end;padding:6px 12px;font-size:14px;white-space:nowrap}}.tk-tab button:focus-visible,.tk-h button:focus-visible,.tk-tr [role=button]:focus-visible{outline:3px solid var(--accent);outline-offset:2px}' +
      '.tk-mau{margin:0 0 14px;padding:12px 16px;border-radius:14px;background:#ffe9b0;color:#3b2c05;font-weight:700}.tk-tr [role=button]{cursor:pointer}.tk-tr .n[role=button] b,.tk-tr th[role=button]{text-decoration:underline;text-decoration-color:var(--tk-line);text-decoration-thickness:2px;text-underline-offset:4px}.tk-tr [role=button]:hover{color:var(--tk-s1)}.tk-ct{grid-column:1/-1;background:color-mix(in srgb,var(--tk-s1) 9%,var(--tk-sur));border-radius:12px;padding:12px 16px!important;margin:2px 0 8px;font-size:15px}.tk-ct p{margin:0 0 6px}.tk-ct p:last-child{margin:0}td.tk-ct{text-align:left;height:auto}';
    document.head.appendChild(s);
    box.addEventListener('click', bam); box.addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute('role') === 'button'){ e.preventDefault(); bam(e); } });
  }
  function chon(t){ tab = t; try{ localStorage.setItem(LS, t); }catch(e){} P(); if(t === 'tk') tai(); else window.dispatchEvent(new Event('i8:clsdata')); }
  P = function(){ if(!own) return; dung(); view.classList.toggle('tk-on', tab === 'tk'); view.querySelector('h2').textContent = tab === 'tk' ? 'Thống kê lớp' : 'Lịch sử học sinh'; view.querySelector('.nb-head p').textContent = tab === 'tk' ? 'Chức năng nào được dùng, học sinh nào dùng gì, xong bao nhiêu bài, thích bài nào. Chỉ Thầy xem được trang này.' : 'Phim lồng tiếng, bài nói và trò chơi của học sinh tự lưu ở đây. Chỉ Thầy xem được trang này.';
    [].forEach.call(view.querySelectorAll('.tk-tab button'), function(b){ var o = b.dataset.t === tab; b.classList.toggle('on', o); b.setAttribute('aria-selected', o); }); };
  var R = null;
  function ve(){
    if(!own || !box || tab !== 'tk' || view.hidden) return; var D = gop(), H = TK.hai(D.nay), y = box.scrollTop; w = w || H; if(DG && !D.busy) luuLop(D); R = TK.tinh(D, w); box.textContent = '';
    var h = el('div', 'tk-h'), a = el('button', 'tr'), b = el('button', 'sa'), u = el('button', 'up', D.busy ? 'Đang tải…' : 'Cập nhật'); a.type = b.type = u.type = 'button'; a.append('‹', el('span', '', ' Tuần trước')); b.append(el('span', '', 'Tuần sau '), '›'); a.setAttribute('aria-label', 'Tuần trước'); b.setAttribute('aria-label', 'Tuần sau'); a.disabled = TK.cg(w, -7) < '2026-11-16'; b.disabled = w >= H; u.disabled = !!D.busy;
    a.addEventListener('click', function(){ w = TK.cg(w, -7); opn = ''; ve(); }); b.addEventListener('click', function(){ w = TK.cg(w, 7); opn = ''; ve(); }); u.addEventListener('click', function(){ if(window.I8_CLS_ALL) I8_CLS_ALL().refresh(); tai(); }); h.append(a, el('b', '', R.ky.ten), b, el('small', '', R.ky.phu), u); box.appendChild(h);
    if(err) box.appendChild(el('p', 'ls-e', 'Chưa tải được số liệu dùng web. Thầy bấm Cập nhật để thử lại.'));
    if(D.mau) box.appendChild(el('p', 'tk-mau', 'Đây là số liệu mẫu, tên học sinh không có thật. Lên web lớp, trang này đọc số thật của lớp.'));
    var m = el('div', 'tk'); m.innerHTML = TK.trang(R); box.appendChild(m); [].forEach.call(m.querySelectorAll('[data-cn],[data-hs]'), function(n){ n.setAttribute('role', 'button'); n.tabIndex = 0; n.setAttribute('aria-expanded', 'false'); }); if(opn) mo(opn); box.scrollTop = y;
  }
  /* bấm một chức năng: ai dùng, ai chưa. Bấm một học sinh: tuần này làm gì */
  function dong(t, x){ var p = el('p'); p.append(el('b', '', t + ' '), x); return p; }
  function mo(k){
    var c = k.slice(0, 1) === 'c', id = k.slice(1), n = [].filter.call(box.querySelectorAll(c ? '[data-cn]' : '.tk-ai [data-hs]'), function(e){ return (c ? e.dataset.cn : e.dataset.hs) === id; })[0]; if(!n) return; n.setAttribute('aria-expanded', 'true');
    if(c){ var f = R.cn.filter(function(x){ return x.id === id; })[0], d = el('div', 'tk-ct'); d.appendChild(dong('Đã dùng (' + f.ai.length + '):', f.ai.length ? f.ai.map(function(a){ return a[0] + ' (' + a[1] + ' lượt, ' + TK.phut(a[2]) + ')'; }).join(', ') : 'chưa có học sinh nào')); if(f.kh.length) d.appendChild(dong('Chưa dùng (' + f.kh.length + '):', f.kh.join(', '))); var q = n; for(var i = 0; i < 4 && q.nextElementSibling; i++) q = q.nextElementSibling; q.parentNode.insertBefore(d, q.nextSibling); return; }
    var s = R.hs.filter(function(x){ return x.u === id; })[0]; if(!s) return; var tr = el('tr'), td = el('td', 'tk-ct'), N = {}; td.colSpan = 60; TK.CN.forEach(function(x){ N[x[0]] = x[1]; });
    var F = Object.keys(s.cn).sort(function(a, b){ return s.ct[b][1] - s.ct[a][1]; }), B = Object.keys(s.bai || {}).map(function(x){ return s.bai[x]; }).sort(function(a, b){ return b[1] - a[1]; });
    td.appendChild(dong('Dùng:', F.length ? F.map(function(x){ return (N[x] || x) + ' (' + s.cn[x] + ' lượt, ' + TK.phut(s.ct[x][1] / 60) + ')'; }).join(', ') : 'chưa dùng phần nào')); if(B.length) td.appendChild(dong('Bài đã làm:', B.slice(0, 20).map(function(x){ return x[4] + ' (' + TK.phut(x[1] / 60) + (x[2] ? ', xong ' + x[2] + ' lần' + (x[3] ? ', cao nhất ' + x[3] + '%' : '') : ', chưa xong') + ')'; }).join(', ')));
    var W = Object.keys(s.bt || {}); if(W.length) td.appendChild(dong('Bài tuần:', W.slice(-5).map(function(x){ return 'tuần ' + x + ' xong ' + s.bt[x][0] + '/' + s.bt[x][1]; }).join(', '))); tr.appendChild(td); n.parentNode.parentNode.insertBefore(tr, n.parentNode.nextSibling);
  }
  function bam(e){ var n = e.target.closest && e.target.closest('[data-cn],[data-hs]'); if(!n || !box.contains(n)) return; var k = n.dataset.cn ? 'c' + n.dataset.cn : 'h' + n.dataset.hs; [].forEach.call(box.querySelectorAll('.tk-ct'), function(x){ (x.tagName === 'TD' ? x.parentNode : x).remove(); }); [].forEach.call(box.querySelectorAll('[aria-expanded=true]'), function(x){ x.setAttribute('aria-expanded', 'false'); }); if(opn === k){ opn = ''; return; } opn = k; mo(k); }

  function route(){ if(own && location.hash === '#speakcheck') setTimeout(function(){ P(); if(tab === 'tk') tai(); }, 0); }
  window.addEventListener('hashchange', route); window.addEventListener('i8:clsdata', function(){ if(location.hash !== '#speakcheck' || tab !== 'tk') return; clearTimeout(T); T = setTimeout(ve, 700); });
  /* ô "Thống kê" ở trang Lớp của Thầy và trong thế giới 3D */
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('#clsTkBtn,#clsHisBtn'); if(a) chon(a.id === 'clsTkBtn' ? 'tk' : 'his'); });
  window.I8_TKT = { open: function(t){ chon(t || 'tk'); if(location.hash !== '#speakcheck') location.hash = '#speakcheck'; else route(); }, get R(){ return R; }, ve: ve, gop: gop };
  window.CLS_AUTH.then(function(a){ own = !!a.isOwner; db = a.db || null; if(own) route(); });
})();
