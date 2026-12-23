
/* ---------- Đại sảnh thành tích: các cửa sổ chi tiết. Chỉ hiển thị lại dữ liệu sẵn có (XP, huy hiệu của tab Thành tựu, doc phòng học) ---------- */
(function(){
  var ov = null, body = null, titleEl = null, stack = [], period = 'week';
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function data(){ return (window.I8_HALL_DATA && I8_HALL_DATA.players()) || []; }
  function badges(){ return (window.I8_ACH && I8_ACH.badges()) || []; }
  function levels(){ return (window.I8_XPSTAT && I8_XPSTAT.levels()) || []; }
  function hv(p, per){ var r = rank(per).filter(function(x){ return x.p.id === p.id; })[0]; return r ? r.v : 0; }
  function rank(per){ try{ return I8_ISO.hallRank(per) || []; }catch(e){ return []; } }
  /* bảng giờ học có thêm tên các bạn đồng hành trong game (js/class3d-pals.js); chỉ lúc hiện bảng, số liệu lớp giữ nguyên */
  function withPals(rows, per){
    var P = window.I8_PALS; if(!P) return rows; var d = new Date(), f = function(x){ return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }, s = new Date(d), e = new Date(d);
    s.setHours(12, 0, 0, 0); e.setHours(12, 0, 0, 0); if(per === 'week' || per === 'last'){ s.setDate(s.getDate() - (s.getDay() + 6) % 7 - (per === 'last' ? 7 : 0)); e = new Date(s); e.setDate(e.getDate() + 6); } else if(per === 'month') s.setDate(1); else s = new Date('2000-01-01T12:00:00');
    var L = P.mix(rows, f(s), f(e)), rk = 0, pv = -1; if(L === rows) return rows; L.forEach(function(r, i){ if(r.v !== pv){ rk = i + 1; pv = r.v; } r.rank = rk; }); return L;
  }
  function fmtH(sec){ sec = Math.round(sec || 0); if(sec < 3600) return Math.round(sec / 60) + ' phút'; var h = sec / 3600; return h >= 10 ? Math.round(h) + ' giờ' : (Math.round(h * 10) / 10) + ' giờ'; }
  function avatar(p, k){ try{ if(window.I8_ISO && I8_ISO.ready()){ var c = I8_ISO.thumbLook(p.lk, p.ou | 0, p.hc | 0, k || 2, p.id); if(c){ c.className = 'hl-av'; return c; } } }catch(e){} var s = el('span', 'rk-av', (p.name || '?').trim().slice(0, 2).toUpperCase()); return s; }
  function build(){
    if(ov) return;
    ov = el('div', 'fs-ov hl-ov'); ov.hidden = true;
    ov.innerHTML = '<div class="fs-box hl-box" role="dialog" aria-label="Đại sảnh thành tích"><div class="fs-bar"><b class="hl-t"></b><span class="hl-bk"></span><button type="button" class="fs-x" aria-label="Đóng">✕</button></div><div class="hl-body"></div></div>';
    document.body.appendChild(ov); body = ov.querySelector('.hl-body'); titleEl = ov.querySelector('.hl-t');
    ov.addEventListener('click', function(e){ if(e.target === ov) close(); });
    ov.querySelector('.fs-x').onclick = close;
    document.addEventListener('keydown', function(e){ if(ov && !ov.hidden && e.key === 'Escape'){ if(stack.length > 1) back(); else close(); } });
  }
  function close(){ if(ov) ov.hidden = true; stack = []; }
  function back(){ stack.pop(); var s = stack.pop(); if(s) show(s[0], s[1]); else close(); }
  function show(kind, arg){
    build(); stack.push([kind, arg]); ov.hidden = false; body.textContent = ''; body.scrollTop = 0;
    var bk = ov.querySelector('.hl-bk'); bk.textContent = ''; if(stack.length > 1){ var b = el('button', 'fs-tab', '← Quay lại'); b.type = 'button'; b.onclick = back; bk.appendChild(b); }
    ({ board: vBoard, profile: vProfile, me: vMe, wall: vWall, cabinet: vCabinet, trophy: vTrophy })[kind](arg);
  }
  function medalCard(b, st, ach, onClick){
    var on = !!ach[b.id], card = el('div', 'ach-item' + (on ? ' on' : '')); card.style.cursor = 'pointer'; card.tabIndex = 0;
    card.appendChild(window.I8_ACH.medal(b, on)); var tx = el('div', 'ach-tx'); tx.appendChild(el('b', null, b.name)); tx.appendChild(el('span', null, b.desc));
    if(on) tx.appendChild(el('span', 'ach-when', 'Đã mở' + (typeof ach[b.id] === 'string' ? ' · ' + ach[b.id].split('-').reverse().join('/') : '')));
    else if(st){ var have = Math.min(st[b.k] || 0, b.n), bar = el('span', 'ach-bar'), f = el('i'); f.style.width = (have / b.n * 100) + '%'; bar.appendChild(f); tx.appendChild(bar); tx.appendChild(el('span', 'ach-when', have + '/' + b.n)); }
    card.appendChild(tx); card.addEventListener('click', function(){ onClick(b); }); card.addEventListener('keydown', function(e){ if(e.key === 'Enter') onClick(b); }); return card;
  }
  function rarity(id){ var ps = data(), n = ps.filter(function(p){ return p.ach.indexOf(id) >= 0; }).length; return { n: n, t: ps.length }; }
  function vWall(){
    titleEl.textContent = '🏅 Tường thành tựu'; var bs = badges(), m = I8_ACH.mine(), ach = m.ach, got = Object.keys(ach).length;
    body.appendChild(el('p', 'hl-sub', 'Em đã mở ' + got + '/' + bs.length + ' huy hiệu. Đây chính là danh sách ở tab Thành tựu, bấm vào một huy hiệu để xem chi tiết.'));
    var gs = []; bs.forEach(function(b){ if(gs.indexOf(b.g) < 0) gs.push(b.g); });
    gs.forEach(function(g){ var sec = el('div', 'ach-group'); sec.appendChild(el('div', 'nb-week-title', g)); var grid = el('div', 'ach-grid');
      bs.filter(function(b){ return b.g === g; }).forEach(function(b){ grid.appendChild(medalCard(b, m.stats, ach, function(x){ detail(x); })); }); sec.appendChild(grid); body.appendChild(sec); });
  }
  function detail(b){
    var m = I8_ACH.mine(), on = !!m.ach[b.id], r = rarity(b.id), box = el('div', 'hl-detail'); box.appendChild(I8_ACH.medal(b, on));
    var tx = el('div'); tx.appendChild(el('h4', null, b.name)); tx.appendChild(el('p', null, b.desc)); tx.appendChild(el('p', 'hl-sub', 'Nhóm: ' + b.g + ' · Điều kiện: ' + b.desc));
    tx.appendChild(el('p', 'hl-sub', on ? '✅ Đã mở khoá' + (typeof m.ach[b.id] === 'string' ? ' ngày ' + m.ach[b.id].split('-').reverse().join('/') : '') : '🔒 Chưa mở khoá · tiến độ ' + Math.min(m.stats[b.k] || 0, b.n) + '/' + b.n));
    if(r.t) tx.appendChild(el('p', 'hl-sub', 'Độ hiếm: ' + r.n + '/' + r.t + ' bạn trong lớp đã mở huy hiệu này'));
    box.appendChild(tx); var old = body.querySelector('.hl-detail'); if(old) old.remove(); body.insertBefore(box, body.firstChild); box.scrollIntoView({ block: 'nearest' });
  }
  function vCabinet(){
    titleEl.textContent = '🗄️ Tủ huy hiệu'; var bs = badges(), m = I8_ACH.mine(), have = bs.filter(function(b){ return m.ach[b.id]; });
    body.appendChild(el('p', 'hl-sub', have.length ? 'Các huy hiệu em đã đạt được. Chỉ hiện huy hiệu có sẵn trong hệ thống.' : 'Em chưa mở huy hiệu nào, hãy học để mở huy hiệu đầu tiên!'));
    var sh = el('div', 'hl-shelf'); have.forEach(function(b){ var c = el('button', 'hl-med'); c.type = 'button'; c.appendChild(I8_ACH.medal(b, true)); c.appendChild(el('span', null, b.name)); c.onclick = function(){ show('wall'); setTimeout(function(){ detail(b); }, 0); }; sh.appendChild(c); }); body.appendChild(sh);
    var rb = (window.I8_HALL_DATA && I8_HALL_DATA.roomBadges && I8_HALL_DATA.roomBadges()) || [], me = data().filter(function(p){ return p.mine; })[0], own = (me && me.bd) || [];
    if(rb.length){ body.appendChild(el('div', 'nb-week-title', 'Huy hiệu phòng học')); var s2 = el('div', 'hl-shelf'); rb.forEach(function(b){ var on = own.indexOf(b.id) >= 0, c = el('div', 'hl-rb' + (on ? ' on' : '')); c.appendChild(el('i', null, b.ic)); c.appendChild(el('b', null, b.t)); c.appendChild(el('span', null, b.d)); s2.appendChild(c); }); body.appendChild(s2); }
  }
  function lvName(p){ var L = levels(); return L[p.lv | 0] ? L[p.lv | 0][1] : ''; }
  function profile(p, mine){
    titleEl.textContent = mine ? '🧑‍🎓 Hồ sơ thành tích của em' : '👤 Hồ sơ của ' + p.name;
    var top = el('div', 'hl-prof'); top.appendChild(avatar(p, 3)); var tx = el('div'); tx.appendChild(el('h3', null, p.name + (mine ? ' (em)' : '')));
    tx.appendChild(el('p', null, 'Cấp ' + ((p.lv | 0) + 1) + ' · ' + lvName(p))); tx.appendChild(el('p', 'hl-xp', '⭐ ' + (p.xa || 0) + ' XP tổng'));
    var st = window.I8_XPSTAT && I8_XPSTAT.get(); if(mine && st && st.next){ var bar = el('div', 'qb wd-bar hl-bar'), f = el('i'); f.style.width = Math.min(100, Math.round((st.a - st.base) / (st.next - st.base) * 100)) + '%'; bar.appendChild(f); tx.appendChild(bar); tx.appendChild(el('small', 'hl-sub', 'Còn ' + (st.next - st.a) + ' XP để lên cấp tiếp theo')); }
    top.appendChild(tx); body.appendChild(top);
    var ms = el('div', 'hl-ms'); [['🔥', (p.st || 0) + ' ngày', 'Chuỗi học hiện tại'], ['⏱️', fmtH(p.hr || 0), 'Tổng thời gian tập trung'], ['🏅', (p.ach || []).length + '/' + badges().length, 'Huy hiệu đã mở'], ['📚', (p.nw || 0) + ' tuần', 'Số tuần đã học'], ['📅', fmtH(hv(p, 'week')), 'Giờ học tuần này'], ['🗓️', fmtH(hv(p, 'month')), 'Giờ học tháng này']].forEach(function(a){ var c = el('div', 'hl-m'); c.appendChild(el('i', null, a[0])); c.appendChild(el('b', null, a[1])); c.appendChild(el('span', null, a[2])); ms.appendChild(c); }); body.appendChild(ms);
    var bs = badges().filter(function(b){ return (p.ach || []).indexOf(b.id) >= 0; });
    body.appendChild(el('div', 'nb-week-title', 'Huy hiệu đã mở (' + bs.length + ')')); var sh = el('div', 'hl-shelf'); bs.forEach(function(b){ var c = el('div', 'hl-med'); c.title = b.desc; c.appendChild(I8_ACH.medal(b, true)); c.appendChild(el('span', null, b.name)); sh.appendChild(c); }); if(!bs.length) sh.appendChild(el('p', 'hl-sub', 'Chưa có huy hiệu nào.')); body.appendChild(sh);
    var rb = (window.I8_HALL_DATA && I8_HALL_DATA.roomBadges && I8_HALL_DATA.roomBadges()) || [], own = p.bd || [], sp = rb.filter(function(b){ return own.indexOf(b.id) >= 0; });
    if(sp.length){ body.appendChild(el('div', 'nb-week-title', 'Huy hiệu phòng học')); var s2 = el('div', 'hl-shelf'); sp.forEach(function(b){ var c = el('div', 'hl-rb on'); c.appendChild(el('i', null, b.ic)); c.appendChild(el('b', null, b.t)); s2.appendChild(c); }); body.appendChild(s2); }
    if(mine){ var bw = el('button', 'fs-btn', 'Xem tường thành tựu'); bw.type = 'button'; bw.onclick = function(){ show('wall'); }; body.appendChild(bw); }
  }
  function vMe(){ var me = data().filter(function(p){ return p.mine; })[0]; if(!me){ titleEl.textContent = 'Hồ sơ'; body.appendChild(el('p', 'hl-sub', 'Chưa có dữ liệu của em, hãy ngồi vào phòng học trước nhé.')); return; } profile(me, true); }
  function palCard(p){
    titleEl.textContent = '👤 ' + p.name; var top = el('div', 'hl-prof'); top.appendChild(avatar(p, 3)); var tx = el('div'); tx.appendChild(el('h3', null, p.name)); tx.appendChild(el('p', null, 'Bạn đồng hành trong game')); tx.appendChild(el('p', null, 'Em gặp bạn này trong thế giới 3D nhé.')); top.appendChild(tx); body.appendChild(top);
  }
  function vProfile(id){ var p = data().filter(function(x){ return x.id === id; })[0]; if(!p && window.I8_PALS && (p = I8_PALS.get(id))){ palCard(p); return; } if(!p){ titleEl.textContent = 'Hồ sơ'; body.appendChild(el('p', 'hl-sub', 'Chưa có dữ liệu của bạn này.')); return; } profile(p, !!p.mine); }
  function vBoard(per){
    if(per) period = per; titleEl.textContent = '🏆 Bảng vàng giờ học';
    var tabs = el('div', 'rk-tabs'); [['week', 'Tuần này'], ['last', 'Tuần trước'], ['month', 'Tháng này'], ['all', 'Tổng cộng']].forEach(function(t){ var b = el('button', 'rk-tab' + (period === t[0] ? ' on' : ''), t[1]); b.type = 'button'; b.onclick = function(){ period = t[0]; stack.pop(); show('board', period); }; tabs.appendChild(b); }); body.appendChild(tabs);
    body.appendChild(el('p', 'hl-sub', period === 'week' ? 'Thời gian tập trung học trong tuần này (từ thứ Hai).' : period === 'last' ? 'Thời gian tập trung học trong tuần vừa rồi (thứ Hai đến Chủ nhật).' : period === 'month' ? 'Thời gian tập trung học trong tháng này.' : 'Tổng thời gian tập trung học từ trước đến nay.'));
    var rows = withPals(rank(period), period); if(!rows.length){ body.appendChild(el('p', 'rk-empty', 'Chưa có dữ liệu giờ học của lớp.')); return; }
    function row(r){ var top = r.rank <= 3 && r.v, li = el('div', 'rk-row hl-row' + (r.p.mine ? ' mine' : '') + (top ? ' top' + r.rank : '')); li.style.cursor = 'pointer';
      li.appendChild(el('span', 'rk-n', top ? ['🥇', '🥈', '🥉'][r.rank - 1] : '#' + r.rank)); var crown = (period === 'week' || period === 'last') && r.rank === 1 && r.v > 0; li.appendChild(avatar(r.p, 1)); var nm = el('span', 'rk-nm'); nm.appendChild(el('b', null, (crown ? '👑 ' : '') + r.p.name + (r.p.mine ? ' (em)' : ''))); nm.appendChild(el('small', null, crown ? (period === 'last' ? 'Quán quân tuần vừa rồi' : 'Quán quân tuần này') : 'Cấp ' + ((r.p.lv | 0) + 1))); li.appendChild(nm); li.appendChild(el('span', 'rk-v', fmtH(r.v))); li.onclick = function(){ show('profile', r.p.id); }; return li; }
    rows.slice(0, 10).forEach(function(r){ body.appendChild(row(r)); });
    var mine = rows.filter(function(r){ return r.p.mine; })[0]; if(mine && mine.rank > 10){ body.appendChild(el('div', 'rk-sep', 'Em đang ở hạng #' + mine.rank)); body.appendChild(row(mine)); }
    if(rows.some(function(r){ return r.p.pal; })) body.appendChild(el('p', 'hl-sub', 'Bảng có cả các bạn đồng hành trong game.'));
  }
  function vTrophy(){
    titleEl.textContent = '🏆 Đại sảnh thành tích Mountain IELTS'; var ps = data();
    body.appendChild(el('p', 'hl-sub', 'Nơi vinh danh những người leo núi chăm chỉ nhất của lớp. Bảng vàng xếp theo thời gian tập trung học, các con số lấy từ dữ liệu thật của các em.'));
    var ms = el('div', 'hl-ms'); var tx = ps.reduce(function(a, p){ return a + (p.xa || 0); }, 0), ta = ps.reduce(function(a, p){ return a + (p.ach || []).length; }, 0);
    [['👥', ps.length + ' bạn', 'Có dữ liệu trong Đại sảnh'], ['⏱️', fmtH(rank('all').reduce(function(a, x){ return a + x.v; }, 0)), 'Tổng giờ học của cả lớp'], ['🏅', ta + ' huy hiệu', 'Cả lớp đã mở']].forEach(function(a){ var c = el('div', 'hl-m'); c.appendChild(el('i', null, a[0])); c.appendChild(el('b', null, a[1])); c.appendChild(el('span', null, a[2])); ms.appendChild(c); }); body.appendChild(ms);
    [['last', '🥇 Quán quân tuần vừa rồi'], ['week', '🥇 Quán quân tuần này'], ['month', '🥇 Quán quân tháng'], ['all', '🥇 Quán quân mọi thời đại']].forEach(function(t){ var r = rank(t[0])[0]; var li = el('div', 'rk-row hl-row top1'); li.appendChild(el('span', 'rk-n', '🥇')); if(r && r.v){ li.appendChild(avatar(r.p, 1)); var nm = el('span', 'rk-nm'); nm.appendChild(el('b', null, t[1])); nm.appendChild(el('small', null, r.p.name)); li.appendChild(nm); li.appendChild(el('span', 'rk-v', fmtH(r.v))); li.style.cursor = 'pointer'; li.onclick = function(){ show('profile', r.p.id); }; } else { var nm2 = el('span', 'rk-nm'); nm2.appendChild(el('b', null, t[1])); nm2.appendChild(el('small', null, 'Đang chờ người đầu tiên')); li.appendChild(nm2); } body.appendChild(li); });
    var bt = el('button', 'fs-btn', 'Xem bảng xếp hạng đầy đủ'); bt.type = 'button'; bt.onclick = function(){ show('board', 'week'); }; body.appendChild(bt);
  }
  window.I8_HALL = { open: show, close: close };
})();
