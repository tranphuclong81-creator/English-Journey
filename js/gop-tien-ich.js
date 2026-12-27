/* Gộp 8 tệp nhỏ thành một (26/12/2026): student-name, tidy, hook-video, drive-videos, doc-viewer, i18n-runtime, declutter, pk-invite. Mỗi phần bọc riêng: phần nào hỏng thì các phần sau vẫn chạy. */

/* ===== student-name ===== */
try{

/* ---------- Tên của em: hỏi một lần, đổi được trong tab Điểm & Thành tựu ---------- */
(function(){
  var ref = null, cur = '';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  var modal = el('div', 'ach-modal nm-modal'); modal.hidden = true;
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'nmTitle');
  modal.innerHTML = '<form class="ach-card nm-card" novalidate><div class="ach-k">Chào em!</div><h3 id="nmTitle">Em tên gì nè?</h3>' +
    '<p class="ach-desc">Ghi họ tên thật để thầy biết bài nào là của em.</p>' +
    '<input id="nmInput" maxlength="40" autocomplete="name" placeholder="vd: Nguyễn Minh Anh" aria-label="Họ tên của em">' +
    '<div class="nm-row"><button type="submit" class="ach-ok">Lưu tên</button><button type="button" class="nm-later">Để sau</button></div><p class="nm-st" aria-live="polite"></p></form>';
  document.body.appendChild(modal);
  var form = modal.querySelector('form'), inp = modal.querySelector('#nmInput'), st = modal.querySelector('.nm-st');
  var bar = document.getElementById('myName');
  function show(){ inp.value = cur; st.textContent = ''; modal.hidden = false; setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 50); }
  function announce(){ window.I8_MYNAME = cur; try{ window.dispatchEvent(new CustomEvent('i8:name')); }catch(e){} }
  function renderBar(){ announce();
    if(!bar) return;
    bar.textContent = '';
    bar.appendChild(el('span', null, 'Tên của em: '));
    bar.appendChild(el('b', null, cur || 'chưa có'));
    var b = el('button', 'nm-edit', cur ? 'Đổi tên' : 'Ghi tên'); b.type = 'button'; b.addEventListener('click', show);
    bar.appendChild(b);
  }
  modal.querySelector('.nm-later').addEventListener('click', function(){ modal.hidden = true; try{ sessionStorage.setItem('i8-name-later', '1'); }catch(e){} });
  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    var v = inp.value.trim().replace(/\s+/g, ' ');
    if(v.length < 2){ st.textContent = 'Em ghi họ tên đầy đủ nhé.'; return; }
    st.textContent = 'Đang lưu…';
    Promise.resolve(ref.update({ name: v })).then(function(){ cur = v; modal.hidden = true; renderBar(); }, function(){ st.textContent = 'Chưa lưu được, em thử lại nhé.'; });
  });
  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId || !a.canWrite || a.isOwner){ if(bar) bar.hidden = true; return; }
    ref = a.db.collection('books').doc(a.myId);
    Promise.resolve(ref.get()).then(function(s){
      var x = (s && typeof s.data === 'function' ? s.data() : null) || {};
      cur = typeof x.name === 'string' ? x.name : '';
      renderBar();
      var later = false; try{ later = sessionStorage.getItem('i8-name-later') === '1'; }catch(e){}
      if(!cur && !later){
        // đợi bảng chúc mừng thành tựu (nếu có) đóng rồi mới hỏi tên
        var tries = 0;
        (function wait(){ var m = document.querySelector('.ach-modal:not(.nm-modal)'); if(m && !m.hidden && tries++ < 120){ setTimeout(wait, 500); return; } show(); })();
      }
    }, function(){});
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== tidy ===== */
try{
/* ---------- Tidy: teacher notice banner, notice board on top of the room, folded extra tasks ---------- */
(function(){
  // English UI words (must be added before i18n-runtime.js reads the dictionary)
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Thông báo của thầy'] = 'Notice from your teacher';
  D['Xem bảng tin'] = 'See all notices';
  D['Ẩn thông báo này'] = 'Hide this notice';
  D['Xem nhiệm vụ hệ thống ▾'] = 'Show system tasks ▾';
  D['Ẩn nhiệm vụ hệ thống ▴'] = 'Hide system tasks ▴';
  D['Xem tủ đồ trang phục ▾'] = 'Show the wardrobe ▾';
  D['Ẩn tủ đồ ▴'] = 'Hide the wardrobe ▴';

  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmt(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getHours()) + ':' + p2(d.getMinutes()) + ' · ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }

  /* ---- 1. the study room: notice board goes to the top ---- */
  var room = document.getElementById('viewRoom'), board = document.getElementById('rmBoard'), main = room && room.querySelector('.rm-main');
  if(room && board && main) room.insertBefore(board, main);

  /* ---- 2. weekly roadmap: newest teacher notice as a banner (shown for 7 days, can be hidden) ---- */
  var HK = 'i8-td-hide', DAYS = 7, road = document.getElementById('viewRoad'), banner = null;
  function hidden(){ try{ return JSON.parse(localStorage.getItem(HK) || '[]') || []; }catch(e){ return []; } }
  function drawBanner(){
    if(!road) return;
    var K = window.I8_NOTICE_KINDS || {}, h = hidden(), now = Date.now();
    var m = (window.I8_NOTICES || []).filter(function(x){ var t = Date.parse(x.at); return x.text && !isNaN(t) && now - t < DAYS * 864e5 && h.indexOf(x.id) < 0; })[0];
    if(!m){ if(banner){ banner.remove(); banner = null; } return; }
    if(banner && banner.dataset.id === m.id) return;
    var fresh = !banner;
    if(banner) banner.remove();
    var k = K[m.kind] || ['📣', 'Thầy nhắn'];
    banner = el('div', 'td-nb' + (fresh ? ' td-new' : '')); banner.dataset.id = m.id; banner.setAttribute('role', 'status');
    banner.appendChild(el('div', 'td-ic', k[0]));
    var b = el('div'); b.appendChild(el('div', 'td-k', 'Thông báo của thầy')); b.appendChild(el('div', 'td-t', m.text));
    var meta = el('div', 'td-m', fmt(m.at) + ' · '); var a = el('a', null, 'Xem bảng tin'); a.href = '#room'; meta.appendChild(a); b.appendChild(meta);
    banner.appendChild(b);
    var x = el('button', 'td-x', '×'); x.type = 'button'; x.title = 'Ẩn thông báo này'; x.setAttribute('aria-label', 'Ẩn thông báo này');
    x.addEventListener('click', function(){ var s = hidden(); s.push(m.id); try{ localStorage.setItem(HK, JSON.stringify(s.slice(-50))); }catch(e){} drawBanner(); });
    banner.appendChild(x);
    var head = road.querySelector('.week-head'); road.insertBefore(banner, head || road.firstChild);
  }
  window.addEventListener('i8:notices', drawBanner);
  drawBanner();

  /* ---- 3. today's tasks: system tasks and wardrobe folded behind one button each ---- */
  var quest = document.getElementById('rmQuest');
  function tg(cls, more, less){
    var b = el('button', 'td-tg'); b.type = 'button';
    function set(){ var on = quest.classList.contains(cls); b.textContent = on ? less : more; b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    b.addEventListener('click', function(){ quest.classList.toggle(cls); set(); });
    set(); return b;
  }
  function decorate(){
    if(!quest) return;
    var list = document.getElementById('qList'), ward = document.getElementById('qWard');
    var sh = list && list.querySelector('.qs-sys-h');
    if(sh && !list.querySelector('.td-tg')){
      var rows = list.querySelectorAll('.qs-sys'), done = list.querySelectorAll('.qs-sys.done').length;
      var t = tg('td-sys', 'Xem nhiệm vụ hệ thống ▾', 'Ẩn nhiệm vụ hệ thống ▴');
      sh.textContent = sh.textContent.replace(/\s*\(\d+\/\d+\)$/, '') + ' (' + done + '/' + rows.length + ')';
      list.insertBefore(t, sh.nextSibling);
    }
    if(ward && ward.firstChild && !ward.querySelector('.td-tg')) { var bar = ward.querySelector(':scope > .wd-bar'); ward.insertBefore(tg('td-wd', 'Xem tủ đồ trang phục ▾', 'Ẩn tủ đồ ▴'), bar ? bar.nextSibling : ward.children[1] || null); }
  }
  window.addEventListener('i8:quests', decorate);
  if(quest) new MutationObserver(function(){ decorate(); }).observe(quest, { childList: true, subtree: true });
  decorate();
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== hook-video ===== */
try{
/* ---------- Video hook ngắn: nộp bài xong hiện pop-up, xem 20 giây rồi bấm sang video chữa bài đầy đủ ----------
   Mỗi hook gắn với một passage (sec) và một video chữa bài trong video-watch.js (vid).
   Lần xem được ghi lại: books/<uid>/vlog/<id> = { hook: true, opens, secs, done, cta } */
(function(){
  var HOOKS = [
    { id: 'hook-cam20t3p3', sec: 'w2r3', exam: 'w2r', vid: 'cam20t3p3v2', file: 'video/hook-cam20t3p3.mp4', poster: 'img/hook-cam20t3p3.jpg',
      kick: 'Passage 3 · Robots and us',
      h: 'Em có dính 3 cái bẫy Matching Headings này không?',
      s: 'Xem 20 giây thôi. Thầy chỉ ra 3 cái bẫy mà gần như cả lớp đều dính ở bài này.',
      tb: '3 cái bẫy ở Passage 3 · 20 giây', note: 'Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.', dur: 21 },
    { id: 'hook-cam19t2p3', sec: 'w3r3', exam: 'w3r', vid: 'cam19t2p3v3', file: 'video/hook-cam19t2p3.mp4', poster: 'img/hook-cam19t2p3.jpg',
      kick: 'Passage 3 · The gifted child',
      h: 'Thiên tài toán học: do trời sinh hay nhờ nỗ lực?',
      s: 'Xem 26 giây thôi. Chuyện có thật về một cô bé từng học toán dưới trung bình.',
      tb: 'Thiên tài hay nỗ lực? · 26 giây', note: 'Câu trả lời và 6 câu điền từ (27–32) nằm trong bài giảng đầy đủ.', dur: 26 }
  ];

  // chữ cho giao diện tiếng Anh (phải có trước khi i18n-runtime.js đọc từ điển)
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Em có dính 3 cái bẫy Matching Headings này không?'] = 'Did you fall into these 3 Matching Headings traps?';
  D['Xem 20 giây thôi. Thầy chỉ ra 3 cái bẫy mà gần như cả lớp đều dính ở bài này.'] = 'Just 20 seconds. Your teacher shows the 3 traps almost everyone falls into in this passage.';
  D['Xem bài giảng chữa bài đầy đủ'] = 'Watch the full lesson';
  D['Để sau'] = 'Later';
  D['Bấm để bật tiếng'] = 'Tap for sound';
  D['Xem lại'] = 'Watch again';
  D['3 cái bẫy ở Passage 3 · 20 giây'] = '3 traps in Passage 3 · 20 seconds';
  D['Bấm xem trước khi xem bài giảng đầy đủ'] = 'Watch this before the full lesson';
  D['Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.'] = 'The answers and how to avoid each trap are in the full lesson.';
  D['Thiên tài toán học: do trời sinh hay nhờ nỗ lực?'] = 'Maths genius: born gifted or made by effort?';
  D['Xem 26 giây thôi. Chuyện có thật về một cô bé từng học toán dưới trung bình.'] = 'Just 26 seconds. The true story of a girl who was below average at maths.';
  D['Thiên tài hay nỗ lực? · 26 giây'] = 'Genius or effort? · 26 seconds';
  D['Câu trả lời và 6 câu điền từ (27–32) nằm trong bài giảng đầy đủ.'] = 'The answer and questions 27–32 are in the full lesson.';

  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  var db = null, me = null;
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){ if(a && a.db && a.myId && !a.isOwner){ db = a.db; me = a.myId; } }, function(){});
  function log(H, S){
    if(!db || !me) return;
    try{ Promise.resolve(db.collection('books/' + me + '/vlog').doc(H.id).set({ vid: H.id, hook: true, label: 'Hook · ' + H.kick, at: new Date().toISOString(), opens: S.opens, secs: Math.round(S.secs), done: !!S.done, cta: S.cta, mode: 'file', est: false, dur: H.dur || 21 })).catch(function(){}); }catch(e){}
  }
  function stats(H){ try{ return JSON.parse(localStorage.getItem('i8-' + H.id) || 'null') || { opens: 0, secs: 0, done: false, cta: 0 }; }catch(e){ return { opens: 0, secs: 0, done: false, cta: 0 }; } }
  function keep(H, S){ try{ localStorage.setItem('i8-' + H.id, JSON.stringify(S)); }catch(e){} log(H, S); }

  function openFull(H, S){
    S.cta++; keep(H, S);
    var v = (window.I8_VIDEOS || []).filter(function(x){ return x.id === H.vid; })[0];
    if(window.I8_VIDEO_TRACK) window.I8_VIDEO_TRACK(H.vid);
  }

  var ov = null;
  function close(){ if(!ov) return; var v = ov.querySelector('video'); try{ v.pause(); }catch(e){} ov.remove(); ov = null; document.removeEventListener('keydown', esc); }
  function esc(e){ if(e.key === 'Escape') close(); }
  function show(H){
    if(ov) close();
    var S = stats(H); S.opens++; keep(H, S);
    ov = el('div', 'hk-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'hkH');
    var card = el('div', 'hk-card');
    var x = el('button', 'hk-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.addEventListener('click', close); card.appendChild(x);
    card.appendChild(el('div', 'hk-kick', '🎬 ' + H.kick));
    var h = el('h3', 'hk-h', H.h); h.id = 'hkH'; card.appendChild(h);
    card.appendChild(el('p', 'hk-s', H.s));
    var stage = el('div', 'hk-stage');
    var v = document.createElement('video'); v.src = H.file; v.poster = H.poster; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.controls = false;
    stage.appendChild(v);
    var snd = el('button', 'hk-snd', '🔇 Bấm để bật tiếng'); snd.type = 'button'; snd.hidden = true; stage.appendChild(snd);
    var big = el('button', 'hk-big'); big.type = 'button'; big.innerHTML = PLAY; big.setAttribute('aria-label', 'Phát video'); big.hidden = true; stage.appendChild(big);
    var bar = el('div', 'hk-bar'), fill = el('i'); bar.appendChild(fill); stage.appendChild(bar);
    card.appendChild(stage);
    var foot = el('div', 'hk-foot');
    var VV = (window.I8_VIDEOS || []).filter(function(x){ return x.id === H.vid; })[0];
    var go = el(VV && VV.yt ? 'a' : 'button', 'hk-go'); if(VV && VV.yt){ go.href = VV.yt; go.target = '_blank'; go.rel = 'noopener'; } else go.type = 'button'; go.innerHTML = PLAY + '<span>Xem bài giảng chữa bài đầy đủ</span>';
    go.addEventListener('click', function(){ openFull(H, S); setTimeout(close, 60); }); /* thẻ <a> tự mở YouTube ở tab mới */
    var later = el('button', 'hk-later', 'Để sau'); later.type = 'button'; later.addEventListener('click', close);
    foot.appendChild(go); foot.appendChild(later); card.appendChild(foot);
    var note = el('p', 'hk-note', H.note || 'Đáp án và cách né từng bẫy nằm trong bài giảng đầy đủ.'); card.appendChild(note);
    ov.appendChild(card);
    ov.addEventListener('click', function(e){ if(e.target === ov) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(ov);

    // xem bao lâu
    var last = null, seen = 0;
    v.addEventListener('timeupdate', function(){
      var t = v.currentTime; if(v.duration) fill.style.width = Math.min(100, t / v.duration * 100) + '%';
      if(last != null && t > last && t - last < 1.5) seen += t - last; last = t; S.secs = Math.max(S.secs, Math.min(seen, v.duration || (H.dur || 21) + 1));
    });
    v.addEventListener('pause', function(){ keep(H, S); });
    v.addEventListener('ended', function(){ S.done = true; keep(H, S); card.classList.add('hk-end'); big.hidden = false; big.setAttribute('aria-label', 'Xem lại'); try{ go.focus(); }catch(e){} });
    v.addEventListener('click', function(){ if(v.paused) v.play(); else v.pause(); });
    big.addEventListener('click', function(){ big.hidden = true; card.classList.remove('hk-end'); if(v.ended) v.currentTime = 0; v.muted = false; snd.hidden = true; v.play().catch(function(){}); });
    snd.addEventListener('click', function(){ v.muted = false; snd.hidden = true; if(v.paused) v.play().catch(function(){}); });
    v.addEventListener('error', function(){ stage.classList.add('hk-nofile'); big.hidden = true; snd.hidden = true; });
    // tự chạy: thử có tiếng trước (em vừa bấm Nộp bài), trình duyệt chặn thì chạy không tiếng và hiện nút bật tiếng
    v.play().catch(function(){ v.muted = true; snd.hidden = false; v.play().catch(function(){ big.hidden = false; snd.hidden = true; }); });
  }
  window.I8_HOOK = function(id){ var H = HOOKS.filter(function(x){ return x.id === id || x.sec === id; })[0]; if(H) show(H); };

  HOOKS.forEach(function(H){
    var sec = document.getElementById(H.sec); if(!sec) return;
    // thẻ hook ở đầu bài, thay cho dòng "Con học xong rồi thì coi video này nhé"
    var skb = sec.closest('.sk-body');
    var tease = el('div', 'hk-tease'); tease.setAttribute('role', 'button'); tease.tabIndex = 0;
    tease.innerHTML = '<span class="hk-th"><img alt="" src="' + H.poster + '" loading="lazy"><span class="hk-tp">' + PLAY + '</span></span>' +
      '<span class="hk-tt"><b></b><i></i></span>';
    tease.querySelector('b').textContent = H.tb || '3 cái bẫy ở Passage 3 · 20 giây';
    tease.querySelector('i').textContent = 'Bấm xem trước khi xem bài giảng đầy đủ';
    function open(){ show(H); }
    tease.addEventListener('click', open); tease.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
    if(skb){ var top = skb.querySelector('.vw-top'); if(top){ top.classList.add('hk-replaced'); top.parentNode.insertBefore(tease, top); } else { var g = skb.querySelector('.sk-guide'); if(g) g.parentNode.insertBefore(tease, g.nextSibling); } }
    // cuối passage, trên thẻ video chữa bài
    var card = sec.querySelector('.vw-card');
    if(card){ var t2 = tease.cloneNode(true); t2.classList.add('hk-tease-end'); t2.addEventListener('click', open); t2.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } }); card.parentNode.insertBefore(t2, card); }
  });

  // nộp bài passage xong → pop-up
  window.addEventListener('i8:submitted', function(e){
    var s = e.detail && e.detail.section; var H = HOOKS.filter(function(x){ return x.sec === s; })[0];
    if(H) setTimeout(function(){ show(H); }, 900);
  });
  // làm Thi thật xong → pop-up khi em đóng trang kết quả
  window.addEventListener('i8:exam-done', function(e){
    var id = e.detail && e.detail.id; var H = HOOKS.filter(function(x){ return x.exam === id; })[0]; if(!H) return;
    var iv = setInterval(function(){ if(!document.querySelector('.xm-res')){ clearInterval(iv); setTimeout(function(){ show(H); }, 400); } }, 500);
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== drive-videos ===== */
try{
/* Video chữa bài / bài giảng: thay video nhúng bằng link Google Drive (học sinh bấm mở tab mới).
   - Reading Week 4: dưới banner "Làm bài kiểm tra" → "Sửa bài Passage 3".
   - Writing Task 1: đầu phần Writing của Week 3 và Week 4.
   Theo dõi để thầy biết em có mở không: books/<uid>/vlog/<id> = { opens, secs (ước lượng thời gian em rời trang rồi quay lại), est:true, mode:'link' }.
   Tính cả khi em bấm link ở Resources. Hiện trong My Class (qua window.I8_VIDEOS). */
(function(){
  var READ = 'https://drive.google.com/drive/folders/1SoscXKsv_JD1IA-qFy68YtaOVPhamYLC?usp=sharing';
  var WRIT = 'https://drive.google.com/drive/folders/1sxwd7Qcw5k_V3cm6EHuqeZ8gULPchdVV?usp=sharing';
  var LINE = 'https://drive.google.com/file/d/1E3VdaZ_eLjtN2AUjlY0LXDx0KY2H-e6o/view?usp=sharing';

  var TRK = [
    { id: 'd-read-p3', label: 'Reading · Cam 15 Test 1 · Sửa Passage 3 (Drive)', url: READ, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-t1', label: 'Writing Task 1 · Video bài giảng (Drive)', url: WRIT, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-rescue-1', label: 'Writing Task 2 · Cứu bài · Mở bài + Thân bài 1 (Drive)', url: 'https://drive.google.com/file/d/1ZbpicOTRrZO0Z9Tp0hNeAwCiHziJyTsw/view?usp=drive_link', S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-coh', label: 'Writing Task 2 · Coherence · Basic → Advanced (Drive)', url: 'https://drive.google.com/file/d/1ZBZkCFgVzE2tIjrAS1QewwMxsIMjxJRQ/view?usp=drive_link', S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] },
    { id: 'd-writ-line', label: 'Writing Task 1 · Line graph · Video bài giảng (Drive)', url: LINE, S: { opens: 0, secs: 0, first: '' }, pend: 0, dirty: false, labels: [] }
  ];
  window.I8_VIDEOS = window.I8_VIDEOS || [];
  TRK.forEach(function(T){ if(!window.I8_VIDEOS.some(function(x){ return x.id === T.id; })) window.I8_VIDEOS.push({ id: T.id, label: T.label, file: '', dur: 0 }); });
  function minTxt(x){ x = Math.round(x || 0); if(x < 60) return x + ' giây'; var m = Math.floor(x / 60), r = x % 60; return m + ' phút' + (r ? ' ' + r + ' giây' : ''); }
  var db = null, myId = null;
  function paint(T){
    T.labels.forEach(function(e){
      if(!T.S.opens){ e.hidden = true; return; }
      e.hidden = false; e.textContent = '✔ Em đã mở video ' + T.S.opens + ' lần' + (T.S.secs >= 15 ? ', xem khoảng ' + minTxt(T.S.secs) : '') + '.';
    });
  }
  function save(T){
    if(!db || !myId){ T.dirty = true; return; } T.dirty = false; var S = T.S;
    var d = { vid: T.id, label: T.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: true, mode: 'link', dur: 0, m: {} };
    S.first = d.first;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(T.id).set(d)).catch(function(){ T.dirty = true; }); }catch(e){ T.dirty = true; }
  }
  function trackOf(a){ var h = a && a.getAttribute && a.getAttribute('href'); for(var i = 0; i < TRK.length; i++) if(h === TRK[i].url) return TRK[i]; return null; }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null, T = trackOf(a); if(!T) return;
    T.S.opens++; T.pend = Date.now(); if(!T.S.first) T.S.first = new Date().toISOString(); paint(T); save(T);
  }, true);
  function back(){
    TRK.forEach(function(T){
      if(!T.pend) return; var away = (Date.now() - T.pend) / 1000; T.pend = 0;
      if(away < 15) return;
      T.S.secs += Math.min(away, 2 * 3600); paint(T); save(T);
    });
  }
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) back(); });
  window.addEventListener('focus', back);
  setInterval(function(){ TRK.forEach(function(T){ if(T.dirty) save(T); }); }, 15000);
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    db = a.db; myId = a.myId;
    TRK.forEach(function(T){
      try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(T.id).get()).then(function(snap){
        var x = snap && snap.data && snap.data(); if(x){ T.S.secs = Math.max(T.S.secs, +x.secs || 0); T.S.opens = Math.max(T.S.opens, +x.opens || 0); T.S.first = T.S.first || String(x.first || ''); paint(T); }
        if(T.dirty) save(T);
      }, function(){}); }catch(e){}
    });
  }, function(){});

  /* Hook 30 giây của Passage 3: xem ngay trong thẻ, đo từng giây (mode 'file'). */
  var HK = { id: 'hook-cam15t1p3', label: 'Hook · Cam 15 Test 1 · Passage 3 (30 giây)', file: 'video/hook-cam15t1p3.mp4', poster: 'img/hook-cam15t1p3.jpg', dur: 30, S: { secs: 0, opens: 0, first: '' }, dirty: false, stats: [] };
  if(!window.I8_VIDEOS.some(function(x){ return x.id === HK.id; })) window.I8_VIDEOS.push({ id: HK.id, label: HK.label, file: HK.file, dur: HK.dur });
  function hkPaint(){ HK.stats.forEach(function(e){ if(HK.S.secs >= 3){ e.hidden = false; e.textContent = '✔ Em đã xem hook ' + minTxt(Math.min(HK.S.secs, 9999)) + ' (video 30 giây).'; } }); }
  function hkSave(){
    if(!db || !myId){ HK.dirty = true; return; } HK.dirty = false; var S = HK.S;
    var d = { vid: HK.id, hook: true, label: HK.label, at: new Date().toISOString(), first: S.first || new Date().toISOString(), secs: Math.round(S.secs), opens: S.opens, est: false, mode: 'file', dur: HK.dur, m: { '0': Math.round(Math.min(S.secs, 60)) } };
    S.first = d.first;
    try{ Promise.resolve(db.collection('books/' + myId + '/vlog').doc(HK.id).set(d)).catch(function(){ HK.dirty = true; }); }catch(e){ HK.dirty = true; }
  }
  window.addEventListener('pagehide', function(){ if(HK.dirty) hkSave(); });
  document.addEventListener('visibilitychange', function(){ if(document.hidden && HK.dirty) hkSave(); });
  setInterval(function(){ if(HK.dirty) hkSave(); }, 20000);
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || !a.canWrite) return;
    try{ Promise.resolve(a.db.collection('books/' + a.myId + '/vlog').doc(HK.id).get()).then(function(snap){
      var x = snap && snap.data && snap.data(); if(x){ HK.S.secs = Math.max(HK.S.secs, +x.secs || 0); HK.S.opens = Math.max(HK.S.opens, +x.opens || 0); HK.S.first = HK.S.first || String(x.first || ''); hkPaint(); }
      if(HK.dirty) hkSave();
    }, function(){}); }catch(e){}
  }, function(){});
  var st = document.createElement('style');
  st.textContent = '.dv-card{position:relative;display:block;overflow:hidden;margin:0 0 18px;padding:20px 20px 18px;border-radius:20px;color:#fff;text-decoration:none;background:linear-gradient(125deg,#4c1d95,#7c3aed 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(124,58,237,.35);animation:dvBg 9s ease-in-out infinite;transition:transform .2s,box-shadow .2s}.dv-card.alt{background:linear-gradient(125deg,#c2410c,#ea580c 45%,#db2777);background-size:220% 220%;box-shadow:0 10px 26px rgba(234,88,12,.35)}.dv-card:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(0,0,0,.28)}.dv-card:focus-visible{outline:3px solid #fde047;outline-offset:3px}.dv-k{font-size:12px;font-weight:800;letter-spacing:.08em;opacity:.9;margin:0 0 6px}.dv-h{font-size:24px;font-weight:900;line-height:1.25;margin:0 0 6px}.dv-h mark{background:#fde047;color:#3b0764;padding:0 7px;border-radius:6px}.dv-s{font-size:14px;font-weight:600;line-height:1.45;opacity:.95;margin:0 0 14px}.dv-b{display:inline-flex;align-items:center;gap:10px;padding:12px 22px;border-radius:99px;background:#fff;color:#4c1d95;font-weight:900;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:dvPulse 1.8s ease-in-out infinite}.dv-card.alt .dv-b{color:#9a3412}.dv-b svg{width:22px;height:22px}.dv-stage{position:relative;display:block;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:1280/592;cursor:pointer;margin:0 0 14px;box-shadow:0 6px 20px rgba(0,0,0,.35)}.dv-stage video{display:block;width:100%;height:100%;background:#000}.dv-poster{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s,filter .3s}.dv-stage:not(.on):hover .dv-poster{transform:scale(1.03);filter:brightness(.92)}.dv-stage.on{cursor:default}.dv-play{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.95);color:#7c3aed;box-shadow:0 4px 18px rgba(0,0,0,.4);animation:dvPulse 1.8s ease-in-out infinite}.dv-play svg{width:34px;height:34px;margin-left:4px}.dv-tag{position:absolute;left:12px;bottom:12px;padding:5px 12px;border-radius:99px;background:rgba(0,0,0,.65);font-size:13px;font-weight:800}a.dv-b{text-decoration:none}.dv-st{margin-top:12px;font-size:14px;font-weight:700;padding:7px 12px;border-radius:10px;background:rgba(255,255,255,.2);display:inline-block}.dv-st[hidden]{display:none}.dv-spark{position:absolute;width:9px;height:9px;border-radius:50%;background:#fde047;opacity:0;animation:dvSp 3s ease-in-out infinite}.dv-spark.a{top:16px;right:22%}.dv-spark.b{top:44px;right:8%;animation-delay:1s}.dv-spark.c{top:22px;right:40%;animation-delay:2s}@keyframes dvBg{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}@keyframes dvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}@keyframes dvSp{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2)}}.dv-pill{display:inline-block;margin-left:8px;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;background:#7c3aed;color:#fff;vertical-align:middle}@media (max-width:520px){.dv-h{font-size:19px}.dv-card{padding:16px 14px}}@media (prefers-reduced-motion:reduce){.dv-card,.dv-b,.dv-spark,.dv-play{animation:none}}';
  document.head.appendChild(st);
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>';
  function card(o){
    var a = document.createElement('a'); a.className = 'dv-card' + (o.alt ? ' alt' : ''); a.href = o.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', o.aria);
    a.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + o.k + '</p><p class="dv-h">' + o.h + '</p><p class="dv-s">' + o.s + '</p><span class="dv-b">' + PLAY + ' ' + o.b + '</span><div class="dv-st" hidden></div>';
    var T = trackOf(a); if(T){ var e2 = a.querySelector('.dv-st'); T.labels.push(e2); paint(T); }
    return a;
  }

  function readCard(){
    var c = document.createElement('div'); c.className = 'dv-card';
    c.innerHTML = '<span class="dv-spark a"></span><span class="dv-spark b"></span><span class="dv-spark c"></span><p class="dv-k">' + RC.k + '</p><p class="dv-h">' + RC.h + '</p><p class="dv-s">' + RC.s + '</p>' +
      '<div class="dv-stage" role="button" tabindex="0" aria-label="Xem hook 30 giây của Passage 3"><img class="dv-poster" src="' + HK.poster + '" alt="Hook Passage 3: We are all explorers" loading="lazy"><span class="dv-play">' + PLAY + '</span><span class="dv-tag">▶ Hook 30 giây · bấm xem thử</span></div>' +
      '<a class="dv-b" href="' + RC.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + RC.aria + '">' + PLAY + ' ' + RC.b + '</a><div class="dv-st" hidden></div><div class="dv-st" hidden></div>';
    var sts = c.querySelectorAll('.dv-st'), stage = c.querySelector('.dv-stage'), a = c.querySelector('a.dv-b'), vid = null, last = null;
    var T = trackOf(a); if(T){ T.labels.push(sts[0]); paint(T); }
    HK.stats.push(sts[1]); hkPaint();
    function start(){
      if(vid) return; HK.S.opens++; if(!HK.S.first) HK.S.first = new Date().toISOString();
      vid = document.createElement('video'); vid.src = HK.file; vid.controls = true; vid.playsInline = true; vid.preload = 'auto'; vid.setAttribute('playsinline', ''); vid.poster = HK.poster;
      stage.classList.add('on'); stage.textContent = ''; stage.appendChild(vid);
      vid.addEventListener('timeupdate', function(){ var t = vid.currentTime; if(last != null && !vid.paused){ var d = t - last; if(d > 0 && d <= 1.2){ HK.S.secs += d; HK.dirty = true; } } last = t; });
      ['seeking', 'seeked', 'play'].forEach(function(ev){ vid.addEventListener(ev, function(){ last = vid.currentTime; }); });
      ['pause', 'ended'].forEach(function(ev){ vid.addEventListener(ev, function(){ hkPaint(); hkSave(); }); });
      var p; try{ p = vid.play(); }catch(e){} if(p && p.catch) p.catch(function(){});
      hkSave();
    }
    stage.addEventListener('click', start);
    stage.addEventListener('keydown', function(e){ if(!vid && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); start(); } });
    return c;
  }
  var RC = { url: READ, k: '🎬 VIDEO CHỮA BÀI · CAMBRIDGE 15 · TEST 1', h: 'Sửa bài <mark>Passage 3</mark>', s: 'Xem hook 30 giây trước, rồi bấm nút bên dưới để xem video chữa đầy đủ trên Google Drive. Làm bài kiểm tra xong thì xem để hiểu vì sao đúng, vì sao sai.', b: 'Bấm vào đây xem video chữa', aria: 'Mở video sửa bài Passage 3 trên Google Drive (tab mới)' };
  var WC = { url: WRIT, alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1', h: 'Video gốc <mark>Writing Task 1</mark>', s: 'Cách viết Mở bài, Overview và Topic Sentence cho Body. Bấm vào để mở thư mục video trên Google Drive.', b: 'Bấm vào đây xem video', aria: 'Mở video Writing Task 1 trên Google Drive (tab mới)' };
  var LC = { url: LINE, alt: false, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 1 · LINE GRAPH', h: 'Bài giảng <mark>Line graph</mark>', s: 'Xem video để biết cách viết bài Task 1 dạng Line graph, rồi sang Luyện tập làm 5 bài Line graph nhé. Bấm vào để mở video trên Google Drive.', b: 'Bấm vào đây xem video Line graph', aria: 'Mở video Writing Task 1 Line graph trên Google Drive (tab mới)' };
  var CC = { url: 'https://drive.google.com/file/d/1ZBZkCFgVzE2tIjrAS1QewwMxsIMjxJRQ/view?usp=drive_link', alt: true, k: '🎬 VIDEO BÀI GIẢNG · WRITING TASK 2', h: 'Coherence <mark>Basic → Advanced</mark>', s: 'Cách viết mạch lạc, các câu nối với nhau tự nhiên. Xem trước khi viết Task 2. Bấm vào để mở video trên Google Drive. Nguồn: Mountain IELTS.', b: 'Bấm vào đây xem video', aria: 'Mở video Coherence Basic Advanced trên Google Drive (tab mới)' };
  function mount(){
    var w = document.getElementById('week4');
    if(w && !w.querySelector('.dv-read')){ var row = w.querySelector('.w4t-row'); if(row){ var c = readCard(); c.classList.add('dv-read'); row.parentNode.insertBefore(c, row.nextSibling); } }
    var h4 = document.getElementById('w5t2video'); if(h4 && !h4.querySelector('.dv-card')){ var c4 = card(CC); c4.classList.add('dv-coh'); h4.appendChild(c4); }
    ['sk-w3writing', 'sk-w4writing', 'sk-w5writing'].forEach(function(id){
      var sk = document.getElementById(id); if(!sk || sk.querySelector('.dv-writ')) return;
      var body = sk.querySelector('.sk-body'); if(!body) return;
      var guide = body.querySelector('.sk-guide'), c = card(id === 'sk-w5writing' ? LC : WC); c.classList.add('dv-writ');
      if(guide) guide.parentNode.insertBefore(c, guide.nextSibling); else body.insertBefore(c, body.firstChild);
      var sum = sk.querySelector('summary .sk-name'); if(sum && !sum.querySelector('.dv-pill')){ var p = document.createElement('span'); p.className = 'dv-pill'; p.textContent = '🎬 Video'; sum.appendChild(p); }
    });
  }
  mount(); document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount);
  var tries = 0, iv = setInterval(function(){ mount(); if(++tries > 20) clearInterval(iv); }, 500);
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== doc-viewer ===== */
try{
/* ---------- Xem tài liệu ngay trong trang: thẻ tài liệu có link "#doc-<id>" mở khung xem các trang ảnh ----------
   Thêm tài liệu mới: chuyển PDF thành ảnh từng trang, để trong docs/<id>/p1.jpg, p2.jpg…, rồi thêm vào VIEW. */
(function(){
  var VIEW = {
    'process-vocab': { t: 'Process vocabulary', dir: 'docs/process-vocabulary/', n: 6 }
  };
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Đóng'] = D['Đóng'] || 'Close';
  D['Từ nối theo từng bước (mở đầu, giữa, kết thúc, khép vòng, rẽ nhánh), động từ bị động và chủ động theo dạng đề, từ vựng mở bài và overview, có bài tập và đáp án.'] = 'Linking words for each step (start, middle, end, closing the cycle, branches), passive and active verbs by task type, words for the introduction and overview, with exercises and answers.';

  var css = document.createElement('style');
  css.textContent =
    '.dv-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,24,30,.72);display:flex;flex-direction:column;align-items:center}' +
    '.dv-bar{width:100%;max-width:900px;display:flex;align-items:center;gap:10px;padding:10px 14px;color:#fff}' +
    '.dv-bar b{flex:1;font-size:16px}' +
    '.dv-x{border:0;background:#fff;color:#222;border-radius:999px;padding:6px 14px;font:inherit;font-weight:700;cursor:pointer}' +
    '.dv-sc{flex:1;width:100%;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 10px 24px}' +
    '.dv-sc img{display:block;width:100%;max-width:900px;margin:0 auto 12px;background:#fff;border-radius:6px;box-shadow:0 4px 18px rgba(0,0,0,.3)}';
  document.head.appendChild(css);

  var ov = null;
  function close(){ if(ov){ ov.remove(); ov = null; document.removeEventListener('keydown', esc); document.body.style.overflow = ''; } }
  function esc(e){ if(e.key === 'Escape') close(); }
  function open(id){
    var V = VIEW[id]; if(!V) return; close();
    ov = document.createElement('div'); ov.className = 'dv-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var bar = document.createElement('div'); bar.className = 'dv-bar';
    var h = document.createElement('b'); h.textContent = V.t; bar.appendChild(h);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'dv-x'; x.textContent = 'Đóng'; x.addEventListener('click', close); bar.appendChild(x);
    var sc = document.createElement('div'); sc.className = 'dv-sc';
    for(var i = 1; i <= V.n; i++){ var im = document.createElement('img'); im.src = V.dir + 'p' + i + '.jpg'; im.alt = V.t + ' · trang ' + i; im.loading = i > 2 ? 'lazy' : 'eager'; sc.appendChild(im); }
    ov.appendChild(bar); ov.appendChild(sc);
    ov.addEventListener('click', function(e){ if(e.target === ov || e.target === sc) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    try{ x.focus(); }catch(e){}
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#doc-"]'); if(!a) return;
    var id = a.getAttribute('href').slice(5); if(!VIEW[id]) return;
    e.preventDefault(); e.stopPropagation(); open(id);
  }, true);
  window.I8_DOC_VIEW = open;
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== i18n-runtime ===== */
try{

/* ---------- Runtime i18n: IELTS & Communication in English, Foundation stays Vietnamese ---------- */
(function(){
  var D = window.I8_I18N || {};
  function norm(s){ return String(s).replace(/\s+/g, ' ').trim(); }
  function esc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var exact = Object.create(null), subs = [];
  Object.keys(D).forEach(function(k){
    var n = norm(k); if(!n) return; exact[n] = D[k];
    if(n.length >= 12 && n.indexOf(' ') > 0) subs.push(n);
  });
  subs.sort(function(a, b){ return b.length - a.length; });
  var re = subs.length ? new RegExp(subs.map(esc).join('|'), 'g') : null;
  var VCH = 'ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ';
  var VI = new RegExp('[' + VCH + ']');
  var NL = '(?![A-Za-z' + VCH + '])', VW = new RegExp('[A-Za-z' + VCH + ']*[' + VCH + '][A-Za-z' + VCH + ']*', 'g');
  var WD = ['', '', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var RULES = [
    /* câu hay gặp: dịch trọn cả câu, tránh nửa Việt nửa Anh */
    [/^Đề thi thật như IELTS: 3 passage, 40 câu, đếm ngược 60 phút\.?$/, 'Just like the real IELTS: 3 passages, 40 questions, 60-minute countdown.'],
    [/^Từ (\d+)\/(\d+) · ôn lại$/, 'Word $1/$2 · again'], [/^Từ (\d+)\/(\d+)$/, 'Word $1/$2'], [/^Đúng (\d+) · Sai (\d+)$/, 'Correct $1 · Wrong $2'], [/^(\d+) words will come back after (\d+) giây$/, function(_, a, b){ return a + (a === '1' ? ' word' : ' words') + ' will come back in ' + b + ' seconds'; }],
    [/audio chạy một mạch, không tua lại/g, 'the audio plays straight through, no rewinding'], [/nộp xong biết số câu đúng và band/g, 'see your score and band after submitting'], [/nộp xong biết số câu đúng và câu sai/g, 'see right and wrong answers after submitting'],
    [/(\d+) passage, (\d+) câu/g, '$1 passages, $2 questions'], [/(\d+) passage · (\d+) câu/g, '$1 passages · $2 questions'], [/(\d+) phút đếm ngược/g, '$1-minute countdown'],
    [/BÀI KIỂM TRA/g, 'TEST'], [/VIDEO CHỮA BÀI/g, 'REVIEW VIDEO'], [/Video chữa bài/g, 'Review video'], [/: điền từ$/, ': fill in the gaps'], [/: dịch câu$/, ': translate the sentences'],
    [/^Có (\d+) words? due/, 'You have $1 words due'], [/^Có (\d+) từ/, 'You have $1 words'], [/^Khoảng (\d+) (phút|min)/, 'About $1 min'], [/^Tuần (\d+) đến hôm nay$/, 'Week $1 so far'], [/^Ôn (\d+) (từ|words) đến hạn$/, 'Review $1 words due'],
    [/^(✓ )?Học (\d+) ngày$/, '$1Studied on $2 days'], [/(\d+) giờ (\d+) phút/g, '$1 hr $2 min'], [new RegExp('(\\d+) giờ' + NL, 'g'), '$1 hr'],
    [/chuỗi (\d+) ngày/gi, '$1-day streak'], [/^▶ Nghe$/, '▶ Listen'], [/^Tất cả/, 'All'], [/Chuỗi/g, 'Streak'], [/Tuần (\d+)/g, 'Week $1'],
    [/(\d+) đoạn nghe/g, '$1 audio clips'], [/(\d+) tài liệu/g, '$1 resources'], [/(\d+) huy hiệu/g, '$1 badges'],
    [/Next goal: (\d+) ngày/g, 'Next goal: $1 days'], [/Đạt ngày/g, 'Reached on'], [/Chờ ngày (\d+)/g, 'Waiting · day $1'],
    [/^Hết /, ''], [/Học (\d+) từ mới/g, 'Learn $1 new words'], [/Thêm (\d+) words to/g, 'Add $1 words to'],
    [/Còn (\d+) XP to unlock/g, '$1 XP left to unlock'], [/Giá (\d+) XP/g, 'Price: $1 XP'], [/🔒 Cần (\d+) XP/g, '🔒 Needs $1 XP'],
    [/(\d+) nghỉ/g, '$1 resting'], [/🔊 Âm thanh/g, '🔊 Sound'], [/Update week (\d+) · thầy nhắn/g, "Update week $1 · teacher's message"],
    [/Bước (\d) · Làm bài/g, 'Step $1 · Do the exercise'], [/Bước (\d) · Tự sửa/g, 'Step $1 · Self-correct'],
    [/Câu (\d+)–(\d+)/g, 'Questions $1–$2'], [/Câu (\d+) bằng tiếng Anh/g, 'Sentence $1 in English'], [/Chỗ trống câu (\d+)/g, 'Blank, sentence $1'],
    [/Chỗ trống (\d+)/g, 'Blank $1'], [/Câu (\d+)/g, 'Question $1'], [/Bản dịch đoạn (\w+)/g, 'Translation of paragraph $1'],
    [new RegExp('Đoạn ([A-Z0-9]+)' + NL, 'g'), 'Paragraph $1'], [/Dịch P(\d)/g, 'Translate P$1'],
    [/Thêm (.+?) vào sổ từ/g, 'Add $1 to vocabulary notebook'], [/Mục tiêu (\d)/g, 'Goal $1'], [/Thêm (\d+) words nữa: núi/g, 'Add $1 more word: mountain'], [/Bác Hồ/g, 'Ho Chi Minh'], [/Xem hình/g, 'View picture'],
    [new RegExp('(\\d+) từ' + NL, 'g'), '$1 words'], [/(\d+) phút/g, '$1 min'], [new RegExp('(\\d+) ngày' + NL, 'g'), '$1 days'],
    [/^T([2-7]) /, function(_, a){ return WD[+a] + ' '; }], [/^CN /, 'Sun '], [/: chưa vào/, ': not visited'],
    [new RegExp('^([A-Za-z][^()]*?) \\([^()]*[' + VCH + '][^()]*\\)$'), '$1']
  ];
  var cache = Object.create(null), cacheN = 0;
  function tr(s){
    if(!VI.test(s)) return s;
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, ' ');
    if(!core) return s;
    var r = cache[core];
    if(r === undefined){
      r = exact[core];
      if(r === undefined && core.length > 600) r = core;
      if(r === undefined){
        r = re ? core.replace(re, function(x){ return exact[x]; }) : core;
        if(VI.test(r)) for(var i = 0; i < RULES.length; i++) r = r.replace(RULES[i][0], RULES[i][1]);
        if((r.match(VW) || []).length > 3) r = core; /* còn nhiều chữ Việt: đây là câu tiếng Việt (đề bài, lời giảng), để nguyên cả câu */
      }
      if(++cacheN > 6000){ cache = Object.create(null); cacheN = 0; }
      cache[core] = r;
    }
    return r === core ? s : m[1] + r + m[3];
  }
  var active = false, nodes = new Set(), els = new Set(), origT = new WeakMap(), origA = new WeakMap();
  var ATTR = ['title', 'placeholder', 'aria-label', 'alt'];
  function skip(n, attr){
    var e = n.nodeType === 1 ? n : n.parentNode;
    if(!e || !e.closest) return true;
    var t = e.tagName;
    if(t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || (!attr && t === 'TEXTAREA')) return true;
    if(e.closest('.vc-tag,.lbl,.gm-eq')) return !!e.closest('#viewFd');
    return !!e.closest('#viewFd, #viewG9, #g9Tabs, [data-ugc], .gm-mean, .gm-opt, .vc-mean, .vc-ex, .nb-ex, #rvMean, #rvEx, .wc-chip span');
  }
  function doText(n){
    var v = n.nodeValue; if(!v || !VI.test(v) || skip(n)) return;
    var r = tr(v); if(r === v) return;
    if(!origT.has(n)) origT.set(n, v);
    nodes.add(n); n.nodeValue = r;
  }
  function doAttrs(e){
    if(e.nodeType !== 1 || skip(e, 1)) return;
    ATTR.forEach(function(a){
      var v = e.getAttribute(a); if(!v || !VI.test(v)) return;
      var r = tr(v); if(r === v) return;
      var o = origA.get(e); if(!o){ o = {}; origA.set(e, o); }
      if(o[a] == null) o[a] = v;
      els.add(e); e.setAttribute(a, r);
    });
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 3){ doText(root); return; }
    if(root.nodeType !== 1) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
    while((n = w.nextNode())){ if(n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function restore(){
    nodes.forEach(function(n){ var o = origT.get(n); if(o != null && n.isConnected) n.nodeValue = o; });
    els.forEach(function(e){ var o = origA.get(e); if(o && e.isConnected) Object.keys(o).forEach(function(a){ e.setAttribute(a, o[a]); }); });
    nodes.clear(); els.clear();
  }
  var TITLE_VI = document.title, tEl = document.querySelector('title'), inT = false;
  function fixTitle(){ if(!active || inT) return; var t = document.title, n = t.replace('Đỉnh núi IETLS', 'IELTS'); if(n !== t){ inT = true; document.title = n; inT = false; } }
  if(tEl) new MutationObserver(fixTitle).observe(tEl, { childList: true, characterData: true, subtree: true });
  function sync(){
    var on = !document.body.classList.contains('zone-fd');
    if(on === active) return; active = on;
    if(on){ walk(document.body); fixTitle(); }
    else { restore(); document.title = document.title.replace('IELTS', 'Đỉnh núi IETLS'); }
  }
  var mo = new MutationObserver(function(recs){
    if(!active) return;
    recs.forEach(function(r){
      if(r.type === 'childList') r.addedNodes.forEach(walk);
      else if(r.type === 'characterData') doText(r.target);
      else if(r.type === 'attributes') doAttrs(r.target);
    });
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('i8:zone', function(){ setTimeout(sync, 0); });
  window.addEventListener('hashchange', function(){ setTimeout(sync, 0); });
  setInterval(function(){ if(nodes.size > 4000){ nodes.forEach(function(n){ if(!n.isConnected) nodes.delete(n); }); } }, 30000);
  active = null; sync();
  window.I8_TR = tr;
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== declutter ===== */
try{
/* Gọn bố cục: thu gọn các khung hướng dẫn dài (bấm "Xem đầy đủ" để mở). Không đổi nội dung. */
(function(){
  function fold(g){
    if(g.dataset.gdDone) return; g.dataset.gdDone = '1';
    if((g.textContent || '').length < 150) return;
    g.classList.add('gd-fold');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gd-more'; b.textContent = 'Xem đầy đủ hướng dẫn';
    b.addEventListener('click', function(){ var f = g.classList.toggle('gd-fold'); b.textContent = f ? 'Xem đầy đủ hướng dẫn' : 'Thu gọn hướng dẫn'; });
    g.parentNode.insertBefore(b, g.nextSibling);
  }
  function run(){ [].forEach.call(document.querySelectorAll('.sk-guide'), fold); }
  run();
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  try{ var tm = 0; new MutationObserver(function(recs){ if(tm) return; for(var i = 0; i < recs.length; i++){ var a = recs[i].addedNodes; for(var j = 0; j < a.length; j++) if(a[j].nodeType === 1 && a[j].childElementCount){ tm = setTimeout(function(){ tm = 0; run(); }, 400); return; } } }).observe(document.body, { childList: true, subtree: true }); }catch(e){}
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== pk-invite ===== */
try{
/* ---------- Lời mời PK: hiện ngay trên màn hình người được mời, dù đang ở trang nào của web ----------
   I8_PKINV({room, busy, cap, why, open, ding, dark})
   busy(): trả về lý do đang bận ('exam', 'busy') hoặc ''; cap(): XP cược tối đa lúc này; why(): câu giải thích khi chưa cược được mức bạn đưa ra;
   open(): mở thế giới 3D rồi trả về đối tượng lớp học. Trạng thái trận đấu nằm trong trường q của trạng thái có mặt, xem lab/pk/src/net.js. */
(function(){
  var SEC = 10, cur = null, seen = {}, my = null, O = null, box = null, tm = 0;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function css(){
    if(document.getElementById('pkInvCss')) return; var s = el('style'); s.id = 'pkInvCss';
    s.textContent = '.pk-inv{position:fixed;left:50%;top:max(18px,env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483200;width:min(440px,calc(100vw - 24px));box-sizing:border-box;background:#fffaf0;color:#2b2440;border-radius:22px;box-shadow:0 8px 0 #2b244033,0 20px 60px #0008;padding:16px 18px 18px;font:600 17px/1.35 "Baloo 2",system-ui,sans-serif;text-align:left;visibility:visible!important}'
      + '.pk-inv[hidden]{display:none}.pk-inv .r{display:flex;gap:14px;align-items:center}.pk-inv b{display:block;font-size:22px;font-weight:800;line-height:1.2;overflow-wrap:anywhere}.pk-inv p{margin:3px 0 0;font-size:16px;color:#4d4663}'
      + '.pk-inv .n{flex:none;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:28px;font-weight:800;font-variant-numeric:tabular-nums;background:radial-gradient(circle at center,#fffaf0 0 25px,#0000 26px),conic-gradient(#c8322a var(--p,100%),#e9dfd0 0)}'
      + '.pk-inv .z{display:flex;gap:10px;margin-top:14px}.pk-inv button{flex:1;min-height:52px;border:0;border-radius:15px;font:800 19px "Baloo 2",system-ui,sans-serif;cursor:pointer;background:#e7e2f0;color:#2b2440;padding:6px 12px;line-height:1.15}.pk-inv .go{background:#c8322a;color:#fff}.pk-inv button:focus-visible{outline:4px solid #ffc53d;outline-offset:3px}'
      + '@media(prefers-reduced-motion:no-preference){.pk-inv{animation:pkInv .35s cubic-bezier(.2,1.5,.4,1)}@keyframes pkInv{from{transform:translate(-50%,-130%)}}}';
    document.head.appendChild(s);
  }
  /* trả lời giữ nguyên 8 giây cho chắc bạn kia nhận được. Phòng 3D cũng gửi trường q, nên báo cho nó giữ cùng câu trả lời */
  var last = null;
  function say(q){ last = q; var i = window.C3D && C3D.inst; if(i && i.pkSay) i.pkSay(q); try{ Promise.resolve(O.room.presence({ q: q })).catch(function(){}); }catch(e){}
    if(q && q.k === 'no') setTimeout(function(){ if(last !== q) return; last = null; var i = window.C3D && C3D.inst; if(i && i.pkSay && !i.pkSay(null, q)) return; try{ Promise.resolve(O.room.presence({ q: null })).catch(function(){}); }catch(e){} }, 8000); }
  function shut(){ clearInterval(tm); cur = null; if(box) box.hidden = true; }
  function no(q, peer, w){ say({ v: 1, k: 'no', id: q.id, to: peer, w: w }); }
  function ask(p, q){
    var b = O.busy ? O.busy() : ''; if(cur || b){ if(b !== 'pk') no(q, p.peer, b || 'busy'); return; } /* đang đấu thật thì im lặng: trường q đang chở trận đấu */
    css(); var name = String(p.presence.n || 'Một bạn').slice(0, 40), s = Math.max(0, Math.min(50, q.s | 0)), cap = O.cap ? O.cap() : 0, ok = s <= cap, I = cur = { id: q.id, peer: p.peer, t: Date.now() };
    if(!box){ box = el('div', 'pk-inv'); box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-live', 'assertive'); box.setAttribute('data-ugc', ''); /* giữ tiếng Việt, không cho bộ dịch giao diện đổi chữ */ document.body.appendChild(box); }
    var r = el('div', 'r'), n = el('div', 'n', SEC), t = el('div'), z = el('div', 'z'), go = el('button', 'go', ok || !s ? 'OK, vào PK' : 'OK, đấu vui'), nx = el('button', '', 'Không');
    t.appendChild(el('b', '', name + ' mời em PK')); t.appendChild(el('p', '', (s ? 'Mỗi bên cược ' + s + ' XP' : 'Đấu vui, không cược XP') + ', ' + ({ voc: 'từ vựng IELTS', com: 'câu hỏi Communication A2', g9: 'câu hỏi lớp 9' }[q.m] || 'câu hỏi IELTS') + '.' + (ok || !s ? '' : ' ' + (O.why ? O.why() : 'Em chưa đủ XP để cược mức này.'))));
    go.type = nx.type = 'button'; r.appendChild(n); r.appendChild(t); z.appendChild(go); z.appendChild(nx); box.replaceChildren(r, z); box.hidden = false; try{ box.style.animation = 'none'; void box.offsetWidth; box.style.animation = ''; }catch(e){} if(O.ding) O.ding();
    nx.onclick = function(){ if(cur !== I) return; shut(); no(q, p.peer, 'no'); };
    go.onclick = function(){ if(cur !== I) return; shut(); var m = { id: q.id, peer: p.peer, s: ok ? s : 0, m: /^(voc|com|g9)$/.test(q.m) ? q.m : 'mix' }; say({ v: 1, k: 'yes', id: m.id, to: m.peer, s: m.s }); Promise.resolve(O.open()).then(function(inst){ if(!inst || !inst.pkAccept) throw new Error('3d'); return inst.pkAccept(m); }).catch(function(e){ console.warn(e); say({ v: 1, k: 'no', id: m.id, to: m.peer, w: 'err' }); }); };
    tm = setInterval(function(){ if(cur !== I) return; var l = SEC - (Date.now() - I.t) / 1000; n.textContent = Math.max(0, Math.ceil(l)); n.style.setProperty('--p', Math.max(0, l / SEC * 100) + '%'); if(l <= 0){ shut(); no(q, p.peer, 'time'); } }, 100);
  }
  function peers(c){
    var L = c && c.peers || [], on = false;
    L.forEach(function(p){ if(p.sameTab) my = p.peer; });
    L.forEach(function(p){
      if(p.sameTab || p.kind === 'agent') return; var q = p.presence && p.presence.q; if(cur && cur.peer === p.peer) on = !!q && q.id === cur.id && q.k === 'ask';
      if(q && q.v === 1 && q.k === 'ask' && typeof q.id === 'string' && my && q.to === my && !seen[q.id]){ seen[q.id] = 1; ask(p, q); if(cur && cur.peer === p.peer) on = true; }
    });
    if(cur && !on) shut(); /* bạn kia đã hủy hoặc rời lớp */
  }
  window.I8_PKINV = function(o){ if(O || !o.room || !o.room.onPeers) return; O = o; o.room.onPeers(peers); };
  window.I8_PKINV.open = function(){ return cur; };
})();
}catch(e){ setTimeout(function(){ throw e; }); }
