
/* ---------- Thành tựu: huy hiệu, chuỗi ngày học, chúc mừng có âm thanh ---------- */
(function(){
  var BADGES = [
    { id:'d1',   g:'Chuỗi ngày học', mark:'1',    name:'Bước chân đầu tiên',  desc:'Lần đầu vào trang học',             k:'days',   n:1 },
    { id:'s3',   g:'Chuỗi ngày học', mark:'3',    name:'Ba ngày liền',         desc:'Vào học 3 ngày liên tiếp',          k:'best',   n:3 },
    { id:'s7',   g:'Chuỗi ngày học', mark:'7',    name:'Một tuần không nghỉ',  desc:'Vào học 7 ngày liên tiếp',          k:'best',   n:7 },
    { id:'s14',  g:'Chuỗi ngày học', mark:'14',   name:'Hai tuần bền bỉ',      desc:'Vào học 14 ngày liên tiếp',         k:'best',   n:14 },
    { id:'s30',  g:'Chuỗi ngày học', mark:'30',   name:'Một tháng kiên trì',   desc:'Vào học 30 ngày liên tiếp',         k:'best',   n:30 },
    { id:'s60',  g:'Chuỗi ngày học', mark:'60',   name:'Hai tháng bền bỉ',     desc:'Vào học 60 ngày liên tiếp',         k:'best',   n:60 },
    { id:'s100', g:'Chuỗi ngày học', mark:'100',  name:'100 ngày không nghỉ',  desc:'Vào học 100 ngày liên tiếp',        k:'best',   n:100 },
    { id:'dd30', g:'Chuỗi ngày học', mark:'Σ30',  name:'30 ngày học',          desc:'Tổng cộng 30 ngày có vào học',      k:'days',   n:30 },
    { id:'dd100',g:'Chuỗi ngày học', mark:'Σ100', name:'100 ngày học',         desc:'Tổng cộng 100 ngày có vào học',     k:'days',   n:100 },
    { id:'w10',  g:'Sổ từ vựng',     mark:'10',   name:'Mười từ đầu tiên',     desc:'Ghi được 10 từ vào sổ',             k:'words',  n:10 },
    { id:'w50',  g:'Sổ từ vựng',     mark:'50',   name:'Năm mươi từ',          desc:'Ghi được 50 từ vào sổ',             k:'words',  n:50 },
    { id:'w100', g:'Sổ từ vựng',     mark:'100',  name:'Câu lạc bộ 100 từ',    desc:'Ghi được 100 từ vào sổ',            k:'words',  n:100 },
    { id:'w200', g:'Sổ từ vựng',     mark:'200',  name:'200 từ',               desc:'Ghi được 200 từ vào sổ',            k:'words',  n:200 },
    { id:'w300', g:'Sổ từ vựng',     mark:'300',  name:'300 từ',               desc:'Ghi được 300 từ vào sổ',            k:'words',  n:300 },
    { id:'w400', g:'Sổ từ vựng',     mark:'400',  name:'400 từ',               desc:'Ghi được 400 từ vào sổ',            k:'words',  n:400 },
    { id:'w500', g:'Sổ từ vựng',     mark:'500',  name:'Nửa nghìn từ',         desc:'Ghi được 500 từ vào sổ',            k:'words',  n:500 },
    { id:'w1k',  g:'Sổ từ vựng',     mark:'1000', name:'Nghìn từ trong tay',   desc:'Ghi được 1000 từ vào sổ',           k:'words',  n:1000 },
    { id:'w2k',  g:'Sổ từ vựng',     mark:'2000', name:'2000 từ',              desc:'Ghi được 2000 từ vào sổ',           k:'words',  n:2000 },
    { id:'w3k',  g:'Sổ từ vựng',     mark:'3000', name:'3000 từ',              desc:'Ghi được 3000 từ vào sổ',           k:'words',  n:3000 },
    { id:'w4k',  g:'Sổ từ vựng',     mark:'4000', name:'4000 từ',              desc:'Ghi được 4000 từ vào sổ',           k:'words',  n:4000 },
    { id:'w5k',  g:'Sổ từ vựng',     mark:'5000', name:'Chinh phục 5000 từ',   desc:'Ghi được 5000 từ vào sổ',           k:'words',  n:5000 },
    { id:'m10',  g:'Ôn từ',          mark:'✓10',  name:'Thuộc 10 từ',          desc:'Qua đủ 5 mốc ôn của 10 từ',         k:'master', n:10 },
    { id:'m50',  g:'Ôn từ',          mark:'✓50',  name:'Thuộc 50 từ',          desc:'Qua đủ 5 mốc ôn của 50 từ',         k:'master', n:50 },
    { id:'m100', g:'Ôn từ',          mark:'✓100', name:'Thuộc 100 từ',         desc:'Qua đủ 5 mốc ôn của 100 từ',        k:'master', n:100 },
    { id:'m200', g:'Ôn từ',          mark:'✓200', name:'Thuộc 200 từ',         desc:'Qua đủ 5 mốc ôn của 200 từ',        k:'master', n:200 },
    { id:'m300', g:'Ôn từ',          mark:'✓300', name:'Thuộc 300 từ',         desc:'Qua đủ 5 mốc ôn của 300 từ',        k:'master', n:300 },
    { id:'m500', g:'Ôn từ',          mark:'✓500', name:'Thuộc 500 từ',         desc:'Qua đủ 5 mốc ôn của 500 từ',        k:'master', n:500 },
    { id:'r1',   g:'Đọc hiểu',       mark:'R1',   name:'Bài đọc đầu tiên',     desc:'Làm xong bài Reading đầu tiên',          k:'reads',  n:1 },
    { id:'r3',   g:'Đọc hiểu',       mark:'R3',   name:'Trọn một đề Reading',  desc:'Làm đủ 3 passage của một tuần',     k:'fullTest', n:1 },
    { id:'rp',   g:'Đọc hiểu',       mark:'10/10',name:'Điểm tuyệt đối',       desc:'Đúng hết một passage',              k:'perfect', n:1 },
    { id:'L1',   g:'Nghe',           mark:'L1',   name:'Bài nghe đầu tiên',    desc:'Làm xong bài Listening đầu tiên',        k:'listens', n:1 },
    { id:'L3',   g:'Nghe',           mark:'L3',   name:'Ba đề nghe',           desc:'Làm Listening của 3 tuần',          k:'listens', n:3 },
    { id:'L8',   g:'Nghe',           mark:'L8',   name:'Đôi tai bền bỉ',       desc:'Làm Listening của 8 tuần',          k:'listens', n:8 },
    { id:'Lfx',  g:'Nghe',           mark:'✎',    name:'Tự sửa đến cùng',      desc:'Nghe lại và chấm lần 2 xong một đề', k:'lfix',   n:1 },
    { id:'L30',  g:'Nghe',           mark:'30+',  name:'Tai thính',            desc:'Đạt từ 30/40 câu một đề Listening', k:'lbest',  n:30 },
    { id:'L35',  g:'Nghe',           mark:'35+',  name:'Tai siêu thính',       desc:'Đạt từ 35/40 câu một đề Listening', k:'lbest',  n:35 },
    { id:'D3',   g:'Nghe',           mark:'CT3',  name:'Chép chính tả',        desc:'Làm 3 phần nghe chép chính tả',     k:'dict',   n:3 },
    { id:'D9',   g:'Nghe',           mark:'CT9',  name:'Cây bút nghe giỏi',    desc:'Làm 9 phần nghe chép chính tả',     k:'dict',   n:9 },
    { id:'S1',   g:'Nói',            mark:'S1',   name:'Lần đầu cất tiếng',    desc:'Tự luyện Speaking của 1 tuần',         k:'speaks', n:1 },
    { id:'S3',   g:'Nói',            mark:'S3',   name:'Nói đều tay',          desc:'Tự luyện Speaking của 3 tuần',           k:'speaks', n:3 },
    { id:'S8',   g:'Nói',            mark:'S8',   name:'Tự tin cất lời',       desc:'Tự luyện Speaking của 8 tuần',           k:'speaks', n:8 },
    { id:'Sfb',  g:'Nói',            mark:'S5',   name:'Nói quen miệng',       desc:'Tự luyện Speaking của 5 tuần',      k:'speaks', n:5 }, /* mã cũ là huy hiệu nhận xét Speaking: ai có rồi vẫn giữ */
    { id:'v20',  g:'Ôn từ',          mark:'↻20',  name:'Ôn 20 lượt',           desc:'Ôn từ vựng tổng cộng 20 lượt',      k:'reviews', n:20 },
    { id:'v100', g:'Ôn từ',          mark:'↻100', name:'Ôn 100 lượt',          desc:'Ôn từ vựng tổng cộng 100 lượt',     k:'reviews', n:100 },
    { id:'v300', g:'Ôn từ',          mark:'↻300', name:'Ôn 300 lượt',          desc:'Ôn từ vựng tổng cộng 300 lượt',     k:'reviews', n:300 },
    { id:'v1k',  g:'Ôn từ',          mark:'↻1k',  name:'Nghìn lượt ôn',        desc:'Ôn từ vựng tổng cộng 1000 lượt',    k:'reviews', n:1000 },
    { id:'e1',   g:'Viết',           mark:'W1',   name:'Bài viết đầu tiên',    desc:'Viết xong bài Writing đầu tiên',          k:'essays', n:1 },
    { id:'e5',   g:'Viết',           mark:'W5',   name:'Năm bài viết',         desc:'Viết xong 5 bài Writing',                 k:'essays', n:5 },
    { id:'e10',  g:'Viết',           mark:'W10',  name:'Mười bài viết',        desc:'Viết xong 10 bài Writing',                k:'essays', n:10 },
    { id:'e20',  g:'Viết',           mark:'W20',  name:'Hai mươi bài viết',    desc:'Viết xong 20 bài Writing',                k:'essays', n:20 },
    { id:'e50',  g:'Viết',           mark:'W50',  name:'Cây bút bền bỉ',       desc:'Viết xong 50 bài Writing',                k:'essays', n:50 }
  ];
  var CHEERS = ['Chúc mừng em đã luôn cố gắng!', 'Cố gắng của em được đền đáp rồi!', 'Thầy tự hào về em lắm!', 'Leo thêm một bậc nữa rồi, giỏi quá!'];

  var stats = { days:0, best:0, cur:0, words:0, master:0, reads:0, fullTest:0, perfect:0, essays:0, listens:0, lfix:0, lbest:0, dict:0, speaks:0, spfb:0, reviews:0 };
  var ach = {}, days = [], ready = false, mode = 'none', db = null, myId = null, bookRef = null;
  var queue = [], showing = false, shown = {}, dirty = false;

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function dayOf(d){ return d.getFullYear() + '-' + p2(d.getMonth()+1) + '-' + p2(d.getDate()); }
  function today(){ return dayOf(new Date()); }
  function addDays(day, n){ var a = day.split('-'); return dayOf(new Date(+a[0], +a[1]-1, +a[2] + n)); }
  function fmtDay(day){ if(!day) return ''; var a = day.split('-'); return a[2] + '/' + a[1] + '/' + a[0]; }
  function streaks(list){
    var set = {}; list.forEach(function(d){ set[d] = 1; });
    var sorted = Object.keys(set).sort(), best = 0, run = 0, prev = null;
    sorted.forEach(function(d){ run = (prev && addDays(prev, 1) === d) ? run + 1 : 1; if(run > best) best = run; prev = d; });
    var cur = 0, t = today();
    if(!set[t]) t = addDays(t, -1);          // chưa vào hôm nay thì chuỗi vẫn giữ tới hôm qua
    while(set[t]){ cur++; t = addDays(t, -1); }
    return { best: best, cur: cur, total: sorted.length };
  }
  window.I8_STREAK = streaks;

  /* --- âm thanh chúc mừng (tự tạo, không cần file) --- */
  var actx = null, muted = false;
  try{ muted = localStorage.getItem('i8-mute') === '1'; }catch(e){}
  function canPlay(){ return !navigator.userActivation || navigator.userActivation.hasBeenActive; }
  function note(f, t, d, vol){
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + d + 0.05);
  }
  function chime(){
    if(muted) return;
    try{
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === 'suspended') actx.resume();
      var t = actx.currentTime + 0.03;
      [523.25, 659.25, 783.99, 1046.5].forEach(function(f, i){ note(f, t + i*0.11, 0.32); });
      note(1318.51, t + 0.48, 0.5, 0.18); note(1567.98, t + 0.6, 0.9, 0.2); note(783.99, t + 0.6, 0.9, 0.12);
    }catch(e){}
  }

  /* --- pháo giấy --- */
  function confetti(){
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = el('canvas', 'ach-confetti'); document.body.appendChild(cv);
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight, ctx = cv.getContext('2d');
    var cols = ['#F6B73C', '#0F766E', '#C2410C', '#4FD1C0', '#FFE14D', '#F08A4B'];
    var ps = []; for(var i=0;i<140;i++) ps.push({ x: W/2 + (Math.random()-.5)*120, y: H*0.35, vx: (Math.random()-.5)*14, vy: -Math.random()*13 - 4, s: 5 + Math.random()*6, r: Math.random()*6, vr: (Math.random()-.5)*0.3, c: cols[i % cols.length] });
    var t0 = performance.now();
    (function step(now){
      var k = (now - t0) / 2200;
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function(p){ p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s/2, -p.s/3, p.s, p.s*0.66); ctx.restore(); });
      if(k < 1) requestAnimationFrame(step); else cv.remove();
    })(t0);
  }

  /* --- huy hiệu (SVG) --- */
  function medal(b, on){
    var w = el('span', 'medal' + (on ? ' on' : ''));
    w.innerHTML = '<svg viewBox="0 0 64 74" aria-hidden="true"><path class="rb1" d="M18 2 L30 30 L22 34 L10 6 Z"/><path class="rb2" d="M46 2 L34 30 L42 34 L54 6 Z"/>' +
      '<circle class="md-o" cx="32" cy="46" r="25"/><circle class="md-i" cx="32" cy="46" r="19"/></svg>';
    var t = el('span', 'md-t', b.mark); if(b.mark.length >= 4) t.classList.add('sm');
    w.appendChild(t);
    return w;
  }

  /* --- bảng chúc mừng --- */
  var modal = el('div', 'ach-modal'); modal.hidden = true;
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'achTitle');
  modal.innerHTML = '<div class="ach-card"><div class="ach-k">Thành tựu mới!</div><div class="ach-medals"></div><h3 id="achTitle"></h3><p class="ach-desc"></p><p class="ach-cheer"></p><button type="button" class="ach-ok"></button></div>';
  document.body.appendChild(modal);
  var okBtn = modal.querySelector('.ach-ok'), armed = false;
  var isTeacher = false;
  function celebrate(){
    if(isTeacher){ queue.length = 0; return; }
    if(showing || !queue.length) return;
    showing = true;
    var batch = queue.splice(0, queue.length);
    var box = modal.querySelector('.ach-medals'); box.textContent = '';
    batch.slice(0, 6).forEach(function(b){ box.appendChild(medal(b, true)); });
    modal.querySelector('#achTitle').textContent = batch.length === 1 ? batch[0].name : 'Em vừa mở ' + batch.length + ' thành tựu!';
    modal.querySelector('.ach-desc').textContent = batch.length === 1 ? batch[0].desc : batch.map(function(b){ return b.name; }).slice(0, 6).join(' · ');
    modal.querySelector('.ach-cheer').textContent = CHEERS[Math.floor(Math.random()*CHEERS.length)];
    modal.hidden = false;
    if(canPlay()){ armed = false; okBtn.textContent = 'Tuyệt vời!'; chime(); confetti(); }
    else { armed = true; okBtn.textContent = 'Nhận thành tựu'; }
    try{ okBtn.focus(); }catch(e){}
  }
  okBtn.addEventListener('click', function(){
    if(armed){ armed = false; okBtn.textContent = 'Tuyệt vời!'; chime(); confetti(); return; }
    modal.hidden = true; showing = false;
    if(queue.length) setTimeout(celebrate, 300);
  });
  modal.addEventListener('keydown', function(ev){ if(ev.key === 'Escape'){ armed = false; okBtn.click(); } });

  /* --- lưu --- */
  var saving = Promise.resolve();
  var DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  /* Gộp ngày: chỉ cộng thêm, không bao giờ bỏ ngày nào (hợp của 2 danh sách, sắp xếp tăng dần) */
  function unionDays(a, b){ var set = {}; (a || []).concat(b || []).forEach(function(d){ if(typeof d === 'string' && DAY_RE.test(d)) set[d] = 1; }); return Object.keys(set).sort(); }
  /* Gộp thành tựu: giữ ngày đạt sớm nhất của mỗi huy hiệu */
  function unionAch(a, b){ var o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(function(k){ if(!o[k] || (b[k] && b[k] < o[k])) o[k] = b[k]; }); return o; }
  function persist(){
    if(mode === 'db'){
      /* Đọc bản trên máy chủ rồi GỘP trước khi ghi: nhiều tab/máy cùng mở (tab cũ để qua đêm trên laptop, hôm sau học trên điện thoại)
         trước đây tab cũ ghi đè danh sách ngày của nó lên → mất ngày học ở máy kia → mất chuỗi. Giờ chỉ cộng thêm, không xoá. */
      saving = saving.then(function(){
        return Promise.resolve(bookRef.get()).then(function(snap){
          var x = (snap && typeof snap.data === 'function' ? snap.data() : null) || {};
          days = unionDays(x.days, days); ach = unionAch(x.ach, ach);
          var data = { days: days.slice(-400), ach: ach };
          var ex = snap ? (typeof snap.exists === 'function' ? snap.exists() : snap.exists) : true;
          var mk = function(){ return bookRef.set(Object.assign({ joined: new Date().toISOString() }, data)); };
          if(ex === false) return mk();
          return bookRef.update(data).catch(function(){ dirty = true; });   /* ghi lỗi: thử lại sau 1 phút, không bao giờ set() đè cả hồ sơ */
        }, function(){ /* đọc lỗi: KHÔNG ghi, để lần sau thử lại */ dirty = true; });
      }).then(function(){ try{ evaluate(); }catch(e){} }).catch(function(){ dirty = true; });
    } else {
      var data = { days: days.slice(-400), ach: ach };
      try{ localStorage.setItem('i8-days', JSON.stringify(data.days)); localStorage.setItem('i8-ach', JSON.stringify(ach)); }catch(e){}
    }
  }

  /* --- xét thành tựu --- */
  function evaluate(){
    if(!ready) return;
    var s = streaks(days);
    stats.days = s.total; stats.best = s.best; stats.cur = s.cur;
    var fresh = [];
    BADGES.forEach(function(b){ if(!ach[b.id] && !shown[b.id] && stats[b.k] >= b.n){ ach[b.id] = today(); shown[b.id] = 1; fresh.push(b); } });
    if(fresh.length){ persist(); queue = queue.concat(fresh); celebrate(); try{ window.dispatchEvent(new Event('i8:ach')); }catch(e){} }
    render();
  }
  function onStats(d){
    Object.keys(d).forEach(function(k){ if(typeof d[k] === 'number' && k in stats) stats[k] = Math.max(k === 'words' || k === 'master' ? 0 : stats[k], d[k]); });
    evaluate();
  }
  window.addEventListener('i8:stats', function(ev){ onStats(ev.detail || {}); });
  if(window.I8_STATS) onStats(window.I8_STATS);

  /* --- tab Thành tựu --- */
  try{ window.CLS_AUTH.then(function(a){ if(!a.isOwner) return; isTeacher = true; queue.length = 0; modal.hidden = true; showing = false; var c = document.getElementById('streakChip'); if(c) c.hidden = true; }); }catch(e){}
  var list = document.getElementById('achList'), tabCnt = document.getElementById('achCnt'), chip = document.getElementById('streakChip');
  var muteBtn = document.getElementById('achMute'), testBtn = document.getElementById('achTest');
  function render(){
    var s = streaks(days);
    document.getElementById('achCur').textContent = s.cur;
    var goals = [3, 7, 14, 30, 60, 100], goal = goals.filter(function(g){ return g > s.cur; })[0] || (Math.floor(s.cur / 100) + 1) * 100;
    var C = 2 * Math.PI * 70, ring = document.getElementById('achRing');
    ring.style.strokeDasharray = C.toFixed(1); ring.style.strokeDashoffset = (C * (1 - Math.min(1, s.cur / goal))).toFixed(1);
    document.getElementById('achGoal').textContent = 'Mục tiêu tiếp theo: ' + goal + ' ngày';
    document.getElementById('achBest').textContent = s.best;
    document.getElementById('achDays').textContent = s.total;
    var strip = document.getElementById('achStrip'); strip.textContent = '';
    var set = {}; days.forEach(function(d){ set[d] = 1; });
    for(var i=13;i>=0;i--){
      var d = addDays(today(), -i), c = el('span', 'sd' + (set[d] ? ' on' : '') + (i === 0 ? ' today' : ''));
      c.title = fmtDay(d) + (set[d] ? ': có vào học' : ': chưa vào');
      c.appendChild(el('i', null, d.split('-')[2]));
      strip.appendChild(c);
    }
    var got = BADGES.filter(function(b){ return ach[b.id]; }).length;
    tabCnt.textContent = got + '/' + BADGES.length;
    chip.hidden = isTeacher || !s.cur; chip.textContent = 'Chuỗi ' + s.cur + ' ngày';
    list.textContent = '';
    var groups = [];
    BADGES.forEach(function(b){ if(groups.indexOf(b.g) < 0) groups.push(b.g); });
    groups.forEach(function(g){
      var sec = el('div', 'ach-group');
      sec.appendChild(el('div', 'nb-week-title', g));
      var grid = el('div', 'ach-grid');
      BADGES.filter(function(b){ return b.g === g; }).forEach(function(b){
        var on = !!ach[b.id], card = el('div', 'ach-item' + (on ? ' on' : ''));
        card.appendChild(medal(b, on));
        var tx = el('div', 'ach-tx');
        tx.appendChild(el('b', null, b.name));
        tx.appendChild(el('span', null, b.desc));
        if(on) tx.appendChild(el('span', 'ach-when', 'Đạt ngày ' + fmtDay(ach[b.id])));
        else {
          var have = Math.min(stats[b.k] || 0, b.n);
          var bar = el('span', 'ach-bar'), fill = el('i'); fill.style.width = (have / b.n * 100) + '%'; bar.appendChild(fill);
          tx.appendChild(bar);
          tx.appendChild(el('span', 'ach-when', have + '/' + b.n));
        }
        card.appendChild(tx);
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      list.appendChild(sec);
    });
  }
  function syncMute(){ muteBtn.textContent = muted ? 'Âm thanh: Tắt' : 'Âm thanh: Bật'; muteBtn.setAttribute('aria-pressed', muted ? 'false' : 'true'); }
  muteBtn.addEventListener('click', function(){ muted = !muted; try{ localStorage.setItem('i8-mute', muted ? '1' : '0'); }catch(e){} syncMute(); });
  testBtn.addEventListener('click', function(){ var m = muted; muted = false; chime(); muted = m; confetti(); });
  syncMute();
  render();

  /* --- khởi động: nạp chuỗi ngày + thành tựu đã có, ghi nhận hôm nay --- */
  function start(){
    if(days.indexOf(today()) < 0){ days.push(today()); persist(); }
    ready = true; evaluate();
    setInterval(function(){ if(days.indexOf(today()) < 0 || dirty){ dirty = false; if(days.indexOf(today()) < 0) days.push(today()); persist(); evaluate(); } }, 60000);
    /* quay lại tab (tab để lâu, máy ngủ dậy): lấy ngày mới nhất từ máy chủ và ghi nhận hôm nay */
    document.addEventListener('visibilitychange', function(){ if(document.visibilityState === 'visible'){ if(days.indexOf(today()) < 0) days.push(today()); if(mode === 'db') persist(); evaluate(); } });
  }
  window.CLS_AUTH.then(function(a){
    if(a.db && a.myId && a.canWrite){
      mode = 'db'; db = a.db; myId = a.myId; bookRef = db.collection('books').doc(myId);
      /* Đọc không được thì TUYỆT ĐỐI không ghi: trước đây lỗi đọc làm danh sách ngày bị ghi đè chỉ còn hôm nay → mất chuỗi. Thử lại vài lần, không được thì để nguyên dữ liệu trên máy chủ. */
      var tries = 0;
      (function load(){
        Promise.resolve(bookRef.get()).then(function(s){
          var x = (s && typeof s.data === 'function' ? s.data() : null) || {};
          days = Array.isArray(x.days) ? x.days.filter(function(d){ return /^\d{4}-\d{2}-\d{2}$/.test(d); }) : [];
          ach = (x.ach && typeof x.ach === 'object' && !Array.isArray(x.ach)) ? Object.assign({}, x.ach) : {};
          start();
        }, function(){
          if(++tries < 5){ setTimeout(load, 1500 * tries); }
          /* hết lượt thử: không start() → không ghi gì, chuỗi trên máy chủ giữ nguyên */
        });
      })();
    } else {
      mode = 'local';
      try{ days = JSON.parse(localStorage.getItem('i8-days') || '[]'); if(!Array.isArray(days)) days = []; }catch(e){ days = []; }
      try{ ach = JSON.parse(localStorage.getItem('i8-ach') || '{}') || {}; }catch(e){ ach = {}; }
      start();
    }
  });
  window.I8_BADGE_COUNT = BADGES.length;
  /* cầu nối chỉ đọc cho Đại sảnh thành tích: dùng đúng định nghĩa và trạng thái của tab Thành tựu */
  window.I8_ACH = { badges: function(){ return BADGES; }, mine: function(){ return { ach: Object.assign({}, ach), stats: Object.assign({}, stats), ready: ready }; }, ids: function(){ return Object.keys(ach); }, medal: medal };
})();
