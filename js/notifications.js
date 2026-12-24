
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
  bell.setAttribute('aria-label', 'Bài thầy đã chữa');
  bell.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z"/></svg>';
  var badge = el('span', 'fb-badge'); badge.hidden = true; bell.appendChild(badge);
  var panel = el('div', 'fb-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Bài thầy đã chữa');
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
    var hd = el('div', 'fb-ph'); hd.appendChild(el('b', null, isOwner ? 'Bài mới nộp' : 'Bài thầy đã chữa'));
    var nu = unseen();
    if(nu.length){
      var allb = el('button', 'fb-all', 'Đánh dấu đã xem hết'); allb.type = 'button';
      allb.addEventListener('click', function(){ unseen().forEach(markSeen); });
      hd.appendChild(allb);
    }
    panel.appendChild(hd);
    var items = all().slice(0, 12);
    if(!items.length){ panel.appendChild(el('p', 'fb-empty', isOwner ? 'Không có bài nào đang chờ thầy.' : 'Chưa có bài nào được chữa. Nộp bài xong, thầy chữa là em thấy ở đây.')); return; }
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
    bell.setAttribute('aria-label', isOwner ? 'Bài mới nộp' : 'Bài thầy đã chữa');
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
