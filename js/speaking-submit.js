/* ---------- Speaking của tuần: học sinh tự luyện, không nộp bài ----------
   Từ 24/12/2026: đọc đề, đồng hồ đếm 1 phút chuẩn bị rồi 2 phút nói, tự soát theo bốn ý. Bấm "Em luyện xong rồi" thì ghi books/<em>/spsub/w<tuần> = { week, at, self: true, sec }
   chỉ để tính tiến độ và huy hiệu. Nhận xét bài nói của Thầy từ trước (spfb) vẫn hiện ở dưới. */
(function(){
  var secs = [].slice.call(document.querySelectorAll('section[id^="speaking"][data-week]')); if(!secs.length) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }
  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + p2(s % 60); }
  function ding(){ try{ window.I8_SND && I8_SND.sfx('coin'); }catch(e){} }
  var PREP = 60, TALK = 120, CHECK = ['Em nói liền ít nhất 2 phút.', 'Em trả lời đủ các gạch đầu dòng của đề.', 'Em dùng được ít nhất 3 cụm từ gợi ý.', 'Em nghe lại bản ghi âm và tìm ra 1 chỗ cần sửa.'];
  var db = null, me = '', canW = false;

  var css = el('style'); css.textContent =
    '.sf{margin-top:16px;padding:16px;border-radius:16px;background:var(--surface-2);border:1.5px solid var(--line)}.sf-h{font-weight:800;font-size:18px;margin:0 0 10px}.sf-c{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:14px 16px;border-radius:14px;background:var(--surface);border:1px solid var(--line)}.sf-n{font-size:46px;line-height:1;font-weight:800;font-variant-numeric:tabular-nums;min-width:112px;color:var(--ink)}.sf.prep .sf-n{color:var(--plate)}.sf.talk .sf-n{color:var(--primary)}.sf.talk.full .sf-n{color:var(--good)}' +
    '.sf-s{flex:1 1 200px;min-width:0;font-size:16.5px;line-height:1.45}.sf-c button,.sf-e{font:inherit;font-weight:700;font-size:16px;min-height:46px;padding:10px 20px;border-radius:12px;border:0;cursor:pointer}.sf-go{background:var(--primary);color:var(--on-primary)}.sf-x{background:none;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}.sf-l{list-style:none;margin:14px 0;padding:0;display:grid;gap:8px}.sf-l label{display:flex;gap:10px;align-items:flex-start;font-size:16.5px;line-height:1.45;cursor:pointer}.sf-l input{flex:none;width:22px;height:22px;margin:1px 0 0;accent-color:var(--primary)}' +
    '.sf-b{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.sf-e{background:var(--accent);color:var(--accent-ink)}.sf-e:disabled{opacity:.5;cursor:default}.sf button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.sf-st{font-size:14.5px;color:var(--ink-muted)}.sf-st.good{color:var(--good);font-weight:700}.sf-st.warn{color:var(--warn);font-weight:700}@media(max-width:560px){.sf-c button,.sf-e{width:100%}}';
  document.head.appendChild(css);

  var units = secs.map(function(sec){
    var u = { wk: +sec.dataset.week || 1, last: '', st: 'idle', t0: 0, sec: 0, iv: 0, best: 0 }, host = sec.querySelector('.sp-self'); if(!host){ host = el('div', 'sp-self'); sec.appendChild(host); }
    u.box = el('div', 'sp-fb'); u.box.hidden = true; u.box.dataset.fbk = 'speak/w' + u.wk; host.parentNode.insertBefore(u.box, host.nextSibling);
    var f = u.f = el('div', 'sf'), c = el('div', 'sf-c'), l = el('ul', 'sf-l'), b = el('div', 'sf-b'); u.n = el('div', 'sf-n', mmss(PREP)); u.s = el('div', 'sf-s'); u.go = el('button', 'sf-go'); u.x = el('button', 'sf-x', 'Dừng'); u.go.type = u.x.type = 'button'; u.n.setAttribute('role', 'timer'); u.s.setAttribute('aria-live', 'polite');
    c.append(u.n, u.s, u.go, u.x); u.ck = CHECK.map(function(t){ var li = el('li'), lb = el('label'), i = el('input'); i.type = 'checkbox'; lb.append(i, el('span', null, t)); li.appendChild(lb); l.appendChild(li); return i; });
    u.e = el('button', 'sf-e', 'Em luyện xong rồi'); u.e.type = 'button'; u.e.disabled = true; u.m = el('span', 'sf-st'); u.m.setAttribute('aria-live', 'polite'); b.append(u.e, u.m); f.append(el('div', 'sf-h', 'Tự luyện'), c, l, b); host.textContent = ''; host.appendChild(f);
    u.go.addEventListener('click', function(){ if(u.st === 'prep') talk(u); else prep(u); }); u.x.addEventListener('click', function(){ stop(u); }); u.e.addEventListener('click', function(){ done(u); }); u.ck.forEach(function(i){ i.addEventListener('change', function(){ able(u); }); }); view(u); return u;
  });
  /* đồng hồ: chưa bắt đầu → chuẩn bị 1 phút → nói (đếm lên, đủ 2 phút thì đổi màu) → xong */
  function view(u){
    var s = u.st; u.f.className = 'sf ' + s + (s === 'talk' && u.sec >= TALK ? ' full' : ''); u.x.hidden = s !== 'talk'; u.go.hidden = s === 'talk';
    u.n.textContent = s === 'idle' ? mmss(PREP) : s === 'prep' ? mmss(PREP - u.sec) : mmss(u.sec);
    var t = s === 'idle' ? '1 phút chuẩn bị: ghi nhanh 3 đến 4 ý ra giấy, đừng viết cả câu.' : s === 'prep' ? 'Đang chuẩn bị. Hết giờ là đồng hồ tự chuyển sang phần nói.' : s === 'talk' ? u.sec < TALK ? 'Nói đi em, nói liền tới 2 phút.' : 'Đủ 2 phút rồi! Em nói nốt ý rồi bấm Dừng.' : u.best >= TALK ? 'Em đã nói liền trên 2 phút. Giờ nghe lại bản ghi và tự soát nhé.' : 'Em chưa nói đủ 2 phút. Thử lại lần nữa, thêm ví dụ và cảm xúc cho dài hơn nhé.'; if(u.s.textContent !== t) u.s.textContent = t;
    var g = s === 'idle' ? 'Bắt đầu' : s === 'prep' ? 'Nói luôn' : 'Luyện lại'; if(u.go.textContent !== g) u.go.textContent = g;
  }
  function run(u, f){ clearInterval(u.iv); u.t0 = performance.now(); u.sec = 0; u.iv = setInterval(function(){ u.sec = (performance.now() - u.t0) / 1000; f(); view(u); }, 250); }
  function prep(u){ units.forEach(function(x){ if(x !== u && x.iv) stop(x); }); u.st = 'prep'; run(u, function(){ if(u.sec >= PREP) talk(u); }); view(u); }
  function talk(u){ ding(); var rang = 0; u.st = 'talk'; run(u, function(){ if(u.sec >= TALK && !rang){ rang = 1; ding(); u.ck[0].checked = true; } if(u.sec > 600) stop(u); }); view(u); }
  function stop(u){ clearInterval(u.iv); u.iv = 0; if(u.st === 'talk'){ u.best = Math.max(u.best, u.sec); u.said = u.sec; u.st = 'end'; } else u.st = 'idle'; able(u); view(u); }
  /* đã nói thử một lượt, hoặc đã tự soát đủ bốn ý, thì mới báo xong được */
  function able(u){ u.e.disabled = !canW || !(u.best >= 45 || u.ck.every(function(i){ return i.checked; })); }
  function paint(u){ if(u.last && !u.m.dataset.busy){ u.m.textContent = 'Em đã luyện ' + fmtWhen(u.last); u.m.className = 'sf-st good'; } }
  function done(u){
    u.e.disabled = true; u.m.dataset.busy = '1'; u.m.textContent = 'Đang lưu…'; u.m.className = 'sf-st';
    db.collection('books/' + me + '/spsub').doc('w' + u.wk).set({ week: u.wk, at: new Date().toISOString(), self: true, sec: Math.round(u.best || 0) }).then(function(){ delete u.m.dataset.busy; u.m.textContent = 'Giỏi lắm! Đã tính vào tiến độ tuần ' + u.wk + '.'; u.m.className = 'sf-st good'; u.ck.forEach(function(i){ i.checked = false; }); u.best = 0; able(u); ding(); }, function(){ delete u.m.dataset.busy; u.m.textContent = 'Chưa lưu được, em bấm lại nhé.'; u.m.className = 'sf-st warn'; able(u); });
  }

  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId){ units.forEach(function(u){ u.m.textContent = 'Em mở trang bằng tài khoản thầy đã mời thì tiến độ mới được lưu.'; }); return; }
    db = a.db; me = a.myId; canW = a.canWrite !== false && !a.isOwner; units.forEach(able); if(a.isOwner){ units.forEach(function(u){ u.e.hidden = true; }); return; }
    db.collection('books/' + me + '/spsub').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { speaks: snap.docs.length } })); }catch(e){}
      units.forEach(function(u){ u.last = ''; }); snap.docs.forEach(function(d){ var x = d.data() || {}; units.forEach(function(u){ if((+x.week || 1) === u.wk && x.at && !u.last) u.last = String(x.at); }); }); units.forEach(paint);
    }, function(){});
    /* nhận xét bài nói Thầy đã gửi trước đây (mỗi tuần một bản) */
    db.collection('books/' + me + '/spfb').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { spfb: snap.docs.length } })); }catch(e){}
      var all = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), at: String(x.at || ''), link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' }; });
      units.forEach(function(u){
        var fb = all.filter(function(x){ return x.week === u.wk; })[0], box = u.box; box.textContent = ''; box.hidden = !fb; if(!fb) return;
        box.appendChild(el('div', 'fb-k', 'Nhận xét bài nói của thầy · ' + fmtWhen(fb.at))); if(fb.band) box.appendChild(el('div', 'fb-band', 'Band ' + fb.band)); if(fb.comment) box.appendChild(el('div', 'fb-txt', fb.comment));
        if(fb.link){ var l = el('a', 'wr-fixlink', '🎧 Mở phần thầy chữa'); l.href = fb.link; l.target = '_blank'; l.rel = 'noopener'; box.appendChild(l); }
      });
      try{ window.I8_FBPUSH && window.I8_FBPUSH('speak', all.map(function(x){ return { key: 'speak/w' + x.week, path: 'books/' + me + '/spfb/' + x.id, stamp: x.at, seen: x.seen, week: x.week, when: x.at, label: 'Speaking Part 2 · Tuần ' + x.week, what: x.band ? 'Band ' + x.band : 'nhận xét' }; })); }catch(e){}
    }, function(){});
  });
})();
