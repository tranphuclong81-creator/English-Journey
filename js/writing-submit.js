/* ---------- Writing: học sinh viết trên Google Docs, Thầy đọc và sửa thẳng trong đó ----------
   Từ 24/12/2026 học sinh không nộp bài trên web nữa. Mỗi tuần có một link Google Docs do Thầy dán: ngay cuối phần Writing của tuần, hoặc ở trang Lớp của Thầy.
     c3d/gdocs                  { w: { '5': { u: link, at } } }   cả lớp đọc, chỉ Thầy ghi
     books/<em>/essays/gd-w5    { week, task: 0, self: true, at }  học sinh bấm "Em viết xong rồi": chỉ để tính tiến độ và XP, Thầy không phải chấm trên web
   Bài đã nộp trước đó, lời Thầy chữa, file chữa và bản nháp còn trên máy vẫn nguyên, nằm trong mục "Bài cũ em viết trên web". */
(function(){
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function fmtWhen(iso){ var d = new Date(iso); if(isNaN(d)) return ''; return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' lúc '+p2(d.getHours())+':'+p2(d.getMinutes()); }
  function countWords(t){ t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function okUrl(u){ return /^https:\/\/[^\s"'<>]+$/.test(String(u || '')) && String(u).length <= 600; }
  function has(s){ return !!(s && (typeof s.exists === 'function' ? s.exists() : s.exists)); }
  var boxes = [].slice.call(document.querySelectorAll('.gd[data-week]')).map(function(h){ var o = el('div', 'gd-old'); h.parentNode.insertBefore(o, h.nextSibling); return { h: h, o: o, w: +h.dataset.week }; });
  var db = null, me = '', own = false, canW = false, W = {}, essays = [], returns = [], on = [], got = 0, busy = {}, note = {};
  var DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.500h8L19.500 8v13.500H6zM14 2.500V8h5.500M9 12h7M9 15h7M9 18h4.500"/></svg>';

  var css = el('style'); css.textContent =
    '.gd-c{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:16px;padding:16px;border-radius:16px;background:var(--surface-2);border:1.5px solid var(--primary)}.gd-ic{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:13px;background:var(--primary);color:var(--on-primary)}.gd-ic svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}' +
    '.gd-t{flex:1 1 220px;min-width:0;display:grid;line-height:1.4}.gd-t b{font-size:19px;color:var(--ink)}.gd-t span{font-size:15.5px;color:var(--ink-muted)}.gd-b{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.gd-b a,.gd-b button{font:inherit;font-weight:700;font-size:16px;min-height:46px;padding:10px 20px;border-radius:12px;cursor:pointer;border:0;text-decoration:none;display:inline-flex;align-items:center;gap:8px}.gd-go{background:var(--primary);color:var(--on-primary)!important}.gd-go:hover{filter:brightness(1.08)}.gd-done{background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}.gd-done.on{background:var(--good-bg);color:var(--good);box-shadow:inset 0 0 0 1.5px var(--good)}.gd-b a:focus-visible,.gd-b button:focus-visible,.gd-f button:focus-visible,.gd-f a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}' +
    '.gd-f{flex-basis:100%;display:grid;gap:6px;border-top:1px solid var(--line);padding-top:12px}.gd-r{display:grid;grid-template-columns:minmax(70px,auto) minmax(0,1fr) auto auto;gap:8px;align-items:center}.gd-r label{font-weight:700;font-size:15px;white-space:nowrap}.gd-r.cur label{color:var(--primary)}.gd-r input{min-width:0;width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:9px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)}.gd-r input:focus{border-color:var(--primary);outline:none}' +
    '.gd-r button,.gd-r a{font:inherit;font-size:15px;font-weight:700;border-radius:10px;padding:9px 15px;border:0;cursor:pointer;text-decoration:none;text-align:center;white-space:nowrap}.gd-r button{background:var(--primary);color:var(--on-primary)}.gd-r button:disabled{opacity:.45;cursor:default}.gd-r a{color:var(--ink)!important;box-shadow:inset 0 0 0 1.5px var(--line);background:var(--surface)}.gd-r a[hidden]{display:none}.gd-st{min-height:20px;font-size:14px;color:var(--ink-muted)}.gd-st.good{color:var(--good);font-weight:700}.gd-st.warn{color:var(--warn);font-weight:700}.gd-hint{margin:2px 0 0;font-size:14.5px;line-height:1.5;color:var(--ink-muted)}' +
    '.gd-old>details{margin-top:14px;border:1px solid var(--line);border-radius:14px;padding:0 14px}.gd-old>details>summary{cursor:pointer;padding:12px 0;font-weight:700}.gd-old>details[open]{padding-bottom:12px}.gd-old .ret-item{margin-top:8px}@media(max-width:560px){.gd-b,.gd-b a,.gd-b button{width:100%;justify-content:center}.gd-r{grid-template-columns:1fr 1fr}.gd-r label,.gd-r input{grid-column:1/-1}}';
  document.head.appendChild(css);

  function url(w){ var x = W[w]; return x && okUrl(x.u) ? x.u : ''; }
  function mine(w){ return essays.filter(function(d){ return d.week === w; }); }
  function done(w){ return mine(w).some(function(d){ return d.self; }); }

  /* ================= Thầy dán link ================= */
  /* một hàng: tuần, ô dán link, Lưu, Mở. Dùng ở cuối phần Writing của tuần và ở trang Lớp của Thầy */
  function row(w, name){
    var box = el('div'), r = el('div', 'gd-r'), id = 'gdl' + w + '-' + (++got), l = el('label', null, name || 'Link tuần ' + w), i = el('input'), b = el('button', null, 'Lưu'), a = el('a', null, 'Mở'), st = el('div', 'gd-st'); l.htmlFor = i.id = id;
    i.type = 'url'; i.maxLength = 600; i.placeholder = 'Dán link Google Docs vào đây'; i.autocomplete = 'off'; i.spellcheck = false; i.value = url(w); b.type = 'button'; b.disabled = true; a.target = '_blank'; a.rel = 'noopener'; a.hidden = !url(w); a.href = url(w) || '#'; st.setAttribute('aria-live', 'polite');
    function say(t, c){ st.textContent = t; st.className = 'gd-st' + (c ? ' ' + c : ''); }
    i.addEventListener('input', function(){ var v = i.value.trim(); b.disabled = v === url(w); b.textContent = !v && url(w) ? 'Gỡ link' : 'Lưu'; if(v === url(w)) delete i.dataset.dirty; else i.dataset.dirty = '1'; say(''); });
    function go(){
      var v = i.value.trim(); if(v === url(w)) return; if(v && !okUrl(v)) return say('Link phải bắt đầu bằng https:// nhé Thầy.', 'warn');
      b.disabled = true; say('Đang lưu…');
      save(w, v).then(function(){ delete i.dataset.dirty; var g = !v || /^https:\/\/(docs|drive)\.google\.com\//.test(v); note[w] = [Date.now() + 9000, !v ? 'Đã gỡ link tuần ' + w + '.' : g ? 'Đã ghim. Học sinh mở tuần ' + w + ' là thấy.' : 'Đã ghim, nhưng đây không phải link Google Docs. Thầy bấm Mở để kiểm tra lại nhé.', g ? 'good' : 'warn']; fire(); }, function(){ b.disabled = false; say('Chưa lưu được, Thầy thử lại nhé.', 'warn'); });
    }
    if(note[w] && note[w][0] > Date.now()) say(note[w][1], note[w][2]);
    b.addEventListener('click', go); i.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); go(); } });
    r.append(l, i, b, a); box.append(r, st); return box;
  }
  function hint(){ return el('p', 'gd-hint', 'Trong Google Docs, Thầy bấm Chia sẻ, chọn "Bất kỳ ai có đường liên kết" và quyền "Người chỉnh sửa" thì học sinh mới viết được.'); }
  function save(w, u){
    if(!db || !own) return Promise.reject(new Error('own')); var r = db.collection('c3d').doc('gdocs'), d = { w: {} }; d.w[w] = u ? { u: u, at: new Date().toISOString() } : null;
    return Promise.resolve(r.get()).then(function(s){ return has(s) ? r.update(d) : r.set(d); }).then(function(){ if(d.w[w]) W[w] = d.w[w]; else delete W[w]; });
  }
  function fire(){ boxes.forEach(paint); on.forEach(function(f){ try{ f(); }catch(e){ console.error(e); } }); }

  /* ================= Thẻ ở cuối phần Writing ================= */
  function paint(b){
    var u = url(b.w), d = done(b.w), key = [u, d, own, canW, !!busy[b.w]].join('|'); if(b.k === key || own && b.h.querySelector('[data-dirty]')) return; b.k = key; b.h.textContent = '';
    var c = el('div', 'gd-c'), ic = el('span', 'gd-ic'), t = el('div', 'gd-t'), r = el('div', 'gd-b'); ic.innerHTML = DOC; t.appendChild(el('b', null, 'Viết bài trên Google Docs'));
    t.appendChild(el('span', null, u ? own ? 'Học sinh bấm nút này là mở đúng file Thầy ghim.' : 'Thầy đọc và sửa thẳng trong đó.' : own ? 'Tuần này chưa có link.' : 'Thầy chưa gắn link tuần này. Em đọc đề và lập dàn ý trước nhé.'));
    if(u){ var a = el('a', 'gd-go', 'Mở Google Docs'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; r.appendChild(a); }
    if(!own && canW){ var m = el('button', 'gd-done' + (d ? ' on' : ''), d ? 'Đã viết xong ✓' : 'Em viết xong rồi'); m.type = 'button'; m.disabled = !!busy[b.w]; m.setAttribute('aria-pressed', d ? 'true' : 'false'); m.addEventListener('click', function(){ tick(b, !d); }); r.appendChild(m); }
    c.append(ic, t); if(r.firstChild) c.appendChild(r); if(own){ var f = el('div', 'gd-f'); f.append(row(b.w), hint()); c.appendChild(f); } b.h.appendChild(c);
  }
  function tick(b, v){
    if(!db || busy[b.w]) return; busy[b.w] = 1; paint(b); var r = db.collection('books/' + me + '/essays').doc('gd-w' + b.w), at = new Date().toISOString();
    Promise.resolve(v ? r.set({ week: b.w, task: 0, self: true, text: '', words: 0, at: at }) : r.delete()).then(function(){ if(v) try{ window.dispatchEvent(new CustomEvent('i8:submitted', { detail: { section: 'writing' + b.w } })); }catch(e){} }, function(){}).then(function(){ delete busy[b.w]; b.k = ''; paint(b); });
  }

  /* ================= Bài cũ (chỉ hiện khi có) ================= */
  function draft(w, t){ try{ return localStorage.getItem('i8-draft-w' + w + '-t' + t) || ''; }catch(e){ return ''; } }
  function fileUrl(r){ var u = typeof r.url === 'string' ? r.url : ''; if(/^https:\/\//.test(u) || /^\/_blob\//.test(u)) return u; return typeof r.assetId === 'string' && /^[A-Za-z0-9_-]+$/.test(r.assetId) ? '/_blob/' + r.assetId : ''; }
  function old(b){
    var L = mine(b.w).filter(function(d){ return !d.self && d.text; }), R = returns.filter(function(r){ return r.week === b.w; }), D = own ? [] : [1, 2].map(function(t){ return [t, draft(b.w, t).trim()]; }).filter(function(x){ return x[1] && !L.some(function(d){ return d.task === x[0] && d.text === x[1]; }); });
    var n = L.length + R.length + D.length, keep = {}, was = b.o.querySelector(':scope > details'), key = JSON.stringify([L, R, D]); if(b.ok === key) return; b.ok = key; b.o.querySelectorAll('details[data-fbk]').forEach(function(x){ keep[x.dataset.fbk] = x.open; }); b.o.textContent = ''; if(!n || own) return;
    var dt = el('details'); dt.open = !!(was && was.open); dt.appendChild(el('summary', null, 'Bài cũ em viết trên web (' + n + ')'));
    D.forEach(function(x){
      var i = el('details', 'att'), s = el('summary'), c = el('button', 'copy-btn', 'Sao chép để dán vào Google Docs'); c.type = 'button'; s.append(el('span', 'att-score', 'Bản nháp Task ' + x[0]), el('span', 'att-when', countWords(x[1]) + ' từ')); i.append(s, el('div', 'essay-text', x[1]), c);
      c.addEventListener('click', function(){ try{ navigator.clipboard.writeText(x[1]).then(function(){ c.textContent = 'Đã sao chép'; }, sel); }catch(e){ sel(); } function sel(){ var g = getSelection(), q = document.createRange(); q.selectNodeContents(i.querySelector('.essay-text')); g.removeAllRanges(); g.addRange(q); c.textContent = 'Em giữ vào đoạn đang chọn để chép nhé'; } }); dt.appendChild(i);
    });
    L.forEach(function(d){
      var i = el('details', 'att'), s = el('summary'), y = !!(d.comment || d.band || d.link); i.dataset.fbk = 'essay/' + d.id; i.open = !!keep[i.dataset.fbk];
      s.append(el('span', 'att-score', 'Task ' + d.task + ' · ' + d.words + ' từ'), el('span', 'att-when', fmtWhen(d.at))); if(y) s.appendChild(el('span', 'pill good', 'Thầy đã chữa' + (d.band ? ' · Band ' + d.band : ''))); i.appendChild(s);
      if(d.link){ var a = el('a', 'wr-fixlink', '📄 Mở bài thầy đã chữa'); a.href = d.link; a.target = '_blank'; a.rel = 'noopener'; i.appendChild(a); } i.appendChild(el('div', 'essay-text', d.text));
      if(d.comment || d.band){ var f = el('div', 'fb'); f.appendChild(el('div', 'fb-k', 'Nhận xét của thầy' + (d.fbAt ? ' · ' + fmtWhen(d.fbAt) : ''))); if(d.band) f.appendChild(el('div', 'fb-band', 'Band ' + d.band)); if(d.comment) f.appendChild(el('div', 'fb-txt', d.comment)); i.appendChild(f); } dt.appendChild(i);
    });
    R.forEach(function(r){
      var i = el('div', 'ret-item'), t = el('div', 'ret-t'), u = fileUrl(r), img = /^image\//.test(r.contentType || ''); i.dataset.fbk = 'ret/' + r.id; t.append(el('b', null, r.title || r.name || 'Bài đã chữa'), el('span', null, (r.name && r.title ? r.name + ' · ' : '') + 'thầy gửi ' + fmtWhen(r.at))); i.appendChild(t); if(r.note) i.appendChild(el('div', 'ret-note', r.note));
      if(u){ if(img){ var m = el('img', 'ret-img'); m.src = u; m.alt = r.title || 'Bài đã chữa'; i.appendChild(m); } var a = el('a', 'ret-open', img ? 'Mở ảnh cỡ lớn' : /pdf/.test(r.contentType || '') ? 'Mở bài đã chữa (PDF)' : 'Mở bài đã chữa'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; i.appendChild(a); } dt.appendChild(i);
    });
    b.o.appendChild(dt);
  }
  function draw(){ boxes.forEach(function(b){ paint(b); old(b); }); }

  /* link có thể đổi giữa buổi học: đọc lại khi học sinh quay lại trang, không mở thêm đường nghe */
  var last = 0;
  function pull(){ if(!db || Date.now() - last < 20000) return; last = Date.now(); Promise.resolve(db.collection('c3d').doc('gdocs').get()).then(function(s){ var x = has(s) && s.data() || {}, o = {}; Object.keys(x.w || {}).forEach(function(k){ var v = x.w[k]; if(/^\d{1,2}$/.test(k) && v && okUrl(v.u)) o[k] = { u: String(v.u), at: String(v.at || '') }; }); W = o; fire(); }).catch(function(){ last = 0; }); }
  window.I8_GDOCS = { url: url, row: row, hint: hint, on: function(f){ on.push(f); }, get ready(){ return last > 0; } };
  draw();
  window.addEventListener('hashchange', function(){ if(/^#?(week-|class)/.test(location.hash)) pull(); }); document.addEventListener('visibilitychange', function(){ if(!document.hidden) pull(); });
  window.CLS_AUTH.then(function(a){
    db = a.db; me = a.myId; own = !!a.isOwner; canW = !!(db && me && a.canWrite !== false); draw(); if(!db || !me) return; pull(); if(own) return;
    db.collection('books/' + me + '/essays').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      essays = snap.docs.map(function(d){
        var x = d.data() || {};
        return { id: d.id, self: !!x.self, seen: String(x.seen || ''), week: +x.week || 1, task: +x.task || 2, text: String(x.text || ''), words: +x.words || countWords(x.text), at: String(x.at || ''), band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), fbAt: String(x.fbAt || ''), link: okUrl(x.link) ? String(x.link) : '' };
      });
      draw();
      try{ window.I8_FBPUSH('essay', essays.filter(function(d){ return d.comment || d.band || d.link; }).map(function(d){
        return { key: 'essay/' + d.id, path: 'books/' + me + '/essays/' + d.id, stamp: d.fbAt || d.at, seen: d.seen, week: d.week, when: d.fbAt || d.at, label: 'Writing Task ' + d.task + ' · Tuần ' + d.week, what: d.link ? 'bài chữa trên Drive' : (d.band ? 'Band ' + d.band : 'nhận xét') };
      })); }catch(e){}
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { essays: essays.length } })); }catch(e){}
    }, function(){});
    db.collection('books/' + me + '/returns').orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      returns = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, seen: String(x.seen || ''), week: +x.week || 1, title: String(x.title || '').slice(0, 120), name: String(x.name || '').slice(0, 160), note: String(x.note || '').slice(0, 2000), url: x.url, assetId: x.assetId, contentType: String(x.contentType || ''), at: String(x.at || '') }; });
      draw();
      try{ window.I8_FBPUSH('ret', returns.map(function(r){ return { key: 'ret/' + r.id, path: 'books/' + me + '/returns/' + r.id, stamp: r.at, seen: r.seen, week: r.week, when: r.at, label: (r.title || 'Bài đã chữa') + ' · Tuần ' + r.week, what: 'file bài chữa' }; })); }catch(e){}
    }, function(){});
  });
})();
