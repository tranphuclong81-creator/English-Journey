/* ---------- Video bài giảng Writing: Topic Sentence dạng advanced cho Body (Process) ----------
   Hiện ở đầu phần Writing của Tuần 3 và Tuần 4, xem ngay trong trang (không mở tab mới).
   Theo dõi chung một bản ghi cho cả 2 tuần: books/<uid>/vlog/<id> = { secs, opens, mode:'file', m: { "phút": giây xem } }
   Thêm vào window.I8_VIDEOS để My Class hiện ai đã xem, xem bao lâu và số em xem từng phút. */
(function(){
  var V = { id: 'w-topic-adv', label: 'Writing · Topic Sentence advanced (Body 1 & 2)', file: 'video/writing-topic-sentence.mp4', poster: 'img/writing-topic-sentence.jpg', dur: 384,
    secs: ['sk-w3writing', 'sk-w4writing'] };
  window.I8_VIDEOS = window.I8_VIDEOS || [];
  if(!window.I8_VIDEOS.some(function(x){ return x.id === V.id; })) window.I8_VIDEOS.push({ id: V.id, label: V.label, file: V.file, dur: V.dur });

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function minTxt(s){ s = Math.round(s || 0); if(s < 60) return s + ' giây'; var m = Math.floor(s / 60), r = s % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }

  var S = { secs: 0, m: {}, opens: 0, first: '' }, db = null, myId = null, dirty = false, cards = [];
  function save(){
    if(!db || !myId) return; dirty = false;
    var m = {}; Object.keys(S.m).forEach(function(k){ m[k] = Math.round(S.m[k]); });
    var d = { vid: V.id, label: V.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: false, mode: 'file', dur: V.dur, m: m };
    S.first = d.first;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(V.id).set(d)).catch(function(){ dirty = true; }); }catch(e){ dirty = true; }
  }
  function stat(){ cards.forEach(function(c){ if(S.secs >= 5){ c.stat.hidden = false; c.stat.textContent = '✔ Em đã xem ' + minTxt(S.secs) + ' / ' + minTxt(V.dur) + ' video này.'; } }); }

  V.secs.forEach(function(skId){
    var sk = document.getElementById(skId); if(!sk) return;
    var body = sk.querySelector('.sk-body'); if(!body) return;
    var guide = body.querySelector('.sk-guide');
    var sum = sk.querySelector('summary .sk-name');
    if(sum && !sk.querySelector('.wv-pill')){ var pill = el('span', 'wv-pill', '🎬 Video mới'); sum.appendChild(pill); }

    var card = el('div', 'wv-card');
    card.innerHTML =
      '<span class="wv-spark a"></span><span class="wv-spark b"></span><span class="wv-spark c"></span>' +
      '<div class="wv-kick">VIDEO BÀI GIẢNG · WRITING TASK 1 · PROCESS</div>' +
      '<div class="wv-h">Làm sao để viết <mark>Topic Sentence</mark> dạng advanced cho Body?</div>' +
      '<div class="wv-s">Body 1 &amp; Body 2 · 6 phút · bấm vào là xem ngay ở đây, không cần mở tab mới</div>' +
      '<div class="wv-stage" role="button" tabindex="0" aria-label="Xem video Topic Sentence">' +
        '<img class="wv-poster" alt="" loading="lazy">' +
        '<span class="wv-play"><i></i><i></i><b>' + PLAY + '</b></span>' +
        '<span class="wv-tag">▶ Xem ngay · 6:24</span>' +
      '</div>' +
      '<div class="wv-stat" hidden></div>';
    card.querySelector('.wv-poster').src = V.poster;
    var stage = card.querySelector('.wv-stage'), st = card.querySelector('.wv-stat');
    if(guide) guide.parentNode.insertBefore(card, guide.nextSibling); else body.insertBefore(card, body.firstChild);

    var vid = null, last = null;
    function start(){
      if(vid){ try{ vid.play(); }catch(e){} return; }
      S.opens++; dirty = true;
      stage.classList.add('on'); stage.removeAttribute('role'); stage.removeAttribute('tabindex'); stage.textContent = '';
      vid = document.createElement('video'); vid.controls = true; vid.playsInline = true; vid.preload = 'auto'; vid.poster = V.poster; vid.src = V.file;
      stage.appendChild(vid);
      vid.addEventListener('timeupdate', function(){
        var t = vid.currentTime;
        if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ var k = String(Math.floor(last / 60)); S.m[k] = (S.m[k] || 0) + d; S.secs += d; dirty = true; } }
        last = t;
      });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      vid.addEventListener('play', function(){ cards.forEach(function(c){ if(c.vid && c.vid() && c.vid() !== vid) try{ c.vid().pause(); }catch(e){} }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ stat(); save(); }); });
      var p; try{ p = vid.play(); }catch(e){} if(p && p.catch) p.catch(function(){});
      save();
    }
    stage.addEventListener('click', function(){ if(!vid) start(); });
    stage.addEventListener('keydown', function(e){ if(!vid && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); start(); } });
    cards.push({ stat: st, vid: function(){ return vid; } });
  });
  if(!cards.length) return;

  document.addEventListener('visibilitychange', function(){ if(document.hidden && dirty) save(); });
  window.addEventListener('pagehide', function(){ if(dirty) save(); });
  setInterval(function(){ if(dirty) save(); }, 20000);

  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    db = a.db; myId = a.myId;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(V.id).get()).then(function(s){
      var x = s && s.data && s.data(); if(!x) return;
      S.secs = Math.max(S.secs, +x.secs || 0); S.opens = Math.max(S.opens, +x.opens || 0); S.first = S.first || String(x.first || '');
      if(x.m && typeof x.m === 'object') Object.keys(x.m).forEach(function(k){ S.m[k] = Math.max(S.m[k] || 0, +x.m[k] || 0); });
      stat();
    }, function(){}); }catch(e){}
  }, function(){});
})();
