/* ---------- Luyện tập Listening · Trắc nghiệm (MCQ) có giải thích đáp án nhiễu ----------
   Bài nghe 40 câu (4 section, 8 nhóm câu hỏi). Sau khi chấm, mỗi đáp án SAI đều có lý do tại sao sai,
   loại bẫy (bị phủ định / sai thời điểm / nói về người khác …) và câu bằng chứng trong transcript, bấm để nghe lại đúng câu đó.
   Dữ liệu: src/mcq/ (chạy build.sh để tạo lại file này). Audio: __AUD__ */
(function(){
  var D = __DATA__;
  var host = null, back0 = null, au = null, stopAt = null, st = null, best = {}, tstat = {};
  var KEY = 'i8-mcq-v1';
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); best = sv.best || {}; tstat = sv.traps || {}; }catch(e){}
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify({ best: best, traps: tstat })); }catch(e){} }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function musicPause(){ try{ var b = document.querySelector('.mu-mini .mu-pp'); if(b && b.textContent.indexOf('⏸') >= 0) b.click(); }catch(e){} }
  function audio(){
    if(au) return au;
    au = new Audio(D.aud); au.preload = 'auto';
    au.addEventListener('timeupdate', function(){
      if(stopAt != null && au.currentTime >= stopAt){ au.pause(); stopAt = null; }
      prog();
    });
    au.addEventListener('play', prog); au.addEventListener('pause', prog); au.addEventListener('ended', prog);
    return au;
  }
  function stop(){ stopAt = null; if(au){ try{ au.pause(); }catch(e){} } }
  function playRange(t0, t1){ musicPause(); var a = audio(); a.currentTime = Math.max(0, t0); stopAt = t1 == null ? null : t1; a.play().catch(function(){}); prog(); }
  function playSent(i){ var s = D.S[i]; playRange(s.t0 - .15, s.t1 + .3); }
  function fmt(t){ t = Math.max(0, t | 0); return (t / 60 | 0) + ':' + ('0' + t % 60).slice(-2); }
  function grp(){ return D.G[st.gi]; }
  function gRange(g){ return [g.t0, g.t1]; }
  function prog(){
    if(!host || !st || st.view !== 'g') return;
    var g = grp(), a = audio(), p = (a.currentTime - g.t0) / (g.t1 - g.t0); p = Math.max(0, Math.min(1, p));
    var b = host.querySelector('.mq-pb'), t = host.querySelector('.mq-tm'), pl = host.querySelector('.mq-play');
    if(b) b.style.width = (p * 100) + '%';
    if(t) t.textContent = fmt(Math.max(0, a.currentTime - g.t0)) + ' / ' + fmt(g.t1 - g.t0);
    if(pl) pl.textContent = (!a.paused) ? '⏸ Tạm dừng' : '▶ Nghe đoạn này';
    var cur = -1, i; for(i = g.s0; i < g.s1; i++){ if(a.currentTime >= D.S[i].t0 - .05 && a.currentTime < D.S[i].t1 + .2) cur = i; }
    host.querySelectorAll('.mq-ln').forEach(function(el){ el.classList.toggle('now', +el.getAttribute('data-i') === cur); });
  }

  /* ---------- CSS ---------- */
  function css(){
    if(document.getElementById('mq-css')) return;
    var s = document.createElement('style'); s.id = 'mq-css';
    s.textContent = '.mq-wrap{max-width:880px}.mq-ttl{margin:4px 0 4px;font-size:22px}.mq-sub{margin:0 0 14px;color:var(--ink-muted);font-size:14px}' +
      '.mq-back{border:0;background:none;color:var(--primary);font:inherit;font-weight:700;cursor:pointer;padding:6px 0;margin-bottom:6px}' +
      '.mq-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}.mq-grid .pr-card{align-items:flex-start}' +
      '.mq-sec{margin:18px 0 6px;font-weight:800;font-size:15px;color:var(--ink-muted)}' +
      '.mq-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;margin:0 0 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}' +
      '.mq-bar button{border:1px solid var(--line);background:var(--surface-2);color:var(--ink);border-radius:10px;padding:8px 12px;font:inherit;font-weight:700;cursor:pointer}' +
      '.mq-bar .mq-play{background:var(--primary);color:var(--on-primary);border-color:var(--primary);min-width:140px}' +
      '.mq-pr{flex:1 1 140px;min-width:110px;height:8px;border-radius:99px;background:var(--line);position:relative;cursor:pointer}.mq-pb{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--primary);width:0}' +
      '.mq-tm{font-size:13px;color:var(--ink-muted);min-width:70px;text-align:right}' +
      '.mq-q{border:1px solid var(--line);border-radius:14px;background:var(--surface);padding:14px 16px;margin:0 0 12px}.mq-q h4{margin:0 0 10px;font-size:16px;line-height:1.45}.mq-q h4 b{color:var(--primary)}' +
      '.mq-op{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:11px;padding:10px 12px;margin:0 0 7px;font:inherit;cursor:pointer}' +
      '.mq-op .l{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid var(--iron-2);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px}' +
      '.mq-op.sel{border-color:var(--primary);background:var(--surface-2)}.mq-op.sel .l{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}' +
      '.mq-op:disabled{cursor:default}.mq-op.ok{border-color:var(--good);background:var(--good-bg)}.mq-op.ok .l{background:var(--good);border-color:var(--good);color:#fff}' +
      '.mq-op.bad{border-color:var(--warn);background:var(--warn-bg)}.mq-op.bad .l{background:var(--warn);border-color:var(--warn);color:#fff}' +
      '.mq-mt{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;margin:0 0 8px}.mq-mt select{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:8px 10px;font:inherit;font-weight:700}' +
      '.mq-leg{display:grid;gap:4px;margin:0 0 10px;padding:10px 12px;border-radius:10px;background:var(--surface-2);font-size:14px}' +
      '.mq-go{border:0;background:var(--primary);color:var(--on-primary);border-radius:12px;padding:12px 20px;font:inherit;font-weight:800;font-size:16px;cursor:pointer}.mq-go:disabled{opacity:.45;cursor:not-allowed}' +
      '.mq-sc{display:flex;gap:12px;align-items:center;flex-wrap:wrap;border:1.5px solid var(--primary);border-radius:14px;background:var(--surface-2);padding:12px 16px;margin:0 0 14px}.mq-sc b{font-size:24px}' +
      '.mq-ex{margin:10px 0 0;border-top:1px dashed var(--line);padding-top:10px}.mq-ex h5{margin:0 0 8px;font-size:14px;color:var(--ink-muted)}' +
      '.mq-w{border:1px solid var(--line);border-radius:11px;padding:10px 12px;margin:0 0 8px;background:var(--bg)}.mq-w.ok{border-color:var(--good);background:var(--good-bg)}' +
      '.mq-w .hd{display:flex;gap:8px;align-items:center;font-weight:700;margin:0 0 6px}.mq-w .hd .l{flex:none;width:24px;height:24px;border-radius:50%;background:var(--iron-2);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px}' +
      '.mq-ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.mq-ch button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:99px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}' +
      '.mq-ch button.me{border-color:var(--primary);background:var(--surface-2)}.mq-ch button.good{border-color:var(--good);background:var(--good-bg);font-weight:700}.mq-ch button.bad{border-color:var(--warn);background:var(--warn-bg)}' +
      '.mq-tag{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800;background:var(--accent);color:var(--accent-ink)}' +
      '.mq-why{margin:6px 0 0;line-height:1.55;font-size:15px}' +
      '.mq-evd{margin:8px 0 0;border-left:4px solid var(--primary);background:var(--surface-2);border-radius:0 10px 10px 0;padding:8px 10px;font-size:14px;line-height:1.5}.mq-evd i{display:block;font-style:normal;color:var(--ink-muted);font-size:12px;margin-bottom:2px}' +
      '.mq-evd button{border:0;background:var(--primary);color:var(--on-primary);border-radius:8px;padding:3px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;margin-left:6px}' +
      '.mq-sm{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;cursor:pointer;margin:6px 6px 0 0}' +
      '.mq-tr{border:1px solid var(--line);border-radius:12px;background:var(--surface);max-height:340px;overflow:auto;margin:10px 0}' +
      '.mq-ln{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:8px 12px;cursor:pointer;line-height:1.5}.mq-ln small{color:var(--primary);font-weight:800;margin-right:6px}.mq-ln.now{background:var(--accent);color:var(--accent-ink)}.mq-ln.ev{background:var(--good-bg)}' +
      '.mq-stat{display:grid;gap:6px;margin:0 0 12px}.mq-stat div{display:grid;grid-template-columns:200px 1fr 54px;gap:8px;align-items:center;font-size:13px}.mq-stat u{display:block;height:8px;border-radius:99px;background:var(--line);text-decoration:none;position:relative;overflow:hidden}.mq-stat u i{position:absolute;left:0;top:0;bottom:0;background:var(--primary)}' +
      '@media(max-width:560px){.mq-stat div{grid-template-columns:120px 1fr 44px}}';
    document.head.appendChild(s);
  }

  /* ---------- Màn hình danh sách ---------- */
  function open(h, backFn){
    host = h; back0 = backFn; css(); st = { view: 'l' }; list();
    try{ if(window.I8_ACT) I8_ACT.practice('mcq', 'Trắc nghiệm MCQ'); }catch(e){}
  }
  function statHtml(){
    var ks = Object.keys(D.TRAPS).filter(function(k){ return tstat[k] && tstat[k][1] > 0; });
    if(!ks.length) return '';
    return '<div class="mq-sec">Em hay nhận ra loại bẫy nào? (đoán lý do đáp án sai)</div><div class="mq-stat">' + ks.map(function(k){
      var a = tstat[k]; return '<div><span>' + esc(D.TRAPS[k][0]) + '</span><u><i style="width:' + Math.round(a[0] / a[1] * 100) + '%"></i></u><span>' + a[0] + '/' + a[1] + '</span></div>'; }).join('') + '</div>';
  }
  function list(){
    stop();
    var h = '<div class="mq-wrap"><button class="mq-back" data-mq="home">‹ Quay lại các dạng bài</button><h2 class="mq-ttl">Trắc nghiệm (MCQ) · hiểu vì sao đáp án nhiễu sai</h2>' +
      '<p class="mq-sub">Bài nghe 40 câu chia thành 8 nhóm. Nghe, chọn đáp án, chấm điểm, rồi với từng đáp án sai em tự đoán "bẫy" gì trước khi xem lý do và nghe lại đúng câu bằng chứng.</p>';
    var sec = 0;
    D.G.forEach(function(g, i){
      if(g.sec !== sec){ if(sec) h += '</div>'; sec = g.sec; h += '<div class="mq-sec">Section ' + sec + '</div><div class="mq-grid">'; }
      var b = best[g.id];
      h += '<button type="button" class="pr-card" data-mq="open" data-i="' + i + '"><span class="pr-tx"><b>' + esc(g.title) + '</b><span>' + esc(g.sub) + '</span><i>' + g.nq + ' câu' + (b ? ' · tốt nhất ' + b[0] + '/' + b[1] : '') + '</i></span><span class="pr-go">›</span></button>';
    });
    h += '</div>' + statHtml() + '</div>';
    host.innerHTML = h;
  }

  /* ---------- Màn hình một nhóm câu hỏi ---------- */
  function openGroup(i){
    st = { view: 'g', gi: i, ans: {}, sub: false, guess: {}, shown: {}, tr: false };
    draw();
  }
  function letters(q){ return q.kind === 'match' ? null : null; }
  function qHtml(g, q){
    var sub = st.sub, h = '<div class="mq-q" id="q' + (q.n || q.ns[0]) + '">';
    if(q.kind === 'mc'){
      h += '<h4><b>' + q.n + '.</b> ' + esc(q.q) + '</h4>';
      q.opts.forEach(function(o){
        var cls = 'mq-op', me = st.ans[q.n] === o.l;
        if(sub){ if(o.ok) cls += ' ok'; else if(me) cls += ' bad'; } else if(me) cls += ' sel';
        h += '<button type="button" class="' + cls + '" data-mq="pick" data-n="' + q.n + '" data-l="' + o.l + '"' + (sub ? ' disabled' : '') + '><span class="l">' + o.l + '</span><span>' + esc(o.t) + (sub && me ? ' <b>← em chọn</b>' : '') + '</span></button>';
      });
      if(sub) h += explainOpts(q, q.n, q.opts);
    } else if(q.kind === 'multi'){
      h += '<h4><b>' + q.ns[0] + ' &amp; ' + q.ns[1] + '.</b> ' + esc(q.q) + ' <small>(chọn 2 đáp án)</small></h4>';
      var sel = st.ans[q.ns[0]] || [];
      q.opts.forEach(function(o){
        var cls = 'mq-op', me = sel.indexOf(o.l) >= 0;
        if(sub){ if(o.ok) cls += ' ok'; else if(me) cls += ' bad'; } else if(me) cls += ' sel';
        h += '<button type="button" class="' + cls + '" data-mq="tog" data-n="' + q.ns[0] + '" data-l="' + o.l + '"' + (sub ? ' disabled' : '') + '><span class="l">' + o.l + '</span><span>' + esc(o.t) + (sub && me ? ' <b>← em chọn</b>' : '') + '</span></button>';
      });
      if(sub) h += explainOpts(q, q.ns[0], q.opts);
    } else {
      var ok = st.ans[q.n] === q.ans;
      h += '<div class="mq-mt"><div><b>' + q.n + '.</b> ' + esc(q.q) + '</div><select data-mq="sel" data-n="' + q.n + '"' + (sub ? ' disabled' : '') + '><option value="">–</option>' +
        Object.keys(g.list).map(function(l){ return '<option value="' + l + '"' + (st.ans[q.n] === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select></div>';
      if(sub){
        h += '<div class="mq-op ' + (ok ? 'ok' : 'bad') + '" style="cursor:default"><span class="l">' + (st.ans[q.n] || '–') + '</span><span>' + (ok ? 'Đúng' : 'Em chọn ' + (st.ans[q.n] ? st.ans[q.n] + ' (' + esc(g.list[st.ans[q.n]]) + ')' : 'chưa chọn') + ' · đáp án đúng là <b>' + q.ans + '. ' + esc(g.list[q.ans]) + '</b>') + '</span></div>';
        h += matchExplain(g, q);
      }
    }
    return h + '</div>';
  }
  function evHtml(evs){
    return evs.map(function(i){ var s = D.S[i];
      return '<div class="mq-evd"><i>Bằng chứng trong bài' + (s.spk ? ' · ' + esc(s.spk) : '') + '</i>“' + esc(s.text) + '” <button type="button" data-mq="ps" data-i="' + i + '">▶ Nghe câu này</button></div>'; }).join('');
  }
  function chips(key, cur, trap, revealed){
    return '<div class="mq-ch">' + Object.keys(D.TRAPS).map(function(k){
      var c = ''; if(revealed){ if(k === trap) c = 'good'; else if(cur === k) c = 'bad'; } else if(cur === k) c = 'me';
      return '<button type="button" class="' + c + '" data-mq="gs" data-key="' + key + '" data-t="' + k + '"' + (revealed ? ' disabled' : '') + ' title="' + esc(D.TRAPS[k][1]) + '">' + esc(D.TRAPS[k][0]) + '</button>'; }).join('') + '</div>';
  }
  function wrongBlock(key, o, trapKey, why, evs){
    var rv = !!st.shown[key], cur = st.guess[key];
    var h = '<div class="mq-w"><div class="hd"><span class="l">' + (o.l || '') + '</span><span>' + esc(o.t || '') + '</span></div>';
    if(!rv){
      h += '<div style="font-size:14px;color:var(--ink-muted)">Vì sao đáp án này sai? Chọn loại bẫy em nghĩ là đúng, hoặc bấm xem lý do:</div>' + chips(key, cur, trapKey, false) +
        '<button type="button" class="mq-sm" data-mq="rv" data-key="' + key + '">Xem lý do</button>';
    } else {
      h += '<div><span class="mq-tag">' + esc(D.TRAPS[trapKey][0]) + '</span>' + (cur ? (cur === trapKey ? ' <b style="color:var(--good)">✓ em đoán đúng loại bẫy</b>' : ' <span style="color:var(--warn)">✗ em đoán: ' + esc(D.TRAPS[cur][0]) + '</span>') : '') + '</div>' +
        chips(key, cur, trapKey, true) + '<div class="mq-why">' + esc(why) + '</div>' + evHtml(evs);
    }
    return h + '</div>';
  }
  function explainOpts(q, n0, opts){
    var h = '<div class="mq-ex">';
    opts.forEach(function(o){
      if(o.ok) h += '<div class="mq-w ok"><div class="hd"><span class="l">' + o.l + '</span><span>' + esc(o.t) + ' <b style="color:var(--good)">✓ đáp án đúng</b></span></div><div class="mq-why">' + esc(o.why) + '</div>' + evHtml(o.ev) + '</div>';
    });
    h += '<h5>Vì sao các đáp án còn lại sai?</h5>';
    opts.forEach(function(o){ if(!o.ok) h += wrongBlock(n0 + o.l, o, o.trap, o.why, o.ev); });
    return h + '</div>';
  }
  function matchExplain(g, q){
    var h = '<div class="mq-ex"><div class="mq-w ok"><div class="hd"><span class="l">' + q.ans + '</span><span>' + esc(g.list[q.ans]) + ' <b style="color:var(--good)">✓ đáp án đúng</b></span></div><div class="mq-why">' + esc(q.why) + '</div>' + evHtml(q.ev) + '</div>';
    var tr = q.traps || {}, ks = Object.keys(tr);
    if(ks.length){ h += '<h5>Chữ dễ nhầm</h5>'; ks.forEach(function(l){ h += wrongBlock(q.n + l, { l: l, t: g.list[l] }, tr[l][0], tr[l][1], tr[l][2] || []); }); }
    var other = Object.keys(g.list).filter(function(l){ return l !== q.ans && ks.indexOf(l) < 0; });
    var used = {}; g.qs.forEach(function(x){ used[x.ans] = x.n; });
    if(other.length) h += '<div style="font-size:14px;color:var(--ink-muted);margin-top:6px">' + other.map(function(l){ return '<b>' + l + '</b> (' + esc(g.list[l]) + '): ' + (used[l] ? 'là đáp án của câu ' + used[l] + '.' : 'không được nói tới cho hoạt động này.'); }).join('<br>') + '</div>';
    return h + '</div>';
  }
  function score(g){
    var s = 0, t = 0;
    g.qs.forEach(function(q){
      if(q.kind === 'mc'){ t++; if(st.ans[q.n] === q.opts.filter(function(o){ return o.ok; })[0].l) s++; }
      else if(q.kind === 'match'){ t++; if(st.ans[q.n] === q.ans) s++; }
      else { t += 2; var sel = st.ans[q.ns[0]] || []; q.opts.forEach(function(o){ if(o.ok && sel.indexOf(o.l) >= 0) s++; }); }
    });
    return [s, t];
  }
  function ready(g){
    return g.qs.every(function(q){ return q.kind === 'multi' ? (st.ans[q.ns[0]] || []).length === 2 : !!st.ans[q.n]; });
  }
  function draw(){
    var g = grp(), keepY = window.scrollY, h = '<div class="mq-wrap"><button class="mq-back" data-mq="list">‹ Các nhóm câu hỏi</button><h2 class="mq-ttl">' + esc(g.title) + '</h2><p class="mq-sub">' + esc(g.sub) + '</p>';
    h += '<div class="mq-bar"><button class="mq-play" data-mq="play">▶ Nghe đoạn này</button><button data-mq="again">↺ Từ đầu</button><div class="mq-pr" data-mq="seek"><div class="mq-pb"></div></div><span class="mq-tm">0:00</span></div>';
    if(g.kind === 'match'){
      h += '<div class="mq-leg"><b>Chọn chữ cái đúng cho mỗi câu:</b>' + Object.keys(g.list).map(function(l){ return '<span><b>' + l + '</b> · ' + esc(g.list[l]) + '</span>'; }).join('') + '</div>';
    }
    if(st.sub){ var sc = score(g); h += '<div class="mq-sc"><b>' + sc[0] + '/' + sc[1] + '</b><span>' + (sc[0] === sc[1] ? 'Đúng hết. Vẫn thử đoán loại bẫy cho từng đáp án sai bên dưới để luyện tai nhé.' : 'Với mỗi đáp án sai, đoán xem vì sao sai rồi xem lý do — đó mới là chỗ học được nhiều nhất.') + '</span></div>'; }
    g.qs.forEach(function(q){ h += qHtml(g, q); });
    if(!st.sub) h += '<button class="mq-go" data-mq="check"' + (ready(g) ? '' : ' disabled') + '>Chấm điểm</button> <span class="mq-sub">' + (ready(g) ? '' : 'Trả lời hết các câu để chấm.') + '</span>';
    else h += '<button class="mq-sm" data-mq="redo">Làm lại nhóm này</button> <button class="mq-sm" data-mq="next">Nhóm tiếp theo ›</button>';
    h += '<div style="margin-top:12px"><button class="mq-sm" data-mq="tr">' + (st.tr ? 'Ẩn transcript' : 'Xem transcript') + '</button></div>';
    if(st.tr){
      var ev = {}; g.qs.forEach(function(q){ [].concat(q.kind === 'match' ? q.ev : []).forEach(function(i){ ev[i] = 1; }); (q.opts || []).forEach(function(o){ if(o.ok) o.ev.forEach(function(i){ ev[i] = 1; }); }); });
      h += '<div class="mq-tr">';
      for(var i = g.s0; i < g.s1; i++){ var s = D.S[i]; h += '<button type="button" class="mq-ln' + (st.sub && ev[i] ? ' ev' : '') + '" data-mq="ps" data-i="' + i + '" data-i2="' + i + '"><small>' + (s.spk ? esc(s.spk) + ':' : '') + '</small>' + esc(s.text) + '</button>'; }
      h += '</div>';
    }
    host.innerHTML = h + '</div>';
    window.scrollTo(0, keepY); prog();
    // data-i dùng chung: dòng transcript cũng có data-i để phát
    host.querySelectorAll('.mq-ln').forEach(function(el){ el.setAttribute('data-i', el.getAttribute('data-i2')); });
  }
  function finish(){
    var g = grp(), sc = score(g); st.sub = true;
    var b = best[g.id]; if(!b || sc[0] > b[0]) best[g.id] = sc;
    save(); draw(); var el = host.querySelector('.mq-sc'); if(el) el.scrollIntoView({ block: 'start' });
  }
  function guess(key, t){
    var q = key; st.guess[key] = t; st.shown[key] = true;
    var m = trapOf(key), tp = m;
    tstat[tp] = tstat[tp] || [0, 0]; tstat[tp][1]++; if(t === tp) tstat[tp][0]++; save();
    draw();
  }
  function trapOf(key){
    var g = grp(), res = null;
    g.qs.forEach(function(q){
      if(q.kind === 'match'){ Object.keys(q.traps || {}).forEach(function(l){ if(q.n + l === key) res = q.traps[l][0]; }); }
      else { var n0 = q.kind === 'multi' ? q.ns[0] : q.n; q.opts.forEach(function(o){ if(n0 + o.l === key) res = o.trap; }); }
    });
    return res;
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener('click', function(e){
    if(!host || !host.contains(e.target)) return;
    var b = e.target.closest('[data-mq]'); if(!b) return; var a = b.getAttribute('data-mq');
    if(a === 'home'){ stop(); if(back0) back0(); }
    else if(a === 'list'){ list(); st = { view: 'l' }; }
    else if(a === 'open') openGroup(+b.getAttribute('data-i'));
    else if(a === 'pick'){ st.ans[+b.getAttribute('data-n')] = b.getAttribute('data-l'); draw(); }
    else if(a === 'tog'){ var n = +b.getAttribute('data-n'), l = b.getAttribute('data-l'), c = (st.ans[n] || []).slice(), k = c.indexOf(l); if(k >= 0) c.splice(k, 1); else if(c.length < 2) c.push(l); st.ans[n] = c; draw(); }
    else if(a === 'check') finish();
    else if(a === 'play'){ var g = grp(), au2 = audio(); if(!au2.paused){ au2.pause(); stopAt = null; } else { var t0 = (au2.currentTime >= g.t0 && au2.currentTime < g.t1 - .5) ? au2.currentTime : g.t0; playRange(t0, g.t1); } }
    else if(a === 'again'){ var g2 = grp(); playRange(g2.t0, g2.t1); }
    else if(a === 'seek'){ var g3 = grp(), r = b.getBoundingClientRect(), p = (e.clientX - r.left) / r.width; playRange(g3.t0 + p * (g3.t1 - g3.t0), g3.t1); }
    else if(a === 'ps') playSent(+b.getAttribute('data-i'));
    else if(a === 'gs'){ var key = b.getAttribute('data-key'); if(!st.shown[key]) guess(key, b.getAttribute('data-t')); }
    else if(a === 'rv'){ st.shown[b.getAttribute('data-key')] = true; draw(); }
    else if(a === 'redo') openGroup(st.gi);
    else if(a === 'next'){ stop(); openGroup(Math.min(D.G.length - 1, st.gi + 1)); window.scrollTo(0, 0); }
    else if(a === 'tr'){ st.tr = !st.tr; draw(); }
  });
  document.addEventListener('change', function(e){
    var s = e.target.closest && e.target.closest('select[data-mq=sel]'); if(!s || !host || !host.contains(s)) return;
    st.ans[+s.getAttribute('data-n')] = s.value; draw();
  });
  window.I8_MCQ = { open: open, stop: stop };
})();
