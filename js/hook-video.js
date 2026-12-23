/* ---------- Video hook ngắn: nộp bài xong hiện pop-up, xem 20 giây rồi bấm sang video chữa bài đầy đủ ----------
   Mỗi hook gắn với một passage (sec) và một video chữa bài trong video-watch.js (vid).
   Lần xem được ghi lại: books/<uid>/vlog/<id> = { hook: true, opens, secs, done, cta } */
(function(){
  var HOOKS = [
    { id: 'hook-cam20t3p3', sec: 'w2r3', exam: 'w2r', vid: 'cam20t3p3v2', file: 'video/hook-cam20t3p3.mp4', poster: 'img/hook-cam20t3p3.jpg',
      kick: 'Passage 3 · Robots and us',
      h: 'Em có dính 3 cái bẫy Matching Headings này không?',
      s: 'Xem 20 giây thôi. Thầy chỉ ra 3 cái bẫy mà gần như cả lớp đều dính ở bài này.',
      tb: '3 cái bẫy ở Passage 3 · 20 giây', note: 'Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.', dur: 21 },
    { id: 'hook-cam19t2p3', sec: 'w3r3', exam: 'w3r', vid: 'cam19t2p3v3', file: 'video/hook-cam19t2p3.mp4', poster: 'img/hook-cam19t2p3.jpg',
      kick: 'Passage 3 · The gifted child',
      h: 'Thiên tài toán học: do trời sinh hay nhờ nỗ lực?',
      s: 'Xem 26 giây thôi. Chuyện có thật về một cô bé từng học toán dưới trung bình.',
      tb: 'Thiên tài hay nỗ lực? · 26 giây', note: 'Câu trả lời và 6 câu điền từ (27–32) nằm trong bài giảng đầy đủ.', dur: 26 }
  ];

  // chữ cho giao diện tiếng Anh (phải có trước khi i18n-runtime.js đọc từ điển)
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Em có dính 3 cái bẫy Matching Headings này không?'] = 'Did you fall into these 3 Matching Headings traps?';
  D['Xem 20 giây thôi. Thầy chỉ ra 3 cái bẫy mà gần như cả lớp đều dính ở bài này.'] = 'Just 20 seconds. Your teacher shows the 3 traps almost everyone falls into in this passage.';
  D['Xem bài giảng chữa bài đầy đủ'] = 'Watch the full lesson';
  D['Để sau'] = 'Later';
  D['Bấm để bật tiếng'] = 'Tap for sound';
  D['Xem lại'] = 'Watch again';
  D['3 cái bẫy ở Passage 3 · 20 giây'] = '3 traps in Passage 3 · 20 seconds';
  D['Bấm xem trước khi xem bài giảng đầy đủ'] = 'Watch this before the full lesson';
  D['Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.'] = 'The answers and how to avoid each trap are in the full lesson.';
  D['Thiên tài toán học: do trời sinh hay nhờ nỗ lực?'] = 'Maths genius: born gifted or made by effort?';
  D['Xem 26 giây thôi. Chuyện có thật về một cô bé từng học toán dưới trung bình.'] = 'Just 26 seconds. The true story of a girl who was below average at maths.';
  D['Thiên tài hay nỗ lực? · 26 giây'] = 'Genius or effort? · 26 seconds';
  D['Câu trả lời và 6 câu điền từ (27–32) nằm trong bài giảng đầy đủ.'] = 'The answer and questions 27–32 are in the full lesson.';

  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  var db = null, me = null;
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){ if(a && a.db && a.myId && !a.isOwner){ db = a.db; me = a.myId; } }, function(){});
  function log(H, S){
    if(!db || !me) return;
    try{ Promise.resolve(db.collection('books/' + me + '/vlog').doc(H.id).set({ vid: H.id, hook: true, label: 'Hook · ' + H.kick, at: new Date().toISOString(), opens: S.opens, secs: Math.round(S.secs), done: !!S.done, cta: S.cta, mode: 'file', est: false, dur: H.dur || 21 })).catch(function(){}); }catch(e){}
  }
  function stats(H){ try{ return JSON.parse(localStorage.getItem('i8-' + H.id) || 'null') || { opens: 0, secs: 0, done: false, cta: 0 }; }catch(e){ return { opens: 0, secs: 0, done: false, cta: 0 }; } }
  function keep(H, S){ try{ localStorage.setItem('i8-' + H.id, JSON.stringify(S)); }catch(e){} log(H, S); }

  function openFull(H, S){
    S.cta++; keep(H, S);
    var v = (window.I8_VIDEOS || []).filter(function(x){ return x.id === H.vid; })[0];
    if(window.I8_VIDEO_TRACK) window.I8_VIDEO_TRACK(H.vid);
  }

  var ov = null;
  function close(){ if(!ov) return; var v = ov.querySelector('video'); try{ v.pause(); }catch(e){} ov.remove(); ov = null; document.removeEventListener('keydown', esc); }
  function esc(e){ if(e.key === 'Escape') close(); }
  function show(H){
    if(ov) close();
    var S = stats(H); S.opens++; keep(H, S);
    ov = el('div', 'hk-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'hkH');
    var card = el('div', 'hk-card');
    var x = el('button', 'hk-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.addEventListener('click', close); card.appendChild(x);
    card.appendChild(el('div', 'hk-kick', '🎬 ' + H.kick));
    var h = el('h3', 'hk-h', H.h); h.id = 'hkH'; card.appendChild(h);
    card.appendChild(el('p', 'hk-s', H.s));
    var stage = el('div', 'hk-stage');
    var v = document.createElement('video'); v.src = H.file; v.poster = H.poster; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.controls = false;
    stage.appendChild(v);
    var snd = el('button', 'hk-snd', '🔇 Bấm để bật tiếng'); snd.type = 'button'; snd.hidden = true; stage.appendChild(snd);
    var big = el('button', 'hk-big'); big.type = 'button'; big.innerHTML = PLAY; big.setAttribute('aria-label', 'Phát video'); big.hidden = true; stage.appendChild(big);
    var bar = el('div', 'hk-bar'), fill = el('i'); bar.appendChild(fill); stage.appendChild(bar);
    card.appendChild(stage);
    var foot = el('div', 'hk-foot');
    var VV = (window.I8_VIDEOS || []).filter(function(x){ return x.id === H.vid; })[0];
    var go = el(VV && VV.yt ? 'a' : 'button', 'hk-go'); if(VV && VV.yt){ go.href = VV.yt; go.target = '_blank'; go.rel = 'noopener'; } else go.type = 'button'; go.innerHTML = PLAY + '<span>Xem bài giảng chữa bài đầy đủ</span>';
    go.addEventListener('click', function(){ openFull(H, S); setTimeout(close, 60); }); /* thẻ <a> tự mở YouTube ở tab mới */
    var later = el('button', 'hk-later', 'Để sau'); later.type = 'button'; later.addEventListener('click', close);
    foot.appendChild(go); foot.appendChild(later); card.appendChild(foot);
    var note = el('p', 'hk-note', H.note || 'Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.'); card.appendChild(note);
    ov.appendChild(card);
    ov.addEventListener('click', function(e){ if(e.target === ov) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(ov);

    // xem bao lâu
    var last = null, seen = 0;
    v.addEventListener('timeupdate', function(){
      var t = v.currentTime; if(v.duration) fill.style.width = Math.min(100, t / v.duration * 100) + '%';
      if(last != null && t > last && t - last < 1.5) seen += t - last; last = t; S.secs = Math.max(S.secs, Math.min(seen, v.duration || (H.dur || 21) + 1));
    });
    v.addEventListener('pause', function(){ keep(H, S); });
    v.addEventListener('ended', function(){ S.done = true; keep(H, S); card.classList.add('hk-end'); big.hidden = false; big.setAttribute('aria-label', 'Xem lại'); try{ go.focus(); }catch(e){} });
    v.addEventListener('click', function(){ if(v.paused) v.play(); else v.pause(); });
    big.addEventListener('click', function(){ big.hidden = true; card.classList.remove('hk-end'); if(v.ended) v.currentTime = 0; v.muted = false; snd.hidden = true; v.play().catch(function(){}); });
    snd.addEventListener('click', function(){ v.muted = false; snd.hidden = true; if(v.paused) v.play().catch(function(){}); });
    v.addEventListener('error', function(){ stage.classList.add('hk-nofile'); big.hidden = true; snd.hidden = true; });
    // tự chạy: thử có tiếng trước (em vừa bấm Nộp bài), trình duyệt chặn thì chạy không tiếng và hiện nút bật tiếng
    v.play().catch(function(){ v.muted = true; snd.hidden = false; v.play().catch(function(){ big.hidden = false; snd.hidden = true; }); });
  }
  window.I8_HOOK = function(id){ var H = HOOKS.filter(function(x){ return x.id === id || x.sec === id; })[0]; if(H) show(H); };

  HOOKS.forEach(function(H){
    var sec = document.getElementById(H.sec); if(!sec) return;
    // thẻ hook ở đầu bài, thay cho dòng "Con học xong rồi thì coi video này nhé"
    var skb = sec.closest('.sk-body');
    var tease = el('div', 'hk-tease'); tease.setAttribute('role', 'button'); tease.tabIndex = 0;
    tease.innerHTML = '<span class="hk-th"><img alt="" src="' + H.poster + '" loading="lazy"><span class="hk-tp">' + PLAY + '</span></span>' +
      '<span class="hk-tt"><b></b><i></i></span>';
    tease.querySelector('b').textContent = H.tb || '3 cái bẫy ở Passage 3 · 20 giây';
    tease.querySelector('i').textContent = 'Bấm xem trước khi xem bài giảng đầy đủ';
    function open(){ show(H); }
    tease.addEventListener('click', open); tease.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
    if(skb){ var top = skb.querySelector('.vw-top'); if(top){ top.classList.add('hk-replaced'); top.parentNode.insertBefore(tease, top); } else { var g = skb.querySelector('.sk-guide'); if(g) g.parentNode.insertBefore(tease, g.nextSibling); } }
    // cuối passage, trên thẻ video chữa bài
    var card = sec.querySelector('.vw-card');
    if(card){ var t2 = tease.cloneNode(true); t2.classList.add('hk-tease-end'); t2.addEventListener('click', open); t2.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } }); card.parentNode.insertBefore(t2, card); }
  });

  // nộp bài passage xong → pop-up
  window.addEventListener('i8:submitted', function(e){
    var s = e.detail && e.detail.section; var H = HOOKS.filter(function(x){ return x.sec === s; })[0];
    if(H) setTimeout(function(){ show(H); }, 900);
  });
  // làm Thi thật xong → pop-up khi em đóng trang kết quả
  window.addEventListener('i8:exam-done', function(e){
    var id = e.detail && e.detail.id; var H = HOOKS.filter(function(x){ return x.exam === id; })[0]; if(!H) return;
    var iv = setInterval(function(){ if(!document.querySelector('.xm-res')){ clearInterval(iv); setTimeout(function(){ show(H); }, 400); } }, 500);
  });
})();
