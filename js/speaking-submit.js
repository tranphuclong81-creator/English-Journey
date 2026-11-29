
/* ---------- Speaking: nộp file ghi âm vào thư mục Drive của thầy, xem nhận xét ---------- */
(function(){
  var secs = Array.prototype.slice.call(document.querySelectorAll('section[id^="speaking"][data-week]'));
  if(!secs.length) return;
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }

  var units = secs.map(function(sec){
    var wk = +sec.dataset.week || 1;
    var box = el('div', 'sp-fb'); box.hidden = true; box.dataset.fbk = 'speak/w' + wk;
    var drive = sec.querySelector('.sp-drive'); sec.insertBefore(box, drive ? drive.nextSibling : null);
    return { sec: sec, wk: wk, fn: sec.querySelector('.sp-fname'), box: box, btn: sec.querySelector('.sp-done'), st: sec.querySelector('.sp-done-st'), last: null };
  });

  // điền sẵn tên em vào gợi ý đặt tên file
  function fill(){
    var n = String(window.I8_MYNAME || '').trim(); if(!n) return;
    units.forEach(function(u){ if(u.fn) u.fn.textContent = n + ' - Tuần ' + u.wk + ' - Part ' + (u.sec.dataset.part || 2); });
  }
  fill(); window.addEventListener('i8:name', fill);

  function paint(u){
    if(!u.btn) return;
    u.btn.textContent = u.last ? '🔁 Em nộp lại bài mới' : '✅ Em đã nộp xong';
    u.btn.classList.toggle('again', !!u.last);
    if(u.last){ u.st.textContent = 'Đã báo thầy ' + fmtWhen(u.last) + '. Thầy nghe xong sẽ có thông báo nhận xét cho em!'; u.st.className = 'sb-status sp-done-st good'; }
  }

  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.myId){ units.forEach(function(u){ if(u.st) u.st.textContent = 'Em mở trang bằng tài khoản thầy đã mời thì mới báo thầy được nhé.'; }); return; }
    var db = a.db, me = a.myId;
    if(a.canWrite !== false) units.forEach(function(u){
      if(!u.btn) return;
      var ref = db.collection('books/' + me + '/spsub').doc('w' + u.wk);
      u.btn.disabled = false;
      u.btn.addEventListener('click', function(){
        if(u.last && u.btn.dataset.arm !== '1'){ u.btn.dataset.arm = '1'; u.btn.textContent = 'Em nộp file mới? Bấm lần nữa'; setTimeout(function(){ u.btn.dataset.arm = ''; paint(u); }, 4000); return; }
        u.btn.dataset.arm = ''; u.btn.disabled = true; u.st.textContent = 'Đang báo thầy…'; u.st.className = 'sb-status sp-done-st';
        ref.set({ week: u.wk, at: new Date().toISOString() }).then(function(){ u.btn.disabled = false; },
          function(){ u.btn.disabled = false; u.st.textContent = 'Chưa báo được, em thử lại sau ít phút nhé.'; u.st.className = 'sb-status sp-done-st warn'; });
      });
    });
    db.collection('books/' + me + '/spsub').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { speaks: snap.docs.length } })); }catch(e){}
      units.forEach(function(u){ u.last = null; });
      snap.docs.forEach(function(d){ var x = d.data() || {}; units.forEach(function(u){ if((+x.week || 1) === u.wk && x.at && !u.last) u.last = String(x.at); }); });
      units.forEach(paint);
    }, function(){});
    if(a.isOwner) return;
    // nhận xét bài nói của thầy (mỗi tuần một bản)
    db.collection('books/' + me + '/spfb').orderBy('at', 'desc').limit(30).onSnapshot(function(snap){
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { spfb: snap.docs.length } })); }catch(e){}
      var all = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, band: String(x.band || '').slice(0, 6),
        comment: String(x.comment || '').slice(0, 6000), at: String(x.at || ''), link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' }; });
      units.forEach(function(u){
        var fb = all.filter(function(x){ return x.week === u.wk; })[0], box = u.box;
        box.textContent = ''; box.hidden = !fb;
        if(!fb) return;
        box.appendChild(el('div', 'fb-k', 'Nhận xét bài nói của thầy · ' + fmtWhen(fb.at)));
        if(fb.band) box.appendChild(el('div', 'fb-band', 'Band ' + fb.band));
        if(fb.comment) box.appendChild(el('div', 'fb-txt', fb.comment));
        if(fb.link){ var l = el('a', 'wr-fixlink', '🎧 Mở phần thầy chữa'); l.href = fb.link; l.target = '_blank'; l.rel = 'noopener'; box.appendChild(l); }
      });
      try{ window.I8_FBPUSH && window.I8_FBPUSH('speak', all.map(function(x){
        return { key: 'speak/w' + x.week, path: 'books/' + me + '/spfb/' + x.id, stamp: x.at, seen: x.seen, week: x.week, when: x.at,
                 label: 'Speaking Part 2 · Tuần ' + x.week, what: x.band ? 'Band ' + x.band : 'nhận xét' };
      })); }catch(e){}
    }, function(){});
  });
})();
