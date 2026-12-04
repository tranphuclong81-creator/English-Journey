
/* Nghe nhạc (phát ngẫu nhiên): máy phát ở cấp trang, nhạc không dừng khi đổi tab. Thêm bài: thêm 1 dòng vào TRACKS + file trong music/ */
(function(){
  var TRACKS = [
    { t: 'Bài hát 5', src: 'music/bai-5.mp3', id: 5 },
    { t: 'Bài hát 23', src: 'music/bai-23.mp3', id: 23 },
    { t: 'Bài hát 43', src: 'music/bai-43.mp3', id: 43 },
    { t: 'Bài hát 44', src: 'music/bai-44.mp3', id: 44 },
    { t: 'Bài hát 45', src: 'music/bai-45.mp3', id: 45 },
    { t: 'Bài hát 46', src: 'music/bai-46.mp3', id: 46 },
    { t: 'Bài hát 47', src: 'music/bai-47.mp3', id: 47 },
    { t: 'Bài hát 48', src: 'music/bai-48.mp3', id: 48 },
    { t: 'Bài hát 49', src: 'music/bai-49.mp3', id: 49 },
    { t: 'Bài hát 50', src: 'music/bai-50.mp3', id: 50 },
    { t: 'Bài hát 51', src: 'music/bai-51.mp3', id: 51 },
    { t: 'Bài hát 52', src: 'music/bai-52.mp3', id: 52 },
    { t: 'Bài hát 53', src: 'music/bai-53.mp3', id: 53 },
    { t: 'Bài hát 54', src: 'music/bai-54.mp3', id: 54 },
    { t: 'Bài hát 55', src: 'music/bai-55.mp3', id: 55 },
    { t: 'Bài hát 56', src: 'music/bai-56.mp3', id: 56 },
    { t: 'Bài hát 57', src: 'music/bai-57.mp3', id: 57 },
    { t: 'Bài hát 58', src: 'music/bai-58.mp3', id: 58 },
    { t: 'Bài hát 59', src: 'music/bai-59.mp3', id: 59 },
    { t: 'Bài hát 60', src: 'music/bai-60.mp3', id: 60 },
    { t: 'Bài hát 61', src: 'music/bai-61.mp3', id: 61 },
    { t: 'Bài hát 62', src: 'music/bai-62.mp3', id: 62 },
    { t: 'Bài hát 63', src: 'music/bai-63.mp3', id: 63 },
    { t: 'Bài hát 64', src: 'music/bai-64.mp3', id: 64 },
    { t: 'Bài hát 65', src: 'music/bai-65.mp3', id: 65 },
    { t: 'Bài hát 66', src: 'music/bai-66.mp3', id: 66 }
  ];
  var list = document.createElement('div');
  var au = new Audio(); au.preload = 'none'; var cur = -1, tries = 0;
  var mini = document.createElement('div'); mini.className = 'mu-mini'; mini.hidden = false;
  mini.innerHTML = '<button type="button" class="mu-pp" aria-label="Phát hoặc dừng">▶</button><span class="mu-t" aria-live="off">🎧 Nghe nhạc</span><button type="button" class="mu-nx" aria-label="Bài tiếp theo">⏭</button>';
  document.body.appendChild(mini);
  function place(){ var t = document.querySelector('.rm-mini'), h = 0; if(t && t.getClientRects().length){ var r = t.getBoundingClientRect(); h = Math.max(0, window.innerHeight - r.top); } mini.style.bottom = (h ? h + 8 : 16) + 'px'; }
  setInterval(function(){ place(); }, 700); window.addEventListener('resize', place);
  var pp = mini.querySelector('.mu-pp'), tt = mini.querySelector('.mu-t'), nx = mini.querySelector('.mu-nx');
  var rows = []; place();
  TRACKS.forEach(function(k, i){
    var r = document.createElement('div'); r.className = 'mu-row';
    r.innerHTML = '<button type="button" class="mu-play" aria-label="Phát"></button><div class="mu-name"></div><div class="mu-bar"><i></i></div>';
    r.querySelector('.mu-name').textContent = k.t;
    r.querySelector('.mu-play').onclick = function(){ if(cur === i) toggle(); else play(i); };
    r.querySelector('.mu-bar').onclick = function(e){ if(cur !== i || !au.duration) return; var b = this.getBoundingClientRect(); au.currentTime = au.duration * Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); };
    list.appendChild(r); rows.push(r);
  });
  function ui(){
    var on = cur >= 0 && !au.paused;
    pp.textContent = on ? '⏸' : '▶'; nx.hidden = TRACKS.length < 2;
    rows.forEach(function(r, i){ if(!r.firstChild.textContent) r.firstChild.textContent = '▶'; var a = i === cur; r.classList.toggle('on', a); r.querySelector('.mu-play').textContent = (a && on) ? '⏸' : '▶'; if(!a) r.querySelector('.mu-bar i').style.width = '0'; });
  }
  function ducked(v){ try{ if(window.I8_SND && I8_SND.duck) I8_SND.duck(v); }catch(e){} }
  function play(i){
    cur = i; tries = 0; au.src = TRACKS[i].src; tt.textContent = '🎧 ' + TRACKS[i].t; place(); document.body.classList.add('has-mp');
    var p = au.play(); if(p && p.catch) p.catch(function(){ ui(); }); ducked(true); ui();
    try{ if(window.I8_ACT) I8_ACT.hit('m', 'b' + (TRACKS[i].id || (i + 1)), TRACKS[i].t); }catch(e){}
  }
  function toggle(){ if(cur < 0){ play(rnd()); return; } if(au.paused){ var p = au.play(); if(p && p.catch) p.catch(function(){}); ducked(true); } else { au.pause(); ducked(false); } ui(); }
  function rnd(){ var n = TRACKS.length, k = Math.floor(Math.random() * n); if(n > 1 && k === cur) k = (k + 1 + Math.floor(Math.random() * (n - 1))) % n; return k; }
  function next(){ if(!TRACKS.length) return; play(rnd()); }
  pp.onclick = toggle; nx.onclick = next;
  au.addEventListener('ended', function(){ if(TRACKS.length > 1) next(); else { au.currentTime = 0; ducked(false); ui(); } });
  au.addEventListener('pause', function(){ ui(); try{ if(window.I8_ACT) I8_ACT.end('m'); }catch(e){} });
  au.addEventListener('play', function(){ ui(); try{ if(window.I8_ACT && cur >= 0) I8_ACT.begin('m', 'b' + (TRACKS[cur].id || (cur + 1)), TRACKS[cur].t, true); }catch(e){} });
  au.addEventListener('error', function(){ tt.textContent = 'Không tải được bài này'; ducked(false); ui(); });
  au.addEventListener('timeupdate', function(){ if(cur < 0 || !au.duration) return; var b = rows[cur] && rows[cur].querySelector('.mu-bar i'); if(b) b.style.width = (au.currentTime / au.duration * 100) + '%'; });
  rows.forEach(function(r){ r.querySelector('.mu-play').textContent = '▶'; });
  ui();
  if(!TRACKS.length) list.textContent = 'Chưa có bài nào.';
})();
