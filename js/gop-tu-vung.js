/* Gộp 4 tệp nhỏ thành một (26/12/2026): image-lookup, video-watch, weekly-vocab, xp-hints. Mỗi phần bọc riêng: phần nào hỏng thì các phần sau vẫn chạy. */

/* ===== image-lookup ===== */
try{

/* ---------- Nút "Xem hình": mở Google Hình ảnh của từ đang gõ ---------- */
(function(){
  var all = [];
  document.querySelectorAll('input[name="word"]').forEach(function(inp){
    var a = document.createElement('a');
    a.className = 'img-go off'; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<span aria-hidden="true">🖼</span> Xem hình';
    a.title = 'Gõ từ trước, rồi bấm để xem hình trên Google';
    function upd(){
      var w = inp.value.trim();
      if(w){ a.href = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(w); a.classList.remove('off'); a.title = 'Xem hình “' + w + '” trên Google'; }
      else { a.removeAttribute('href'); a.classList.add('off'); a.title = 'Gõ từ trước, rồi bấm để xem hình trên Google'; }
    }
    a.addEventListener('click', function(e){ if(!inp.value.trim()){ e.preventDefault(); inp.focus(); } });
    inp.addEventListener('input', upd);
    var f = inp.form; if(f) f.addEventListener('reset', function(){ setTimeout(upd, 0); });
    var row = document.createElement('span'); row.className = 'img-row';
    inp.parentNode.insertBefore(row, inp); row.appendChild(inp); row.appendChild(a);
    upd(); all.push(upd);
  });
  // sổ từ vựng xoá ô sau khi lưu bằng code: kiểm tra lại định kỳ cho chắc
  setInterval(function(){ all.forEach(function(f){ f(); }); }, 1500);
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== video-watch ===== */
try{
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
        Sx.textContent = 'Làm ' + v.label.split('· ').pop() + ' xong, video sẽ mở ra ở đây nhé.';
        CTA.textContent = ''; return;
      }
      H.textContent = ''; Sx.textContent = ''; /* bỏ câu "Con ơi, con học xong rồi hả?" (cô Esther, 04/12) */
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
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== weekly-vocab ===== */
try{

/* ---------- Từ vựng theo tuần: thẻ từ + bài tập (học sinh tự chấm cả hai phần, không gửi thầy) ---------- */
(function(){
  var cards = document.querySelectorAll('section.vc'), exs = document.querySelectorAll('section.vx');
  if(!cards.length && !exs.length) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' lúc ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function norm(s){ return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function key(w){ return String(w || '').toLowerCase().trim().replace(/\s+/g, ' '); }

  /* ---- thẻ từ: lọc Reading / Listening, che nghĩa, thêm vào sổ ---- */
  cards.forEach(function(sec){
    var tabs = sec.querySelectorAll('.vc-tabs button');
    tabs.forEach(function(b){
      b.addEventListener('click', function(){
        tabs.forEach(function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
        var f = b.dataset.f;
        sec.querySelectorAll('.vc-group').forEach(function(g){ g.hidden = !(f === 'all' || g.dataset.grp === f); });
      });
    });
    var hide = sec.querySelector('.vc-hide input');
    if(hide) hide.addEventListener('change', function(){
      sec.classList.toggle('vc-masked', hide.checked);
      sec.querySelectorAll('.vc-card.show').forEach(function(c){ c.classList.remove('show'); });
    });
    sec.addEventListener('click', function(ev){
      if(!sec.classList.contains('vc-masked')) return;
      if(ev.target.closest('button')) return;
      var c = ev.target.closest('.vc-card'); if(c) c.classList.toggle('show');
    });
  });
  function inBook(w){ return (window.I8_WORDS || []).some(function(d){ return key(d.word) === key(w); }); }
  function markAdded(){
    document.querySelectorAll('.vc-card').forEach(function(c){
      var b = c.querySelector('.vc-add'); if(!b || b.classList.contains('busy')) return;
      var has = inBook(c.dataset.word);
      b.classList.toggle('done', has); b.textContent = has ? '✓ Đã có trong sổ' : '＋ Sổ từ'; b.disabled = has;
    });
  }
  document.addEventListener('click', function(ev){
    var b = ev.target.closest && ev.target.closest('.vc-add'); if(!b || b.disabled) return;
    var c = b.closest('.vc-card'), sec = b.closest('section.vc');
    if(!window.I8_ADDWORD){ b.textContent = 'Sổ chưa mở'; return; }
    var ctx = c.querySelector('.vc-ctx');
    b.classList.add('busy'); b.disabled = true; b.textContent = 'Đang lưu…';
    window.I8_ADDWORD({ word: c.dataset.word, pos: c.dataset.pos, lit: c.dataset.vi, example: ctx ? ctx.textContent.trim() : '', week: +sec.dataset.week || 1, source: c.dataset.src })
      .then(function(){ b.classList.remove('busy'); markAdded(); if(!inBook(c.dataset.word)){ b.classList.add('done'); b.textContent = '✓ Đã có trong sổ'; } },
            function(){ b.classList.remove('busy'); b.disabled = false; b.textContent = 'Chưa lưu được, bấm lại'; });
  });
  window.addEventListener('i8:words', markAdded);
  setTimeout(markAdded, 1500);


  (function(){ var st = document.createElement('style'); st.textContent = '.vx-sg{margin:8px 0 4px 18px;border:2px solid #e1cfa6;border-radius:12px;background:#fffdf6;padding:10px 12px;font-size:14.5px}.vx-sg.ok{border-color:#9ad3a8;background:#eefaf1}.vx-sg.mid{border-color:#f2c36b;background:#fff9ea}.vx-sg.bad{border-color:#f0b4ab;background:#fff3f1}.vx-sgh{font-weight:900;margin-bottom:4px}.vx-sgl{list-style:none;margin:0;padding:0}.vx-sgl li{display:flex;gap:8px;padding:2px 0}.vx-sgl li i{font-style:normal;font-weight:900}.vx-sgl li.ok i{color:#1f8a43}.vx-sgl li.no i{color:#c0392b}.vx-sgl small{display:block;color:#6b5a45}.vx-sgsum{margin:12px 0}.vx-sgt{font-size:18px;font-weight:900;margin-bottom:6px}'; document.head.appendChild(st); })();
  /* ---- bài tập ---- */
  var db = null, myId = null, subs = [], boxes = [];
  exs.forEach(function(sec){
    var wk = +sec.dataset.week || 1;
    var ins = Array.prototype.slice.call(sec.querySelectorAll('.vx-in')), tas = Array.prototype.slice.call(sec.querySelectorAll('.vx-ta'));
    var DK = 'i8-vx-w' + wk;
    var draft = {}; try{ draft = JSON.parse(localStorage.getItem(DK) || '{}') || {}; }catch(e){}
    ins.forEach(function(i, k){ if(draft['g' + k]) i.value = draft['g' + k]; });
    tas.forEach(function(t, k){ if(draft['t' + k]) t.value = draft['t' + k]; });
    function saveDraft(){ var o = {}; ins.forEach(function(i, k){ if(i.value) o['g' + k] = i.value; }); tas.forEach(function(t, k){ if(t.value) o['t' + k] = t.value; }); try{ localStorage.setItem(DK, JSON.stringify(o)); }catch(e){} }
    sec.addEventListener('input', function(ev){
      var i = ev.target.closest('.vx-in'); if(i){ i.classList.remove('ok', 'bad'); var r = i.parentNode.querySelector('.vx-res'); if(r) r.textContent = ''; }
      saveDraft(); if(b.confirm){ b.confirm = false; b.btn.textContent = 'Tự chấm bài'; }
    });
    var b = { wk: wk, sec: sec, ins: ins, tas: tas, btn: sec.querySelector('.vx-send'), st: sec.querySelector('.vx-st'), hist: sec.querySelector('.vx-hist'), confirm: false };
    b.btn.addEventListener('click', function(){ send(b); });
    boxes.push(b);
  });
  function grade(b, answers){
    var right = 0;
    b.ins.forEach(function(i, k){
      var ok = String(i.dataset.ans).split('|').some(function(a){ return norm(a) === norm(answers[k]); });
      if(ok) right++;
      i.classList.toggle('ok', ok); i.classList.toggle('bad', !ok);
      var r = i.parentNode.querySelector('.vx-res');
      if(r) r.textContent = ok ? '✓' : '✗ ' + String(i.dataset.ans).split('|')[0];
    });
    return right;
  }
  function send(b){
    var answers = b.ins.map(function(i){ return i.value.trim().slice(0, 60); });
    var en = b.tas.map(function(t){ return t.value.trim().slice(0, 600); });
    var empty = answers.filter(function(a){ return !a; }).length + en.filter(function(a){ return !a; }).length;
    if(empty === answers.length + en.length){ b.st.textContent = 'Em làm bài rồi hãy chấm nhé.'; b.st.className = 'sb-status vx-st warn'; return; }
    if(empty && !b.confirm){
      b.confirm = true; b.btn.textContent = 'Vẫn chấm';
      b.st.textContent = 'Em còn ' + empty + ' câu bỏ trống. Làm nốt, hoặc bấm "Vẫn chấm".'; b.st.className = 'sb-status vx-st warn'; return;
    }
    b.confirm = false; b.btn.textContent = 'Tự chấm bài';
    var right = grade(b, answers);
    var tg = selfGradeTr(b);
    try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'vocabex', g: right, t: tg.pass } })); }catch(e){}
    var msg = 'Đã tự chấm! Phần 1 em đúng ' + right + '/' + answers.length + ' · Phần dịch ' + tg.pass + '/' + tg.total + ' câu đạt.';
    b.st.textContent = msg; b.st.className = 'sb-status vx-st good';
    b.sec.querySelectorAll('.vx-key').forEach(function(k){ k.hidden = false; });
    if(!db){ b.st.textContent = msg + ' (Chưa đăng nhập nên bài chưa được lưu.)'; return; }
    b.btn.disabled = true;
    db.collection('books/' + myId + '/vocabex').add({ week: b.wk, at: new Date().toISOString(), self: true, gap: { score: right, total: answers.length, ans: answers },
      items: en.map(function(t, k){ return { n: String(k + 1), en: t }; }) }).then(function(){
      b.btn.disabled = false; b.btn.textContent = 'Tự chấm lại';
      b.st.textContent = msg + ' Đã lưu kết quả.';
      try{ window.dispatchEvent(new CustomEvent('i8:submitted', { detail: { section: 'vocab' + b.wk } })); }catch(e){}
    }, function(){ b.btn.disabled = false; b.st.textContent = msg + ' (Chưa lưu được bài, em thử lại sau.)'; });
  }

  /* ---- Phần 2: em tự chấm (từ gợi ý · ý chính · ngữ pháp) + lối tắt Grammar Practice ---- */
  var STOP = ' that this with have been their they them there which from into about more some very sometimes would could should being does were what when where while than then also just only much many most other such these those make makes made ';
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function wordsOf(t){ return (String(t).toLowerCase().match(/[a-z]+/g) || []); }
  function stemOf(w){ return w.length <= 3 ? w : w.slice(0, Math.max(4, w.length - 3)); }
  function hasStem(sw, w){ var st = stemOf(w); return sw.some(function(x){ return w.length <= 3 ? x === w : x.indexOf(st) === 0; }); }
  function selfGradeTr(b){
    try{ if(window.WXCHK && WXCHK.css) WXCHK.css(); }catch(e){}
    var items = b.sec.querySelectorAll('.vx-tr li'), pass = 0, tagN = {};
    items.forEach(function(li, k){
      var ta = li.querySelector('.vx-ta'), text = ta ? ta.value.trim() : '';
      var box = li.querySelector('.vx-sg'); if(!box){ box = el('div', 'vx-sg'); li.appendChild(box); }
      box.className = 'vx-sg'; box.textContent = '';
      var hint = ((li.querySelector('.vx-hint') || {}).textContent || '').replace(/[()]/g, '').trim();
      var keyEl = li.querySelector('.vx-key'), key = keyEl ? keyEl.textContent.replace(/^\s*(Gợi ý|Hint)\s*:\s*/, '') : '';
      if(!text){ box.classList.add('bad'); box.appendChild(el('div', 'vx-sgh', '✘ Chưa viết câu này.')); return; }
      var sw = wordsOf(text), rows = [], ok = true;
      var hw = hint.toLowerCase().split(/[\s-]+/).filter(Boolean);
      var hintOK = hw.every(function(w){ return hasStem(sw, w); });
      rows.push([hintOK, 'Dùng từ gợi ý <b>' + esc(hint) + '</b>', hintOK ? '' : 'Câu chưa có từ/cụm gợi ý (có thể đổi dạng: thêm -s, -ed, -ing).']);
      var kw = wordsOf(key).filter(function(w){ return w.length >= 4 && STOP.indexOf(' ' + w + ' ') < 0; });
      var seen = {}; kw = kw.filter(function(w){ if(seen[w]) return false; seen[w] = 1; return true; });
      var miss = kw.filter(function(w){ return !hasStem(sw, w); });
      var cov = kw.length ? (kw.length - miss.length) / kw.length : 1, covOK = cov >= 0.5;
      rows.push([covOK, 'Đủ ý chính so với đáp án gợi ý', covOK ? '' : 'Có thể còn thiếu ý: ' + miss.slice(0, 4).join(', ') + ' (dùng từ đồng nghĩa thì vẫn được).']);
      var nw = text.split(/\s+/).length, formOK = /^[A-Z]/.test(text) && /[.!?]$/.test(text) && nw >= 4;
      rows.push([formOK, 'Viết hoa chữ đầu, có dấu chấm cuối, đủ câu', formOK ? '' : 'Câu cần bắt đầu bằng chữ hoa, kết thúc bằng dấu chấm và có ít nhất 4 từ.']);
      var gl = [];
      try{ if(window.GPG && window.WXCHK) gl = WXCHK._grammar(text).list; }catch(e){}
      var xe = [], xm;
      if((xm = text.match(/^(?:[A-Za-z]+ing)(?:\s+[A-Za-z]+){0,4}?\s+(help|make|cause|lead|allow|improve|affect|reduce|increase|keep|give|have|are|do|bring)\b/))) xe.push({ t: [5], m: 'Chủ ngữ là cụm danh động từ (V-ing …) → xem như số ít, động từ thêm -s: "' + xm[1] + 's".', f: xm[1] });
      if((xm = text.match(/\b(it|this|that|he|she|they|we|you|i)\s+(undeniable|important|necessary|essential|true|clear|possible|obvious|impossible)\b/i))) xe.push({ t: [9], m: 'Thiếu động từ to be sau "' + xm[1] + '": "' + xm[1] + ' is/are ' + xm[2] + '".', f: xm[0] });
      if(xe.length) gl = gl.concat([{ s: text, e: xe }]);
      var nerr = gl.reduce(function(a, x){ return a + x.e.length; }, 0);
      var good = hintOK && covOK && nerr === 0;
      if(good) pass++;
      box.classList.add(good ? 'ok' : (hintOK && nerr <= 1 ? 'mid' : 'bad'));
      box.appendChild(el('div', 'vx-sgh', good ? '✔ Câu đạt' : '✘ Câu cần sửa'));
      var ul = el('ul', 'vx-sgl');
      rows.forEach(function(r){ var li2 = el('li', r[0] ? 'ok' : 'no'); li2.innerHTML = '<i>' + (r[0] ? '✔' : '✘') + '</i><span>' + r[1] + (r[2] ? '<small>' + esc(r[2]) + '</small>' : '') + '</span>'; ul.appendChild(li2); });
      box.appendChild(ul);
      if(nerr){
        gl.forEach(function(x){
          var sh = esc(x.s);
          x.e.forEach(function(e){ if(e.f){ try{ var rx = new RegExp('(^|[^A-Za-z])(' + esc(e.f).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + ')(?![A-Za-z])', 'i'); sh = sh.replace(rx, function(a, p, c){ return p + '<mark>' + c + '</mark>'; }); }catch(er){} } });
          var d = el('div', 'sc-err'); var h2 = '<div class="s">' + sh + '</div>';
          x.e.forEach(function(e){ var t0 = e.t && e.t[0]; if(t0) tagN[t0] = (tagN[t0] || 0) + 1;
            h2 += '<div>' + (t0 ? '<button type="button" class="t" data-jump="' + t0 + '" title="Luyện chủ điểm này">' + esc((window.GPG && GPG.TAGNAME && GPG.TAGNAME[t0]) || 'Grammar') + ' ➜</button>' : '') + esc(e.m) + '</div>'; });
          d.innerHTML = h2; box.appendChild(d);
        });
      }
      if(keyEl) keyEl.hidden = false;
    });
    var sum = b.sec.querySelector('.vx-sgsum');
    if(!sum){ sum = el('div', 'vx-sgsum'); var row = b.sec.querySelector('.sb-row'); row.parentNode.insertBefore(sum, row); }
    var tk = Object.keys(tagN).sort(function(a, c){ return tagN[c] - tagN[a]; });
    var hh = '<div class="vx-sgt">📝 Phần dịch: <b>' + pass + '/' + items.length + '</b> câu đạt</div>';
    if(tk.length){
      hh += '<div class="sc-h">🎯 Luyện ngay điểm yếu của em</div><p class="sc-note" style="margin:0 0 6px">Bấm để mở Grammar Practice (tab Practice) và luyện đúng chủ điểm em vừa sai:</p><div class="sc-jumps">';
      tk.slice(0, 5).forEach(function(t){ hh += '<button type="button" class="sc-btn sc-jump" data-jump="' + t + '">' + esc((window.GPG && GPG.TAGNAME && GPG.TAGNAME[t]) || 'Grammar') + ' · ' + tagN[t] + ' lỗi ➜</button>'; });
      hh += '</div>';
    } else if(pass === items.length) hh += '<p class="sc-note">Không phát hiện lỗi ngữ pháp thường gặp. Rất tốt! 🎉</p>';
    else hh += '<p class="sc-note">Em xem từng câu bên trên, sửa rồi bấm <b>Tự chấm bài</b> lần nữa.</p>';
    sum.innerHTML = hh;
    return { pass: pass, total: items.length };
  }
  document.addEventListener('click', function(ev){
    var bt = ev.target.closest && ev.target.closest('.vx [data-jump]'); if(!bt) return;
    var tag = bt.getAttribute('data-jump');
    var tab = [].find.call(document.querySelectorAll('.tab'), function(x){ return x.textContent.trim().indexOf('Practice') === 0; });
    if(tab) tab.click();
    setTimeout(function(){ if(window.GP_JUMP) window.GP_JUMP(tag); try{ window.scrollTo({ top: 0 }); }catch(e){} }, 160);
  });
  function render(){
    boxes.forEach(function(b){
      var mine = subs.filter(function(d){ return d.week === b.wk; }), keep = {};
      b.hist.querySelectorAll('details[data-fbk]').forEach(function(x){ keep[x.dataset.fbk] = x.open; });
      b.hist.textContent = '';
      if(!mine.length){ b.hist.appendChild(el('p', 'sb-empty', 'Em chưa chấm lần nào.')); return; }
      b.sec.querySelectorAll('.vx-key').forEach(function(k){ k.hidden = false; });
      if(b.btn.textContent === 'Tự chấm bài') b.btn.textContent = 'Chấm lại';
      var last = mine[0];
      if(!b.ins.some(function(i){ return i.classList.contains('ok') || i.classList.contains('bad'); })){
        var cur = b.ins.map(function(i){ return i.value.trim(); });
        if(cur.every(function(v){ return !v; })) b.ins.forEach(function(i, k){ i.value = last.ans[k] || ''; });
        if(b.ins.every(function(i, k){ return i.value.trim() === (last.ans[k] || ''); })) grade(b, last.ans);
      }
      var tr = (window.I8_VEX || {})[b.wk] || { gap: [], tr: [] };
      /* chỉ để lại lần chấm gần nhất, và những bài Thầy đã nhận xét từ trước */
      mine.filter(function(d, i){ return !i || d.score || d.comment; }).forEach(function(d, i){
        var graded = !!(d.score || d.comment);
        var det = el('details', 'att'); det.dataset.fbk = 'vocab/' + d.id;
        if(keep.hasOwnProperty(det.dataset.fbk) ? keep[det.dataset.fbk] : (i === 0 && graded)) det.open = true;
        var sum = el('summary');
        sum.appendChild(el('span', 'att-score', 'Phần 1: ' + d.score1 + '/' + d.total1));
        sum.appendChild(el('span', 'att-when', fmtWhen(d.at)));
        sum.appendChild(graded ? el('span', 'pill good', 'Phần dịch: ' + (d.score || 'đã chấm')) : el('span', 'pill', 'Đã tự chấm'));
        det.appendChild(sum);
        var wrong = d.ans.map(function(a, k){ return { k: k, a: a }; }).filter(function(x){
          var g = tr.gap[x.k]; return g && !String(g[1]).split('|').some(function(v){ return norm(v) === norm(x.a); });
        });
        if(wrong.length){
          det.appendChild(el('div', 'tr-k', 'Phần 1 · câu sai'));
          var ul = el('ul', 'vx-wrong');
          wrong.forEach(function(x){ var li = el('li'); li.appendChild(el('b', null, 'Câu ' + (x.k + 1) + ': ')); li.appendChild(el('s', null, x.a || '(bỏ trống)')); li.appendChild(document.createTextNode(' → ' + String(tr.gap[x.k][1]).split('|')[0])); ul.appendChild(li); });
          det.appendChild(ul);
        }
        det.appendChild(el('div', 'tr-k', 'Phần 2 · bài dịch của em'));
        d.items.forEach(function(it){
          var row = el('div', 'vx-hrow');
          row.appendChild(el('div', 'vx-hvi', it.n + '. ' + ((tr.tr[+it.n - 1] || [])[0] || '')));
          row.appendChild(el('div', 'essay-text', it.en || '(bỏ trống)'));
          if(d.fixes[it.n]){ row.appendChild(el('div', 'tr-k fix', 'Thầy sửa')); row.appendChild(el('div', 'tr-fix', String(d.fixes[it.n]).slice(0, 600))); }
          det.appendChild(row);
        });
        if(d.comment){ var fb = el('div', 'fb'); fb.appendChild(el('div', 'fb-k', 'Nhận xét')); fb.appendChild(el('div', 'fb-txt', d.comment)); det.appendChild(fb); }
        b.hist.appendChild(det);
      });
    });
  }
  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId || !a.canWrite){
      boxes.forEach(function(b){ b.hist.textContent = ''; b.hist.appendChild(el('p', 'sb-empty', 'Lưu kết quả chỉ được khi em mở trang bằng tài khoản thầy đã mời.')); });
      return;
    }
    db = a.db; myId = a.myId;
        db.collection('books/' + myId + '/vocabex').orderBy('at', 'desc').limit(40).onSnapshot(function(snap){
      subs = snap.docs.map(function(d){
        var x = d.data() || {}, g = (x.gap && typeof x.gap === 'object') ? x.gap : {};
        return { id: d.id, seen: String(x.seen || ''), fbAt: String(x.fbAt || ''), week: +x.week || 1, at: String(x.at || ''),
                 score1: +g.score || 0, total1: +g.total || 0, ans: Array.isArray(g.ans) ? g.ans.map(function(v){ return String(v || ''); }) : [],
                 items: Array.isArray(x.items) ? x.items.map(function(i){ return { n: String((i && i.n) || ''), en: String((i && i.en) || '') }; }) : [],
                 score: String(x.score || '').slice(0, 10), comment: String(x.comment || '').slice(0, 6000), fixes: (x.fixes && typeof x.fixes === 'object') ? x.fixes : {} };
      });
      render();
      try{ window.I8_FBPUSH('vocab', subs.filter(function(d){ return d.score || d.comment || Object.keys(d.fixes).length; }).map(function(d){
        return { key: 'vocab/' + d.id, path: 'books/' + myId + '/vocabex/' + d.id, stamp: d.fbAt || d.at, seen: d.seen, week: d.week, when: d.fbAt || d.at,
                 label: 'Bài tập từ vựng · Tuần ' + d.week, what: d.score ? 'điểm ' + d.score : 'bài chấm' };
      })); }catch(e){}
    }, function(){});
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== xp-hints ===== */
try{
/* ---------- Biển báo XP: cho học sinh biết làm phần nào thì được bao nhiêu XP ----------
   Đọc tiến độ thật từ window.I8_SYSQ() (daily-tasks.js). Chưa đăng nhập thì chỉ hiện mức XP. */
(function(){
  var ST = { rl: ['📖', 'Một vòng Reading + một vòng Listening', 30, 2], pr: ['🎯', 'Một vòng Luyện tập đúng từ 70%', 15, 1], pr3: ['🔥', 'Ba vòng Luyện tập trong ngày', 25, 3],
    vx: ['📚', 'Bài tập từ vựng: Phần 1 đúng từ 14/20', 25, 1], vt: ['🔤', 'Bài tập từ vựng: dịch đạt 5 câu', 20, 5],
    gp10: ['🧩', 'Grammar Practice: 10 câu đúng', 25, 10], gp25: ['💪', 'Grammar Practice: 25 câu đúng', 40, 25],
    wl: ['🛠️', 'Làm xong 1 bài Writing tương tác', 20, 1], ws1: ['📝', 'Viết ≥100 từ rồi bấm Tự chấm', 25, 1], ws3: ['✍️', 'Viết & tự chấm 3 bài khác nhau', 50, 3] };
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  var css = document.createElement('style');
  css.textContent = '.xph{border:2px solid rgba(217,164,65,.75);background:rgba(242,183,5,.11);border-radius:14px;padding:10px 12px;margin:10px 0;font-size:14.5px;line-height:1.45}.xph-h{font-weight:900;font-size:15.5px}.xph-s{opacity:.8;font-size:13.5px;margin:2px 0 6px}'
    + '.xph-r{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px dashed rgba(217,164,65,.5)}.xph-r:first-of-type{border-top:0}.xph-r .t{flex:1}.xph-r b{white-space:nowrap;color:#b45309}.xph-r small{white-space:nowrap;opacity:.8}.xph-r.done b,.xph-r.done .t{opacity:.55}.xph-r.done small{color:#1f8a43;font-weight:800;opacity:1}'
    + '.xph-n{margin-top:6px;font-size:13.5px;opacity:.9}';
  document.head.appendChild(css);
  var list = [];
  function live(){ var m = {}; try{ if(window.I8_SYSQ) window.I8_SYSQ().forEach(function(q){ m[q.id] = q; }); }catch(e){} return m; }
  function paint(o){
    var m = live(), b = o.box; b.textContent = ''; var ids = typeof o.ids === 'function' ? o.ids() : o.ids;
    b.appendChild(el('div', 'xph-h', '🎁 ' + o.title)); b.appendChild(el('div', 'xph-s', 'XP dùng để mở khoá và mua trang phục (skin) trong Phòng học. Mỗi nhiệm vụ được nhận một lần mỗi ngày, máy tự cộng khi em làm xong.'));
    ids.forEach(function(id){ var s = ST[id], q = m[id]; if(!s) return; var done = q && q.done, row = el('div', 'xph-r' + (done ? ' done' : ''));
      row.appendChild(el('span', null, s[0])); row.appendChild(el('span', 't', (q ? q.t : s[1]) + (q && q.d ? '' : '')));
      row.appendChild(el('b', null, '+' + (q ? q.xp : s[2]) + ' XP')); row.appendChild(el('small', null, done ? '✓ Đã nhận' : (q ? q.cur + '/' + q.max : '0/' + s[3]))); b.appendChild(row); });
    if(o.note) b.appendChild(el('div', 'xph-n', o.note));
  }
  function add(o){ o.box = el('div', 'xph'); list.push(o); paint(o); return o.box; }
  function all(){ list.forEach(paint); }
  ['i8:quests', 'i8:sysact', 'i8:xp'].forEach(function(ev){ window.addEventListener(ev, function(){ setTimeout(all, 350); }); });
  setTimeout(all, 2500);

  /* bài tập từ vựng */
  document.querySelectorAll('section.vx').forEach(function(sec){
    var h = sec.querySelector('.sec-h'); if(!h) return;
    var b = add({ ids: ['vx', 'vt'], title: 'Làm bài tập này để nhận XP' });
    h.parentNode.insertBefore(b, h.nextSibling);
  });

  /* Practice: biển báo đổi theo kỹ năng đang mở */
  var skill = document.querySelector('.pr-skill'), hR = document.getElementById('practiceHost'), hL = document.getElementById('practiceHostL'), hW = document.getElementById('practiceHostW'), hGP = document.getElementById('practiceHostGP');
  if(skill){
    function mode(){ var hLG = document.getElementById('practiceHostLG'); if(hLG && !hLG.hidden) return 'w'; var hB = document.getElementById('practiceHostB'); if(hB && !hB.hidden) return 'b'; if(hGP && !hGP.hidden) return 'gp'; if(hW && !hW.hidden) return 'w'; if(hL && !hL.hidden) return 'l'; return 'r'; }
    var M = { r: { ids: ['rl', 'pr', 'pr3'], title: 'Làm Reading để nhận XP' }, l: { ids: ['rl', 'pr', 'pr3'], title: 'Làm Listening để nhận XP' },
      w: { ids: ['wl', 'ws1', 'ws3'], title: 'Làm Writing để nhận XP' },
      b: { ids: ['ws1', 'ws3'], title: 'Viết body đạt để nhận XP', note: 'Mỗi đoạn body đạt (đủ ý, không lỗi ngữ pháp) được +8 XP, mỗi đề một lần mỗi ngày.' },
      gp: { ids: ['gr', 'gp10', 'gp25'], title: 'Làm Grammar Practice để nhận XP', note: 'Ngoài ra, mỗi câu đúng ngay lần đầu được +3 XP, câu sai nhưng sửa lại đúng được +1 XP (tối đa 20 câu có XP mỗi ngày).' } };
    var cur = 'r', o = { ids: M.r.ids, title: M.r.title, note: M.r.note }; var box = add(o);
    skill.parentNode.insertBefore(box, skill.nextSibling);
    function sync(){ var m = mode(); if(m === cur) return; cur = m; o.ids = M[m].ids; o.title = M[m].title; o.note = M[m].note; paint(o); }
    [hR, hL, hW, hGP].forEach(function(h){ if(h) try{ new MutationObserver(sync).observe(h, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){} });
    document.addEventListener('click', function(){ setTimeout(sync, 80); });
    setTimeout(function(){ hGP = document.getElementById('practiceHostGP'); if(hGP) try{ new MutationObserver(sync).observe(hGP, { attributes: true, attributeFilter: ['hidden'] }); }catch(e){} sync(); }, 1500);
  }
})();
}catch(e){ setTimeout(function(){ throw e; }); }
