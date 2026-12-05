/* ---------- Video chữa bài (YouTube) ở dưới nút nộp bài, trước phần dịch ----------
   Mở sau khi em nộp bài. Theo dõi để thầy biết em có xem không và xem bao lâu:
   books/<uid>/vlog/<id> = { secs, opens, est, mode, m: { "0": giây xem ở phút 0, "1": … } }
   - Có file video của trang (file: 'video/xxx.mp4'): đo chính xác từng phút (m).
   - Chỉ có link YouTube: trang không nhúng được YouTube nên chỉ biết em bấm mở và thời gian em rời trang rồi quay lại (ước lượng, est = true). */
(function(){
  var VIDS = [
    { id: 'cam19t2p3v3', sec: 'w3r3', label: 'Cam 19 · Test 2 · Passage 3', yt: 'https://www.youtube.com/watch?v=AXLGGEo3jYc', file: '', dur: 1307, book: 'c19' },
    { id: 'cam20t3p3v2', sec: 'w2r3', label: 'Cam 20 · Test 3 · Passage 3', yt: 'https://www.youtube.com/watch?v=qq0W046bXEM', file: '', dur: 1962, book: 'c20' }
  ];
  window.I8_VIDEOS = VIDS;
  var db = null, myId = null, isOwner = false, done = {}, cards = [];
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function minTxt(s){ s = Math.round(s || 0); if(s < 60) return s + ' giây'; var m = Math.floor(s / 60), r = s % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }

  VIDS.forEach(function(v){
    var sec = document.getElementById(v.sec); if(!sec) return;
    var sb = sec.querySelector('.submit-box'); if(!sb) return;
    var S = { secs: 0, m: {}, opens: 0, est: false, mode: '', first: '' };
    var card = el('div', 'vw-card locked'); card.dataset.vid = v.id;
    card.innerHTML =
      '<span class="vw-spark s1"></span><span class="vw-spark s2"></span><span class="vw-spark s3"></span><span class="vw-spark s4"></span>' +
      '<div class="vw-row">' +
        '<div class="vw-body">' +
          '<div class="vw-kick">VIDEO CHỮA BÀI · ' + v.label.toUpperCase() + '</div>' +
          '<div class="vw-h"></div><div class="vw-s"></div>' +
          '<div class="vw-cta"></div>' +
        '</div>' +
        '<div class="vw-play"><i></i><i></i><i></i><span>' + PLAY + '</span></div>' +
      '</div>' +
      '<div class="vw-stage" hidden></div><div class="vw-stat" hidden></div>';
    var H = card.querySelector('.vw-h'), Sx = card.querySelector('.vw-s'), CTA = card.querySelector('.vw-cta'), STG = card.querySelector('.vw-stage'), STAT = card.querySelector('.vw-stat');
    sb.parentNode.insertBefore(card, sb.nextSibling);
    var top = null, skb = sec.closest('.sk-body'), guide = skb && skb.querySelector('.sk-guide');
    if(guide){
      top = el(v.file ? 'div' : 'a', 'vw-top'); top.hidden = true; if(!v.file){ top.href = v.yt; top.target = '_blank'; top.rel = 'noopener'; }
      top.innerHTML = '<span class="vw-top-ic">' + PLAY + '</span><span class="vw-top-t"><b>Video chữa bài ' + v.label.split('· ').pop() + '</b><i>Con học xong rồi thì coi video này nhé</i></span>';
      guide.parentNode.insertBefore(top, guide.nextSibling);
    }

    var vid = null, last = null, dirty = false, pendT = 0;
    function stat(){ if(S.secs >= 5){ STAT.hidden = false; STAT.textContent = 'Em đã xem ' + (S.est ? 'khoảng ' : '') + minTxt(S.secs) + ' video này.'; } }
    function save(){
      if(!db || !myId) return; dirty = false;
      var m = {}; Object.keys(S.m).forEach(function(k){ m[k] = Math.round(S.m[k]); });
      var d = { vid: v.id, label: v.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: !!S.est, mode: S.mode, dur: v.dur || 0, m: m };
      S.first = d.first;
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(v.id).set(d)).catch(function(){ dirty = true; }); }catch(e){ dirty = true; }
    }
    function setState(){
      var open = true; /* mở sẵn cho mọi người, không cần nộp bài */
      card.classList.toggle('locked', !open); card.classList.toggle('open', open);
      if(top){ top.hidden = !open; if(open && !top.dataset.on){ top.dataset.on = 1; if(v.file){ top.setAttribute('role', 'button'); top.tabIndex = 0; }
        var go = function(){ if(v.file){ start(); STG.scrollIntoView({ behavior: 'smooth', block: 'center' }); } else { S.opens++; S.mode = 'link'; pendT = Date.now(); save(); } }; /* link YouTube: thẻ <a> tự mở tab mới (window.open bị khung web chặn) */
        top.addEventListener('click', go); top.addEventListener('keydown', function(e){ if(v.file && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); go(); } }); } }
      if(!open){
        H.textContent = 'Video chữa bài đang chờ con';
        Sx.textContent = 'Nộp bài ' + v.label.split('· ').pop() + ' xong, video sẽ mở ra ở đây nhé.';
        CTA.textContent = ''; return;
      }
      H.textContent = 'Con ơi, con học xong rồi hả?';
      Sx.innerHTML = 'Con coi video này để hiểu hơn về ' + v.label.split('· ').pop() + ' nhé<b class="vw-e">eeeeeee</b>';
      if(CTA.firstChild) return;
      if(v.file){
        var b = el('button', 'vw-btn', 'Xem video ngay'); b.type = 'button';
        b.addEventListener('click', function(){ start(); STG.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
        CTA.appendChild(b);
      } else {
        var a = el('a', 'vw-btn', 'Xem video ngay'); a.href = v.yt; a.target = '_blank'; a.rel = 'noopener';
        a.addEventListener('click', function(){ S.opens++; S.mode = 'link'; pendT = Date.now(); save(); });
        CTA.appendChild(a);
        CTA.appendChild(el('span', 'vw-note', 'Mở YouTube ở tab mới'));
      }
    }
    function start(){
      if(vid){ try{ vid.play(); }catch(e){} return; }
      S.opens++; S.mode = 'file';
      STG.hidden = false; vid = document.createElement('video'); vid.controls = true; vid.playsInline = true; vid.preload = 'metadata'; vid.src = v.file; STG.appendChild(vid);
      vid.addEventListener('timeupdate', function(){
        var t = vid.currentTime;
        if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ var k = String(Math.floor(last / 60)); S.m[k] = (S.m[k] || 0) + d; S.secs += d; dirty = true; } }
        last = t;
      });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ stat(); save(); }); });
      vid.addEventListener('loadedmetadata', function(){ if(!v.dur && isFinite(vid.duration)) v.dur = Math.round(vid.duration); });
      try{ vid.play(); }catch(e){}
      save();
    }
    /* link YouTube: ước lượng thời gian em rời trang rồi quay lại */
    function back(){
      if(!pendT) return; var away = (Date.now() - pendT) / 1000; pendT = 0;
      if(away < 15) return;
      var cap = v.dur ? v.dur : 4 * 3600; S.secs += Math.min(away, cap); S.est = true; stat(); save();
    }
    document.addEventListener('visibilitychange', function(){ if(document.hidden){ if(dirty) save(); } else back(); });
    window.addEventListener('focus', back);
    window.addEventListener('pagehide', function(){ if(dirty) save(); });
    setInterval(function(){ if(dirty) save(); }, 20000);
    cards.push({ v: v, S: S, setState: setState, stat: stat, track: function(){ S.opens++; S.mode = 'link'; pendT = Date.now(); save(); }, load: function(x){
      if(!x) return; S.secs = Math.max(S.secs, +x.secs || 0); S.opens = Math.max(S.opens, +x.opens || 0); S.est = S.est || !!x.est; S.mode = S.mode || String(x.mode || ''); S.first = S.first || String(x.first || '');
      if(x.m && typeof x.m === 'object') Object.keys(x.m).forEach(function(k){ S.m[k] = Math.max(S.m[k] || 0, +x.m[k] || 0); });
      stat(); } });
    setState();
  });
  /* Practice → Reading cũng có nút mở video: tính chung lượt xem với thẻ video của tuần đó */
  window.I8_VIDEO_TRACK = function(id){ cards.forEach(function(c){ if(c.v.id === id) c.track(); }); };
  if(!cards.length) return;
  function all(){ cards.forEach(function(c){ c.setState(); }); }
  window.addEventListener('i8:submitted', function(ev){ if(ev.detail && ev.detail.section){ done[ev.detail.section] = 1; all(); } });
  window.CLS_AUTH.then(function(a){
    isOwner = !!(a && a.isOwner); all();
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    db = a.db; myId = a.myId;
    db.collection('books/' + myId + '/attempts').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      snap.docs.forEach(function(d){ var x = d.data() || {}; if(x.section) done[x.section] = 1; }); all();
    }, function(){});
    cards.forEach(function(c){
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(c.v.id).get()).then(function(s){ c.load(s && s.data && s.data()); }, function(){}); }catch(e){}
    });
  }, function(){});
})();
