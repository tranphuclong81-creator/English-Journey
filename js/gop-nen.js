/* Gộp 3 tệp nhỏ thành một (26/12/2026): study-together, theme-toggle, skin-viking9. Mỗi phần bọc riêng: phần nào hỏng thì các phần sau vẫn chạy. */

/* ===== study-together ===== */
try{

/* ---------- Học cùng nhau: lời mời học cùng + bảng tin của thầy + thử thách tuần của cả lớp ---------- */
(function(){
  var card = document.getElementById('rmBoard'); if(!card || !window.CLS_AUTH) return;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmt(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  var me = null, handled = {};
  try{ handled = JSON.parse(sessionStorage.getItem('i8-inv') || '{}') || {}; }catch(e){}

  /* ---- bảng tin ---- */
  function weekStart(){ var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
  function draw(){
    var K = window.I8_NOTICE_KINDS || {}, list = (window.I8_NOTICES || []).slice(0, 5), box = document.getElementById('bdList'), ch = document.getElementById('bdCh');
    box.textContent = '';
    list.forEach(function(m){
      var k = K[m.kind] || ['📣', 'Thầy nhắn'], it = el('div', 'bd-it'), b = el('div');
      it.appendChild(el('div', 'bi', k[0])); b.appendChild(el('div', 'bk', k[1])); b.appendChild(el('div', 'bt', m.text)); b.appendChild(el('div', 'bm', fmt(m.at))); it.appendChild(b); box.appendChild(it);
    });
    // thử thách tuần: tin 'challenge' mới nhất trong tuần này; tiến độ = tổng phút Focus tuần này của cả lớp
    var c = (window.I8_NOTICES || []).filter(function(m){ return m.kind === 'challenge' && m.goal > 0 && Date.parse(m.at) >= weekStart(); })[0];
    if(c && window.I8_ROOMLIST){
      var mins = Math.round(window.I8_ROOMLIST().reduce(function(a, x){ return a + (x.w || 0); }, 0) / 60), pct = Math.min(100, Math.round(mins / c.goal * 100));
      ch.hidden = false; ch.textContent = '';
      ch.appendChild(el('b', null, '🏁 Thử thách tuần: cả lớp cùng đạt ' + c.goal + ' phút Focus'));
      var bar = el('div', 'cb'), f = el('i'); f.style.width = pct + '%'; bar.appendChild(f); ch.appendChild(bar);
      ch.appendChild(el('small', null, mins + '/' + c.goal + ' phút' + (mins >= c.goal ? ' · Cả lớp đã hoàn thành, giỏi lắm! 🎉' : ' · mỗi phút của em đều góp vào')));
    } else ch.hidden = true;
    card.hidden = !list.length && ch.hidden;
  }
  window.addEventListener('i8:notices', draw);

  /* ---- lời mời học cùng ---- */
  function toastJoin(from, name){
    var t = el('div', 'qs-toast'); t.setAttribute('role', 'status'); t.appendChild(el('b', null, '👋'));
    t.appendChild(document.createTextNode(' ' + name + ' mời em học cùng'));
    var j = el('button', 'qs-join', 'Tham gia'); j.type = 'button';
    j.addEventListener('click', function(){ t.remove(); try{ window.I8_ROOMJOIN(from); }catch(e){} });
    t.appendChild(j); document.body.appendChild(t); try{ window.I8_SND && I8_SND.sfx('invite'); }catch(e){}
    setTimeout(function(){ t.classList.add('out'); }, 12000); setTimeout(function(){ t.remove(); }, 12600);
  }
  function scan(){
    if(!window.I8_ROOMLIST || !me) return;
    var now = Date.now();
    window.I8_ROOMLIST().forEach(function(x){
      if(x.mine || !x.inv || x.inv.to !== me || now - x.inv.t > 180000) return;
      var key = x.id + '_' + x.inv.t; if(handled[key]) return;
      handled[key] = 1; try{ sessionStorage.setItem('i8-inv', JSON.stringify(handled)); }catch(e){}
      toastJoin(x.id, x.name || 'Một bạn');
    });
    draw();
  }
  window.CLS_AUTH.then(function(a){
    if(!a || !a.db || !a.myId || a.isOwner) return;
    me = a.myId; setInterval(function(){ if(!document.hidden) scan(); }, 4000); scan();
  });
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== theme-toggle ===== */
try{

/* ---------- Nút đổi giao diện sáng / tối (lưu theo máy) ---------- */
(function(){
  var root = document.documentElement, KEY = 'i8-theme', mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function saved(){ try{ return localStorage.getItem(KEY) || ''; }catch(e){ return ''; } }
  function isDark(){ var t = saved(); return t ? t === 'dark' : !!(mq && mq.matches); }
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'theme-btn';
  document.body.appendChild(btn);
  function apply(){
    var t = saved(); if(t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    var dk = isDark(); root.classList.toggle('dk', dk);
    btn.innerHTML = dk ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.8v2.6M12 19.6v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M1.8 12h2.6M19.6 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9"/></svg>'
                       : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z"/></svg>';
    btn.setAttribute('aria-label', dk ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    btn.title = dk ? 'Giao diện sáng' : 'Giao diện tối';
  }
  btn.addEventListener('click', function(){ try{ localStorage.setItem(KEY, isDark() ? 'light' : 'dark'); }catch(e){} apply(); });
  if(mq && mq.addEventListener) mq.addEventListener('change', apply);
  apply();
})();
}catch(e){ setTimeout(function(){ throw e; }); }

/* ===== skin-viking9 ===== */
try{
/* Nút đổi skin (lưu theo máy): tắt -> Giáng sinh -> Chiến Binh Viking 9 -> tắt. Skin Giáng sinh có nhạc chào mừng. */
(function(){
  var KEY='i8-skin',MUTE='i8-xmas-mute',root=document.documentElement,ORDER=['','xmas'],DAY='i8-xmas-day';
  var LAB={'':'Đổi skin (đang tắt)',xmas:'Skin Giáng sinh (bấm để đổi)'},ICO={'':'🎨',xmas:'🎄'};
  function cur(){ try{ var v=localStorage.getItem(KEY); if(v===null||v==='viking9')return 'xmas'; return ORDER.indexOf(v)>0?v:''; }catch(e){ return ''; } }
  var btn=document.createElement('button'); btn.type='button'; btn.className='skin-btn';
  var mu=document.createElement('button'); mu.type='button'; mu.className='skin-btn skin-mute'; mu.style.top='114px';
  document.body.appendChild(btn); document.body.appendChild(mu);
  var au=null,started=false;
  function muted(){ try{ return localStorage.getItem(MUTE)==='1'; }catch(e){ return false; } }
  function today(){ var d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
  function playedToday(){ try{ return localStorage.getItem(DAY)===today(); }catch(e){ return false; } }
  function play(force){ if(cur()!=='xmas'||muted())return; if(!force&&playedToday())return; try{ localStorage.setItem(DAY,today()); }catch(e){}
    try{ if(!au){ au=new Audio('audio/xmas-bells.mp3'); au.volume=.55; au.loop=false; }
      var p=au.play(); if(p&&p.catch)p.catch(function(){}); started=true; }catch(e){} }
  function stop(){ try{ if(au){ au.pause(); au.currentTime=0; } }catch(e){} }
  function onFirst(){ if(started)return; play(); }
  ['pointerdown','keydown','touchstart'].forEach(function(ev){ window.addEventListener(ev,onFirst,{passive:true}); });
  function apply(){ var s=cur(); if(s) root.setAttribute('data-skin',s); else root.removeAttribute('data-skin');
    btn.textContent=ICO[s]; btn.title=LAB[s]; btn.setAttribute('aria-label',LAB[s]);
    mu.style.display=(s==='xmas')?'':'none'; mu.textContent=muted()?'🔇':'🔔'; mu.title=muted()?'Bật nhạc Giáng sinh':'Tắt nhạc Giáng sinh'; mu.setAttribute('aria-label',mu.title);
    if(s!=='xmas')stop(); }
  btn.addEventListener('click',function(){ var n=ORDER[(ORDER.indexOf(cur())+1)%ORDER.length]; try{ if(n)localStorage.setItem(KEY,n); else localStorage.setItem(KEY,'off'); }catch(e){} started=false; apply(); if(n==='xmas'){ started=true; play(true); } });
  mu.addEventListener('click',function(e){ e.stopPropagation(); try{ localStorage.setItem(MUTE,muted()?'0':'1'); }catch(x){} if(muted())stop(); else { started=true; play(true); } apply(); });
  apply();
})();
}catch(e){ setTimeout(function(){ throw e; }); }
