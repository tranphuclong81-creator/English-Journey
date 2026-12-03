/* ---------- Tidy: teacher notice banner, notice board on top of the room, folded extra tasks ---------- */
(function(){
  // English UI words (must be added before i18n-runtime.js reads the dictionary)
  var D = window.I8_I18N = window.I8_I18N || {};
  D['Thông báo của thầy'] = 'Notice from your teacher';
  D['Xem bảng tin'] = 'See all notices';
  D['Ẩn thông báo này'] = 'Hide this notice';
  D['Xem nhiệm vụ hệ thống ▾'] = 'Show system tasks ▾';
  D['Ẩn nhiệm vụ hệ thống ▴'] = 'Hide system tasks ▴';
  D['Xem tủ đồ trang phục ▾'] = 'Show the wardrobe ▾';
  D['Ẩn tủ đồ ▴'] = 'Hide the wardrobe ▴';

  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function p2(n){ return String(n).padStart(2, '0'); }
  function fmt(iso){ var d = new Date(iso); return isNaN(d) ? '' : p2(d.getHours()) + ':' + p2(d.getMinutes()) + ' · ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1); }

  /* ---- 1. the study room: notice board goes to the top ---- */
  var room = document.getElementById('viewRoom'), board = document.getElementById('rmBoard'), main = room && room.querySelector('.rm-main');
  if(room && board && main) room.insertBefore(board, main);

  /* ---- 2. weekly roadmap: newest teacher notice as a banner (shown for 7 days, can be hidden) ---- */
  var HK = 'i8-td-hide', DAYS = 7, road = document.getElementById('viewRoad'), banner = null;
  function hidden(){ try{ return JSON.parse(localStorage.getItem(HK) || '[]') || []; }catch(e){ return []; } }
  function drawBanner(){
    if(!road) return;
    var K = window.I8_NOTICE_KINDS || {}, h = hidden(), now = Date.now();
    var m = (window.I8_NOTICES || []).filter(function(x){ var t = Date.parse(x.at); return x.text && !isNaN(t) && now - t < DAYS * 864e5 && h.indexOf(x.id) < 0; })[0];
    if(!m){ if(banner){ banner.remove(); banner = null; } return; }
    if(banner && banner.dataset.id === m.id) return;
    var fresh = !banner;
    if(banner) banner.remove();
    var k = K[m.kind] || ['📣', 'Thầy nhắn'];
    banner = el('div', 'td-nb' + (fresh ? ' td-new' : '')); banner.dataset.id = m.id; banner.setAttribute('role', 'status');
    banner.appendChild(el('div', 'td-ic', k[0]));
    var b = el('div'); b.appendChild(el('div', 'td-k', 'Thông báo của thầy')); b.appendChild(el('div', 'td-t', m.text));
    var meta = el('div', 'td-m', fmt(m.at) + ' · '); var a = el('a', null, 'Xem bảng tin'); a.href = '#room'; meta.appendChild(a); b.appendChild(meta);
    banner.appendChild(b);
    var x = el('button', 'td-x', '×'); x.type = 'button'; x.title = 'Ẩn thông báo này'; x.setAttribute('aria-label', 'Ẩn thông báo này');
    x.addEventListener('click', function(){ var s = hidden(); s.push(m.id); try{ localStorage.setItem(HK, JSON.stringify(s.slice(-50))); }catch(e){} drawBanner(); });
    banner.appendChild(x);
    var head = road.querySelector('.week-head'); road.insertBefore(banner, head || road.firstChild);
  }
  window.addEventListener('i8:notices', drawBanner);
  drawBanner();

  /* ---- 3. today's tasks: system tasks and wardrobe folded behind one button each ---- */
  var quest = document.getElementById('rmQuest');
  function tg(cls, more, less){
    var b = el('button', 'td-tg'); b.type = 'button';
    function set(){ var on = quest.classList.contains(cls); b.textContent = on ? less : more; b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    b.addEventListener('click', function(){ quest.classList.toggle(cls); set(); });
    set(); return b;
  }
  function decorate(){
    if(!quest) return;
    var list = document.getElementById('qList'), ward = document.getElementById('qWard');
    var sh = list && list.querySelector('.qs-sys-h');
    if(sh && !list.querySelector('.td-tg')){
      var rows = list.querySelectorAll('.qs-sys'), done = list.querySelectorAll('.qs-sys.done').length;
      var t = tg('td-sys', 'Xem nhiệm vụ hệ thống ▾', 'Ẩn nhiệm vụ hệ thống ▴');
      sh.textContent = sh.textContent.replace(/\s*\(\d+\/\d+\)$/, '') + ' (' + done + '/' + rows.length + ')';
      list.insertBefore(t, sh.nextSibling);
    }
    if(ward && ward.firstChild && !ward.querySelector('.td-tg')) { var bar = ward.querySelector(':scope > .wd-bar'); ward.insertBefore(tg('td-wd', 'Xem tủ đồ trang phục ▾', 'Ẩn tủ đồ ▴'), bar ? bar.nextSibling : ward.children[1] || null); }
  }
  window.addEventListener('i8:quests', decorate);
  if(quest) new MutationObserver(function(){ decorate(); }).observe(quest, { childList: true, subtree: true });
  decorate();
})();
