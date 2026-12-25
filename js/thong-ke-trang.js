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
      L.push({ u: u, ten: C.name(u), khu: khu, dung: g, log: window.I8_ROOM_SECS ? I8_ROOM_SECS(u) : {}, bt: khu === 'ielts' && s.pulled ? baiTuan(s) : g && g.bt || old.bt && old.bt[u] || null });
    });
    return { nay: nay(), gio: p2(H.getHours()) + ':' + p2(H.getMinutes()), hs: L, busy: C.busy };
  }
  /* bản danh sách lớp cho báo cáo cuối tuần: chỉ ghi khi đã tải đủ, nhiều nhất mỗi giờ một lần */
  function luuLop(D){
    if(!db || D.mau || !D.hs.length || D.busy || Date.now() - luu < 36e5) return; luu = Date.now(); var o = { v: 1, at: new Date().toISOString(), ten: {}, khu: {}, bt: {} };
    D.hs.forEach(function(s){ o.ten[s.u] = String(s.ten).slice(0, 60); o.khu[s.u] = s.khu; if(s.bt) o.bt[s.u] = s.bt; });
    Promise.resolve(db.collection('dung').doc('_lop').set(o)).catch(function(){ luu = 0; });
  }
  function tai(){ if(!db) return; Promise.resolve(db.collection('dung').get()).then(function(s){ DG = {}; err = false; s.docs.forEach(function(d){ DG[d.id] = d.data() || {}; }); ve(); }, function(){ err = true; DG = DG || {}; ve(); }); }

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
  window.I8_TKT = { open: function(t){ chon(t || 'tk'); if(location.hash !== '#speakcheck') location.hash = '#speakcheck'; else route(); }, get R(){ return R; }, ve: ve };
  window.CLS_AUTH.then(function(a){ own = !!a.isOwner; db = a.db || null; if(own) route(); });
})();
