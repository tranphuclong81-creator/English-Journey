
/* ---------- Nghe chép chính tả (mở sau khi nộp bài Listening) ---------- */
(function(){
  document.querySelectorAll('section.dl-sec').forEach(setup);
  function setup(sec){
  var lockEl = sec.querySelector('.dl-lock'), body = sec.querySelector('.dl-body'), stEl = sec.querySelector('.dl-st');
  var DEF_SRC = sec.dataset.src, LSEC = sec.dataset.listen || 'listening';
  var DONE_KEY = LSEC === 'listening' ? 'i8-listen-done' : 'i8-listen-done-' + LSEC;
  var rate = 1; try{ rate = +localStorage.getItem('i8-dl-rate') || 1; }catch(e){}
  var stopAt = null, curBtn = null, au = null;
  var players = {}; // mỗi file audio một trình phát
  function say(t){ stEl.textContent = t || ''; }

  /* --- mở khoá --- */
  var open = false;
  try{ open = localStorage.getItem(DONE_KEY) === '1'; }catch(e){}
  function setOpen(v){ if(v) open = true; lockEl.hidden = open; body.hidden = !open; if(open && !sec.dataset.pre){ sec.dataset.pre = '1'; near(); } }
  window.addEventListener('i8:submitted', function(ev){ if(ev.detail && ev.detail.section === LSEC) setOpen(true); });
  setOpen(open);
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(a.isOwner) setOpen(true);
    if(!a.db || !a.myId) return;
    a.db.collection('books/' + a.myId + '/attempts').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      if(snap.docs.some(function(d){ var x = d.data() || {}; return x.section === LSEC; })){
        try{ localStorage.setItem(DONE_KEY, '1'); }catch(e){}
        setOpen(true);
      }
    }, function(){});
  });

  /* --- phát từng đoạn --- */
  function player(src){
    if(players[src]) return players[src];
    var p = { a: new Audio(), src: src, blob: null, fetching: false };
    p.a.preload = 'none';
    p.a.addEventListener('ended', idle);
    p.a.addEventListener('waiting', function(){ if(au === p.a && curBtn) say('Đang tải audio…'); });
    p.a.addEventListener('playing', function(){ say(''); });
    p.a.addEventListener('error', function(){ if(au === p.a){ idle(); say('Không tải được audio, em kiểm tra mạng rồi thử lại nhé.'); } });
    players[src] = p; return p;
  }
  function prefetch(p){
    if(p.blob) return Promise.resolve(p.blob);
    if(p.loading) return p.loading;
    if(!window.fetch) return Promise.reject(new Error('nofetch'));
    p.loading = get(p.src).then(function(u){
      p.blob = u;
      if(p.a.paused) p.a.src = p.blob;
      return p.blob;
    });
    p.loading.catch(function(){ p.loading = null; });
    return p.loading;
  }
  /* bản gốc dài cả đề: chỉ tải khi em kéo tới gần phần này, không tải lúc mới mở web */
  function near(){ if(!window.IntersectionObserver) return; var io = new IntersectionObserver(function(L){ if(L.some(function(e){ return e.isIntersecting; })){ io.disconnect(); prefetchSrc(DEF_SRC); } }, { rootMargin: '200px' }); io.observe(sec); }
  /* phần Listening ở trên đã tải (hoặc sẽ tải) đúng bản này thì dùng chung, khỏi tải hai lần */
  function get(src){ var LA = (window.I8_LAUDIOS || {})[LSEC]; if(LA && LA.src === src && LA.load) return LA.load(); return fetch(src, { cache: 'no-store' }).then(function(r){ if(!r.ok) throw new Error('x'); return r.blob(); }).then(function(b){ return URL.createObjectURL(b); }); }
  function prefetchSrc(src){ return prefetch(player(src)).catch(function(){}); }
  function idle(){
    if(curBtn){ curBtn.classList.remove('on'); curBtn.innerHTML = curBtn.dataset.label; }
    curBtn = null; stopAt = null;
  }
  function playSeg(src, t0, t1, r, btn){
    if(curBtn === btn && au && !au.paused){ au.pause(); idle(); return; }
    if(au && !au.paused) au.pause();
    idle();
    var p = player(src);
    if(!p.blob && !p.noblob && window.fetch && location.protocol !== 'file:'){ // tải trọn đoạn audio trước để nhảy đúng chỗ
      btn.dataset.label = btn.dataset.label || btn.innerHTML; btn.textContent = 'Đang tải audio…'; btn.disabled = true;
      prefetch(p).then(function(){ btn.disabled = false; btn.innerHTML = btn.dataset.label; playSeg(src, t0, t1, r, btn); },
        function(){ btn.disabled = false; btn.innerHTML = btn.dataset.label; p.noblob = true; playSeg(src, t0, t1, r, btn); });
      return;
    }
    au = p.a;
    if(!au.src){ au.src = p.blob || p.src; }
    else if(p.blob && au.src !== p.blob){ au.src = p.blob; }
    curBtn = btn; btn.dataset.label = btn.dataset.label || btn.innerHTML;
    btn.classList.add('on'); btn.textContent = '■ Dừng';
    stopAt = t1;
    var a = au; a.muted = true;
    function seek(){ try{ a.currentTime = Math.max(0, t0); }catch(e){} }
    a.addEventListener('seeked', function un(){ a.muted = false; a.removeEventListener('seeked', un); });
    if(a.readyState >= 1) seek(); else a.addEventListener('loadedmetadata', seek, { once: true });
    a.playbackRate = r; a.defaultPlaybackRate = r;
    var pr = a.play();
    if(pr && pr.catch) pr.catch(function(){ a.muted = false; idle(); say('Audio đã tải xong, em bấm lại nút nghe nhé.'); });
    setTimeout(function(){ if(a.muted && a.readyState >= 1 && Math.abs(a.currentTime - t0) < 1) a.muted = false; }, 900);
    say('');
  }
  setInterval(function(){
    if(au && stopAt != null && !au.paused && !au.muted && au.currentTime >= stopAt){ au.pause(); idle(); }
  }, 40);

  sec.querySelectorAll('.dl-rate').forEach(function(b){
    b.classList.toggle('on', +b.dataset.rate === rate);
    b.addEventListener('click', function(){
      rate = +b.dataset.rate || 1; try{ localStorage.setItem('i8-dl-rate', String(rate)); }catch(e){}
      sec.querySelectorAll('.dl-rate').forEach(function(x){ x.classList.toggle('on', x === b); });
      if(au && !au.paused && curBtn && !curBtn.classList.contains('dl-slow')) au.playbackRate = rate;
    });
  });
  sec.querySelectorAll('.dl-seg, .ds-row').forEach(function(row){
    var t0 = +row.dataset.t0, t1 = +row.dataset.t1;
    var holder = row.closest('[data-src]'), src = (holder && holder.dataset.src) || DEF_SRC;
    row.querySelectorAll('.dl-play').forEach(function(b){
      b.addEventListener('click', function(){ playSeg(src, t0, t1, b.classList.contains('dl-slow') ? 0.75 : rate, b); });
    });
  });

  /* --- Bài 1: làm lại (mỗi Part một nút) --- */
  sec.querySelectorAll('.dl-part').forEach(function(part){
    var gaps = part.querySelector('.dl-gaps'), rs = part.querySelector('.dl-reset'), box = part.querySelector('.submit-box');
    if(!gaps || !rs || !box) return;
    rs.addEventListener('click', function(){
      if(rs.dataset.arm !== '1'){ rs.dataset.arm = '1'; rs.textContent = 'Bấm lần nữa để xoá hết'; setTimeout(function(){ rs.dataset.arm = ''; rs.textContent = 'Làm lại'; }, 4000); return; }
      rs.dataset.arm = ''; rs.textContent = 'Làm lại';
      gaps.querySelectorAll('input').forEach(function(x){ x.value = ''; x.classList.remove('ok', 'bad'); });
      gaps.dispatchEvent(new Event('input', { bubbles: true }));
      try{ window.dispatchEvent(new CustomEvent('i8:reset', { detail: { section: box.dataset.section } })); }catch(e){}
    });
  });

  /* --- Bài 2: chép từng câu, chưa đúng thì gợi ý từ tiếp theo --- */
  var app = sec.querySelector('.ds-app');
  if(app){
    var DS = []; try{ DS = JSON.parse(app.querySelector('.ds-data').textContent); }catch(e){}
    var KEY = app.dataset.key || 'i8-ds-w1', ds = { cur: 0, done: {}, draft: {} };
    try{ var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if(sv && typeof sv === 'object'){ ds.cur = +sv.cur || 0; ds.done = sv.done || {}; ds.draft = sv.draft || {}; } }catch(e){}
    if(ds.cur >= DS.length) ds.cur = 0;
    function store(){ try{ localStorage.setItem(KEY, JSON.stringify(ds)); }catch(e){} }
    var cnt = app.querySelector('.ds-count'), srcEl = app.querySelector('.ds-src'), dots = app.querySelector('.ds-dots');
    var ta = app.querySelector('.ds-in'), res = app.querySelector('.ds-res'), sc = app.querySelector('.ds-score');
    var bPlay = app.querySelector('.ds-play'), bSlow = app.querySelector('.ds-slow'), bCheck = app.querySelector('.ds-check'), bNext = app.querySelector('.ds-next');
    function nw(w){ return String(w).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']/g, '').replace(/^'+|'+$/g, ''); }
    function words(s){ return String(s || '').split(/\s+/).filter(function(w){ return nw(w); }); }
    function mask(w){ return w.replace(/[A-Za-z0-9]/g, '•'); }
    function cur(){ return DS[ds.cur]; }
    function play(slow){ var d = cur(); if(d) playSeg(d.src, d.t0, d.t1, slow ? 0.75 : rate, slow ? bSlow : bPlay); }
    bPlay.addEventListener('click', function(){ play(false); ta.focus(); });
    bSlow.addEventListener('click', function(){ play(true); ta.focus(); });
    function drawDots(){
      dots.textContent = '';
      DS.forEach(function(_, i){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ds-dot' + (ds.done[i] ? ' ok' : '') + (i === ds.cur ? ' now' : '');
        b.textContent = i + 1; b.title = 'Câu ' + (i + 1) + (ds.done[i] ? ' · đã đúng' : '');
        b.addEventListener('click', function(){ go(i); });
        dots.appendChild(b);
      });
    }
    function showRes(refW, k, all){
      res.textContent = '';
      refW.forEach(function(w, i){
        var s = document.createElement('span');
        if(all || i < k){ s.className = 'w-ok'; s.textContent = w; }
        else if(i === k){ s.className = 'w-hint'; s.textContent = w; }
        else { s.className = 'w-mask'; s.textContent = mask(w); }
        res.appendChild(s); res.appendChild(document.createTextNode(' '));
      });
    }
    function render(){
      var d = cur(); if(!d) return;
      cnt.textContent = 'Câu ' + (ds.cur + 1) + '/' + DS.length;
      srcEl.textContent = 'Part ' + d.p;
      ta.value = ds.draft[ds.cur] || '';
      var ok = !!ds.done[ds.cur];
      if(ok){ showRes(words(d.ref), 0, true); sc.textContent = 'Câu này em đã chép đúng rồi.'; sc.className = 'ds-score good'; }
      else { res.textContent = ''; sc.textContent = ''; sc.className = 'ds-score'; }
      app.classList.toggle('ok', ok);
      bNext.hidden = !ok || ds.cur >= DS.length - 1; bCheck.hidden = ok;
      drawDots();
    }
    function go(i){ idle(); if(au && !au.paused) au.pause(); ds.cur = Math.max(0, Math.min(DS.length - 1, i)); store(); render(); ta.focus(); }
    function check(){
      var d = cur(); if(!d) return;
      var refW = words(d.ref), r = refW.map(nw), u = words(ta.value).map(nw);
      var i = 0, j = 0;
      while(i < r.length){
        if(j < u.length && u[j] === r[i]){ i++; j++; }
        else if(j + 1 < u.length && u[j] + u[j+1] === r[i]){ i++; j += 2; }
        else break;
      }
      if(i === r.length && j === u.length){
        ds.done[ds.cur] = 1; store(); showRes(refW, 0, true);
        var left = DS.filter(function(_, k){ return !ds.done[k]; }).length;
        sc.textContent = left ? 'Chuẩn từng chữ! Bấm Enter để sang câu tiếp.' : 'Em chép đúng hết ' + DS.length + ' câu rồi, giỏi quá!';
        sc.className = 'ds-score good'; app.classList.add('ok');
        bCheck.hidden = true; bNext.hidden = ds.cur >= DS.length - 1; drawDots();
        return;
      }
      if(i === r.length){
        showRes(refW, 0, true);
        res.lastChild && res.appendChild(document.createTextNode(''));
        sc.textContent = 'Đủ cả câu rồi nhưng em còn gõ thừa ở cuối, xoá bớt rồi Enter lại nhé.'; sc.className = 'ds-score warn';
        return;
      }
      showRes(refW, i, false);
      sc.textContent = 'Đúng ' + i + '/' + r.length + ' từ đầu. Từ tiếp theo là “' + refW[i] + '”, em sửa rồi Enter tiếp nhé.';
      sc.className = 'ds-score warn';
    }
    function next(){ var n = ds.cur + 1; for(var k = 1; k <= DS.length; k++){ var x = (ds.cur + k) % DS.length; if(!ds.done[x]){ n = x; break; } } go(n); }
    bCheck.addEventListener('click', function(){ check(); ta.focus(); });
    bNext.addEventListener('click', next);
    ta.addEventListener('input', function(){ ds.draft[ds.cur] = ta.value; store(); });
    // Enter: kiểm tra (hoặc sang câu tiếp khi đã đúng) · Shift (bấm riêng): nghe lại
    var shiftOnly = false;
    ta.addEventListener('keydown', function(e){
      if(e.key === 'Shift'){ shiftOnly = !e.repeat ? true : shiftOnly; return; }
      shiftOnly = false;
      if(e.key === 'Enter' && !e.shiftKey && !e.isComposing){
        e.preventDefault();
        if(ds.done[ds.cur]) next(); else check();
      }
    });
    ta.addEventListener('keyup', function(e){
      if(e.key === 'Shift' && shiftOnly){ shiftOnly = false; play(false); }
    });
    render();
  }
  }
})();
