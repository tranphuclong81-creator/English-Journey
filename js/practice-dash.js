/* Practice Dashboard (xem trước): đổi giao diện trang Luyện tập sang bố cục dashboard.
   Mặc định BẬT. Tắt: ?dash=0 (nhớ lại)  ·  Bật lại: ?dash=1  ·  Demo số liệu mẫu để chụp hình: ?dash=demo
   Chỉ đọc dữ liệu có sẵn (I8_XPSTAT, I8_SYSQ, I8_DAYSECS, I8_ACH, kết quả luyện tập đã lưu).
   Không đổi công thức XP, nhiệm vụ, điều hướng hay cách tải bài. */
(function(){
  var q = location.search, DEMO = /[?&]dash=demo\b/.test(q), ON = false;
  ON = true;  /* mặc định bật cho mọi học sinh; ?dash=0 để quay về giao diện cũ (nhớ lại), ?dash=1 để bật lại */
  try{
    if(/[?&]dash=0\b/.test(q)) localStorage.setItem('i8-dash', '0');
    else if(/[?&]dash=(1|demo)\b/.test(q)) localStorage.removeItem('i8-dash');
    ON = DEMO || localStorage.getItem('i8-dash') !== '0';
  }catch(e){ ON = true; }
  if(!ON) return;
  document.body.classList.add('dash');
  var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'css/practice-dash.css'; document.head.appendChild(css);

  var P = {
    mail: '<rect width="18" height="14" x="3" y="5" rx="2"/><path d="m3 7 9 6 9-6"/>',
    shirt: '<path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.600 3.500a2 2 0 0 0-1.300 2.200l.6 3.500a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.100a1 1 0 0 0 1-.8l.6-3.500a2 2 0 0 0-1.300-2.200z"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    cal: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-1.21 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98 1.21 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    pen: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    check: '<path d="m5 12 5 5L20 7"/>', checkc: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    chev: '<path d="m9 18 6-6-6-6"/>', arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', menu: '<path d="M4 12h16M4 6h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>'
  };
  function ic(n, cls){ return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || P.book) + '</svg>'; }
  function el(t, c, h){ var e = document.createElement(t); if(c) e.className = c; if(h != null) e.innerHTML = h; return e; }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function ls(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } }

  var MT = '<path d="M0 100 L70 38 L105 70 L160 18 L235 100 Z" fill="#8cc6b8" opacity=".55"/><path d="M90 100 L170 46 L215 76 L275 28 L360 100 Z" fill="#5fb0a0" opacity=".75"/><path d="M200 100 L290 52 L330 78 L395 36 L480 100 Z" fill="#2f8f82"/><path d="M160 18 l-14 14 l9 -4 l5 7 l6 -8 l8 5z" fill="#fff" opacity=".9"/><path d="M395 36 l-13 14 l9 -4 l5 7 l6 -8 l7 5z" fill="#fff" opacity=".9"/><line x1="395" y1="36" x2="395" y2="14" stroke="#5a4636" stroke-width="2"/><path d="M395 14 l16 5 l-16 5z" fill="#e5483d"/>';

  /* ---------------- Sidebar ---------------- */
  var TABICON = { tabRoad: 'cal', tabPractice: 'headphones', tabWords: 'book', tabGrammar: 'layers', tabRoom: 'monitor', tabDocs: 'folder', tabAch: 'trophy', tabClass: 'users' };
  function buildSidebar(){
    var sb = el('aside', 'dsb'); sb.setAttribute('aria-label', 'Điều hướng chính');
    sb.innerHTML = '<div class="dsb-brand"><svg viewBox="0 0 48 40" aria-hidden="true"><path d="M2 38 L18 12 L27 26 L33 17 L46 38Z" fill="#e8f2ef"/><path d="M18 12 l-5 8 l4 -2 l3 4 l3 -5z" fill="#fff"/><path d="M2 38 L18 12 L27 26 L12 38Z" fill="#8fc7b2" opacity=".7"/><line x1="18" y1="12" x2="18" y2="3" stroke="#fff" stroke-width="1.6"/><path d="M18 3 l9 3 l-9 3z" fill="#e5483d"/></svg><b><small>Mountain</small>IELTS</b></div><div class="dsb-nav"></div>'
      + '<div class="dsb-foot"><div class="dsb-streak" id="dsbStreak" hidden>' + ic('flame') + '<span></span></div><button type="button" class="dsb-min-btn" id="dsbMin" aria-label="Thu gọn thanh bên">' + ic('panel') + '<span>Collapse</span></button></div>';
    document.body.appendChild(sb);
    var nav = sb.querySelector('.dsb-nav');
    ['.tabs:not(.fd-tabs):not(.gt-tabs)', '#fdTabs', '#gtTabs'].forEach(function(sel){ var n = document.querySelector(sel); if(n) nav.appendChild(n); });
    nav.querySelectorAll('.tab').forEach(function(a){
      if(a.querySelector('svg.ti')) return;
      var s = el('span', null, ic(TABICON[a.id] || 'book', 'ti')); a.insertBefore(s.firstChild, a.firstChild);
    });
    /* bốn nhóm, cùng tên cùng thứ tự với bốn tòa nhà trong thế giới 3D: chỗ nào làm việc đó, không để lẫn */
    var main = document.getElementById('tabRoad') && document.getElementById('tabRoad').parentNode;
    if(main){
      var act = function(icon, t, f){ var b = el('button', 'tab dsb-act', ic(icon, 'ti') + '<span></span>'); b.type = 'button'; b.lastChild.textContent = t; b.addEventListener('click', f); return b; };
      var grp = function(t, L){ L = L.filter(Boolean); if(!L.length) return; var h = el('div', 'dsb-h'); h.textContent = t; main.appendChild(h); L.forEach(function(x){ main.appendChild(x); }); };
      if($('tabRoom')) main.appendChild($('tabRoom'));
      grp('School', [$('tabRoad'), $('tabPractice'), $('tabWords'), $('tabGrammar'), $('tabDocs')]);
      var mail = act('mail', 'Write to Teacher', function(){ if(window.I8_THU) I8_THU.open(); }), msg = act('check', 'Teacher’s messages', function(e){ e.stopPropagation(); var b = document.querySelector('.fb-bell'); if(b) b.click(); });
      grp('Lighthouse', [mail, msg, $('tabSpk')]);
      /* Thầy: hộp thư và lịch sử học sinh; mục lời nhắn chỉ dành cho học sinh */
      if(window.CLS_AUTH) CLS_AUTH.then(function(a){ if(!a || !a.isOwner) return; mail.lastChild.textContent = 'Student letters'; msg.hidden = true; });
      grp('Shop', [act('shirt', 'Outfits and pets', function(){ window.dispatchEvent(new CustomEvent('i8:stage', { detail: { zone: 'skin' } })); })]);
      grp('My room', [$('tabAch'), $('tabClass')]);
    }
    var burger = el('button', 'dsb-burger', ic('menu')); burger.type = 'button'; burger.setAttribute('aria-label', 'Mở menu'); document.body.appendChild(burger);
    var scrim = el('div', 'dsb-scrim'); document.body.appendChild(scrim);
    burger.addEventListener('click', function(){ document.body.classList.toggle('dsb-open'); });
    scrim.addEventListener('click', function(){ document.body.classList.remove('dsb-open'); });
    nav.addEventListener('click', function(e){ if(e.target.closest('.tab')) document.body.classList.remove('dsb-open'); });
    try{ if(localStorage.getItem('i8-dsb-min') === '1') document.body.classList.add('dsb-min'); }catch(e){}
    $('dsbMin').addEventListener('click', function(){ var m = document.body.classList.toggle('dsb-min'); try{ localStorage.setItem('i8-dsb-min', m ? '1' : '0'); }catch(e){} });
    var ds = $('dsbStreak');
    var gp = el('span', 'dp-gstreak', ''); gp.id = 'dpStreak'; gp.hidden = true; document.body.appendChild(gp);
    function sync(){ var n = streak(), t = n > 0 ? n + '-day streak' : ''; ds.hidden = !t; ds.querySelector('span').textContent = t; var p = $('dpStreak'); if(p){ p.hidden = !t; p.textContent = t; } }
    window.__dpStreakSync = sync; sync(); setInterval(sync, 2000);
  }

  /* ---------------- Dữ liệu thật ---------------- */
  function streak(){
    if(DEMO) return 5;
    try{ var m = window.I8_ACH && I8_ACH.mine(); if(m && m.ready && m.stats && m.stats.cur >= 0) return m.stats.cur | 0; }catch(e){}
    var c = $('streakChip'), n = c && !c.hidden ? parseInt((c.textContent.match(/\d+/) || [0])[0], 10) : 0; return n || 0;
  }
  function xpStat(){
    if(DEMO) return { loaded: true, lv: 14, name: 'Summit Seeker', base: 2000, next: 3000, a: 2450 };
    try{ return window.I8_XPSTAT ? I8_XPSTAT.get() : null; }catch(e){ return null; }
  }
  function quests(){
    if(DEMO) return [{ id: 'rl', t: 'Reading & Listening', d: 'Complete both skills today', xp: 30, cur: 2, max: 2, done: true }, { id: 'pr', t: 'One Practice round', d: 'Complete one practice session', xp: 15, cur: 1, max: 1, done: true }, { id: 'pr3', t: 'Three Practice rounds', d: 'Complete 3 practice sessions', xp: 25, cur: 0, max: 3, done: false }];
    try{ return window.I8_SYSQ ? I8_SYSQ() : []; }catch(e){ return []; }
  }
  var KEYS = {
    r: { c20: 'i8-prac-v1', c20w1: 'i8-prac-v3-c20w1', c19: 'i8-prac-v2-c19', c18: 'i8-prac-v4-c18', w5t2: 'i8-prac-v5-ielts2' },
    l: { c20: 'i8-pracl-v1', c21: 'i8-pracl-v2-c21', c20w1: 'i8-pracl-v3-c20w1', c17: 'i8-pracl-v4-c17' }
  };
  /* trạng thái một đề: chưa có kết quả = Not started; có kết quả ở một số dạng = In progress; mọi dạng đều đạt từ 70% = Completed */
  function bookState(sk, bk){
    var b = ls(KEYS[sk][bk]) || {}, ks = Object.keys(b).filter(function(k){ return /\|0$/.test(k); }), all = Object.keys(b);
    if(!all.length) return { st: 'ns', n: 0 };
    var need = sk === 'l' ? ['L1|0', 'L2|0', 'L3|0'] : ['a1|0', 'a2|0', 'a3|0', 'a4|0', 'B|0', 'C|0', 'D|0'];
    var full = need.every(function(k){ return b[k] && b[k][1] && b[k][0] / b[k][1] >= .7; });
    return { st: full ? 'cp' : 'ip', n: all.length };
  }
  function skillProg(sk){
    if(DEMO) return sk === 'r' ? { done: 12, total: 20 } : sk === 'l' ? { done: 8, total: 20 } : { done: 5, total: 10 };
    if(sk === 'w') return null;
    var bks = Object.keys(KEYS[sk]), done = 0;
    bks.forEach(function(k){ if(bookState(sk, k).st === 'cp') done++; });
    return { done: done, total: bks.length };
  }
  function completedCount(){
    if(DEMO) return 12;
    var n = 0; ['r', 'l'].forEach(function(sk){ Object.keys(KEYS[sk]).forEach(function(k){ n += Object.keys(ls(KEYS[sk][k]) || {}).length; }); }); return n;
  }
  function weekSecs(){
    if(DEMO) return 4.5 * 3600;
    var m = window.I8_DAYSECS ? I8_DAYSECS() : {}, d = new Date(), dow = (d.getDay() + 6) % 7, tot = 0;
    for(var i = 0; i <= dow; i++){ var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i), k = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); tot += +m[k] || 0; }
    return tot;
  }
  function goalSecs(){ return (window.I8_WEEKMSG && +I8_WEEKMSG.GOAL) || 6 * 3600; }

  /* ---------------- Dashboard ---------------- */
  var view, dp, mode = 'r', cards = {};
  function curSkill(){
    var hB = $('practiceHostB'), hGP = $('practiceHostGP'), hLG = $('practiceHostLG');
    if((hB && !hB.hidden) || (hLG && !hLG.hidden)) return 'b'; if(hGP && !hGP.hidden) return 'gp'; var w = $('practiceHostW'); if(w && !w.hidden) return 'w'; var l = $('practiceHostL'); if(l && !l.hidden) return 'l'; return 'r';
  }
  function build(){
    view = $('viewPractice'); if(!view || view.querySelector('.dp')) return;
    var head = view.querySelector('.nb-head'), skill = view.querySelector('.pr-skill');
    dp = el('div', 'dp');
    /* header */
    var top = el('div', 'dp-top'); top.appendChild(head);
    var ico = el('span', 'dp-ico', ic('headphones')); head.insertBefore(ico, head.firstChild);
    var sr = el('button', 'dp-search', ic('search') + '<span>Search for tests, topics, vocabulary…</span>'); sr.type = 'button';
    sr.addEventListener('click', function(){ var b = document.querySelector('.vs-btn'); if(b) b.click(); });
    top.appendChild(sr); dp.appendChild(top);
    /* banner */
    var bn = el('div', 'dp-banner', '<svg class="bg" viewBox="0 0 480 100" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' + MT + '</svg><svg class="mini" viewBox="0 0 54 46" aria-hidden="true"><path d="M2 44 L20 14 L30 30 L37 20 L52 44Z" fill="#2f8f82"/><path d="M20 14 l-6 9 l5 -2 l3 4 l4 -6z" fill="#fff"/></svg><p>Every word you learn is one more step up the mountain.</p>');
    dp.appendChild(bn);
    var grid = el('div', 'dp-grid'), L = el('div', 'dp-l'), R = el('div', 'dp-r'); grid.appendChild(L); grid.appendChild(R); dp.appendChild(grid);

    /* Choose a Skill (dùng lại 3 nút cũ) */
    var sk = el('section', 'dp-card dp-skills'); sk.innerHTML = '<h3 class="dp-h">Choose a Skill</h3>'; sk.appendChild(skill); L.appendChild(sk);
    dressSkills(skill);

    /* Library: toàn bộ host cũ chuyển vào đây */
    var lib = el('section', 'dp-card dp-lib'); lib.dataset.f = 'all';
    lib.innerHTML = '<span id="dpLibT" hidden></span><div id="dpTabs" hidden></div>';
    Array.prototype.slice.call(view.children).forEach(function(c){ if(c !== dp && !/^(SCRIPT|STYLE)$/.test(c.tagName)) lib.appendChild(c); });
    L.appendChild(lib); cards.lib = lib;
    lib.querySelector('#dpTabs').addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; lib.dataset.f = b.dataset.f; lib.querySelectorAll('#dpTabs button').forEach(function(x){ x.classList.toggle('on', x === b); }); filterEmpty(); });

    /* cột phải */
    var lv = el('section', 'dp-card dp-lv'); lv.innerHTML = '<svg class="mt" viewBox="0 0 480 100" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">' + MT + '</svg><div class="in"></div>'; cards.lv = lv; R.appendChild(lv);
    var mi = el('section', 'dp-card dp-mi'); cards.mi = mi; R.appendChild(mi);
    /* This Week's Goal: đã bỏ theo yêu cầu */

    view.insertBefore(dp, view.firstChild);
    watch(); refresh();
  }

  function dressSkills(skill){
    var INFO = { r: ['book', 'Reading'], l: ['headphones', 'Listening'], w: ['pen', 'Writing'] };
    skill.querySelectorAll('[data-sk]').forEach(function(b){
      var k = b.dataset.sk, sm = b.querySelector('small'), sub = sm ? sm.textContent : '', I = INFO[k] || INFO.r;
      b.innerHTML = '<span class="sk-t">' + I[1] + '</span><span class="sk-s">' + esc(sub) + '</span><span class="sk-bar" hidden><i style="width:0"></i></span><span class="sk-p"><span class="sk-pt"></span></span>';
    });
  }

  function paintSkills(){
    var sk = cards.lib && view.querySelector('.pr-skill'); if(!sk) return;
    sk.querySelectorAll('[data-sk]').forEach(function(b){
      var p = skillProg(b.dataset.sk), bar = b.querySelector('.sk-bar'), pt = b.querySelector('.sk-pt');
      if(!p){ bar.hidden = true; pt.textContent = ''; return; }
      var pc = p.total ? Math.round(p.done / p.total * 100) : 0; bar.hidden = false; bar.firstChild.style.width = pc + '%'; pt.textContent = pc + '% (' + p.done + '/' + p.total + ')';
    });
  }
  function avatarNode(){
    var wrap = el('div', 'dp-av');
    try{
      if(DEMO) throw 0;
      var ready = window.I8_ISO && I8_ISO.ready && I8_ISO.ready();
      if(ready && window.I8_OUTFIT){
        var w = I8_OUTFIT.worn ? I8_OUTFIT.worn() : -1; if(!(w >= 0)) w = I8_OUTFIT.ownWorn();
        var cv = I8_ISO.thumb(w, 3, I8_OUTFIT.hood()); if(cv){ var c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); wrap.appendChild(c); return wrap; }
      }
    }catch(e){}
    var nm = (window.I8_MYNAME || 'LM') + ''; wrap.appendChild(el('span', null, esc(nm.trim().slice(0, 2).toUpperCase() || 'LM'))); return wrap;
  }
  function paintLevel(){
    var xs = xpStat(), box = cards.lv.querySelector('.in'); box.textContent = '';
    box.appendChild(avatarNode());
    var i = el('div', 'dp-lvi');
    if(xs && xs.loaded){
      var span = xs.next ? Math.max(1, xs.next - xs.base) : 1, pc = xs.next ? clamp((xs.a - xs.base) / span * 100, 0, 100) : 100;
      i.innerHTML = '<div class="t"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></svg>Lv. ' + (xs.lv | 0) + '</div><div class="nm">' + esc(xs.name || '') + '</div><div class="dp-xb"><i style="width:' + pc.toFixed(1) + '%"></i></div><div class="xp">' + (xs.a | 0).toLocaleString('en-US') + (xs.next ? ' / ' + xs.next.toLocaleString('en-US') : '') + ' XP</div>';
    } else i.innerHTML = '<div class="t">Your level</div><div class="nm">Sign in to see your level and XP.</div>';
    box.appendChild(i);
  }
  function missionIds(){ var m = curSkill(); return m === 'w' || m === 'b' ? ['wl', 'ws1', 'ws3'] : m === 'gp' ? ['gr', 'gp10', 'gp25'] : ['rl', 'pr', 'pr3']; }
  var LAST_DONE = {};
  function paintMissions(){
    var all = quests(), by = {}; all.forEach(function(x){ by[x.id] = x; });
    var rows = missionIds().map(function(id){ return by[id]; }).filter(Boolean), done = rows.filter(function(r){ return r.done; }).length;
    var pc = rows.length ? Math.round(done / rows.length * 100) : 0, box = cards.mi;
    var h = '<h3 class="dp-h">' + ic('gift') + 'Daily Missions<span class="sp"></span><span class="tag">' + done + '/' + rows.length + '</span></h3><div class="dp-mb"><i style="width:' + pc + '%"></i></div>'
      + '<p class="dp-ms">Each mission pays out once a day; XP is added automatically when you finish.</p>';
    rows.forEach(function(r){
      var fresh = r.done && LAST_DONE[r.id] === false;
      h += '<div class="dp-m' + (r.done ? ' done' : '') + '"><span class="dp-mc">' + ic('check') + '</span><div class="dp-mt"><b>' + esc(r.t) + '</b><span>' + esc(r.d) + '</span>'
        + (r.max > 1 && !r.done ? '<div class="dp-mp"><i style="width:' + clamp(r.cur / r.max * 100, 0, 100) + '%"></i></div>' : '') + '</div><div class="dp-xp">+' + r.xp + ' XP<small>' + (r.done ? 'Done' : r.cur + '/' + r.max) + '</small></div></div>';
      LAST_DONE[r.id] = !!r.done;
    });
    if(!rows.length) h += '<div class="dp-empty">Missions will appear here once you sign in.</div>';
    if(box.__h !== h){ box.__h = h; box.innerHTML = h; }
  }
  /* Danh sách đề: thêm trạng thái, nút Start/Continue, ảnh bìa; lọc theo tab */
  function decorateHub(host, sk){
    host.querySelectorAll('.pr-card[data-act="book"]').forEach(function(c){
      var bk = c.dataset.bk, S = KEYS[sk] && KEYS[sk][bk] ? bookState(sk, bk) : { st: 'ns' };
      if(DEMO) S = { st: (bk === 'c21' || bk === 'c20') ? 'ip' : bk === 'c19' ? 'cp' : 'ns' };
      if(c.dataset.st !== S.st) c.dataset.st = S.st;
      var b = c.querySelector('.pr-tx b');
      if(b && !b.querySelector('.dp-st')) b.insertAdjacentHTML('beforeend', '<span class="dp-st ' + S.st + '">' + (S.st === 'cp' ? 'Completed' : S.st === 'ip' ? 'In progress' : 'Not started') + '</span>');
      else if(b){ var e = b.querySelector('.dp-st'), ec = 'dp-st ' + S.st; if(e.dataset.k !== S.st || e.className !== ec){ e.dataset.k = S.st; e.className = ec; e.textContent = S.st === 'cp' ? 'Completed' : S.st === 'ip' ? 'In progress' : 'Not started'; } }
      var cta = c.querySelector('.dp-cta'); if(!cta){ cta = el('span', 'dp-cta'); c.appendChild(cta); }
      var lbl = S.st === 'ip' ? 'Continue' : S.st === 'cp' ? 'Review' : 'Start', cls = 'dp-cta' + (S.st === 'ip' ? ' pri' : '');
      if(cta.className !== cls) cta.className = cls; if(cta.textContent !== lbl) cta.textContent = lbl;
    });
    splitHub(host, sk);
  }
  /* Chia màn chọn bài thành 2 nửa: Question Type (trái) | Full Test (phải). Chỉ đổi class/nhãn, không di chuyển nút nên các bộ xử lý click cũ vẫn chạy. */
  function setTxt(n, t){ if(n && n.textContent !== t) n.textContent = t; }
  function splitHub(host, sk){
    var kids = Array.prototype.slice.call(host.children), srcs = kids.filter(function(k){ return k.classList.contains('pr-src'); }), hubs = kids.filter(function(k){ return k.classList.contains('pr-hub'); });
    var onHub = !host.querySelector('.pr-back') && hubs.length;
    host.classList.toggle('dp-split', !!onHub && hubs.length > 1);
    if(!onHub) return;
    setTxt(srcs[0], 'Full Test'); srcs[0].classList.add('dp-col-ft'); hubs[0].classList.add('dp-col-ft');
    if(hubs.length > 1 && srcs[1]){
      setTxt(srcs[1], 'Question Type'); srcs[1].classList.add('dp-col-qt'); hubs[1].classList.add('dp-col-qt');
      hubs[1].querySelectorAll('.pr-card').forEach(function(c){ if(!c.querySelector('.dp-cta')){ var t = el('span', 'dp-cta'); t.textContent = 'Start'; c.appendChild(t); } });
    }
  }
  function filterEmpty(){
    var lib = cards.lib, f = lib.dataset.f, hosts = ['practiceHost', 'practiceHostL'];
    lib.querySelectorAll('.dp-empty').forEach(function(x){ x.remove(); });
    hosts.forEach(function(id){ var h = $(id); if(!h || h.hidden) return; var hub = h.querySelector('.pr-hub'); if(!hub) return;
      var vis = hub.querySelectorAll('.pr-card[data-act="book"]'), n = 0; vis.forEach(function(c){ if(f === 'all' || c.dataset.st === f) n++; });
      if(f !== 'all' && vis.length && !n) hub.parentNode.insertBefore(el('div', 'dp-empty', 'No tests in this group yet.'), hub.nextSibling); });
  }
  function setT(e, t){ if(e.dataset.k !== t){ e.dataset.k = t; e.textContent = t; } }
  function onHosts(){
    var m = curSkill(), id = m === 'l' ? 'practiceHostL' : m === 'w' ? 'practiceHostW' : 'practiceHost', host = $(id);
    var inHub = !!(host && host.querySelector('.pr-hub') && !host.querySelector('.pr-back'));
    var lib = cards.lib, tabs = lib.querySelector('#dpTabs'), title = $('dpLibT');
    if(m === 'r' || m === 'l'){ decorateHub(host, m); setT(title, 'Cambridge Library'); tabs.style.display = ''; }
    else { setT(title, m === 'w' ? 'Writing Practice' : 'Practice'); tabs.style.display = 'none'; }
    var play = !((m === 'r' || m === 'l') && inHub) && !(m === 'w' && host && !host.querySelector('.pr-back') && !host.querySelector('.pr-q,.pr-stmt'));
    /* Writing: giữ bố cục dashboard khi đang ở màn chọn bài; khi đang làm bài thì dùng một cột cho rộng */
    dp.classList.toggle('dp-play', !!(host && host.querySelector('.pr-back, .pr-q, .pr-stmt, .pr-row, .mp-wrap, .lq-btn, textarea')) && !(host.querySelector('.pr-hub') && !host.querySelector('.pr-back')));
    filterEmpty();
  }
  function watch(){
    ['practiceHost', 'practiceHostL', 'practiceHostW', 'practiceHostGP', 'practiceHostB', 'practiceHostLG'].forEach(function(id){ var h = $(id); if(!h || h.__dpw) return; h.__dpw = 1;
      /* 26/12/2026: trước đây việc trang trí lại đánh thức chính bộ canh này nên chạy mãi 16 lần mỗi giây trên mọi trang. Giờ trang ẩn thì thôi, và bỏ qua thay đổi do mình gây ra */
      try{ var mo = new MutationObserver(function(){ var pv = $('viewPractice'); if(pv && pv.hidden) return; clearTimeout(watch.t); watch.t = setTimeout(function(){ onHosts(); paintMissions(); watch.all.forEach(function(m){ m.takeRecords(); }); }, 60); }); (watch.all = watch.all || []).push(mo); mo.observe(h, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); }catch(e){} });
    view.querySelector('.pr-skill').addEventListener('click', function(){ setTimeout(function(){ onHosts(); paintMissions(); paintSkills(); }, 120); });
  }
  function refresh(){ if(!dp) return; paintLevel(); paintMissions(); paintSkills(); onHosts(); }

  /* ---------------- Khởi động ---------------- */
  function boot(){
    buildSidebar(); build();
    var pv = $('viewPractice');
    function flag(){ document.body.classList.toggle('on-practice', !!(pv && !pv.hidden)); }
    if(pv){ try{ new MutationObserver(function(){ flag(); if(!pv.hidden) refresh(); }).observe(pv, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){} } flag();
    ['i8:quests', 'i8:sysact', 'i8:xp', 'i8:ach', 'i8:stats', 'i8:outfit', 'i8:name'].forEach(function(ev){ window.addEventListener(ev, function(){ setTimeout(refresh, 400); }); });
    setTimeout(refresh, 1500); setTimeout(refresh, 4000); setInterval(function(){ if(pv && !pv.hidden) { paintLevel(); } }, 3000);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(boot, 50); }); else setTimeout(boot, 50);
})();
