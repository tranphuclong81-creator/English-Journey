/* Video chữa bài / bài giảng: thay video nhúng bằng link Google Drive (học sinh bấm mở tab mới).
   - Reading Week 4: dưới banner "Làm bài kiểm tra" → "Sửa bài Passage 3".
   - Writing Task 1: đầu phần Writing của Week 3 và Week 4.
   Theo dõi để thầy biết em có mở không: books/<uid>/vlog/<id> = { opens, secs (ước lượng thời gian em rời trang rồi quay lại), est:true, mode:'link' }.
   Tính cả khi em bấm link ở Resources. Hiện trong My Class (qua window.I8_VIDEOS). */
(function(){
  var READ = 'https://drive.google.com/drive/folders/1SoscXKsv_JD1IA-qFy68YtaOVPhamYLC?usp=sharing';
  var WRIT = 'https://drive.google.com/drive/folders/1sxwd7Qcw5k_V3cm6EHuqeZ8gULPchdVV?usp=sharing';

  var TRK = [
    { id: 'd-read-p3', label: 'Reading · Cam 15 Test 1 · Sửa Passage 3 (Drive)', url: READ, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-t1', label: 'Writing Task 1 · Video bài giảng (Drive)', url: WRIT, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] }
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
  var st = document.createElement('style');
  st.textContent = '.dv-card{position:relative;display:block;overflow:hidden;margin:0 0 18px;padding:20px 20px 18px;border-radius:20px;color:#fff;text-decoration:none;background:linear-gradient(125deg,#4c1d95,#7c3aed 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(124,58,237,.35);animation:dvBg 9s ease-in-out infinite;transition:transform .2s,box-shadow .2s}.dv-card.alt{background:linear-gradient(125deg,#c2410c,#ea580c 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(234,88,12,.35)}.dv-card:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(0,0,0,.28)}.dv-card:focus-visible{outline:3px solid #fde047;outline-offset:3px}.dv-k{font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.9;margin:0 0 6px}.dv-h{font-size:24px;font-weight:900;line-height:1.25;margin:0 0 6px}.dv-h mark{background:#fde047;color:#3b0764;padding:0 7px;border-radius:6px}.dv-s{font-size:14px;font-weight:600;line-height:1.45;opacity:.95;margin:0 0 14px}.dv-b{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;background:#fff;color:#4c1d95;font-weight:900;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:dvPulse 1.8s ease-in-out infinite}.dv-card.alt .dv-b{color:#9a3412}.dv-b svg{width:22px;height:22px}.dv-st{margin-top:12px;font-size:14px;font-weight:700;padding:7px 12px;border-radius:10px;background:rgba(255,255,255,.2);display:inline-block}.dv-st[hidden]{display:none}.dv-spark{position:absolute;width:9px;height:9px;border-radius:50%;background:#fde047;opacity:0;animation:dvSp 3s ease-in-out infinite}.dv-spark.a{top:16px;right:22%}.dv-spark.b{top:44px;right:8%;animation-delay:1s}.dv-spark.c{top:22px;right:40%;animation-delay:2s}@keyframes dvBg{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}@keyframes dvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}@keyframes dvSp{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2)}}.dv-pill{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;background:#7c3aed;color:#fff;vertical-align:middle}@media (max-width:520px){.dv-h{font-size:19px}.dv-card{padding:16px 14px}}@media (prefers-reduced-motion:reduce){.dv-card,.dv-b,.dv-spark{animation:none}}';
  document.head.appendChild(st);
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function card(o){
    var a = document.createElement('a'); a.className = 'dv-card' + (o.alt ? ' alt' : ''); a.href = o.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', o.aria);
    a.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + o.k + '</p><p class="dv-h">' + o.h + '</p><p class="dv-s">' + o.s + '</p><span class="dv-b">' + PLAY + ' ' + o.b + '</span><div class="dv-st" hidden></div>';
    var T = trackOf(a); if(T){ var e2 = a.querySelector('.dv-st'); T.labels.push(e2); paint(T); }
    return a;
  }
  var RC = { url: READ, k: '🎬 VIDEO CHỮA BÀI · CAMBRIDGE 15 · TEST 1', h: 'Sửa bài <mark>Passage 3</mark>', s: 'Làm bài kiểm tra xong thì xem video để hiểu vì sao đúng, vì sao sai. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video chữa', aria: 'Mở video sửa bài Passage 3 trên Google Drive (tab mới)' };
  var WC = { url: WRIT, alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1', h: 'Video gốc <mark>Writing Task 1</mark>', s: 'Cách viết Mở bài, Overview và Topic Sentence cho Body. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video', aria: 'Mở video Writing Task 1 trên Google Drive (tab mới)' };
  function mount(){
    var w = document.getElementById('week4');
    if(w && !w.querySelector('.dv-read')){ var row = w.querySelector('.w4t-row'); if(row){ var c = card(RC); c.classList.add('dv-read'); row.parentNode.insertBefore(c, row.nextSibling); } }
    ['sk-w3writing', 'sk-w4writing'].forEach(function(id){
      var sk = document.getElementById(id); if(!sk || sk.querySelector('.dv-writ')) return;
      var body = sk.querySelector('.sk-body'); if(!body) return;
      var guide = body.querySelector('.sk-guide'), c = card(WC); c.classList.add('dv-writ');
      if(guide) guide.parentNode.insertBefore(c, guide.nextSibling); else body.insertBefore(c, body.firstChild);
      var sum = sk.querySelector('summary .sk-name'); if(sum && !sum.querySelector('.dv-pill')){ var p = document.createElement('span'); p.className = 'dv-pill'; p.textContent = '🎬 Video'; sum.appendChild(p); }
    });
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  var tries = 0, iv = setInterval(function(){ mount(); if(++tries > 20) clearInterval(iv); }, 500);
})();
