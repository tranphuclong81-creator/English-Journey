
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
