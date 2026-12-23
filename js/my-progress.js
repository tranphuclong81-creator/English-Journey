
/* ---------- Tiến độ của em: điểm, thời gian học, bài thầy chữa — xem theo từng tuần ---------- */
(function(){
  var host = document.getElementById('myScores'); if(!host) return;
  var START = new Date(2026, 10, 16), READY = 4;
  var D = { attempts: [], essays: [], trans: [], vocabex: [], spfb: [], spsub: [], returns: [] }, wk = 0;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function dk(d){ return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function dayOf(w, i){ return new Date(START.getFullYear(), START.getMonth(), START.getDate() + (w - 1) * 7 + i); }
  function hm(sec){ var m = Math.round((sec || 0) / 60); if(m < 60) return m + ' phút'; return Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : ''); }
  function wOf(x){ return +x.week || 1; }
  function maxWeek(){ var m = Math.max(window.CLS_CUR_WEEK || 1, 1); Object.keys(D).forEach(function(k){ D[k].forEach(function(x){ if(wOf(x) > m) m = wOf(x); }); }); return Math.max(m, Math.min(READY, window.CLS_CUR_WEEK || 1)); }

  function tile(label, v){
    var t = el('div', 'pg-tile' + (v ? '' : ' empty'));
    t.appendChild(el('span', 'pg-tl', label));
    t.appendChild(el('b', v && /chờ/.test(v.main) ? 'wait' : null, v ? v.main : '–'));
    if(v && v.sub) t.appendChild(el('small', null, v.sub));
    return t;
  }
  function scores(w){
    var sc = window.I8_SCORE ? window.I8_SCORE(w, D.attempts, D.essays, D.trans) : {};
    var sp = D.spfb.filter(function(x){ return wOf(x) === w; })[0], ss = D.spsub.filter(function(x){ return wOf(x) === w; })[0];
    var speak = sp ? { main: sp.band || 'đã chữa' } : ss ? { main: 'chờ chấm' } : null;
    var vx = D.vocabex.filter(function(x){ return wOf(x) === w; }), vbest = null;
    vx.forEach(function(x){ var g = x.gap || {}; if(!vbest || (+g.score || 0) > (+vbest.gap.score || 0)) vbest = x; });
    var vocab = vbest ? { main: (+vbest.gap.score || 0) + '/' + (+vbest.gap.total || 0), sub: vbest.score ? 'dịch ' + vbest.score : 'dịch: chờ chấm' } : null;
    return [['Reading', sc.reading], ['Listening', sc.listening], ['Writing', sc.writing], ['Speaking', speak], ['Từ vựng', vocab], ['Dịch', sc.dich]];
  }
  function time(w){
    var secs = window.I8_DAYSECS ? window.I8_DAYSECS() : {}, tot = 0, days = [], max = 0;
    for(var i = 0; i < 7; i++){ var d = dayOf(w, i), v = secs[dk(d)] || 0; tot += v; days.push([d, v]); if(v > max) max = v; }
    var box = el('div', 'pg-time');
    box.appendChild(el('b', 'pg-big', hm(tot)));
    var bars = el('div', 'pg-bars'), today = dk(new Date());
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(function(n, i){
      var c = el('div', 'pg-day' + (dk(days[i][0]) === today ? ' today' : '')); c.title = n + ' ' + p2(days[i][0].getDate()) + '/' + p2(days[i][0].getMonth() + 1) + ': ' + hm(days[i][1]);
      var col = el('div', 'pg-col'), f = el('i'); f.style.height = (max ? Math.max(days[i][1] ? 6 : 0, days[i][1] / max * 100) : 0) + '%'; col.appendChild(f);
      c.appendChild(col); c.appendChild(el('span', null, n)); bars.appendChild(c);
    });
    box.appendChild(bars);
    return box;
  }
  function safeUrl(u){ u = String(u || ''); return /^https:\/\/\S+$/.test(u) || /^\/_blob\/[A-Za-z0-9_-]+$/.test(u) ? u.slice(0, 800) : ''; }
  function kindOf(u, ct, name){
    var s = (String(ct || '') + ' ' + String(name || '') + ' ' + String(u || '')).toLowerCase();
    if(/pdf/.test(s)) return 'PDF';
    if(/image\/|\.(png|jpe?g|webp|heic)\b/.test(s)) return 'ẢNH';
    if(/audio\/|\.(mp3|m4a|wav|ogg)\b/.test(s)) return 'AUDIO';
    if(/drive\.google\.com\/file|docs\.google\.com\/document/.test(s)) return 'PDF';
    return 'FILE';
  }
  function dm(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }
  /* Chỉ các file thầy gửi: file chữa đã tải lên, link bài Writing đã chữa, link nhận xét Speaking */
  function files(w){
    var out = [];
    D.returns.forEach(function(r){ if(wOf(r) !== w) return;
      var u = safeUrl(r.url) || (typeof r.assetId === 'string' && /^[A-Za-z0-9_-]+$/.test(r.assetId) ? '/_blob/' + r.assetId : '');
      if(u) out.push({ t: String(r.title || r.name || 'Bài thầy chữa').slice(0, 70), sub: r.name && r.title && r.name !== r.title ? String(r.name).slice(0, 60) : 'Bài thầy chữa', k: kindOf(u, r.contentType, r.name), url: u, at: r.at }); });
    D.essays.forEach(function(e){ var u = safeUrl(e.link); if(wOf(e) !== w || !u) return;
      out.push({ t: 'Writing Task ' + (+e.task || 2), sub: 'Bài viết thầy đã chữa', v: e.band || '', k: kindOf(u), url: u, at: e.fbAt || e.at }); });
    D.spfb.forEach(function(x){ var u = safeUrl(x.link); if(wOf(x) !== w || !u) return;
      out.push({ t: 'Speaking', sub: 'Nhận xét bài nói', v: x.band || '', k: kindOf(u) === 'PDF' && !/\.pdf/i.test(u) ? 'FILE' : kindOf(u), url: u, at: x.fbAt || x.at }); });
    out.sort(function(a, b){ return String(b.at).localeCompare(String(a.at)); });
    return out;
  }
  function fixes(w){
    var out = files(w), box = el('div', 'pg-files');
    if(!out.length){
      var e = el('div', 'pg-fempty'); e.appendChild(el('span', 'pg-fic none', 'PDF'));
      var tx = el('div'); tx.appendChild(el('b', null, 'Tuần ' + w + ': chưa có bài chữa')); tx.appendChild(el('small', null, 'Thầy gửi file là hiện ở đây.'));
      e.appendChild(tx); box.appendChild(e); return box;
    }
    out.forEach(function(x){
      var a = el('a', 'pg-file'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', 'pg-fic k-' + ({ 'PDF': 'pdf', 'ẢNH': 'img', 'AUDIO': 'aud' }[x.k] || 'file'), x.k));
      var m = el('div', 'pg-fm'); m.appendChild(el('b', null, x.t)); m.appendChild(el('small', null, x.sub + (dm(x.at) ? ' · ' + dm(x.at) : '')));
      a.appendChild(m);
      if(x.v) a.appendChild(el('span', 'pg-fv', x.v));
      a.appendChild(el('span', 'pg-open', 'Mở ↗'));
      box.appendChild(a);
    });
    return box;
  }
  function jump(w, key){
    var n = 0;
    (function look(){
      var t = document.querySelector('[data-fbk="' + key + '"]');
      if(!t && ++n < 20){ setTimeout(look, 120); return; } if(!t) return;
      var p = t; while(p){ if(p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
      setTimeout(function(){ try{ t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }catch(e){} t.classList.remove('fb-flash'); void t.offsetWidth; t.classList.add('fb-flash'); }, 80);
    })();
  }
  /* ---------- Cập nhật tuần: nhận xét + việc đã làm được + bài chưa làm ---------- */
  var loaded = false, pushed = '';
  function weekDays(w){ var a = []; for(var i = 0; i < 7; i++) a.push(dk(dayOf(w, i))); return a; }
  function weekStat(w){
    var WM = window.I8_WEEKMSG, tk = WM.tasks(w), done = [], left = [];
    tk.forEach(function(t){
      var hit = t.kind === 'read' ? D.attempts.some(function(a){ return wOf(a) === w && a.section === t.key; })
              : t.kind === 'trans' ? D.trans.some(function(a){ return wOf(a) === w && a.section === t.key; })
              : D.essays.some(function(a){ return wOf(a) === w && +a.task === t.key; });
      (hit ? done : left).push(t);
    });
    var hasV = !!(window.I8_VEX && window.I8_VEX[w]), vSub = D.vocabex.some(function(x){ return wOf(x) === w; });
    var today = dk(new Date()), cur = window.CLS_CUR_WEEK || 1;
    var due = (window.I8_WORDS || []).filter(function(d){ return d.stage < 5 && d.due && d.due <= today; }).length;
    var dueNow = w >= cur - 1 && due > 0;
    var secsMap = window.I8_DAYSECS ? window.I8_DAYSECS() : {}, days = weekDays(w), secs = 0, active = 0;
    days.forEach(function(k){ var v = secsMap[k] || 0; secs += v; if(v >= 300) active++; });
    var lo = days[0], hi = days[6];
    var words = (window.I8_WORDS || []).filter(function(d){ var k = String(d.at || '').slice(0, 10); try{ k = dk(new Date(d.at)); }catch(e){} return k >= lo && k <= hi; }).length;
    return { tk: tk, done: done, left: left, hasV: hasV, vSub: vSub, dueNow: dueNow, due: due, secs: secs, active: active, words: words };
  }
  window.I8_WEEKDATA = function(w){ return window.I8_WEEKMSG ? { stat: weekStat(w), D: D, loaded: loaded } : null; };
  function weeklyCard(w, onGo){
    var WM = window.I8_WEEKMSG; if(!WM) return null;
    var S = weekStat(w), cur = window.CLS_CUR_WEEK || 1, past = w < cur;
    var c = el('section', 'pg-card wu'); c.dataset.fbk = 'wk/' + w;
    c.appendChild(el('h4', null, past ? 'Cập nhật tuần ' + w + ' · thầy nhắn' : 'Tuần ' + w + ' đến hôm nay'));
    var chips = el('div', 'wu-chips');
    function chip(l, v, cls){ var x = el('div', 'wu-chip ' + (cls || '')); x.appendChild(el('small', null, l)); x.appendChild(el('b', null, v)); chips.appendChild(x); }
    chip('Giờ học', WM.hm(S.secs), S.secs >= WM.GOAL ? 'ok' : '');
    chip('Bài tập', S.tk.length ? S.done.length + '/' + S.tk.length : '–', S.tk.length && !S.left.length ? 'ok' : '');
    chip('Từ vựng', !S.hasV ? '–' : (S.vSub && !S.dueNow) ? 'xong' : S.vSub ? 'còn ' + S.due + ' từ' : 'chưa làm', S.hasV && S.vSub && !S.dueNow ? 'ok' : 'warn');
    c.appendChild(chips);
    if(past){
      var msg = WM.compose({ name: window.I8_MYNAME || '', secs: S.secs, tasks: S.tk.length, done: S.done.length, vocab: S.hasV, vocabDone: S.vSub && !S.dueNow });
      var box = el('div', 'wu-msg');
      msg.split('\n\n').forEach(function(p){ var d = el('p'); d.textContent = p; box.appendChild(d); });
      c.appendChild(box);
    } else c.appendChild(el('p', 'wu-note', 'Thầy sẽ nhận xét cả tuần vào sáng thứ Hai. Giờ con xem mình đã làm được gì nhé.'));
    // những việc đã làm được: dù nhỏ cũng được ghi nhận
    var hl = [];
    S.done.forEach(function(t){ hl.push(t.label); });
    if(S.hasV && S.vSub) hl.push('Bài tập từ vựng');
    if(S.words) hl.push(S.words + ' từ mới trong sổ');
    if(S.active) hl.push('Học ' + S.active + ' ngày');
    else if(S.secs >= 60) hl.push('Có ' + WM.hm(S.secs) + ' học');
    var h2 = el('h5', null, 'Việc con đã làm được'); c.appendChild(h2);
    if(hl.length){ var ul = el('div', 'wu-done'); hl.forEach(function(x){ ul.appendChild(el('span', null, '✓ ' + x)); }); c.appendChild(ul); }
    else c.appendChild(el('p', 'wu-note', 'Tuần này chưa có gì được ghi lại. Chỉ cần mở một bài và làm câu đầu tiên là đã tính một bước rồi.'));
    // bài chưa làm: bấm là tới đúng bài
    var todo = S.left.slice();
    if(S.hasV && !S.vSub) todo.push({ w: w, kind: 'vx', key: 'vx', label: 'Bài tập từ vựng' });
    if(S.dueNow) todo.push({ w: w, kind: 'words', key: 'words', label: 'Ôn ' + S.due + ' từ đến hạn' });
    c.appendChild(el('h5', null, 'Bài chưa làm' + (todo.length ? ' (' + todo.length + ')' : '')));
    if(!todo.length) c.appendChild(el('p', 'wu-note', 'Con không còn bài nào chưa làm. Tuyệt vời!'));
    else {
      var tl = el('div', 'wu-todo');
      todo.forEach(function(t){ var b = el('button', 'wu-go', t.label); b.type = 'button'; b.appendChild(el('i', null, '→')); b.addEventListener('click', function(){ if(onGo) onGo(); WM.go(t); }); tl.appendChild(b); });
      c.appendChild(tl);
    }
    return c;
  }
  /* Tự bật khung "Cập nhật tuần" khi em mở tab tuần mới (từ 0h thứ Hai), mỗi tuần một lần */
  var owner = false, waitN = 0, SEEN = 'i8-wu-seen';
  function seenList(){ try{ return JSON.parse(localStorage.getItem(SEEN) || '[]') || []; }catch(e){ return []; } }
  function markSeen(w){ var l = seenList(); if(l.indexOf(w) < 0) l.push(w); try{ localStorage.setItem(SEEN, JSON.stringify(l.slice(-30))); }catch(e){} }
  function onRoadNow(cur){ var h = (location.hash || '').replace(/^#/, ''); return h === '' || h === 'week-' + cur; }
  function maybeModal(){
    if(owner || !loaded || !window.I8_WEEKMSG || document.querySelector('.wu-ov')) return;
    if([].some.call(document.querySelectorAll('.nm-modal, .ach-modal'), function(m){ return !m.hidden && m.offsetParent !== null; })){ if(++waitN < 90) setTimeout(maybeModal, 2000); return; } // đợi em điền tên / đóng khung thành tựu xong
    var cur = window.CLS_CUR_WEEK || 1, w = Math.min(cur - 1, READY);
    if(w < 1 || !onRoadNow(cur) || seenList().indexOf(w) >= 0) return;
    var ov = el('div', 'wu-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Cập nhật tuần ' + w);
    function close(){ markSeen(w); ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e){ if(e.key === 'Escape') close(); }
    var box = el('div', 'wu-box'), card = weeklyCard(w, close); card.classList.add('in-modal'); card.removeAttribute('data-fbk');
    var ok = el('button', 'wu-ok', 'Con đã đọc ✓'); ok.type = 'button'; ok.addEventListener('click', close);
    box.appendChild(card); box.appendChild(ok); ov.appendChild(box); document.body.appendChild(ov);
    document.addEventListener('keydown', esc);
    setTimeout(function(){ try{ ok.focus({ preventScroll: true }); box.scrollTop = 0; }catch(e){} }, 60);
  }
  function pushBell(){ }
  window.addEventListener('hashchange', function(){ setTimeout(maybeModal, 300); });
  function card(title, body){ var c = el('section', 'pg-card'); c.appendChild(el('h4', null, title)); c.appendChild(body); return c; }
  function render(){
    var mx = maxWeek(); if(!wk) wk = Math.min(window.CLS_CUR_WEEK || 1, mx);
    host.textContent = '';
    var pills = el('div', 'pg-weeks'); pills.setAttribute('role', 'tablist');
    for(var w = 1; w <= mx; w++){ (function(w){ var b = el('button', w === wk ? 'on' : '', 'Tuần ' + w), nf = files(w).length; if(nf){ var dot = el('i', 'pg-dot', String(nf)); dot.title = nf + ' bài thầy chữa'; b.appendChild(dot); } b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', w === wk ? 'true' : 'false');
      b.addEventListener('click', function(){ wk = w; render(); }); pills.appendChild(b); })(w); }
    host.appendChild(pills);
    var wc = weeklyCard(wk); if(wc) host.appendChild(wc);
    var fc = card('Bài thầy chữa', fixes(wk)); fc.classList.add('pg-fcard'); host.appendChild(fc);
    var g = el('div', 'pg-tiles'); scores(wk).forEach(function(x){ g.appendChild(tile(x[0], x[1])); });
    host.appendChild(card('Điểm', g));
    host.appendChild(card('Thời gian học', time(wk)));
    achSum(); pushBell();
  }
  function achSum(){
    var sm = document.getElementById('achSum'); if(!sm) return;
    var cur = (document.getElementById('achCur') || {}).textContent || '0', cnt = (document.getElementById('achCnt') || {}).textContent || '';
    sm.textContent = 'chuỗi ' + cur + ' ngày' + (cnt ? ' · ' + cnt + ' huy hiệu' : '');
  }
  try{ ['achCur', 'achCnt'].forEach(function(id){ var n = document.getElementById(id); if(n) new MutationObserver(achSum).observe(n, { childList: true, characterData: true, subtree: true }); }); }catch(e){}
  /* phòng riêng trong thế giới 3D đọc cùng số liệu với trang này */
  window.I8_PROG = { scores: scores, files: files, hm: hm, max: maxWeek, days: function(w){ var s = window.I8_DAYSECS ? window.I8_DAYSECS() : {}; return weekDays(w).map(function(k){ return s[k] || 0; }); } };
  render();
  setInterval(function(){ if(host.offsetParent) render(); }, 60000);
  window.addEventListener('hashchange', function(){ if(/achievements/.test(location.hash)) render(); });
  window.CLS_AUTH.then(function(a){
    owner = !!a.isOwner;
    if(!a.db || !a.myId) return;
    var base = 'books/' + a.myId + '/';
    Object.keys(D).forEach(function(name){
      var q = a.db.collection(base + name); if(name !== 'spsub') q = q.orderBy('at', 'desc').limit(200);
      q.onSnapshot(function(snap){ if(name === 'attempts' && !loaded){ loaded = true; setTimeout(maybeModal, 1500); } D[name] = snap.docs.map(function(d){ var x = Object.assign({}, d.data() || {}); x._id = d.id; if(name === 'spsub' || name === 'spfb'){ var m = /^w(\d+)$/.exec(d.id); if(!x.week && m) x.week = +m[1]; } return x; }); render(); }, function(){});
    });
  });
})();
