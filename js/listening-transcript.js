
/* ---------- Listening: transcript (mở sau khi tự sửa xong), bấm ▶ nghe đúng câu ---------- */
(function(){
  var PLAY = {};
  window.I8_LPLAY = function(t0, t1, btn, section){ var f = PLAY[section || 'listening']; return f ? f(t0, t1, btn) : false; };
  document.querySelectorAll('section.ls-test').forEach(setup);
  function setup(sec){
  var wrap = sec.querySelector('.lt-wrap'), locked = sec.querySelector('.lt-locked'); if(!wrap) return;
  var SECTION = sec.id, SRC = sec.dataset.src, owner = false, stage = '';
  function LA(){ return (window.I8_LAUDIOS || {})[SECTION]; }
  function show(){
    var open = owner || stage === 'done';
    wrap.hidden = !open; if(locked) locked.hidden = open || stage !== 'fix';
  }
  window.addEventListener('i8:lfix', function(ev){ if(!ev.detail || ev.detail.section !== SECTION) return; stage = ev.detail.stage; show(); });
  window.addEventListener('i8:reset', function(ev){ if(ev.detail && ev.detail.section === SECTION){ stage = ''; show(); } });
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){ owner = !!a.isOwner; show(); });

  var stopAt = null, cur = null, wait = null;
  function audio(){
    var L = LA(), a = (L && L.el) || sec.querySelector('.ls-review audio') || sec.querySelector('audio');
    if(a && !a.getAttribute('src') && !a.src) a.src = SRC;
    return a;
  }
  function idle(){ if(cur){ cur.classList.remove('playing'); if(cur.dataset.lab){ cur.innerHTML = cur.dataset.lab; } } cur = null; stopAt = null; }
  // phát đoạn [t0, t1]; el = nút (hoặc dòng transcript) đang bấm
  function playRange(t0, t1, el){
    var a = audio(), L = LA(); if(!a) return false;
    if(cur === el && !a.paused){ a.pause(); idle(); return true; }
    if(a && !a.paused) a.pause();
    idle();
    if(L && !L.ready()){
      if(wait === el) return true;
      if(wait && wait.dataset.lab) wait.innerHTML = wait.dataset.lab;
      wait = el; if(el.matches('button')){ el.dataset.lab = el.dataset.lab || el.innerHTML; el.textContent = 'Đang tải audio…'; }
      L.load().then(function(){
        if(wait !== el) return;
        wait = null; if(el.dataset.lab) el.innerHTML = el.dataset.lab;
        start(); 
      }, function(){ // không tải trọn được thì vẫn thử phát trực tiếp
        if(wait !== el) return;
        wait = null; if(el.dataset.lab) el.innerHTML = el.dataset.lab; start();
      });
      return true;
    }
    start(); return true;
    function start(){
      cur = el; el.classList.add('playing'); stopAt = t1;
      function seek(){ try{ a.currentTime = Math.max(0, t0); }catch(x){} }
      if(a.readyState >= 1) seek(); else a.addEventListener('loadedmetadata', seek, { once: true });
      var pr = a.play();
      if(pr && pr.catch) pr.catch(function(){ idle(); alertMsg(el, 'Tải xong rồi, bấm lại để nghe'); });
    }
  }
  function alertMsg(el, t){
    if(!el.matches('button')) return;
    el.dataset.lab = el.dataset.lab || el.innerHTML; el.textContent = t;
    setTimeout(function(){ if(cur !== el && el.dataset.lab) el.innerHTML = el.dataset.lab; }, 3500);
  }
  PLAY[SECTION] = playRange;
  wrap.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.lt-play'); if(!b) return;
    var p = b.closest('p'); if(!p) return;
    playRange(+p.dataset.t0, +p.dataset.t1, p);
  });
  setInterval(function(){
    var a = cur && audio();
    if(a && stopAt != null && !a.paused && a.currentTime >= stopAt){ a.pause(); idle(); }
    else if(a && a.paused && a.currentTime > 0 && a.readyState >= 2 && !a.seeking){ idle(); }
  }, 60);
  // bắt đầu tải sẵn khi vào bước tự sửa / transcript
  window.addEventListener('i8:lfix', function(ev){ if(!ev.detail || ev.detail.section !== SECTION) return; var L = LA(); if(L) L.load().catch(function(){}); });
  show();
  }
})();
