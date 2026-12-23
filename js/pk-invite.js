/* ---------- Lời mời PK: hiện ngay trên màn hình người được mời, dù đang ở trang nào của web ----------
   I8_PKINV({room, busy, cap, why, open, ding, dark})
   busy(): trả về lý do đang bận ('exam', 'busy') hoặc ''; cap(): XP cược tối đa lúc này; why(): câu giải thích khi chưa cược được mức bạn đưa ra;
   open(): mở thế giới 3D rồi trả về đối tượng lớp học. Trạng thái trận đấu nằm trong trường q của trạng thái có mặt, xem lab/pk/src/net.js. */
(function(){
  var SEC = 10, cur = null, seen = {}, my = null, O = null, box = null, tm = 0;
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function css(){
    if(document.getElementById('pkInvCss')) return; var s = el('style'); s.id = 'pkInvCss';
    s.textContent = '.pk-inv{position:fixed;left:50%;top:max(18px,env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483200;width:min(440px,calc(100vw - 24px));box-sizing:border-box;background:#fffaf0;color:#2b2440;border-radius:22px;box-shadow:0 8px 0 #2b244033,0 20px 60px #0008;padding:16px 18px 18px;font:600 17px/1.35 "Baloo 2",system-ui,sans-serif;text-align:left;visibility:visible!important}'
      + '.pk-inv[hidden]{display:none}.pk-inv .r{display:flex;gap:14px;align-items:center}.pk-inv b{display:block;font-size:22px;font-weight:800;line-height:1.2;overflow-wrap:anywhere}.pk-inv p{margin:3px 0 0;font-size:16px;color:#4d4663}'
      + '.pk-inv .n{flex:none;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:28px;font-weight:800;font-variant-numeric:tabular-nums;background:radial-gradient(circle at center,#fffaf0 0 25px,#0000 26px),conic-gradient(#c8322a var(--p,100%),#e9dfd0 0)}'
      + '.pk-inv .z{display:flex;gap:10px;margin-top:14px}.pk-inv button{flex:1;min-height:52px;border:0;border-radius:15px;font:800 19px "Baloo 2",system-ui,sans-serif;cursor:pointer;background:#e7e2f0;color:#2b2440;padding:6px 12px;line-height:1.15}.pk-inv .go{background:#c8322a;color:#fff}.pk-inv button:focus-visible{outline:4px solid #ffc53d;outline-offset:3px}'
      + '@media(prefers-reduced-motion:no-preference){.pk-inv{animation:pkInv .35s cubic-bezier(.2,1.5,.4,1)}@keyframes pkInv{from{transform:translate(-50%,-130%)}}}';
    document.head.appendChild(s);
  }
  /* trả lời giữ nguyên 8 giây cho chắc bạn kia nhận được. Phòng 3D cũng gửi trường q, nên báo cho nó giữ cùng câu trả lời */
  var last = null;
  function say(q){ last = q; var i = window.C3D && C3D.inst; if(i && i.pkSay) i.pkSay(q); try{ Promise.resolve(O.room.presence({ q: q })).catch(function(){}); }catch(e){}
    if(q && q.k === 'no') setTimeout(function(){ if(last !== q) return; last = null; var i = window.C3D && C3D.inst; if(i && i.pkSay && !i.pkSay(null, q)) return; try{ Promise.resolve(O.room.presence({ q: null })).catch(function(){}); }catch(e){} }, 8000); }
  function shut(){ clearInterval(tm); cur = null; if(box) box.hidden = true; }
  function no(q, peer, w){ say({ v: 1, k: 'no', id: q.id, to: peer, w: w }); }
  function ask(p, q){
    var b = O.busy ? O.busy() : ''; if(cur || b){ if(b !== 'pk') no(q, p.peer, b || 'busy'); return; } /* đang đấu thật thì im lặng: trường q đang chở trận đấu */
    css(); var name = String(p.presence.n || 'Một bạn').slice(0, 40), s = Math.max(0, Math.min(50, q.s | 0)), cap = O.cap ? O.cap() : 0, ok = s <= cap, I = cur = { id: q.id, peer: p.peer, t: Date.now() };
    if(!box){ box = el('div', 'pk-inv'); box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-live', 'assertive'); box.setAttribute('data-ugc', ''); /* giữ tiếng Việt, không cho bộ dịch giao diện đổi chữ */ document.body.appendChild(box); }
    var r = el('div', 'r'), n = el('div', 'n', SEC), t = el('div'), z = el('div', 'z'), go = el('button', 'go', ok || !s ? 'OK, vào PK' : 'OK, đấu vui'), nx = el('button', '', 'Không');
    t.appendChild(el('b', '', name + ' mời em PK')); t.appendChild(el('p', '', (s ? 'Mỗi bên cược ' + s + ' XP' : 'Đấu vui, không cược XP') + ', ' + ({ voc: 'từ vựng IELTS', com: 'câu hỏi Communication A2', g9: 'câu hỏi lớp 9' }[q.m] || 'câu hỏi IELTS') + '.' + (ok || !s ? '' : ' ' + (O.why ? O.why() : 'Em chưa đủ XP để cược mức này.'))));
    go.type = nx.type = 'button'; r.appendChild(n); r.appendChild(t); z.appendChild(go); z.appendChild(nx); box.replaceChildren(r, z); box.hidden = false; try{ box.style.animation = 'none'; void box.offsetWidth; box.style.animation = ''; }catch(e){} if(O.ding) O.ding();
    nx.onclick = function(){ if(cur !== I) return; shut(); no(q, p.peer, 'no'); };
    go.onclick = function(){ if(cur !== I) return; shut(); var m = { id: q.id, peer: p.peer, s: ok ? s : 0, m: /^(voc|com|g9)$/.test(q.m) ? q.m : 'mix' }; say({ v: 1, k: 'yes', id: m.id, to: m.peer, s: m.s }); Promise.resolve(O.open()).then(function(inst){ if(!inst || !inst.pkAccept) throw new Error('3d'); return inst.pkAccept(m); }).catch(function(e){ console.warn(e); say({ v: 1, k: 'no', id: m.id, to: m.peer, w: 'err' }); }); };
    tm = setInterval(function(){ if(cur !== I) return; var l = SEC - (Date.now() - I.t) / 1000; n.textContent = Math.max(0, Math.ceil(l)); n.style.setProperty('--p', Math.max(0, l / SEC * 100) + '%'); if(l <= 0){ shut(); no(q, p.peer, 'time'); } }, 100);
  }
  function peers(c){
    var L = c && c.peers || [], on = false;
    L.forEach(function(p){ if(p.sameTab) my = p.peer; });
    L.forEach(function(p){
      if(p.sameTab || p.kind === 'agent') return; var q = p.presence && p.presence.q; if(cur && cur.peer === p.peer) on = !!q && q.id === cur.id && q.k === 'ask';
      if(q && q.v === 1 && q.k === 'ask' && typeof q.id === 'string' && my && q.to === my && !seen[q.id]){ seen[q.id] = 1; ask(p, q); if(cur && cur.peer === p.peer) on = true; }
    });
    if(cur && !on) shut(); /* bạn kia đã hủy hoặc rời lớp */
  }
  window.I8_PKINV = function(o){ if(O || !o.room || !o.room.onPeers) return; O = o; o.room.onPeers(peers); };
  window.I8_PKINV.open = function(){ return cur; };
})();
