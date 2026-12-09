/* ---------- Luyện tập · Speaking Part 2: nhiều đề + đồng hồ + thầy gửi nhận xét thẳng vào tài khoản từng em ---------- */
(function(){
  var C = window.SP_CARDS || [], skillBar = document.querySelector('.pr-skill'), hostW = document.getElementById('practiceHostW');
  if(!C.length || !skillBar || !hostW) return;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function when(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  var topics = ['Tất cả']; C.forEach(function(c){ if(topics.indexOf(c[0]) < 0) topics.push(c[0]); });

  /* nút kỹ năng + khung */
  var btn = el('button', 'pr-sw', ''); btn.type = 'button'; btn.id = 'prSkS'; btn.setAttribute('role', 'tab'); btn.setAttribute('aria-selected', 'false'); btn.setAttribute('data-ps', 's');
  btn.innerHTML = '🎤 Speaking <small>Part 2 · ' + C.length + ' đề · bấm giờ</small>';
  skillBar.appendChild(btn);
  var host = el('div', 'sp-pr'); host.id = 'practiceHostS'; host.hidden = true; hostW.parentNode.insertBefore(host, hostW.nextSibling);
  var st = el('style'); st.textContent =
    '.sp-pr{max-width:860px}.sp-card{border:1px solid var(--line);border-radius:16px;background:var(--surface);padding:16px 18px;margin:0 0 14px}' +
    '.sp-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}.sp-top select,.sp-top button,.sp-btn{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer}' +
    '.sp-top .sp-new{background:var(--primary);color:var(--on-primary);border-color:var(--primary)}.sp-cnt{margin-left:auto;color:var(--ink-muted);font-size:13px}' +
    '.sp-cue{border:2px solid var(--iron-2);border-radius:14px;padding:14px 18px;background:var(--surface-2);margin:0 0 14px}.sp-cue .k{font-weight:800;font-size:19px;line-height:1.45;margin:0 0 8px}.sp-cue ul{margin:6px 0 8px;padding-left:22px;line-height:1.7}.sp-cue .s{color:var(--ink-muted);font-size:14px}' +
    '.sp-clock{text-align:center;border:1.5px solid var(--line);border-radius:16px;padding:14px;margin:0 0 14px;background:var(--surface)}.sp-ph{font-size:13px;font-weight:800;color:var(--ink-muted);letter-spacing:.04em;text-transform:uppercase}' +
    '.sp-t{font-size:54px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.15;margin:2px 0}.sp-t.prep{color:var(--accent-ink);background:var(--accent);border-radius:12px;display:inline-block;padding:0 18px}.sp-t.go{color:var(--primary)}.sp-t.ok{color:var(--good)}.sp-t.over{color:var(--warn)}' +
    '.sp-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px auto 4px;max-width:420px;position:relative}.sp-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--primary);width:0}.sp-bar b{position:absolute;left:66.6%;top:-2px;bottom:-2px;width:2px;background:var(--ink)}' +
    '.sp-note{font-size:13px;color:var(--ink-muted)}.sp-act{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0 0}.sp-act button{border:0;border-radius:12px;padding:11px 20px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;background:var(--primary);color:var(--on-primary)}' +
    '.sp-act button.alt{background:var(--surface-2);color:var(--ink);border:1.5px solid var(--line)}.sp-act button.stop{background:var(--warn);color:#fff}.sp-act button:disabled{opacity:.5;cursor:default}' +
    '.sp-h{margin:0 0 8px;font-size:16px}.sp-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0;font-size:14px}.sp-row:last-child{border:0}.sp-row b{font-variant-numeric:tabular-nums}' +
    '.sp-pill{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800;background:var(--accent);color:var(--accent-ink)}.sp-pill.g{background:var(--good-bg);color:var(--good)}' +
    '.sp-fb{border-left:4px solid var(--primary);background:var(--surface-2);border-radius:0 12px 12px 0;padding:10px 12px;margin:0 0 10px}.sp-fb .k{font-size:13px;color:var(--ink-muted);margin:0 0 4px}.sp-fb .band{font-weight:800;color:var(--primary)}.sp-fb .tx{white-space:pre-wrap;line-height:1.55}' +
    '.sp-fbk{margin:0}.sp-tc{border:2px solid var(--primary);background:var(--surface)}.sp-pick{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin:8px 0}.sp-pick button{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:9px 10px;font:inherit;font-weight:700;cursor:pointer;text-align:left}.sp-pick button.on{border-color:var(--primary);background:var(--surface-2)}' +
    '.sp-f label{display:block;margin:0 0 8px;font-size:13px;font-weight:700}.sp-f input,.sp-f textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1.5px solid var(--line);border-radius:10px;padding:9px 11px;font:inherit;background:var(--surface);color:var(--ink)}' +
    '.sp-st{font-size:13px;margin-left:8px}.sp-st.good{color:var(--good)}.sp-st.warn{color:var(--warn)}';
  document.head.appendChild(st);

  /* ---------- trạng thái ---------- */
  var KEY = 'i8-spp-v1', S = { idx: -1, topic: 'Tất cả', seen: [] }, auth = null, picked = null, ph = 'idle', t0 = 0, tmr = null, lastSecs = 0, hist = [], fbs = [], roster = null;
  try{ var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if(sv && typeof sv === 'object'){ S.topic = sv.topic || 'Tất cả'; S.seen = Array.isArray(sv.seen) ? sv.seen.slice(-120) : []; } }catch(e){}
  function persist(){ try{ localStorage.setItem(KEY, JSON.stringify({ topic: S.topic, seen: S.seen })); }catch(e){} }
  function pool(){ return C.map(function(c, i){ return i; }).filter(function(i){ return S.topic === 'Tất cả' || C[i][0] === S.topic; }); }
  function newCard(){
    stopClock(true);
    var p = pool(), fresh = p.filter(function(i){ return S.seen.indexOf(i) < 0 || i === S.idx && false; });
    if(!fresh.length){ S.seen = S.seen.filter(function(i){ return p.indexOf(i) < 0; }); fresh = p.filter(function(i){ return i !== S.idx; }); if(!fresh.length) fresh = p; }
    S.idx = fresh[Math.floor(Math.random() * fresh.length)]; S.seen.push(S.idx); persist(); lastSecs = 0; draw();
  }
  function card(){ return S.idx >= 0 ? C[S.idx] : null; }

  /* ---------- đồng hồ ---------- */
  function elapsed(){ return (Date.now() - t0) / 1000; }
  function tick(){
    var t = host.querySelector('.sp-t'), pb = host.querySelector('.sp-bar i'), p = host.querySelector('.sp-ph'), n = host.querySelector('.sp-note'); if(!t) return;
    var e = elapsed();
    if(ph === 'prep'){
      var left = 60 - e; if(left <= 0){ startSpeak(); return; }
      t.textContent = mmss(Math.ceil(left)); t.className = 'sp-t prep'; if(pb) pb.style.width = (e / 60 * 100) + '%';
    } else if(ph === 'speak'){
      t.textContent = mmss(e); t.className = 'sp-t ' + (e >= 180 ? 'over' : e >= 120 ? 'ok' : 'go'); if(pb) pb.style.width = Math.min(100, e / 180 * 100) + '%';
      if(n) n.textContent = e < 120 ? 'Cố gắng nói liền đến mốc 2:00 (vạch đen).' : e < 180 ? 'Đã qua 2 phút, tốt lắm. Giám khảo thường dừng ở khoảng 2 phút.' : 'Quá 3 phút rồi, em có thể kết thúc.';
    }
  }
  function startPrep(){ ph = 'prep'; t0 = Date.now(); clearInterval(tmr); tmr = setInterval(tick, 250); draw(); }
  function startSpeak(){ ph = 'speak'; t0 = Date.now(); clearInterval(tmr); tmr = setInterval(tick, 250); draw(); }
  function stopClock(silent){
    clearInterval(tmr); tmr = null;
    if(ph === 'speak' && !silent){ lastSecs = elapsed(); ph = 'done'; } else if(ph !== 'done' || silent){ ph = 'idle'; if(silent) lastSecs = 0; }
    if(!silent) draw();
  }
  function reset(){ clearInterval(tmr); tmr = null; ph = 'idle'; lastSecs = 0; draw(); }

  /* ---------- lưu / nhận xét ---------- */
  function saveSession(b, msg){
    if(!auth || !auth.db || !auth.myId || auth.canWrite === false){ msg.textContent = 'Em mở trang bằng tài khoản thầy đã mời thì mới lưu được nhé.'; msg.className = 'sp-st warn'; return; }
    var c = card(); b.disabled = true;
    Promise.resolve(auth.db.collection('books/' + auth.myId + '/spprac').add({ cid: S.idx, topic: c[0], title: c[1], secs: Math.round(lastSecs), at: new Date().toISOString() })).then(function(){
      msg.textContent = 'Đã lưu ' + mmss(lastSecs) + ' vào lịch sử của em.'; msg.className = 'sp-st good'; b.disabled = false;
    }, function(){ b.disabled = false; msg.textContent = 'Chưa lưu được, thử lại sau nhé.'; msg.className = 'sp-st warn'; });
  }
  function sendFb(u, form, msg, btn2){
    var band = form.band.value.trim(), tx = form.comment.value.trim(), link = form.link.value.trim();
    if(!band && !tx && !link){ msg.textContent = 'Thầy ghi band hoặc nhận xét trước nhé.'; msg.className = 'sp-st warn'; return; }
    if(link && !/^https:\/\/\S+$/.test(link)){ msg.textContent = 'Link phải bắt đầu bằng https://'; msg.className = 'sp-st warn'; return; }
    var c = card(), now = new Date().toISOString();
    btn2.disabled = true; msg.textContent = 'Đang gửi…'; msg.className = 'sp-st';
    Promise.resolve(auth.db.collection('books/' + u.uid + '/spprfb').add({ band: band.slice(0, 6), comment: tx.slice(0, 6000), link: link.slice(0, 800), at: now, cid: S.idx, title: c ? c[1] : '', secs: Math.round(lastSecs || 0) })).then(function(){
      msg.textContent = 'Đã gửi vào tài khoản của ' + u.name + '.'; msg.className = 'sp-st good'; btn2.disabled = false; form.comment.value = ''; form.band.value = ''; form.link.value = '';
    }, function(){ btn2.disabled = false; msg.textContent = 'Chưa gửi được, thầy thử lại.'; msg.className = 'sp-st warn'; });
  }
  function loadRoster(){
    if(roster || !auth || !auth.db) return;
    roster = [];
    Promise.resolve(auth.db.collection('books').get()).then(function(snap){
      roster = snap.docs.filter(function(d){ return d.id !== auth.myId; }).map(function(d){
        var x = d.data() || {}, nm = ''; try{ nm = window.I8_CLS_NAME ? window.I8_CLS_NAME(d.id) : ''; }catch(e){}
        if(!nm || /^Học sinh chưa ghi tên/.test(nm)) nm = String(x.alias || x.name || nm || ('Học sinh ' + d.id.slice(2, 6)));
        return { uid: d.id, name: nm };
      }).sort(function(a, b){ return a.name.localeCompare(b.name, 'vi'); });
      draw();
    }, function(){ roster = null; });
  }
  function loadSessions(u, box){
    box.textContent = 'Đang tải…';
    Promise.resolve(auth.db.collection('books/' + u.uid + '/spprac').orderBy('at', 'desc').limit(8).get()).then(function(snap){
      box.textContent = '';
      if(!snap.docs.length){ box.appendChild(el('div', 'sp-note', 'Em này chưa lưu lần luyện nào.')); return; }
      snap.docs.forEach(function(d){ var x = d.data() || {}; var r = el('div', 'sp-row'); r.appendChild(el('span', 'sp-pill', mmss(x.secs || 0))); r.appendChild(el('span', null, String(x.title || '').slice(0, 120))); r.appendChild(el('span', 'sp-note', when(x.at))); box.appendChild(r); });
    }, function(){ box.textContent = 'Chưa đọc được lịch sử của em này.'; });
  }

  /* ---------- vẽ ---------- */
  function draw(){
    var c = card(), keep = host.querySelector('textarea'), draft = keep ? keep.value : '';
    host.textContent = '';
    var top = el('div', 'sp-card'); var bar = el('div', 'sp-top');
    var sel = el('select'); topics.forEach(function(t){ var o = el('option', null, t === 'Tất cả' ? 'Tất cả chủ đề' : t); o.value = t; if(t === S.topic) o.selected = true; sel.appendChild(o); });
    sel.addEventListener('change', function(){ S.topic = sel.value; persist(); newCard(); });
    var nb = el('button', 'sp-new', '🔀 Đổi đề'); nb.type = 'button'; nb.addEventListener('click', newCard);
    bar.appendChild(sel); bar.appendChild(nb); bar.appendChild(el('span', 'sp-cnt', 'Đã xem ' + S.seen.filter(function(i){ return pool().indexOf(i) >= 0; }).length + '/' + pool().length + ' đề'));
    top.appendChild(bar);
    if(!c){
      top.appendChild(el('p', 'sp-note', 'Bấm “Đổi đề” để rút một cue card. Em có 1 phút chuẩn bị rồi nói trên 2 phút, đồng hồ sẽ bấm giờ giúp em.'));
      host.appendChild(top);
    } else {
      var cue = el('div', 'sp-cue'); cue.appendChild(el('div', 'k', c[1])); cue.appendChild(el('div', 's', 'You should say:'));
      var ul = el('ul'); c[2].forEach(function(x){ ul.appendChild(el('li', null, x)); }); cue.appendChild(ul); cue.appendChild(el('div', 's', c[3]));
      top.appendChild(cue);
      var clk = el('div', 'sp-clock');
      var t = el('div', 'sp-t', ph === 'done' ? mmss(lastSecs) : ph === 'prep' ? '1:00' : '0:00'); if(ph === 'done') t.className = 'sp-t ' + (lastSecs >= 120 ? 'ok' : 'over');
      clk.appendChild(el('div', 'sp-ph', ph === 'prep' ? 'Chuẩn bị' : ph === 'speak' ? 'Đang nói' : ph === 'done' ? 'Em đã nói' : 'Sẵn sàng')); clk.appendChild(t);
      var pr = el('div', 'sp-bar'); pr.appendChild(el('i')); pr.appendChild(el('b')); if(ph === 'speak' || ph === 'done'){ clk.appendChild(pr); if(ph === 'done') pr.firstChild.style.width = Math.min(100, lastSecs / 180 * 100) + '%'; }
      clk.appendChild(el('div', 'sp-note', ph === 'idle' ? 'Bấm bắt đầu: 1 phút chuẩn bị, rồi nói trên 2 phút.' : ph === 'prep' ? 'Ghi nhanh từ khoá ra giấy, chưa nói nhé.' : ph === 'done' ? (lastSecs >= 120 ? 'Đạt mốc 2 phút.' : 'Chưa tới 2 phút, lần sau cố nói thêm nhé.') : ''));
      var act = el('div', 'sp-act');
      function b(l, cls, fn){ var x = el('button', cls || '', l); x.type = 'button'; x.addEventListener('click', fn); act.appendChild(x); return x; }
      if(ph === 'idle'){ b('▶ Bắt đầu (chuẩn bị 1 phút)', '', startPrep); b('Nói luôn, bỏ chuẩn bị', 'alt', startSpeak); }
      else if(ph === 'prep'){ b('⏭ Bỏ qua, nói luôn', '', startSpeak); b('Hủy', 'alt', reset); }
      else if(ph === 'speak'){ b('⏹ Em nói xong', 'stop', function(){ stopClock(false); }); b('Hủy', 'alt', reset); }
      else {
        var msg = el('span', 'sp-st');
        var sb = b('💾 Lưu lần nói này', '', function(){ saveSession(sb, msg); });
        b('↺ Nói lại đề này', 'alt', reset); b('🔀 Đề khác', 'alt', newCard); act.appendChild(msg);
      }
      clk.appendChild(act); top.appendChild(clk); host.appendChild(top);
    }
    if(ph === 'prep' || ph === 'speak') tick();

    /* thầy: chọn em và gửi nhận xét */
    if(auth && auth.isOwner){
      var tc = el('div', 'sp-card sp-tc'); tc.appendChild(el('h3', 'sp-h', '👩‍🏫 Thầy gửi nhận xét cho một em'));
      if(!roster){ loadRoster(); tc.appendChild(el('div', 'sp-note', 'Đang tải danh sách lớp…')); }
      else if(!roster.length){ tc.appendChild(el('div', 'sp-note', 'Chưa có em nào trong lớp.')); }
      else {
        var pk = el('div', 'sp-pick');
        roster.forEach(function(u){ var pb2 = el('button', picked && picked.uid === u.uid ? 'on' : '', u.name); pb2.type = 'button'; pb2.addEventListener('click', function(){ picked = u; draw(); }); pk.appendChild(pb2); });
        tc.appendChild(el('div', 'sp-note', 'Bấm tên em để chọn. Nhận xét sẽ vào thẳng tài khoản của em đó.')); tc.appendChild(pk);
        if(picked){
          tc.appendChild(el('div', 'sp-note', 'Đang chọn: ' + picked.name + (c ? ' · đề: ' + c[1] : '') + (lastSecs ? ' · thời gian nói ' + mmss(lastSecs) : '')));
          var lh = el('div'); tc.appendChild(lh); loadSessions(picked, lh);
          var f = el('form', 'sp-f'); f.noValidate = true;
          f.innerHTML = '<label>Band (không bắt buộc)<input name="band" maxlength="6" placeholder="vd: 6.0" autocomplete="off"></label><label>Link (không bắt buộc)<input name="link" type="url" maxlength="800" placeholder="https://drive.google.com/…" autocomplete="off"></label><label>Nhận xét gửi em<textarea name="comment" rows="4" maxlength="6000" placeholder="Fluency, từ vựng, ngữ pháp, phát âm… và 1-2 điều cần sửa"></textarea></label>';
          f.comment.value = draft;
          var sub = el('button', 'sp-btn', 'Gửi nhận xét cho ' + picked.name); sub.type = 'submit'; var m2 = el('span', 'sp-st'); f.appendChild(sub); f.appendChild(m2);
          f.addEventListener('submit', function(ev){ ev.preventDefault(); sendFb(picked, f, m2, sub); });
          tc.appendChild(f);
        }
      }
      host.appendChild(tc);
    }

    /* em: nhận xét của thầy + lịch sử */
    if(auth && auth.myId && !auth.isOwner){
      if(fbs.length){
        var fc = el('div', 'sp-card'); fc.appendChild(el('h3', 'sp-h', 'Nhận xét của thầy cho các lần luyện nói'));
        fbs.forEach(function(x){ var b2 = el('div', 'sp-fb'); b2.dataset.fbk = 'spp/' + x.id;
          b2.appendChild(el('div', 'k', when(x.at) + (x.title ? ' · ' + x.title : '') + (x.secs ? ' · em nói ' + mmss(x.secs) : '')));
          if(x.band) b2.appendChild(el('div', 'band', 'Band ' + x.band)); if(x.comment) b2.appendChild(el('div', 'tx', x.comment));
          if(x.link){ var a = el('a', null, '🎧 Mở phần thầy chữa'); a.href = x.link; a.target = '_blank'; a.rel = 'noopener'; b2.appendChild(a); }
          fc.appendChild(b2); });
        host.appendChild(fc);
      }
      if(hist.length){
        var hc = el('div', 'sp-card'); hc.appendChild(el('h3', 'sp-h', 'Các lần em đã luyện nói'));
        hist.forEach(function(x){ var r = el('div', 'sp-row'); r.appendChild(el('span', 'sp-pill' + (x.secs >= 120 ? ' g' : ''), mmss(x.secs))); r.appendChild(el('span', null, x.title)); r.appendChild(el('span', 'sp-note', when(x.at))); hc.appendChild(r); });
        host.appendChild(hc);
      }
    }
  }

  /* ---------- chuyển tab kỹ năng ---------- */
  var HOSTS = ['practiceHost', 'practiceHostL', 'practiceHostW', 'practiceHostGP', 'practiceHostB', 'practiceHostLG'];
  function show(){
    host.hidden = false; stopOthersBtn();
    HOSTS.forEach(function(id){ var h = document.getElementById(id); if(h) h.hidden = true; });
    var bar = document.querySelector('.gp-sub'); if(bar) bar.hidden = true;
    btn.classList.add('on'); btn.setAttribute('aria-selected', 'true');
    if(S.idx < 0) newCard(); else draw();
  }
  function stopOthersBtn(){ skillBar.querySelectorAll('.pr-sk,.pr-sw').forEach(function(x){ if(x !== btn){ x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); } }); }
  btn.addEventListener('click', show);
  skillBar.addEventListener('click', function(e){
    var b = e.target.closest('.pr-sk,.pr-sw'); if(!b || b === btn) return;
    host.hidden = true; btn.classList.remove('on'); btn.setAttribute('aria-selected', 'false'); if(ph === 'prep' || ph === 'speak') reset();
  }, true);
  window.addEventListener('i8:openspeaking', show);

  /* ---------- dữ liệu của em ---------- */
  window.CLS_AUTH.then(function(a){
    auth = a; if(!a.db || !a.myId){ return; }
    var db = a.db, me = a.myId;
    if(a.isOwner){ if(!host.hidden) draw(); return; }
    db.collection('books/' + me + '/spprac').orderBy('at', 'desc').limit(8).onSnapshot(function(snap){
      hist = snap.docs.map(function(d){ var x = d.data() || {}; return { secs: +x.secs || 0, title: String(x.title || '').slice(0, 140), at: String(x.at || '') }; }); if(!host.hidden && ph !== 'prep' && ph !== 'speak') draw();
    }, function(){});
    db.collection('books/' + me + '/spprfb').orderBy('at', 'desc').limit(20).onSnapshot(function(snap){
      fbs = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, seen: String(x.seen || ''), band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), at: String(x.at || ''), title: String(x.title || '').slice(0, 140), secs: +x.secs || 0,
        link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' }; });
      if(!host.hidden && ph !== 'prep' && ph !== 'speak') draw();
      try{ window.I8_FBPUSH && window.I8_FBPUSH('sprac', fbs.map(function(x){ return { key: 'spp/' + x.id, path: 'books/' + me + '/spprfb/' + x.id, stamp: x.at, seen: x.seen, week: window.CLS_CUR_WEEK || 1, when: x.at, hash: '#practice',
        label: 'Luyện nói Speaking Part 2', what: x.band ? 'Band ' + x.band : 'nhận xét', prep: function(){ show(); } }; })); }catch(e){}
    }, function(){});
  });
})();
