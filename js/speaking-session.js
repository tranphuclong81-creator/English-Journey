/* ---------- Buổi Speaking: thầy random đề Part 1/2/3, bấm giờ, ghi câu em nói + feedback từng câu, gửi thẳng vào tài khoản em ---------- */
(function(){
  var K = window.SPK; if(!K || !window.CLS_AUTH) return;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function mmss(s){ s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function when(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var TOPIC = {}, CARD = {}; K.P1.forEach(function(t){ TOPIC[t.id] = t; }); K.P2.forEach(function(c){ CARD[c.id] = c; });

  var st = document.createElement('style'); st.textContent =
    '.ss-box{border:1.5px solid var(--primary);border-radius:14px;background:var(--surface);padding:14px 16px;margin:0 0 14px}.ss-box h3{margin:0 0 6px;font-size:17px}.ss-m{color:var(--ink-muted);font-size:13px}' +
    '.ss-pick{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin:8px 0}.ss-pick button{min-width:0;overflow-wrap:anywhere}.ss-pick button,.ss-b{border:1.5px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:9px 12px;font:inherit;font-weight:700;cursor:pointer;text-align:left}' +
    '.ss-pick button.on{border-color:var(--primary);background:var(--surface-2)}.ss-b.p{background:var(--primary);color:var(--on-primary);border-color:var(--primary);text-align:center}.ss-b.w{background:var(--warn-bg);color:var(--warn);border-color:var(--warn);text-align:center}.ss-b.s{padding:5px 10px;font-size:13px;text-align:center}.ss-b:disabled{opacity:.5}' +
    '.ss-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.ss-sess{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;border-top:1px solid var(--line);padding:8px 0}' +
    '.ss-pill{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:800;background:var(--accent);color:var(--accent-ink)}.ss-pill.g{background:var(--good-bg);color:var(--good)}' +
    '.ss-part{font-weight:800;margin:16px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--primary)}.ss-q{border:1px solid var(--line);border-radius:12px;padding:12px;margin:0 0 10px;background:var(--bg)}' +
    '.ss-tag{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:.04em;margin:0 0 6px}.ss-qt{font-size:17px;font-weight:700;margin:0 0 6px}.ss-q ul{margin:4px 0 8px;padding-left:20px;color:var(--ink-muted)}' +
    '.ss-lab{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 4px;font-size:13px;font-weight:700}.ss-q textarea,.ss-box textarea{display:block;width:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:10px;padding:9px 11px;font:inherit;background:var(--surface);color:var(--ink);resize:vertical}' +
    '.ss-tm{font-variant-numeric:tabular-nums;font-weight:800;min-width:48px;text-align:center}.ss-tm.on{color:var(--warn)}.ss-quick{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0}.ss-quick button{border:1px dashed var(--line);background:transparent;color:var(--ink-muted);border-radius:99px;padding:3px 10px;font-size:12px;cursor:pointer}' +
    '.ss-part2{font-size:12px;color:var(--ink-muted)}.ss-fl{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:7px 16px;border-radius:99px;font-size:14px;font-weight:700;opacity:0;transition:opacity .2s;pointer-events:none;z-index:80}.ss-fl.on{opacity:.95}' +
    '.ss-say{border-left:4px solid var(--line);padding:6px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-fb{background:var(--surface-2);border-radius:10px;padding:8px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-up{border-left:4px solid var(--good);padding:6px 10px;margin:6px 0 0;white-space:pre-wrap}.ss-sm{font-size:12px;font-weight:800;color:var(--ink-muted);text-transform:uppercase;margin:10px 0 2px}' +
    '.ss-wk{margin:14px 0 6px;font-weight:700;font-size:15px;color:var(--primary)}.ss-stu details{border:1px solid var(--line);border-radius:12px;margin:0 0 10px;background:var(--surface)}.ss-stu summary{padding:12px;cursor:pointer;font-weight:800}.ss-in{padding:0 12px 12px}';
  document.head.appendChild(st);
  var fl = el('div', 'ss-fl'); fl.setAttribute('role', 'status'); document.body.appendChild(fl); var flT = null;
  function flash(m){ fl.textContent = m; fl.classList.add('on'); clearTimeout(flT); flT = setTimeout(function(){ fl.classList.remove('on'); }, 1500); }

  /* ================= THẦY ================= */
  function teacher(a){
    var host = document.getElementById('spkHost'); if(!host) return;
    var db = a.db; host.id = 'spkHost';
    var roster = null, picked = null, list = [], ses = null, sid = null, saveT = null, tm = null, dict = null, dictT = null, dictB = null, wired = false;
    var prof = {};
    function nameOf(uid, x){ var n = ''; try{ n = window.I8_CLS_NAME ? window.I8_CLS_NAME(uid) : ''; }catch(e){} if(!n || /^Học sinh chưa ghi tên/.test(n)) n = String((x && (x.alias || x.name)) || (prof[uid] && prof[uid].name) || ('Học sinh ' + uid.slice(2, 6))); return n; }
    function loadRoster(){ if(roster) return; roster = [];
      Promise.resolve(db.collection('books').get()).then(function(s){
        var docs = s.docs.filter(function(d){ return d.id !== a.myId; });
        var ids = docs.map(function(d){ return d.id; });
        return Promise.resolve(a.user && a.user.profiles ? a.user.profiles(ids) : {}).then(function(ps){ prof = ps || {}; }, function(){}).then(function(){
          roster = docs.map(function(d){ return { uid: d.id, name: nameOf(d.id, d.data() || {}) }; }).sort(function(x, y){ return x.name.localeCompare(y.name, 'vi'); }); home(); });
      }, function(){ roster = null; }); }
    function loadList(){ list = []; return Promise.resolve(db.collection('books/' + picked.uid + '/spsess').orderBy('at', 'desc').limit(30).get()).then(function(s){ list = s.docs.map(function(d){ var x = d.data() || {}; x.sid = d.id; return x; }); }, function(){ list = []; }); }
    function strip(o){ var c = {}; Object.keys(o).forEach(function(k){ if(k !== 'sid') c[k] = o[k]; }); return c; }
    function save(){ clearTimeout(saveT); return Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(ses.sid).set(strip(ses))).then(function(){ flash('Đã lưu'); }, function(){ flash('Chưa lưu được, thầy kiểm tra mạng'); }); }
    function qsave(){ clearTimeout(saveT); saveT = setTimeout(save, 700); }
    function stopTimer(){ if(tm){ clearInterval(tm.iv); var e = (Date.now() - tm.t0) / 1000; tm.it.secs = (tm.it.secs || 0) + e; tm = null; qsave(); } }

    function home(){
      stopTimer(); ses = null; host.textContent = '';
      var box = el('div', 'ss-box'); box.appendChild(el('h3', null, '🎤 Buổi Speaking: random đề, bấm giờ, feedback vào tài khoản em'));
      box.appendChild(el('div', 'ss-m', 'Bấm tên em trong lớp. Hỏi random Part 1, 2, 3, ghi câu em nói, viết feedback rồi bấm Gửi. Em thấy trong khung Speaking của tài khoản em. Hai người cùng sửa một buổi một lúc thì người lưu sau sẽ ghi đè, nên chia nhau mỗi người một em nhé.'));
      if(!roster){ loadRoster(); box.appendChild(el('div', 'ss-m', 'Đang tải danh sách lớp…')); host.appendChild(box); return; }
      if(!roster.length){ box.appendChild(el('div', 'ss-m', 'Chưa có em nào trong lớp.')); host.appendChild(box); return; }
      var pk = el('div', 'ss-pick');
      roster.forEach(function(u){ var b = el('button', picked && picked.uid === u.uid ? 'on' : '', u.name); b.type = 'button'; b.addEventListener('click', function(){ picked = u; loadList().then(home); }); pk.appendChild(b); });
      box.appendChild(pk);
      if(picked){
        box.appendChild(el('h3', null, picked.name));
        var nb = el('button', 'ss-b p', '＋ Buổi Speaking mới (random)'); nb.type = 'button'; nb.addEventListener('click', newSes); var r = el('div', 'ss-row'); r.appendChild(nb); box.appendChild(r);
        if(!list.length) box.appendChild(el('div', 'ss-m', 'Em này chưa có buổi nào.'));
        list.forEach(function(x){ var done = (x.items || []).filter(function(i){ return String(i.answer || '').trim(); }).length, tot = (x.items || []).reduce(function(s, i){ return s + (i.secs || 0); }, 0);
          var row = el('div', 'ss-sess'), l = el('div'); l.appendChild(el('b', null, when(x.at) + ' ')); l.appendChild(el('span', 'ss-pill' + (x.status === 'sent' ? ' g' : ''), x.status === 'sent' ? 'Đã gửi' : 'Nháp'));
          l.appendChild(el('div', 'ss-m', done + '/' + (x.items || []).length + ' câu có trả lời' + ((x.items || []).filter(function(i){ return i.part === 2; }).length > 1 ? ' · ' + (x.items || []).filter(function(i){ return i.part === 2; }).length + ' đề Part 2' : '') + ' · tổng thời gian nói ' + mmss(tot))); row.appendChild(l);
          var ob = el('button', 'ss-b s', x.status === 'sent' ? 'Xem / sửa' : 'Tiếp tục'); ob.type = 'button'; ob.addEventListener('click', function(){ ses = x; edit(); }); row.appendChild(ob); box.appendChild(row); });
      }
      host.appendChild(box);
    }
    function build(){
      var used = {}; list.forEach(function(x){ (x.topics || []).forEach(function(t){ used[t] = 1; }); });
      var fresh = K.P1.filter(function(t){ return !used[t.id]; }), pool = fresh.length >= 2 ? fresh : K.P1, tps = shuffle(pool).slice(0, 2);
      var usedC = {}; list.forEach(function(x){ usedC[x.card] = 1; }); var cards = K.P2.filter(function(c){ return !usedC[c.id]; }); var card = pick(cards.length ? cards : K.P2);
      var items = [], n = 0;
      tps.forEach(function(t){ shuffle(t.qs).slice(0, 3).forEach(function(q){ items.push({ id: 'i' + (n++), part: 1, topic: t.id, q: q, answer: '', feedback: '', upgrade: '', secs: 0 }); }); });
      items.push({ id: 'i' + (n++), part: 2, topic: card.id, q: card.t, points: card.pt, answer: '', feedback: '', upgrade: '', secs: 0 });
      shuffle(card.p3).slice(0, 4).forEach(function(q){ items.push({ id: 'i' + (n++), part: 3, topic: card.id, q: q, answer: '', feedback: '', upgrade: '', secs: 0 }); });
      return { at: new Date().toISOString(), status: 'draft', items: items, overall: '', homework: '', topics: tps.map(function(t){ return t.id; }), card: card.id };
    }
    function newSes(){ var s = build(); s.sid = 's' + Date.now().toString(36); Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(s.sid).set(strip(s))).then(function(){ list.unshift(s); ses = s; edit(); }, function(){ flash('Chưa tạo được buổi mới'); }); }
    function addP2(){
      var inUse = {}; ses.items.forEach(function(x){ if(x.part === 2) inUse[x.topic] = 1; });
      var c = pick(K.P2.filter(function(x){ return !inUse[x.id]; })); if(!c) return;
      var n = ses.items.reduce(function(m, x){ return Math.max(m, +String(x.id).replace(/\D/g, '') || 0); }, 0) + 1, last = -1;
      ses.items.forEach(function(x, i){ if(x.part === 2) last = i; }); if(last < 0) ses.items.forEach(function(x, i){ if(x.part === 1) last = i; });
      ses.items.splice(last + 1, 0, { id: 'i' + n, part: 2, topic: c.id, q: c.t, points: c.pt, answer: '', feedback: '', upgrade: '', secs: 0 });
      stopTimer(); save(); edit(true);
    }
    function swap(it){
      var inUse = {}; ses.items.forEach(function(x){ inUse[x.q] = 1; });
      if(it.part === 1){ var p = TOPIC[it.topic].qs.filter(function(q){ return !inUse[q]; }); if(!p.length) p = K.P1.reduce(function(s, t){ return s.concat(t.qs); }, []).filter(function(q){ return !inUse[q]; }); if(!p.length) return; it.q = pick(p); }
      else if(it.part === 3){ var p3 = CARD[ses.card].p3.filter(function(q){ return !inUse[q]; }); if(!p3.length) return; it.q = pick(p3); }
      else { var used2 = {}; ses.items.forEach(function(x){ if(x.part === 2) used2[x.topic] = 1; }); var cs = K.P2.filter(function(x){ return !used2[x.id]; }); var c = pick(cs.length ? cs : K.P2); var first2 = ses.items.filter(function(x){ return x.part === 2; })[0] === it; if(first2) ses.card = c.id; it.topic = c.id; it.q = c.t; it.points = c.pt; var taken = {}; ses.items.forEach(function(x){ taken[x.q] = 1; });
        ses.items.forEach(function(x){ if(x.part === 3 && !String(x.answer || '').trim() && !String(x.feedback || '').trim()){ var p2_ = c.p3.filter(function(q){ return !taken[q]; }); if(p2_.length){ x.q = pick(p2_); taken[x.q] = 1; } } }); }
      it.secs = 0; qsave(); stopTimer(); edit(true);
    }
    function wireDict(){ if(!dict || wired) return; wired = true;
      dict.onPartial(function(o){ if(dictT) dictT.partial.textContent = (o && o.text) || ''; });
      dict.onFinal(function(o){ if(!dictT) return; var ta = dictT.ta; ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + ' ' : ta.value) + String(o.text || '').trim() + ' '; dictT.partial.textContent = ''; ta.dispatchEvent(new Event('input')); });
      dict.onState(function(o){ if(o && o.state === 'idle'){ if(dictB){ dictB.textContent = '🎤 Ghi'; } dictT = null; dictB = null; } }); }
    function area(it, key, label, rows, quick){
      var wrap = el('div'), ta = el('textarea'); ta.rows = rows || 3; ta.value = it[key] || ''; ta.addEventListener('input', function(){ it[key] = ta.value; qsave(); });
      var head = el('div', 'ss-lab'); head.appendChild(el('span', null, label)); var partial = el('div', 'ss-m');
      if(key === 'answer' && dict){ var b = el('button', 'ss-b s', '🎤 Ghi'); b.type = 'button'; b.addEventListener('click', function(){
        if(dictB === b){ dict.stop().catch(function(){}); return; } if(dictB){ dict.stop().catch(function(){}); }
        dictT = { ta: ta, partial: partial }; dictB = b; b.textContent = '⏹ Dừng'; dict.start().catch(function(){ dictB = null; dictT = null; b.textContent = '🎤 Ghi'; partial.textContent = 'Không bật được micro, thầy gõ tay nhé.'; }); }); head.appendChild(b); }
      wrap.appendChild(head); wrap.appendChild(ta); wrap.appendChild(partial);
      if(quick){ var q = el('div', 'ss-quick'); quick.forEach(function(x){ var b2 = el('button', null, x); b2.type = 'button'; b2.addEventListener('click', function(){ ta.value += (ta.value && !/\n$/.test(ta.value) ? '\n' : '') + x + ': '; it[key] = ta.value; ta.focus(); qsave(); }); q.appendChild(b2); }); wrap.appendChild(q); }
      return wrap;
    }
    function timerCtl(it){
      var r = el('div', 'ss-row'), disp = el('span', 'ss-tm', mmss(it.secs)), b = el('button', 'ss-b s', '⏱ Bắt đầu bấm giờ'); b.type = 'button';
      function paint(){ var on = tm && tm.it === it; b.textContent = on ? '⏹ Dừng' : (it.secs ? '⏱ Bấm tiếp' : '⏱ Bắt đầu bấm giờ'); disp.className = 'ss-tm' + (on ? ' on' : ''); disp.textContent = mmss((it.secs || 0) + (on ? (Date.now() - tm.t0) / 1000 : 0)); }
      b.addEventListener('click', function(){ if(tm && tm.it === it){ stopTimer(); paint(); return; } stopTimer(); edit(true, it); });
      var rs = el('button', 'ss-b s', '↺ Đặt lại'); rs.type = 'button'; rs.addEventListener('click', function(){ if(tm && tm.it === it) stopTimer(); it.secs = 0; qsave(); paint(); });
      r.appendChild(el('span', 'ss-m', 'Thời gian em nói:')); r.appendChild(disp); r.appendChild(b); r.appendChild(rs);
      if(it.part === 2) r.appendChild(el('span', 'ss-part2', 'Part 2: mốc 2 phút'));
      if(tm && tm.it === it){ var iv = setInterval(function(){ if(!tm || tm.it !== it || !disp.isConnected){ clearInterval(iv); return; } paint(); }, 250); } paint();
      return r;
    }
    function edit(keep, startIt){
      if(startIt && !(tm && tm.it === startIt)){ tm = { it: startIt, t0: Date.now(), iv: null }; }
      var y = window.scrollY; host.textContent = ''; wireDict();
      var box = el('div', 'ss-box'), top = el('div', 'ss-row');
      var back = el('button', 'ss-b s', '← Quay lại'); back.type = 'button'; back.addEventListener('click', function(){ stopTimer(); save().then(function(){ loadList().then(home); }); });
      top.appendChild(back); top.appendChild(el('span', 'ss-pill' + (ses.status === 'sent' ? ' g' : ''), ses.status === 'sent' ? 'Đã gửi cho em' : 'Nháp'));
      top.appendChild(el('span', 'ss-m', picked.name + ' · ' + when(ses.at) + ' · tổng nói ' + mmss(ses.items.reduce(function(s, i){ return s + (i.secs || 0); }, 0)))); box.appendChild(top);
      if(!dict) box.appendChild(el('div', 'ss-m', 'Nút ghi giọng nói chỉ có khi mở bằng Chrome tài khoản thầy; không có thì thầy gõ câu em nói vào ô.'));
      var lp = 0;
      ses.items.forEach(function(it){
        if(it.part !== lp){ lp = it.part; box.appendChild(el('div', 'ss-part', 'Part ' + lp)); }
        var q = el('div', 'ss-q'), tg = el('div', 'ss-tag'); var t = it.part === 1 ? TOPIC[it.topic] : null;
        tg.appendChild(el('span', null, it.part === 1 ? (t ? t.n : 'Part 1') : it.part === 2 ? 'Cue card' : 'Discussion'));
        var sw = el('button', 'ss-b s', '🔀 Đổi câu khác'); sw.type = 'button'; sw.addEventListener('click', function(){ swap(it); }); tg.appendChild(sw); q.appendChild(tg);
        q.appendChild(el('div', 'ss-qt', it.q));
        if(it.points){ q.appendChild(el('div', 'ss-m', 'You should say:')); var ul = el('ul'); it.points.forEach(function(p){ ul.appendChild(el('li', null, p)); }); q.appendChild(ul); }
        q.appendChild(timerCtl(it));
        q.appendChild(area(it, 'answer', 'Em trả lời', it.part === 2 ? 7 : 4));
        q.appendChild(area(it, 'feedback', 'Feedback của thầy', 4, ['Ý tưởng', 'Từ vựng', 'Ngữ pháp', 'Phát âm', 'Độ trôi chảy']));
        q.appendChild(area(it, 'upgrade', 'Câu nói nâng cấp (không bắt buộc)', 2));
        if(it.part === 2 && ses.items.filter(function(x){ return x.part === 2; }).length > 1){ var rm = el('button', 'ss-b w', '✕ Bỏ đề Part 2 này'); rm.type = 'button'; rm.addEventListener('click', function(){ if(!rm.dataset.s){ rm.dataset.s = 1; rm.textContent = 'Bấm lần nữa để bỏ'; return; } stopTimer(); ses.items = ses.items.filter(function(x){ return x !== it; }); save(); edit(true); }); q.appendChild(rm); }
        box.appendChild(q);
        if(it.part === 2 && ses.items.filter(function(x){ return x.part === 2; }).pop() === it){ var ad = el('button', 'ss-b s', '＋ Thêm đề Part 2 (nhiều bài nói trong 1 buổi)'); ad.type = 'button'; ad.addEventListener('click', addP2); box.appendChild(ad); }
      });
      box.appendChild(area(ses, 'overall', 'Nhận xét chung', 4)); box.appendChild(area(ses, 'homework', 'Việc cần làm trước buổi sau', 3));
      var act = el('div', 'ss-row'), send = el('button', 'ss-b p', ses.status === 'sent' ? 'Cập nhật bản gửi' : 'Gửi cho em'); send.type = 'button';
      send.addEventListener('click', function(){ stopTimer(); ses.status = 'sent'; ses.sentAt = new Date().toISOString(); save().then(function(){ flash('Đã gửi vào tài khoản ' + picked.name); edit(true); }); });
      act.appendChild(send);
      if(ses.status === 'sent'){ var un = el('button', 'ss-b w', 'Rút lại, về nháp'); un.type = 'button'; un.addEventListener('click', function(){ ses.status = 'draft'; save().then(function(){ edit(true); }); }); act.appendChild(un); }
      var del = el('button', 'ss-b w', 'Xoá buổi này'); del.type = 'button'; del.addEventListener('click', function(){ if(del.dataset.s){ stopTimer(); Promise.resolve(db.collection('books/' + picked.uid + '/spsess').doc(ses.sid).delete()).then(function(){ list = list.filter(function(x){ return x.sid !== ses.sid; }); home(); }); } else { del.dataset.s = '1'; del.textContent = 'Bấm lần nữa để xoá hẳn'; } });
      act.appendChild(del); box.appendChild(act); host.appendChild(box);
      if(keep) window.scrollTo(0, y);
    }
    Promise.resolve(window.claude && window.claude.use ? window.claude.use('dictation') : null).then(function(d){ dict = d || null; }, function(){}).then(home);
  }

  /* ================= EM ================= */
  function student(a){
    var db = a.db, me = a.myId, hosts = [];
    // gắn vào mục Speaking của MỌI tuần (speaking, w4speaking, w5speaking …), không chỉ tuần 1
    var cur = window.CLS_CUR_WEEK || 1, best = null;
    document.querySelectorAll('details.skill[data-skill$="speaking"] .sk-body').forEach(function(b){
      var h = el('div', 'ss-stu'); h.hidden = true; b.insertBefore(h, b.firstChild); hosts.push(h);
      var sec = b.closest('section[data-week]'), m = /^w(\d+)speaking$/.exec((b.closest('details.skill') || {}).dataset ? b.closest('details.skill').dataset.skill : '');
      h._w = sec ? +sec.dataset.week : m ? +m[1] : 1;
      if(h._w <= cur && (!best || h._w >= best._w)) best = h;
    });
    if(hosts.length && !best) best = hosts[0];
    if(!hosts.length) return;
    db.collection('books/' + me + '/spsess').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      var all = snap.docs.map(function(d){ var x = Object.assign({}, d.data() || {}); x.id = d.id; return x; }).filter(function(x){ return x.status === 'sent'; });
      // gói gọn theo tuần: mỗi buổi nằm ở mục Speaking của đúng tuần em được chấm (không có mục của tuần đó thì vào mục gần nhất trước nó)
      function wkOf(x){ return window.CLS_WEEK_OF ? window.CLS_WEEK_OF(x.sentAt || x.at) : 1; }
      function hostFor(w){ var c = null; hosts.forEach(function(h){ if(h._w <= w && (!c || h._w > c._w)) c = h; }); return c || hosts[0]; }
      var by = new Map(); hosts.forEach(function(h){ by.set(h, []); h.textContent = ''; h.hidden = true; });
      all.forEach(function(x){ var w = +wkOf(x); x._w = w > 0 ? w : (window.CLS_CUR_WEEK || 1); by.get(hostFor(x._w)).push(x); });
      hosts.forEach(function(h){
        var list = by.get(h); if(!list.length) return; h.hidden = false;
        h.appendChild(el('h3', null, '📝 Feedback Speaking của thầy'));
        var lastW = 0;
        list.forEach(function(x, i){
          if(x._w !== lastW){ lastW = x._w; h.appendChild(el('div', 'ss-wk', 'Tuần ' + lastW)); }
          var d = el('details'); d.dataset.fbk = 'sps/' + x.id; if(i === 0) d.open = true;
          var tot = (x.items || []).reduce(function(s, it){ return s + (+it.secs || 0); }, 0);
          d.appendChild(el('summary', null, 'Buổi ' + when(x.sentAt || x.at) + (tot ? ' · em nói ' + mmss(tot) : ''))); var inn = el('div', 'ss-in'), lp = 0;
          (x.items || []).forEach(function(it){
            var has = ['answer', 'feedback', 'upgrade'].some(function(k){ return String(it[k] || '').trim(); }) || +it.secs;
            if(!has) return;
            if(it.part !== lp){ lp = it.part; inn.appendChild(el('div', 'ss-part', 'Part ' + lp)); }
            var q = el('div', 'ss-q'); q.appendChild(el('div', 'ss-qt', String(it.q || '')));
            if(it.points){ var ul = el('ul'); it.points.forEach(function(p){ ul.appendChild(el('li', null, String(p))); }); q.appendChild(ul); }
            if(+it.secs) q.appendChild(el('div', 'ss-m', '⏱ Em nói ' + mmss(it.secs)));
            [['answer', 'Em đã nói', 'ss-say'], ['feedback', 'Feedback của thầy', 'ss-fb'], ['upgrade', 'Câu nói nâng cấp', 'ss-up']].forEach(function(k){ if(String(it[k[0]] || '').trim()){ q.appendChild(el('div', 'ss-sm', k[1])); q.appendChild(el('div', k[2], String(it[k[0]]))); } });
            inn.appendChild(q); });
          if(String(x.overall || '').trim()){ inn.appendChild(el('div', 'ss-sm', 'Nhận xét chung')); inn.appendChild(el('div', 'ss-fb', String(x.overall))); }
          if(String(x.homework || '').trim()){ inn.appendChild(el('div', 'ss-sm', 'Việc cần làm trước buổi sau')); inn.appendChild(el('div', 'ss-up', String(x.homework))); }
          d.appendChild(inn); h.appendChild(d);
        });
      });
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { spses: all.length } })); }catch(e){}
      var wk = 1; document.querySelectorAll('section[id^="speaking"][data-week]').forEach(function(s){ var w = +s.dataset.week || 1; if(w <= (window.CLS_CUR_WEEK || 1)) wk = Math.max(wk, w); });
      try{ window.I8_FBPUSH && window.I8_FBPUSH('spses', all.map(function(x){ return { key: 'sps/' + x.id, path: 'books/' + me + '/spsess/' + x.id, stamp: String(x.sentAt || x.at), seen: String(x.seen || ''), week: wk, when: String(x.sentAt || x.at), label: 'Buổi Speaking', what: 'feedback' }; })); }catch(e){}
    }, function(){});
  }

  window.CLS_AUTH.then(function(a){ if(!a.db) return; if(a.isOwner || a.isEditor) teacher(a); else if(a.myId) student(a); });
})();
