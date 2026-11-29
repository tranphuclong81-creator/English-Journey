
/* ---------- Bút tô vàng trên bài đọc + câu hỏi + đáp án; tự giữ bài đang làm dở ---------- */
(function(){
  var SKIP = 'button, script, style, textarea, select, option, [id^="res-"], .hl-bar, .hl-pop';
  var conts = [];
  document.querySelectorAll('section.card').forEach(function(sec){
    if(!sec.id) return;
    sec.querySelectorAll('.passage').forEach(function(c, i){ c.dataset.hlKey = sec.id + ':p' + i; conts.push(c); });
    sec.querySelectorAll('.pane-q').forEach(function(c, i){ c.dataset.hlKey = sec.id + ':q' + i; conts.push(c); });
  });
  if(!conts.length) return;
  // chữ nằm thẳng trong khung flex/grid (vd. nhãn đáp án): bọc vào span trước, để tô vàng không tách chữ thành nhiều ô làm nhảy chữ
  conts.forEach(function(c){
    c.querySelectorAll('*').forEach(function(e){
      if(e.closest(SKIP)) return;
      var d = getComputedStyle(e).display;
      if(!/flex|grid/.test(d)) return;
      Array.prototype.slice.call(e.childNodes).forEach(function(n){
        if(n.nodeType === 3 && /\S/.test(n.data)){ var sp = document.createElement('span'); sp.className = 'hl-tx'; e.insertBefore(sp, n); sp.appendChild(n); }
      });
    });
  });

  function load(k){ try{ var a = JSON.parse(localStorage.getItem('i8-hl-' + k) || '[]'); return Array.isArray(a) ? a.filter(function(r){ return Array.isArray(r) && r[1] > r[0]; }) : []; }catch(e){ return []; } }
  function save(k, a){ try{ localStorage.setItem('i8-hl-' + k, JSON.stringify(a)); }catch(e){} }
  function texts(c){
    var out = [], w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, { acceptNode: function(t){
      var p = t.parentElement;
      return (p && p.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }});
    var n; while((n = w.nextNode())) out.push(n);
    return out;
  }
  function offsetOf(c, node, off){
    var pt = document.createRange();
    try{ pt.setStart(node, off); }catch(e){ return 0; }
    var acc = 0, ts = texts(c);
    for(var i=0;i<ts.length;i++){
      var t = ts[i];
      if(t === node) return acc + off;
      if(pt.comparePoint(t, 0) >= 0) return acc;
      acc += t.length;
    }
    return acc;
  }
  function unwrapAll(c){
    c.querySelectorAll('mark.hlm').forEach(function(m){
      var p = m.parentNode;
      while(m.firstChild) p.insertBefore(m.firstChild, m);
      p.removeChild(m);
      p.normalize();
    });
  }
  function paint(c){
    unwrapAll(c);
    var ranges = load(c.dataset.hlKey);
    if(!ranges.length) return;
    var ts = texts(c), acc = 0, jobs = [];
    ts.forEach(function(t){
      var s0 = acc, e0 = acc + t.length;
      ranges.forEach(function(r, ri){
        var s = Math.max(r[0], s0), e = Math.min(r[1], e0);
        if(e > s && /\S/.test(t.data.slice(s - s0, e - s0))) jobs.push({ t: t, s: s - s0, e: e - s0, ri: ri });
      });
      acc = e0;
    });
    // wrap from the end of each node so earlier offsets stay valid
    jobs.sort(function(a, b){ return a.t === b.t ? b.s - a.s : 0; });
    jobs.forEach(function(j){
      var t = j.t;
      if(!t.parentNode) return;
      if(j.e < t.length) t.splitText(j.e);
      var mid = j.s > 0 ? t.splitText(j.s) : t;
      var m = document.createElement('mark');
      m.className = 'hlm'; m.dataset.ri = j.ri; m.title = 'Bấm để bỏ tô';
      mid.parentNode.insertBefore(m, mid); m.appendChild(mid);
    });
  }
  function merge(a){
    a.sort(function(x, y){ return x[0] - y[0]; });
    var out = [];
    a.forEach(function(r){ var l = out[out.length-1]; if(l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else out.push([r[0], r[1]]); });
    return out;
  }
  conts.forEach(paint);

  /* --- thanh công cụ trên mỗi bài đọc --- */
  var pen = false;
  try{ pen = localStorage.getItem('i8-hl-pen') === '1'; }catch(e){}
  var penBtns = [];
  function syncPen(){ penBtns.forEach(function(b){ b.setAttribute('aria-pressed', pen ? 'true' : 'false'); b.textContent = pen ? 'Bút tô vàng: Bật' : 'Bút tô vàng: Tắt'; }); }
  document.querySelectorAll('section.card').forEach(function(sec){
    var split = sec.querySelector('.split');
    if(!split || !sec.querySelector('.passage')) return;
    var bar = document.createElement('div'); bar.className = 'hl-bar';
    var b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'hl-pen';
    b1.addEventListener('click', function(){ pen = !pen; try{ localStorage.setItem('i8-hl-pen', pen ? '1' : '0'); }catch(e){} syncPen(); });
    penBtns.push(b1);
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'hl-clear'; b2.textContent = 'Xoá tô vàng';
    b2.addEventListener('click', function(){
      if(b2.dataset.arm !== '1'){ b2.dataset.arm = '1'; b2.textContent = 'Bấm lần nữa để xoá hết'; setTimeout(function(){ b2.dataset.arm = ''; b2.textContent = 'Xoá tô vàng'; }, 3000); return; }
      b2.dataset.arm = ''; b2.textContent = 'Xoá tô vàng';
      sec.querySelectorAll('[data-hl-key]').forEach(function(c){ save(c.dataset.hlKey, []); paint(c); });
    });
    var tip = document.createElement('span'); tip.className = 'hl-tip';
    tip.textContent = 'Bôi đen chữ để tô vàng.';
    bar.appendChild(b1); bar.appendChild(b2); bar.appendChild(tip);
    split.parentNode.insertBefore(bar, split);
  });
  syncPen();

  /* --- nút nổi khi bôi đen / bấm vào chỗ đã tô --- */
  var pop = document.createElement('div'); pop.className = 'hl-pop'; pop.hidden = true;
  var popBtn = document.createElement('button'); popBtn.type = 'button';
  pop.appendChild(popBtn); document.body.appendChild(pop);
  var pending = null;   // {c, s, e} to add, or {c, ri} to remove
  pop.addEventListener('mousedown', function(ev){ ev.preventDefault(); });
  function showPop(rect, label){
    popBtn.textContent = label; pop.hidden = false;
    var x = rect.left + rect.width/2 + window.scrollX, y = rect.top + window.scrollY - 44;
    if(rect.top < 60) y = rect.bottom + window.scrollY + 8;
    pop.style.left = Math.max(8 + window.scrollX, Math.min(x - 50, window.scrollX + document.documentElement.clientWidth - 120)) + 'px';
    pop.style.top = y + 'px';
  }
  function hidePop(){ pop.hidden = true; pending = null; }
  function contOf(n){ var e = n && (n.nodeType === 1 ? n : n.parentElement); return e ? e.closest('[data-hl-key]') : null; }
  function addRange(c, s, e){
    var a = load(c.dataset.hlKey); a.push([s, e]); save(c.dataset.hlKey, merge(a)); paint(c);
  }
  function fromSelection(){
    var sel = window.getSelection();
    if(!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var r = sel.getRangeAt(0), c = contOf(r.startContainer);
    if(!c || contOf(r.endContainer) !== c) return null;
    var s = offsetOf(c, r.startContainer, r.startOffset), e = offsetOf(c, r.endContainer, r.endOffset);
    if(e <= s) return null;
    return { c: c, s: s, e: e, rect: r.getBoundingClientRect() };
  }
  function onSelectEnd(){
    setTimeout(function(){
      var x = fromSelection();
      if(!x){ if(pending && pending.s != null) hidePop(); return; }
      if(pen){ addRange(x.c, x.s, x.e); try{ window.getSelection().removeAllRanges(); }catch(e){} hidePop(); return; }
      pending = { c: x.c, s: x.s, e: x.e };
      showPop(x.rect, 'Tô vàng');
    }, 10);
  }
  document.addEventListener('mouseup', function(ev){ if(!pop.contains(ev.target)) onSelectEnd(); });
  document.addEventListener('touchend', function(ev){ if(!pop.contains(ev.target)) setTimeout(onSelectEnd, 250); });
  document.addEventListener('keyup', function(ev){ if(ev.shiftKey) onSelectEnd(); });
  document.addEventListener('mousedown', function(ev){ if(!pop.contains(ev.target)) hidePop(); });
  window.addEventListener('scroll', function(){ if(!pop.hidden && pending && pending.ri != null) hidePop(); }, { passive: true });

  document.addEventListener('click', function(ev){
    var m = ev.target.closest && ev.target.closest('mark.hlm');
    if(!m) return;
    var sel = window.getSelection();
    if(sel && !sel.isCollapsed) return;
    // chữ tô vàng nằm trong một lựa chọn đáp án: vẫn để em chọn/đổi đáp án như bình thường
    var c = m.closest('[data-hl-key]');
    pending = { c: c, ri: +m.dataset.ri };
    showPop(m.getBoundingClientRect(), 'Bỏ tô');
  });
  popBtn.addEventListener('click', function(){
    if(!pending) return;
    if(pending.ri != null){
      var a = load(pending.c.dataset.hlKey); a.splice(pending.ri, 1); save(pending.c.dataset.hlKey, a); paint(pending.c);
    } else {
      addRange(pending.c, pending.s, pending.e);
      try{ window.getSelection().removeAllRanges(); }catch(e){}
    }
    hidePop();
  });

  /* --- tự giữ đáp án Reading và ô ghi từ đang làm dở --- */
  function keep(scope, key){
    var els = Array.prototype.slice.call(scope.querySelectorAll('input:not([type=file]):not([type=search]), textarea:not([readonly]), select'));
    var K = 'i8-keep-' + key;
    try{
      var saved = JSON.parse(localStorage.getItem(K) || 'null');
      if(Array.isArray(saved) && saved.length === els.length){
        els.forEach(function(x, i){
          if(x.type === 'radio' || x.type === 'checkbox') x.checked = !!saved[i];
          else if(typeof saved[i] === 'string') x.value = saved[i];
        });
        scope.querySelectorAll('.pick2').forEach(function(g){ g.dispatchEvent(new Event('change', { bubbles: true })); });
      }
    }catch(e){}
    function store(){
      try{ localStorage.setItem(K, JSON.stringify(els.map(function(x){ return (x.type === 'radio' || x.type === 'checkbox') ? x.checked : x.value; }))); }catch(e){}
    }
    scope.addEventListener('input', store);
    scope.addEventListener('change', store);
    scope.addEventListener('reset', function(){ setTimeout(store, 0); });
  }
  document.querySelectorAll('.pane-q[id]').forEach(function(s){ keep(s, s.id); });
  document.querySelectorAll('.wc-form').forEach(function(f, i){ keep(f, 'wc' + i); });
})();
