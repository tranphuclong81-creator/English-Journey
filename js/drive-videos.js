/* Video chữa bài / bài giảng: thay video nhúng bằng link Google Drive (học sinh bấm mở tab mới).
   - Reading Week 4: dưới banner "Làm bài kiểm tra" → "Sửa bài Passage 3".
   - Writing Task 1: đầu phần Writing của Week 3 và Week 4.
   Theo dõi để thầy biết em có mở không: books/<uid>/vlog/<id> = { opens, secs (ước lượng thời gian em rời trang rồi quay lại), est:true, mode:'link' }.
   Tính cả khi em bấm link ở Resources. Hiện trong My Class (qua window.I8_VIDEOS). */
(function(){
  var READ = 'https://drive.google.com/drive/folders/1SoscXKsv_JD1IA-qFy68YtaOVPhamYLC?usp=sharing';
  var WRIT = 'https://drive.google.com/drive/folders/1sxwd7Qcw5k_V3cm6EHuqeZ8gULPchdVV?usp=sharing';
  var LINE = 'https://drive.google.com/file/d/1E3VdaZ_eLjtN2AUjlY0LXDx0KY2H-e6o/view?usp=sharing';

  var TRK = [
    { id: 'd-read-p3', label: 'Reading · Cam 15 Test 1 · Sửa Passage 3 (Drive)', url: READ, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-t1', label: 'Writing Task 1 · Video bài giảng (Drive)', url: WRIT, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-rescue-1', label: 'Writing Task 2 · Cứu bài · Mở bài + Thân bài 1 (Drive)', url: 'https://drive.google.com/file/d/1ZbpicOTRrZO0Z9Tp0hNeAwCiHziJyTsw/view?usp=drive_link', S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-coh', label: 'Writing Task 2 · Coherence · Basic → Advanced (Drive)', url: 'https://drive.google.com/file/d/1ZBZkCFgVzE2tIjrAS1QewwMxsIMjxJRQ/view?usp=drive_link', S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-line', label: 'Writing Task 1 · Line graph · Video bài giảng (Drive)', url: LINE, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] }
  ];
  window.I8_VIDEOS = window.I8_VIDEOS || [];
  TRK.forEach(function(T){ if(!window.I8_VIDEOS.some(function(x){ return x.id === T.id; })) window.I8_VIDEOS.push({ id: T.id, label: T.label, file: '', dur: 0 }); });
  function minTxt(x){ x = Math.round(x || 0); if(x < 60) return x + ' giây'; var m = Math.floor(x / 60), r = x % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }
  var db = null, myId = null;
  function paint(T){
    T.labels.forEach(function(e){
      if(!T.S.opens){ e.hidden = true; return; }
      e.hidden = false; e.textContent = '✔ Em đã mở video ' + T.S.opens + ' lần' + (T.S.secs >= 15 ? ', xem khoảng ' + minTxt(T.S.secs) : '') + '.';
    });
  }
  function save(T){
    if(!db || !myId){ T.dirty = true; return; } T.dirty = false; var S = T.S;
    var d = { vid: T.id, label: T.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: true, mode: 'link', dur: 0, m: {} };
    S.first = d.first;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(T.id).set(d)).catch(function(){ T.dirty = true; }); }catch(e){ T.dirty = true; }
  }
  function trackOf(a){ var h = a && a.getAttribute && a.getAttribute('href'); for(var i = 0; i < TRK.length; i++) if(h === TRK[i].url) return TRK[i]; return null; }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null, T = trackOf(a); if(!T) return;
    T.S.opens++; T.pend = Date.now(); if(!T.S.first) T.S.first = new Date().toISOString(); paint(T); save(T);
  }, true);
  function back(){
    TRK.forEach(function(T){
      if(!T.pend) return; var away = (Date.now() - T.pend) / 1000; T.pend = 0;
      if(away < 15) return;
      T.S.secs += Math.min(away, 2 * 3600); paint(T); save(T);
    });
  }
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) back(); });
  window.addEventListener('focus', back);
  setInterval(function(){ TRK.forEach(function(T){ if(T.dirty) save(T); }); }, 15000);
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    db = a.db; myId = a.myId;
    TRK.forEach(function(T){
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(T.id).get()).then(function(snap){
        var x = snap && snap.data && snap.data(); if(x){ T.S.secs = Math.max(T.S.secs, +x.secs || 0); T.S.opens = Math.max(T.S.opens, +x.opens || 0); T.S.first = T.S.first || String(x.first || ''); paint(T); }
        if(T.dirty) save(T);
      }, function(){}); }catch(e){}
    });
  }, function(){});

  /* Hook 30 giây của Passage 3: xem ngay trong thẻ, đo từng giây (mode 'file'). */
  var HK = { id: 'hook-cam15t1p3', label: 'Hook · Cam 15 Test 1 · Passage 3 (30 giây)', file: 'video/hook-cam15t1p3.mp4', poster: 'img/hook-cam15t1p3.jpg', dur: 30, S: { secs: 0, opens: 0, first: '' }, dirty: false, stats: [] };
  if(!window.I8_VIDEOS.some(function(x){ return x.id === HK.id; })) window.I8_VIDEOS.push({ id: HK.id, label: HK.label, file: HK.file, dur: HK.dur });
  function hkPaint(){ HK.stats.forEach(function(e){ if(HK.S.secs >= 3){ e.hidden = false; e.textContent = '✔ Em đã xem hook ' + minTxt(Math.min(HK.S.secs, 9999)) + ' (video 30 giây).'; } }); }
  function hkSave(){
    if(!db || !myId){ HK.dirty = true; return; } HK.dirty = false; var S = HK.S;
    var d = { vid: HK.id, hook: true, label: HK.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: false, mode: 'file', dur: HK.dur, m: { '0': Math.round(Math.min(S.secs, 60)) } };
    S.first = d.first;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(HK.id).set(d)).catch(function(){ HK.dirty = true; }); }catch(e){ HK.dirty = true; }
  }
  window.addEventListener('pagehide', function(){ if(HK.dirty) hkSave(); });
  document.addEventListener('visibilitychange', function(){ if(document.hidden && HK.dirty) hkSave(); });
  setInterval(function(){ if(HK.dirty) hkSave(); }, 20000);
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    try{ Promise.resolve(a.db.collection('books/' + a.myId + '/vlog').doc(HK.id).get()).then(function(snap){
      var x = snap && snap.data && snap.data(); if(x){ HK.S.secs = Math.max(HK.S.secs, +x.secs || 0); HK.S.opens = Math.max(HK.S.opens, +x.opens || 0); HK.S.first = HK.S.first || String(x.first || ''); hkPaint(); }
      if(HK.dirty) hkSave();
    }, function(){}); }catch(e){}
  }, function(){});
  var st = document.createElement('style');
  st.textContent = '.dv-card{position:relative;display:block;overflow:hidden;margin:0 0 18px;padding:20px 20px 18px;border-radius:20px;color:#fff;text-decoration:none;background:linear-gradient(125deg,#4c1d95,#7c3aed 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(124,58,237,.35);animation:dvBg 9s ease-in-out infinite;transition:transform .2s,box-shadow .2s}.dv-card.alt{background:linear-gradient(125deg,#c2410c,#ea580c 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(234,88,12,.35)}.dv-card:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(0,0,0,.28)}.dv-card:focus-visible{outline:3px solid #fde047;outline-offset:3px}.dv-k{font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.9;margin:0 0 6px}.dv-h{font-size:24px;font-weight:900;line-height:1.25;margin:0 0 6px}.dv-h mark{background:#fde047;color:#3b0764;padding:0 7px;border-radius:6px}.dv-s{font-size:14px;font-weight:600;line-height:1.45;opacity:.95;margin:0 0 14px}.dv-b{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;background:#fff;color:#4c1d95;font-weight:900;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:dvPulse 1.8s ease-in-out infinite}.dv-card.alt .dv-b{color:#9a3412}.dv-b svg{width:22px;height:22px}.dv-stage{position:relative;display:block;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:1280/592;cursor:pointer;margin:0 0 14px;box-shadow:0 6px 20px rgba(0,0,0,.35)}.dv-stage video{display:block;width:100%;height:100%;background:#000}.dv-poster{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s,filter .3s}.dv-stage:not(.on):hover .dv-poster{transform:scale(1.03);filter:brightness(.92)}.dv-stage.on{cursor:default}.dv-play{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.95);color:#7c3aed;box-shadow:0 4px 18px rgba(0,0,0,.4);animation:dvPulse 1.8s ease-in-out infinite}.dv-play svg{width:34px;height:34px;margin-left:4px}.dv-tag{position:absolute;left:12px;bottom:12px;padding:5px 12px;border-radius:99px;background:rgba(0,0,0,.65);font-size:13px;font-weight:800}a.dv-b{text-decoration:none}.dv-st{margin-top:12px;font-size:14px;font-weight:700;padding:7px 12px;border-radius:10px;background:rgba(255,255,255,.2);display:inline-block}.dv-st[hidden]{display:none}.dv-spark{position:absolute;width:9px;height:9px;border-radius:50%;background:#fde047;opacity:0;animation:dvSp 3s ease-in-out infinite}.dv-spark.a{top:16px;right:22%}.dv-spark.b{top:44px;right:8%;animation-delay:1s}.dv-spark.c{top:22px;right:40%;animation-delay:2s}@keyframes dvBg{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}@keyframes dvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}@keyframes dvSp{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2)}}.dv-pill{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;background:#7c3aed;color:#fff;vertical-align:middle}@media (max-width:520px){.dv-h{font-size:19px}.dv-card{padding:16px 14px}}@media (prefers-reduced-motion:reduce){.dv-card,.dv-b,.dv-spark,.dv-play{animation:none}}';
  document.head.appendChild(st);
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function card(o){
    var a = document.createElement('a'); a.className = 'dv-card' + (o.alt ? ' alt' : ''); a.href = o.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', o.aria);
    a.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + o.k + '</p><p class="dv-h">' + o.h + '</p><p class="dv-s">' + o.s + '</p><span class="dv-b">' + PLAY + ' ' + o.b + '</span><div class="dv-st" hidden></div>';
    var T = trackOf(a); if(T){ var e2 = a.querySelector('.dv-st'); T.labels.push(e2); paint(T); }
    return a;
  }

  function readCard(){
    var c = document.createElement('div'); c.className = 'dv-card';
    c.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + RC.k + '</p><p class="dv-h">' + RC.h + '</p><p class="dv-s">' + RC.s + '</p>' +
      '<div class="dv-stage" role="button" tabindex="0" aria-label="Xem hook 30 giây của Passage 3"><img class="dv-poster" src="' + HK.poster + '" alt="Hook Passage 3: We are all explorers" loading="lazy"><span class="dv-play">' + PLAY + '</span><span class="dv-tag">▶ Hook 30 giây · bấm xem thử</span></div>' +
      '<a class="dv-b" href="' + RC.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + RC.aria + '">' + PLAY + ' ' + RC.b + '</a><div class="dv-st" hidden></div><div class="dv-st" hidden></div>';
    var sts = c.querySelectorAll('.dv-st'), stage = c.querySelector('.dv-stage'), a = c.querySelector('a.dv-b'), vid = null, last = null;
    var T = trackOf(a); if(T){ T.labels.push(sts[0]); paint(T); }
    HK.stats.push(sts[1]); hkPaint();
    function start(){
      if(vid) return; HK.S.opens++; if(!HK.S.first) HK.S.first = new Date().toISOString();
      vid = document.createElement('video'); vid.src = HK.file; vid.controls = true; vid.playsInline = true; vid.preload = 'auto'; vid.setAttribute('playsinline', ''); vid.poster = HK.poster;
      stage.classList.add('on'); stage.textContent = ''; stage.appendChild(vid);
      vid.addEventListener('timeupdate', function(){ var t = vid.currentTime; if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ HK.S.secs += d; HK.dirty = true; } } last = t; });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ hkPaint(); hkSave(); }); });
      var p; try{ p = vid.play(); }catch(e){} if(p && p.catch) p.catch(function(){});
      hkSave();
    }
    stage.addEventListener('click', start);
    stage.addEventListener('keydown', function(e){ if(!vid && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); start(); } });
    return c;
  }
  var RC = { url: READ, k: '🎬 VIDEO CHỮA BÀI · CAMBRIDGE 15 · TEST 1', h: 'Sửa bài <mark>Passage 3</mark>', s: 'Xem hook 30 giây trước, rồi bấm nút bên dưới để xem video chữa đầy đủ trên Google Drive. Làm bài kiểm tra xong thì xem để hiểu vì sao đúng, vì sao sai.', b: 'Bấm vào đây xem video chữa', aria: 'Mở video sửa bài Passage 3 trên Google Drive (tab mới)' };
  var WC = { url: WRIT, alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1', h: 'Video gốc <mark>Writing Task 1</mark>', s: 'Cách viết Mở bài, Overview và Topic Sentence cho Body. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video', aria: 'Mở video Writing Task 1 trên Google Drive (tab mới)' };
  var LC = { url: LINE, alt: false, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1 · LINE GRAPH', h: 'Bài giảng <mark>Line graph</mark>', s: 'Xem video để biết cách viết bài Task 1 dạng Line graph, rồi sang Luyện tập làm 5 bài Line graph nhé. Bấm vào để mở video trên Google Drive.', b: 'Bấm vào đây xem video Line graph', aria: 'Mở video Writing Task 1 Line graph trên Google Drive (tab mới)' };
  var CC = { url: 'https://drive.google.com/file/d/1ZBZkCFgVzE2tIjrAS1QewwMxsIMjxJRQ/view?usp=drive_link', alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 2', h: 'Coherence <mark>Basic → Advanced</mark>', s: 'Cách viết mạch lạc, các câu nối với nhau tự nhiên. Xem trước khi viết Task 2. Bấm vào để mở video trên Google Drive. Nguồn: Mountain IELTS.', b: 'Bấm vào đây xem video', aria: 'Mở video Coherence Basic Advanced trên Google Drive (tab mới)' };
  function mount(){
    var w = document.getElementById('week4');
    if(w && !w.querySelector('.dv-read')){ var row = w.querySelector('.w4t-row'); if(row){ var c = readCard(); c.classList.add('dv-read'); row.parentNode.insertBefore(c, row.nextSibling); } }
    var h4 = document.getElementById('w4t2video'); if(h4 && !h4.querySelector('.dv-card')){ var c4 = card(CC); c4.classList.add('dv-coh'); h4.appendChild(c4); }
    ['sk-w3writing', 'sk-w4writing', 'sk-w5writing'].forEach(function(id){
      var sk = document.getElementById(id); if(!sk || sk.querySelector('.dv-writ')) return;
      var body = sk.querySelector('.sk-body'); if(!body) return;
      var guide = body.querySelector('.sk-guide'), c = card(id === 'sk-w5writing' ? LC : WC); c.classList.add('dv-writ');
      if(guide) guide.parentNode.insertBefore(c, guide.nextSibling); else body.insertBefore(c, body.firstChild);
      var sum = sk.querySelector('summary .sk-name'); if(sum && !sum.querySelector('.dv-pill')){ var p = document.createElement('span'); p.className = 'dv-pill'; p.textContent = '🎬 Video'; sum.appendChild(p); }
    });
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  var tries = 0, iv = setInterval(function(){ mount(); if(++tries > 20) clearInterval(iv); }, 500);
})();
