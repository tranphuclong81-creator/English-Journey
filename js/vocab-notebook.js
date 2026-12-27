
/* ---------- Sổ từ vựng (mỗi em một sổ riêng) ---------- */
(function(){
  var LOCAL_KEY = 'class-notebook-local';
  var forms = Array.prototype.slice.call(document.querySelectorAll('.wc-box'));
  // nhạc để tra từ đỡ chán — mỗi lần bấm phát từ một đoạn ngẫu nhiên
  // danh sách bài của thầy: mỗi lần bấm chọn ngẫu nhiên 1 bài + 1 đoạn ngẫu nhiên; list=RD… để YouTube tự phát tiếp các bài cùng kiểu
  var SONGS = ['wVWvqy-gQ_A'];
  function songUrl(){ var id = SONGS[Math.floor(Math.random() * SONGS.length)]; return 'https://www.youtube.com/watch?v=' + id + '&list=RD' + id + '&t=' + Math.floor(Math.random() * 120) + 's'; }
  var MUSIC = 'https://www.youtube.com/watch?v=' + SONGS[0] + '&list=RD' + SONGS[0];
  var au = null, auName = '', auUrl = '', mBoxes = [];
  function rndStart(dur){ dur = +dur || 0; if(dur < 40) return 0; return Math.floor(Math.random() * (dur - 30)); }
  function mSync(){ mBoxes.forEach(function(x){
    x.play.hidden = !au; x.shuf.hidden = !au;
    x.play.innerHTML = au && !au.paused ? '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'; x.play.setAttribute('aria-label', au && !au.paused ? 'Tạm dừng' : 'Phát');
    x.name.textContent = au ? auName : ''; x.pick.textContent = au ? '↺' : '🎧 Nhạc trong máy'; x.pick.title = au ? 'Chọn bài khác' : 'Chọn một bài nhạc có sẵn trong máy em';
  }); }
  function mJump(){ if(!au) return; try{ au.currentTime = rndStart(au.duration); }catch(e){} var pr = au.play(); if(pr && pr.catch) pr.catch(function(){}); }
  function mLoad(f){
    if(!f || !/^audio\//.test(f.type || '') && !/\.(mp3|m4a|wav|ogg|aac)$/i.test(f.name || '')) return;
    if(au){ try{ au.pause(); }catch(e){} } if(auUrl){ try{ URL.revokeObjectURL(auUrl); }catch(e){} }
    auUrl = URL.createObjectURL(f); au = new Audio(auUrl); au.loop = true; au.volume = .6;
    auName = String(f.name || 'Nhạc').replace(/\.[a-z0-9]+$/i, '').slice(0, 40);
    au.addEventListener('play', mSync); au.addEventListener('pause', mSync);
    au.addEventListener('loadedmetadata', function once(){ au.removeEventListener('loadedmetadata', once); mJump(); });
    var pr = au.play(); if(pr && pr.catch) pr.catch(function(){}); mSync();
  }
  forms.forEach(function(box){
    var m = document.createElement('div'); m.className = 'wc-music';
    var pl = el('div', 'wc-mp');
    var pick = el('button', 'wc-mp-pick'); pick.type = 'button';
    var fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'audio/*,.mp3,.m4a'; fi.hidden = true;
    var play = el('button', 'wc-mp-btn'); play.type = 'button';
    var shuf = el('button', 'wc-mp-btn'); shuf.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 7h3c4 0 6 10 10 10h3M4 17h3c1.6 0 2.8-1.6 3.9-3.6M13.1 9.6C14.2 7.6 15.4 7 17 7h3M17 4l3 3-3 3M17 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'; shuf.type = 'button'; shuf.title = 'Nhảy sang đoạn khác'; shuf.setAttribute('aria-label', 'Nhảy sang đoạn khác');
    var name = el('span', 'wc-mp-name');
    pick.addEventListener('click', function(){ fi.value = ''; fi.click(); });
    fi.addEventListener('change', function(){ mLoad(fi.files && fi.files[0]); });
    play.addEventListener('click', function(){ if(!au) return; if(au.paused) mJump(); else au.pause(); });
    shuf.addEventListener('click', mJump);
    pl.appendChild(play); pl.appendChild(shuf); pl.appendChild(name); pl.appendChild(pick); pl.appendChild(fi);
    mBoxes.push({ play: play, shuf: shuf, name: name, pick: pick });
    var t = el('p', null, '🎵 Thầy biết là việc search từ vựng rất chán, thầy cũng nghĩ như vậy. Nên khi các con search từ vựng, các con có thể bật nhạc lên để thấy hứng thú hơn nhé!');
    var a = el('a', 'wc-music-go', '▶ Nhạc của thầy'); a.href = MUSIC; a.target = '_blank'; a.rel = 'noopener';
    a.title = 'Mở YouTube, mỗi lần bấm phát từ một đoạn khác';
    a.addEventListener('click', function(){ a.href = songUrl(); });
    m.appendChild(pl); m.appendChild(t); m.appendChild(a); box.appendChild(m);
  });
  mSync();
  var nbList = document.getElementById('nbList'), nbMode = document.getElementById('nbMode');
  var nbSearch = document.getElementById('nbSearch'), nbFilter = document.getElementById('nbFilter');
  var nbCopy = document.getElementById('nbCopy'), nbCopyText = document.getElementById('nbCopyText');
  var tabCnt = document.getElementById('tabCnt');

  var mode = 'loading';   // 'db' | 'local' | 'loading'
  var db = null, myId = null, isOwner = false;
  var words = [];         // newest first

  var SPK = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var PRAISE = ['Thêm một bậc thang! Làm tốt lắm!', 'Giỏi quá, em leo cao hơn rồi!', 'Thêm một từ rồi nè, cố gắng lên!', 'Em chăm quá, thầy khen!', 'Tuyệt vời, ghi tiếp nào!'];

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function key(w){ return String(w||'').toLowerCase().trim().replace(/\s+/g,' '); }
  function fmtWhen(iso){
    var d = new Date(iso); if(isNaN(d)) return '';
    function p(n){ return String(n).padStart(2,'0'); }
    return p(d.getDate())+'/'+p(d.getMonth()+1)+' '+p(d.getHours())+':'+p(d.getMinutes());
  }
  /* --- ôn theo lịch: kiểm tra vào ngày 1, 2, 4, 7, 14 sau khi lưu từ (ngày thật) --- */
  var DAYS = [0, 1, 2, 4, 7, 14];   // DAYS[n] = ngày của lần kiểm tra thứ n, tính từ ngày lưu từ
  var MAX = DAYS.length - 1;        // qua 5 mốc = thuộc
  function p2(n){ return String(n).padStart(2,'0'); }
  function dayOf(d){ return d.getFullYear() + '-' + p2(d.getMonth()+1) + '-' + p2(d.getDate()); }
  function today(){ return dayOf(new Date()); }
  function addDays(day, n){ var a = day.split('-'); return dayOf(new Date(+a[0], +a[1]-1, +a[2] + n)); }
  function fmtDay(day){ if(!day) return ''; var a = day.split('-'); return a[2] + '/' + a[1]; }
  function gapAfter(stage){ return DAYS[stage+1] - DAYS[stage]; }
  function isDay(v){ return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v); }

  function clean(x){
    x = x || {};
    var at = String(x.at || '');
    var stage = Math.max(0, Math.min(MAX, Math.floor(+x.stage || 0)));
    var made = isNaN(new Date(at)) ? today() : dayOf(new Date(at));
    return {
      _id: x._id, week: +x.week || 1, source: String(x.source || ''), word: String(x.word || '').slice(0,60),
      pos: String(x.pos || '').slice(0,8),
      lit: String(x.lit || (!x.fig ? x.meaning : '') || '').slice(0,120), fig: String(x.fig || '').slice(0,120),
      example: String(x.example || '').slice(0,300), at: at,
      stage: stage,
      due: stage >= MAX ? '' : (isDay(x.due) ? x.due : addDays(made, 1)),
      last: isDay(x.last) ? x.last : '',
      retryAt: (x.retryAt && !isNaN(new Date(x.retryAt))) ? String(x.retryAt) : '',
      right: Math.max(0, Math.floor(+x.right || 0)), wrong: Math.max(0, Math.floor(+x.wrong || 0))
    };
  }
  function meanText(d){ return [d.lit, d.fig ? 'bóng: ' + d.fig : ''].filter(Boolean).join(' · '); }
  function meanEls(parent, d){
    if(d.lit){ var a = el('div', null); a.appendChild(el('span', 'lbl', 'Nghĩa đen')); a.appendChild(el('span', null, d.lit)).setAttribute('data-ugc', '1'); parent.appendChild(a); }
    if(d.fig){ var b = el('div', null); b.appendChild(el('span', 'lbl', 'Nghĩa bóng')); b.appendChild(el('span', null, d.fig)).setAttribute('data-ugc', '1'); parent.appendChild(b); }
  }
  function dueWords(){
    var t = today();
    var now = Date.now();
    return words.filter(function(d){ return d.stage < MAX && d.due && d.due <= t && !(d.due === t && d.retryAt && new Date(d.retryAt).getTime() > now); })
                .sort(function(a,b){ return a.due < b.due ? -1 : a.due > b.due ? 1 : (a.at < b.at ? -1 : 1); });
  }
  function loadLocal(){ try{ var a = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); return Array.isArray(a) ? a.map(clean) : []; }catch(e){ return []; } }
  function saveLocal(){ try{ localStorage.setItem(LOCAL_KEY, JSON.stringify(words)); }catch(e){} }
  function col(){ return db.collection('books/' + myId + '/words'); }
  /* Sổ lớn hơn 1000 từ: 1000 từ mới nhất theo dõi trực tiếp, phần cũ hơn tải thêm từng đợt 1000 (không giới hạn tổng) */
  var headDocs = [], olderDocs = [], olderCut = null, olderBusy = false, olderWant = null, PAGE = 1000;
  function mapDoc(d){ var x = Object.assign({}, d.data() || {}); x._id = d.id; return clean(x); }
  function mergeWords(){ var seen = {}; words = headDocs.concat(olderDocs).filter(function(x){ if(seen[x._id]) return false; seen[x._id] = 1; return true; }); }
  function fetchOlder(cut){
    if(olderBusy){ olderWant = cut; return; }
    olderBusy = true; olderWant = null;
    var acc = [], pages = 0;
    function done(){ olderBusy = false; olderDocs = acc; olderCut = cut; mergeWords(); renderAll(); if(olderWant !== null && olderWant !== cut) fetchOlder(olderWant); }
    (function next(c){
      Promise.resolve(col().where('at', '<=', c).orderBy('at', 'desc').limit(PAGE).get()).then(function(s){
        var ds = s.docs.map(mapDoc); acc = acc.concat(ds); pages++;
        var nc = ds.length ? ds[ds.length - 1].at : c;
        if(ds.length >= PAGE && pages < 40 && nc !== c) next(nc); else done();
      }, function(){ olderBusy = false; setTimeout(function(){ fetchOlder(olderWant !== null ? olderWant : cut); }, 5000); });
    })(cut);
  }
  document.addEventListener('visibilitychange', function(){ if(document.visibilityState === 'visible' && olderCut !== null && mode === 'db') fetchOlder(olderCut); });

  function setModeNote(text, warn){
    var all = [nbMode].concat(forms.map(function(f){ return f.querySelector('.wc-mode'); }));
    all.forEach(function(m){ if(!m) return; m.textContent = text || ''; m.className = 'wc-mode' + (warn ? ' warn' : ''); });
  }

  /* --- chips dưới phần Tra & ghi từ --- */
  function renderForms(){
    forms.forEach(function(box){
      var wk = +box.dataset.week || 1;
      var fixed = box.dataset.fixed === '1', src0 = box.dataset.source;
      var list = words.filter(function(d){ return d.week === wk && (!fixed || d.source === src0); });
      box.querySelector('.wc-count').textContent = list.length;
      var dueEl = box.querySelector('.wc-due'), dn = mode === 'loading' ? 0 : dueWords().length;
      if(dueEl){ dueEl.hidden = !dn; dueEl.querySelector('.wc-due-n').textContent = dn; }
      var chips = box.querySelector('.wc-chips');
      chips.textContent = '';
      if(!list.length){ chips.appendChild(el('span', 'wc-chip', mode === 'loading' ? 'Đang tải…' : 'Chưa có từ nào. Em ghi từ đầu tiên đi!')); return; }
      list.slice().reverse().forEach(function(d){
        var c = el('span', 'wc-chip');
        c.appendChild(el('b', null, d.word));
        c.appendChild(el('span', null, ' — ' + meanText(d)));
        chips.appendChild(c);
      });
    });
  }

  /* --- tab Sổ từ vựng --- */
  function renderFilter(){
    var weeks = [];
    words.forEach(function(d){ if(weeks.indexOf(d.week) < 0) weeks.push(d.week); });
    weeks.sort(function(a,b){ return b-a; });
    var cur = nbFilter.value;
    nbFilter.textContent = '';
    var o = el('option', null, 'Tất cả các tuần'); o.value = 'all'; nbFilter.appendChild(o);
    weeks.forEach(function(w){ var op = el('option', null, 'Tuần ' + w); op.value = String(w); nbFilter.appendChild(op); });
    nbFilter.value = (cur === 'all' || weeks.indexOf(+cur) >= 0) ? cur : 'all';
  }
  function filtered(){
    var qv = key(nbSearch.value), wk = nbFilter.value;
    return words.filter(function(d){
      if(wk !== 'all' && String(d.week) !== wk) return false;
      if(!qv) return true;
      return key(d.word).indexOf(qv) >= 0 || key(d.lit).indexOf(qv) >= 0 || key(d.fig).indexOf(qv) >= 0;
    });
  }
  function renderNotebook(){
    var weekAgo = Date.now() - 7*86400000;
    tabCnt.textContent = words.length;
    document.getElementById('nbTotal').textContent = words.length;
    document.getElementById('nbWeek').textContent = words.filter(function(d){ var t = new Date(d.at).getTime(); return !isNaN(t) && t >= weekAgo; }).length;
    document.getElementById('nbLast').textContent = words.length ? fmtWhen(words[0].at) : '—';
    renderFilter();
    nbList.textContent = '';
    if(mode === 'loading'){ nbList.appendChild(el('div', 'nb-empty', 'Đang mở sổ…')); return; }
    var list = filtered();
    if(!words.length){ nbList.appendChild(el('div', 'nb-empty', 'Sổ còn trống. Làm xong bài đọc, em ghi từ mới ở cuối phần Đọc hiểu nha.')); return; }
    if(!list.length){ nbList.appendChild(el('div', 'nb-empty', 'Không tìm thấy từ nào khớp.')); return; }
    /* thẻ từ dạng lật: điện thoại 1 thẻ, tablet 2, máy tính 3 — thứ tự ngẫu nhiên, bấm "Từ mới" để qua */
    var ids = list.map(function(d){ return d._id; }), byId = {};
    list.forEach(function(d){ byId[d._id] = d; });
    var sig = nbSearch.value + '|' + nbFilter.value;
    if(deck.sig !== sig){ deck = { sig: sig, ids: shuffle(ids.slice()), pos: 0 }; }
    else {
      var kept = deck.ids.filter(function(id){ return byId[id]; });
      var added = ids.filter(function(id){ return kept.indexOf(id) < 0; });
      var at = Math.min(deck.pos, kept.length);
      deck.ids = kept.slice(0, at).concat(added, kept.slice(at));
    }
    var n = perView(), L = deck.ids.length;
    var focusId = editId || armId;
    if(focusId && deck.ids.indexOf(focusId) >= 0) deck.pos = Math.floor(deck.ids.indexOf(focusId) / n) * n;
    deck.pos = Math.floor(deck.pos / n) * n; if(deck.pos >= L) deck.pos = 0;
    var grid = el('div', 'vc-grid'); grid.style.setProperty('--n', n);
    deck.ids.slice(deck.pos, deck.pos + n).forEach(function(id){ grid.appendChild(vocabCard(byId[id])); });
    nbList.appendChild(grid);
    if(L > n){
      var nav = el('div', 'vc-nav');
      var pv = el('button', 'vc-prev', '←'); pv.type = 'button'; pv.setAttribute('aria-label', 'Thẻ trước');
      pv.addEventListener('click', function(){ deckGo(-1); });
      var e1 = Math.min(L, deck.pos + n), info = el('span', 'vc-info', 'Từ ' + (deck.pos + 1) + (e1 > deck.pos + 1 ? '–' + e1 : '') + ' / ' + L);
      var nx = el('button', 'vc-next', 'Từ mới →'); nx.type = 'button';
      nx.addEventListener('click', function(){ deckGo(1); });
      nav.appendChild(pv); nav.appendChild(info); nav.appendChild(nx);
      nbList.appendChild(nav);
    }
  }
  var deck = { sig: null, ids: [], pos: 0 };
  function shuffle(a){ for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function perView(){ var w = window.innerWidth || 1200; return w < 640 ? 1 : w < 1024 ? 2 : 3; }
  function deckGo(dir){
    var n = perView(), L = deck.ids.length;
    editId = null; armId = null;
    if(dir > 0){
      deck.pos += n;
      if(deck.pos >= L){ deck.ids = shuffle(deck.ids); deck.pos = 0; }   // xem hết thì xáo lại
    } else {
      deck.pos -= n; if(deck.pos < 0) deck.pos = Math.floor((L - 1) / n) * n;
    }
    renderNotebook();
  }
  (function(){
    var lastN = perView(), sx = null, sy = null;
    window.addEventListener('resize', function(){ var n = perView(); if(n !== lastN){ lastN = n; renderNotebook(); } });
    nbList.addEventListener('touchstart', function(e){ if(e.touches.length === 1){ sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    nbList.addEventListener('touchend', function(e){
      if(sx === null || editId) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if(Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy) && nbList.querySelector('.vc-nav')) deckGo(dx < 0 ? 1 : -1);
    });
  })();
  var ICON_EDIT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/></svg>';
  var ICON_DEL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
  function vocabCard(d){
    if(editId === d._id) return editCard(d);
    var card = el('div', 'nb-card vc-card');
    var hd = el('div', 'vc-head');
    hd.appendChild(el('span', 'vc-pill', 'Vocabulary'));
    var say = el('button', 'say vc-say'); say.type = 'button'; say.dataset.say = d.word;
    say.setAttribute('aria-label', 'Nghe phát âm ' + d.word); say.innerHTML = SPK;
    hd.appendChild(say); card.appendChild(hd);
    var w = el('div', 'vc-word');
    w.appendChild(el('span', 'nb-word', d.word));
    if(d.pos) w.appendChild(el('span', 'nb-pos', '(' + d.pos + ')'));
    card.appendChild(w);
    var ms = el('div', 'vc-sec');
    ms.appendChild(el('div', 'vc-lbl', 'Meaning'));
    var both = d.lit && d.fig;
    if(d.lit){ var a = el('div', 'vc-mean'); if(both) a.appendChild(el('span', 'vc-tag', 'nghĩa đen')); a.appendChild(document.createTextNode(cap(d.lit))); ms.appendChild(a); }
    if(d.fig){ var b = el('div', 'vc-mean'); b.appendChild(el('span', 'vc-tag', 'nghĩa bóng')); b.appendChild(document.createTextNode(cap(d.fig))); ms.appendChild(b); }
    card.appendChild(ms);
    if(d.example){
      var ex = el('div', 'vc-sec vc-exs');
      ex.appendChild(el('div', 'vc-lbl ex', 'Example'));
      ex.appendChild(el('div', 'vc-ex', '"' + d.example.replace(/^["“”\s]+|["“”\s]+$/g, '') + '"'));
      card.appendChild(ex);
    }
    var ft = el('div', 'vc-foot');
    var tt = today(), stt;
    if(d.stage >= MAX) stt = el('span', 'nb-due master', 'Đã thuộc ✓');
    else if(d.due <= tt) stt = el('span', 'nb-due now', 'Cần ôn hôm nay');
    else stt = el('span', 'nb-due', 'Ôn ngày ' + DAYS[d.stage+1] + ' · ' + fmtDay(d.due));
    stt.title = 'Đã qua ' + d.stage + '/' + MAX + ' mốc ôn' + (d.right || d.wrong ? ' · đúng ' + d.right + ', sai ' + d.wrong : '');
    ft.appendChild(stt);
    var acts = el('span', 'vc-acts');
    var ed = el('button', 'vc-ic'); ed.type = 'button'; ed.innerHTML = ICON_EDIT; ed.setAttribute('aria-label', 'Sửa từ ' + d.word); ed.title = 'Sửa';
    ed.addEventListener('click', function(){ editId = d._id; draft = { word: d.word, lit: d.lit, fig: d.fig, example: d.example, source: d.source }; armId = null; renderNotebook(); var f = nbList.querySelector('.nb-editing input'); if(f) f.focus(); });
    var del = el('button', 'vc-ic del'); del.type = 'button'; del.innerHTML = ICON_DEL; del.setAttribute('aria-label', 'Xoá từ ' + d.word); del.title = 'Xoá';
    del.addEventListener('click', function(){ armId = d._id; renderNotebook(); });
    acts.appendChild(ed); acts.appendChild(del); ft.appendChild(acts);
    card.appendChild(ft);
    if(armId === d._id){
      var cf = el('div', 'nb-confirm');
      cf.appendChild(el('span', null, 'Xoá "' + d.word + '" khỏi sổ?'));
      var yes = el('button', 'nb-yes', 'Xoá'); yes.type = 'button';
      var no = el('button', 'nb-no', 'Không'); no.type = 'button';
      yes.addEventListener('click', function(){ removeWord(d, yes); });
      no.addEventListener('click', function(){ armId = null; renderNotebook(); });
      cf.appendChild(yes); cf.appendChild(no);
      if(errMsg[d._id]) cf.appendChild(el('span', 'nb-err', errMsg[d._id]));
      card.appendChild(cf);
    }
    return card;
  }
  function cap(t){ t = String(t || '').trim(); return t.charAt(0).toUpperCase() + t.slice(1); }
  function renderAll(){
    window.I8_WORDS = words.slice();
    try{ window.dispatchEvent(new Event('i8:words')); }catch(e){}
    renderForms(); renderNotebook(); renderReview();
    if(mode !== 'loading'){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { words: words.length, master: words.filter(function(d){ return d.stage >= MAX; }).length, reviews: words.reduce(function(a, d){ return a + (d.right || 0) + (d.wrong || 0); }, 0) } })); }catch(e){}
    }
  }

  /* --- ghi / xoá --- */
  var editId = null, armId = null, draft = {}, errMsg = {};
  function removeWord(d, btn){
    if(mode === 'local'){
      armId = null; words = words.filter(function(x){ return x._id !== d._id; }); saveLocal(); renderAll(); return;
    }
    btn.disabled = true; btn.textContent = 'Đang xoá…'; delete errMsg[d._id];
    Promise.resolve(col().doc(d._id).delete()).then(function(){
      armId = null;
      words = words.filter(function(x){ return x._id !== d._id; }); headDocs = headDocs.filter(function(x){ return x._id !== d._id; }); olderDocs = olderDocs.filter(function(x){ return x._id !== d._id; }); renderAll();
    }, function(err){
      errMsg[d._id] = (err && (err.code === 'not_granted' || err.code === 'revoked' || err.code === 'permission_denied')) ? 'Em chưa có quyền xoá, nhờ thầy kiểm tra quyền "Can edit".' : 'Chưa xoá được do mạng, em thử lại nhé.';
      renderNotebook();
    });
  }
  function editCard(d){
    var card = el('form', 'nb-card nb-editing'); card.noValidate = true;
    function field(label, key, max, ph){
      var l = el('label', null, label); var i = el('input'); i.value = draft[key] || ''; i.maxLength = max; i.autocomplete = 'off'; if(ph) i.placeholder = ph;
      i.addEventListener('input', function(){ draft[key] = i.value; }); l.appendChild(i); card.appendChild(l); return i;
    }
    field('Từ / cụm từ', 'word', 60);
    field('Nghĩa đen', 'lit', 120);
    field('Nghĩa bóng (nếu có)', 'fig', 120);
    field('Câu trong bài (không bắt buộc)', 'example', 300);
    var row = el('div', 'nb-erow');
    var sv = el('button', 'nb-yes', 'Lưu'); sv.type = 'submit';
    var cc = el('button', 'nb-no', 'Huỷ'); cc.type = 'button';
    var msg = el('span', 'nb-err', errMsg['e' + d._id] || '');
    row.appendChild(sv); row.appendChild(cc); row.appendChild(msg); card.appendChild(row);
    cc.addEventListener('click', function(){ editId = null; renderNotebook(); });
    card.addEventListener('submit', function(ev){
      ev.preventDefault();
      var w = String(draft.word || '').trim().replace(/\s+/g, ' '), lit = String(draft.lit || '').trim(), fig = String(draft.fig || '').trim();
      if(!w){ msg.textContent = 'Em ghi từ trước nhé.'; return; }
      if(!lit && !fig){ msg.textContent = 'Em ghi ít nhất 1 nghĩa nhé.'; return; }
      if(words.some(function(x){ return x._id !== d._id && key(x.word) === key(w); })){ msg.textContent = 'Từ "' + w + '" đã có trong sổ rồi.'; return; }
      var upd = { word: w, lit: lit, fig: fig, example: String(draft.example || '').trim(), meaning: [lit, fig ? 'bóng: ' + fig : ''].filter(Boolean).join(' · ') };
      if(mode === 'local'){
        words.forEach(function(x){ if(x._id === d._id) Object.keys(upd).forEach(function(k){ x[k] = upd[k]; }); });
        editId = null; saveLocal(); renderAll(); return;
      }
      sv.disabled = true; msg.textContent = 'Đang lưu…';
      Promise.resolve(col().doc(d._id).update(upd)).then(function(){
        editId = null; delete errMsg['e' + d._id];
        words.forEach(function(x){ if(x._id === d._id) Object.keys(upd).forEach(function(k){ x[k] = upd[k]; }); });
        renderAll();
      }, function(){ sv.disabled = false; errMsg['e' + d._id] = 'Chưa lưu được, em thử lại nhé.'; msg.textContent = errMsg['e' + d._id]; });
    });
    return card;
  }

  // thêm từ từ nơi khác trên trang (thẻ từ vựng của tuần)
  window.I8_ADDWORD = function(o){
    if(mode === 'loading') return Promise.reject('loading');
    if(words.some(function(d){ return key(d.word) === key(o.word); })) return Promise.resolve('dup');
    var doc = clean({ week: +o.week || 1, source: o.source || '', word: String(o.word || '').trim(), pos: o.pos || '', lit: o.lit || '', fig: '',
                      example: o.example || '', at: new Date().toISOString(), stage: 0, due: addDays(today(), 1), right: 0, wrong: 0 });
    delete doc._id; delete doc.last;
    doc.meaning = meanText(doc);
    if(mode === 'local'){ doc._id = 'l' + Date.now() + Math.random().toString(36).slice(2,6); words.unshift(doc); saveLocal(); renderAll(); return Promise.resolve('ok'); }
    return Promise.resolve(col().add(doc)).then(function(){ return 'ok'; });
  };
  forms.forEach(function(box){
    var form = box.querySelector('form'), status = box.querySelector('.wc-status'), save = box.querySelector('.wc-save');
    function setStatus(t, kind){ status.textContent = t || ''; status.className = 'wc-status' + (kind ? ' ' + kind : ''); }
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      if(mode === 'loading'){ setStatus('Sổ đang mở, em chờ xíu nha…', 'warn'); return; }
      var w = form.word.value.trim().replace(/\s+/g,' '), lit = form.lit.value.trim(), fig = form.fig.value.trim();
      if(!w){ setStatus('Em ghi từ trước nha.', 'warn'); form.word.focus(); return; }
      if(!lit && !fig){ setStatus('Em ghi ít nhất 1 nghĩa (đen hoặc bóng) nha.', 'warn'); form.lit.focus(); return; }
      var wk = +box.dataset.week || 1, src = form.source ? form.source.value : box.dataset.source;
      var dup = words.some(function(d){ return key(d.word) === key(w); });
      if(dup){ setStatus('Từ "' + w + '" có trong sổ rồi nè.', 'warn'); return; }
      var doc = clean({ week: wk, source: src, word: w, pos: form.pos ? form.pos.value : '', lit: lit, fig: fig,
                        example: form.example.value.trim(), at: new Date().toISOString(),
                        stage: 0, due: addDays(today(), 1), right: 0, wrong: 0 });
      delete doc._id; delete doc.last;
      doc.meaning = meanText(doc);
      function done(){
        var keepSrc = form.source ? form.source.value : '';
        form.reset(); if(form.source) form.source.value = keepSrc; form.word.focus();
        setStatus('Đã lưu "' + w + '". ' + PRAISE[Math.floor(Math.random()*PRAISE.length)], 'good');
      }
      if(mode === 'local'){
        doc._id = 'l' + Date.now() + Math.random().toString(36).slice(2,6);
        words.unshift(doc); saveLocal(); renderAll(); done(); return;
      }
      save.disabled = true; setStatus('Đang lưu…');
      col().add(doc).then(function(){ save.disabled = false; done(); }, function(err){
        save.disabled = false;
        var code = err && err.code;
        if(code === 'invalid_argument' || code === 'not_granted' || code === 'revoked'){
          goLocal('Em chưa có quyền ghi vào sổ chung nên từ sẽ lưu tạm trên máy này (thầy chưa xem được). Em nhờ thầy mời lại với quyền "Contributor" nha.');
          setStatus('Bấm "Lưu vào sổ" lần nữa để lưu tạm trên máy nha.', 'warn');
        } else if(code === 'quota_exceeded'){
          setStatus('Sổ đã đầy, em nhắn thầy nha.', 'warn');
        } else {
          setStatus('Chưa lưu được do mạng. Em bấm lại sau ít phút nha.', 'warn');
        }
      });
    });
  });

  /* --- phiên ôn theo lịch --- */
  var rvLadder = document.getElementById('rvLadder'), rvDueN = document.getElementById('rvDueN');
  var rvStart = document.getElementById('rvStart'), rvNextTxt = document.getElementById('rvNext');
  var rvHome = document.getElementById('rvHome'), rvSession = document.getElementById('rvSession'), rvDone = document.getElementById('rvDone');
  var rvMean = document.getElementById('rvMean'), rvEx = document.getElementById('rvEx'), rvInput = document.getElementById('rvInput');
  var rvForm = document.getElementById('rvForm'), rvCheck = document.getElementById('rvCheck'), rvGiveUp = document.getElementById('rvGiveUp');
  var rvGoNext = document.getElementById('rvGoNext'), rvFb = document.getElementById('rvFb'), rvNote = document.getElementById('rvNote');
  var tabDue = document.getElementById('tabDue');
  var session = null, lastDay = today();
  var GOOD = ['Đúng rồi! Làm tốt lắm!', 'Chuẩn luôn, giỏi quá!', 'Đúng rồi nè, thầy khen!', 'Xuất sắc, lên thêm một bậc rồi!'];

  /* --- khung "Hôm nay cần ôn" thật bắt mắt ở đầu Sổ từ vựng --- */
  var hero = el('section', 'due-hero');
  hero.innerHTML = '<div class="dh-num"><b id="dhN">0</b><span>từ đến hạn</span></div><div class="dh-tx"><div class="dh-t">Ôn tập ngay hôm nay</div><div class="dh-k" id="dhK"></div><div class="dh-s" id="dhS"></div></div>' +
    '<div class="dh-btns"><button type="button" class="dh-go" id="dhGo"><span class="dh-bn">1</span> Ôn từ đã học</button><button type="button" class="dh-go dh-free" id="dhFree"><span class="dh-bn">2</span> Ôn tập tự do · 4 trò chơi</button></div>';
  var wbAnchor = document.getElementById('wordbox') || document.getElementById('rv');
  if(wbAnchor) wbAnchor.parentNode.insertBefore(hero, wbAnchor);
  document.getElementById('dhFree').addEventListener('click', function(){ if(window.I8_OPEN_FREE) window.I8_OPEN_FREE(); });
  document.getElementById('dhGo').addEventListener('click', function(){
    if(!rvStart.disabled) rvStart.click();
  });
  /* --- màn hình riêng chỉ để ôn từ: thanh trên cùng + nút thoát --- */
  (function(){
    var rv = document.getElementById('rv'); if(!rv) return;
    var top = el('div', 'rv-top');
    top.innerHTML = '<div class="rv-top-t">Ôn từ đã học</div><div class="rv-top-s">Tập trung nhé, mỗi từ chỉ vài giây thôi!</div>';
    var x = el('button', 'rv-exit', '← Về sổ từ vựng'); x.type = 'button';
    x.addEventListener('click', function(){
      if(!rvSession.hidden) document.getElementById('rvStop').click();
      else if(!rvDone.hidden) document.getElementById('rvBack').click();
      try{ hero.scrollIntoView({ block: 'start' }); }catch(e){}
    });
    top.appendChild(x);
    rv.insertBefore(top, rv.firstChild);
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && document.body.classList.contains('rv-focus')) x.click(); });
    // đưa khung ôn ra thẳng body để phủ kín màn hình (khung cha có hiệu ứng làm lệch vị trí)
    var home = rv.parentNode, after = rv.nextSibling;
    function sync(){
      var on = !rvSession.hidden || !rvDone.hidden;
      if(on && rv.parentNode !== document.body){ home = rv.parentNode; after = rv.nextSibling; document.body.appendChild(rv); }
      if(!on && rv.parentNode === document.body && home){ home.insertBefore(rv, after && after.parentNode === home ? after : null); }
      document.body.classList.toggle('rv-focus', on); if(on) try{ rv.scrollTop = 0; }catch(e){}
    }
    new MutationObserver(sync).observe(rvSession, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(sync).observe(rvDone, { attributes: true, attributeFilter: ['hidden'] });
  })();
  function renderHero(due){
    var t = today(), doneToday = words.filter(function(d){ return d.last === t; }).length;
    var n = due.length, k = document.getElementById('dhK'), s = document.getElementById('dhS');
    document.getElementById('dhN').textContent = mode === 'loading' ? '…' : n;
    hero.className = 'due-hero' + (n ? ' hot' : words.length ? ' ok' : '');
    var go = document.getElementById('dhGo'); go.disabled = !n; go.title = n ? '' : 'Hôm nay chưa có từ đến hạn ôn';
    if(mode === 'loading'){ k.textContent = 'Đang mở sổ…'; s.textContent = ''; return; }
    if(n){ k.textContent = 'Có ' + n + ' từ đến hạn ôn'; s.textContent = 'Khoảng ' + Math.max(1, Math.round(n * 12 / 60)) + ' phút' + (doneToday ? ' · đã ôn ' + doneToday + ' từ hôm nay' : '') + '. Ôn ngay kẻo quên nhé!'; }
    else if(words.length){
      var up = words.filter(function(d){ return d.stage < MAX && d.due > t; }).map(function(d){ return d.due; }).sort();
      k.textContent = 'Từ đã học: ôn xong rồi!';
      s.textContent = (up.length ? 'Lần ôn tới: ' + (up[0] === addDays(t, 1) ? 'ngày mai' : fmtDay(up[0])) + ' (' + up.filter(function(x){ return x === up[0]; }).length + ' từ). ' : 'Em đã thuộc hết các từ trong sổ. ') + 'Muốn ôn thêm thì chơi Ôn tập tự do nhé!';
    } else { k.textContent = 'Chưa có từ nào cần ôn'; s.textContent = 'Ghi từ mới bên dưới, ngày mai sẽ có bài ôn đầu tiên.'; }
  }

  function renderReview(){
    var t = today();
    var counts = [0,0,0,0,0,0];
    words.forEach(function(d){ counts[d.stage]++; });
    rvLadder.textContent = '';
    for(var s=0; s<=MAX; s++){
      var step = el('div', 'rv-step' + (s === MAX ? ' master' : ''));
      step.appendChild(el('div', 'd', s === MAX ? 'Đã thuộc' : 'Chờ ngày ' + DAYS[s+1]));
      step.appendChild(el('div', 'c', String(counts[s])));
      rvLadder.appendChild(step);
    }
    var due = mode === 'loading' ? [] : dueWords();
    renderHero(due);
    rvDueN.textContent = due.length;
    tabDue.hidden = !due.length; tabDue.textContent = due.length ? String(due.length) : ''; tabDue.title = due.length + ' từ cần ôn hôm nay';
    rvStart.disabled = !due.length || mode === 'loading';
    if(!due.length){
      var upcoming = words.filter(function(d){ return d.stage < MAX && d.due > t; }).map(function(d){ return d.due; }).sort();
      if(!words.length) rvNextTxt.textContent = 'Ghi từ mới sau bài đọc, ngày mai sẽ có bài kiểm tra đầu tiên.';
      else if(upcoming.length){
        var n = upcoming.filter(function(x){ return x === upcoming[0]; }).length;
        rvNextTxt.textContent = 'Xong phần hôm nay rồi, giỏi lắm! Lần ôn tới: ' + (upcoming[0] === addDays(t,1) ? 'ngày mai' : fmtDay(upcoming[0])) + ' (' + n + ' từ).';
      } else rvNextTxt.textContent = 'Em đã thuộc hết các từ trong sổ rồi. Quá đỉnh!';
    } else rvNextTxt.textContent = '';
  }

  function blankOut(ex, w){
    if(!ex || !w) return '';
    var re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    return re.test(ex) ? ex.replace(re, '_____') : '';
  }
  /* --- hai kiểu ôn: 'va' hiện nghĩa, em gõ từ tiếng Anh; 'av' hiện từ tiếng Anh, em gõ nghĩa tiếng Việt (27/12/2026). Máy nhớ kiểu em chọn lần trước --- */
  var rvDir = document.getElementById('rvDir'), rvAsk = document.getElementById('rvAsk'), dir = 'va';
  try{ if(localStorage.getItem('i8-rv-dir') === 'av') dir = 'av'; }catch(e){}
  function markDir(){ [].forEach.call(rvDir.children, function(b){ var on = b.dataset.dir === dir; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
  rvDir.addEventListener('click', function(ev){
    var b = ev.target.closest('button'); if(!b || b.dataset.dir === dir) return;
    dir = b.dataset.dir; try{ localStorage.setItem('i8-rv-dir', dir); }catch(e){} markDir();
    /* câu đang hỏi: cất từ này xuống cuối lượt (em vừa nhìn thấy nó rồi) và hỏi từ khác theo kiểu mới; câu đã trả lời thì đổi từ câu sau */
    if(session && !session.answered && session.items[session.i]){ if(session.items.length - session.i > 1) session.items.push(session.items.splice(session.i, 1)[0]); showQ(); }
  });
  markDir();
  /* So nghĩa em gõ với nghĩa trong sổ. Trong sổ mỗi em ghi một kiểu, ví dụ "nhanh/ mau lẹ", "(adj) nặng, vất vả (nói về công việc)", "bị mệt, uể oải".
     Đúng một trong các nghĩa là được; gõ không dấu, thiếu "sự", "bị", "một cách", hay lỡ tay sai một chữ cái vẫn tính. Không chắc thì hỏi lại em chứ không chấm sai ngay. */
  function vnBo(s){ return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function vnGon(s){ return String(s || '').toLowerCase().normalize('NFC').replace(/[“”"'‘’`.!?*_~\[\]{}]/g, ' ').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function vnTo(a){ return a.map(function(w){ return vnBo(w).replace(/^(ko|k|kh|hong|hok)$/, 'khong').replace(/^(dc|đc)$/, 'duoc').replace(/^([hklmst]|qu)y$/, '$1i'); }); }
  /* tiếng đệm đứng đầu, đứng một mình thì giữ. Số 2: chỉ bỏ khi phía sau còn từ hai tiếng trở lên ("việc làm", "một mình", "được phép" phải giữ nguyên) */
  var VN_DAU = { 'sự': 1, 'cái': 1, 'con': 1, 'chiếc': 1, 'các': 1, 'những': 1, 'bị': 1, 'là': 1, 'thì': 1, 'mà': 1, 'và': 1, 'việc': 2, 'một': 2, 'được': 2 }, VN_CUM = ['một cách', 'mang tính chất', 'mang tính', 'có tính chất', 'có tính', 'nghĩa là'], VN_DAU0 = {};
  Object.keys(VN_DAU).forEach(function(k){ VN_DAU0[vnBo(k)] = VN_DAU[k]; }); var VN_CUM0 = VN_CUM.map(vnBo);
  function vnCo(t){ /* t đã qua vnGon: trả về { d: đủ chữ, c: phần chính, dau: có gõ dấu không } (chữ đã bỏ dấu) */
    var dau = t !== vnBo(t), D = dau ? VN_DAU : VN_DAU0, C = dau ? VN_CUM : VN_CUM0;
    var x = (' ' + t + ' ').replace(dau ? / (cái gì đó|điều gì đó|người nào đó|ai đó|gì đó|cái gì|điều gì|sth|sb|smt|something|somebody)(?= )/g : / (cai gi do|dieu gi do|nguoi nao do|ai do|gi do|cai gi|dieu gi|sth|sb|smt|something|somebody)(?= )/g, '').trim(), lap = true;
    while(lap){ lap = false;
      C.forEach(function(c){ if(x.indexOf(c + ' ') === 0){ x = x.slice(c.length + 1); lap = true; } });
      var a = x.split(' '), k = D[a[0]]; if(k && a.length > k && !(a[0] === 'bị' && a[1] === 'thương')){ x = a.slice(1).join(' '); lap = true; } }
    return { d: vnTo(t.split(' ')), c: vnTo((x || t).split(' ')), dau: dau };
  }
  function vnParts(s){
    var o = [], t = String(s || '').replace(/^\s*(nghĩa )?(đen|bóng)\s*:/i, ''), trong = [];
    var ngoai = t.replace(/\(([^)]*)\)?/g, function(m, x){ trong.push(x); return ' '; });
    function vao(y){ y = vnGon(y); if(y){ var p = vnCo(y); p.t = y; o.push(p); } }
    function them(x){ x.split(/[,;\/|·•\n:=+]|\s[-–—]\s|\.\.\.|…|(?:^|\s)(?:hoặc|or)(?=\s)/i).forEach(function(y){ y = y.trim(); if(y && !/^(n|v|adj|adv|prep|phr|phr v|phrasal verb|np|vp|cũng|idiom|conj|pron)\.?$/i.test(y)) vao(y); }); }
    them(ngoai);
    if(o.length > 1) vao(ngoai.replace(/[,;\/|·•:=+]/g, ' '));
    /* trong ngoặc thường là lời giải thích thêm, chỉ tính là nghĩa khi ghi "(cũng: ...)" hoặc khi ngoài ngoặc không có gì */
    var co = o.length; trong.forEach(function(x){ if(!co || /^\s*(cũng|hoặc|hay|tức|nghĩa là|=|or\b|also\b)/i.test(x)) them(x.replace(/^\s*(cũng|hoặc|hay|tức là|tức|nghĩa là|=|or\b|also\b)\s*:?/i, '')); });
    return o;
  }
  function gan1(a, b){ /* lệch nhau tối đa một chữ cái */
    if(a === b) return true; if(Math.abs(a.length - b.length) > 1) return false;
    var i = 0; while(i < a.length && i < b.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
  }
  var VN_PHU = /^(khong|chua|chang|dung|thieu|mat|vo)$/;
  function phu(l){ return l.filter(function(w){ return VN_PHU.test(w); }).length; }
  function giong(g, a){
    var gd = g.d.join(''), gc = g.c.join(''), ad = a.d.join(''), ac = a.c.join('');
    if(gd === ad || gd === ac || gc === ad || gc === ac) return true;
    if(phu(g.c) !== phu(a.c)) return false; /* "không thể tránh" khác "thể tránh" */
    /* lỡ tay sai một chữ cái: em gõ có dấu thì so cả dấu, gõ không dấu thì chỉ bỏ qua khi cụm đủ dài */
    if(g.dau ? g.t.length >= 5 && gan1(g.t, a.t) : gc.length >= 10 && gan1(gc, ac)) return true;
    var c = 0, r = a.c.slice(); g.c.forEach(function(w){ var i = r.indexOf(w); if(i >= 0){ c++; r.splice(i, 1); } }); return 2 * c / (g.c.length + a.c.length) >= .85;
  }
  function sameMean(given, it){
    var A = vnParts(it.lit).concat(vnParts(it.fig)), G = vnParts(given);
    return G.some(function(g){ return A.some(function(a){ return giong(g, a); }); });
  }
  /* câu ví dụ trong sổ hay kèm bản dịch: lúc đang hỏi nghĩa thì chỉ để phần tiếng Anh, trả lời xong mới hiện đủ */
  var CO_DAU = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  function enOnly(x){
    /* không dùng regex nhìn lui (?<=…): iPhone dưới iOS 16.4 không đọc được cả file */
    return String(x || '').normalize('NFC').replace(/([.!?…])\s+/g, '$1\n').replace(/\(/g, '\n(').replace(/\)/g, ')\n').split(/\n|-{2,}>?|[→⇒➔=]|\bDịch\s*:/).map(function(y){ return y.trim(); }).filter(function(y){ return /[a-z]{2}/i.test(y) && !CO_DAU.test(y); }).join(' ').replace(/\s+/g, ' ').trim();
  }
  window.I8_SAMEMEAN = sameMean;
  /* chưa khớp chữ nào chắc chắn: đưa nghĩa trong sổ ra cho em tự so, vì tiếng Việt có nhiều cách nói cùng một ý */
  function judge(it){
    session.judging = true; rvInput.disabled = true; rvCheck.hidden = true; rvGiveUp.hidden = true; rvFb.hidden = false; rvFb.className = 'rv-fb ask'; rvFb.textContent = '';
    rvFb.appendChild(el('span', null, 'Nghĩa trong sổ:')); var m = el('b', null, meanText(it)); m.setAttribute('data-ugc', '1'); rvFb.appendChild(m);
    var ch = el('div', 'rv-choice'); ch.appendChild(el('div', 'rv-choice-q', 'Nghĩa em gõ có cùng ý không?'));
    [['Cùng ý, tính đúng', ''], ['Khác ý', ' alt']].forEach(function(q, i){ var b = el('button', 'rv-btn' + q[1], q[0]); b.type = 'button'; b.addEventListener('click', function(){ if(!session || !session.judging) return; session.judging = false; answer(!!i, !i); }); ch.appendChild(b); });
    rvFb.appendChild(ch); try{ ch.querySelector('button').focus(); }catch(e){}
  }
  function showQ(){
    var it = session.items[session.i], av = dir === 'av'; session.av = av;
    session.answered = false; session.choosing = false; session.judging = false; stopWait();
    rvAsk.textContent = av ? 'Từ này nghĩa là gì?' : 'Từ tiếng Anh nào có nghĩa là:';
    rvInput.setAttribute('placeholder', av ? 'Gõ nghĩa tiếng Việt…' : 'Gõ từ tiếng Anh…'); rvInput.setAttribute('aria-label', av ? 'Gõ nghĩa tiếng Việt' : 'Gõ từ tiếng Anh'); rvInput.setAttribute('lang', av ? 'vi' : 'en');
    var tot = session.items.length + session.retry.length;
    document.getElementById('rvProgTxt').textContent = 'Từ ' + (session.i+1) + '/' + tot + (it.again ? ' · ôn lại' : '');
    document.getElementById('rvScore').textContent = 'Đúng ' + session.right + ' · Sai ' + session.wrong;
    document.getElementById('rvBar').style.width = (session.i / tot * 100) + '%';
    rvMean.textContent = av ? it.word : it.lit || it.fig;
    if(it.pos){ rvMean.appendChild(document.createTextNode(' ')); rvMean.appendChild(el('span', null, '(' + it.pos + ')')); }
    if(av){ var sy = el('button', 'say'); sy.type = 'button'; sy.dataset.say = it.word; sy.innerHTML = SPK; sy.setAttribute('aria-label', 'Nghe phát âm ' + it.word); rvMean.appendChild(document.createTextNode(' ')); rvMean.appendChild(sy); }
    var rf = document.getElementById('rvFig');
    rf.hidden = av || !(it.lit && it.fig); rf.textContent = ''; if(it.lit && it.fig){ rf.appendChild(el('span', null, 'Nghĩa bóng: ')); var fgs = el('span', null, it.fig); fgs.setAttribute('data-ugc', '1'); rf.appendChild(fgs); }
    var ex = av ? enOnly(it.example) : blankOut(it.example, it.word);
    rvEx.hidden = !ex; rvEx.textContent = ex ? '“' + ex + '”' : '';
    rvInput.value = ''; rvInput.className = 'rv-input'; rvInput.disabled = false;
    rvFb.hidden = true; rvFb.textContent = '';
    rvCheck.hidden = false; rvGiveUp.hidden = false; rvGoNext.hidden = true;
    try{ rvInput.focus(); }catch(e){}
  }
  var RETRY_MS = 60000;   // chọn "ôn lại hôm nay" -> 1 phút sau từ quay lại
  function save(it, ok){
    var t = today(), upd;
    if(ok === 'today'){
      upd = { due: t, retryAt: new Date(Date.now() + RETRY_MS).toISOString() };
    } else if(ok){
      var ns = it.stage + 1;
      upd = { stage: ns, due: ns >= MAX ? '' : addDays(t, gapAfter(ns)), last: t, right: it.right + 1, wrong: it.wrong, retryAt: '' };
    } else {
      upd = { stage: it.stage, due: addDays(t, 1), last: t, right: it.right, wrong: it.wrong + 1, retryAt: '' };
    }
    Object.keys(upd).forEach(function(k){ it[k] = upd[k]; });
    if(mode === 'local'){
      words.forEach(function(d){ if(d._id === it._id){ Object.keys(upd).forEach(function(k){ d[k] = upd[k]; }); } });
      saveLocal(); renderAll();
      return Promise.resolve(upd);
    }
    return col().doc(it._id).update(upd).then(function(){ words.forEach(function(d){ if(d._id === it._id){ Object.keys(upd).forEach(function(k){ d[k] = upd[k]; }); } }); return upd; });
  }
  function answer(giveUp, tuCham){
    if(!session || session.answered || session.judging) return;
    var it = session.items[session.i], av = session.av;
    var given = rvInput.value;
    if(!giveUp && !given.trim()){ rvInput.focus(); return; }
    var ok = !giveUp && (tuCham || (av ? sameMean(given, it) : key(given) === key(it.word)));
    if(av && !ok && !giveUp){
      if(key(given) === key(it.word)){ rvFb.hidden = false; rvFb.className = 'rv-fb ask'; rvFb.textContent = ''; rvFb.appendChild(el('span', null, 'Đây là từ tiếng Anh rồi. Em gõ nghĩa tiếng Việt nhé.')); rvInput.select(); return; }
      judge(it); return;
    }
    session.answered = true;
    if(av && it.example){ rvEx.hidden = false; rvEx.textContent = '“' + it.example + '”'; }
    if(ok) session.right++; else session.wrong++;
    try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'review', ok: ok } })); }catch(e){}
    rvInput.disabled = true;
    rvInput.className = 'rv-input ' + (ok ? 'ok' : 'bad');
    rvCheck.hidden = true; rvGiveUp.hidden = true; rvGoNext.hidden = false;
    rvGoNext.textContent = (session.i + 1 < session.items.length || session.retry.length) ? 'Từ tiếp theo →' : 'Xem kết quả';
    document.getElementById('rvScore').textContent = 'Đúng ' + session.right + ' · Sai ' + session.wrong;
    rvFb.hidden = false; rvFb.className = 'rv-fb ' + (ok ? 'ok' : 'bad'); rvFb.textContent = '';
    if(ok){
      var ns = it.stage + 1;
      rvFb.appendChild(el('span', null, GOOD[Math.floor(Math.random()*GOOD.length)] + ' '));
      rvFb.appendChild(el('span', null, ns >= MAX ? 'Em đã thuộc hẳn từ này!' : 'Hẹn em ôn lại vào ngày ' + DAYS[ns+1] + ' (' + fmtDay(addDays(today(), gapAfter(ns))) + ').'));
      if(av){ rvFb.appendChild(el('span', null, 'Nghĩa trong sổ:')); rvFb.appendChild(el('b', null, meanText(it))).setAttribute('data-ugc', '1'); }
    } else {
      rvFb.appendChild(el('span', null, av ? 'Nghĩa là' : 'Đáp án là'));
      rvFb.appendChild(el('b', null, av ? meanText(it) : it.word)).setAttribute('data-ugc', '1');
      rvFb.appendChild(el('span', null, '— không sao đâu, ai cũng có lúc quên!'));
    }
    var say = el('button', 'say'); say.type = 'button'; say.dataset.say = it.word; say.innerHTML = SPK;
    say.setAttribute('aria-label', 'Nghe phát âm ' + it.word);
    rvFb.appendChild(say);
    var saved = save(it, ok).catch(function(){
      rvFb.appendChild(el('span', null, '(Chưa lưu được kết quả do mạng, từ này sẽ hiện lại lần sau.)'));
    });
    if(!ok){
      rvGoNext.hidden = true; session.choosing = true;
      var ch = el('div', 'rv-choice');
      ch.appendChild(el('div', 'rv-choice-q', 'Em chưa thuộc từ này. Em muốn ôn lại trong hôm nay hay để qua ngày mai?'));
      var bt = el('button', 'rv-btn', 'Ôn lại hôm nay (1 phút nữa)'); bt.type = 'button';
      var bm = el('button', 'rv-btn alt', 'Để ngày mai'); bm.type = 'button';
      bt.addEventListener('click', function(){
        if(!session || !session.choosing) return;
        session.choosing = false;
        session.retry.push({ it: it, at: Date.now() + RETRY_MS });
        saved.then(function(){ return save(it, 'today'); }).catch(function(){});
        next();
      });
      bm.addEventListener('click', function(){
        if(!session || !session.choosing) return;
        session.choosing = false; session.tmr[it._id] = 1; next();
      });
      ch.appendChild(bt); ch.appendChild(bm); rvFb.appendChild(ch);
      try{ bt.focus(); }catch(e){}
    } else {
      delete session.tmr[it._id];
      try{ rvGoNext.focus(); }catch(e){}
    }
  }
  function finish(){
    var tot = session.right + session.wrong, r = session.right, nt = Object.keys(session.tmr).length;
    stopWait(); rvSession.hidden = true; rvDone.hidden = false;
    document.getElementById('rvDoneTitle').textContent = r === tot ? 'Đúng hết ' + r + '/' + tot + ', làm tốt lắm!' : 'Xong phần ôn hôm nay! Đúng ' + r + '/' + tot;
    document.getElementById('rvDoneTxt').textContent = nt
      ? nt + ' từ chưa nhớ sẽ quay lại vào ngày mai. Cứ ôn đều như vầy là từ nào cũng thuộc, cố gắng lên!'
      : 'Mấy từ này sẽ lên mốc ôn tiếp theo. Thầy tự hào về em lắm!';
    session = null;
    try{ document.getElementById('rvBack').focus(); }catch(e){}
  }
  rvStart.addEventListener('click', function(){
    var due = dueWords();
    if(!due.length) return;
    session = { items: due.map(function(d){ return clean(d); }), i: 0, right: 0, wrong: 0, answered: false, choosing: false, retry: [], tmr: {} };
    rvHome.hidden = true; rvDone.hidden = true; rvSession.hidden = false;
    showQ();
  });
  rvForm.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(session && session.judging) return;
    if(session && session.choosing){ var b = rvFb.querySelector('.rv-choice .rv-btn'); if(b) b.focus(); return; }
    if(session && session.answered) next(); else answer(false);
  });
  rvGiveUp.addEventListener('click', function(){ answer(true); });
  /* từ chọn "ôn lại hôm nay": chen lại vào lượt ôn khi đủ 1 phút */
  function takeRetry(force){
    if(!session.retry.length) return null;
    session.retry.sort(function(a,b){ return a.at - b.at; });
    if(!force && session.retry[0].at > Date.now()) return null;
    var r = session.retry.shift(); r.it.again = true; return r.it;
  }
  var waitEl = null, waitTimer = null;
  function stopWait(){
    if(waitTimer){ clearInterval(waitTimer); waitTimer = null; }
    if(waitEl) waitEl.hidden = true;
    [rvForm, rvAsk, rvDir, rvMean].forEach(function(x){ if(x) x.hidden = false; });
  }
  function waitRetry(){
    if(!waitEl){
      waitEl = el('div', 'rv-wait');
      waitEl.appendChild(el('div', 'rv-wait-t', ''));
      waitEl.appendChild(el('div', 'rv-wait-s', 'Em nhẩm lại nghĩa mấy từ vừa sai trong đầu nha, lát nữa kiểm tra lại.'));
      var stop = el('button', 'rv-btn alt', 'Dừng, để lần sau'); stop.type = 'button';
      stop.addEventListener('click', function(){ document.getElementById('rvStop').click(); });
      waitEl.appendChild(stop);
      rvSession.appendChild(waitEl);
    }
    [rvForm, rvAsk, rvDir, rvMean, rvFig, rvEx, rvFb].forEach(function(x){ if(x) x.hidden = true; });
    waitEl.hidden = false;
    function tick(){
      if(!session){ stopWait(); return; }
      var left = Math.max(0, Math.ceil((session.retry[0].at - Date.now()) / 1000));
      waitEl.firstChild.textContent = session.retry.length + ' từ sẽ quay lại sau ' + left + ' giây';
      if(left <= 0){ var it = takeRetry(true); session.items.splice(session.i, 0, it); showQ(); }
    }
    session.retry.sort(function(a,b){ return a.at - b.at; });
    tick(); if(session && !waitEl.hidden) waitTimer = setInterval(tick, 500);
  }
  var rvFig = document.getElementById('rvFig');
  function next(){
    if(!session) return;
    session.i++;
    var r = takeRetry(false);
    if(r) session.items.splice(session.i, 0, r);
    if(session.i < session.items.length) showQ();
    else if(session.retry.length) waitRetry();
    else finish();
  }
  rvGoNext.addEventListener('click', next);
  document.getElementById('rvStop').addEventListener('click', function(){ stopWait(); session = null; rvSession.hidden = true; rvHome.hidden = false; renderReview(); });
  document.getElementById('rvBack').addEventListener('click', function(){ rvDone.hidden = true; rvHome.hidden = false; renderReview(); });
  // giờ thật: sang ngày mới khi đang mở trang thì cập nhật từ cần ôn
  var lastDueN = -1;
  setInterval(function(){
    var t = today(), n = mode === 'loading' ? 0 : dueWords().length;
    if(t !== lastDay || (n !== lastDueN && !session)){ lastDay = t; lastDueN = n; renderAll(); }
  }, 10000);

  /* --- sao chép cho Quizlet (từ TAB nghĩa) --- */
  nbCopy.addEventListener('click', function(){
    var list = filtered().slice().reverse();
    if(!list.length){ return; }
    var text = list.map(function(d){ return d.word + '\t' + meanText(d); }).join('\n');
    function showBox(){ nbCopyText.hidden = false; nbCopyText.value = text; nbCopyText.focus(); nbCopyText.select(); nbCopy.textContent = 'Chọn hết rồi sao chép'; }
    try{
      navigator.clipboard.writeText(text).then(function(){ nbCopy.textContent = 'Đã sao chép ' + list.length + ' từ'; setTimeout(function(){ nbCopy.textContent = 'Sao chép cho Quizlet'; }, 2500); }, showBox);
    }catch(e){ showBox(); }
  });
  nbSearch.addEventListener('input', renderNotebook);
  nbFilter.addEventListener('change', renderNotebook);

  /* --- chế độ lưu --- */
  function goLocal(note){
    mode = 'local';
    words = loadLocal().sort(function(a,b){ return a.at < b.at ? 1 : -1; });
    setModeNote(note, true);
    renderAll();
  }

  renderAll();
  window.CLS_AUTH.then(function(a){
    db = a.db; myId = a.myId; isOwner = a.isOwner;
    if(!db || !myId){
      goLocal('Sổ đang lưu tạm trên máy này nên thầy chưa xem được. Em mở trang bằng tài khoản Claude thầy đã mời để lưu vào sổ riêng của em nha.');
      return;
    }
    if(a.canWrite === false){
      goLocal('Em đang ở chế độ chỉ xem nên sổ lưu tạm trên máy này (thầy chưa xem được). Em nhờ thầy mời lại với quyền "Contributor" nha.');
      return;
    }
    mode = 'db';
    setModeNote(isOwner ? 'Thầy đang mở bằng tài khoản của thầy. Sổ của từng em xem ở tab "Lớp của thầy".' : 'Từ em lưu sẽ vào sổ riêng của em, thầy xem được ngay.');
    if(isOwner) rvNote.textContent = 'Đây là sổ riêng của tài khoản thầy, không lẫn với sổ của các em.';
    var timer = setTimeout(function(){ if(!words.length){ nbList.textContent = ''; nbList.appendChild(el('div', 'nb-empty', 'Chưa tải được sổ, có thể mạng đang chậm.')); } }, 10000);
    var tries = 0, unsub = null;
    function subscribe(){
      unsub = col().orderBy('at', 'desc').limit(PAGE).onSnapshot(function(snap){
        clearTimeout(timer); tries = 0;
        var fromCache = !!(snap.metadata && snap.metadata.fromCache);
        // một ảnh chụp tạm, rỗng từ bộ nhớ đệm không được làm mất cả sổ đang hiện
        if(fromCache && !snap.docs.length && words.length) return;
        headDocs = snap.docs.map(mapDoc);
        if(headDocs.length >= PAGE){ var cut = headDocs[headDocs.length - 1].at; if(cut !== olderCut) fetchOlder(cut); }
        else { olderDocs = []; olderCut = null; }
        mergeWords();
        if(nbMode.className.indexOf('warn') >= 0 && nbMode.dataset.reconnect === '1'){ setModeNote(''); nbMode.dataset.reconnect = ''; }
        renderAll();
      }, function(){
        clearTimeout(timer);
        if(words.length || tries < 3){
          // giữ nguyên các từ đang hiện, kết nối lại sau ít giây
          tries++; nbMode.dataset.reconnect = '1';
          setModeNote('Mất kết nối với sổ một chút, đang kết nối lại… Từ của em vẫn còn nguyên.', true);
          try{ if(typeof unsub === 'function') unsub(); }catch(e){}
          setTimeout(subscribe, 3000 * tries);
          return;
        }
        goLocal('Chưa mở được sổ chung nên sổ đang lưu tạm trên máy này (thầy chưa xem được). Em nhờ thầy kiểm tra quyền "Can edit" nha.');
      });
    }
    subscribe();
  });
})();
