/* ---------- Chỉ có trong bản xem thử riêng của thầy, không nằm trên web lớp ----------
   Một thẻ nhỏ ở mép trái: đổi giữa "xem như học sinh" và "xem như thầy", và lối đi nhanh tới từng phần mới. */
(function(){
  var K = 'i8-xem', hs = true; try{ hs = sessionStorage.getItem(K) !== 'thay'; }catch(e){}
  window.I8_XEMTHU = { hs: hs }; window.I8_SPEECH = 1; /* bản xem thử có quyền nghe bằng trình duyệt */
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function inst(){ var i = window.C3D && C3D.inst; return i && i.dbg && i.dbg.me ? i : null; }
  function wait(f, ms){ return new Promise(function(ok, no){ var t = Date.now(); (function w(){ var v = null; try{ v = f(); }catch(e){} if(v) return ok(v); if(Date.now() - t > (ms || 60000)) return no(); setTimeout(w, 150); })(); }); }
  /* đi tới một phòng của thế giới 3D, đổi khu học trước nếu cần */
  function to(track, room, then){
    var g = window.I8_GATE; if(g && g.isOpen()){ try{ sessionStorage.setItem('i8-gate', '1'); }catch(e){} try{ localStorage.setItem('i8-track', track || g.id()); }catch(e){} try{ sessionStorage.setItem('i8-xem-di', JSON.stringify([track, room, then || ''])); }catch(e){} location.hash = '#room'; location.reload(); return; }
    if(track && g) g.set(track); if(location.hash !== '#room') location.hash = '#room';
    wait(inst).then(function(i){ return i.go ? i.go(room) : 0; }).then(function(){ if(then === 'pk') wait(function(){ return document.getElementById('c3dHost').shadowRoot.getElementById('bPk'); }, 9000).then(function(b){ b.click(); }); }).catch(function(){});
  }
  /* đổi sang vai thầy hoặc học sinh rồi mở một trang */
  function vai(v, h){ if(hs === (v === 'hs')){ location.hash = h; return true; } try{ sessionStorage.setItem(K, v); sessionStorage.setItem('i8-gate', '1'); }catch(e){} location.hash = h; location.reload(); return false; }
  function kho(t){ wait(function(){ return window.I8_KHO; }, 20000).then(function(k){ k.list(t); }).catch(function(){}); }
  var GO = [
    ['Thống kê lớp (số liệu mẫu)', function(){ if(vai('thay', '#speakcheck') && window.I8_TKT) I8_TKT.open('tk'); }],
    ['Bài nghe mới', function(){ kho('L'); }], ['Trò chơi vô tận', function(){ kho('G'); }],
    ['Rung Chuông Vàng', function(){ to('ielts', 17); }], ['Nhà hàng kiểu mới', function(){ to('', 14); }], ['Đảo có bốn tòa nhà', function(){ to('ielts', 5); }], ['Trong Trường học', function(){ to('ielts', 16); }],
    ['Lịch sử học sinh', function(){ if(vai('thay', '#speakcheck') && window.I8_TKT) I8_TKT.open('his'); }], ['Màn chọn khu học', function(){ if(window.I8_GATE && !I8_GATE.isOpen()) I8_GATE.open({ again: true }); }]];
  function ui(){
    var s = el('style'); s.textContent = '#xemthu{position:fixed;left:0;top:44%;z-index:2147483600;font:600 16px/1.35 "Baloo 2",system-ui,sans-serif;color:#2b2440;visibility:visible!important}#xemthu *{box-sizing:border-box;visibility:visible!important}#xemthu>button{writing-mode:vertical-rl;transform:rotate(180deg);border:0;border-radius:12px 0 0 12px;background:#2b2440;color:#ffd34a;font:800 14px/1 "Baloo 2",system-ui,sans-serif;padding:12px 7px;cursor:pointer}'
      + '#xemthu>div{position:absolute;left:0;top:50%;transform:translateY(-50%);width:min(320px,calc(100vw - 16px));background:#fffaf0;border-radius:0 20px 20px 0;box-shadow:0 10px 40px #0007;padding:14px 16px 16px;display:grid;gap:7px;max-height:92vh;overflow:auto}#xemthu>div[hidden]{display:none}#xemthu b{font-size:20px;font-weight:800;line-height:1.2}#xemthu p{margin:0 0 4px;font-size:15px;color:#4d4663}'
      + '#xemthu .t{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:4px}#xemthu div button{border:0;border-radius:12px;background:#efe6d6;color:#2b2440;font:700 16px/1.2 "Baloo 2",system-ui,sans-serif;min-height:42px;padding:6px 12px;text-align:left;cursor:pointer}#xemthu .t button{text-align:center}#xemthu .t .on{background:#1f8f86;color:#fff}#xemthu .x{justify-self:start;background:none;text-decoration:underline;min-height:32px;padding:2px 0}#xemthu button:focus-visible{outline:3px solid #ffc53d;outline-offset:2px}';
    document.head.appendChild(s);
    var w = el('div'), b = el('button', '', 'Xem thử'), d = el('div'), t = el('div', 't'), a = el('button', hs ? 'on' : '', 'Như học sinh'), c = el('button', hs ? '' : 'on', 'Như thầy'), x = el('button', 'x', 'Đóng'); w.id = 'xemthu'; w.setAttribute('data-ugc', '1'); [b, a, c, x].forEach(function(e){ e.type = 'button'; }); d.hidden = true;
    function sw(v){ try{ sessionStorage.setItem(K, v); sessionStorage.setItem('i8-gate', '1'); }catch(e){} location.reload(); }
    a.onclick = function(){ if(!hs) sw('hs'); }; c.onclick = function(){ if(hs) sw('thay'); }; b.onclick = function(){ d.hidden = false; b.hidden = true; }; function shut(){ d.hidden = true; b.hidden = false; } x.onclick = shut;
    d.appendChild(el('b', '', 'Bản xem thử của thầy')); d.appendChild(el('p', '', 'Học sinh chưa thấy bản này. Điểm và thư ở đây tách riêng với web lớp.')); t.appendChild(a); t.appendChild(c); d.appendChild(t);
    GO.forEach(function(g){ var e = el('button', '', g[0]); e.type = 'button'; e.onclick = function(){ shut(); g[1](); }; d.appendChild(e); }); d.appendChild(x); w.appendChild(b); w.appendChild(d); document.documentElement.appendChild(w);
    try{ var q = JSON.parse(sessionStorage.getItem('i8-xem-di') || 'null'); sessionStorage.removeItem('i8-xem-di'); if(q) to(q[0], q[1], q[2]); }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();
})();
