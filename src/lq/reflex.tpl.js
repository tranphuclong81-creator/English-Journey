/* ---------- Luyện tập Listening · Nghe phản xạ ngẫu nhiên ----------
   Bấm 1 lần: băng phát ngẫu nhiên 1–4 câu liền nhau, lấy từ các đề Listening cũ. Học sinh ghi lại điều vừa nghe (câu hoặc ý, không cần đúng ngữ pháp).
   Chấm tương đối: so với các từ khóa tự rút ra từ câu gốc (bỏ từ nối, chấp nhận khác đuôi từ, số viết chữ/số). Dữ liệu: src/lq/ (chạy build.sh). */
(function(){
  var SRC = /*DATA*/;
  var host = null, back0 = null, au = null, auSrc = '', stopAt = null, tm = null, cur = null, KEY = 'i8-reflex-v1', stat = {n:0, sum:0, hist:[]}, len = 0, slow = false;
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if(sv && sv.n) stat = sv; }catch(e){}
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(stat)); }catch(e){} }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function musicPause(){ try{ var b = document.querySelector('.mu-mini .mu-pp'); if(b && b.textContent.indexOf('⏸') >= 0) b.click(); }catch(e){} }
  function rnd(n){ return Math.floor(Math.random() * n); }
  var STOP = 'a an the and or but so if of to in on at by for with from as is are was were be been being am do does did have has had i you he she it we they me him her us them my your his its our their this that these those there here not no yes just very really quite also too then than well oh um uh okay ok right yeah actually probably maybe will would can could should shall may might must what which who whom whose when where why how all any some about into over up down out off again more most much many one ones got get going gonna let lets like say said says see know think mean sure thing things lot bit kind sort pretty still even only now'.split(' ');
  var SW = {}; STOP.forEach(function(w){ SW[w] = 1; });
  var NUM = {zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,hundred:100,first:1,second:2,third:3,half:'half'};
  function toks(s){ return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/n't\b/g,' not').replace(/'(s|re|ve|ll|d|m)\b/g,'').replace(/[^a-z0-9£$%\s]/g,' ').split(/\s+/).filter(Boolean); }
  function stem(w){
    w = w.replace(/^(\d+)(st|nd|rd|th)$/,'$1');
    if(/^\d+$/.test(w)) return w;
    if(NUM[w] != null) return String(NUM[w]);
    w = w.replace(/(ies)$/,'y').replace(/(ing|ed|es|ly|s)$/,'');
    return w.length > 5 ? w.slice(0, 5) : w;
  }
  function keys(text){
    var out = [], seen = {};
    toks(text).forEach(function(w){
      var num = /^\d/.test(w) || NUM[w] != null;
      if(!num && (SW[w] || w.length < 3)) return;
      var st = stem(w); if(seen[st]) return; seen[st] = 1;
      out.push({w: w, st: st});
    });
    return out;
  }
  function grade(text, ans){
    var have = {}; toks(ans).forEach(function(w){ have[stem(w)] = 1; });
    var ks = keys(text), hit = 0;
    ks.forEach(function(k){ k.ok = !!have[k.st]; if(k.ok) hit++; });
    return {ks: ks, hit: hit, n: ks.length};
  }
  // ---- chọn ngẫu nhiên 1–4 câu liền nhau
  function ok(s){ return s[4].split(/\s+/).length >= 5 && s[1] - s[0] >= 1.5 && s[1] - s[0] <= 16; }
  function pick(n){
    for(var tries = 0; tries < 200; tries++){
      var b = SRC[rnd(SRC.length)], i = rnd(b.S.length), run = [];
      while(run.length < n && i + run.length < b.S.length){
        var s = b.S[i + run.length];
        if(!ok(s) || (run.length && (s[2] !== run[0][2] || s[0] - run[run.length - 1][1] > 1.5))) break;
        run.push(s);
      }
      if(run.length === n && run[n - 1][1] - run[0][0] <= 40) return {b: b, run: run};
    }
    return null;
  }
  // ---- audio
  function audio(src){
    if(!au){
      au = new Audio(); au.preload = 'auto';
      au.addEventListener('ended', idle);
    }
    if(auSrc !== src){ au.src = src; auSrc = src; }
    return au;
  }
  function idle(){ if(tm){ clearInterval(tm); tm = null; } stopAt = null; var b = host && host.querySelector('.rf-play'); if(b){ b.classList.remove('on'); b.textContent = b.dataset.lab; } }
  function stop(){ idle(); if(au){ try{ au.pause(); }catch(e){} } }
  function play(t0, t1, btn){
    musicPause();
    var a = audio(cur.b.aud);
    if(tm){ clearInterval(tm); tm = null; }
    function go(){
      a.currentTime = Math.max(0, t0 - .15); a.playbackRate = slow ? .8 : 1; stopAt = t1 + .3;
      var p = a.play(); if(p && p.catch) p.catch(function(){});
      tm = setInterval(function(){ if(stopAt != null && a.currentTime >= stopAt){ a.pause(); idle(); } }, 70);
    }
    if(a.readyState >= 1) go(); else { a.addEventListener('loadedmetadata', function f(){ a.removeEventListener('loadedmetadata', f); go(); }); try{ a.load(); }catch(e){} }
  }
  function playAll(){ play(cur.run[0][0], cur.run[cur.run.length - 1][1]); }
  // ---- giao diện
  function css(){
    if(document.getElementById('rf-css')) return;
    var s = document.createElement('style'); s.id = 'rf-css';
    s.textContent = '.rf-wrap{max-width:760px}.rf-ttl{margin:4px 0 4px;font-size:22px}.rf-sub{margin:0 0 14px;color:var(--ink-muted);font-size:14px;line-height:1.5}' +
      '.rf-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}.rf-lab{font-size:13px;color:var(--ink-muted);margin-right:4px}' +
      '.rf-chip{border:1px solid var(--border,#d9d9d9);background:transparent;color:inherit;border-radius:999px;padding:6px 14px;font-size:14px;cursor:pointer}.rf-chip.on{background:var(--accent,#2563eb);border-color:var(--accent,#2563eb);color:#fff}' +
      '.rf-go{display:block;width:100%;margin:16px 0 6px;padding:18px;border-radius:14px;border:0;background:var(--accent,#2563eb);color:#fff;font-size:18px;font-weight:600;cursor:pointer}' +
      '.rf-play{padding:12px 18px;border-radius:12px;border:1px solid var(--accent,#2563eb);background:transparent;color:var(--accent,#2563eb);font-size:16px;font-weight:600;cursor:pointer}.rf-play.on{background:var(--accent,#2563eb);color:#fff}' +
      '.rf-ta{width:100%;min-height:130px;box-sizing:border-box;margin:12px 0 8px;padding:12px;border-radius:12px;border:1px solid var(--border,#d9d9d9);font:inherit;font-size:16px;line-height:1.5;background:transparent;color:inherit;resize:vertical}' +
      '.rf-b{padding:11px 18px;border-radius:10px;border:1px solid var(--border,#d9d9d9);background:transparent;color:inherit;font-size:15px;cursor:pointer}.rf-b.p{background:var(--accent,#2563eb);border-color:var(--accent,#2563eb);color:#fff;font-weight:600}' +
      '.rf-tag{display:inline-block;font-size:12px;color:var(--ink-muted);margin-bottom:4px}' +
      '.rf-res{margin-top:14px;padding:14px;border-radius:14px;border:1px solid var(--border,#d9d9d9)}.rf-big{font-size:20px;font-weight:700;margin-bottom:4px}.rf-ok{color:#16a34a}.rf-mid{color:#d97706}.rf-bad{color:#dc2626}' +
      '.rf-k{display:inline-block;margin:3px 4px 3px 0;padding:3px 10px;border-radius:999px;font-size:14px}.rf-k.y{background:#16a34a22;color:#15803d}.rf-k.n{background:#dc262622;color:#b91c1c}' +
      '.rf-s{margin:10px 0;padding:10px 12px;border-radius:10px;background:var(--surface-2,#00000008);font-size:15px;line-height:1.55}.rf-s button{margin-left:6px;border:0;background:transparent;cursor:pointer;font-size:15px}.rf-s mark{background:#fde68a;color:inherit;padding:0 2px;border-radius:3px}' +
      '.rf-st{font-size:13px;color:var(--ink-muted);margin-top:14px}';
    document.head.appendChild(s);
  }
  function home(){
    stop(); cur = null;
    var avg = stat.n ? Math.round(stat.sum / stat.n * 100) : 0;
    host.innerHTML = '<div class="rf-wrap"><button type="button" class="rf-b" data-a="back">‹ Quay lại</button>' +
      '<h3 class="rf-ttl">⚡ Nghe phản xạ ngẫu nhiên</h3>' +
      '<p class="rf-sub">Bấm 1 lần, băng sẽ đọc ngẫu nhiên 1 đến 4 câu liền nhau, lấy từ các đề Cambridge em đã học. Nghe xong, ghi lại <b>câu vừa nghe hoặc ý chính</b> bằng tiếng Anh. Không cần đúng ngữ pháp, chỉ cần bắt được từ khóa. Chấm tương đối, rồi hiện câu gốc để em đối chiếu.</p>' +
      '<div class="rf-row"><span class="rf-lab">Số câu:</span>' + [[0,'Ngẫu nhiên'],[1,'1 câu'],[2,'2 câu'],[3,'3 câu'],[4,'4 câu']].map(function(x){ return '<button type="button" class="rf-chip' + (len === x[0] ? ' on' : '') + '" data-len="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="rf-row"><span class="rf-lab">Tốc độ:</span><button type="button" class="rf-chip' + (!slow ? ' on' : '') + '" data-slow="0">Bình thường</button><button type="button" class="rf-chip' + (slow ? ' on' : '') + '" data-slow="1">Chậm 0.8x</button></div>' +
      '<button type="button" class="rf-go" data-a="go">🎲 Phát ngẫu nhiên</button>' +
      '<div class="rf-st">' + (stat.n ? 'Đã luyện ' + stat.n + ' lượt · bắt được trung bình ' + avg + '% từ khóa' : 'Chưa có lượt nào.') + '</div></div>';
  }
  function round(){
    var n = len || (1 + rnd(4)), p = pick(n);
    if(!p){ host.insertAdjacentHTML('beforeend', '<p class="rf-sub">Không chọn được đoạn, thử lại nhé.</p>'); return; }
    cur = p; cur.n = n;
    host.innerHTML = '<div class="rf-wrap"><button type="button" class="rf-b" data-a="home">‹ Thoát</button>' +
      '<h3 class="rf-ttl">Nghe và ghi lại</h3><div class="rf-tag">Băng sẽ đọc ' + (len ? n + ' câu' : 'một số câu ngẫu nhiên (1–4)') + '. Em chưa biết bao nhiêu câu, cứ nghe hết rồi ghi.</div>' +
      '<div class="rf-row"><button type="button" class="rf-play" data-lab="▶ Nghe" data-a="play">▶ Nghe</button><button type="button" class="rf-chip' + (slow ? ' on' : '') + '" data-slow="t">🐢 Chậm</button></div>' +
      '<textarea class="rf-ta" placeholder="Ghi lại câu hoặc ý em nghe được (tiếng Anh, không cần đúng ngữ pháp)…" spellcheck="false" autocapitalize="off"></textarea>' +
      '<div class="rf-row"><button type="button" class="rf-b p" data-a="grade">Chấm</button><button type="button" class="rf-b" data-a="go">Bỏ qua, đoạn khác</button></div><div class="rf-out"></div></div>';
    var b = host.querySelector('.rf-play'); play(p.run[0][0], p.run[n - 1][1]); b.classList.add('on'); b.textContent = '⏸ Đang phát';
    if(!len) cur.n = n;
  }
  function grading(){
    var ta = host.querySelector('.rf-ta'), ans = ta.value.trim(); if(!ans){ ta.focus(); return; }
    stop();
    var text = cur.run.map(function(s){ return s[4]; }).join(' '), g = grade(text, ans), pct = g.n ? g.hit / g.n : 0;
    var cls = pct >= .6 ? 'rf-ok' : pct >= .35 ? 'rf-mid' : 'rf-bad', msg = pct >= .6 ? 'Tốt, em bắt được ý chính' : pct >= .35 ? 'Tạm được, còn thiếu vài từ khóa' : 'Chưa bắt kịp, nghe lại đối chiếu nhé';
    stat.n++; stat.sum += pct; save(); try{ window.I8_ACT && I8_ACT.done('rf', 'Nghe phản xạ'); }catch(e){}
    var gk = {}; g.ks.forEach(function(k){ gk[k.st] = k; });
    function hl(sent){ return esc(sent).split(/(\s+)/).map(function(w){ var t = toks(w)[0]; var k = t && gk[stem(t)]; return k ? '<mark>' + w + '</mark>' : w; }).join(''); }
    host.querySelector('.rf-out').innerHTML = '<div class="rf-res"><div class="rf-big ' + cls + '">' + g.hit + '/' + g.n + ' từ khóa · ' + msg + '</div>' +
      '<div>' + g.ks.map(function(k){ return '<span class="rf-k ' + (k.ok ? 'y' : 'n') + '">' + (k.ok ? '✓ ' : '✗ ') + esc(k.w) + '</span>'; }).join('') + '</div>' +
      '<div class="rf-tag" style="margin-top:10px">Câu gốc · ' + esc(cur.b.label) + ' · Part ' + cur.run[0][2] + ' (tô vàng là từ khóa)</div>' +
      cur.run.map(function(s, i){ return '<div class="rf-s">' + (s[3] ? '<b>' + esc(s[3]) + ':</b> ' : '') + hl(s[4]) + '<button type="button" data-a="one" data-i="' + i + '" title="Nghe câu này">🔊</button></div>'; }).join('') +
      '<div class="rf-row"><button type="button" class="rf-b" data-a="all">▶ Nghe lại cả đoạn</button><button type="button" class="rf-b p" data-a="go">🎲 Đoạn tiếp theo</button></div></div>';
  }
  function open(h, back){
    host = h; back0 = back; css(); try{ window.I8_ACT && I8_ACT.practice('rf', 'Nghe phản xạ'); }catch(e){} home();
    if(host.__rf) return; host.__rf = 1;
    host.addEventListener('click', function(ev){
      var t = ev.target.closest('[data-a],[data-len],[data-slow]'); if(!t || !host.querySelector('.rf-wrap')) return;
      if(t.dataset.len != null){ len = +t.dataset.len; home(); return; }
      if(t.dataset.slow != null){
        slow = t.dataset.slow === '1' ? true : t.dataset.slow === '0' ? false : !slow;
        if(t.dataset.slow === 't') t.classList.toggle('on', slow); else home();
        return;
      }
      var a = t.dataset.a;
      if(a === 'back'){ stop(); try{ window.I8_ACT && I8_ACT.practice(null); }catch(e){} if(back0) back0(); }
      else if(a === 'home') home();
      else if(a === 'go') round();
      else if(a === 'play'){ if(tm){ stop(); } else { playAll(); t.classList.add('on'); t.textContent = '⏸ Đang phát'; } }
      else if(a === 'grade') grading();
      else if(a === 'all') playAll();
      else if(a === 'one'){ var s = cur.run[+t.dataset.i]; play(s[0], s[1]); }
    });
  }
  window.I8_REFLEX = {open: open, stop: stop, _grade: grade, _keys: keys, _pick: pick};
})();
