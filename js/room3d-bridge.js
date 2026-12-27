/* ---------- Phòng học 3D thay cho phòng pixel ----------
   Giữ nguyên các "cửa" mà phần còn lại của web đang gọi (ảnh trang phục, thú cưng, bảng xếp hạng),
   nhưng ảnh lấy từ bộ nhân vật 3D (img/c3d-thumbs.webp: 65 trang phục; img/pets/thumbs.webp: thú cưng, mỗi hàng 8 con, con số 1 ở ô đầu). */
(function(){
  var W = 138, H = 152, im = new Image(), ok = false;
  im.onload = function(){ ok = true; try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} }; im.src = 'img/c3d-thumbs.webp';
  var pim = new Image(), pok = false; pim.onload = function(){ pok = true; try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} }; pim.src = 'img/pets/thumbs.webp';
  function petCut(id){ var c = document.createElement('canvas'), x = c.getContext('2d'), i = (id | 0) - 1; c.width = 276; c.height = 304; if(pok && i >= 0) x.drawImage(pim, i % 8 * 276, (i / 8 | 0) * 304, 276, 304, 0, 0, 276, 304); return c; }
  function cut(i, k, w, h){ if(!ok) return null; var c = document.createElement('canvas'), x = c.getContext('2d'); k = Math.max(2, k || 2); c.width = w * k; c.height = h * k; x.imageSmoothingQuality = 'high'; var s = Math.min(c.width / W, c.height / H); x.drawImage(im, i % 10 * W, (i / 10 | 0) * H, W, H, (c.width - W * s) / 2, c.height - H * s, W * s, H * s); return c; }
  /* bộ 90 của Thầy không nằm trong tấm ảnh chung: chỉ tải khi có chỗ cần vẽ */
  var tim = null, tok = false; function thay(k){ if(!tim){ tim = new Image(); tim.onload = function(){ tok = true; try{ window.dispatchEvent(new Event('i8:outfit')); }catch(e){} }; tim.src = 'img/skin90.webp'; } if(!tok) return null; var c = document.createElement('canvas'), x = c.getContext('2d'); k = Math.max(2, k || 2); c.width = 46 * k; c.height = 50 * k; x.imageSmoothingQuality = 'high'; var s = Math.min(c.width / tim.naturalWidth, c.height / tim.naturalHeight), w = tim.naturalWidth * s, h = tim.naturalHeight * s; x.drawImage(tim, (c.width - w) / 2, c.height - h, w, h); return c; }
  function skin(id, k){ id = id | 0; if(id === 90) return thay(k); return cut(id < 0 || id > 64 ? 0 : id, k, 46, 50); }
  function vnDay(){ try{ return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Saigon' }); }catch(e){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); } }
  function shift(t, n){ var a = t.split('-'), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function wk(t){ var a = t.split('-'), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); return shift(t, -((d.getUTCDay() + 6) % 7)); }
  function val(p, per){ var dm = p.dm || {}, t = vnDay(), wn = wk(t), pw = shift(wn, -7), v = 0; Object.keys(dm).forEach(function(k){ var x = +dm[k] || 0; if(per === 'all') v += x; else if(per === 'month'){ if(k.slice(0, 7) === t.slice(0, 7) && k <= t) v += x; } else if(per === 'last'){ if(k >= pw && k < wn) v += x; } else if(k >= wn && k <= t) v += x; }); return per === 'all' && !v ? (p.hr || 0) : v; }
  function none(){}
  /* ảnh chân dung do chính máy của em chụp trong phòng 3D (đúng mặt, tóc, màu da): avt/{id} = { o: trang phục, h: màu hoodie, i: ảnh nhỏ }.
     Chưa có ảnh, hoặc em vừa đổi đồ ngoài web, thì vẫn dùng ảnh trang phục chung. Chỉ tải khi mở bảng xếp hạng. */
  var AVT = {}, asked = false;
  function put(c, a){ var x = c.getContext('2d'), s = Math.min(c.width / a.im.naturalWidth, c.height / a.im.naturalHeight), w = a.im.naturalWidth * s, h = a.im.naturalHeight * s; x.clearRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(a.im, (c.width - w) / 2, c.height - h, w, h); }
  function portrait(c, id, ou, hc){
    var fit = function(){ var a = AVT[id]; return a && a.ok && a.o === (ou | 0) && (a.o !== 2 || a.h === (hc | 0)) ? a : null; };
    if(fit()){ put(c, fit()); return; }
    window.addEventListener('i8:avt', function on(e){ if(e.detail !== id) return; window.removeEventListener('i8:avt', on); if(fit()) put(c, fit()); });
    if(asked) return; asked = true;
    Promise.resolve(window.CLS_AUTH).then(function(au){ return au && au.db && au.db.collection('avt').get(); }).then(function(s){
      (s && s.docs || []).forEach(function(d){ var x = d.data() || {}, u = String(x.i || ''); if((x.v | 0) < 5) return; /* ảnh chụp nhân vật kiểu cũ thì bỏ qua, dùng ảnh trang phục chung tới khi em vào lại phòng 3D */ if(!/^data:image\/(webp|png);base64,/.test(u) || u.length > 60000) return; var a = AVT[d.id] = { o: x.o | 0, h: x.h | 0, im: new Image(), ok: false }; a.im.onload = function(){ a.ok = true; window.dispatchEvent(new CustomEvent('i8:avt', { detail: d.id })); }; a.im.src = u; });
    }).catch(function(){ asked = false; });
  }
  window.I8_ISO = {
    mount: none, update: none, setPreview: none, look: function(){ try{ var l = JSON.parse(localStorage.getItem('c3d-av') || 'null'); return Array.isArray(l) && l.length === 7 ? l : null; }catch(e){ return null; } },
    /* gương mặt trong phòng 3D: [9, da, tóc, màu tóc, mặt, mắt, 0], lưu chung ô lk của lớp để cả lớp thấy và không ai trùng ai */
    setAv: function(a){ var l = [9].concat(a, 0); try{ localStorage.setItem('c3d-av', JSON.stringify(l)); }catch(e){} window.dispatchEvent(new CustomEvent('i8:av', { detail: l })); },
    setPortrait: function(id, x){ var a = AVT[id] = { o: x.o | 0, h: x.h | 0, im: new Image(), ok: false }; a.im.onload = function(){ a.ok = true; window.dispatchEvent(new CustomEvent('i8:avt', { detail: id })); }; a.im.src = x.i; },
    av: function(l){ return Array.isArray(l) && l.length === 7 && l[0] === 9 ? { tone: l[1] | 0, hair: l[2] | 0, hc: l[3] | 0, face: l[4] | 0, eye: l[5] | 0 } : null; }, curMap: function(){ return 'lounge'; }, hasMine: function(){ return true; }, ready: function(){ return ok; },
    thumb: function(id, k){ return skin(id, k); }, thumbLook: function(raw, ou, hc, k, id){ var c = skin(ou, k); if(c && id) portrait(c, id, ou, hc); return c; }, petThumb: function(id){ return petCut(id); },
    hallRank: function(per){ var ps = (window.I8_HALL_DATA && I8_HALL_DATA.players()) || [], rows = ps.map(function(p){ return { p: p, v: val(p, per) }; }), rk = 0, pv = -1; rows.sort(function(a, b){ return b.v - a.v || (a.p.name > b.p.name ? 1 : -1); }); rows.forEach(function(r, i){ if(r.v !== pv){ rk = i + 1; pv = r.v; } r.rank = rk; }); return rows; },
    celebrate: function(){ if(window.C3D && C3D.inst && C3D.inst.dbg.me) C3D.inst.dbg.doShine(C3D.inst.dbg.me); },
    sitNear: function(){ return !!(window.C3D && C3D.inst); }
  };
  /* video lớp học: trước đây bấm vào TV trong phòng pixel */
  var tv = null;
  window.I8_TV = function(){
    if(window.I8_SND){ I8_SND.duck(true); }
    if(!tv){
      tv = document.createElement('div'); tv.className = 'tv-ov'; tv.hidden = true;
      tv.innerHTML = '<div class="tv-box" role="dialog" aria-label="Video lớp học"><div class="tv-bar"><span>📺 Video lớp học</span><button type="button" class="tv-x" aria-label="Đóng">✕</button></div><video class="tv-v" controls playsinline preload="metadata"></video><div class="tv-note">Bấm ▶ để xem. Đóng cửa sổ này thì video tự dừng.</div></div>';
      document.body.appendChild(tv); var v = tv.querySelector('video'); v.src = 'video/lop-hoc.mp4'; v.addEventListener('error', function(){ tv.querySelector('.tv-note').textContent = 'Không tải được video. Em thử tải lại trang nhé.'; });
      var close = function(){ try{ v.pause(); }catch(e){} tv.hidden = true; if(window.I8_SND) I8_SND.duck(false); };
      tv.addEventListener('click', function(e){ if(e.target === tv) close(); }); tv.querySelector('.tv-x').onclick = close; document.addEventListener('keydown', function(e){ if(!tv.hidden && e.key === 'Escape') close(); });
    }
    tv.hidden = false; try{ var p = tv.querySelector('video').play(); if(p && p.catch) p.catch(none); }catch(e){}
  };
})();
