/* Gộp 4 tệp nhỏ thành một (26/12/2026): notifications, teacher-broadcast, room-sound, activity-tracker. Mỗi phần bọc riêng: phần nào hỏng thì các phần sau vẫn chạy. */

/* ===== notifications ===== */
try{

/* ---------- Thông báo: thầy vừa chữa / chấm bài của em ---------- */
(function(){
  var head = document.querySelector('header.top'); if(!head) return;
  var LS = 'i8-fb-seen';
  var lists = {}, db = null, isOwner = false, shown = {}, firstLoad = {}, panelOpen = false;
  var local = {}; try{ local = JSON.parse(localStorage.getItem(LS) || '{}') || {}; }catch(e){}
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }

  // chuông trên đầu trang
  var bell = el('button', 'fb-bell'); bell.type = 'button'; bell.hidden = true;
  bell.setAttribute('aria-label', 'Lời Thầy nhắn');
  bell.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z"/></svg>';
  var badge = el('span', 'fb-badge'); badge.hidden = true; bell.appendChild(badge);
  var panel = el('div', 'fb-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Lời Thầy nhắn');
  document.body.appendChild(bell); document.body.appendChild(panel);

  // thông báo nổi ở góc
  var toast = el('div', 'fb-toast'); toast.hidden = true; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  var baseTitle = document.title;

  function all(){ var out = []; Object.keys(lists).forEach(function(k){ if((k.indexOf('teacher') === 0) !== isOwner) return; out = out.concat(lists[k]); }); out.sort(function(a, b){ return a.when < b.when ? 1 : -1; }); return out; }
  function isNew(it){ return it.seen !== it.stamp && local[it.key] !== it.stamp; }
  function unseen(){ return all().filter(isNew); }

  function markSeen(it, later){
    if(!isNew(it)) return;
    local[it.key] = it.stamp; it.seen = it.stamp;
    try{ localStorage.setItem(LS, JSON.stringify(local)); }catch(e){}
    if(later){ setTimeout(function(){ saveSeen(it); }, later); } else saveSeen(it);
    render();
  }
  function saveSeen(it){
    if(db && it.path){ try{ var parts = it.path.split('/'); var id = parts.pop(); Promise.resolve(db.collection(parts.join('/')).doc(id).update({ seen: it.stamp })).catch(function(){}); }catch(e){} }
  }

  function findTarget(key){ return document.querySelector('[data-fbk="' + key + '"]'); }
  function go(it){
    closePanel(); hideToast();
    if(it.run){ markSeen(it); it.run(); return; } /* mục tự mở nơi của nó (phim học sinh gửi, js/film-box.js) */
    var h = it.hash || ('#week-' + it.week);
    if(location.hash !== h) location.hash = h;
    if(it.prep) try{ it.prep(); }catch(e){}
    var tries = 0;
    (function look(){
      var t = findTarget(it.key);
      if(!t && ++tries < 15){ setTimeout(look, 120); return; }
      markSeen(it, 4000);
      if(!t) return;
      var p = t; while(p){ if(p.tagName === 'DETAILS') p.open = true; p = p.parentElement; } if(window.I8_CLS_OPEN) window.I8_CLS_OPEN(t);
      setTimeout(function(){
        var t2 = findTarget(it.key) || t;
        t2.scrollIntoView({ behavior: 'smooth', block: 'start' });
        t2.classList.remove('fb-flash'); void t2.offsetWidth; t2.classList.add('fb-flash');
      }, 60);
    })();
  }

  function renderPanel(){
    panel.textContent = '';
    var hd = el('div', 'fb-ph'); hd.appendChild(el('b', null, isOwner ? 'Thông báo' : 'Lời Thầy nhắn'));
    var nu = unseen();
    if(nu.length){
      var allb = el('button', 'fb-all', 'Đánh dấu đã xem hết'); allb.type = 'button';
      allb.addEventListener('click', function(){ unseen().forEach(markSeen); });
      hd.appendChild(allb);
    }
    panel.appendChild(hd);
    var items = all().slice(0, 12);
    if(!items.length){ panel.appendChild(el('p', 'fb-empty', isOwner ? 'Chưa có thông báo nào.' : 'Chưa có lời nhắn nào. Thầy nhắn là em thấy ở đây.')); return; }
    items.forEach(function(it){
      var b = el('button', 'fb-item' + (isNew(it) ? ' new' : '')); b.type = 'button';
      b.appendChild(el('span', 'fb-dot'));
      var t = el('span', 'fb-it');
      t.appendChild(el('b', null, it.label));
      t.appendChild(el('span', null, it.sub || ('Thầy gửi ' + it.what + ' · ' + fmtWhen(it.when))));
      b.appendChild(t);
      b.addEventListener('click', function(){ go(it); });
      panel.appendChild(b);
    });
  }
  function openPanel(){ panelOpen = true; panel.hidden = false; renderPanel(); bell.setAttribute('aria-expanded', 'true'); }
  function closePanel(){ panelOpen = false; panel.hidden = true; bell.setAttribute('aria-expanded', 'false'); }
  bell.addEventListener('click', function(e){ e.stopPropagation(); if(panelOpen) closePanel(); else openPanel(); });
  document.addEventListener('click', function(e){ if(panelOpen && !panel.contains(e.target)) closePanel(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && panelOpen) closePanel(); });

  var toastTimer = null;
  function hideToast(){ toast.hidden = true; toast.classList.remove('in'); }
  function showToast(news){
    toast.textContent = '';
    var ic = el('span', 'fb-tic', isOwner ? '📥' : '🎉'); toast.appendChild(ic);
    var t = el('div', 'fb-tt');
    t.appendChild(el('b', null, news.length === 1 && news[0].hd ? news[0].hd : isOwner ? (news.length > 1 ? 'Có ' + news.length + ' bài mới nộp!' : 'Có bài mới nộp!') : (news.length > 1 ? 'Thầy đã chữa ' + news.length + ' bài của em!' : 'Thầy đã chữa bài của em!')));
    t.appendChild(el('span', null, news.length > 1 ? news.map(function(x){ return x.label; }).slice(0, 3).join(' · ') + (news.length > 3 ? '…' : '') : news[0].label + ' · ' + (news[0].sub || news[0].what)));
    toast.appendChild(t);
    var v = el('button', 'fb-tgo', 'Xem ngay'); v.type = 'button';
    v.addEventListener('click', function(){ if(news.length > 1) { hideToast(); openPanel(); } else go(news[0]); });
    var x = el('button', 'fb-tx', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng');
    x.addEventListener('click', hideToast);
    toast.appendChild(v); toast.appendChild(x);
    toast.hidden = false; requestAnimationFrame(function(){ toast.classList.add('in'); });
    clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 15000);
  }

  function render(){
    var n = unseen().length;
    bell.hidden = !all().length && !n;
    bell.setAttribute('aria-label', isOwner ? 'Thông báo' : 'Lời Thầy nhắn');
    badge.hidden = !n; badge.textContent = n > 9 ? '9+' : String(n);
    bell.classList.toggle('fb-on', n > 0);
    if(window.I8_TITLE) window.I8_TITLE('notif', n ? '(' + n + ')' : ''); else document.title = (n ? '(' + n + ') ' : '') + baseTitle;
    if(panelOpen) renderPanel();
  }

  // em tự mở bài đã chữa ra xem → coi như đã xem
  document.addEventListener('click', function(e){
    var sm = e.target.closest && e.target.closest('summary'); if(!sm) return;
    var d = sm.parentElement; if(!d || !d.dataset || !d.dataset.fbk || d.open) return;
    var it = all().filter(function(x){ return x.key === d.dataset.fbk; })[0];
    if(it && isNew(it)) markSeen(it, 3000);
  });

  var pendingToast = null;
  function take(kind, items){
    lists[kind] = (items || []).filter(function(x){ return x && x.key && x.stamp; });
    // gom thông báo trong một khoảnh khắc rồi mới hiện (bài viết, bài dịch, file đến cùng lúc)
    clearTimeout(pendingToast);
    pendingToast = setTimeout(function(){
      var news = unseen().filter(function(x){ return shown[x.key] !== x.stamp; });
      news.forEach(function(x){ shown[x.key] = x.stamp; });
      if(news.length) showToast(news);
    }, 700);
    render();
  }
  /* Hải đăng trong thế giới 3D liệt kê bài Thầy đã chữa bằng đúng danh sách này */
  window.I8_FBX = { all: all, isNew: isNew, go: go };
  window.addEventListener('i8:fbitems', function(ev){ var d = ev.detail || {}; if(d.kind) take(d.kind, d.items); });
  Object.keys(window.I8_FB || {}).forEach(function(k){ take(k, window.I8_FB[k]); });

  window.CLS_AUTH.then(function(a){ db = a.db || null; isOwner = !!a.isOwner; render(); });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== teacher-broadcast ===== */
try{

/* ---------- Thầy nhắn cả lớp: thầy gõ, em nào đang mở trang thấy ngay ---------- */
(function(){
  // chỉ tin nhắn từ tài khoản của thầy mới được hiện cho học sinh
  var TEACHERS = window.__I8_TEACHERS || ['u_IJPZbp6IubPv_0iKOwNliw'];
  var KEEP_H = 48;               // em mở trang muộn trong 48 giờ vẫn thấy tin nhắn
  var SK = 'i8-nt-seen';
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmt(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getHours()) + ':' + p2(d.getMinutes()) + ' · ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }
  function seenSet(){ try{ return JSON.parse(localStorage.getItem(SK) || '[]') || []; }catch(e){ return []; } }
  function markSeen(ids){ var s = seenSet(); ids.forEach(function(id){ if(s.indexOf(id) < 0) s.push(id); }); try{ localStorage.setItem(SK, JSON.stringify(s.slice(-100))); }catch(e){} }
  function chime(){
    try{
      var C = window.AudioContext || window.webkitAudioContext; if(!C) return;
      var ctx = new C(), t = ctx.currentTime;
      [[784, 0], [1047, .16], [1319, .32]].forEach(function(n){
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0, t + n[1]); g.gain.linearRampToValueAtTime(.22, t + n[1] + .02); g.gain.exponentialRampToValueAtTime(.001, t + n[1] + .5);
        o.connect(g); g.connect(ctx.destination); o.start(t + n[1]); o.stop(t + n[1] + .55);
      });
      setTimeout(function(){ try{ ctx.close(); }catch(e){} }, 1500);
    }catch(e){}
  }
  function clean(d){ var x = d.data() || {}; var k = /^(daily|challenge|praise|cheer)$/.test(x.kind) ? x.kind : ''; return { id: d.id, text: String(x.text || '').slice(0, 600), at: String(x.at || ''), by: String(x.by || ''), kind: k, goal: k === 'challenge' ? Math.max(0, Math.min(100000, +x.goal || 0)) : 0 }; }
  var KINDS = { daily: ['🌅', 'Động viên hôm nay'], challenge: ['🏁', 'Thử thách tuần'], praise: ['🏅', 'Khen thưởng'], cheer: ['💛', 'Lời động viên'] };
  window.I8_NOTICE_KINDS = KINDS;

  /* ---- học sinh: khung tin nhắn hiện giữa màn hình ---- */
  var modal = null, shown = [];
  function closeModal(){ if(modal){ modal.remove(); modal = null; } shown = []; if(window.I8_TITLE) I8_TITLE('msg', ''); }
  function showModal(list, onRead){
    shown = list.map(function(m){ return m.id; });
    if(modal) modal.remove();
    modal = el('div', 'nt-ov'); modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'ntH');
    var card = el('div', 'nt-card');
    var hd = el('div', 'nt-hd'); hd.appendChild(el('span', 'nt-ic', '📣')); var h = el('div'); var ht = el('b', null, 'Thầy Long nhắn cả lớp'); ht.id = 'ntH'; h.appendChild(ht);
    h.appendChild(el('span', 'nt-sub', list.length > 1 ? list.length + ' tin nhắn mới' : fmt(list[0].at))); hd.appendChild(h); card.appendChild(hd);
    var body = el('div', 'nt-body');
    list.forEach(function(m){ var b = el('div', 'nt-msg'); b.appendChild(el('div', 'nt-txt', m.text)); if(list.length > 1) b.appendChild(el('div', 'nt-time', fmt(m.at))); body.appendChild(b); });
    card.appendChild(body);
    var ok = el('button', 'nt-ok', 'Em đã đọc ✓'); ok.type = 'button';
    ok.addEventListener('click', function(){ var ids = shown.slice(); closeModal(); onRead(ids); });
    card.appendChild(ok); modal.appendChild(card); document.body.appendChild(modal);
    setTimeout(function(){ try{ ok.focus(); }catch(e){} }, 50);
    if(window.I8_TITLE) I8_TITLE('msg', '📣 Thầy nhắn');
    chime();
  }

  /* ---- thầy: nút 📣 và bảng soạn tin ---- */
  function teacherUI(db, myId){
    var btn = el('button', 'nt-btn'); btn.type = 'button'; btn.setAttribute('aria-label', 'Nhắn cả lớp'); btn.title = 'Nhắn cả lớp'; btn.textContent = '📣';
    document.body.appendChild(btn);
    var panel = el('div', 'nt-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Nhắn cả lớp');
    var ph = el('div', 'nt-ph'); ph.appendChild(el('b', null, '📣 Nhắn cả lớp'));
    var x = el('button', 'nt-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); ph.appendChild(x); panel.appendChild(ph);
    panel.appendChild(el('p', 'nt-hint', 'Em nào đang mở trang sẽ thấy ngay một khung tin nhắn giữa màn hình, có tiếng báo. Em vào trang trễ trong 48 giờ vẫn thấy.'));
    var ta = el('textarea', 'nt-ta'); ta.rows = 4; ta.maxLength = 500; ta.placeholder = 'Ví dụ: Cả lớp nhớ viết Writing Task 1 vào Google Docs trước 9 giờ tối nay nhé!';
    panel.appendChild(ta);
    var kr = el('div', 'nt-row'); var ksel = el('select', 'nt-kind'); ksel.setAttribute('aria-label', 'Loại tin');
    [['', 'Tin thường'], ['daily', '🌅 Động viên hôm nay'], ['challenge', '🏁 Thử thách tuần'], ['praise', '🏅 Khen thưởng'], ['cheer', '💛 Lời động viên']].forEach(function(o){ var op = el('option', null, o[1]); op.value = o[0]; ksel.appendChild(op); });
    var goal = el('input', 'nt-goal'); goal.type = 'number'; goal.min = '30'; goal.max = '100000'; goal.step = '30'; goal.placeholder = 'Mục tiêu cả lớp (phút)'; goal.hidden = true; goal.setAttribute('aria-label', 'Mục tiêu cả lớp, tính bằng phút');
    ksel.addEventListener('change', function(){ goal.hidden = ksel.value !== 'challenge'; });
    kr.appendChild(ksel); kr.appendChild(goal); panel.appendChild(kr);
    var row = el('div', 'nt-row'); var cnt = el('span', 'nt-cnt', '0/500'); var send = el('button', 'submit-btn', 'Gửi cho cả lớp'); send.type = 'button';
    row.appendChild(cnt); row.appendChild(send); panel.appendChild(row);
    var st = el('div', 'nt-st'); st.setAttribute('aria-live', 'polite'); panel.appendChild(st);
    if(TEACHERS.indexOf(myId) < 0) panel.appendChild(el('p', 'nt-warn', 'Lưu ý: tài khoản này chưa có trong danh sách tài khoản của thầy, học sinh sẽ không thấy tin nhắn.'));
    panel.appendChild(el('div', 'nt-lh', 'Tin đã gửi'));
    var list = el('div', 'nt-list'); list.appendChild(el('p', 'nt-empty', 'Chưa gửi tin nào.')); panel.appendChild(list);
    document.body.appendChild(panel);
    function open(v){ panel.hidden = !v; btn.classList.toggle('on', v); if(v) setTimeout(function(){ ta.focus(); }, 30); }
    btn.addEventListener('click', function(){ open(panel.hidden); });
    x.addEventListener('click', function(){ open(false); });
    document.addEventListener('keydown', function(ev){ if(ev.key === 'Escape' && !panel.hidden) open(false); });
    ta.addEventListener('input', function(){ cnt.textContent = ta.value.length + '/500'; });
    send.addEventListener('click', function(){
      var t = ta.value.trim(); if(!t){ st.textContent = 'Thầy gõ nội dung trước nhé.'; return; }
      send.disabled = true; st.textContent = 'Đang gửi…';
      Promise.resolve(db.collection('notice').add(Object.assign({ text: t.slice(0, 500), at: new Date().toISOString(), by: myId, name: 'Thầy Long' }, ksel.value ? { kind: ksel.value } : {}, ksel.value === 'challenge' && +goal.value > 0 ? { goal: Math.min(100000, Math.round(+goal.value)) } : {}))).then(function(){
        ta.value = ''; ksel.value = ''; goal.value = ''; goal.hidden = true; cnt.textContent = '0/500'; send.disabled = false; st.textContent = '✓ Đã gửi. Em nào đang mở trang sẽ thấy ngay.';
        setTimeout(function(){ st.textContent = ''; }, 4000);
      }, function(){ send.disabled = false; st.textContent = 'Chưa gửi được, thầy thử lại nhé.'; });
    });
    var msgs = [], seen = {}, openNames = {};
    function draw(){
      list.textContent = '';
      var mine = msgs.filter(function(m){ return m.by === myId; });
      if(!mine.length){ list.appendChild(el('p', 'nt-empty', 'Chưa gửi tin nào.')); return; }
      mine.forEach(function(m){
        var it = el('div', 'nt-it'); it.appendChild(el('div', 'nt-txt', m.text));
        var meta = el('div', 'nt-meta'); meta.appendChild(el('span', null, fmt(m.at)));
        var who = seen[m.id] || [];
        var sw = el('button', 'nt-seen', '👀 ' + who.length + ' em đã đọc'); sw.type = 'button'; sw.disabled = !who.length;
        var names = el('div', 'nt-names', who.join(', ')); names.hidden = !openNames[m.id];
        sw.addEventListener('click', function(){ openNames[m.id] = !openNames[m.id]; names.hidden = !openNames[m.id]; });
        meta.appendChild(sw);
        var del = el('button', 'nt-del', 'Thu hồi'); del.type = 'button';
        del.addEventListener('click', function(){
          if(del.dataset.c !== '1'){ del.dataset.c = '1'; del.textContent = 'Bấm lần nữa để thu hồi'; setTimeout(function(){ del.dataset.c = ''; del.textContent = 'Thu hồi'; }, 3000); return; }
          del.disabled = true; Promise.resolve(db.collection('notice').doc(m.id).delete()).catch(function(){ del.disabled = false; });
        });
        meta.appendChild(del); it.appendChild(meta); it.appendChild(names); list.appendChild(it);
      });
    }
    db.collection('notice').orderBy('at', 'desc').limit(10).onSnapshot(function(snap){ msgs = snap.docs.map(clean).filter(function(m){ return m.text; }); draw(); }, function(){});
    db.collection('notice_seen').orderBy('at', 'desc').limit(400).onSnapshot(function(snap){
      seen = {};
      snap.docs.forEach(function(d){ var x = d.data() || {}; var n = String(x.nid || ''); if(!n) return; (seen[n] = seen[n] || []);
        var nm = String(x.name || 'Một bạn').slice(0, 40); if(seen[n].indexOf(nm) < 0) seen[n].push(nm); });
      draw();
    }, function(){});
  }

  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId) return;
    var db = a.db, myId = a.myId;
    if(a.isOwner){ teacherUI(db, myId); return; }
    db.collection('notice').orderBy('at', 'desc').limit(10).onSnapshot(function(snap){
      var now = Date.now(), seenIds = seenSet();
      var all = snap.docs.map(clean).filter(function(m){ return m.text && TEACHERS.indexOf(m.by) >= 0; });
      window.I8_NOTICES = all.slice(); try{ window.dispatchEvent(new Event('i8:notices')); }catch(e){}
      var alive = all.map(function(m){ return m.id; });
      // tin bị thu hồi khi đang hiện thì đóng lại
      if(modal && shown.some(function(id){ return alive.indexOf(id) < 0; })){
        var keep = all.filter(function(m){ return shown.indexOf(m.id) >= 0; });
        if(keep.length) showModalFor(keep); else closeModal();
      }
      var fresh = all.filter(function(m){ var t = Date.parse(m.at); return seenIds.indexOf(m.id) < 0 && !isNaN(t) && now - t < KEEP_H * 3600e3; });
      if(fresh.length && fresh.some(function(m){ return shown.indexOf(m.id) < 0; })) showModalFor(fresh);
    }, function(){});
    function showModalFor(list){
      showModal(list, function(ids){
        markSeen(ids);
        if(a.canWrite) ids.forEach(function(nid){
          try{ Promise.resolve(db.collection('notice_seen').doc(nid + '_' + myId).set({ nid: nid, uid: myId, name: String(window.I8_MYNAME || 'Một bạn').slice(0, 40), at: new Date().toISOString() })).catch(function(){}); }catch(e){}
        });
      });
    }
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== room-sound ===== */
try{

/* ---------- Âm thanh Phòng học: tiếng bước chân, tương tác và nhạc nền tự tạo (không dùng bản nhạc có bản quyền) ---------- */
(function(){
  var prefs = { sfx: 1, music: 1, vol: .7 };
  try{ var sv = JSON.parse(localStorage.getItem('i8-snd') || 'null'); if(sv && typeof sv === 'object'){ prefs.sfx = sv.sfx === 0 ? 0 : 1; prefs.music = sv.music === 0 ? 0 : 1; if(typeof sv.vol === 'number' && sv.vol >= 0 && sv.vol <= 1) prefs.vol = sv.vol; } }catch(e){}
  var ducked = false, ctx = null, master = null, sfxG = null, musG = null, noiseBuf = null, echo = null, started = false;
  function save(){ try{ localStorage.setItem('i8-snd', JSON.stringify(prefs)); }catch(e){} }
  function init(){
    if(ctx) return ctx;
    var C = window.AudioContext || window.webkitAudioContext; if(!C) return null;
    try{
      ctx = new C(); master = ctx.createGain(); master.gain.value = .8;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; master.connect(lp); lp.connect(ctx.destination);
      sfxG = ctx.createGain(); sfxG.gain.value = prefs.sfx ? 1 : 0; sfxG.connect(master);
      musG = ctx.createGain(); musG.gain.value = 0; musG.connect(master);
      echo = ctx.createDelay(1); echo.delayTime.value = .42; var fb = ctx.createGain(); fb.gain.value = .32; echo.connect(fb); fb.connect(echo); echo.connect(musG);
      var n = ctx.sampleRate * 1; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate); var d = noiseBuf.getChannelData(0); for(var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }catch(e){ ctx = null; }
    return ctx;
  }
  function wake(){ if(init() && ctx.state === 'suspended') ctx.resume(); started = true; }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function(n){ window.addEventListener(n, wake, { passive: true, capture: true }); });
  function ok(){ return ctx && started && ctx.state === 'running' && prefs.sfx && !document.hidden; }
  function tone(f, t0, dur, vol, type, dest){
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + .012); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g); g.connect(dest || sfxG); o.start(t0); o.stop(t0 + dur + .05);
  }
  function burst(t0, dur, freq, q, vol, dest){
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); s.connect(f); f.connect(g); g.connect(dest || sfxG); s.start(t0, Math.random() * .5); s.stop(t0 + dur + .02);
  }
  var lastStep = 0, foot = false;
  var FX = {
    step: function(t){ var now = performance.now(); if(now - lastStep < 140) return; lastStep = now; burst(t, .07, 520 + Math.random() * 260, 1.1, .07); tone(150 + Math.random() * 20, t, .05, .022, 'sine'); },
    sit: function(t){ tone(95, t, .16, .22, 'sine'); burst(t, .12, 380, .8, .1); burst(t + .08, .18, 900, 3, .03); },
    stand: function(t){ burst(t, .14, 700, 2, .07); tone(130, t, .08, .08, 'sine'); },
    wave: function(t){ tone(784, t, .22, .1, 'sine'); tone(988, t + .09, .3, .09, 'sine'); },
    ping: function(t){ tone(1175, t, .35, .09, 'sine'); tone(1568, t + .07, .35, .06, 'sine'); },
    invite: function(t){ [659, 784, 988].forEach(function(f, i){ tone(f, t + i * .11, .35, .1, 'triangle'); }); },
    coin: function(t){ tone(988, t, .12, .1, 'square'); tone(1319, t + .08, .32, .09, 'square'); },
    award: function(t){ [523, 659, 784, 1047].forEach(function(f, i){ tone(f, t + i * .09, .4, .1, 'triangle'); }); },
    unlock: function(t){ [392, 523, 659, 784, 1047, 1319].forEach(function(f, i){ tone(f, t + i * .1, .6, .09, 'triangle'); tone(f * 2, t + i * .1, .5, .03, 'sine'); }); },
    cheer: function(t){ [659, 880, 1109, 1319].forEach(function(f, i){ tone(f, t + i * .07, .45, .08, 'triangle'); }); burst(t, .5, 4000, 1.5, .03); },
    click: function(t){ tone(620, t, .05, .06, 'sine'); }
  };
  function sfx(name){ if(!ok() || !FX[name]) return; try{ FX[name](ctx.currentTime + .005); }catch(e){} }

  /* ---- nhạc nền: lo-fi tự sinh, chậm, êm; chỉ phát khi đang ở Phòng học và bật nhạc ---- */
  var CH = [[48, 52, 55, 59], [45, 48, 52, 55], [50, 53, 57, 60], [43, 47, 50, 53]], PENT = [72, 74, 76, 79, 81, 84, 79, 76], BEAT = 60 / 68, nextBar = 0, barIx = 0, timer = null;
  function mf(m){ return 440 * Math.pow(2, (m - 69) / 12); }
  function bar(t0){
    var ch = CH[barIx % 4]; barIx++;
    ch.forEach(function(m, i){ var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = mf(m + 12); g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(.028, t0 + .5); g.gain.setValueAtTime(.028, t0 + BEAT * 3.2); g.gain.exponentialRampToValueAtTime(.0001, t0 + BEAT * 4.3); o.connect(g); g.connect(musG); o.start(t0); o.stop(t0 + BEAT * 4.4); });
    tone(mf(ch[0] - 12), t0, BEAT * 1.6, .09, 'sine', musG); tone(mf(ch[0] - 12), t0 + BEAT * 2, BEAT * 1.4, .07, 'sine', musG);
    for(var b = 0; b < 8; b++){ if(Math.random() < .5){ var m2 = PENT[(Math.random() * PENT.length) | 0], t = t0 + b * BEAT / 2 + (Math.random() < .3 ? .04 : 0); var o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.type = 'sine'; o2.frequency.value = mf(m2); g2.gain.setValueAtTime(.0001, t); g2.gain.linearRampToValueAtTime(.05, t + .01); g2.gain.exponentialRampToValueAtTime(.0001, t + .9); o2.connect(g2); g2.connect(musG); g2.connect(echo); o2.start(t); o2.stop(t + 1); } }
    burst(t0 + BEAT, .09, 7000, .7, .025, musG); burst(t0 + BEAT * 3, .09, 7000, .7, .025, musG);
  }
  function inRoom(){ var v = document.getElementById('viewRoom'); return (location.hash === '#room') && v && !v.hidden; }
  function want(){ return !!(ctx && started && ctx.state === 'running' && prefs.music && !ducked && !document.hidden && inRoom()); }
  function tick(){
    if(!ctx) return; var on = want(), t = ctx.currentTime;
    musG.gain.cancelScheduledValues(t); musG.gain.setTargetAtTime(on ? 1.3 * prefs.vol : 0, t, .6);
    if(on){ if(nextBar < t + .1) nextBar = t + .15; while(nextBar < t + 2.5){ bar(nextBar); nextBar += BEAT * 4; } }
    else nextBar = 0;
  }
  timer = setInterval(tick, 500);
  function setPref(k, v){ if(k === 'vol') prefs.vol = Math.max(0, Math.min(1, +v || 0)); else prefs[k] = v ? 1 : 0; save(); if(ctx && k === 'sfx') sfxG.gain.setTargetAtTime(prefs.sfx ? 1 : 0, ctx.currentTime, .05); tick(); window.dispatchEvent(new Event('i8:sound')); }
  window.I8_SND = { duck: function(v){ ducked = !!v; tick(); }, sfx: sfx, step: function(){ sfx('step'); }, prefs: function(){ return { sfx: prefs.sfx, music: prefs.music, vol: prefs.vol }; }, set: setPref, _t: function(){ return { ctx: ctx, started: started, want: want, musG: musG, sfxG: sfxG }; } };
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== activity-tracker ===== */
try{

/* Theo dõi hoạt động của em: nghe nhạc (m), game giới thiệu bài (g), luyện tập (p).
   Chỉ đếm thời gian thật sự dùng: nhạc = lúc đang phát; game / luyện tập = tab đang mở, em còn thao tác (2 phút không chạm gì thì dừng đếm).
   Lưu ở sổ riêng của em: books/<em>/act/total (em và thầy đọc được). */
(function(){
  var KEY = 'i8-act2', KEEP_DAYS = 120, IDLE_MS = 120000;
  function p2(n){ return String(n).padStart(2, '0'); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function fresh(){ return { d: {}, it: { m: {}, g: {}, p: {} }, last: {}, first: {} }; }
  function ok(x){ return x && typeof x === 'object' ? x : {}; }
  var A = fresh();
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if(sv && typeof sv === 'object') A = merge(fresh(), sv); }catch(e){}
  function merge(a, b){ // lấy số lớn hơn ở từng ô: giờ chỉ tăng, không bao giờ bị giảm
    b = ok(b);
    var bd = ok(b.d); Object.keys(bd).forEach(function(day){ if(!/^\d{4}-\d{2}-\d{2}$/.test(day)) return; var x = ok(bd[day]), y = a.d[day] = a.d[day] || {};
      ['m', 'g', 'p'].forEach(function(k){ var v = Math.round(+x[k] || 0); if(v > (y[k] || 0)) y[k] = v; }); });
    var bi = ok(b.it); ['m', 'g', 'p'].forEach(function(k){ var src = ok(bi[k]); Object.keys(src).slice(0, 80).forEach(function(key){
      var x = ok(src[key]), y = a.it[k][key] = a.it[k][key] || { l: '', s: 0, n: 0, c: 0 };
      if(!y.l && x.l) y.l = String(x.l).slice(0, 80); if((+x.s || 0) > y.s) y.s = Math.round(+x.s); if((+x.n || 0) > y.n) y.n = Math.round(+x.n); if((+x.c || 0) > (y.c || 0)) y.c = Math.round(+x.c); }); });
    ['last', 'first'].forEach(function(f){ var src = ok(b[f]); ['m', 'g', 'p'].forEach(function(k){ var v = String(src[k] || ''); if(!v) return;
      if(f === 'last' ? v > (a[f][k] || '') : (!a[f][k] || v < a[f][k])) a[f][k] = v; }); });
    return a;
  }
  var dirty = false, synced = false, db = null, me = null, lastFlush = 0;
  function prune(){ var keys = Object.keys(A.d).sort(); while(keys.length > KEEP_DAYS) delete A.d[keys.shift()]; }
  function saveLocal(){ try{ localStorage.setItem(KEY, JSON.stringify(A)); }catch(e){} }
  function add(kind, key, label, sec){
    if(sec <= 0) return;
    var day = today(), d = A.d[day] = A.d[day] || {};
    d[kind] = (d[kind] || 0) + sec;
    var it = A.it[kind][key] = A.it[kind][key] || { l: String(label || key).slice(0, 80), s: 0, n: 0 };
    it.s += sec;
    var iso = new Date().toISOString(); A.last[kind] = iso; if(!A.first[kind]) A.first[kind] = iso;
    dirty = true;
  }
  function hit(kind, key, label){
    var it = A.it[kind][key] = A.it[kind][key] || { l: String(label || key).slice(0, 80), s: 0, n: 0 };
    it.n++; var iso = new Date().toISOString(); A.last[kind] = iso; if(!A.first[kind]) A.first[kind] = iso; dirty = true;
  }
  var inter = Date.now();
  ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'].forEach(function(ev){ window.addEventListener(ev, function(){ inter = Date.now(); }, { passive: true, capture: true }); });
  var cur = {}, pItem = null, lastT = Date.now();
  /* Suy ra học sinh đang ở phần nào của Practice (khi module chưa tự khai báo), để không dồn hết thời gian vào "màn chọn bài". */
  var INF = [['practiceHostR', 'wres', 'Writing · Cứu bài Task 2'], ['practiceHostB', 'wbody', 'Writing · Viết body Task 2'], ['practiceHostLG', 'wlg', 'Writing · Task 1 Line graph'],
             ['practiceHostGP', 'wgp', 'Writing · Grammar Practice'], ['practiceHostW', 'wt1', 'Writing · Task 1 Process diagram']];
  var lastInf = '';
  function inferred(){
    for(var i = 0; i < INF.length; i++){ var h = document.getElementById(INF[i][0]); if(h && !h.hidden && h.getClientRects().length) return { key: INF[i][1], label: INF[i][2] }; } /* khung giờ nằm trong Luyện thêm, rời thẻ rồi khung vẫn còn đó: phải đang hiện mới tính */
    return null;
  }
  function practiceOpen(){ if(window.I8_KHO && I8_KHO.isOpen()) return true; var v = document.getElementById('viewPractice'); return !!(v && !v.hidden); }
  function tick(){
    var now = Date.now(), dt = Math.min(6, Math.max(0, Math.round((now - lastT) / 1000))); lastT = now;
    if(dt <= 0) return;
    var active = !document.hidden && now - inter < IDLE_MS;
    if(cur.m) add('m', cur.m.key, cur.m.label, dt);               // nhạc chạy nền thì vẫn tính
    if(cur.g && active) add('g', cur.g.key, cur.g.label, dt);
    if(practiceOpen() && active){
      var inf = pItem ? null : inferred(), pi = pItem || inf || { key: 'hub', label: 'Màn chọn bài (Reading / Listening)' };
      if(inf && inf.key !== lastInf){ hit('p', inf.key, inf.label); } lastInf = inf ? inf.key : '';
      add('p', pi.key, pi.label, dt);
    } else lastInf = '';
    if(dirty) saveLocal();
    if(dirty && synced && now - lastFlush > 60000) flush();
  }
  setInterval(tick, 5000);
  function flush(){
    if(!db || !me || !synced || !dirty) return;
    lastFlush = Date.now(); dirty = false; prune(); saveLocal();
    var doc = { ep: 1, d: A.d, it: A.it, last: A.last, first: A.first, at: new Date().toISOString() };
    try{ Promise.resolve(db.collection('books/' + me + '/act').doc('total').set(doc)).catch(function(){ dirty = true; }); }catch(e){ dirty = true; }
  }
  window.addEventListener('pagehide', function(){ tick(); flush(); });
  document.addEventListener('visibilitychange', function(){ if(document.hidden){ tick(); flush(); } });
  window.I8_ACT = {
    begin: function(kind, key, label, noHit){ cur[kind] = { key: key, label: label }; if(!noHit) hit(kind, key, label); },
    end: function(kind){ tick(); delete cur[kind]; },
    hit: hit,
    done: function(key, label){ var it = A.it.p[key] = A.it.p[key] || { l: String(label || key).slice(0, 80), s: 0, n: 0, c: 0 }; it.c = (it.c || 0) + 1; var iso = new Date().toISOString(); A.last.p = iso; if(!A.first.p) A.first.p = iso; dirty = true; },
    practice: function(key, label){ pItem = key ? { key: key, label: label } : null; if(key) hit('p', key, label); },
    snapshot: function(){ return JSON.parse(JSON.stringify(A)); }
  };
  if(window.CLS_AUTH) window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId) return;
    db = a.db; me = a.myId;
    Promise.resolve(db.collection('books/' + me + '/act').doc('total').get()).then(function(snap){
      var x = snap && snap.data && snap.data(); if(x) merge(A, x);
      synced = true; dirty = true; saveLocal();
    }, function(){ synced = false; });
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }
