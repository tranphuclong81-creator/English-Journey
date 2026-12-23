/* ---------- Phòng học 3D: mở khi vào tab Phòng học, dùng dữ liệu thật của lớp ---------- */
(function(){
  var room = document.getElementById('tabRoom'), view = document.getElementById('viewRoom'); if(!room || !view) return;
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
      return { id: p.id, name: p.name, dm: p.dm || {}, xp: xp, ou: p.ou, hc: p.hc, mine: p.mine, av: window.I8_ISO && I8_ISO.av ? I8_ISO.av(p.lk) : null, tone: h % 3, hair: (h >> 3) % 4, hcol: (h >> 6) % 3 };
    });
  }
  var focus = {
    state: function(){ return window.I8_FOCUS ? I8_FOCUS.state() : { running: false, left: 0, min: 25 }; },
    start: function(m){ if(window.I8_FOCUS) I8_FOCUS.start(m); }, pause: function(){ if(window.I8_FOCUS) I8_FOCUS.pause(); },
    week: function(){ var s = 0, dm = window.I8_FOCUS ? I8_FOCUS.days() : {}, d = new Date(monday(new Date()) + 'T12:00:00'); for(var i = 0; i < 7; i++){ s += +dm[d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())] || 0; d.setDate(d.getDate() + 1); } return s; }
  };
  var inst = null, busy = false, O = null, own = false;
  /* cửa vào phòng ở trang Phòng học, thay cho khung phòng pixel */
  var door = document.createElement('button'); door.type = 'button'; door.className = 'c3d-door';
  door.innerHTML = '<img src="img/c3d-door.webp" alt=""><span><b>Phòng học 3D</b><i>Vào phòng</i></span>'; door.addEventListener('click', open);
  var iso = document.getElementById('rmIso'); if(iso){ iso.textContent = ''; iso.appendChild(door); } var dk = document.getElementById('rmDesks'); if(dk) dk.hidden = true;
  var wait0 = document.createElement('div'); wait0.className = 'c3d-wait'; wait0.hidden = true; wait0.setAttribute('role', 'status'); wait0.innerHTML = '<b>Phòng học 3D</b><span>Đang thắp đèn cây thông…</span>'; document.body.appendChild(wait0);
  function close(){ if(inst) inst.hide(); document.documentElement.classList.remove('c3d-on'); window.scrollTo(0, 0); door.focus({ preventScroll: true }); }
  function layer(){ return [].some.call(document.querySelectorAll('.fs-ov,.tv-ov'), function(x){ return !x.hidden; }); }
  function stage(z, id){ window.dispatchEvent(new CustomEvent('i8:stage', { detail: { zone: z, id: id } })); }
  function pet(){ try{ return window.I8_PET ? I8_PET.cur() | 0 : 0; }catch(e){ return 0; } }
  var low = -1; try{ low = +(localStorage.getItem('c3d-low') || -1); }catch(e){}
  /* bộ theo cấp: trên web luôn là bộ cao nhất, trong phòng em được mặc lại bộ cũ hơn */
  function worn(){ if(own) return O.ownWorn(); var w = O.worn(); return w <= 6 && low >= 0 && low < w && O.owned(low) ? low : w; }
  /* đổi đồ, mua đồ, đổi thú cưng ở web: nhân vật 3D đổi theo ngay */
  window.addEventListener('i8:outfit', function(){ setTimeout(function(){ if(inst && inst.sync && O) inst.sync({ skin: worn(), hood: O.hood(), pet: pet() }); }, 0); });
  function menu(){
    var m = [{ t: 'Cửa hàng', x: 1, f: function(){ stage('skin'); } }, { t: 'Thú cưng', x: 1, f: function(){ stage('pet'); } }, { t: 'Điểm danh', x: 1, f: function(){ stage('board'); } }];
    if(!own) m.push({ t: 'Thành tích', x: 1, f: function(){ if(window.I8_HALL) I8_HALL.open('wall'); } });
    m.push({ t: 'Video lớp', x: 1, f: function(){ if(window.I8_TV) I8_TV(); } });
    if(window.I8_SND && I8_SND.set) m.push({ t: 'Nhạc nền: ' + (I8_SND.prefs().music ? 'bật' : 'tắt'), f: function(b){ var on = !I8_SND.prefs().music; I8_SND.set('music', on); b.lastChild.textContent = 'Nhạc nền: ' + (on ? 'bật' : 'tắt'); } });
    return m;
  }
  function open(){
    document.body.classList.remove('dsb-open');
    if(location.hash !== '#room'){ location.hash = '#room'; return; }
    if(inst){ document.documentElement.classList.add('c3d-on'); inst.show(); return; }
    if(busy) return; busy = true; wait0.hidden = false;
    var use = function(n){ return window.claude && claude.use ? Promise.race([Promise.resolve(claude.use(n)).catch(function(){ return null; }), new Promise(function(r){ setTimeout(r, 6000, null); })]) : Promise.resolve(null); };
    if(!document.getElementById('c3dFont')){ var l = document.createElement('link'); l.id = 'c3dFont'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Patrick+Hand&display=swap'; document.head.appendChild(l); }
    Promise.all([ window.THREE ? 0 : load('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'), window.C3D ? 0 : load(base + 'class3d.js'), window.CLS_AUTH || Promise.resolve({}), use('room'), wait(function(){ return window.I8_OUTFIT && I8_OUTFIT.ready && I8_OUTFIT.ready(); }, 6000) ]).then(function(r){
      if(location.hash !== '#room') return; /* em đã sang trang khác trong lúc chờ */
      var au = r[2] || {}; own = !!au.isOwner; O = window.I8_OUTFIT; var mine = players().filter(function(p){ return p.mine; })[0], name = String(window.I8_MYNAME || '').trim() || (own ? 'Thầy Long' : mine && mine.name) || 'Em';
      document.documentElement.classList.add('c3d-on');
      inst = window.C3D.open({ keep: true, me: { id: au.myId || '', name: name, owner: own }, owned: function(id){ return O.owned(id); }, worn: worn(), hood: O.hood(), pet: pet(), av: mine && mine.av || (window.I8_ISO && I8_ISO.av ? I8_ISO.av(I8_ISO.look()) : null), onFace: function(a){ if(window.I8_ISO && I8_ISO.setAv) I8_ISO.setAv(a); },
        onAvatar: function(c, s){ if(!own) portrait(au, c, s); },
        duck: function(on){ if(window.I8_SND && I8_SND.duck) I8_SND.duck(on); },
        addWord: function(w){ if(!window.I8_ADDWORD) return 'err'; w.week = window.CLS_CUR_WEEK || 1; w.source = 'Phòng Food 3D'; return Promise.resolve(I8_ADDWORD(w)).catch(function(){ return 'err'; }); }, players: players, focus: focus, db: au.db, room: r[3], onExit: close, busy: layer, menu: menu(),
        shop: function(id){ stage('skin', id); }, onHood: function(i){ O.setHood(i); },
        onSkin: function(id){ if(own){ O.setOwn(id); return; } low = id <= 6 ? id : -1; try{ localStorage.setItem('c3d-low', String(low)); }catch(e){} O.setSpec(id > 6 ? id : 0); } });
    }).catch(function(e){ console.warn(e); document.documentElement.classList.remove('c3d-on'); alertBox('Chưa mở được phòng 3D. Em kiểm tra mạng rồi bấm "Vào phòng" lại nhé.'); }).then(function(){ busy = false; wait0.hidden = true; });
  }
  /* gửi ảnh chân dung nhỏ của em (khoảng 5 KB) để bảng xếp hạng hiện đúng mặt; chỉ gửi khi em đổi đồ hoặc đổi mặt */
  function portrait(au, c, s){
    if(!au.db || !au.myId) return; var x = { o: O.worn() | 0, h: O.hood() | 0, i: '' }, k = s + '|' + x.o + '|' + x.h; try{ if(localStorage.getItem('c3d-avs') === k) return; }catch(e){}
    var t = document.createElement('canvas'); t.width = 104; t.height = 114; var g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 104, 114); x.i = t.toDataURL('image/webp', .82); if(!/^data:image\/(webp|png)/.test(x.i)) return;
    Promise.resolve(au.db.collection('avt').doc(au.myId).set(x)).then(function(){ try{ localStorage.setItem('c3d-avs', k); }catch(e){} if(window.I8_ISO && I8_ISO.setPortrait) I8_ISO.setPortrait(au.myId, x); }).catch(function(){});
  }
  function alertBox(t){ var b = document.createElement('div'); b.setAttribute('role', 'alert'); b.textContent = t; b.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#8f1d2c;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:14px;z-index:99999;max-width:90vw'; document.body.appendChild(b); setTimeout(function(){ b.remove(); }, 5000); }
  var st = document.createElement('style'); st.textContent = 'html.c3d-on{overflow:hidden}html.c3d-on body>*:not(#c3dHost):not(.fs-ov):not(.tv-ov):not(.qs-toast){visibility:hidden!important}html.c3d-on .fs-ov,html.c3d-on .tv-ov,html.c3d-on .qs-toast{z-index:2147483100!important}'
    + '.c3d-door{position:relative;display:block;width:100%;padding:0;border:0;border-radius:18px;overflow:hidden;cursor:pointer;background:#b3202c;min-height:260px}.c3d-door img{display:block;width:100%;height:clamp(260px,44vw,520px);object-fit:cover}.c3d-door span{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:50px 20px 18px;background:linear-gradient(#0000,#1a0a10d9);color:#fff;text-align:left}.c3d-door b{font-size:26px;line-height:1.15}.c3d-door i{font-style:normal;font-weight:800;font-size:18px;background:#ffc53d;color:#2b2440;border-radius:14px;padding:12px 22px;white-space:nowrap}.c3d-door:focus-visible{outline:4px solid #ffc53d;outline-offset:3px}'
    + '#viewRoom .rm-window,#viewRoom .rm-plant{display:none!important}.c3d-wait{position:fixed;inset:0;z-index:99000;display:grid;place-content:center;text-align:center;background:#b3202c;color:#fff;font:700 18px system-ui,sans-serif}.c3d-wait[hidden]{display:none}.c3d-wait b{font-size:40px;line-height:1.1}'
    + '.fs-pv canvas,.fs-th canvas,.hl-av,.dp-av canvas,.wd-c canvas,#qWard canvas{image-rendering:auto!important}'; document.head.appendChild(st);
  room.addEventListener('click', function(e){ if(location.hash === '#room'){ e.preventDefault(); open(); } });
  function enter(){ if(location.hash === '#room') open(); else if(inst){ inst.hide(); document.documentElement.classList.remove('c3d-on'); } }
  window.addEventListener('hashchange', enter); if(location.hash === '#room') setTimeout(enter, 600);
})();
