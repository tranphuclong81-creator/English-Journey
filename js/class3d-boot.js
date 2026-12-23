/* ---------- Giao tiếp 3D: nút mở phòng + nối phòng 3D với dữ liệu thật của lớp ---------- */
(function(){
  var tabs = document.querySelector('.tabs:not(.fd-tabs):not(.gt-tabs)'), room = document.getElementById('tabRoom'); if(!tabs || document.getElementById('tab3D')) return;
  var a = document.createElement('a'); a.className = 'tab'; a.id = 'tab3D'; a.href = '#room'; a.setAttribute('role', 'button');
  a.innerHTML = '<svg class="ti" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg><span>Giao tiếp 3D</span>';
  if(room && room.parentNode) room.parentNode.insertBefore(a, room.nextSibling); else tabs.appendChild(a);
  var base = (document.currentScript && document.currentScript.src || 'js/class3d-boot.js').replace(/class3d-boot\.js.*$/, '');
  function load(src){ return new Promise(function(ok, no){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ s.remove(); no(new Error('tải ' + src)); }; document.head.appendChild(s); }); }
  function pad(n){ return String(n).padStart(2, '0'); }
  function monday(d, n){ d = new Date(d); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7 + (n || 0) * 7); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function wait(f, ms){ return new Promise(function(ok){ var t0 = Date.now(); (function go(){ if(f() || Date.now() - t0 > ms) return ok(); setTimeout(go, 200); })(); }); }
  /* giờ học lấy từ sổ giờ của lớp; XP tuần của mỗi em thuộc về tuần ghi trong xd */
  function players(){
    var L = []; try{ L = window.I8_HALL_DATA.players(); }catch(e){}
    return L.map(function(p){
      var xp = {}; if(/^\d{4}-\d\d-\d\d$/.test(p.xd || '')){ var d = new Date(p.xd + 'T12:00:00'); xp[monday(d)] = +p.xw || 0; xp[monday(d, -1)] = +p.xl || 0; }
      var h = 0; String(p.id).split('').forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; });
      return { id: p.id, name: p.name, dm: p.dm || {}, xp: xp, ou: p.ou, hc: p.hc, mine: p.mine, tone: h % 3, hair: (h >> 3) % 4, hcol: (h >> 6) % 3 };
    });
  }
  var focus = {
    state: function(){ return window.I8_FOCUS ? I8_FOCUS.state() : { running: false, left: 0, min: 25 }; },
    start: function(m){ if(window.I8_FOCUS) I8_FOCUS.start(m); }, pause: function(){ if(window.I8_FOCUS) I8_FOCUS.pause(); },
    week: function(){ var s = 0, dm = window.I8_FOCUS ? I8_FOCUS.days() : {}, d = new Date(monday(new Date()) + 'T12:00:00'); for(var i = 0; i < 7; i++){ s += +dm[d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())] || 0; d.setDate(d.getDate() + 1); } return s; }
  };
  var inst = null, busy = false, label = a.querySelector('span');
  function close(){ if(inst) inst.hide(); document.documentElement.classList.remove('c3d-on'); a.focus(); }
  function open(){
    document.body.classList.remove('dsb-open');
    if(inst){ document.documentElement.classList.add('c3d-on'); inst.show(); return; }
    if(busy) return; busy = true; label.textContent = 'Đang mở…';
    var use = function(n){ return window.claude && claude.use ? Promise.race([Promise.resolve(claude.use(n)).catch(function(){ return null; }), new Promise(function(r){ setTimeout(r, 6000, null); })]) : Promise.resolve(null); };
    if(!document.getElementById('c3dFont')){ var l = document.createElement('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
    Promise.all([ window.THREE ? 0 : load('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'), window.C3D ? 0 : load(base + 'class3d.js'), window.CLS_AUTH || Promise.resolve({}), use('room'), wait(function(){ return window.I8_OUTFIT && I8_OUTFIT.ready && I8_OUTFIT.ready(); }, 6000) ]).then(function(r){
      var au = r[2] || {}, own = !!au.isOwner, O = window.I8_OUTFIT, mine = players().filter(function(p){ return p.mine; })[0], name = String(window.I8_MYNAME || '').trim() || (own ? 'Thầy Long' : mine && mine.name) || 'Em';
      document.documentElement.classList.add('c3d-on');
      inst = window.C3D.open({ keep: true, me: { id: au.myId || '', name: name, owner: own }, owned: function(id){ return O && O.owned ? O.owned(id) : id < 3; }, worn: own ? O.ownWorn() : O ? O.worn() : 0, hood: O ? O.hood() : 0, players: players, focus: focus, db: au.db, room: r[3], onExit: close });
    }).catch(function(e){ console.warn(e); alertBox('Chưa mở được phòng 3D. Em kiểm tra mạng rồi bấm lại nhé.'); }).then(function(){ busy = false; label.textContent = 'Giao tiếp 3D'; });
  }
  function alertBox(t){ var b = document.createElement('div'); b.setAttribute('role', 'alert'); b.textContent = t; b.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#8f1d2c;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:14px;z-index:99999;max-width:90vw'; document.body.appendChild(b); setTimeout(function(){ b.remove(); }, 5000); }
  var st = document.createElement('style'); st.textContent = 'html.c3d-on{overflow:hidden}html.c3d-on body>*:not(#c3dHost){visibility:hidden!important}'; document.head.appendChild(st);
  a.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); open(); });
})();
