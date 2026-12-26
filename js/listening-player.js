
/* ---------- Listening: audio chạy liền một mạch như thi thật, nộp xong mới tua lại được ---------- */
(function(){
  window.I8_LAUDIOS = window.I8_LAUDIOS || {};
  document.querySelectorAll('section.ls-test').forEach(setup);
  function setup(sec){
  var host = sec.querySelector('.ls-host'), wrap = sec.querySelector('.ls-wrap'), lq = sec.querySelector('.lq');
  var sb = sec.querySelector('.submit-box'); if(!host || !wrap || !lq || !sb) return;
  var SECTION = sb.dataset.section, SRC = sec.dataset.src, TOTAL = +sec.dataset.total || 1770;
  var PARTS = [[0, 1, '1–10'], [376, 2, '11–20'], [887, 3, '21–30'], [1322, 4, '31–40']];
  try{ var pp = JSON.parse(sec.dataset.parts || 'null'); if(pp && pp.length === 4) PARTS = pp.map(function(t, i){ return [t, i + 1, (i * 10 + 1) + '–' + (i * 10 + 10)]; }); }catch(e){}
  var KEY = 'i8-listen-w' + (+sb.dataset.week || 1);
  var st = { pos: 0, started: false, ended: false, done: false };
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if(sv && typeof sv === 'object') Object.keys(st).forEach(function(k){ if(k in sv) st[k] = sv[k]; }); }catch(e){}
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} }
  function fmt(s){ s = Math.max(0, Math.floor(s || 0)); return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0'); }

  var au = document.createElement('audio'); au.preload = 'none'; au.className = 'ls-audio';
  var bar = document.createElement('div'); bar.className = 'tm-bar ls-bar';
  bar.innerHTML = '<div class="ls-part"><b class="ls-pk">Part 1</b><span class="ls-pq">Câu 1–10</span></div>' +
    '<div class="ls-mid"><div class="ls-prog" aria-hidden="true"><div class="ls-fill"></div></div><div class="ls-info"><span class="ls-time">00:00 / ' + fmt(TOTAL) + '</span> <b class="ls-note"></b></div></div>' +
    '<div class="tm-btns"><button type="button" class="tm-go ls-go">Bắt đầu nghe</button><button type="button" class="tm-reset ls-reset" hidden>Làm lại từ đầu</button></div>';
  host.appendChild(bar);
  var review = document.createElement('div'); review.className = 'ls-review'; review.hidden = true;
  review.innerHTML = '<div class="ls-review-h">Nghe lại để dò đáp án (tua thoải mái)</div>';
  review.appendChild(au); host.appendChild(review);
  var pk = bar.querySelector('.ls-pk'), pq = bar.querySelector('.ls-pq'), fill = bar.querySelector('.ls-fill'), timeEl = bar.querySelector('.ls-time'), note = bar.querySelector('.ls-note');
  var go = bar.querySelector('.ls-go'), reset = bar.querySelector('.ls-reset');

  wrap.classList.add('tm-wrap');
  var lock = document.createElement('div'); lock.className = 'tm-lock';
  lock.innerHTML = '<div class="tm-lock-card"><div class="tm-lock-k">Bấm để bắt đầu nghe</div>' +
    '<p class="tm-lock-t">Audio chạy liền khoảng 30 phút và <b>không tua lại được</b>, giống thi thật. Đeo tai nghe, ngồi chỗ yên tĩnh rồi bấm nhé.</p>' +
    '<button type="button" class="tm-lock-go">Bắt đầu nghe</button></div>';
  wrap.appendChild(lock);
  var lockGo = lock.querySelector('.tm-lock-go');
  function setLocked(on){
    wrap.classList.toggle('locked', on); lock.hidden = !on;
    try{ lq.inert = on; }catch(e){}
    if(on) lq.setAttribute('aria-hidden', 'true'); else lq.removeAttribute('aria-hidden');
  }

  // Chưa có audio: khoá đề, ẩn nút nộp; thầy được xem trước đề
  if(sec.dataset.soon === '1'){
    sec.classList.add('ls-soon');
    lock.querySelector('.tm-lock-k').textContent = 'Audio sắp có';
    lock.querySelector('.tm-lock-t').innerHTML = 'Thầy đang cập nhật audio cho bài nghe này. Có audio là em làm được ngay nhé!';
    lockGo.hidden = true; go.hidden = true; sb.hidden = true;
    bar.querySelector('.ls-note').textContent = 'Audio sắp có.';
    bar.querySelector('.ls-time').textContent = '--:-- / --:--';
    setLocked(true);
    try{ window.CLS_AUTH.then(function(a){
      if(!a || !a.isOwner) return;
      var pv = document.createElement('button'); pv.type = 'button'; pv.className = 'tm-lock-go'; pv.textContent = 'Xem trước đề (chỉ thầy thấy nút này)';
      pv.addEventListener('click', function(){ setLocked(false); });
      lock.querySelector('.tm-lock-card').appendChild(pv);
    }); }catch(e){}
    return;
  }
  var msg = '', curPart = 0;
  function partAt(t){ var p = 0; PARTS.forEach(function(x, i){ if(t >= x[0]) p = i; }); return p; }
  function showPart(t){
    var p = partAt(t);
    pk.textContent = 'Part ' + PARTS[p][1]; pq.textContent = 'Câu ' + PARTS[p][2];
    if(p !== curPart || !lq.querySelector('.lpart.now')){
      curPart = p;
      lq.querySelectorAll('.lpart').forEach(function(x){ x.classList.toggle('now', +x.dataset.part === PARTS[p][1] && st.started && !st.done); });
      if(st.started && !st.done){ try{ sec.dispatchEvent(new CustomEvent('i8:lpart', { detail: PARTS[p][1] })); }catch(e){} }
    }
  }
  function render(){
    var t = st.done ? (au.currentTime || 0) : st.pos;
    fill.style.width = Math.min(100, t / TOTAL * 100) + '%';
    timeEl.textContent = fmt(t) + ' / ' + fmt(TOTAL);
    showPart(t);
    reset.hidden = !(st.started || st.done);
    bar.classList.toggle('done', st.done);
    review.hidden = !st.done; au.controls = st.done;
    if(st.done){
      go.hidden = true; setLocked(false);
      note.textContent = msg || 'Xong rồi. Giờ em nghe lại thoải mái, tua tới đoạn nào cũng được để tự sửa câu sai.';
    } else if(!st.started){
      go.hidden = false; go.textContent = 'Bắt đầu nghe'; setLocked(true);
      note.textContent = msg || 'Bấm Bắt đầu nghe mới mở được đề.';
    } else if(st.ended){
      go.hidden = true; setLocked(false);
      note.textContent = 'Nghe xong rồi! Kiểm tra lại đáp án rồi bấm Chấm điểm nhé.';
    } else if(au.paused){
      go.hidden = false; go.textContent = st.pos > 1 ? 'Nghe tiếp từ ' + fmt(st.pos) : 'Bắt đầu nghe'; setLocked(false);
      note.textContent = msg || 'Audio đang dừng. Bấm nghe tiếp nhé.';
    } else {
      go.hidden = true; setLocked(false);
      note.textContent = msg || 'Đang nghe. Vừa nghe vừa điền đáp án nhé!';
    }
  }
  // Máy chủ không cho nhảy tới giữa file đang phát trực tuyến → tải trọn file về rồi phát từ bản đó
  var blobP = null, blobUrl = null;
  function loadBlob(){
    if(blobUrl) return Promise.resolve(blobUrl);
    if(location.protocol === 'file:') return Promise.reject(new Error('file'));
    if(blobP) return blobP;
    if(!window.fetch) return Promise.reject(new Error('nofetch'));
    blobP = fetch(SRC, { cache: 'no-store' }).then(function(r){ if(!r.ok) throw new Error('http'); return r.blob(); }).then(function(b){
      blobUrl = URL.createObjectURL(b);
      var t = au.currentTime || 0, playing = !au.paused;
      if(au.src !== blobUrl){
        au.src = blobUrl;
        au.addEventListener('loadedmetadata', function(){ try{ if(t > 0) au.currentTime = t; }catch(e){} if(playing){ var p = au.play(); if(p && p.catch) p.catch(function(){}); } }, { once: true });
      }
      return blobUrl;
    });
    blobP.catch(function(){ blobP = null; });
    return blobP;
  }
  var LA = { src: SRC, el: au, ready: function(){ return !!blobUrl; }, load: loadBlob };
  window.I8_LAUDIOS[SECTION] = LA; if(SECTION === 'listening') window.I8_LAUDIO = LA;

  function play(){
    if(st.done) return;
    if(st.pos > 1 && !blobUrl){ // nghe tiếp sau khi tải lại trang: cần bản tải trọn để nhảy đúng chỗ
      go.disabled = true; go.textContent = 'Đang tải audio…';
      loadBlob().then(function(){ go.disabled = false; go.textContent = 'Bấm để nghe tiếp từ ' + fmt(st.pos); msg = 'Tải xong rồi, em bấm nghe tiếp nhé.'; render(); },
                      function(){ go.disabled = false; msg = 'Chưa tải được audio, em kiểm tra mạng rồi bấm lại nhé.'; render(); });
      return;
    }
    msg = '';
    if(!au.src) au.src = blobUrl || SRC;
    var from = st.pos > 1 ? st.pos : 0;
    function seek(){ if(from && Math.abs(au.currentTime - from) > 1){ try{ au.currentTime = from; }catch(e){} } }
    if(au.readyState >= 1) seek(); else au.addEventListener('loadedmetadata', seek, { once: true });
    var first = !st.started;
    st.started = true; save();
    var p = au.play();
    if(p && p.catch) p.catch(function(){ msg = 'Chưa phát được audio. Em bấm lại nút nghe nhé.'; render(); });
    if(first){ try{ window.dispatchEvent(new CustomEvent('i8:reset', { detail: { section: SECTION } })); }catch(e){} }
    render();
  }
  go.addEventListener('click', play);
  lockGo.addEventListener('click', function(){ play(); try{ lq.scrollIntoView({ block: 'nearest' }); }catch(e){} });

  var lastSave = 0;
  au.addEventListener('timeupdate', function(){
    if(st.done){ render(); return; }
    if(au.currentTime > 0.5) st.pos = au.currentTime;
    if(Date.now() - lastSave > 2000){ lastSave = Date.now(); save(); }
    render();
  });
  // không cho tua trong lúc làm bài
  au.addEventListener('seeking', function(){
    if(st.done || !st.started) return;
    if(Math.abs(au.currentTime - st.pos) > 3 && st.pos > 1) au.currentTime = st.pos;
  });
  ['play', 'pause', 'playing'].forEach(function(n){ au.addEventListener(n, function(){ if(n === 'playing') msg = ''; render(); }); });
  au.addEventListener('waiting', function(){ if(!st.done){ msg = 'Đang tải audio, chờ chút nhé…'; render(); } });
  au.addEventListener('error', function(){ msg = 'Không tải được audio. Em kiểm tra mạng rồi bấm nghe lại nhé.'; render(); });
  au.addEventListener('ended', function(){ if(!st.done){ st.ended = true; st.pos = TOTAL; save(); render(); } });

  reset.addEventListener('click', function(){
    if(reset.dataset.arm !== '1'){ reset.dataset.arm = '1'; reset.textContent = 'Bấm lần nữa: xoá đáp án và nghe lại từ đầu'; setTimeout(function(){ reset.dataset.arm = ''; reset.textContent = 'Làm lại từ đầu'; }, 4000); return; }
    reset.dataset.arm = ''; reset.textContent = 'Làm lại từ đầu';
    try{ au.pause(); au.currentTime = 0; }catch(e){}
    st = { pos: 0, started: false, ended: false, done: false }; msg = ''; save();
    try{ window.dispatchEvent(new CustomEvent('i8:reset', { detail: { section: SECTION } })); }catch(e){}
    lq.querySelectorAll('input').forEach(function(x){
      if(x.type === 'radio' || x.type === 'checkbox'){ x.checked = false; x.disabled = false; } else x.value = '';
      x.classList.remove('ok', 'bad');
    });
    lq.querySelectorAll('.ok, .bad').forEach(function(x){ x.classList.remove('ok', 'bad'); });
    lq.dispatchEvent(new Event('input', { bubbles: true }));
    render();
  });

  // đã có bài nộp (kể cả nộp trên máy khác): chuyển sang chế độ nghe lại để tự sửa
  window.addEventListener('i8:lfix', function(ev){
    if(!ev.detail || ev.detail.section !== SECTION) return;
    loadBlob().catch(function(){});
    if(st.done) return;
    st.done = true; st.started = true; save();
    try{ au.pause(); }catch(e){}
    if(!au.src) au.src = SRC;
    msg = ''; render();
  });
  window.addEventListener('i8:submitted', function(ev){
    if(!ev.detail || ev.detail.section !== SECTION) return;
    st.done = true; st.started = true; save();
    try{ au.pause(); }catch(e){}
    if(!au.src) au.src = SRC;
    loadBlob().catch(function(){});
    try{ localStorage.setItem(SECTION === 'listening' ? 'i8-listen-done' : 'i8-listen-done-' + SECTION, '1'); }catch(e){}
    msg = ''; render();
  });

  // gắn vào đồng hồ chung để phần nộp bài biết em đang làm lại
  var T = window.I8_TIMER || {};
  var base = { elapsed: T.elapsed, done: T.done, active: T.active };
  window.I8_TIMER = {
    elapsed: function(s){ return s === SECTION ? null : (base.elapsed ? base.elapsed(s) : null); },
    done: function(s){ return s === SECTION ? !!st.done : (base.done ? base.done(s) : false); },
    active: function(s){ return s === SECTION ? (st.started && !st.done) : (base.active ? base.active(s) : false); }
  };
  if(st.done){ au.src = SRC; au.preload = 'metadata'; }
  if(st.started && !st.done && st.pos > 1) loadBlob().catch(function(){});
  render();
  }
})();
