
/* ---------- Khu Foundation A2 (Tiếng Anh 9 · Global Success): công tắc khu, lộ trình theo unit, từ vựng, tài liệu, lớp của thầy ---------- */
(function(){
  if(window.I8_ENTRY === undefined) window.I8_ENTRY = (location.hash || '').slice(1); /* địa chỉ lúc vừa mở web, cho cổng vào (js/gate.js) */
  var FD = window.I8_FD, view = document.getElementById('viewFd');
  if(!FD || !view) return;
  var ZK = 'i8-zone', LAST_IELTS = 'i8-zone-last';
  var me = null, db = null, isOwner = false, loaded = false;

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function A(href, cls, text){ var a = el('a', cls, text); a.href = href; return a; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function dkey(d){ d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s){ return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function unitOf(n){ for(var i = 0; i < FD.units.length; i++) if(FD.units[i].n === n) return FD.units[i]; return null; }

  /* ===== khu đang mở ===== */
  function storedZone(){ try{ var z = localStorage.getItem(ZK); return z === 'gt' || z === 'g9' ? z : 'ielts'; }catch(e){ return 'ielts'; } }
  function hashZone(h){
    if(/^fd(\/|$)/.test(h)) return 'ielts';
    if(/^gt(\/|$)/.test(h)) return 'gt';
    if(/^g9(\/|$)/.test(h)) return 'g9';
    if(/^(week-\d+|practice|achievements|class|docs)$/.test(h)) return 'ielts';
    return null;
  }
  if(/^#fd(\/|$)/.test(location.hash)){ try{ history.replaceState(null, '', '#week-1'); }catch(e){ location.hash = '#week-1'; } }
  var zone = storedZone();
  function setBody(z){ document.body.classList.toggle('zone-fd', z === 'fd'); document.body.classList.toggle('zone-gt', z === 'gt'); document.body.classList.toggle('zone-g9', z === 'g9'); document.body.classList.toggle('zone-ielts', z !== 'fd' && z !== 'gt' && z !== 'g9'); }
  setBody(zone);
  window.I8_ZONE = { get: function(){ return zone; }, set: function(z){ setZone(z === 'gt' || z === 'g9' ? z : 'ielts'); } };

  /* ===== công tắc + thanh tab Foundation ===== */
  var tabsIelts = document.querySelector('nav.tabs');
  var sw = el('div', 'zone-sw'); sw.id = 'zoneSw'; sw.setAttribute('role', 'tablist'); sw.setAttribute('aria-label', 'Chọn khu học');
  var bI = el('button', 'zs-b', null), bF = el('button', 'zs-b', null), bG = el('button', 'zs-b', null);
  bI.type = bF.type = bG.type = 'button'; bI.setAttribute('role', 'tab'); bF.setAttribute('role', 'tab'); bG.setAttribute('role', 'tab');
  bI.innerHTML = '<span class="zs-ic">⛰️</span><span class="zs-t"><b>IELTS</b></span>';
  bF.innerHTML = '<span class="zs-ic">🌱</span><span class="zs-t"><b>Foundation A2</b></span>';
  bG.innerHTML = '<span class="zs-ic">💬</span><span class="zs-t"><b>Communication</b></span>';
  sw.appendChild(bI); if(window.I8_GT) sw.appendChild(bG);
  /* khu Lớp 9 (js/grade9-zone.js) */
  var bN = null;
  if(window.I8_G9){ bN = el('button', 'zs-b', null); bN.type = 'button'; bN.setAttribute('role', 'tab'); bN.innerHTML = '<span class="zs-ic">📘</span><span class="zs-t"><b>Lớp mất gốc</b></span>'; sw.appendChild(bN); bN.addEventListener('click', function(){ location.hash = '#g9'; setZone('g9'); }); } /* khu Foundation A2 đã ẩn: giữ mã và dữ liệu, chỉ bỏ nút */
  tabsIelts.parentNode.insertBefore(sw, tabsIelts);
  var fdTabs = el('nav', 'tabs fd-tabs'); fdTabs.id = 'fdTabs'; fdTabs.setAttribute('aria-label', 'Chọn trang Foundation');
  var TAB_DEFS = [['road', '#fd', 'Lộ trình'], ['words', '#words', 'Sổ từ vựng'], ['grammar', '#grammar', 'Ngữ pháp'], ['room', '#room', 'Phòng học'], ['docs', '#fd/docs', 'Tài liệu'], ['class', '#fd/class', 'Lớp của thầy']];
  var fdTab = {};
  TAB_DEFS.forEach(function(d){
    var a = A(d[1], 'tab', null); var s = el('span', null, d[2]); a.appendChild(s); a.id = 'fdTab_' + d[0]; fdTab[d[0]] = a; fdTabs.appendChild(a);
  });
  fdTab['class'].hidden = true;
  var cDue = el('span', 'cnt due'); cDue.hidden = true; fdTab.words.appendChild(cDue);
  var cLive = el('span', 'cnt live'); cLive.hidden = true; fdTab.room.appendChild(cLive);
  var cTime = el('span', 'cnt rm-tabtime'); cTime.hidden = true; fdTab.room.appendChild(cTime);
  tabsIelts.parentNode.insertBefore(fdTabs, tabsIelts.nextSibling);
  // dùng chung số liệu của tab IELTS cho tab Foundation tương ứng
  function mirror(src, dst){ var s = document.getElementById(src); if(!s){ dst.hidden = true; return; } dst.hidden = s.hidden || !s.textContent; dst.textContent = s.textContent; dst.className = s.className; }
  setInterval(function(){
    mirror('tabDue', cDue); mirror('roomCnt', cLive);
    var rt = document.querySelector('#tabRoom .rm-tabtime'); if(rt){ cTime.hidden = rt.hidden; cTime.textContent = rt.textContent; cTime.className = rt.className; } else cTime.hidden = true;
  }, 1000);

  function paintSwitch(){
    if(bN){ bN.classList.toggle('on', zone === 'g9'); bN.setAttribute('aria-selected', zone === 'g9' ? 'true' : 'false'); }
    bI.classList.toggle('on', zone !== 'fd' && zone !== 'gt' && zone !== 'g9'); bF.classList.toggle('on', zone === 'fd'); bG.classList.toggle('on', zone === 'gt');
    bI.setAttribute('aria-selected', zone !== 'fd' && zone !== 'gt' && zone !== 'g9' ? 'true' : 'false'); bF.setAttribute('aria-selected', zone === 'fd' ? 'true' : 'false'); bG.setAttribute('aria-selected', zone === 'gt' ? 'true' : 'false');
  }
  function saveZone(z){
    try{ localStorage.setItem(ZK, z); }catch(e){}
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books').doc(me).update({ zone: z })).catch(function(){}); }catch(e){} }
  }
  function setZone(z, silent){
    if(z === zone && silent) return;
    var ch = z !== zone; zone = z; setBody(z); paintSwitch();
    if(ch){ saveZone(z); try{ window.dispatchEvent(new Event('i8:zone')); }catch(e){} }
  }
  bI.addEventListener('click', function(){
    var last = ''; try{ last = localStorage.getItem(LAST_IELTS) || ''; }catch(e){}
    location.hash = /^(week-\d+|practice|achievements|docs|class|words|grammar|room)$/.test(last) ? '#' + last : (tabsIelts.querySelector('#tabRoad').getAttribute('href') || '#week-1');
    setZone('ielts');
  });
  bF.addEventListener('click', function(){ location.hash = '#fd'; setZone('fd'); });
  bG.addEventListener('click', function(){ location.hash = '#gt'; setZone('gt'); });

  /* ===== tiến độ Foundation (lưu máy + lưu lên sổ của em để thầy xem) ===== */
  var PROG = { quiz: {}, rd: {}, gb: {}, gn: 0 };
  function pkey(){ return 'i8-fd-prog-' + (me || 'anon'); }
  function loadLocal(){ try{ var x = JSON.parse(localStorage.getItem(pkey()) || 'null'); if(x && x.quiz){ PROG = x; PROG.rd = PROG.rd || {}; PROG.gb = PROG.gb || {}; PROG.gn = PROG.gn || 0; } }catch(e){} }
  var saveT = 0;
  function saveProg(){
    PROG.at = new Date().toISOString();
    try{ localStorage.setItem(pkey(), JSON.stringify(PROG)); }catch(e){}
    clearTimeout(saveT);
    saveT = setTimeout(function(){ if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/fd').doc('progress').set({ quiz: PROG.quiz, rd: PROG.rd, gb: PROG.gb, gn: PROG.gn, at: PROG.at })).catch(function(){}); }catch(e){} } }, 800);
  }
  function mergeProg(x){
    if(!x || !x.quiz) return;
    Object.keys(x.quiz).forEach(function(k){ var a = PROG.quiz[k], b = x.quiz[k]; if(!a || (b && b[1] && b[0] / b[1] > a[0] / a[1])) PROG.quiz[k] = b; });
    ['rd', 'gb'].forEach(function(f){ var m = x[f] || {}; Object.keys(m).forEach(function(k){ var a = PROG[f][k], b = m[k]; if(!a || (b && b[1] && b[0] / b[1] > a[0] / a[1])) PROG[f][k] = b; }); });
    if((x.gn || 0) > (PROG.gn || 0)) PROG.gn = x.gn;
  }
  function grCache(){ try{ return JSON.parse(localStorage.getItem('i8-gr-cache') || '{}') || {}; }catch(e){ return {}; } }
  function savedSet(){ var o = {}; (window.I8_WORDS || []).forEach(function(w){ o[norm(w.word)] = 1; }); return o; }
  function unitProg(u){
    var ss = savedSet(), saved = u.vocab.filter(function(w){ return ss[norm(w.w)]; }).length;
    var gc = grCache(), gdone = u.grammar.filter(function(id){ return gc[id] && gc[id].status === 'done'; }).length;
    var q = PROG.quiz[String(u.n)], qpct = q && q[1] ? q[0] / q[1] : 0;
    var pct = Math.round(100 * (0.34 * (saved / u.vocab.length) + 0.33 * (gdone / u.grammar.length) + 0.33 * Math.min(1, qpct / 0.8)));
    return { saved: saved, total: u.vocab.length, gdone: gdone, gtotal: u.grammar.length, q: q || null, qpct: qpct, pct: pct };
  }

  /* ===== vẽ các trang trong #viewFd ===== */
  function ring(pct, size){
    var r = 19, c = 2 * Math.PI * r, d = c * pct / 100;
    var w = el('div', 'fd-ring'); w.style.width = w.style.height = (size || 46) + 'px';
    w.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="gr-ring-bg"/><circle cx="22" cy="22" r="19" class="gr-ring-fg" stroke-dasharray="' + d.toFixed(1) + ' ' + c.toFixed(1) + '"/></svg><b>' + pct + '%</b>';
    return w;
  }
  function head(title, sub){
    var h = el('div', 'nb-head fd-head');
    h.innerHTML = '<svg viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg>';
    var d = el('div'); d.appendChild(el('h2', null, title)); d.appendChild(el('p', null, sub)); h.appendChild(d);
    return h;
  }

  function drawRoad(){
    view.textContent = '';
    view.appendChild(head('Lộ trình Foundation A2', 'Tiếng Anh 9 · Global Success (bộ sách dùng chung toàn quốc từ năm học 2026–2027). Học theo từng unit, em có thể tự đi theo thứ tự.'));
    var tot = 0, n = 0; FD.units.forEach(function(u){ tot += unitProg(u).pct; n++; });
    var ov = el('div', 'fd-over');
    ov.appendChild(ring(Math.round(tot / Math.max(1, n)), 56));
    var ot = el('div'); ot.appendChild(el('div', 'fd-over-h', 'Em đang ở Unit ' + (nextUnit() || FD.units[0]).n));
    ot.appendChild(el('div', 'fd-over-d', FD.units.length + ' unit đã mở · ' + FD.soon.length + ' unit sắp mở'));
    ov.appendChild(ot);
    var nu = nextUnit(); if(nu) ov.appendChild(A('#fd/unit-' + nu.n, 'fd-go', 'Học tiếp Unit ' + nu.n + ' →'));
    view.appendChild(ov);
    var grid = el('div', 'fd-grid');
    FD.units.forEach(function(u){
      var p = unitProg(u), c = A('#fd/unit-' + u.n, 'fd-unit' + (p.pct >= 100 ? ' done' : '')); c.setAttribute('data-n', u.n);
      var top = el('div', 'fd-u-top'); top.appendChild(el('span', 'fd-u-ic', u.ic)); top.appendChild(el('span', 'fd-u-n', 'Unit ' + u.n)); top.appendChild(ring(p.pct, 40)); c.appendChild(top);
      c.appendChild(el('h3', null, u.title)); c.appendChild(el('p', 'fd-u-vi', u.vi)); c.appendChild(el('p', 'fd-u-goal', u.goal));
      var chips = el('div', 'fd-chips');
      chips.appendChild(el('span', 'fd-chip' + (p.saved >= p.total ? ' ok' : ''), '🔤 ' + p.saved + '/' + p.total + ' từ'));
      chips.appendChild(el('span', 'fd-chip' + (p.gdone >= p.gtotal ? ' ok' : ''), '📘 ' + p.gdone + '/' + p.gtotal + ' bài ngữ pháp'));
      chips.appendChild(el('span', 'fd-chip' + (p.qpct >= 0.8 ? ' ok' : ''), '🎯 ' + (p.q ? p.q[0] + '/' + p.q[1] : 'chưa làm')));
      c.appendChild(chips); grid.appendChild(c);
    });
    FD.soon.forEach(function(s){
      var c = el('div', 'fd-unit soon'); c.setAttribute('data-n', s.n);
      var top = el('div', 'fd-u-top'); top.appendChild(el('span', 'fd-u-ic', '🔒')); top.appendChild(el('span', 'fd-u-n', 'Unit ' + s.n)); c.appendChild(top);
      c.appendChild(el('h3', null, s.title)); c.appendChild(el('p', 'fd-u-vi', s.vi));
      c.appendChild(el('span', 'fd-chip', 'Sắp mở'));
      grid.appendChild(c);
    });
    var cards = [].slice.call(grid.children);
    cards.sort(function(a, b){ return num(a) - num(b); });
    function num(c){ return +c.getAttribute('data-n') || 99; }
    cards.forEach(function(c){ grid.appendChild(c); });
    view.appendChild(grid);
    view.appendChild(el('p', 'fd-note', 'Mẹo học: mỗi unit em làm theo thứ tự lưu từ vào sổ, học 2 bài ngữ pháp, rồi luyện từ vựng. Học trong Phòng học để tính giờ và nhận XP cùng cả lớp.'));
  }
  function nextUnit(){ for(var i = 0; i < FD.units.length; i++) if(unitProg(FD.units[i]).pct < 100) return FD.units[i]; return FD.units[FD.units.length - 1]; }

  function drawUnit(n){
    var u = unitOf(n); view.textContent = '';
    if(!u){ view.appendChild(el('p', 'nb-empty', 'Unit này chưa mở.')); view.appendChild(A('#fd', 'gr-back', '← Lộ trình')); return; }
    var p = unitProg(u);
    view.appendChild(A('#fd', 'gr-back', '← Lộ trình Foundation'));
    var hd = el('div', 'fd-uhead'); hd.appendChild(el('div', 'fd-u-ic big', u.ic));
    var t = el('div'); t.appendChild(el('div', 'fd-kicker', 'Unit ' + u.n + ' · Global Success 9')); t.appendChild(el('h2', null, u.title)); t.appendChild(el('p', 'fd-u-vi', u.vi)); hd.appendChild(t); hd.appendChild(ring(p.pct, 60));
    view.appendChild(hd);

    /* 3 bước: bấm để chuyển, mỗi lần chỉ hiện một phần */
    var reads = (FD.reading || []).filter(function(r){ return r.unit === u.n; });
    var rdone = reads.filter(function(r){ var x = PROG.rd[r.id]; return x && x[0] / x[1] >= 0.8; }).length;
    var steps = [['v', '1', 'Từ vựng', p.saved + '/' + p.total + ' từ'], ['r', '2', 'Reading', rdone + '/' + reads.length + ' bài'], ['g', '3', 'Ngữ pháp', p.gdone + '/' + p.gtotal + ' bài']];
    var bar = el('div', 'fd-steps'), panel = el('div', 'fd-panel'); view.appendChild(bar); view.appendChild(panel);
    function show(k){
      STEP = k; STEP_U = u.n; bar.textContent = ''; panel.textContent = '';
      steps.forEach(function(x){
        var b = el('button', 'fd-step' + (x[0] === k ? ' on' : '')); b.type = 'button';
        b.appendChild(el('span', 'fd-step-n', x[1])); b.appendChild(el('b', null, x[2])); b.appendChild(el('small', null, x[3]));
        b.addEventListener('click', function(){ if(busy) return; show(x[0]); });
        bar.appendChild(b);
      });
      if(k === 'v') buildVocab(panel); else if(k === 'r') buildReading(panel); else buildGrammar(panel);
    }
    function buildVocab(host){
    var vs = el('section', 'card fd-sec'); vs.id = 'fd-vocab';
    var vh = el('div', 'fd-sec-h'); vh.appendChild(el('h3', null, '1 · Từ vựng (' + u.vocab.length + ' từ)'));
    var all = el('button', 'fd-btn', 'Lưu cả unit vào sổ'); all.type = 'button'; vh.appendChild(all); vs.appendChild(vh);
    var msg = el('p', 'fd-msg'); msg.setAttribute('aria-live', 'polite'); vs.appendChild(msg);
    var list = el('div', 'fd-vlist'); vs.appendChild(list); host.appendChild(vs);
    function paintWords(){
      list.textContent = ''; var ss = savedSet(), left = 0;
      u.vocab.forEach(function(w, i){
        var r = el('div', 'fd-w' + (ss[norm(w.w)] ? ' saved' : '')); r.appendChild(el('span', 'fd-wn', String(i + 1)));
        var m = el('div', 'fd-wm'); var l1 = el('div', 'fd-wl'); l1.appendChild(el('b', null, w.w)); l1.appendChild(el('span', 'fd-pos', w.p)); l1.appendChild(el('span', 'fd-ipa', w.i)); m.appendChild(l1);
        m.appendChild(el('div', 'fd-wv', w.v)); m.appendChild(el('div', 'fd-we', '“' + w.e + '”')); r.appendChild(m);
        var b = el('button', 'fd-save', ss[norm(w.w)] ? 'Đã lưu ✓' : 'Lưu'); b.type = 'button'; b.disabled = !!ss[norm(w.w)];
        if(!ss[norm(w.w)]) left++;
        b.addEventListener('click', function(){ addWord(w, u.n, b, msg).then(function(){ paintWords(); }); });
        r.appendChild(b); list.appendChild(r);
      });
      all.disabled = !left; all.textContent = left ? 'Lưu cả unit vào sổ (' + left + ' từ)' : 'Đã lưu hết ✓';
    }
    all.addEventListener('click', function(){
      var ss = savedSet(), todo = u.vocab.filter(function(w){ return !ss[norm(w.w)]; }); all.disabled = true; msg.textContent = 'Đang lưu…';
      var seq = Promise.resolve(), ok = 0;
      todo.forEach(function(w){ seq = seq.then(function(){ return addWord(w, u.n, null, null).then(function(r){ if(r === 'ok') ok++; }); }); });
      seq.then(function(){ msg.textContent = ok ? 'Đã lưu ' + ok + ' từ vào Sổ từ vựng. Mai vào Sổ từ vựng để ôn theo lịch nhé!' : 'Chưa lưu được, em thử lại nhé.'; paintWords(); });
    });
    paintWords();


      var qs = el('section', 'card fd-sec'); qs.appendChild(el('h3', null, 'Bài tập từ vựng'));
      qs.appendChild(el('p', 'fd-d', 'Chọn một dạng bài. Mỗi lượt 10 từ lấy ngẫu nhiên trong unit.'));
      var host2 = el('div', 'fd-quiz'); qs.appendChild(host2); host.appendChild(qs);
      quizHome(u, host2);
    }
    function buildReading(host){
      var rs = el('section', 'card fd-sec'); rs.appendChild(el('h3', null, 'Reading · kiểu đề vào 10'));
      drawReadPart(rs, u.n); host.appendChild(rs);
    }
    function buildGrammar(host){
    var gs = el('section', 'card fd-sec'); gs.appendChild(el('h3', null, '2 · Ngữ pháp'));
    var gl = el('div', 'fd-glist'); var gc = grCache(), GL = (window.I8_GRAMMAR_FD || { lessons: {} }).lessons;
    u.grammar.forEach(function(id){
      var L = GL[id]; if(!L) return; var st = gc[id] ? (gc[id].status === 'done' ? 'done' : 'progress') : 'none';
      var c = A('#grammar/' + id, 'fd-g ' + st); c.appendChild(el('b', null, L.title)); c.appendChild(el('span', null, L.desc));
      c.appendChild(el('i', null, (st === 'done' ? 'Đã xong ✓' : st === 'progress' ? 'Đang học' : 'Chưa học') + ' · ' + L.mins + ' phút')); gl.appendChild(c);
    });
    gs.appendChild(gl); host.appendChild(gs);


      var bs = el('section', 'card fd-sec'); bs.appendChild(el('h3', null, 'Ngữ pháp trắc nghiệm'));
      drawBankPart(bs, u.n); host.appendChild(bs);
    }
    show(STEP_U === u.n ? STEP : 'v');
  }
  var busy = false, STEP = 'v', STEP_U = 0;
  function drawUnitKeep(n, y){ drawUnit(n); window.scrollTo(0, y); }

  function addWord(w, unit, btn, msgEl){
    if(!window.I8_ADDWORD){ if(msgEl) msgEl.textContent = 'Sổ từ vựng chưa mở được, em tải lại trang nhé.'; return Promise.resolve('err'); }
    if(btn) btn.disabled = true;
    return Promise.resolve(window.I8_ADDWORD({ word: w.w, pos: w.p, lit: w.v, example: w.e, week: window.CLS_CUR_WEEK || 1, source: 'Foundation · Unit ' + unit })).then(function(r){
      if(msgEl) msgEl.textContent = r === 'dup' ? 'Từ này có trong sổ rồi.' : 'Đã lưu "' + w.w + '" vào Sổ từ vựng.';
      return r;
    }, function(){ if(msgEl) msgEl.textContent = 'Chưa lưu được, em thử lại nhé.'; if(btn) btn.disabled = false; return 'err'; });
  }

  /* ----- quiz từ vựng ----- */
  var QMODES = [['mix', '🎲 Trộn các dạng', 'Điền từ và chọn nghĩa xen kẽ'], ['gap', '✏️ Điền từ vào câu', 'Chọn từ đúng cho chỗ trống'], ['mean', '🔤 Chọn từ theo nghĩa', 'Đọc nghĩa tiếng Việt, chọn từ tiếng Anh'], ['type', '⌨️ Gõ lại từ', 'Đọc nghĩa, tự gõ từ tiếng Anh (có gợi ý chữ cái đầu)']];
  function quizHome(u, host){
    host.textContent = ''; var q = PROG.quiz[String(u.n)];
    if(q) host.appendChild(el('p', 'fd-d', 'Điểm tốt nhất: ' + q[0] + '/' + q[1]));
    var l = el('div', 'fd-rlist');
    QMODES.forEach(function(m){ var b = el('button', 'fd-rbtn'); b.type = 'button'; b.appendChild(el('b', null, m[1])); b.appendChild(el('span', null, m[2])); b.addEventListener('click', function(){ quizRun(u, host, m[0]); }); l.appendChild(b); });
    host.appendChild(l);
  }
  function makeQs(u, mode){
    var V = u.vocab, picks = shuffle(V).slice(0, 10), out = [];
    picks.forEach(function(w, i){
      var same = V.filter(function(x){ return x.w !== w.w && x.p === w.p; }), pool = shuffle(same.length >= 3 ? same : V.filter(function(x){ return x.w !== w.w; })).slice(0, 3);
      var opts = shuffle([w].concat(pool)).map(function(x){ return x.w; });
      if(mode === 'type'){
        out.push({ k: 'type', q: w.v + ' (' + w.p + ')', a: w.w, t: w.e, h: w.w.split('').map(function(ch, j){ return j === 0 ? ch : (ch === ' ' ? ' ' : '_'); }).join(' ') });
      } else if(mode === 'gap' || (mode !== 'mean' && i % 5 < 3)){
        var re = new RegExp(w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        out.push({ k: 'gap', q: w.e.replace(re, '_____'), o: opts, a: w.w, t: w.v });
      } else {
        out.push({ k: 'mean', q: w.v, o: opts, a: w.w, t: w.e });
      }
    });
    return out;
  }
  function quizRun(u, host, mode){
    mode = mode || 'mix'; var list = makeQs(u, mode), i = 0, ok = 0, miss = []; busy = true;
    function show(){
      host.textContent = ''; var c = list[i];
      var top = el('div', 'fd-qtop'); top.appendChild(el('span', null, 'Câu ' + (i + 1) + '/' + list.length)); top.appendChild(el('span', null, ok + ' đúng')); host.appendChild(top);
      var bar = el('div', 'fd-qbar'); var f = el('i'); f.style.width = (i / list.length * 100) + '%'; bar.appendChild(f); host.appendChild(bar);
      host.appendChild(el('p', 'fd-qlead', c.k === 'gap' ? 'Chọn từ đúng để điền vào chỗ trống:' : c.k === 'type' ? 'Gõ từ tiếng Anh có nghĩa:' : 'Chọn từ tiếng Anh có nghĩa:'));
      host.appendChild(el('p', 'fd-qq', c.q));
      if(c.k === 'type'){
        host.appendChild(el('p', 'fd-hint', c.h));
        var inp = el('input', 'fd-inp'); inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.placeholder = 'Gõ đáp án…'; host.appendChild(inp);
        var ck = el('button', 'fd-btn', 'Kiểm tra'); ck.type = 'button'; host.appendChild(ck);
        function chk(){
          if(ck.disabled) return; ck.disabled = true; inp.disabled = true;
          var right = norm(inp.value) === norm(c.a); if(right) ok++; else miss.push(c);
          var fb = el('div', 'fd-fb ' + (right ? 'good' : 'bad'), right ? 'Đúng rồi!' : 'Chưa đúng. Đáp án: ' + c.a);
          fb.appendChild(el('div', 'fd-fb-t', '“' + c.t + '”'));
          var nx = el('button', 'fd-btn', i + 1 >= list.length ? 'Xem kết quả' : 'Câu tiếp ›'); nx.type = 'button';
          nx.addEventListener('click', function(){ i++; if(i >= list.length) end(); else show(); });
          ck.remove(); host.appendChild(fb); host.appendChild(nx); nx.focus();
        }
        ck.addEventListener('click', chk); inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); chk(); } });
        setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 30);
        return;
      }
      var og = el('div', 'fd-opts'), done = false;
      c.o.forEach(function(x){
        var b = el('button', 'fd-opt', x); b.type = 'button';
        b.addEventListener('click', function(){
          if(done) return; done = true; var right = x === c.a;
          if(right) ok++; else miss.push(c);
          og.querySelectorAll('.fd-opt').forEach(function(y){ y.disabled = true; if(y.textContent === c.a) y.classList.add('good'); });
          if(!right) b.classList.add('bad');
          var fb = el('div', 'fd-fb ' + (right ? 'good' : 'bad'), right ? 'Đúng rồi!' : 'Chưa đúng. Đáp án: ' + c.a);
          fb.appendChild(el('div', 'fd-fb-t', c.k === 'gap' ? c.t : '“' + c.t + '”'));
          var nx = el('button', 'fd-btn', i + 1 >= list.length ? 'Xem kết quả' : 'Câu tiếp ›'); nx.type = 'button';
          nx.addEventListener('click', function(){ i++; if(i >= list.length) end(); else show(); });
          host.appendChild(fb); host.appendChild(nx); nx.focus();
        });
        og.appendChild(b);
      });
      host.appendChild(og);
    }
    function end(){
      busy = false; host.textContent = ''; var key = String(u.n), old = PROG.quiz[key];
      if(!old || ok / list.length > old[0] / old[1]) PROG.quiz[key] = [ok, list.length];
      saveProg();
      try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', n: list.length, ok: ok } })); }catch(e){}
      var r = el('div', 'fd-res'); r.appendChild(el('div', 'fd-big', ok + '/' + list.length));
      r.appendChild(el('p', null, ok === list.length ? 'Trọn điểm! Em nhớ từ rất chắc.' : ok >= 8 ? 'Giỏi lắm! Xem lại vài từ sai nhé.' : 'Cố lên! Làm lại sẽ tốt hơn, em ôn thêm trong Sổ từ vựng nhé.'));
      if(miss.length){ var ul = el('ul', 'fd-miss'); miss.forEach(function(c){ ul.appendChild(el('li', null, c.a + ' = ' + (c.k === 'mean' ? c.q : c.k === 'type' ? c.q : c.t))); }); r.appendChild(el('b', null, 'Các từ cần xem lại')); r.appendChild(ul); }
      var again = el('button', 'fd-btn', 'Làm bộ mới'); again.type = 'button'; again.addEventListener('click', function(){ quizRun(u, host, mode); });
      var back = el('button', 'fd-btn ghost', 'Xong'); back.type = 'button'; back.addEventListener('click', function(){ drawUnit(u.n); });
      var row = el('div', 'fd-row'); row.appendChild(again); row.appendChild(back); r.appendChild(row); host.appendChild(r);
    }
    show();
  }

  /* ----- luyện đề: bài đọc kiểu đề vào 10 + ngữ pháp trắc nghiệm ----- */
  function shuf(a){ return shuffle(a.slice()); }
  function drawPractice(box, unitN){ drawReadPart(box, unitN); drawBankPart(box, unitN); }
  function drawReadPart(box, unitN){
    var wrap = el('div'); box.appendChild(wrap); paintRead();
    function paintRead(){ wrap.textContent = '';
    var reads = (FD.reading || []).filter(function(r){ return !unitN || r.unit === unitN; });
    var banks = (FD.bank || []).filter(function(b){ return !unitN || b.unit === unitN; });
    /* --- bài đọc --- */
    var rs = el('div', 'fd-pr'); rs.appendChild(el('h4', null, '📖 Bài đọc (' + reads.length + ' bài)'));
    rs.appendChild(el('p', 'fd-d', 'Đọc đoạn văn rồi làm 5 câu trắc nghiệm và 4 câu Đúng/Sai, giống đề đọc vào lớp 10. Bấm Chấm bài để xem đáp án và chỗ tìm thông tin.'));
    var rl = el('div', 'fd-rlist'), rh = el('div', 'fd-rhost'); rs.appendChild(rl); rs.appendChild(rh);
    reads.forEach(function(r){
      var s = PROG.rd[r.id], b = el('button', 'fd-rbtn' + (s && s[0] / s[1] >= 0.8 ? ' ok' : ''));
      b.type = 'button'; b.appendChild(el('b', null, 'Unit ' + r.unit + ' · ' + r.title)); b.appendChild(el('span', null, s ? 'Tốt nhất ' + s[0] + '/' + s[1] : 'Chưa làm'));
      b.addEventListener('click', function(){ rl.hidden = true; readRun(r, rh, function(){ rl.hidden = false; rh.textContent = ''; paintRead(); }); });
      rl.appendChild(b);
    });
    wrap.appendChild(rs);
    }
  }
  function drawBankPart(box, unitN){
    var wrap = el('div'); box.appendChild(wrap); paintBank();
    function paintBank(){ wrap.textContent = '';
    var banks = (FD.bank || []).filter(function(b){ return !unitN || b.unit === unitN; });
    var total = banks.reduce(function(a, b){ return a + b.qs.length; }, 0);
    var gs = el('div', 'fd-pr'); gs.appendChild(el('h4', null, '📝 Ngữ pháp trắc nghiệm (' + total + ' câu)'));
    gs.appendChild(el('p', 'fd-d', 'Mỗi lượt 10 câu lấy ngẫu nhiên, đáp án xáo mỗi lần nên làm nhiều lượt không bị nhàm. Đã làm ' + (PROG.gn || 0) + ' câu.'));
    var gl = el('div', 'fd-rlist'), gh = el('div', 'fd-rhost'); gs.appendChild(gl); gs.appendChild(gh);
    function addG(label, list, key){
      var s = PROG.gb[key], b = el('button', 'fd-rbtn' + (s && s[0] / s[1] >= 0.9 ? ' ok' : ''));
      b.type = 'button'; b.appendChild(el('b', null, label)); b.appendChild(el('span', null, (s ? 'Tốt nhất ' + s[0] + '/' + s[1] : 'Chưa làm') + ' · ' + list.length + ' câu'));
      b.addEventListener('click', function(){ gl.hidden = true; gbRun(list, key, gh, function(){ gl.hidden = false; gh.textContent = ''; paintBank(); }); });
      gl.appendChild(b);
    }
    if(banks.length > 1){ var all = []; banks.forEach(function(b){ b.qs.forEach(function(q){ all.push({ q: q, tag: b.name, id: b.id }); }); }); addG('🎲 Trộn tất cả các bài', all, 'all' + (unitN || '')); }
    banks.forEach(function(b){ addG((unitN ? '' : 'Unit ' + b.unit + ' · ') + b.name, b.qs.map(function(q){ return { q: q, tag: b.name, id: b.id }; }), b.id); });
    wrap.appendChild(gs);
    }
  }

  function readRun(r, host, done){
    busy = true; host.textContent = '';
    var back = el('button', 'fd-btn ghost', '← Chọn bài khác'); back.type = 'button'; back.addEventListener('click', function(){ busy = false; done(); }); host.appendChild(back);
    host.appendChild(el('h4', 'fd-rt', r.title));
    var pass = el('div', 'fd-passage'); r.text.split(/\n+/).forEach(function(p){ pass.appendChild(el('p', null, p)); }); host.appendChild(pass);
    var sel = {}, locked = false, qbox = el('div', 'fd-rq'); host.appendChild(qbox);
    var mcN = 0;
    r.qs.forEach(function(q, i){
      var c = el('div', 'fd-q'); c.appendChild(el('p', 'fd-qq', (i + 1) + '. ' + (q.k === 'tf' ? '(Đúng/Sai) ' : '') + q.q));
      var og = el('div', 'fd-opts'); var opts = q.k === 'tf' ? ['True', 'False'] : shuf(q.o);
      opts.forEach(function(x){
        var b = el('button', 'fd-opt', x); b.type = 'button'; b.setAttribute('data-v', x);
        b.addEventListener('click', function(){ if(locked) return; sel[i] = x; og.querySelectorAll('.fd-opt').forEach(function(y){ y.classList.toggle('sel', y === b); }); sub.disabled = Object.keys(sel).length < r.qs.length; sub.textContent = sub.disabled ? 'Còn ' + (r.qs.length - Object.keys(sel).length) + ' câu chưa chọn' : 'Chấm bài'; });
        og.appendChild(b);
      });
      c.appendChild(og); c.appendChild(el('div', 'fd-fb-slot')); qbox.appendChild(c);
    });
    var sub = el('button', 'fd-btn big', 'Còn ' + r.qs.length + ' câu chưa chọn'); sub.type = 'button'; sub.disabled = true; host.appendChild(sub);
    sub.addEventListener('click', function(){
      locked = true; var ok = 0; sub.remove(); busy = false;
      [].forEach.call(qbox.children, function(c, i){
        var q = r.qs[i], right = q.k === 'tf' ? (q.a ? 'True' : 'False') : q.o[0], good = sel[i] === right; if(good) ok++;
        c.querySelectorAll('.fd-opt').forEach(function(b){ b.disabled = true; var v = b.getAttribute('data-v'); if(v === right) b.classList.add('good'); else if(v === sel[i]) b.classList.add('bad'); });
        var fb = c.querySelector('.fd-fb-slot'); fb.className = 'fd-fb ' + (good ? 'good' : 'bad'); fb.textContent = (good ? 'Đúng. ' : 'Đáp án: ' + right + '. ') + q.e;
      });
      var old = PROG.rd[r.id]; if(!old || ok / r.qs.length > old[0] / old[1]) PROG.rd[r.id] = [ok, r.qs.length]; saveProg();
      try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', n: r.qs.length, ok: ok } })); window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'task', cat: 'reading' } })); }catch(e){}
      var res = el('div', 'fd-res'); res.appendChild(el('div', 'fd-big', ok + '/' + r.qs.length));
      res.appendChild(el('p', null, ok === r.qs.length ? 'Trọn điểm! Em đọc rất chắc.' : ok >= 7 ? 'Tốt lắm! Xem lại câu sai ở trên nhé.' : 'Em đọc lại đoạn văn, tìm câu chứa thông tin rồi làm lại nhé.'));
      var row = el('div', 'fd-row'); var again = el('button', 'fd-btn', 'Làm lại bài này'); again.type = 'button'; again.addEventListener('click', function(){ readRun(r, host, done); window.scrollTo(0, host.offsetTop); });
      var ok2 = el('button', 'fd-btn ghost', 'Chọn bài khác'); ok2.type = 'button'; ok2.addEventListener('click', done); row.appendChild(again); row.appendChild(ok2); res.appendChild(row); host.appendChild(res);
      res.scrollIntoView({ block: 'center' });
    });
  }

  function gbRun(pool, key, host, done){
    var list = shuf(pool).slice(0, 10).map(function(it){ var q = it.q, opts = shuf(q.slice(1)); return { q: q[0], o: opts, a: q[1], tag: it.tag, id: it.id }; });
    var i = 0, ok = 0, miss = []; busy = true;
    function show(){
      host.textContent = ''; var c = list[i];
      var top = el('div', 'fd-qtop'); top.appendChild(el('span', null, 'Câu ' + (i + 1) + '/' + list.length)); top.appendChild(el('span', null, ok + ' đúng')); host.appendChild(top);
      var bar = el('div', 'fd-qbar'); var f = el('i'); f.style.width = (i / list.length * 100) + '%'; bar.appendChild(f); host.appendChild(bar);
      host.appendChild(el('p', 'fd-qlead', c.tag)); host.appendChild(el('p', 'fd-qq', c.q));
      var og = el('div', 'fd-opts'), fin = false;
      c.o.forEach(function(x){
        var b = el('button', 'fd-opt', x); b.type = 'button';
        b.addEventListener('click', function(){
          if(fin) return; fin = true; var right = x === c.a; if(right) ok++; else miss.push(c); PROG.gn = (PROG.gn || 0) + 1;
          og.querySelectorAll('.fd-opt').forEach(function(y){ y.disabled = true; if(y.textContent === c.a) y.classList.add('good'); });
          if(!right) b.classList.add('bad');
          var fb = el('div', 'fd-fb ' + (right ? 'good' : 'bad'), right ? 'Đúng rồi!' : 'Chưa đúng. Đáp án: ' + c.a);
          var nx = el('button', 'fd-btn', i + 1 >= list.length ? 'Xem kết quả' : 'Câu tiếp ›'); nx.type = 'button';
          nx.addEventListener('click', function(){ i++; if(i >= list.length) end(); else show(); });
          host.appendChild(fb); host.appendChild(nx); nx.focus();
        });
        og.appendChild(b);
      });
      host.appendChild(og);
    }
    function end(){
      busy = false; host.textContent = '';
      var old = PROG.gb[key]; if(!old || ok / list.length > old[0] / old[1]) PROG.gb[key] = [ok, list.length]; saveProg();
      try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', n: list.length, ok: ok } })); }catch(e){}
      var r = el('div', 'fd-res'); r.appendChild(el('div', 'fd-big', ok + '/' + list.length));
      r.appendChild(el('p', null, ok === list.length ? 'Trọn điểm!' : ok >= 8 ? 'Giỏi lắm! Xem lại câu sai nhé.' : 'Em đọc lại bài ngữ pháp rồi làm lượt mới nhé.'));
      if(miss.length){
        var ul = el('ul', 'fd-miss'); miss.forEach(function(c){ ul.appendChild(el('li', null, c.q + '  →  ' + c.a)); });
        r.appendChild(el('b', null, 'Các câu cần xem lại')); r.appendChild(ul);
        var seen = {}; miss.forEach(function(c){ if(seen[c.id]) return; seen[c.id] = 1; r.appendChild(A('#grammar/' + c.id, 'fd-go', 'Ôn bài: ' + c.tag + ' →')); });
      }
      var row = el('div', 'fd-row'); var again = el('button', 'fd-btn', 'Lượt mới'); again.type = 'button'; again.addEventListener('click', function(){ gbRun(pool, key, host, done); });
      var back = el('button', 'fd-btn ghost', 'Xong'); back.type = 'button'; back.addEventListener('click', done); row.appendChild(again); row.appendChild(back); r.appendChild(row); host.appendChild(r);
    }
    show();
  }

  /* ----- tài liệu ----- */
  var FD_DOCS = [];   // { t: 'Tên', d: 'mô tả', id: 'idDrive' } hoặc { ..., url: 'https://…' }
  function drawDocs(){
    view.textContent = '';
    view.appendChild(head('Tài liệu & luyện đề', 'Luyện đọc kiểu đề vào 10 và ngữ pháp trắc nghiệm. Tài liệu của thầy cũng nằm ở đây.'));
    var pr = el('section', 'card fd-sec'); pr.appendChild(el('h3', null, 'Luyện đề tổng hợp')); drawPractice(pr, 0); view.appendChild(pr);
    if(!FD_DOCS.length) return;
    FD_DOCS.forEach(function(d){
      var a = A(d.url || ('https://drive.google.com/file/d/' + d.id + '/view'), 'fd-doc'); a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('b', null, d.t)); a.appendChild(el('span', null, d.d || '')); view.appendChild(a);
    });
  }

  /* ----- lớp của thầy (chỉ thầy, không có Speaking và Listening) ----- */
  var ST = {}, pullQ = [], pulling = 0, lastPull = 0, clsTimer = 0;
  function nameOfStu(uid){ var s = ST[uid]; var n = s && (s.alias || s.name); if(n) return n; try{ if(window.I8_CLS_NAME) return window.I8_CLS_NAME(uid); }catch(e){} return 'Học sinh (' + uid.slice(2, 6) + ')'; }
  function pullOne(s){
    function col(name, n){ return Promise.resolve(db.collection('books/' + s.uid + '/' + name).orderBy('at', 'desc').limit(n).get()).then(function(sn){ return sn.docs.map(function(d){ var x = d.data() || {}; x._id = d.id; return x; }); }, function(){ return null; }); }
    function one(name, id){ return Promise.resolve(db.collection('books/' + s.uid + '/' + name).doc(id).get()).then(function(sn){ return sn && sn.data ? sn.data() : null; }, function(){ return null; }); }
    return Promise.all([col('words', 400), col('grammar', 100), one('fd', 'progress'), one('study', 'total'), col('xp', 600)]).then(function(r){
      if(r[0]) s.words = r[0]; if(r[1]) s.grammar = r[1]; if(r[2]) s.fd = r[2]; if(r[3]) s.study = r[3]; if(r[4]) s.xp = r[4]; s.loaded = true;
    });
  }
  function pump(){
    while(pulling < 2 && pullQ.length){
      var s = pullQ.shift(); if(!ST[s.uid]) continue; pulling++;
      pullOne(s).then(function(){ pulling--; lastPull = Date.now(); drawClass(); pump(); }, function(){ pulling--; pump(); });
    }
  }
  function enqueue(s){ if(pullQ.indexOf(s) < 0) pullQ.push(s); pump(); }
  function refreshClass(){ Object.keys(ST).forEach(function(k){ enqueue(ST[k]); }); }
  function weekSecs(s){
    var log = (s.study && s.study.log) || {}, t = 0, d = new Date();
    for(var i = 0; i < 7; i++){ t += +log[dkey(d)] || 0; d.setDate(d.getDate() - 1); }
    return t;
  }
  function todaySecs(s){ var log = (s.study && s.study.log) || {}; return +log[dkey()] || 0; }
  function lastAt(s){
    var m = ''; function up(x){ if(x && String(x) > m) m = String(x); }
    (s.words || []).forEach(function(w){ up(w.at); }); (s.grammar || []).forEach(function(g){ up(g.at); }); up(s.fd && s.fd.at);
    var log = (s.study && s.study.log) || {}; Object.keys(log).forEach(function(k){ if(+log[k] > 0) up(k + 'T23:59'); });
    return m;
  }
  function fmtT(sec){ sec = Math.round(sec || 0); if(sec < 60) return sec ? '<1 phút' : '0'; var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60); return h ? h + ' giờ ' + m + ' phút' : m + ' phút'; }
  function agoDays(iso){ if(!iso) return 999; var d = new Date(iso); if(isNaN(d)) return 999; return Math.floor((Date.now() - d.getTime()) / 86400000); }
  function classHost(){ return document.getElementById('fdClassHost'); }
  function drawClass(){
    var host = classHost(); if(!host) return;
    var ids = Object.keys(ST).filter(function(k){ return ST[k].zone === 'fd'; });
    host.textContent = '';
    var allW = {}; FD.units.forEach(function(u){ u.vocab.forEach(function(w){ allW[norm(w.w)] = 1; }); });
    var rows = ids.map(function(uid){
      var s = ST[uid], gdone = (s.grammar || []).filter(function(g){ return g.status === 'done' && /^fd-/.test(g.lesson || g._id || ''); }).length;
      var fdw = (s.words || []).filter(function(w){ return allW[norm(w.word)]; }).length, due = (s.words || []).filter(function(w){ return w.due && w.due <= dkey() && (+w.stage || 0) < 5; }).length;
      var xp = (s.xp || []).reduce(function(a, x){ return a + ((+x.xp || 0) > 0 ? +x.xp : 0); }, 0);
      var la = lastAt(s);
      return { uid: uid, name: nameOfStu(uid), words: (s.words || []).length, fdw: fdw, due: due, gdone: gdone, quiz: (s.fd && s.fd.quiz) || {}, rd: (s.fd && s.fd.rd) || {}, gn: (s.fd && s.fd.gn) || 0, wk: weekSecs(s), td: todaySecs(s), xp: xp, last: la, idle: agoDays(la), loaded: !!s.loaded };
    }).sort(function(a, b){ return b.wk - a.wk; });
    var attn = rows.filter(function(r){ return r.loaded && r.idle >= 3; }).length, dueAll = rows.reduce(function(a, r){ return a + r.due; }, 0), todayN = rows.filter(function(r){ return r.td > 0; }).length;
    var tiles = el('div', 'cls-tiles');
    [[rows.length, 'em học Foundation', ''], [todayN, 'em đã học hôm nay', ''], [attn, 'em cần nhắc (3 ngày chưa học)', 'attn'], [dueAll, 'từ chưa ôn', 'due']].forEach(function(t){
      var c = el('div', 'cls-tile ' + t[2]); c.appendChild(el('div', 'v', String(t[0]))); c.appendChild(el('div', 'l', t[1])); tiles.appendChild(c);
    });
    host.appendChild(tiles);
    var bar = el('div', 'cls-refresh'); var rb = el('button', null, '↻ Cập nhật'); rb.type = 'button'; rb.addEventListener('click', refreshClass);
    var d = new Date(lastPull || Date.now()); bar.appendChild(rb); bar.appendChild(el('span', null, (pulling || pullQ.length) ? 'Đang tải bài của các em…' : 'Cập nhật lúc ' + p2(d.getHours()) + ':' + p2(d.getMinutes()))); host.appendChild(bar);
    if(!rows.length){ host.appendChild(el('div', 'nb-empty', 'Chưa có em nào chọn khu Foundation. Khi em vào trang và bấm "Foundation A2", em sẽ hiện ở đây.')); return; }
    var wrap = el('div', 'fd-tw'), tb = el('table', 'fd-table'), th = el('tr');
    ['Học sinh', 'Giờ học tuần này', 'Hôm nay', 'Từ trong sổ', 'Từ Foundation', 'Cần ôn', 'Ngữ pháp', 'Luyện từ (tốt nhất)', 'XP', 'Lần cuối'].forEach(function(h){ th.appendChild(el('th', null, h)); }); tb.appendChild(th);
    rows.forEach(function(r){
      var tr = el('tr', r.loaded && r.idle >= 3 ? 'idle' : '');
      function td(t, cls){ var c = el('td', cls || null, t); tr.appendChild(c); return c; }
      td(r.name, 'n'); td(r.loaded ? fmtT(r.wk) : '…'); td(r.loaded ? fmtT(r.td) : '…'); td(String(r.words)); td(r.fdw + '/' + FD.units.reduce(function(a, u){ return a + u.vocab.length; }, 0)); td(String(r.due), r.due ? 'warn' : '');
      td(r.gdone + '/' + Object.keys((window.I8_GRAMMAR_FD || { lessons: {} }).lessons).length);
      var q = td('');
      FD.units.forEach(function(u){ var x = r.quiz[String(u.n)]; q.appendChild(el('span', 'fd-chip' + (x && x[0] / x[1] >= 0.8 ? ' ok' : ''), 'U' + u.n + ' ' + (x ? x[0] + '/' + x[1] : '–'))); });
      var nrd = Object.keys(r.rd).length; q.appendChild(el('span', 'fd-chip' + (nrd ? ' ok' : ''), '📖 ' + nrd + '/' + (FD.reading || []).length + ' bài đọc')); q.appendChild(el('span', 'fd-chip' + (r.gn ? ' ok' : ''), '📝 ' + r.gn + ' câu TN'));
      td(String(r.xp)); td(r.last ? (r.idle <= 0 ? 'hôm nay' : r.idle === 1 ? 'hôm qua' : r.idle + ' ngày trước') : 'chưa học');
      tb.appendChild(tr);
    });
    wrap.appendChild(tb); host.appendChild(wrap);
    host.appendChild(el('p', 'fd-note', 'Bảng này chỉ có thầy thấy và chỉ gồm các em đang ở khu Foundation. Chưa có phần Speaking và Listening.'));
  }
  function drawClassView(){
    view.textContent = '';
    view.appendChild(head('Lớp Foundation của thầy', 'Mỗi em một sổ riêng. Bảng này tự cập nhật mỗi phút khi thầy mở trang.'));
    var host = el('div'); host.id = 'fdClassHost'; view.appendChild(host);
    drawClass(); refreshClass();
    clearInterval(clsTimer); clsTimer = setInterval(function(){ if(classHost() && !document.hidden) refreshClass(); else clearInterval(clsTimer); }, 60000);
  }
  function startClassWatch(){
    db.collection('books').onSnapshot(function(snap){
      var ids = {};
      snap.docs.forEach(function(d){
        ids[d.id] = 1; var bx = d.data() || {}, s = ST[d.id];
        if(!s){ s = ST[d.id] = { uid: d.id, words: [], grammar: [], xp: [], loaded: false }; if(bx.zone === 'fd') enqueue(s); }
        var was = s.zone; s.zone = bx.zone === 'fd' ? 'fd' : 'ielts';
        s.name = typeof bx.name === 'string' ? bx.name.slice(0, 40) : ''; s.alias = typeof bx.alias === 'string' ? bx.alias.slice(0, 40) : '';
        if(s.zone === 'fd' && was !== 'fd' && !s.loaded) enqueue(s);
      });
      Object.keys(ST).forEach(function(k){ if(!ids[k]) delete ST[k]; });
      drawClass();
    }, function(){});
  }

  /* ===== điều hướng ===== */
  function curTab(h){
    if(/^fd\/docs/.test(h)) return 'docs'; if(/^fd\/class/.test(h)) return 'class'; if(/^fd(\/|$)/.test(h)) return 'road';
    if(h === 'words') return 'words'; if(/^grammar(\/|$)/.test(h)) return 'grammar'; if(h === 'room') return 'room'; return '';
  }
  var lastSub = '';
  function route(){
    var h = (location.hash || '').replace(/^#/, ''), hz = hashZone(h);
    if(hz){ if(hz !== zone) setZone(hz); if(hz === 'ielts'){ try{ localStorage.setItem(LAST_IELTS, h); }catch(e){} } }
    else if(h === '' && (zone === 'fd' || zone === 'gt' || zone === 'g9')){ location.replace('#' + zone); return; }
    else if(/^(words|grammar|room)/.test(h)){ /* dùng chung: giữ khu hiện tại */ }
    paintSwitch();
    var ct = curTab(h);
    Object.keys(fdTab).forEach(function(k){ if(k === ct) fdTab[k].setAttribute('aria-current', 'page'); else fdTab[k].removeAttribute('aria-current'); });
    if(!/^fd(\/|$)/.test(h)){ clearInterval(clsTimer); lastSub = ''; return; }
    if(h === lastSub) return; lastSub = h;
    var m = /^fd\/unit-(\d+)$/.exec(h);
    if(h === 'fd/docs') drawDocs();
    else if(h === 'fd/class' && isOwner) drawClassView();
    else if(m){ drawUnit(+m[1]); window.scrollTo(0, 0); }
    else { if(h === 'fd/class') { location.replace('#fd'); return; } drawRoad(); }
  }
  window.addEventListener('hashchange', route);
  // đổi dữ liệu (từ vựng, ngữ pháp) thì vẽ lại trang đang mở để tick đúng
  var redrawT = 0;
  function redraw(){ clearTimeout(redrawT); redrawT = setTimeout(function(){ var h = (location.hash || '').replace(/^#/, ''); if(!busy && /^fd(\/|$)/.test(h) && h !== 'fd/class' && h !== 'fd/docs'){ var y = window.scrollY; lastSub = ''; route(); window.scrollTo(0, y); } }, 250); }
  window.addEventListener('i8:words', redraw);
  window.addEventListener('i8:zone', function(){ lastSub = ''; });
  // nút "Về" trong phòng học: về đúng khu
  var rb = document.getElementById('rmBack');
  if(rb) rb.addEventListener('click', function(e){ if(zone === 'fd'){ e.preventDefault(); e.stopImmediatePropagation(); location.hash = '#fd'; } });
  paintSwitch();

  window.CLS_AUTH.then(function(a){
    me = a.myId; db = a.db; isOwner = !!a.isOwner; loaded = true; loadLocal();
    if(db && me && !isOwner){
      try{ Promise.resolve(db.collection('books/' + me + '/fd').doc('progress').get()).then(function(sn){ mergeProg(sn && sn.data ? sn.data() : null); redraw(); }, function(){}); }catch(e){}
      try{ Promise.resolve(db.collection('books').doc(me).update({ zone: zone })).catch(function(){}); }catch(e){}
    }
    if(isOwner && db){ fdTab['class'].hidden = false; startClassWatch(); }
    lastSub = ''; route();
  });
  loadLocal(); route();
})();
