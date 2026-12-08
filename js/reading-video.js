/* ---------- Video chữa bài Reading Week 4 (Cambridge 15 · Test 1 · Passage 3, câu 27-29) ----------
   Hiện ngay dưới banner "Làm bài kiểm tra" của Week 4. Mỗi video một bản ghi: books/<uid>/vlog/<id> = { secs, opens, mode:'file', m: { "phút": giây xem } }
   Thêm vào window.I8_VIDEOS để My Class hiện ai đã xem, xem bao lâu và số em xem từng phút. Dùng chung CSS .wv-* với video Writing. */
(function(){
  var VIDS = [
    { id: 'r-cam15t1-27', file: 'video/cam15-t1-cau27.mp4', poster: 'img/cam15-t1-cau27.jpg', dur: 654, q: 27 },
    { id: 'r-cam15t1-28', file: 'video/cam15-t1-cau28.mp4', poster: 'img/cam15-t1-cau28.jpg', dur: 506, q: 28, alt: true },
    { id: 'r-cam15t1-29', file: 'video/cam15-t1-cau29.mp4', poster: 'img/cam15-t1-cau29.jpg', dur: 466, q: 29 }
  ];
  function minTxt(s){ s = Math.round(s || 0); if(s < 60) return s + ' giây'; var m = Math.floor(s / 60), r = s % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }
  VIDS.forEach(function(V){
    V.label = 'Reading · Cam 15 Test 1 · chữa câu ' + V.q;
    V.kick = 'VIDEO CHỮA BÀI · CAMBRIDGE 15 · TEST 1 · PASSAGE 3';
    V.h = 'Chữa <mark>câu ' + V.q + '</mark>';
    V.s = 'Passage 3 · ' + minTxt(V.dur) + ' · bấm vào là xem ngay ở đây';
    V.tag = 'Câu ' + V.q + ' · ' + minTxt(V.dur);
  });
  window.I8_VIDEOS = window.I8_VIDEOS || [];
  VIDS.forEach(function(V){ if(!window.I8_VIDEOS.some(function(x){ return x.id === V.id; })) window.I8_VIDEOS.push({ id: V.id, label: V.label, file: V.file, dur: V.dur }); });

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }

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
      '<div class="wv-stage" role="button" tabindex="0"><img class="wv-poster" alt="" loading="lazy">' +
      '<span class="wv-play"><i></i><i></i><b>' + PLAY + '</b></span><span class="wv-tag"></span></div><div class="wv-stat" hidden></div>';
    card.querySelector('.wv-kick').textContent = V.kick; card.querySelector('.wv-h').innerHTML = V.h; card.querySelector('.wv-s').textContent = V.s;
    card.querySelector('.wv-tag').textContent = V.tag; card.querySelector('.wv-poster').src = V.poster;
    var stage = card.querySelector('.wv-stage'), st = card.querySelector('.wv-stat');
    stage.setAttribute('aria-label', 'Xem video: ' + V.label);
    T.stats.push(st); T.stat();
    var vid = null, last = null;
    function start(){
      if(vid){ try{ vid.play(); }catch(e){} return; }
      S.opens++; T.dirty = true;
      stage.classList.add('on'); stage.removeAttribute('role'); stage.removeAttribute('tabindex'); stage.textContent = '';
      vid = document.createElement('video'); vid.controls = true; vid.playsInline = true; vid.preload = 'metadata'; vid.poster = V.poster; vid.src = V.file;
      stage.appendChild(vid); allVids.push(vid);
      vid.addEventListener('timeupdate', function(){
        var t = vid.currentTime;
        if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ var k = String(Math.floor(last / 60)); S.m[k] = (S.m[k] || 0) + d; S.secs += d; T.dirty = true; } }
        last = t;
      });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      vid.addEventListener('play', function(){ document.querySelectorAll('video').forEach(function(o){ if(o !== vid) try{ o.pause(); }catch(e){} }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ T.stat(); T.save(); }); });
      var p; try{ p = vid.play(); }catch(e){} if(p && p.catch) p.catch(function(){});
      T.save();
    }
    stage.addEventListener('click', function(){ if(!vid) start(); });
    stage.addEventListener('keydown', function(e){ if(!vid && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); start(); } });
    return card;
  }

  function mount(){
    var w = document.getElementById('week4'); if(!w || w.querySelector('.rv-vids')) return;
    var row = w.querySelector('.w4t-row'); if(!row) return;
    var box = el('div', 'rv-vids');
    var hd = el('div', 'rv-vh'); hd.appendChild(el('b', null, '🎬 Video chữa bài Reading · Cambridge 15 · Test 1')); hd.appendChild(el('span', null, 'Làm bài kiểm tra xong thì xem video để hiểu vì sao đúng, vì sao sai'));
    box.appendChild(hd);
    TR.forEach(function(T){ box.appendChild(makeCard(T)); });
    row.parentNode.insertBefore(box, row.nextSibling);
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  var tries = 0, iv = setInterval(function(){ mount(); if(++tries > 20 || document.querySelector('.rv-vids')) clearInterval(iv); }, 500);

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
