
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
