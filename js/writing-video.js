/* ---------- Video bài giảng Writing Process: (1) Mở bài & Overview, (2) Topic Sentence dạng advanced cho Body ----------
   Hiện ở đầu phần Writing của Tuần 3 và Tuần 4, xem ngay trong trang (không mở tab mới).
   Mỗi video một bản ghi, dùng chung cho cả 2 tuần: books/<uid>/vlog/<id> = { secs, opens, mode:'file', m: { "phút": giây xem } }
   Thêm vào window.I8_VIDEOS để My Class hiện ai đã xem, xem bao lâu và số em xem từng phút. */
(function(){
  var VIDS = [
    { id: 'w-intro-ov', n: 1, alt: true, label: 'Writing · Mở bài & Overview (Process)', file: 'video/writing-intro-overview.mp4', poster: 'img/writing-intro-overview.jpg', dur: 256,
      kick: 'VIDEO 1 · WRITING TASK 1 · PROCESS', h: 'Cách viết <mark>Mở bài</mark> và <mark>Overview</mark> cho Process', s: 'Mở bài &amp; Overview · 4 phút · bấm vào là xem ngay ở đây, không cần mở tab mới', tag: '▶ Xem ngay · 4:16' },
    { id: 'w-topic-adv', n: 2, label: 'Writing · Topic Sentence advanced (Body 1 & 2)', file: 'video/writing-topic-sentence.mp4', poster: 'img/writing-topic-sentence.jpg', dur: 384,
      kick: 'VIDEO 2 · WRITING TASK 1 · PROCESS', h: 'Làm sao để viết <mark>Topic Sentence</mark> dạng advanced cho Body?', s: 'Body 1 &amp; Body 2 · 6 phút · bấm vào là xem ngay ở đây, không cần mở tab mới', tag: '▶ Xem ngay · 6:24' }
  ];
  var SECS = ['sk-w3writing', 'sk-w4writing'];
  window.I8_VIDEOS = window.I8_VIDEOS || [];
  VIDS.forEach(function(V){ if(!window.I8_VIDEOS.some(function(x){ return x.id === V.id; })) window.I8_VIDEOS.push({ id: V.id, label: V.label, file: V.file, dur: V.dur }); });

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function minTxt(s){ s = Math.round(s || 0); if(s < 60) return s + ' giây'; var m = Math.floor(s / 60), r = s % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }

  var db = null, myId = null, allVids = [], TR = [];
  VIDS.forEach(function(V){
    var T = { V: V, S: { secs: 0, m: {}, opens: 0, first: '' }, dirty: false, stats: [] };
    T.save = function(){
      if(!db || !myId) return; T.dirty = false; var S = T.S;
      var m = {}; Object.keys(S.m).forEach(function(k){ m[k] = Math.round(S.m[k]); });
      var d = { vid: V.id, label: V.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: false, mode: 'file', dur: V.dur, m: m };
      S.first = d.first;
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(V.id).set(d)).catch(function(){ T.dirty = true; }); }catch(e){ T.dirty = true; }
    };
    T.stat = function(){ T.stats.forEach(function(st){ if(T.S.secs >= 5){ st.hidden = false; st.textContent = '✔ Em đã xem ' + minTxt(T.S.secs) + ' / ' + minTxt(V.dur) + ' video này.'; } }); };
    TR.push(T);
  });

  function makeCard(T){
    var V = T.V, S = T.S;
    var card = el('div', 'wv-card' + (V.alt ? ' alt' : ''));
    card.innerHTML =
      '<span class="wv-spark a"></span><span class="wv-spark b"></span><span class="wv-spark c"></span>' +
      '<div class="wv-kick"></div><div class="wv-h"></div><div class="wv-s"></div>' +
      '<div class="wv-stage" role="button" tabindex="0">' +
        '<img class="wv-poster" alt="" loading="lazy">' +
        '<span class="wv-play"><i></i><i></i><b>' + PLAY + '</b></span>' +
        '<span class="wv-tag"></span>' +
      '</div>' +
      '<div class="wv-stat" hidden></div>';
    card.querySelector('.wv-kick').textContent = V.kick; card.querySelector('.wv-h').innerHTML = V.h; card.querySelector('.wv-s').innerHTML = V.s;
    card.querySelector('.wv-tag').textContent = V.tag; card.querySelector('.wv-poster').src = V.poster;
    var stage = card.querySelector('.wv-stage'), st = card.querySelector('.wv-stat');
    stage.setAttribute('aria-label', 'Xem video: ' + V.label);
    T.stats.push(st);

    var vid = null, last = null;
    function start(){
      if(vid){ try{ vid.play(); }catch(e){} return; }
      S.opens++; T.dirty = true;
      stage.classList.add('on'); stage.removeAttribute('role'); stage.removeAttribute('tabindex'); stage.textContent = '';
      vid = document.createElement('video'); vid.controls = true; vid.playsInline = true; vid.preload = 'auto'; vid.poster = V.poster; vid.src = V.file;
      stage.appendChild(vid); allVids.push(vid);
      vid.addEventListener('timeupdate', function(){
        var t = vid.currentTime;
        if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ var k = String(Math.floor(last / 60)); S.m[k] = (S.m[k] || 0) + d; S.secs += d; T.dirty = true; } }
        last = t;
      });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      vid.addEventListener('play', function(){ allVids.forEach(function(o){ if(o !== vid) try{ o.pause(); }catch(e){} }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ T.stat(); T.save(); }); });
      var p; try{ p = vid.play(); }catch(e){} if(p && p.catch) p.catch(function(){});
      T.save();
    }
    stage.addEventListener('click', function(){ if(!vid) start(); });
    stage.addEventListener('keydown', function(e){ if(!vid && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); start(); } });
    return card;
  }

  SECS.forEach(function(skId){
    var sk = document.getElementById(skId); if(!sk) return;
    var body = sk.querySelector('.sk-body'); if(!body) return;
    var guide = body.querySelector('.sk-guide');
    var sum = sk.querySelector('summary .sk-name');
    if(sum && !sk.querySelector('.wv-pill')){ var pill = el('span', 'wv-pill', '🎬 ' + VIDS.length + ' video mới'); sum.appendChild(pill); }
    var anchor = guide;
    TR.forEach(function(T){
      var card = makeCard(T);
      if(anchor) anchor.parentNode.insertBefore(card, anchor.nextSibling); else body.insertBefore(card, body.firstChild);
      anchor = card;
    });
  });

  /* Mở 2 video trong khung nổi (dùng ở Resources): link href="#vid-writing-process" hoặc window.I8_WV_OPEN() */
  var ov = null;
  function closeOv(){ if(!ov) return; ov.querySelectorAll('video').forEach(function(v){ try{ v.pause(); }catch(e){} }); ov.remove(); ov = null; document.body.style.overflow = ''; document.removeEventListener('keydown', escOv); }
  function escOv(e){ if(e.key === 'Escape') closeOv(); }
  function openOv(){
    closeOv();
    ov = el('div', 'wv-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Writing Task 1: Process');
    var bar = el('div', 'wv-ov-bar'); bar.appendChild(el('b', null, 'Writing Task 1: Process · 2 video'));
    var x = el('button', 'wv-ov-x', 'Đóng'); x.type = 'button'; x.addEventListener('click', closeOv); bar.appendChild(x);
    var sc = el('div', 'wv-ov-sc');
    TR.forEach(function(T){ sc.appendChild(makeCard(T)); T.stat(); });
    ov.appendChild(bar); ov.appendChild(sc);
    ov.addEventListener('click', function(e){ if(e.target === ov || e.target === sc) closeOv(); });
    document.addEventListener('keydown', escOv);
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    try{ x.focus(); }catch(e){}
  }
  window.I8_WV_OPEN = openOv;
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href="#vid-writing-process"]'); if(!a) return;
    e.preventDefault(); e.stopPropagation(); openOv();
  }, true);

  function flush(){ TR.forEach(function(T){ if(T.dirty) T.save(); }); }
  document.addEventListener('visibilitychange', function(){ if(document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
  setInterval(flush, 20000);

  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    db = a.db; myId = a.myId;
    TR.forEach(function(T){
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(T.V.id).get()).then(function(s){
        var x = s && s.data && s.data(); if(!x) return; var S = T.S;
        S.secs = Math.max(S.secs, +x.secs || 0); S.opens = Math.max(S.opens, +x.opens || 0); S.first = S.first || String(x.first || '');
        if(x.m && typeof x.m === 'object') Object.keys(x.m).forEach(function(k){ S.m[k] = Math.max(S.m[k] || 0, +x.m[k] || 0); });
        T.stat();
      }, function(){}); }catch(e){}
    });
  }, function(){});
})();
