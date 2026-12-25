
/* ---------- Bấm giờ 20 phút cho mỗi passage: phải bấm giờ mới mở được bài ---------- */
(function(){
  var LIMIT = 20 * 60;
  var timers = {};
  var actx = null;
  function beep(freqs, len){
    try{
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === 'suspended') actx.resume();
      var t = actx.currentTime + 0.02;
      freqs.forEach(function(f, i){
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i*0.18); g.gain.exponentialRampToValueAtTime(0.25, t + i*0.18 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i*0.18 + (len || 0.3));
        o.connect(g); g.connect(actx.destination); o.start(t + i*0.18); o.stop(t + i*0.18 + (len || 0.3) + 0.05);
      });
    }catch(e){}
  }
  function fmt(s){ var neg = s < 0; s = Math.abs(Math.round(s)); return (neg ? '+' : '') + String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s % 60).padStart(2,'0'); }

  document.querySelectorAll('section.card').forEach(function(sec){
    var split = sec.querySelector('.split'), sb = sec.querySelector('.submit-box');
    if(!split || !sb || !sec.querySelector('.passage')) return;
    var week = +sb.dataset.week || 1, label = sb.dataset.label || 'Reading';
    var KEY = 'i8-timer-w' + week + '-' + sec.id;
    var st = { acc: 0, start: 0, running: false, done: false, warned: false, over: false };
    try{ var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if(sv && typeof sv === 'object') Object.keys(st).forEach(function(k){ if(k in sv) st[k] = sv[k]; }); }catch(e){}
    function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} }
    function elapsed(){ return st.acc + (st.running ? (Date.now() - st.start) / 1000 : 0); }
    function started(){ return st.running || st.acc > 0 || st.done; }

    // thanh đồng hồ
    var bar = document.createElement('div'); bar.className = 'tm-bar';
    bar.innerHTML = '<div class="tm-clock" aria-live="off">20:00</div>' +
      '<div class="tm-info"><b class="tm-state"></b><span class="tm-sub"></span></div>' +
      '<div class="tm-btns"><button type="button" class="tm-go"></button><button type="button" class="tm-reset" hidden>Làm lại từ đầu</button></div>';
    var clock = bar.querySelector('.tm-clock'), stateEl = bar.querySelector('.tm-state'), subEl = bar.querySelector('.tm-sub');
    var go = bar.querySelector('.tm-go'), reset = bar.querySelector('.tm-reset');
    var anchor = sec.querySelector('.hl-bar') || split;
    anchor.parentNode.insertBefore(bar, anchor);

    // lớp khoá phủ lên bài
    var wrap = document.createElement('div'); wrap.className = 'tm-wrap';
    split.parentNode.insertBefore(wrap, split); wrap.appendChild(split);
    var lock = document.createElement('div'); lock.className = 'tm-lock';
    lock.innerHTML = '<div class="tm-lock-card"><div class="tm-lock-k">Bấm giờ để bắt đầu</div>' +
      '<p class="tm-lock-t"></p><button type="button" class="tm-lock-go"></button></div>';
    wrap.appendChild(lock);
    var lockGo = lock.querySelector('.tm-lock-go'), lockT = lock.querySelector('.tm-lock-t');

    function setLocked(on){
      wrap.classList.toggle('locked', on);
      lock.hidden = !on;
      try{ split.inert = on; }catch(e){}
      if(on) split.setAttribute('aria-hidden', 'true'); else split.removeAttribute('aria-hidden');
    }
    function render(){
      var e = elapsed(), left = LIMIT - e;
      clock.textContent = st.done ? fmt(e) : fmt(left);
      bar.classList.toggle('warn', !st.done && st.running && left <= 300 && left > 0);
      bar.classList.toggle('over', !st.done && left <= 0);
      bar.classList.toggle('done', st.done);
      reset.hidden = !started();
      if(st.done){
        stateEl.textContent = 'Xong.';
        subEl.textContent = ' Làm trong ' + fmt(e) + (e > LIMIT ? ' (quá giờ)' : '') + '.';
        go.hidden = true; setLocked(false);
      } else if(!started()){
        stateEl.textContent = '20 phút.';
        subEl.textContent = ' Bấm giờ mới làm được bài.';
        go.hidden = false; go.textContent = 'Bắt đầu';
        lockT.textContent = 'Em có 20 phút cho passage này.';
        lockGo.textContent = 'Bắt đầu 20 phút'; setLocked(true);
      } else if(!st.running){
        stateEl.textContent = 'Đang tạm dừng.';
        subEl.textContent = '';
        go.hidden = false; go.textContent = 'Làm tiếp';
        lockT.textContent = 'Em đã dùng ' + fmt(e) + ', còn ' + fmt(Math.max(0, left)) + '.';
        lockGo.textContent = 'Làm tiếp'; setLocked(true);
      } else {
        go.hidden = false; go.textContent = 'Tạm dừng';
        if(left > 0){
          stateEl.textContent = left <= 300 ? 'Còn dưới 5 phút!' : 'Đang làm bài.';
          subEl.textContent = left <= 300 ? ' Kiểm tra lại rồi bấm chấm điểm nhé.' : ' Cố gắng lên!';
        } else {
          stateEl.textContent = 'Hết giờ!';
          subEl.textContent = ' Bấm chấm điểm ngay nhé.';
        }
        setLocked(false);
      }
    }
    function startOrToggle(){
      if(st.done) return;
      if(st.running){ st.acc = elapsed(); st.running = false; }
      else { st.start = Date.now(); st.running = true; if(!st.acc){ beep([660, 880], 0.25); try{ window.dispatchEvent(new CustomEvent('i8:reset', { detail: { section: sb.dataset.section } })); }catch(e){} } }
      save(); render();
    }
    go.addEventListener('click', startOrToggle);
    lockGo.addEventListener('click', function(){ startOrToggle(); try{ split.querySelector('.passage').scrollIntoView({ block: 'nearest' }); }catch(e){} });
    reset.addEventListener('click', function(){
      if(reset.dataset.arm !== '1'){ reset.dataset.arm = '1'; reset.textContent = 'Bấm lần nữa: xoá đáp án và đặt lại giờ'; setTimeout(function(){ reset.dataset.arm = ''; reset.textContent = 'Làm lại từ đầu'; }, 4000); return; }
      reset.dataset.arm = ''; reset.textContent = 'Làm lại từ đầu';
      st = { acc: 0, start: 0, running: false, done: false, warned: false, over: false }; save();
      try{ window.dispatchEvent(new CustomEvent('i8:reset', { detail: { section: sb.dataset.section } })); }catch(e){}
      split.querySelectorAll('.pane-q input').forEach(function(x){
        if(x.type === 'radio' || x.type === 'checkbox'){ x.checked = false; x.disabled = false; } else x.value = '';
        x.classList.remove('ok', 'bad');
      });
      split.querySelectorAll('.ok, .bad').forEach(function(x){ x.classList.remove('ok', 'bad'); });
      split.querySelectorAll('[id^="res-"]').forEach(function(x){ x.hidden = true; });
      split.querySelectorAll('[id^="ans-"]').forEach(function(x){ x.hidden = true; });
      split.querySelectorAll('.reveal-btn').forEach(function(b){ b.textContent = 'Xem đáp án'; });
      var pq = split.querySelector('.pane-q'); if(pq) pq.dispatchEvent(new Event('input', { bubbles: true }));
      render();
    });

    // nhận biết nộp bài
    window.addEventListener('i8:submitted', function(ev){
      if(!ev.detail || ev.detail.section !== sb.dataset.section) return;
      st.acc = elapsed(); st.running = false; st.done = true; save(); render();
    });

    setInterval(function(){
      if(!st.running) return;
      var left = LIMIT - elapsed();
      if(left <= 300 && !st.warned){ st.warned = true; save(); beep([880, 880], 0.18); }
      if(left <= 0 && !st.over){ st.over = true; save(); beep([988, 784, 659], 0.35); }
      render();
    }, 1000);
    render();
    timers[sb.dataset.section] = { elapsed: function(){ return started() ? Math.round(elapsed()) : null; }, done: function(){ return !!st.done; }, active: function(){ return started() && !st.done; } };
  });

  window.I8_TIMER = { elapsed: function(section){ var t = timers[section]; return t ? t.elapsed() : null; }, done: function(section){ var t = timers[section]; return t ? t.done() : false; }, active: function(section){ var t = timers[section]; return t ? t.active() : false; } };
})();
