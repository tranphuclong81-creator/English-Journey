
/* ---------- Ôn tập tự do: 4 trò chơi từ chính sổ của em (không ảnh hưởng lịch ôn) ---------- */
(function(){
  var hero = document.querySelector('.due-hero'); if(!hero) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function mean(d){ return [d.lit, d.fig ? '(bóng) ' + d.fig : ''].filter(Boolean).join(' · '); }
  function pool(){ return (window.I8_WORDS || []).filter(function(d){ return d.word && (d.lit || d.fig); }); }
  var actx = null;
  function tone(ok){
    try{
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime + 0.01, o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? 'triangle' : 'sawtooth'; o.frequency.setValueAtTime(ok ? 784 : 196, t); if(ok) o.frequency.setValueAtTime(1046, t + 0.08);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ok ? 0.18 : 0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.25);
    }catch(e){}
  }
  var PRAISE = ['Giỏi quá!', 'Chuẩn luôn!', 'Đúng rồi!', 'Nhanh ghê!', 'Xuất sắc!'];

  var box = el('section', 'gm-box'); box.id = 'freePlay'; box.hidden = true;
  box.innerHTML = '<div class="gm-head"><h3>Ôn tập tự do</h3><button type="button" class="gm-x">Đóng</button></div><div class="gm-body"></div>';
  hero.parentNode.insertBefore(box, hero.nextSibling);
  var body = box.querySelector('.gm-body');
  box.querySelector('.gm-x').addEventListener('click', function(){ gen++; stopTimer(); box.hidden = true; });

  var GAMES = [
    { id: 'tf',    name: 'Đúng hay Sai',      desc: 'Nghĩa này có đúng với từ không?' },
    { id: 'mc',    name: 'Chọn đáp án',        desc: 'Chọn nghĩa đúng trong 4 nghĩa' },
    { id: 'match', name: 'Ghép cặp',           desc: 'Ghép từ với nghĩa của nó' },
    { id: 'speed', name: 'Nhanh tay lẹ mắt',   desc: '60 giây, chọn đúng càng nhiều càng tốt' }
  ];
  var timer = null, gen = 0;
  function stopTimer(){ if(timer){ clearInterval(timer); timer = null; } }
  function later(fn, ms){ var my = gen; setTimeout(function(){ if(my === gen) fn(); }, ms); }

  function menu(){
    gen++; stopTimer(); body.textContent = '';
    var n = pool().length;
    if(n < 4){ body.appendChild(el('p', 'gm-need', 'Em cần ghi ít nhất 4 từ vào sổ để chơi (hiện có ' + n + ' từ). Ghi thêm từ ở ô "Ghi từ mới" bên dưới nhé!')); return; }
    body.appendChild(el('p', 'gm-sub', 'Chơi bằng ' + n + ' từ trong sổ của em. Chơi tự do không làm thay đổi lịch ôn.'));
    var grid = el('div', 'gm-grid');
    GAMES.forEach(function(g, i){
      var b = el('button', 'gm-tile'); b.type = 'button';
      b.appendChild(el('span', 'gm-no', String(i + 1)));
      b.appendChild(el('b', null, g.name)); b.appendChild(el('span', null, g.desc));
      b.addEventListener('click', function(){ start(g.id); });
      grid.appendChild(b);
    });
    body.appendChild(grid);
  }
  function finish(title, right, total, again){
    stopTimer(); body.textContent = '';
    var d = el('div', 'gm-end');
    d.appendChild(el('div', 'gm-score', right + '/' + total));
    d.appendChild(el('h4', null, title));
    d.appendChild(el('p', null, right === total ? 'Không sai câu nào, quá đỉnh! Thầy khen!' : right >= total * 0.7 ? 'Làm tốt lắm! Ôn thêm chút nữa là nhớ hết.' : 'Không sao, chơi lại vài lần là nhớ thôi. Cố gắng lên!'));
    var row = el('div', 'gm-row');
    var a = el('button', 'gm-btn', 'Chơi lại'); a.type = 'button'; a.addEventListener('click', function(){ gen++; stopTimer(); again(); });
    var m = el('button', 'gm-btn alt', 'Chọn trò khác'); m.type = 'button'; m.addEventListener('click', menu);
    row.appendChild(a); row.appendChild(m); d.appendChild(row); body.appendChild(d);
  }
  function header(title, info){ var h = el('div', 'gm-top'); h.appendChild(el('b', null, title)); var i = el('span', 'gm-info', info || ''); h.appendChild(i); body.appendChild(h); return i; }

  /* 1. Đúng hay Sai */
  function playTF(){
    var P = shuffle(pool()), rounds = P.slice(0, Math.min(10, P.length)), k = 0, right = 0;
    function q(){
      body.textContent = '';
      if(k >= rounds.length) return finish('Đúng hay Sai', right, rounds.length, playTF);
      var info = header('Đúng hay Sai', 'Câu ' + (k + 1) + '/' + rounds.length + ' · đúng ' + right);
      var d = rounds[k], truth = Math.random() < 0.5, shown = d;
      if(!truth){ var others = P.filter(function(x){ return x !== d && mean(x) !== mean(d); }); if(others.length) shown = others[Math.floor(Math.random() * others.length)]; else truth = true; }
      var card = el('div', 'gm-card');
      card.appendChild(el('div', 'gm-word', d.word));
      card.appendChild(el('div', 'gm-eq', 'nghĩa là'));
      card.appendChild(el('div', 'gm-mean', mean(shown)));
      body.appendChild(card);
      var row = el('div', 'gm-row'), fb = el('p', 'gm-fb');
      [['Đúng', true], ['Sai', false]].forEach(function(o){
        var b = el('button', 'gm-btn big ' + (o[1] ? 'yes' : 'no'), o[0]); b.type = 'button';
        b.addEventListener('click', function(){
          row.querySelectorAll('button').forEach(function(x){ x.disabled = true; });
          var ok = o[1] === truth; if(ok) right++; tone(ok);
          if(ok){ fb.textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)]; } else { fb.textContent = ''; fb.appendChild(el('span', null, 'Chưa đúng: "' + d.word + '" nghĩa là ')); var ms2 = el('span', null, mean(d)); ms2.setAttribute('data-ugc', '1'); fb.appendChild(ms2); }
          fb.className = 'gm-fb ' + (ok ? 'ok' : 'bad');
          later(function(){ k++; q(); }, ok ? 800 : 1800);
        });
        row.appendChild(b);
      });
      body.appendChild(row); body.appendChild(fb);
    }
    q();
  }

  /* 2 & 4. Chọn đáp án / Nhanh tay lẹ mắt */
  function choiceQ(P, d, askWord){
    var wrong = shuffle(P.filter(function(x){ return x !== d && (askWord ? x.word !== d.word : mean(x) !== mean(d)); })).slice(0, 3);
    return { d: d, opts: shuffle([d].concat(wrong)) };
  }
  function playMC(){
    var P = shuffle(pool()), rounds = P.slice(0, Math.min(10, P.length)), k = 0, right = 0;
    function q(){
      body.textContent = '';
      if(k >= rounds.length) return finish('Chọn đáp án', right, rounds.length, playMC);
      header('Chọn đáp án', 'Câu ' + (k + 1) + '/' + rounds.length + ' · đúng ' + right);
      var Q = choiceQ(P, rounds[k], false);
      var card = el('div', 'gm-card'); card.appendChild(el('div', 'gm-word', Q.d.word)); card.appendChild(el('div', 'gm-eq', 'nghĩa là gì?')); body.appendChild(card);
      var grid = el('div', 'gm-opts'), fb = el('p', 'gm-fb');
      Q.opts.forEach(function(o){
        var b = el('button', 'gm-opt', mean(o)); b.type = 'button';
        b.addEventListener('click', function(){
          grid.querySelectorAll('button').forEach(function(x){ x.disabled = true; if(x.textContent === mean(Q.d)) x.classList.add('ok'); });
          var ok = o === Q.d; if(ok) right++; else b.classList.add('bad'); tone(ok);
          fb.textContent = ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Đáp án đúng đã tô xanh.'; fb.className = 'gm-fb ' + (ok ? 'ok' : 'bad');
          later(function(){ k++; q(); }, ok ? 800 : 1600);
        });
        grid.appendChild(b);
      });
      body.appendChild(grid); body.appendChild(fb);
    }
    q();
  }
  function playSpeed(){
    var P = pool(), left = 60, right = 0, total = 0, best = 0;
    try{ best = +localStorage.getItem('i8-speed-best') || 0; }catch(e){}
    body.textContent = '';
    var info = header('Nhanh tay lẹ mắt', '');
    var clock = el('div', 'gm-clock', '60'); body.appendChild(clock);
    var card = el('div', 'gm-card'), grid = el('div', 'gm-opts');
    body.appendChild(card); body.appendChild(grid);
    function upd(){ info.textContent = 'Đúng ' + right + ' · kỷ lục ' + best; clock.textContent = left; clock.classList.toggle('hot', left <= 10); }
    function q(){
      var Q = choiceQ(P, P[Math.floor(Math.random() * P.length)], true);
      card.textContent = ''; card.appendChild(el('div', 'gm-mean big', mean(Q.d))); card.appendChild(el('div', 'gm-eq', 'là từ nào?'));
      grid.textContent = '';
      Q.opts.forEach(function(o){
        var b = el('button', 'gm-opt word', o.word); b.type = 'button';
        b.addEventListener('click', function(){
          total++;
          if(o === Q.d){ right++; tone(true); q(); }
          else { tone(false); b.classList.add('bad'); b.disabled = true; }
          upd();
        });
        grid.appendChild(b);
      });
    }
    upd(); q();
    timer = setInterval(function(){
      left--; upd();
      if(left <= 0){
        stopTimer();
        var rec = right > best; if(rec){ try{ localStorage.setItem('i8-speed-best', String(right)); }catch(e){} }
        finish(rec ? 'Kỷ lục mới!' : 'Hết giờ!', right, Math.max(total, right), playSpeed);
      }
    }, 1000);
  }

  /* 3. Ghép cặp */
  function playMatch(){
    var P = shuffle(pool()).slice(0, Math.min(6, pool().length)), done = 0, miss = 0, pick = null;
    body.textContent = '';
    var info = header('Ghép cặp', 'Ghép đúng ' + done + '/' + P.length);
    var cols = el('div', 'gm-match'), L = el('div', 'gm-col'), R = el('div', 'gm-col');
    shuffle(P).forEach(function(d){ var b = el('button', 'gm-opt word', d.word); b.type = 'button'; b._d = d; L.appendChild(b); });
    shuffle(P).forEach(function(d){ var b = el('button', 'gm-opt', mean(d)); b.type = 'button'; b._d = d; R.appendChild(b); });
    cols.appendChild(L); cols.appendChild(R); body.appendChild(cols);
    var fb = el('p', 'gm-fb', 'Bấm một từ bên trái, rồi bấm nghĩa của nó bên phải.'); body.appendChild(fb);
    function click(b, side){
      if(b.disabled) return;
      if(!pick || pick.side === side){
        if(pick) pick.b.classList.remove('sel');
        pick = { b: b, side: side }; b.classList.add('sel'); return;
      }
      var a = pick.b; a.classList.remove('sel'); pick = null;
      if(a._d === b._d){
        a.disabled = b.disabled = true; a.classList.add('ok'); b.classList.add('ok'); done++; tone(true);
        info.textContent = 'Ghép đúng ' + done + '/' + P.length;
        if(done === P.length) later(function(){ finish('Ghép cặp', P.length - Math.min(miss, P.length), P.length, playMatch); }, 600);
      } else {
        miss++; tone(false); a.classList.add('bad'); b.classList.add('bad');
        setTimeout(function(){ a.classList.remove('bad'); b.classList.remove('bad'); }, 500);
      }
    }
    L.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ click(b, 'L'); }); });
    R.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){ click(b, 'R'); }); });
  }

  function start(id){ gen++; stopTimer(); ({ tf: playTF, mc: playMC, match: playMatch, speed: playSpeed })[id](); try{ box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){} }
  window.I8_OPEN_FREE = function(){ box.hidden = false; menu(); try{ box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){} };
})();
