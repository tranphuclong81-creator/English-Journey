/* ---------- Giao diện tập trung ----------
   Trang tuần: 1 thẻ lớn "làm tiếp" + các ô kỹ năng, bấm là vào thẳng bài. Các trang khác: phần phụ thu vào, bấm mới mở.
   Chỉ sắp xếp lại phần hiển thị, không đụng dữ liệu hay bài làm. */
(function(){
  var B = document.body, road = document.getElementById('viewRoad'), content = document.getElementById('content'); if(!road || !content) return;
  B.classList.add('fu');
  function $(i){ return document.getElementById(i); }
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  var P = { reading: '<path d="M4 5.500C7 4 10 4.500 12 6c2-1.500 5-2 8-.500V19c-3-1.500-6-1-8 .500-2-1.500-5-2-8-.500zM12 6v13.500"/>', listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="6" rx="2"/><rect x="16" y="14" width="5" height="6" rx="2"/>', vocab: '<rect x="4" y="4" width="13" height="15" rx="2"/><path d="M20 8v11a2 2 0 0 1-2 2H8M8 9h5M8 13h3"/>', speaking: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', writing: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', words: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', room: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' };
  var NAME = { reading: 'Reading', listening: 'Listening', vocab: 'Vocabulary', speaking: 'Speaking', writing: 'Writing' };
  P.test = '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'; P.video = '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>';
  P.climb = '<path d="M3 20l7-11 4 6 2-3 5 8z"/><path d="M10 9V3h5l-1.500 2L15 7h-5"/>';
  function icon(k){ var s = el('span', 'fu-ic'); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[k] || P.reading) + '</svg>'; return s; }

  /* ---- trang tuần ---- */
  var home = el('div'), bar = el('div'); home.id = 'fuHome'; bar.id = 'fuBar';
  var back = el('button', null, '←'), ttl = el('h2'), help = el('button', null, '?');
  back.type = help.type = 'button'; back.setAttribute('aria-label', 'Back to the week'); help.setAttribute('aria-label', 'How to do it'); help.setAttribute('aria-pressed', 'false');
  bar.appendChild(back); bar.appendChild(ttl); bar.appendChild(help);
  content.parentNode.insertBefore(home, content); content.parentNode.insertBefore(bar, content);
  help.addEventListener('click', function(){ help.setAttribute('aria-pressed', B.classList.toggle('fu-help') ? 'true' : 'false'); });
  var cur = null, week = 0, quiet = 0;
  function kind(d){ var m = /(reading|listening|vocab|speaking|writing)/.exec(d.id); return m ? m[1] : 'reading'; }
  function skills(){ return [].slice.call(content.querySelectorAll('details.skill[id]')); }
  function more(){ return [].slice.call(content.querySelectorAll('.w4t-row, #content > div > .dv-card')); }
  function sel(d, from){
    cur = d; skills().concat(more()).forEach(function(x){ x.classList.toggle('fu-on', x === d); });
    road.classList.toggle('fu-week', !d); road.classList.toggle('fu-skill', !!d); B.classList.toggle('fu-in', !!d);
    if(d){ if(d.tagName === 'DETAILS' && !d.open) d.open = true; ttl.textContent = d.tagName === 'DETAILS' ? NAME[kind(d)] : d.classList.contains('w4t-row') ? 'Test' : 'Video'; help.hidden = !d.querySelector('.sk-guide'); if(!from) window.scrollTo(0, 0); }
    else { quiet = Date.now(); skills().forEach(function(x){ x.open = false; }); draw(); }
  }
  back.addEventListener('click', function(){ sel(null); window.scrollTo(0, 0); });
  /* bài được mở từ chỗ khác (thông báo, tìm kiếm, lời nhắn tuần): hiện đúng phần đó */
  document.addEventListener('toggle', function(e){ var d = e.target; if(d.matches && d.matches('#content details.skill') && d.open && d !== cur && Date.now() - quiet > 60) sel(d, 1); }, true);
  function prog(w, k){
    var W = window.I8_WEEKDATA && I8_WEEKDATA(w); if(!W) return null; var S = W.stat, hit = function(t){ return k === 'reading' ? /^Reading/.test(t.label) : k === 'listening' ? /^Listening|^Chép/.test(t.label) : k === 'writing' ? /^Writing/.test(t.label) : false; };
    if(k === 'vocab') return S.hasV ? { d: S.vSub ? 1 : 0, n: 1 } : null;
    var n = S.tk.filter(hit).length; if(n) return { d: S.done.filter(hit).length, n: n };
    var any = W.D[k === 'writing' ? 'essays' : k === 'speaking' ? 'spsub' : 'attempts'].concat(k === 'speaking' ? W.D.spfb : []).some(function(x){ return (+x.week || 1) === w && (k === 'writing' || k === 'speaking' || (k === 'listening') === /listen|dict/i.test(x.section || '')); });
    /* tuần 5 trở đi bài Reading là đề thi thử 60 phút: thi xong (có điểm) là xong phần đó */
    if(!any && (k === 'reading' || k === 'listening')) any = (W.D.exams || []).some(function(x){ return (+x.week || 1) === w && (x.sk === 'l') === (k === 'listening') && +x.score > 0; });
    return { d: any ? 1 : 0, n: 1 };
  }
  function due(){ var t = new Date(), k = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); return (window.I8_WORDS || []).filter(function(d){ return d.stage < 5 && d.due && d.due <= k; }).length; }
  var sig = '';
  function draw(){
    var m = document.querySelector('.station.selected'); week = m ? +m.dataset.week : 0;
    var L = skills().map(function(d){ var k = kind(d), p = prog(week, k), cam = d.querySelector('.sk-cam'); return { k: k, t: NAME[k], s: cam ? cam.textContent.trim() : '', p: p, ok: !!p && p.d >= p.n, go: function(){ sel(d); } }; }), w = due();
    /* tuần chưa có bài trên web nhưng Thầy đã ghim link Writing: vẫn có ô để vào viết */
    var gd = window.I8_GDOCS && I8_GDOCS.url(week); if(gd && !L.some(function(o){ return o.k === 'writing'; })) L.push({ k: 'writing', t: 'Writing', s: 'Google Docs', x: 1, go: function(){ window.open(gd, '_blank', 'noopener'); } });
    if(w) L.push({ k: 'words', t: w + (w > 1 ? ' words' : ' word'), s: 'Review', go: function(){ location.hash = 'words'; } });
    if(window.I8_KHO){ var kn = I8_KHO.count(), ks = window.I8_KHOQ && I8_KHOQ.state(), kx = I8_KHO.next(ks && ks.T.length ? (ks.T.some(function(z){ return z[0] === 'R'; }) ? 'L' : 'R') : null); if(kn < 100) L.push({ k: 'climb', t: 'Climb to 100', s: kn + '/100 · next: ' + kx.id, ok: !!(ks && ks.T.length), go: function(){ I8_KHO.open(kx.id); } }); }
    more().forEach(function(d){ var t = d.classList.contains('w4t-row'); L.push({ k: t ? 'test' : 'video', t: t ? 'Test' : 'Video', s: t ? '60 min' : 'Lesson', x: 1, go: function(){ sel(d); } }); });
    var key = week + JSON.stringify(L.map(function(x){ return [x.k, x.t, x.s, x.p, x.ok]; })); if(key === sig && home.firstChild) return; sig = key;
    home.textContent = ''; var soon = !skills().length; if(soon) home.appendChild(el('p', 'fu-soon', 'Week ' + week + ' opens soon'));
    var i = L.findIndex(function(x){ return !x.ok && !x.x; }), a = i < 0 ? { k: 'room', t: soon ? 'Study room' : 'All done!', s: 'Meet your friends in the study room', go: function(){ location.hash = 'room'; } } : L[i];
    var b = el('button', 'fu-b fu-main'); b.type = 'button'; b.appendChild(icon(a.k)); var x = el('span', 'fu-tx'); x.appendChild(el('b', null, a.t)); x.appendChild(el('small', null, [a.s, a.p && a.p.n > 1 ? a.p.d + '/' + a.p.n + ' done' : ''].filter(Boolean).join(' · '))); b.appendChild(x);
    b.appendChild(el('span', 'fu-cta', a.p && a.p.d ? 'Continue' : i < 0 ? 'Go' : 'Start')); b.addEventListener('click', a.go); home.appendChild(b);
    var g = el('div', 'fu-grid'); L.forEach(function(o, j){ if(j === i) return; var t = el('button', 'fu-b fu-t' + (o.ok ? ' ok' : '')); t.type = 'button'; t.appendChild(icon(o.ok ? 'ok' : o.k)); var z = el('span'); z.appendChild(el('b', null, o.t)); z.appendChild(el('small', null, o.ok && o.k !== 'climb' ? 'Done' : o.p && o.p.n > 1 ? o.p.d + '/' + o.p.n : o.k === 'words' || o.k === 'climb' || o.x ? o.s : 'To do')); t.appendChild(z); t.addEventListener('click', o.go); g.appendChild(t); }); home.appendChild(g);
  }

  /* ---- các phần phụ: một hàng tiêu đề, bấm để mở ---- */
  function fold(s, name){ var x = typeof s === 'string' ? document.querySelector(s) : s; if(!x || x.dataset.fu) return; x.dataset.fu = 1; var b = el('button', 'fu-b fu-fold', name); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.addEventListener('click', function(){ b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'); window.dispatchEvent(new Event('resize')); }); x.parentNode.insertBefore(b, x); if(x.hidden) b.hidden = true; new MutationObserver(function(){ b.hidden = x.hidden; }).observe(x, { attributes: true, attributeFilter: ['hidden'] }); }
  function folds(){ fold('#wordbox', 'Add a word'); fold('#viewWords .mt-card', 'My mountain'); fold('#viewPractice .dp-mi', 'Daily missions'); fold('#rmTimer .rt-set', 'Set time'); fold('#rmQuest', "Today's tasks"); fold('#viewRoom .rm-lower', 'Leaderboard'); }
  document.addEventListener('click', function(e){
    var h = e.target.closest && e.target.closest('.gr-cat-h'); if(h){ var c = h.parentNode, o = c.classList.contains('fu-o'); document.querySelectorAll('.gr-cat.fu-o').forEach(function(x){ x.classList.remove('fu-o'); }); if(!o) c.classList.add('fu-o'); }
    var z = $('zoneSw'); if(z){ if(z.contains(e.target) && !z.classList.contains('open')){ e.preventDefault(); e.stopPropagation(); z.classList.add('open'); } else z.classList.remove('open'); }
  }, true);
  function extras(){
    var z = $('zoneSw'); if(z){ var c = z.querySelector('[aria-selected="true"],[aria-current="page"],.on,.active') || z.firstElementChild; [].forEach.call(z.children, function(x){ x.classList.toggle('fu-cur', x === c); }); }
    var gc = document.querySelectorAll('#grHub .gr-cat'); if(gc.length && !$('grHub').dataset.fu){ $('grHub').dataset.fu = 1; gc[0].classList.add('fu-o'); }
    document.querySelectorAll('.wu-todo').forEach(function(t){ var n = t.querySelectorAll('.wu-go').length; if(n < 3 || t.dataset.fu) return; t.dataset.fu = 1; var b = el('button', 'fu-more', '+' + (n - 2) + ' more'); b.type = 'button'; b.addEventListener('click', function(){ t.classList.add('all'); b.remove(); }); t.appendChild(b); });
    var w = document.querySelector('.wrap'); if(w) B.style.setProperty('--fu-x', Math.round(w.getBoundingClientRect().left + parseFloat(getComputedStyle(w).paddingLeft)) + 'px');
    var S = { tabRoad: 'This week', tabWords: 'Words', tabRoom: window.I8_WORLD ? '3D world' : 'Study room', tabDocs: 'Files', tabAch: 'My progress' }; Object.keys(S).forEach(function(i){ var t = $(i), s = t && t.querySelector('span:not(.cnt)'); if(s && s.textContent !== S[i]) s.textContent = S[i]; });
  }
  function route(){ var on = !road.hidden; B.classList.toggle('fu-home', on); if(!on) B.classList.remove('fu-in'); else { sig = ''; sel(null); } extras(); }
  window.addEventListener('hashchange', function(){ setTimeout(route, 0); });
  new MutationObserver(function(){ if(!road.hidden !== B.classList.contains('fu-home')) route(); }).observe(road, { attributes: true, attributeFilter: ['hidden'] });
  /* thế giới 3D hỏi tiến độ từng kỹ năng và mở thẳng một phần */
  window.I8_FU = { prog: prog, kind: kind, name: NAME, sel: sel };
  folds(); route(); setInterval(function(){ extras(); folds(); if(!road.hidden && !cur) draw(); }, 1500);
  window.addEventListener('resize', extras);
})();
