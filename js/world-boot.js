/* ---------- Thế giới 3D: cả trang web là một thế giới, mỗi mục là một nơi để tới ----------
   Mở web là qua cổng chọn khu (js/gate.js) rồi chọn bản. Bản 3D vào thẳng đây; ba khu chung một sảnh, bài của Communication và Lớp 9 lấy ở js/world-tracks.js.
   Bản web (js/ban-web.js, 29/12/2026) thay cho Bản nhẹ: khung trang có thanh bên như web cũ, theme Tết, mọi nơi trong trường là một mục trong menu; phòng học vẫn là phòng 3D.
   Máy yếu hoặc không có WebGL cũng dùng Bản web, khi đó phòng học là ảnh chụp sẵn (js/ban-nhe.js, nay chỉ còn dùng cho phòng học và Đấu PK).
   Tệp này nối thế giới với dữ liệu thật của trang: sổ từ, tuần học, và các trang có sẵn (mở ra thành màn hình phẳng ngay trước cảnh 3D). */
(function(){
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function put(k, v){ try{ if(v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){} }
  var MEM = false; /* card đồ họa chạy bằng phần mềm: 3D sẽ rất chậm */
  function gl(){ try{ var c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'), x = g && g.getExtension('WEBGL_lose_context'), i = g && g.getExtension('WEBGL_debug_renderer_info'); if(i) MEM = /SwiftShader|llvmpipe|softpipe|Basic Render/i.test(String(g.getParameter(i.UNMASKED_RENDERER_WEBGL) || '')); if(x) x.loseContext(); return !!g; }catch(e){ return false; } }
    var GATE = window.I8_GATE, TRK = window.I8_TRACKS || {}, entry = window.I8_ENTRY !== undefined ? window.I8_ENTRY : (location.hash || '').slice(1);
  /* no3: máy này đang dùng bản nhẹ. ?web để thử Bản web. Lựa chọn "trang kiểu cũ" từng lưu trên máy thì bỏ đi */
  var H = document.documentElement, B = document.body, KEY = 'i8-world-lite', GL = gl();
  /* bản em chọn lần trước nhớ ở 'i8-ban' ('3d' hoặc 'nhe'). Máy yếu mà chưa chọn lần nào: chờ em chọn ở cổng rồi mới tải 3D, để cổng không bị giật */
  var YEU = yeu(), BAN = get('i8-ban'), THU = /[?&](nhe|web)\b/.test(location.search);
  /* WEB: đang dùng Bản web (js/ban-web.js): trang có thanh bên như trước ngày 24/12, theme Tết. Phòng học 3D chỉ tải khi em bấm vào phòng.
     no3: lúc này không dùng 3D. Trong Bản web, máy yếu hoặc không có WebGL thì phòng học là ảnh chụp sẵn (js/ban-nhe.js) */
  var WEB = !GL || THU || BAN === 'web' || BAN === 'nhe' || !!(GATE && GATE.asked && BAN !== '3d' && YEU), no3 = WEB && (!GL || YEU); put('i8-flat', null);
  /* máy có yếu không: trước hết xem lần trước chạy 3D có mượt không ('i8-muot': [số giây dưới 24 khung hình, tổng số giây]), chưa có thì nhìn card, số nhân và RAM */
  function yeu(){ var m = null; try{ m = JSON.parse(get('i8-muot')); }catch(e){} if(m && m[1] >= 25) return m[0] / m[1] > .4; return MEM || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2; }
  function $(i){ return document.getElementById(i); }
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function pad(n){ return String(n).padStart(2, '0'); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function words(){ return window.I8_WORDS || []; }
  function due(){ var t = today(), now = Date.now(); return words().filter(function(d){ return d.stage < 5 && d.due && d.due <= t && !(d.due === t && d.retryAt && new Date(d.retryAt).getTime() > now); }); }
  var owner = false; if(window.CLS_AUTH) CLS_AUTH.then(function(a){ owner = !!(a && a.isOwner); });
  function lite(){ try{ return localStorage.getItem(KEY) === '1'; }catch(e){ return false; } }
  function setLite(v){ try{ localStorage.setItem(KEY, v ? '1' : '0'); }catch(e){} if(window.C3D && C3D.inst) C3D.inst.lite(v); H.classList.toggle('w3-lite', v); W.on.forEach(function(f){ f('lite'); }); }

  /* ---- trang có sẵn hiện thành màn hình phẳng, cảnh 3D đứng yên phía sau ---- */
  var bar = el('div', 'w3-bar'), back = el('button', 'w3-back'), ttl = el('b', 'w3-ttl'), add = el('button', 'w3-add');
  back.type = add.type = 'button'; back.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg><span>Về thế giới 3D</span>';
  add.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Thêm từ</span>';
  bar.appendChild(back); if(window.I8_CLOCKEL) bar.appendChild(I8_CLOCKEL); bar.appendChild(ttl); bar.appendChild(add); B.appendChild(bar);
  back.addEventListener('click', function(){ location.hash = '#room'; });
  /* khung thêm từ tự đóng khi bấm ra ngoài, nên bấm nút lần nữa thì để nó đóng luôn */
  var wasOpen = false; function panel(){ return document.querySelector('.vs-panel'); }
  document.addEventListener('mousedown', function(){ var p = panel(); wasOpen = !!p && !p.hidden; }, true);
  function word(){ if(wasOpen){ wasOpen = false; return; } if(window.I8_VSEARCH) I8_VSEARCH.open(); }
  add.addEventListener('click', word);
  var NAME = { gt: 'Communication', g9: 'Lớp mất gốc', practice: 'Luyện thêm', docs: 'Thư viện', achievements: 'Phòng của em', words: 'Sổ từ vựng', grammar: 'Ngữ pháp', 'class': 'Lớp của Thầy', speakcheck: 'Lịch sử học sinh' };
  /* khu đang học: null là IELTS, còn lại là một mục trong js/world-tracks.js */
  function trk(){ return GATE && TRK[GATE.id()] || null; }
  function home(){ var t = trk(); return '#' + (t ? t.home : 'week-' + W.week()); }
  function name(h){ var m = /^g[t9]\/week-(\d+)/.exec(h), t = TRK[h.slice(0, 2)]; if(t) return m ? t.name + ', tuần ' + m[1] : /class/.test(h) ? 'Bài của học sinh' : t.name; m = /^week-(\d+)/.exec(h); return m ? 'Tuần ' + m[1] : NAME[h.split('/')[0]] || 'Lộ trình'; }
  var was = false, w0 = document.querySelector('.c3d-wait'); function emit(k, x){ W.on.forEach(function(f){ f(k, x); }); }
  /* trang Practice cũ đã bỏ (27/12/2026). Ai tới #practice từ nút hay đường dẫn cũ thì mở Luyện thêm ngay trên trang đang đứng */
  var truoc = '', chay = false;
  function boPractice(){ if((location.hash || '').slice(1) !== 'practice' || !window.I8_KHO) return false; var ve = '#' + (truoc || 'room'); try{ history.replaceState(null, '', ve); }catch(e){ location.hash = ve; } try{ window.dispatchEvent(new Event('hashchange')); }catch(e){} if(chay) I8_KHO.list(); return true; }
  /* Bản web: trang nằm thẳng trong khung web, chỉ #room mới là phòng học */
  function routeW(){
    var h = (location.hash || '').slice(1); if(h === 'practice' && window.I8_KHO){ var ve = '#' + (truoc && truoc !== 'room' ? truoc : home().slice(1)); try{ history.replaceState(null, '', ve); }catch(e){ location.hash = ve; } try{ window.dispatchEvent(new Event('hashchange')); }catch(e){} if(chay) I8_KHO.list(); return; }
    if(!h || h === 'world'){ location.replace(home()); return; } chay = true; if(h === 'room' && !dich){ dich = { rm: 0 }; W.at = 0; } if(h !== 'room'){ truoc = h; dich = null; if(was) setTimeout(emit, 60, 'back'); } was = h !== 'room';
    H.classList.remove('w3-scr', 'w3-hubon'); H.classList.toggle('w3-web', h !== 'room'); B.classList.remove('dsb-open'); if(w0 && h !== 'room') w0.hidden = true;
    if(no3) hub(h === 'room'); else if(NHE && NHE.on) NHE.show(false); if(h === 'room' && !no3){ slow(); var i = window.C3D && C3D.inst; if(i && up()) setTimeout(function(){ if(dich && i.dbg.rm !== dich.rm) i.go(dich.rm); }, 60); }
    webJs().then(function(b){ b.ve(h); }, function(){});
  }
  var webP = null, dich = null;
  function webJs(){ return webP || (webP = new Promise(function(ok, no){ if(window.I8_WEB) return ok(I8_WEB); var s = el('script'); s.src = goc + 'js/ban-web.js'; s.onload = function(){ if(window.I8_WEB) ok(I8_WEB); else no(new Error('ban-web')); }; s.onerror = function(){ s.remove(); webP = null; no(new Error('ban-web')); }; document.head.appendChild(s); })); }
  /* vào một phòng từ Bản web. rm 0 là phòng học; bấm nút lui trong phòng thì về đúng trang vừa đứng (veWeb) */
  function phong(rm, ep){
    rm = +rm || 0; if(no3 && ep && GL){ no3 = false; if(NHE) NHE.show(false); } if(no3 && rm){ if(!GL) return webJs().then(function(b){ b.bao('Phòng này là cảnh 3D, mà máy của em chưa mở được 3D. Em học các phần khác nhé.'); }); return webJs().then(function(b){ b.hoi(rm); }); }
    dich = { rm: rm }; W.at = rm; if(location.hash === '#room') route(); else location.hash = '#room';
  }
  function route(){
    if(WEB) return routeW(); H.classList.remove('w3-web'); if(boPractice()) return; truoc = (location.hash || '').slice(1); chay = true;
    var h = (location.hash || '').slice(1), flat = h !== 'room'; if(was && !flat) setTimeout(emit, 60, 'back'); was = flat; H.classList.toggle('w3-scr', flat); clockAt(); if(flat) ttl.textContent = name(h); B.classList.remove('dsb-open');
    /* về lại sảnh thì trang trở về đúng khu em chọn ở cổng, dù vừa ghé trang của khu khác */
    if(!flat && GATE && window.I8_ZONE) I8_ZONE.set(GATE.id());
    if(no3) hub(!flat); var host = $('c3dHost'); if(!host) return; host.style.zIndex = flat ? '-1' : '2147482000'; if(flat) host.style.display = ''; var wr = host.shadowRoot.getElementById('wrap'); if(wr) wr.classList.toggle('bk', flat);
  }
  window.addEventListener('hashchange', route);
  function clockAt(){ var c = window.I8_CLOCKEL; if(c && c.parentNode !== bar) bar.insertBefore(c, ttl); }
  /* chuyển sang bản nhẹ ngay tại chỗ (không tải lại trang) */
  function light(){ if(WEB && location.hash !== '#room') return; WEB = true; no3 = true; if(ov) ov.shut(); clearInterval(slowT); esc.hidden = true; H.classList.remove('c3d-on'); if(window.C3D && C3D.inst) C3D.inst.hide(); if(w0) w0.hidden = true; clearInterval(slowT); if(location.hash === '#room' && dich && !dich.rm) route(); else W.veWeb(); window.scrollTo(0, 0); }
  function again(){ WEB = false; no3 = false; W.at = 5; H.classList.remove('w3-web'); if(window.C3D && C3D.inst) setTimeout(function(){ C3D.inst.go(5); }, 200); if(location.hash !== '#room') location.hash = '#room'; hub(false); back.lastChild.textContent = 'Về thế giới 3D'; if(w0 && !up()) w0.hidden = false; slow(); route(); try{ window.dispatchEvent(new Event('hashchange')); }catch(e){} }
  function tap(c){ setTimeout(function(){ var b = document.querySelector(c); if(b) b.click(); }, 30); }
  /* mạng chậm hoặc máy yếu: chờ 12 giây chưa vào được thì đưa sẵn lối sang bản nhẹ */
  var esc = el('button', 'w3-esc', 'Lâu quá? Dùng bản web'), slowT = 0; esc.type = 'button'; esc.hidden = true; B.appendChild(esc); esc.addEventListener('click', light);
  function up(){ var h = $('c3dHost'); return !!(window.C3D && C3D.inst && h && !h.shadowRoot.getElementById('load')); }
  function slow(){ clearInterval(slowT); var n = 0; slowT = setInterval(function(){ if(no3 || up()){ clearInterval(slowT); esc.hidden = true; return; } if(location.hash === '#room' && ++n >= 12) esc.hidden = false; }, 1000); }

  /* ---- bản nhẹ: bốn tòa nhà trên một màn hình, cùng danh sách với đảo 3D (nav) ---- */
  var hb = null, HG = {
    week: function(){ location.hash = home(); }, voc: function(){ W.page('words'); }, prac: function(){ if(window.I8_KHO) I8_KHO.list('#'); }, lib: function(){ W.page('docs'); },
    letter: function(){ if(window.I8_THU) I8_THU.open(); }, fix: function(){ tap('.fb-bell'); }, score: function(){ W.page(owner ? 'class' : 'achievements'); }, badge: function(){ W.page('achievements'); }, fame: function(){ if(window.I8_HALL) I8_HALL.open('wall'); }, his: function(){ W.page('speakcheck'); }
  };
  function svg(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  /* bản nhẹ thật ở js/ban-nhe.js, chỉ máy dùng bản nhẹ mới tải. on: đang ở trường; tắt on: đang mở một trang bài phía trước */
  var NHE = null, nheP = null, nheLoi = 0, goc = (document.currentScript && document.currentScript.src || 'js/world-boot.js').replace(/js\/world-boot\.js.*$/, '');
  function nhe(){ return nheP || (nheP = new Promise(function(ok, no){ var s = el('script'); s.src = goc + 'js/ban-nhe.js'; s.onload = function(){ NHE = window.I8_NHE || null; if(NHE) ok(NHE); else no(new Error('ban-nhe')); }; s.onerror = function(){ s.remove(); nheP = null; no(new Error('ban-nhe')); }; document.head.appendChild(s); })); }
  function hub(on){
    if(!no3){ if(NHE) NHE.show(false); return hub0(false); }
    if(NHE){ hub0(false); if(WEB){ if(on) NHE.S.man = 'lop'; return NHE.show(on, false); } return NHE.show(true, !on); } if(WEB && !on) return; if(nheLoi > 1) return hub0(on);
    if(w0 && on && !(GATE && GATE.isOpen())){ w0.querySelector('span').textContent = 'Đang mở phòng học…'; w0.hidden = false; }
    nhe().then(function(n){ return n.san(); }).then(function(){ if(w0) w0.hidden = true; if(no3) hub(location.hash === '#room'); }, function(){ nheLoi++; if(!no3) return; if(nheLoi < 2) return hub(on); if(w0) w0.hidden = true; hub0(location.hash === '#room'); });
  }
  function hub0(on){
    H.classList.toggle('w3-hubon', on); if(!on){ if(hb) hb.hidden = true; return; }
    if(!hb){ hb = el('div', 'w3-hub'); hb.setAttribute('role', 'main'); hb.setAttribute('data-ugc', '1'); B.appendChild(hb); } hb.hidden = false; hb.textContent = ''; var N = nav(), gone = [], g = el('div', 'hb-g');
    var h = el('div', 'hb-h'); h.appendChild(el('h1', '', window.I8_MYNAME && !owner ? 'Chào ' + I8_MYNAME + ', em học gì?' : 'Em muốn đi đâu?')); if(GATE){ var z = el('button', 'hb-z', 'Đổi khu: ' + GATE.name()); z.type = 'button'; z.addEventListener('click', W.gate); h.appendChild(z); } hb.appendChild(h);
    N.places.forEach(function(p){
      var L = (p.l || p.t1.l.concat(p.t2.l)).filter(function(q){ if(HG[q.k]) return true; gone.push(q.n); return false; }); if(!L.length) return;
      var c = el('section', 'hb-c'), t = el('h2'); c.style.setProperty('--c', p.c); t.innerHTML = svg(p.ic); t.appendChild(document.createTextNode(p.n)); c.appendChild(t);
      L.forEach(function(q){ var b = el('button', 'hb-b'), x = el('span'); b.type = 'button'; b.innerHTML = svg(q.ic); x.appendChild(el('b', '', q.n)); if(q.s) x.appendChild(el('small', '', q.s)); b.appendChild(x); if(q.due) b.appendChild(el('em', '', q.due)); b.addEventListener('click', HG[q.k]); c.appendChild(b); }); g.appendChild(c);
    }); hb.appendChild(g);
    var f = el('p', 'hb-f', 'Đây là bản nhẹ cho máy chưa mở được thế giới 3D. Cần 3D mới vào được: ' + gone.join(', ') + '.'); if(GL){ var r = el('button', 'hb-r', 'Thử lại 3D'); r.type = 'button'; r.addEventListener('click', again); f.appendChild(r); } hb.appendChild(f);
  }

  /* ---- 4 trò ôn tự do: mang khung trò chơi có sẵn ra trước cảnh 3D ---- */
  var ov = null;
  function free(i){
    var box = $('freePlay'); if(!box || !window.I8_OPEN_FREE) return; if(ov) ov.shut();
    var home = box.parentNode, next = box.nextSibling, o = el('div', 'w3-ov'), c = el('div', 'w3-card'); I8_OPEN_FREE(); c.appendChild(box); o.appendChild(c); B.appendChild(o);
    var mo = new MutationObserver(function(){ if(box.hidden) o.shut(); }); mo.observe(box, { attributes: true, attributeFilter: ['hidden'] });
    o.shut = function(){ mo.disconnect(); if(!box.hidden) box.querySelector('.gm-x').click(); home.insertBefore(box, next && next.parentNode === home ? next : null); o.remove(); ov = null; W.on.forEach(function(f){ f('free'); }); }; ov = o;
    var t = c.querySelectorAll('.gm-tile')[i]; if(t) t.click();
  }
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && ov) ov.shut(); });

  /* ---- bài của một tuần, và mở thẳng vào đúng bài đó ---- */
  /* trang tuần gỡ các tuần khác ra khỏi trang khi đổi tuần, nên giữ sẵn cả 12 tuần từ lúc mở */
  var WK = {}; for(var wi = 1; wi <= 12; wi++) if($('week' + wi)) WK[wi] = $('week' + wi);
  function until(f, g){ var n = 0; (function go(){ if(f()) return setTimeout(g, 90); if(n++ < 80) setTimeout(go, 50); })(); }
  function skills(n){
    var box = WK[n], F = window.I8_FU; if(!box || !F) return [];
    var L = [].map.call(box.querySelectorAll('details.skill[id]'), function(d){ var k = F.kind(d), p = null, c = d.querySelector('.sk-cam'); try{ p = F.prog(n, k); }catch(e){} return { k: k, n: F.name[k], s: c ? c.textContent.trim() : '', p: p, ok: !!p && p.d >= p.n, el: d }; });
    [].forEach.call(box.children, function(d){ if(d.classList.contains('w4t-row')) L.push({ k: 'test', n: 'Test', s: '60 phút', x: 1, el: d }); else if(d.classList.contains('dv-card')) L.push({ k: 'video', n: 'Video', s: 'Bài giảng', x: 1, el: d }); }); return L;
  }
  function openSkill(n, d){ location.hash = '#week-' + n; until(function(){ var m = document.querySelector('.station.selected'); return m && +m.dataset.week === n && B.classList.contains('fu-home'); }, function(){ I8_FU.sel(d); }); }
  /* khu tự luyện: chọn kỹ năng, rồi mở đúng cuốn hoặc đúng mục trong trang Luyện tập */
  var HOST = { r: 'practiceHost', l: 'practiceHostL', w: 'practiceHostW' };
  function books(sk){ return [].map.call(document.querySelectorAll('#' + HOST[sk] + ' .pr-card[data-act]'), function(c){ var b = c.querySelector('b'), d = c.dataset; return { act: d.act, bk: d.bk || '', n: (b ? b.firstChild.textContent : '').trim(), st: d.st || '' }; }).filter(function(b){ return /^(book|map|mcq|reflex)$/.test(b.act); }); }
  var LAST = {}; /* mở lại đúng bài đang làm dở thì giữ nguyên chỗ đang làm */
  function prac(sk, pick, key){ if(window.I8_KHO) return I8_KHO.list({ r: 'R', l: 'L', w: 'w', s: 's' }[sk] || '#');
    location.hash = '#practice'; until(function(){ return !$('viewPractice').hidden; }, function(){
      var t = document.querySelector('.pr-skill [data-sk="' + sk + '"]'), host = $(HOST[sk]), n = 0; if(!t || !host) return; if(host.hidden || !t.classList.contains('on')) t.click();
      setTimeout(function step(){ var c = pick && pick(host), b = [].filter.call(host.querySelectorAll('button'), function(x){ return /^\s*‹/.test(x.textContent); })[0]; if(b && !c && key && LAST[sk] === key){ c = b; n = 9; } else if(c) c.click(); else if(pick && b && n++ < 5){ b.click(); return setTimeout(step, 90); } if(key) LAST[sk] = key; setTimeout(function(){ (c && sk === 'w' || !c ? t : host).scrollIntoView({ block: 'start' }); window.scrollBy(0, -84); }, 60); }, 160); });
  }
  function book(sk, o){ if(window.I8_KHO && I8_KHO.frame) return I8_KHO.frame(o.act === 'book' ? (sk === 'l' ? 'cL' : 'cR') : o.act, o.bk || ''); prac(sk, function(h){ return h.querySelector('.pr-card[data-act="' + o.act + '"]' + (o.bk ? '[data-bk="' + o.bk + '"]' : '')); }, o.act + o.bk); }
  function write(t){ prac('w', function(){ return [].filter.call(document.querySelectorAll('#viewPractice .gp-sub .gp-st'), function(b){ return b.textContent.indexOf(t) >= 0; })[0]; }); }
  window.addEventListener('i8:kho', function(){ setTimeout(emit, 50, 'kho'); }); window.addEventListener('i8:kho-close', function(){ setTimeout(emit, 50, 'kho'); });

  /* ---- thư viện: đọc thẳng từ trang Tài liệu, thêm tài liệu ở đó là phòng này có ---- */
  function docs(){ return [].map.call(document.querySelectorAll('#docsList .docs-skill'), function(s){ return { n: s.querySelector('.docs-sk').textContent.trim(), items: [].map.call(s.querySelectorAll('a.doc-card'), function(a){ return { t: a.querySelector('b').textContent.trim(), d: a.querySelector('.doc-tx span').textContent.trim(), ic: a.querySelector('.doc-ic').textContent.trim(), a: a }; }) }; }); }
  /* ---- phòng của em: cùng số liệu với trang Tiến độ. Số mẫu chỉ có khi mở trang xem thử trên máy ---- */
  var DEMO = null; if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) try{ DEMO = JSON.parse(sessionStorage.getItem('w3-demo')); }catch(e){}
  function me(w){
    var t = trk(); if(t) return meT(t, w); var P = window.I8_PROG, q = window.I8_WEEKDATA && I8_WEEKDATA(w), S = q && q.stat, A = window.I8_ACH, m = A ? A.mine() : { ach: {}, stats: {} }, x = window.I8_XPSTAT ? I8_XPSTAT.get() : {}, todo = [], files = [], sc = [], days = [0, 0, 0, 0, 0, 0, 0], mx = P ? P.max() : W.cur();
    try{ if(P){ sc = P.scores(w); days = P.days(w); for(var i = mx; i > 0; i--) P.files(i).forEach(function(f){ files.push(Object.assign({ w: i }, f)); }); } }catch(e){}
    if(S){ todo = S.left.slice(); if(S.hasV && !S.vSub) todo.push({ w: w, kind: 'vx', key: 'vx', label: 'Bài tập từ vựng' }); if(S.dueNow) todo.push({ w: w, kind: 'words', key: 'words', label: 'Ôn ' + S.due + ' từ đến hạn' }); }
    var o = { name: window.I8_MYNAME || '', sc: sc, files: files, days: days, todo: todo, done: S ? S.done.length : 0, bad: A ? A.badges() : [], ach: m.ach, st: m.stats, xp: x.a || 0, xn: x.next || 0, xb: x.base || 0, lv: x.name || '', max: mx };
    if(DEMO){ var d = DEMO; o.demo = 1; o.name = o.name || d.name; o.sc = o.sc.map(function(s, i){ return [s[0], s[1] || (d.sc[w] || [])[i] || null]; }); if(!days.some(function(v){ return v > 600; })) o.days = (d.days[w] || days); if(!o.xp){ o.xp = d.xp; o.xn = d.xn; o.xb = d.xb; } o.st = Object.assign({}, o.st, d.st); o.ach = Object.assign({}, d.ach, o.ach); }
    return o;
  }
  /* phòng của em ở khu Communication và Lớp 9: điểm từng phần của tuần, việc còn lại; giờ học, huy hiệu, XP dùng chung */
  function meT(t, w){
    var P = window.I8_PROG, A = window.I8_ACH, m = A ? A.mine() : { ach: {}, stats: {} }, x = window.I8_XPSTAT ? I8_XPSTAT.get() : {}, L = t.skills(w).slice(0, 6), D = due().length, todo = L.filter(function(q){ return !q.ok; }).map(function(q){ return { w: w, kind: 'trk', key: q.el, label: t.id === 'g9' ? q.n + ' mức ' + w : q.n + ' tuần ' + w }; }), days = [0, 0, 0, 0, 0, 0, 0];
    try{ if(P) days = P.days(w); }catch(e){} if(D) todo.push({ w: w, kind: 'words', key: 'words', label: 'Ôn ' + D + ' từ đến hạn' });
    return { name: window.I8_MYNAME || '', sc: L.map(function(q){ return [q.n, q.sc ? { main: q.sc[0] + '/' + q.sc[1] } : q.p && q.p.d ? { main: q.p.n > 1 ? q.p.d + '/' + q.p.n : 'xong' } : null]; }), files: [], days: days, todo: todo, done: L.filter(function(q){ return q.ok; }).length, bad: A ? A.badges() : [], ach: m.ach, st: m.stats, xp: x.a || 0, xn: x.next || 0, xb: x.base || 0, lv: x.name || '', max: t.max() };
  }
  function hm(s){ return window.I8_PROG ? I8_PROG.hm(s) : Math.round(s / 60) + ' phút'; }

  /* em đang làm gì, để bạn cùng lớp nhìn thấy (mã, xem DO trong class3d.js) */
  function doing(){
    if(B.classList.contains('rv-focus')) return 'voc'; if(ov) return 'game'; var p = panel(); if(p && !p.hidden) return 'word'; if(window.I8_KHO && I8_KHO.isOpen && I8_KHO.isOpen()) return 'kho';
    var h = (location.hash || '').slice(1).split('/')[0]; if(!h || h === 'room') return ''; if(/^week-|^g[t9]$/.test(h)) return 'wk';
    if(h === 'practice'){ var t = document.querySelector('.pr-skill .on[data-sk]'); return { r: 'rd', l: 'ls', w: 'wr', s: 'sp' }[t && t.dataset.sk] || 'web'; }
    return { docs: 'doc', achievements: 'mine', words: 'voc' }[h] || 'web';
  }
  /* mở một trang thì em vẫn đứng nguyên chỗ cũ trong thế giới, bạn khác thấy em đang làm bài */
  function here(){ if(no3) return NHE && NHE.on ? NHE.here() : null; var i = window.C3D && C3D.inst, s = i && i.here && i.here(); return s || null; }

  /* ================= Bốn nơi lớn trên đảo, mỗi nơi đúng một việc =================
     Trường học (tầng 1 học, tầng 2 chơi mà học), Hải đăng (nói với Thầy), Cửa hàng (mua sắm), Phòng của em (xem mình tới đâu).
     Đảo (class3d-world.js), sảnh Trường học (class3d-school.js), bảng "Em muốn đi đâu?" đều đọc danh sách này. rm: số phòng trong class3d.js. */
  var IC = { nhanh: 'M13 2L5 14h6l-1 8 8-12h-6z', g9g: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', g9l: 'M4 13v5M4 14a8 8 0 0 1 16 0v4M4 13h3v7H4zM17 13h3v7h-3z', dai: 'M4 20l4-8M14 20l-4-8M9 13V8M4 9l12-5 2 4.500-12 5zM18 5l3-1 1 3-3 1', dai1: 'M4 20h17M6 20v-7M11 20V6M16 20v-10', dai2: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 4-7 8-7s7 2 8 7', school: 'M3 10l9-6 9 6M5 9v11h14V9M10 20v-5h4v5M12 4V1.5h4', week: 'M3 20l7-13 4 7 2-3 5 9zM10 7V2l5 2-5 2', voc: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', prac: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', lib: 'M3 9l9-5 9 5zM6 10v8M10 10v8M14 10v8M18 10v8M3 20h18',
    nine: 'M12 3l2.7 5.6 6.1.8-4.500 4.300 1.100 6.100L12 16.900l-5.400 2.900 1.100-6.100L3.200 9.400l6.100-.8z', vai: 'M4 5c3-1.500 6-1.500 8 0v7c0 3-2 5-4 6-2-1-4-3-4-6zM12 8c2.500-1 5.500-1 8 0v6c0 3-2 5-4 6-1-.500-2-1.300-2.800-2.300M6.500 9h.01M9.500 9h.01M6.500 13c1 1 2 1 3 0', clinic: 'M6 3v5a5 5 0 0 0 10 0V3M11 13v3a5 5 0 0 0 9 2M20 14a2 2 0 1 0 0 .01', hosp: 'M4 21V7l8-4 8 4v14zM12 8v6M9 11h6M10 21v-4h4v4', mart: 'M3 4h3l2.500 11h10L21 7H7M9.500 20a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM17 20a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z', rest: 'M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-3 2-3 8 0 9v9', talk: 'M3 4h13v9H9l-4 3.500V13H3zM19 8h2v9h-2v3.500L15 17h-4', film: 'M3 6h18v12H3zM7 6v12M17 6v12M3 12h4M17 12h4', food: 'M4 11a8 6 0 0 1 16 0zM3 14h18M5 17h14v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z',
    sol: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.500 10v.01M15.500 10v.01M8 14.500c2 2.500 6 2.500 8 0',
    pk: 'M5 4l10 10M19 4L9 14M5.500 13.500l5 5M18.500 13.500l-5 5M8 16l-3.500 3.500M16 16l3.500 3.500', cls: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 2.500-6 6-6s6 2 6 6M16 11a2.700 2.700 0 1 0 0-5.400M17 14c3 0 5 2 5 6', sea: 'M10 9l-2 11h8l-2-11zM9 9h6V5H9zM8 5h8M12 2v3M3 6l4 1M21 6l-4 1', letter: 'M3 6h18v12H3zM3 7l9 7 9-7', fix: 'M5 3h11l3 3v15H5zM8.500 13l2.500 2.500 4.500-5', his: 'M12 7.500V12l3 2M4.500 9A8 8 0 1 1 4 12M4 4.500V9h4.500',
    chieu: 'M13 2L4 14h7l-1 8 10-13h-7z', shop: 'M5 8h14l-1 12H6zM9 11V7a3 3 0 0 1 6 0v4', skin: 'M8 3l4 3 4-3 5 4-3 4-2-1v11H8V10l-2 1-3-4z', pet: 'M12 12.500c-3 0-5 3-5 5.200S9.200 20.500 12 20.500s5-.6 5-2.800-2-5.200-5-5.200zM5.500 11v.01M9.500 6.500v.01M14.500 6.500v.01M18.500 11v.01', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', score: 'M4 20h16M7 20v-6M12 20V6M17 20v-9', badge: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13l-2 8 5-3 5 3-2-8', fame: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8' };
  function pkOpen(){ var h = $('c3dHost'), b = h && h.shadowRoot.getElementById('bPk'); if(b) b.click(); }
  /* bài theo sách Solution (js/solution.js): chỉ tải khi có người mở */
  function sol(n){ if(window.I8_SOL) return I8_SOL.open(n || 1); var s = document.createElement('script'); s.src = 'js/solution.js'; s.onload = function(){ I8_SOL.open(n || 1); }; s.onerror = function(){ s.remove(); }; document.head.appendChild(s); }
  /* nơi nhập vai của Communication: mỗi nơi một phòng 3D, học sinh đóng vai và nói tiếng Anh như ngoài đời */
  function nav(){
    var id = GATE ? GATE.id() : 'ielts', gt = id === 'gt', w = W.week(), g = W.prog(w), D = due().length, n = words().length;
    var week = { k: 'week', n: 'Bài tuần', rm: 7, c: '#5fb04c', s: 'Tuần ' + w + (g && g.n ? ', xong ' + g.d + '/' + g.n : '') }, voc = { k: 'voc', n: 'Từ vựng', rm: 6, c: '#8f73e6', s: D ? D + ' từ cần ôn' : n ? n + ' từ trong sổ' : 'Sổ từ của em', due: D },
      /* khu IELTS: Rạp phim và các nơi đóng vai nằm trong bảng Luyện thêm, phần Speaking (LY trong js/kho-app.js) */
      film = { k: 'film', n: 'Rạp phim', rm: 3, c: '#e0444f', s: 'Lồng tiếng phim' }, pk = { k: 'pk', n: 'Đấu PK', f: pkOpen, c: '#c8322a', s: 'Thi đấu với bạn' }, cls = { k: 'cls', n: 'Học cùng bạn', rm: 0, c: '#2f9f88', s: 'Hẹn giờ, học chung' };
    /* khu Đóng vai đời thật: mỗi nơi một thẻ. Dựng xong siêu thị, bệnh viện lớn… thì bỏ soon và thêm rm (số phòng 3D) là mở */
    var food = { k: 'food', n: 'Phòng Food', rm: gt ? 15 : 1, c: '#e6a012', s: 'Nấu ăn, học từ' }, vai = { k: 'vai', n: 'Đóng vai đời thật', c: '#d9486f', s: 'Nhà hàng, phòng khám', l: [{ k: 'rest', n: 'Nhà hàng', rm: 14, c: '#d9486f', s: 'Làm phục vụ, đầu bếp hoặc khách' }].concat(gt ? [] : [{ k: 'food', n: food.n, rm: 1, c: food.c, s: 'Nấu ăn, học từ về món ăn' }], [{ k: 'clinic', n: 'Phòng khám', rm: 18, c: '#3f87c9', s: 'Làm bác sĩ hoặc bệnh nhân' }, { k: 'mart', n: 'Siêu thị', c: '#3ba567', s: 'Sắp mở', soon: 1 }]) };
    var MG = window.I8_MG, mo9 = function(k){ return function(){ MG.open(k); }; }, T9 = id === 'g9' && MG ? MG.tien(MG.muc()) : null, d9 = function(i){ return 'Xong ' + T9[i][2] + '/' + T9[i][3] + ' màn'; };
    var t1 = T9 ? [{ k: 'g9g', n: 'Ngữ pháp', f: mo9('g'), c: '#6a4ce2', s: d9(0) }, { k: 'lib', n: 'Reading', f: mo9('r'), c: '#1f7a5c', s: 'Đọc và chơi với câu chữ' }, { k: 'g9l', n: 'Listening', f: mo9('l'), c: '#c2571a', s: 'Nghe từng từ, từng câu' }, { k: 'voc', n: 'Nhà từ vựng', f: mo9('v'), c: '#1f66b0', s: MG.tuHoc() + ' từ đã học' }] : gt ? [week, voc, food, { k: 'talk', n: 'Phố nói chuyện', rm: 12, c: '#f08a2c', s: 'Gặp 8 người' }]
      : [week, voc, id === 'g9' ? { k: 'nine', n: 'Góc Lớp 9', rm: 13, c: '#2fae7c', s: 'Luyện thi vào 10' } : { k: 'prac', n: 'Luyện thêm', rm: 8, c: '#f08a2c', s: 'Đủ bốn kỹ năng' }, { k: 'lib', n: 'Thư viện', rm: 9, c: '#b9834a', s: 'Sách, video, PDF' }];
    var out = { id: id, places: [
      { k: 'school', n: 'Trường học', d: 'Vào đây để học', rm: 16, c: '#2f9f88', t1: { n: gt ? 'Tầng 1: Học nói' : 'Tầng 1: Học', l: t1 }, t2: { n: gt ? 'Tầng 2: Chơi mà nói' : 'Tầng 2: Chơi mà học', l: (id === 'ielts' ? [pk, cls] : [film, vai, pk, cls]).concat(gt ? [{ k: 'sol', n: 'Solution Pre-Intermediate', rm: 21, c: '#8a1c7c', s: 'Unit 1: How do you feel?' }] : []).concat(T9 ? [{ k: 'nine', n: 'Phòng Lớp mất gốc', rm: 13, c: '#2fae7c', s: 'Chọn bàn, chọn mức' }] : []) } },
      { k: 'sea', n: 'Hải đăng', d: 'Nói với Thầy', rm: 11, c: '#f0705a', l: [{ k: 'letter', n: owner ? 'Thư của học sinh' : 'Viết thư cho Thầy' }, owner ? { k: 'his', n: 'Lịch sử học sinh', f: function(){ if(window.I8_TKT) I8_TKT.open('his'); else W.page('speakcheck'); } } : { k: 'fix', n: 'Lời Thầy nhắn' }] },
      { k: 'shop', n: 'Cửa hàng', d: 'Mua và thay đồ', rm: 2, c: '#3f9fdc', l: [{ k: 'skin', n: 'Skin' }, { k: 'chieu', n: 'Skill' }, { k: 'pet', n: 'Animal' }, { k: 'home', n: 'Tủ đồ của em' }] },
      { k: 'home', n: owner ? 'Phòng của Thầy' : 'Phòng của em', d: owner ? 'Bài và điểm của lớp' : 'Xem mình tới đâu', rm: owner ? -1 : 10, f: owner ? function(){ W.page('class'); } : null, c: '#ef7d8f', l: owner ? [{ k: 'score', n: 'Lớp của Thầy' }, { k: 'fame', n: 'Thống kê lớp', f: function(){ I8_TKT.open('tk'); } }] : [{ k: 'score', n: 'Điểm và tiến độ' }, { k: 'badge', n: 'Huy hiệu, chuỗi ngày' }, { k: 'fame', n: 'Bảng vinh danh' }] }] };
    if(owner && window.I8_QS) out.places.push({ k: 'dai', n: 'Đài quan sát', d: 'Học sinh cần gì', rm: -1, f: function(){ I8_QS.open(); }, c: '#2f6fd0', l: [{ k: 'dai1', n: 'Biểu đồ của lớp' }, { k: 'dai2', n: 'Từng học sinh' }] });
    out.places.forEach(function(p){ p.ic = IC[p.k]; (p.l || p.t1.l.concat(p.t2.l)).forEach(function(q){ q.ic = IC[q.k]; if(q.l){ q.l.forEach(function(z){ z.ic = IC[z.k]; }); return; } if(q.rm == null && !q.f){ q.rm = p.rm; q.f = p.f; } }); }); return out;
  }
  /* ================= Hôm nay em học: ba việc, xong việc nào đánh dấu việc đó =================
     Dấu "đã làm hôm nay" lấy từ sổ XP; việc không có trong sổ thì các phòng gọi W.mark('film' | 'food' | 'cafe' | 'voc'). */
  function mark(k){ put('i8-did-' + k, today()); emit('did', k); }
  function did(k, re){ if(get('i8-did-' + k) === today()) return true; var L = window.I8_LED; if(!re || !L || !L.ready()) return false; var t = L.today(); return L.rows().some(function(r){ return r.day === t && re.test(String(r.code || '')); }); }
  function plan(){
    if(W.track && W.track() === 'g9' && window.I8_MG) return I8_MG.ba().sort(function(a, b){ return a.ok - b.ok; }).slice(0, 3);
    /* cùng danh sách với góc "Việc hôm nay" (js/hom-nay.js): ba việc nên làm trước, bấm là vào thẳng bài */
    var T = window.I8_TODAY, A = []; try{ A = T ? T.plan() : []; }catch(e){} if(A.length) return A.filter(function(p){ return !p.ok; }).concat(A.filter(function(p){ return p.ok; })).slice(0, 3).map(function(p){ return { k: p.k, rm: 8, t: T.names[p.k][0] + ': ' + p.a.t, s: p.a.s, ok: p.ok, f: function(){ T.go(p); } }; });
    var gt = GATE && GATE.id() === 'gt', w = W.week(), L = W.skills(w).filter(function(q){ return !q.x; }), nx = L.filter(function(q){ return !q.ok; })[0], D = due().length, day = Math.floor((Date.now() + 252e5) / 864e5), P = [];
    P.push({ k: 'week', rm: 7, t: 'Bài tuần ' + w + (nx ? ': ' + nx.n : ''), s: L.length ? 'Xong ' + L.filter(function(q){ return q.ok; }).length + '/' + L.length + ' phần' : 'Thầy chưa giao bài', ok: L.length > 0 && !nx, f: nx ? function(){ W.open(w, nx.el); } : null });
    P.push(gt ? { k: 'cafe', rm: 14, t: 'Phục vụ khách ở Nhà hàng', s: 'Nói tiếng Anh với khách', ok: did('cafe') } : { k: 'voc', rm: 6, t: D ? 'Ôn từ vựng' : 'Thêm 1 từ mới', s: D ? D + ' từ đến hạn' : 'Sổ có ' + words().length + ' từ', ok: did('voc') || !D && W.today() > 0 });
    var G = [{ k: 'film', rm: 3, t: 'Lồng tiếng 1 phim', s: 'Phim tự lưu cho Thầy nghe', ok: did('film', /^k_D/) }, { k: 'food', rm: 1, t: 'Nấu 1 món ở Phòng Food', s: 'Học từ về món ăn', ok: did('food', /^kd_c[345]$/) }, { k: 'prac', rm: 8, t: 'Chơi 1 trò luyện thêm', s: 'Trong phòng Luyện thêm', ok: did('arc', /^k_[^D]/) }];
    P.push(gt ? G[0] : G[day % 3]); return P;
  }

  var W = window.I8_WORLD = {
    nav: nav, sol: sol, plan: plan, web: function(){ return WEB; }, veWeb: function(){ location.hash = '#' + (truoc && truoc !== 'room' ? truoc : home().slice(1)); }, phong: phong, home: home, mark: mark, hg: HG,
    /* đổi bản: sang 3D thì mở ngay tại chỗ (rm: vào thẳng phòng đó, id: mở thẳng trò đó); sang bản nhẹ thì tải lại trang cho máy nhả hết bộ nhớ của 3D */
    co3d: function(){ return GL; }, sang3d: function(rm, id){ if(!GL) return; if(WEB && rm != null) return phong(rm, 1); if(WEB && id != null){ no3 = false; if(NHE) NHE.show(false); dich = { rm: -1 }; window.dispatchEvent(new CustomEvent('i8:play3d', { detail: { id: id } })); return; } put('i8-ban', '3d'); again(); if(rm != null || id != null) setTimeout(function(){ window.dispatchEvent(new CustomEvent(id != null ? 'i8:play3d' : 'i8:room3d', { detail: { rm: rm, id: id } })); }, 60); },
    sangNhe: function(){ put('i8-ban', 'web'); var luu = false; try{ sessionStorage.setItem('i8-gate', '1'); luu = sessionStorage.getItem('i8-gate') === '1' && get('i8-ban') === 'web'; }catch(e){} /* trình duyệt không cho nhớ thì đổi ngay tại chỗ, khỏi hỏi lại từ đầu */ if(!luu){ WEB = true; return W.veWeb(); } location.hash = home(); location.reload(); }, nhe: nhe, room: function(n){ emit('room', n); },
    doing: doing, here: here,
    /* khu đang học: mã, tên, góc luyện riêng; đổi khu thì mở lại cổng */
    track: function(){ return GATE ? GATE.id() : 'ielts'; }, trackName: function(){ return GATE ? GATE.name() : 'IELTS'; }, corner: function(){ var t = trk(); return t ? t.room : 8; }, T: trk, kho: TRK.kho,
    gate: GATE ? function(){ GATE.open({ again: 1 }); } : null, gated: function(){ return !!(GATE && GATE.isOpen()); }, landed: function(){ var L = land || []; land = null; L.forEach(function(f){ f(); }); },
    wkBox: function(n){ return WK[n] || null; },
    docs: docs, me: me, hm: hm, task: function(t){ if(t.kind === 'trk'){ var q = trk(); if(q) q.open(t.w, t.key); return; } I8_WEEKMSG.go(t); },
    cur: function(){ var t = trk(); return t ? t.max() : window.CLS_CUR_WEEK || 1; }, skills: function(n){ var t = trk(); return t ? t.skills(n) : skills(n); }, open: function(n, d){ var t = trk(); if(t) t.open(n, d); else openSkill(n, d); }, books: books, book: book, write: write, prac: prac,
    name: 'Lớp của thầy Long', at: 5, on: [], lite: lite, setLite: setLite, owner: function(){ return owner; },
    words: words, due: due, /* tuần đang học: tuần này chưa có bài thì lấy tuần mới nhất đã có bài */
    week: function(){ var t = trk(); if(t) return t.week(); var c = window.CLS_CUR_WEEK || 1; for(var n = c; n > 0; n--) if(WK[n]) return n; return c; },
    /* tuần n đã làm được bao nhiêu phần bài */
    prog: function(n){ try{ var t = trk(); if(t) return n <= t.max() ? t.prog(n) : null; var w = window.I8_WEEKDATA && I8_WEEKDATA(n); if(!w) return null; var s = w.stat, d = s.done.length, k = s.tk.length; if(s.hasV){ k++; if(s.vSub) d++; } return { d: d, n: k }; }catch(e){ return null; } },
    today: function(){ var t = today(); return words().filter(function(d){ return String(d.at || '').slice(0, 10) === t || (d.at && new Date(d.at).toDateString() === new Date().toDateString()); }).length; },
    once: function(k){ try{ if(localStorage.getItem('i8-world-' + k)) return false; localStorage.setItem('i8-world-' + k, '1'); }catch(e){} return true; },
    /* 3D hỏng giữa chừng: lần này dùng bản nhẹ, lần sau mở web vẫn thử lại */
    no3: function(){ return no3; }, fail: function(){ light(); W.landed(); },
    page: function(h){ location.hash = '#' + h; }, word: word, free: free, fixed: function(){ tap('.fb-bell'); },
    review: function(){ var b = $('rvStart'); if(b && !b.disabled){ b.click(); return true; } return false; },
    menu: function(){
      /* menu Thêm chỉ còn việc cài đặt. Việc học, thư từ, mua sắm nằm trong bốn tòa nhà */
      var M = [], sp = $('tabSpk');
      if(owner) M.push({ t: 'Lớp của Thầy', f: function(){ W.page('class'); } }, { t: 'Nhắn cả lớp', f: function(){ tap('.nt-btn'); } });
      if(sp && !sp.hidden) M.push({ t: owner ? 'Lịch sử học sinh' : 'Hỏi Speaking', f: function(){ W.page('speakcheck'); } });
      if(GATE) M.push({ t: 'Đổi khu học', f: W.gate });
      return M.concat([{ t: 'Đổi sang bản web', f: W.sangNhe }, { t: 'Bớt hiệu ứng 3D: ' + (lite() ? 'bật' : 'tắt'), f: function(b){ var v = !lite(); setLite(v); b.lastChild.textContent = 'Bớt hiệu ứng 3D: ' + (v ? 'bật' : 'tắt'); } }]);
    }
  };
  /* qua cổng là vào sảnh 3D: đợi sảnh dựng xong rồi cổng mới mở ra. Trang phẳng thì tới thẳng lộ trình của khu */
  var land = [];
  if(GATE){
    GATE.on(function(){ emit('track'); });
    GATE.enter = function(id, o){
      if(window.I8_ZONE) I8_ZONE.set(id); if(WEB){ if(location.hash === home()) route(); else location.hash = home(); window.scrollTo(0, 0); return Promise.race([webJs().catch(function(){}), new Promise(function(ok){ setTimeout(ok, 6000); })]); } if(no3){ if(location.hash === '#room') route(); else location.hash = '#room'; window.scrollTo(0, 0); return nhe().then(function(n){ return n.san(); }).then(function(){ if(no3 && NHE) NHE.show(true, false); }, function(){}); }
      var i = window.C3D && C3D.inst; if(location.hash !== '#room') location.hash = '#room'; if(o && o.again && o.changed && i && i.go) setTimeout(function(){ i.go(5); }, 0);
      return Promise.race([new Promise(function(ok){ if(!land) ok(); else land.push(ok); }), new Promise(function(ok){ setTimeout(ok, 12000); })]);
    };
  }
  /* bước chọn bản ở cổng. Máy không có 3D thì khỏi hỏi */
  if(GATE && GL) GATE.ban = { nen: function(){ return YEU ? 'web' : ''; }, last: function(){ var k = get('i8-ban') || ''; return k === 'nhe' ? 'web' : k; }, take: function(k){ put('i8-ban', k); if(k === 'web'){ if(!WEB){ WEB = true; no3 = YEU; clearInterval(slowT); esc.hidden = true; if(window.C3D && C3D.inst) C3D.inst.hide(); H.classList.remove('c3d-on'); if(w0) w0.hidden = true; } } else if(WEB) again(); } };
  /* đo độ mượt của 3D ở máy này để lần sau gợi ý đúng bản. Số đo lấy từ js/theo-doi.js */
  setTimeout(function(){ var M = window.I8_MAY, q = [0, 0], g = 0, f = M && M.nhan; if(!f) return; M.nhan = function(fps, giay){ q[1] += giay; if(fps < 24) q[0] += giay; if(q[1] >= 25 && q[1] - g > 12){ g = q[1]; put('i8-muot', JSON.stringify([Math.round(q[0]), Math.round(q[1])])); } return f.apply(this, arguments); }; }, 3000);
  var dq = 0;
  window.addEventListener('i8:words', function(){ W.on.forEach(function(f){ f('words'); }); });
  new MutationObserver(function(){ var on = B.classList.contains('rv-focus'); if(on !== W.busy){ W.busy = on; if(on) dq = due().length; else if(due().length <= Math.max(0, dq - 5)) mark('voc'); /* ôn được từ 5 từ trở lên mới tính là đã ôn hôm nay */ W.on.forEach(function(f){ f(on ? 'review' : 'reviewed'); }); } }).observe(B, { attributes: true, attributeFilter: ['class'] });

  if(w0){ w0.querySelector('b').textContent = W.name; w0.querySelector('span').textContent = 'Đang mở cổng…'; w0.style.background = '#2a8fb8'; }
  var st = el('style'); st.textContent =
    '.w3-bar{display:none}.w3-esc{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483300;min-height:52px;border:0;border-radius:18px;padding:8px 24px;font:800 17px/1.2 "Baloo 2",system-ui,sans-serif;color:#2b2440;background:#ffc53d;box-shadow:0 4px 0 #2b244040;white-space:nowrap;cursor:pointer}.w3-esc[hidden]{display:none}'
  + 'html.c3d-on body>.ach-modal,html.c3d-on body>.fb-toast,html.c3d-on body>.fb-panel,html.c3d-on body>.nt-panel{z-index:2147483200!important}html.c3d-on body>.nt-ov{z-index:2147483250!important}'
  + 'html.w3-scr{background:#2a8fb8!important}html.w3-scr body{background:none!important}html.w3-scr body::before,html.w3-scr body::after,html.w3-scr .bg-gym{display:none!important}'
  + 'html.w3-scr .dsb,html.w3-scr .dsb-burger,html.w3-scr .dsb-scrim,html.w3-scr nav.tabs,html.w3-scr header.top,html.w3-scr .hype,html.w3-scr .vs-btn,html.w3-scr .theme-btn,html.w3-scr .skin-btn,html.w3-scr #zoneSw,html.w3-scr .dp-gstreak,html.w3-scr body.dash .wrap::before{display:none!important}'
  + 'html.w3-scr .fb-bell{top:13px;right:148px}html.w3-scr .nt-btn{top:13px;right:204px}@media(max-width:640px){html.w3-scr .nt-btn{display:none}}'
  + 'html.w3-scr body>.wrap,html.w3-scr body.dash>.wrap{max-width:1180px!important;margin:78px auto 40px!important;padding:24px clamp(14px,2.6vw,34px) 60px!important;background:var(--d-bg,var(--bg,#fffaf0));border-radius:28px;box-shadow:0 10px 0 #1b244030,0 30px 60px #1b244040;min-height:calc(100vh - 130px);animation:w3In .32s cubic-bezier(.2,.9,.3,1.1)}'
  + '@keyframes w3In{from{transform:translateY(26px) scale(.985);opacity:0}}html.w3-scr body>.wrap{animation-fill-mode:backwards}'
  + 'html.w3-scr .w3-bar{display:flex;position:fixed;left:14px;right:14px;top:12px;z-index:88;align-items:center;gap:10px;pointer-events:none;font:700 16px/1.2 "Baloo 2",system-ui,sans-serif;color:#2b2440}'
  + '.w3-bar>*{pointer-events:auto}.w3-bar button{display:flex;align-items:center;gap:7px;min-height:48px;border:0;border-radius:18px;padding:6px 18px 6px 12px;font:inherit;font-weight:800;color:#2b2440;background:#fffaf0;box-shadow:0 4px 0 #2b244030;cursor:pointer}.w3-bar button:active{transform:translateY(2px);box-shadow:0 2px 0 #2b244030}.w3-bar button:focus-visible{outline:3px solid #2b2440;outline-offset:2px}'
  + '.w3-bar svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.w3-bar .w3-add{background:#ffc53d;margin-left:auto}.w3-ttl{background:#fffaf0;border-radius:18px;padding:12px 18px;box-shadow:0 4px 0 #2b244030}'
  + 'html.c3d-on body>.vs-panel,html.c3d-on body>#rv{z-index:2147483200!important}.w3-ov{position:fixed;inset:0;z-index:2147483100;display:grid;place-items:center;padding:14px;background:#16263c66}html.w3-scr .vs-panel{top:72px;z-index:95}'
  + 'html.w3-hubon,html.w3-hubon body{overflow:hidden!important}.w3-hub{position:fixed;inset:0;z-index:2147481000;overflow:auto;padding:clamp(18px,4vh,44px) clamp(14px,4vw,56px) 96px;background:linear-gradient(#8fd6f2,#c9ecf5 42%,#e8f6df);color:#2b2440;font:600 17px/1.35 "Baloo 2",system-ui,sans-serif}.w3-hub[hidden]{display:none}'
  + '.hb-h{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 18px;max-width:1180px;margin:0 auto 18px}.hb-h h1{margin:0;font-size:clamp(28px,5vw,44px);font-weight:800;line-height:1.1;letter-spacing:-.01em}.hb-z,.hb-r{min-height:48px;border:0;border-radius:18px;padding:6px 20px;font:inherit;font-weight:800;color:#2b2440;background:#ffc53d;box-shadow:0 4px 0 #2b244030;cursor:pointer}'
  + '.hb-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,262px),1fr));gap:16px;max-width:1180px;margin:0 auto;align-items:start}.hb-c{display:grid;gap:8px;padding:14px;border-radius:26px;background:#fffaf0;border-top:10px solid var(--c);box-shadow:0 8px 0 #1b244026}.hb-c h2{display:flex;align-items:center;gap:10px;margin:2px 4px 4px;font-size:24px;font-weight:800;line-height:1.1;color:#2b2440}'
  + '.w3-hub svg{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:2.200;stroke-linecap:round;stroke-linejoin:round}.hb-b{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;border:0;border-radius:18px;padding:8px 14px;font:inherit;text-align:left;color:#2b2440;background:color-mix(in srgb,var(--c) 16%,#fffaf0);cursor:pointer}.hb-b span{min-width:0;flex:1}.hb-b b{display:block;font-size:19px;font-weight:800;line-height:1.15}.hb-b small{display:block;font-size:15px;font-weight:600;color:#574f6e}.hb-b em{font-style:normal;font-weight:800;min-width:30px;border-radius:12px;padding:3px 8px;text-align:center;background:#c8322a;color:#fff}'
  + '.hb-b:active,.hb-z:active,.hb-r:active{transform:translateY(2px)}@media(hover:hover){.hb-b:hover{background:color-mix(in srgb,var(--c) 30%,#fffaf0)}}.w3-hub button:focus-visible{outline:3px solid #2b2440;outline-offset:2px}.hb-f{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;max-width:1180px;margin:18px auto 0;font-size:16px;color:#3f3a58}'
  + 'html.w3-hubon .fb-toast,html.w3-hubon .fb-panel{z-index:2147483200!important}html.w3-hubon .fb-bell,html.w3-hubon .nt-btn{z-index:0!important}'
  + '.w3-card{width:min(760px,100%);max-height:calc(100vh - 28px);overflow-y:auto;border-radius:26px;background:var(--surface,#fff);box-shadow:0 10px 0 #1b244040}.w3-card .gm-box{margin:0!important;border-radius:26px!important}'
  + 'html.c3d-on body.rv-focus #rv{inset:0!important;margin:auto!important;width:min(780px,calc(100vw - 24px));height:fit-content;max-height:calc(100vh - 28px);padding:20px clamp(16px,4vw,40px) 26px!important;border-radius:26px!important;box-shadow:0 10px 0 #1b244040,0 0 0 200vmax #16263c66}'
  + '@media(max-width:640px){.w3-bar .w3-ttl{display:none}html.w3-scr body>.wrap,html.w3-scr body.dash>.wrap{margin:70px 0 0!important;border-radius:24px 24px 0 0;padding-inline:12px!important}}';
  document.head.appendChild(st);
  clockAt(); H.classList.add('w3'); if(lite()) H.classList.add('w3-lite'); if(WEB){ if(w0) w0.hidden = true; webJs().catch(function(){}); } else slow();
  if(!entry || entry === 'world' || !location.hash){ if(WEB){ location.hash = home(); route(); } else location.hash = '#room'; } else if(WEB && entry === 'room') location.hash = home(); else route();
})();
