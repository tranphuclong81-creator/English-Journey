
/* ---------- Lớp của thầy (chỉ chủ trang thấy) ---------- */
(function(){
  var list = document.getElementById('clsList'), sortSel = document.getElementById('clsSort'), selfChk = document.getElementById('clsSelf');
  var tabClass = document.getElementById('tabClass'), classCnt = document.getElementById('classCnt');
  var MAX = 5, IDLE = 3, SHOW_WORDS = 80;
  var SECT = { reading: 'P1', reading2: 'P2', reading3: 'P3', w2r1: 'P1', w2r2: 'P2', w2r3: 'P3', w3r1: 'P1', w3r2: 'P2', w3r3: 'P3', w4r1: 'P1', w4r2: 'P2', w4r3: 'P3', listening: 'Listening', dictation: 'Chép CT P1', dictation2: 'Chép CT P2', dictation3: 'Chép CT P3', dictation4: 'Chép CT P4', w2listening: 'Listening', w2dict1: 'Chép CT P1', w2dict2: 'Chép CT P2', w2dict3: 'Chép CT P3', w2dict4: 'Chép CT P4', w3listening: 'Listening', w3dict1: 'Chép CT P1', w3dict2: 'Chép CT P2', w3dict3: 'Chép CT P3', w3dict4: 'Chép CT P4', w4listening: 'Listening', w4dict1: 'Chép CT P1', w4dict2: 'Chép CT P2', w4dict3: 'Chép CT P3', w4dict4: 'Chép CT P4' };
  var db = null, user = null, myId = null, assets = null;
  var TOTAL_WEEKS = 12, READY_WEEKS = [1, 2, 3, 4];
  // bài của từng tuần (để biết em nào chưa nộp)
  var WEEK_READ = { 1: [['reading','P1'],['reading2','P2'],['reading3','P3']], 2: [['w2r1','P1'],['w2r2','P2'],['w2r3','P3']], 3: [['w3r1','P1'],['w3r2','P2'],['w3r3','P3']], 4: [['w4r1','P1'],['w4r2','P2'],['w4r3','P3']] };
  var WEEK_EXTRA = { 1: { listening: ['listening', 'dictation', 'dictation3', 'dictation4', 'dictation2'], essays: [1, 2] }, 2: { listening: ['w2listening', 'w2dict1', 'w2dict3', 'w2dict4', 'w2dict2'], essays: [1, 2] }, 3: { listening: ['w3listening', 'w3dict1', 'w3dict3', 'w3dict4', 'w3dict2'], essays: [1, 2] }, 4: { listening: ['w4listening', 'w4dict1', 'w4dict3', 'w4dict4', 'w4dict2'] } };
  var students = {}, names = {}, openSet = {}, wkMsg = {}, timer = null;

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function p2(n){ return String(n).padStart(2,'0'); }
  function dayOf(d){ return d.getFullYear() + '-' + p2(d.getMonth()+1) + '-' + p2(d.getDate()); }
  function today(){ return dayOf(new Date()); }
  function dayFromIso(iso){ var d = new Date(iso); return isNaN(d) ? '' : dayOf(d); }
  function diffDays(a, b){ // b - a, in calendar days
    var x = a.split('-'), y = b.split('-');
    return Math.round((new Date(+y[0], +y[1]-1, +y[2]) - new Date(+x[0], +x[1]-1, +x[2])) / 86400000);
  }
  function fmtDay(day){ if(!day) return ''; var a = day.split('-'); return a[2] + '/' + a[1]; }
  function fmtWhen(iso){
    var d = new Date(iso); if(isNaN(d)) return '';
    return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' '+p2(d.getHours())+':'+p2(d.getMinutes());
  }
  function relDay(day){
    if(!day) return 'chưa làm gì';
    var n = diffDays(day, today());
    return n <= 0 ? 'hôm nay' : n === 1 ? 'hôm qua' : n + ' ngày trước (' + fmtDay(day) + ')';
  }
  function nameOf(uid){
    if(uid === myId) return 'Thầy (tài khoản của thầy)';
    var s = students[uid];
    return (s && (s.alias || s.name)) || (names[uid] && names[uid].name) || ('Học sinh chưa ghi tên (' + uid.slice(2, 6) + ')');
  }

  window.I8_CLS_NAME = function(uid){ try{ return nameOf(uid); }catch(e){ return uid; } };
  function normWord(x){
    x = x || {};
    var stage = Math.max(0, Math.min(MAX, Math.floor(+x.stage || 0)));
    return {
      word: String(x.word || '').slice(0,60), pos: String(x.pos || '').slice(0,8), source: String(x.source || ''),
      lit: String(x.lit || (!x.fig ? x.meaning : '') || '').slice(0,120), fig: String(x.fig || '').slice(0,120),
      example: String(x.example || '').slice(0,300), at: String(x.at || ''), stage: stage,
      due: /^\d{4}-\d{2}-\d{2}$/.test(x.due || '') ? x.due : '', last: /^\d{4}-\d{2}-\d{2}$/.test(x.last || '') ? x.last : ''
    };
  }

  function stats(s){
    var t = today(), weekAgo = Date.now() - 7*86400000;
    var st = { total: s.words.length, week: 0, mastered: 0, due: 0, lastDay: '', best: {} };
    function seen(day){ if(day && day > st.lastDay) st.lastDay = day; }
    s.words.forEach(function(d){
      var ms = new Date(d.at).getTime();
      if(!isNaN(ms) && ms >= weekAgo) st.week++;
      if(d.stage >= MAX) st.mastered++;
      else if(d.due && d.due <= t){ st.due++; st.late = Math.max(st.late || 0, diffDays(d.due, t)); }
      seen(dayFromIso(d.at)); seen(d.last);
    });
    s.attempts.forEach(function(a){
      seen(dayFromIso(a.at));
      if(typeof a.score === 'number' && typeof a.total === 'number'){
        var k = 'T' + (+a.week || 1) + ' ' + (SECT[a.section] || a.section);
        var b = st.best[k];
        if(!b || a.score > b.score) st.best[k] = { score: a.score, total: a.total };
      }
    });
    st.essays = s.essays.length; st.waiting = 0; st.wr = {};
    st.waitT = (s.trans || []).filter(function(x){ return !(x.score || x.comment); }).length;
    st.waitS = 0;
    (s.spsub || []).forEach(function(x){ if(spState(s, x.week).waiting) st.waitS++; });
    s.essays.forEach(function(e){
      seen(dayFromIso(e.at));
      var k = 'T' + e.week + ' Task ' + e.task;
      var done = !!(e.comment || e.band || e.link);
      if(!done) st.waiting++;
      if(!(k in st.wr) || st.wr[k] === 'đã chữa') st.wr[k] = done ? 'đã chữa' : 'chờ chữa';
    });
    if(!st.lastDay) seen(dayFromIso(s.joined));
    st.started = s.words.length > 0 || s.attempts.length > 0 || s.essays.length > 0;
    st.idle = st.lastDay ? Math.max(0, diffDays(st.lastDay, t)) : 99;
    st.attn = !st.started || st.idle >= IDLE;
    return st;
  }

  function wordCard(d){
    var card = el('div', 'nb-card');
    var top = el('div', 'nb-top');
    top.appendChild(el('span', 'nb-word', d.word));
    if(d.pos) top.appendChild(el('span', 'nb-pos', '(' + d.pos + ')'));
    card.appendChild(top);
    var mn = el('div', 'nb-mean');
    if(d.lit){ var a = el('div', null); a.appendChild(el('span', 'lbl', 'Nghĩa đen')); a.appendChild(el('span', null, d.lit)).setAttribute('data-ugc', '1'); mn.appendChild(a); }
    if(d.fig){ var b = el('div', null); b.appendChild(el('span', 'lbl', 'Nghĩa bóng')); b.appendChild(el('span', null, d.fig)).setAttribute('data-ugc', '1'); mn.appendChild(b); }
    card.appendChild(mn);
    if(d.example) card.appendChild(el('div', 'nb-ex', '“' + d.example + '”'));
    var meta = el('div', 'nb-meta');
    var dots = el('span', 'nb-stage' + (d.stage >= MAX ? ' master' : ''));
    dots.title = 'Đã qua ' + d.stage + '/' + MAX + ' mốc ôn';
    for(var k=0;k<MAX;k++) dots.appendChild(el('i', k < d.stage ? 'on' : ''));
    meta.appendChild(dots);
    if(d.stage >= MAX) meta.appendChild(el('span', 'nb-due master', 'Đã thuộc ✓'));
    else if(d.due && d.due <= today()) meta.appendChild(el('span', 'nb-due now', 'Cần ôn hôm nay'));
    else if(d.due) meta.appendChild(el('span', 'nb-due', 'Ôn ' + fmtDay(d.due)));
    card.appendChild(meta);
    var m2 = el('div', 'nb-meta');
    m2.appendChild(el('span', null, fmtWhen(d.at)));
    if(d.source) m2.appendChild(el('span', 'nb-src', d.source));
    card.appendChild(m2);
    return card;
  }

  function attemptEl(a){
    var det = el('details', 'att'), sum = el('summary');
    sum.appendChild(el('span', 'att-score', (typeof a.score === 'number' && typeof a.total === 'number') ? a.score + '/' + a.total : '—'));
    sum.appendChild(el('span', 'att-when', 'Tuần ' + (+a.week || 1) + ' · ' + (SECT[a.section] || a.section || 'Reading') + ' · ' + fmtWhen(a.at) + (typeof a.secs === 'number' ? ' · làm trong ' + Math.floor(a.secs/60) + ':' + String(Math.round(a.secs) % 60).padStart(2,'0') + (a.secs > 1200 ? ' (quá giờ)' : '') : '')));
    det.appendChild(sum);
    var ol = el('ol', 'att-items');
    (Array.isArray(a.items) ? a.items : []).forEach(function(x){
      if(!x || typeof x !== 'object') return;
      var li = el('li', x.ok ? 'ok' : 'bad');
      li.appendChild(document.createTextNode(String(x.q || '') + ': '));
      li.appendChild(el('b', null, x.given ? String(x.given) : '(bỏ trống)'));
      if(!x.ok) li.appendChild(el('span', 'key', '  → đáp án: ' + String(x.ans || '')));
      if(!x.ok && a.why && typeof a.why[x.q] === 'string') li.appendChild(el('div', 'why-t', 'Em giải thích: ' + a.why[x.q]));
      ol.appendChild(li);
    });
    det.appendChild(ol);
    return det;
  }

  var flash = {};
  function setFlash(k, st, text, kind){ flash[k] = { text: text, kind: kind, until: Date.now() + 10000 }; st.textContent = text; st.className = 'sb-status' + (kind ? ' ' + kind : ''); }
  function showFlash(k, st){ var f = flash[k]; if(f && f.until > Date.now()){ st.textContent = f.text; st.className = 'sb-status' + (f.kind ? ' ' + f.kind : ''); } }
  function dirty(e){ e.dataset.dirty = '1'; }
  function clean(e){ delete e.dataset.dirty; }
  function safeUrl(r){
    var u = typeof r.url === 'string' ? r.url : '';
    if(/^https:\/\//.test(u) || /^\/_blob\//.test(u)) return u;
    return (typeof r.assetId === 'string' && /^[A-Za-z0-9_-]+$/.test(r.assetId)) ? '/_blob/' + r.assetId : '';
  }

  var LINK_HINT = 'Trên Google Drive: bấm Chia sẻ → "Bất kỳ ai có đường liên kết" → sao chép link dán vào đây. Em bấm là mở ra nguyên bài chữa.';
  function linkField(v){
    var l = el('label', 'full', 'Link bài chữa (Google Drive)'); var i = el('input'); i.type = 'url'; i.maxLength = 800; i.value = v || ''; i.placeholder = 'https://drive.google.com/file/d/…'; i.autocomplete = 'off'; l.appendChild(i);
    return { label: l, input: i };
  }
  function linkOk(v){ return !v || /^https:\/\/\S+$/.test(v); }

  function essayEl(s, e){
    var det = el('details', 'att');
    if(openSet[s.uid + '/' + e.id]) det.open = true;
    det.addEventListener('toggle', function(){ if(det.open) openSet[s.uid + '/' + e.id] = true; else delete openSet[s.uid + '/' + e.id]; });
    var sum = el('summary');
    sum.appendChild(el('span', 'att-score', 'Tuần ' + e.week + ' · Task ' + e.task));
    sum.appendChild(el('span', 'att-when', e.words + ' từ · ' + fmtWhen(e.at)));
    var done = !!(e.comment || e.band || e.link);
    sum.appendChild(done ? el('span', 'pill good', 'Đã chữa' + (e.band ? ' · Band ' + e.band : '')) : el('span', 'pill accent', 'Chờ chữa'));
    det.appendChild(sum);
    det.appendChild(el('div', 'essay-text', e.text));
    var f = el('form', 'fb-form'); f.noValidate = true;
    var lb = el('label', null, 'Band (không bắt buộc)'); var band = el('input'); band.name = 'band'; band.maxLength = 6; band.value = e.band; band.placeholder = 'vd: 6.0'; band.autocomplete = 'off'; lb.appendChild(band);
    var lk = linkField(e.link);
    var lc = el('label', 'full', 'Nhận xét gửi em (không bắt buộc)'); var cm = el('textarea'); cm.name = 'comment'; cm.rows = 4; cm.maxLength = 6000; cm.value = e.comment; cm.placeholder = 'Điểm tốt, lỗi cần sửa, gợi ý viết lại…'; lc.appendChild(cm);
    var row = el('div', 'sb-row');
    var btn = el('button', 'submit-btn', done ? 'Cập nhật' : 'Gửi bài chữa cho em'); btn.type = 'submit';
    var st = el('span', 'sb-status'); showFlash('fb/' + s.uid + '/' + e.id, st);
    if(e.link){ var op = el('a', 'ret-open', 'Mở link đã gửi'); op.href = e.link; op.target = '_blank'; op.rel = 'noopener'; row.appendChild(op); }
    row.appendChild(btn); row.appendChild(st);
    f.appendChild(lk.label); f.appendChild(lb); f.appendChild(lc); f.appendChild(row); f.appendChild(el('div', 'ret-hint', LINK_HINT));
    [band, lk.input, cm].forEach(function(x){ x.addEventListener('input', function(){ dirty(f); }); });
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var b = band.value.trim(), u = lk.input.value.trim(), t = cm.value.trim();
      if(!u && !b && !t){ st.textContent = 'Thầy dán link bài chữa hoặc ghi nhận xét trước nhé.'; st.className = 'sb-status warn'; return; }
      if(!linkOk(u)){ st.textContent = 'Link phải bắt đầu bằng https:// nhé.'; st.className = 'sb-status warn'; return; }
      btn.disabled = true; st.textContent = 'Đang gửi…'; st.className = 'sb-status';
      db.collection('books/' + s.uid + '/essays').doc(e.id).update({ band: b, link: u, comment: t, fbAt: new Date().toISOString() }).then(function(){ enqueue(s);
        btn.disabled = false; clean(f); setFlash('fb/' + s.uid + '/' + e.id, st, 'Đã gửi. Em mở trang là thấy nút mở bài chữa ngay dưới bài.', 'good');
      }, function(){ btn.disabled = false; st.textContent = 'Chưa gửi được, thầy thử lại sau ít phút.'; st.className = 'sb-status warn'; });
    });
    det.appendChild(f);
    return det;
  }

  function transEl(s, x){
    var SN = { reading: 'P1', reading2: 'P2', reading3: 'P3' };
    var det = el('details', 'att');
    if(openSet[s.uid + '/t/' + x.id]) det.open = true;
    det.addEventListener('toggle', function(){ if(det.open) openSet[s.uid + '/t/' + x.id] = true; else delete openSet[s.uid + '/t/' + x.id]; });
    var sum = el('summary');
    sum.appendChild(el('span', 'att-score', 'Tuần ' + x.week + ' · Dịch ' + (SN[x.section] || x.section)));
    sum.appendChild(el('span', 'att-when', fmtWhen(x.at)));
    sum.appendChild((x.score || x.comment) ? el('span', 'pill good', 'Đã chấm' + (x.score ? ' · ' + x.score : '')) : el('span', 'pill accent', 'Chờ chấm'));
    det.appendChild(sum);
    x.items.forEach(function(it){
      det.appendChild(el('div', 'tr-k', 'Đoạn ' + it.p));
      det.appendChild(el('div', 'essay-text', it.vi || '(bỏ trống)'));
      if(x.fixes[it.p]){ det.appendChild(el('div', 'tr-k fix', 'Bản chỉnh')); det.appendChild(el('div', 'tr-fix', String(x.fixes[it.p]))); }
    });
    var f = el('form', 'fb-form'); f.noValidate = true;
    var lb = el('label', null, 'Điểm'); var sc = el('input'); sc.maxLength = 10; sc.value = x.score; sc.placeholder = 'vd: 8/10'; sc.autocomplete = 'off'; lb.appendChild(sc);
    var lc = el('label', 'full', 'Nhận xét'); var cm = el('textarea'); cm.rows = 3; cm.maxLength = 6000; cm.value = x.comment; lc.appendChild(cm);
    var row = el('div', 'sb-row'); var btn = el('button', 'submit-btn', (x.score || x.comment) ? 'Cập nhật' : 'Gửi nhận xét'); btn.type = 'submit';
    var st = el('span', 'sb-status'); showFlash('tr/' + s.uid + '/' + x.id, st);
    row.appendChild(btn); row.appendChild(st);
    f.appendChild(lb); f.appendChild(lc); f.appendChild(row);
    [sc, cm].forEach(function(i){ i.addEventListener('input', function(){ dirty(f); }); });
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      btn.disabled = true;
      db.collection('books/' + s.uid + '/trans').doc(x.id).update({ score: sc.value.trim(), comment: cm.value.trim(), fbAt: new Date().toISOString() }).then(function(){ enqueue(s);
        btn.disabled = false; clean(f); setFlash('tr/' + s.uid + '/' + x.id, st, 'Đã gửi.', 'good');
      }, function(){ btn.disabled = false; st.textContent = 'Chưa gửi được.'; st.className = 'sb-status warn'; });
    });
    det.appendChild(f);
    return det;
  }

  function returnForm(s){
    var f = el('form', 'ret-form'); f.noValidate = true;
    var lw = el('label', null, 'Tuần'); var wk = el('select'); wk.name = 'week';
    var latest = s.essays.length ? s.essays[0].week : (window.CLS_CUR_WEEK || 1);
    for(var i=1;i<=TOTAL_WEEKS;i++){ var o = el('option', null, 'Tuần ' + i); o.value = String(i); if(i === latest) o.selected = true; wk.appendChild(o); }
    lw.appendChild(wk);
    var lt = el('label', null, 'Tên bài (không bắt buộc)'); var ti = el('input'); ti.name = 'title'; ti.maxLength = 120; ti.placeholder = 'vd: Bài chữa Task 2'; ti.autocomplete = 'off'; lt.appendChild(ti);
    var fi = null, lf = null;
    if(assets){ lf = el('label', 'full', 'File PDF hoặc ảnh (tối đa 20 MB)'); fi = el('input'); fi.type = 'file'; fi.name = 'file'; fi.accept = 'application/pdf,image/*'; lf.appendChild(fi); }
    var ll = el('label', 'full', assets ? 'Hoặc dán link bài chữa (Google Drive…)' : 'Link bài chữa (Google Drive, OneDrive…)');
    var li = el('input'); li.type = 'url'; li.name = 'link'; li.maxLength = 800; li.placeholder = 'https://drive.google.com/file/d/…'; li.autocomplete = 'off'; ll.appendChild(li);
    var ln = el('label', 'full', 'Lời nhắn kèm theo (không bắt buộc)'); var nt = el('textarea'); nt.name = 'note'; nt.rows = 2; nt.maxLength = 2000; ln.appendChild(nt);
    var row = el('div', 'sb-row');
    var btn = el('button', 'submit-btn', 'Gửi cho em'); btn.type = 'submit';
    var st = el('span', 'sb-status'); showFlash('ret/' + s.uid, st);
    row.appendChild(btn); row.appendChild(st);
    [lw, lt, lf, ll, ln, row].forEach(function(x){ if(x) f.appendChild(x); });
    if(!assets) f.appendChild(el('div', 'ret-hint', 'Trên Google Drive: bấm Chia sẻ, chọn "Bất kỳ ai có đường liên kết" (hoặc thêm email của em), rồi sao chép link dán vào đây. Chỉ em này thấy link trên trang.'));
    [wk, ti, fi, li, nt].forEach(function(x){ if(!x) return; x.addEventListener('input', function(){ dirty(f); }); x.addEventListener('change', function(){ dirty(f); }); });
    function fail(t){ st.textContent = t; st.className = 'sb-status warn'; }
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var file = fi && fi.files && fi.files[0], link = li.value.trim();
      if(!file && !link) return fail(assets ? 'Thầy chọn file hoặc dán link trước nhé.' : 'Thầy dán link bài chữa trước nhé.');
      if(!file && !/^https:\/\/\S+$/.test(link)) return fail('Link phải bắt đầu bằng https:// nhé.');
      if(file && !/^(application\/pdf|image\/)/.test(file.type || '')) return fail('Chỉ gửi được file PDF hoặc ảnh.');
      if(file && file.size > 20*1024*1024) return fail('File lớn hơn 20 MB, thầy nén bớt rồi gửi lại nhé.');
      dirty(f); btn.disabled = true; st.textContent = file ? 'Đang tải lên…' : 'Đang gửi…'; st.className = 'sb-status';
      var base = { week: +wk.value, title: ti.value.trim(), note: nt.value.trim(), at: new Date().toISOString() };
      var p = file ? Promise.resolve(assets.upload(file)).then(function(up){
            base.name = String(file.name || '').slice(0, 160); base.assetId = up.id; base.url = up.url; base.contentType = up.contentType || file.type; base.size = up.sizeBytes || file.size; return base; })
          : Promise.resolve(Object.assign(base, { url: link, name: '', contentType: '' }));
      p.then(function(doc){ return db.collection('books/' + s.uid + '/returns').add(doc); }).then(function(){ enqueue(s);
        var wv = wk.value; btn.disabled = false; clean(f); f.reset(); wk.value = wv;
        setFlash('ret/' + s.uid, st, 'Đã gửi. Em vào Tuần ' + wv + ' là thấy bài.', 'good');
      }, function(err){
        btn.disabled = false;
        fail((err && err.code === 'quota_exceeded') ? 'Kho đã đầy, thầy xoá bớt bài cũ rồi gửi lại.' : 'Chưa gửi được, thầy thử lại sau ít phút.');
      });
    });
    return f;
  }

  function returnRow(s, r){
    var row = el('div', 'ret-item');
    var t = el('div', 'ret-t');
    t.appendChild(el('b', null, 'Tuần ' + r.week + ' · ' + (r.title || r.name || 'Bài đã chữa')));
    t.appendChild(el('span', null, (r.title && r.name ? r.name + ' · ' : '') + 'đã gửi ' + fmtWhen(r.at)));
    row.appendChild(t);
    var url = safeUrl(r);
    var acts = el('div', 'sb-row');
    if(url){ var a = el('a', 'ret-open', 'Xem file'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; acts.appendChild(a); }
    var del = el('button', 'att-del', 'Thu hồi'); del.type = 'button';
    del.addEventListener('click', function(){
      if(del.dataset.arm !== '1'){ del.dataset.arm = '1'; del.textContent = 'Bấm lần nữa để thu hồi'; return; }
      del.disabled = true;
      db.collection('books/' + s.uid + '/returns').doc(r.id).delete().then(function(){ enqueue(s);
        if(assets && r.assetId) Promise.resolve(assets.delete(r.assetId)).catch(function(){});
      }, function(){ del.disabled = false; del.textContent = 'Chưa thu hồi được'; });
    });
    acts.appendChild(del);
    row.appendChild(acts);
    return row;
  }

  function studentEl(s, st, maxTotal, idx){
    var d = el('details', 'stu');
    d.dataset.uid = s.uid;
    if(openSet[s.uid]) d.open = true;
    d.addEventListener('toggle', function(){ if(d.open) openSet[s.uid] = true; else delete openSet[s.uid]; });
    var sum = el('summary');
    var nm = el('div', 'nm', (idx + 1) + '. ' + nameOf(s.uid));
    nm.appendChild(el('small', null, 'Làm gần nhất: ' + relDay(st.lastDay)));
    sum.appendChild(nm);
    var mid = el('div', 'mid');
    // chỉ 2 thông tin, chữ to: số từ trong sổ + tình trạng ôn
    var vb = el('div', 'vb');
    var c1 = el('div', 'vb-n'); c1.appendChild(el('b', null, String(st.total))); c1.appendChild(el('span', null, 'từ trong sổ')); vb.appendChild(c1);
    var c2 = el('div', 'vb-st ' + (!st.total ? 'none' : st.due ? 'late' : 'ok'));
    if(!st.total) c2.appendChild(el('b', null, 'Sổ còn trống'));
    else if(st.due){ c2.appendChild(el('b', null, 'Chưa ôn ' + st.due + ' từ')); c2.appendChild(el('span', null, st.late ? 'trễ ' + st.late + ' ngày so với ngày cần ôn' : 'đến hạn ôn hôm nay')); }
    else { c2.appendChild(el('b', null, '✓ Đã ôn')); c2.appendChild(el('span', null, 'không còn từ nào tới hạn')); }
    vb.appendChild(c2); mid.appendChild(vb);
    var bk = Object.keys(st.best).sort();
    var rd = bk.length ? bk.map(function(k){ return k + ' ' + st.best[k].score + '/' + st.best[k].total; }).join(' · ') : 'chưa nộp';
    var sk = window.I8_STREAK ? window.I8_STREAK(s.days) : { cur: 0, best: 0 };
    var wk = Object.keys(st.wr).sort();
    var more = [ 'Thuộc ' + st.mastered + ' từ · ' + st.week + ' từ ghi trong 7 ngày qua', 'Đọc: ' + rd, 'Chuỗi ngày học: ' + sk.cur + ' (dài nhất ' + sk.best + ') · Thành tựu: ' + s.ach + '/' + (window.I8_BADGE_COUNT || 0),
                 'Viết: ' + (wk.length ? wk.map(function(k){ return k + ' ' + st.wr[k]; }).join(' · ') : 'chưa nộp'),
                 'Luyện viết (Practice): ' + ((s.wlog || []).length ? (s.wlog.length + ' lần chấm · hay sai: ' + (wlTop(s.wlog).slice(0, 3).map(function(x){ return wlTag(x.t); }).join(', ') || 'chưa có lỗi')) : 'chưa làm'),
                 'Listening · Question Type (Map): ' + plLine(s.plog), vlLine(s) ];
    sum.appendChild(mid);
    var pill = (st.waiting || st.waitT) ? el('button', 'pill accent pill-btn', (st.waiting + st.waitT) + ' bài chờ chấm →')
             : !st.started ? el('span', 'pill warn', 'Chưa bắt đầu')
             : st.idle >= IDLE ? el('span', 'pill warn', st.idle + ' ngày chưa làm')
             : el('span', 'pill good', 'Đang đều');
    if(pill.tagName === 'BUTTON'){ pill.type = 'button'; pill.addEventListener('click', function(ev){ ev.preventDefault(); ev.stopPropagation(); var t = document.querySelector('#clsQueue [data-q-uid="' + s.uid + '"]'); window.I8_CLS_OPEN('clsQueueBox'); (t || document.getElementById('clsQueueBox')).scrollIntoView({ behavior: 'smooth', block: 'start' }); }); }
    sum.appendChild(pill);
    d.appendChild(sum);

    var body = el('div', 'stu-body');
    var rf = el('form', 'nm-form'); rf.noValidate = true;
    var rl = el('label', null, 'Tên hiển thị của em này'); var ri = el('input'); ri.maxLength = 40; ri.value = s.alias || s.name || ''; ri.placeholder = 'vd: Hồng Quỳnh Trang'; ri.autocomplete = 'off'; rl.appendChild(ri);
    var rb = el('button', 'submit-btn', 'Lưu tên'); rb.type = 'submit';
    var rs = el('span', 'sb-status'); showFlash('nm/' + s.uid, rs);
    rf.appendChild(rl); rf.appendChild(rb); rf.appendChild(rs);
    if(s.name && s.alias && s.alias !== s.name) rf.appendChild(el('small', 'nm-own', 'Em tự ghi: ' + s.name));
    ri.addEventListener('input', function(){ dirty(rf); });
    rf.addEventListener('submit', function(ev){
      ev.preventDefault(); rb.disabled = true;
      db.collection('books').doc(s.uid).update({ alias: ri.value.trim().replace(/\s+/g, ' ') }).then(function(){
        rb.disabled = false; clean(rf); setFlash('nm/' + s.uid, rs, 'Đã lưu tên.', 'good'); render(true);
      }, function(){ rb.disabled = false; rs.textContent = 'Chưa lưu được.'; rs.className = 'sb-status warn'; });
    });
    body.appendChild(rf);
    // ---- thầy tặng XP (một dòng mới trong sổ XP của em: books/<id>/xp/<ngày>_gift_<mã>) ----
    var gf = el('form', 'nm-form gift-form'); gf.noValidate = true;
    var gl1 = el('label', null, 'Tặng XP'); var gx = el('input'); gx.type = 'number'; gx.min = '1'; gx.max = '10000'; gx.step = '1'; gx.value = '3000'; gx.inputMode = 'numeric'; gl1.appendChild(gx); gl1.style.flex = '0 1 120px';
    var gl2 = el('label', null, 'Lý do (em sẽ thấy)'); var gr = el('input'); gr.maxLength = 80; gr.value = 'Thưởng vì học hành chăm chỉ'; gr.autocomplete = 'off'; gl2.appendChild(gr);
    var gb = el('button', 'submit-btn', '🎁 Tặng XP'); gb.type = 'submit';
    var gs = el('span', 'sb-status'); showFlash('gift/' + s.uid, gs);
    gf.appendChild(gl1); gf.appendChild(gl2); gf.appendChild(gb); gf.appendChild(gs);
    var gArm = null;
    function gDisarm(){ if(gArm){ clearTimeout(gArm); gArm = null; } gb.textContent = '🎁 Tặng XP'; }
    gx.addEventListener('input', function(){ dirty(gf); gDisarm(); }); gr.addEventListener('input', function(){ dirty(gf); gDisarm(); });
    gf.addEventListener('submit', function(ev){
      ev.preventDefault();
      var n = Math.floor(+gx.value), why = gr.value.trim().replace(/\s+/g, ' ').slice(0, 80);
      if(!(n >= 1 && n <= 10000)){ gs.textContent = 'Nhập số XP từ 1 đến 10000.'; gs.className = 'sb-status warn'; return; }
      if(!gArm){ gb.textContent = 'Bấm lần nữa để tặng ' + n + ' XP'; gs.textContent = ''; gArm = setTimeout(gDisarm, 6000); return; }
      gDisarm(); gb.disabled = true;
      var now = new Date(), day = dayOf(now), id = day + '_gift_' + now.getTime().toString(36);
      var doc = { day: day, code: 'gift_' + now.getTime().toString(36), xp: n, reason: why, by: 'teacher', at: now.toISOString() };
      Promise.resolve(db.collection('books/' + s.uid + '/xp').doc(id).set(doc)).then(function(){
        gb.disabled = false; clean(gf); setFlash('gift/' + s.uid, gs, 'Đã tặng ' + n + ' XP cho ' + nameOf(s.uid) + '.', 'good'); render(true);
      }, function(){ gb.disabled = false; gs.textContent = 'Chưa tặng được (có thể chưa có quyền ghi sổ XP của em này).'; gs.className = 'sb-status warn'; });
    });
    body.appendChild(gf);
    // ---- bài đã nộp / bài chưa nộp ----
    var TASKS = [];
    var lastWeek = Math.min(window.CLS_CUR_WEEK || 1, READY_WEEKS[READY_WEEKS.length - 1]);
    READY_WEEKS.filter(function(w){ return w <= lastWeek; }).forEach(function(w){
      var RD = WEEK_READ[w] || [], EX = WEEK_EXTRA[w] || {};
      RD.forEach(function(p){ TASKS.push({ w: w, kind: 'read', key: p[0], label: 'Reading ' + p[1] }); });
      if(EX.listening){
        TASKS.push({ w: w, kind: 'read', key: EX.listening[0], label: 'Listening' });
        [[EX.listening[1],'P1'],[EX.listening[4],'P2'],[EX.listening[2],'P3'],[EX.listening[3],'P4']].forEach(function(p){ if(p[0]) TASKS.push({ w: w, kind: 'read', key: p[0], label: 'Chép chính tả ' + p[1] }); });
      }
      RD.forEach(function(p){ TASKS.push({ w: w, kind: 'trans', key: p[0], label: 'Dịch ' + p[1] }); });
      (EX.essays || []).forEach(function(t){ TASKS.push({ w: w, kind: 'essay', key: t, label: 'Writing Task ' + t }); });
    });
    var doneRows = [], todo = [];
    TASKS.forEach(function(t){
      var hits = t.kind === 'read' ? s.attempts.filter(function(a){ return (+a.week || 1) === t.w && a.section === t.key; })
               : t.kind === 'trans' ? (s.trans || []).filter(function(a){ return a.week === t.w && a.section === t.key; })
               : s.essays.filter(function(a){ return a.week === t.w && a.task === t.key; });
      if(!hits.length){ todo.push(t); return; }
      var last = hits.reduce(function(m, a){ return String(a.at || '') > String(m.at || '') ? a : m; }, hits[0]), state;
      if(t.kind === 'read'){
        var bestA = hits.reduce(function(m, a){ return (typeof a.score === 'number' && (!m || a.score > m.score)) ? a : m; }, null);
        state = bestA ? bestA.score + '/' + bestA.total : '—';
      } else if(t.kind === 'trans') state = (last.score || last.comment) ? 'Đã chấm' + (last.score ? ' · ' + last.score : '') : 'Chờ chấm';
      else state = (last.band || last.comment || last.link) ? 'Đã chữa' + (last.band ? ' · Band ' + last.band : '') : 'Chờ chấm';
      doneRows.push({ t: t, when: last.at, n: hits.length, state: state });
    });
    doneRows.sort(function(a, b){ var x = new Date(a.when).getTime() || 0, y = new Date(b.when).getTime() || 0; return y - x; }); // mới nhất lên đầu
    var two = el('div', 'stu-two');
    var c1 = el('div', 'stu-col done'); c1.appendChild(el('h4', null, 'Bài đã nộp (' + doneRows.length + ')'));
    if(!doneRows.length) c1.appendChild(el('div', 'stu-empty', 'Em chưa nộp bài nào.'));
    else {
      var tb = el('table', 'mini-t'); var hr = el('tr'); ['Bài', 'Nộp gần nhất', 'Tình trạng'].forEach(function(h){ hr.appendChild(el('th', null, h)); }); tb.appendChild(hr);
      doneRows.forEach(function(r){
        var tr = el('tr');
        tr.appendChild(el('td', null, (READY_WEEKS.length > 1 ? 'T' + r.t.w + ' ' : '') + r.t.label + (r.n > 1 ? ' (' + r.n + ' lần)' : '')));
        tr.appendChild(el('td', null, fmtWhen(r.when)));
        tr.appendChild(el('td', /Chờ/.test(r.state) ? 'st-wait' : 'st-ok', r.state));
        tb.appendChild(tr);
      });
      c1.appendChild(tb);
    }
    var c2 = el('div', 'stu-col todo'); c2.appendChild(el('h4', null, 'Bài chưa nộp (' + todo.length + ')'));
    if(!todo.length) c2.appendChild(el('div', 'stu-empty', 'Em đã nộp đủ hết. Giỏi quá!'));
    else {
      var ul = el('ul', 'todo-l');
      todo.forEach(function(t){ ul.appendChild(el('li', null, (READY_WEEKS.length > 1 ? 'Tuần ' + t.w + ' · ' : '') + t.label)); });
      c2.appendChild(ul);
      var msg = nameOf(s.uid).replace(/^Học sinh chưa ghi tên.*$/, 'Em') + ' ơi, em còn thiếu: ' + todo.map(function(t){ return t.label; }).join(', ') + '. Nhớ làm và bấm nộp trên trang nhé. Cố gắng lên!';
      var cp = el('button', 'nm-edit', 'Sao chép lời nhắc'); cp.type = 'button';
      var ta = el('textarea', 'sb-copytext'); ta.readOnly = true; ta.hidden = true; ta.value = msg;
      cp.addEventListener('click', function(){
        try{ navigator.clipboard.writeText(msg).then(function(){ cp.textContent = 'Đã sao chép, dán vào Zalo nhé'; }, function(){ ta.hidden = false; ta.select(); }); }catch(e){ ta.hidden = false; ta.select(); }
      });
      c2.appendChild(cp); c2.appendChild(ta);
    }
    two.appendChild(c1); two.appendChild(c2);
    body.appendChild(two);

    // ---- các phần phụ: cất vào, bấm mới mở ----
    function fold(title, key, fill){
      var dd = el('details', 'fold'); if(openSet[s.uid + '/' + key]) dd.open = true;
      dd.addEventListener('toggle', function(){ if(dd.open) openSet[s.uid + '/' + key] = true; else delete openSet[s.uid + '/' + key]; });
      dd.appendChild(el('summary', null, title)); fill(dd); body.appendChild(dd);
    }
    // ---- tin nhắn nhận xét cuối tuần (mẫu A–F), thầy chọn tuần rồi sao chép gửi Zalo ----
    fold('Tin nhắn nhận xét tuần', 'wmsg', function(dd){
      var WM = window.I8_WEEKMSG; if(!WM){ dd.appendChild(el('div', 'stu-empty', 'Chưa tải được mẫu tin nhắn.')); return; }
      var START = new Date(2026, 10, 16), weeks = [];
      for(var w = 1; w <= lastWeek; w++) weeks.push(w);
      var cur = wkMsg[s.uid] && weeks.indexOf(wkMsg[s.uid]) >= 0 ? wkMsg[s.uid] : lastWeek;
      var bar = el('div', 'wm-bar'), lab = el('label', null, 'Tuần '), sel = el('select');
      weeks.forEach(function(w){ var o = el('option', null, String(w)); o.value = String(w); if(w === cur) o.selected = true; sel.appendChild(o); });
      lab.appendChild(sel); bar.appendChild(lab); dd.appendChild(bar);
      var facts = el('div', 'wm-facts'), ta = el('textarea', 'wm-ta'), cp = el('button', 'nm-edit', 'Sao chép tin nhắn'); cp.type = 'button';
      var info = null;
      function calc(w){
        var secsMap = window.I8_ROOM_SECS ? window.I8_ROOM_SECS(s.uid) : {}, secs = 0;
        for(var i = 0; i < 7; i++){ var d = new Date(START.getFullYear(), START.getMonth(), START.getDate() + (w - 1) * 7 + i); secs += secsMap[dayOf(d)] || 0; }
        var tw = TASKS.filter(function(t){ return t.w === w; }), left = todo.filter(function(t){ return t.w === w; });
        var hasV = !!(window.I8_VEX && window.I8_VEX[w]);
        var vSub = (s.vocabex || []).some(function(x){ return x.week === w; });
        var dueNow = w === (window.CLS_CUR_WEEK || 1) && st.due > 0;
        return { name: nameOf(s.uid), secs: secs, tasks: tw.length, done: tw.length - left.length, vocab: hasV, vocabDone: vSub && !dueNow, vSub: vSub, dueNow: dueNow, left: left };
      }
      function fill(){
        var w = +sel.value; wkMsg[s.uid] = w; info = calc(w);
        facts.textContent = '';
        [['Giờ học', WM.hm(info.secs) + (info.secs >= WM.GOAL ? ' ✓' : ' (cần 6 giờ)')],
         ['Bài tập', info.tasks ? info.done + '/' + info.tasks + ' bài' : 'tuần này chưa có bài'],
         ['Từ vựng', !info.vocab ? 'tuần này chưa có bài' : info.vocabDone ? 'đã làm xong' : info.vSub ? 'còn ' + st.due + ' từ cần ôn' : 'chưa nộp bài tập từ vựng']].forEach(function(r){
          var c = el('span', 'wm-chip'); c.appendChild(el('small', null, r[0])); c.appendChild(el('b', null, r[1])); facts.appendChild(c);
        });
        ta.value = s.pulled ? WM.compose(info) : 'Đang tải bài của em…';
        cp.textContent = 'Sao chép tin nhắn'; clean(dd);
      }
      sel.addEventListener('change', fill);
      ta.rows = 14; ta.addEventListener('input', function(){ dirty(dd); });
      cp.addEventListener('click', function(){
        function ok(){ cp.textContent = 'Đã sao chép, dán vào Zalo nhé'; clean(dd); }
        try{ navigator.clipboard.writeText(ta.value).then(ok, function(){ ta.focus(); ta.select(); }); }catch(e){ ta.focus(); ta.select(); }
      });
      dd.appendChild(facts); dd.appendChild(ta); dd.appendChild(cp);
      fill();
    });
    fold('Xem chi tiết bài đã nộp', 'det', function(dd){
      dd.appendChild(el('h4', null, 'Writing'));
      if(!s.essays.length) dd.appendChild(el('div', 'stu-empty', 'Chưa có.')); else s.essays.forEach(function(e){ dd.appendChild(essayEl(s, e)); });
      dd.appendChild(el('h4', null, 'Dịch'));
      if(!(s.trans || []).length) dd.appendChild(el('div', 'stu-empty', 'Chưa có.')); else s.trans.forEach(function(x){ dd.appendChild(transEl(s, x)); });
      dd.appendChild(el('h4', null, 'Bài tập từ vựng'));
      if(!(s.vocabex || []).length) dd.appendChild(el('div', 'stu-empty', 'Chưa có.')); else s.vocabex.forEach(function(x){
        var r = el('div', 'vx-srow'); r.appendChild(el('b', null, 'Tuần ' + x.week));
        r.appendChild(el('span', null, 'Phần 1: ' + x.score1 + '/' + x.total1 + ' · Phần dịch: ' + (x.score || (x.comment ? 'đã nhận xét' : 'chờ chấm')) + ' · ' + fmtWhen(x.at)));
        dd.appendChild(r);
      });
      dd.appendChild(el('h4', null, 'Reading'));
      if(!s.attempts.length) dd.appendChild(el('div', 'stu-empty', 'Chưa có.')); else s.attempts.forEach(function(a){ dd.appendChild(attemptEl(a)); });
    });
    fold('Luyện viết trong Practice (' + (s.wlog || []).length + ' lần chấm)', 'wlog', function(dd){
      var L = s.wlog || [];
      if(!L.length){ dd.appendChild(el('div', 'stu-empty', 'Em chưa chấm bài viết nào trong Practice (hoặc chưa đồng bộ).')); return; }
      var tp = wlTop(L);
      var sm = el('div', 'wl-sum'); sm.appendChild(el('b', null, 'Lỗi hay gặp nhất: '));
      sm.appendChild(el('span', null, tp.length ? tp.map(function(x){ return wlTag(x.t) + ' (' + x.n + ')'; }).join(' · ') : 'chưa có lỗi nào'));
      dd.appendChild(sm);
      L.forEach(function(w){
        var it = el('details', 'att'), su = el('summary');
        su.appendChild(el('b', null, wlSrc(w.src)));
        su.appendChild(el('span', null, ' · ' + fmtWhen(w.at) + ' · ' + w.words + ' từ · ' + (w.errs ? w.errs + ' lỗi ngữ pháp' : 'không có lỗi')));
        it.appendChild(su);
        if(w.top.length){ var ul = el('ul', 'wl-err'); w.top.forEach(function(t){ var li = el('li'); li.appendChild(el('small', null, wlTag(t.t) + ': ')); li.appendChild(document.createTextNode((t.f || '') + (t.x ? ' → ' + t.x : ''))); ul.appendChild(li); }); it.appendChild(ul); }
        if(w.text) it.appendChild(el('div', 'wl-text', w.text));
        dd.appendChild(it);
      });
    });
    fold('Question Type · Map (Listening Practice) · ' + (s.plog || []).length + ' lần', 'plog', function(dd){
      var L = s.plog || [];
      if(!L.length){ dd.appendChild(el('div', 'stu-empty', 'Em chưa làm phần Map trong Listening Practice (hoặc chưa đồng bộ).')); return; }
      var sm = el('div', 'wl-sum'); sm.appendChild(el('b', null, 'Tổng quan: ')); sm.appendChild(el('span', null, plLine(L))); dd.appendChild(sm);
      L.forEach(function(w){
        var r = el('div', 'vx-srow'); r.appendChild(el('b', null, w.title));
        r.appendChild(el('span', null, (w.mode === 'prac' ? 'Luyện tập (xem hoạt hình + phụ đề)' : 'Thi thật: ' + w.sc + '/' + w.total) + ' · ' + (w.past ? 'điểm đã có trên máy em từ trước khi có theo dõi' : fmtWhen(w.at))));
        dd.appendChild(r);
      });
    });
    if(s.returns.length) fold('File chữa đã gửi trước đây · ' + s.returns.length, 'ret', function(dd){
      if(s.returns.length){ var rl2 = el('div', 'ret-sent'); s.returns.forEach(function(r){ rl2.appendChild(returnRow(s, r)); }); dd.appendChild(rl2); }
    });
    fold('Từ đã ghi (' + s.words.length + ')', 'words', function(dd){
      if(!s.words.length){ dd.appendChild(el('div', 'stu-empty', s.loadedW ? 'Em chưa ghi từ nào.' : 'Đang tải…')); return; }
      var grid = el('div', 'nb-grid'); s.words.slice(0, SHOW_WORDS).forEach(function(w){ grid.appendChild(wordCard(w)); }); dd.appendChild(grid);
      if(s.words.length > SHOW_WORDS) dd.appendChild(el('div', 'stu-empty', 'Hiện ' + SHOW_WORDS + ' từ mới nhất trong ' + s.words.length + ' từ.'));
    });
    d.appendChild(body);
    return d;
  }

  // Listening: tổng hợp lý do sai của cả lớp (từ lần nộp mới nhất của mỗi em)
  function renderWhy(rows){
    var host = document.getElementById('clsWhy'); if(!host) return;
    var wkW = weekSel ? (+weekSel.value || 1) : 1, LSEC = ((WEEK_EXTRA[wkW] || {}).listening || ['listening'])[0];
    var tags = (window.I8_WHY_TAGS || []).slice(), cnt = {}, other = 0, nStu = 0, sum1 = 0, sum2 = 0, nFix = 0, tot = 0;
    tags.forEach(function(t){ cnt[t] = 0; });
    rows.forEach(function(r){
      var a = (r.s.attempts || []).filter(function(x){ return x.section === LSEC; })[0]; if(!a) return;
      nStu++; tot = a.total || 40; sum1 += a.score || 0;
      if(typeof a.score2 === 'number'){ nFix++; sum2 += a.score2 - (a.score || 0); }
      Object.keys(a.why || {}).forEach(function(k){
        var m = /^\[([^\]]+)\]/.exec(String(a.why[k] || ''));
        if(m && cnt.hasOwnProperty(m[1])) cnt[m[1]]++; else other++;
      });
    });
    host.textContent = '';
    if(!nStu){ host.appendChild(el('div', 'stu-empty', 'Chưa em nào nộp Listening Tuần ' + wkW + '.')); return; }
    host.appendChild(el('p', 'why-sum', 'Tuần ' + wkW + ' · ' + nStu + ' em đã nộp · điểm lần 1 trung bình ' + (sum1 / nStu).toFixed(1) + '/' + tot
      + (nFix ? ' · ' + nFix + ' em đã tự sửa, trung bình sửa đúng thêm ' + (sum2 / nFix).toFixed(1) + ' câu' : ' · chưa em nào tự sửa')));
    var all = tags.map(function(t){ return [t, cnt[t]]; }).concat(other ? [['Ghi lý do riêng', other]] : []);
    var max = Math.max(1, Math.max.apply(null, all.map(function(x){ return x[1]; })));
    all.sort(function(a, b){ return b[1] - a[1]; }).forEach(function(x){
      var row = el('div', 'why-bar'); row.appendChild(el('span', 'why-bar-k', x[0]));
      var bar = el('span', 'why-bar-b'), f = el('i'); f.style.width = (x[1] / max * 100) + '%'; bar.appendChild(f); row.appendChild(bar);
      row.appendChild(el('b', null, String(x[1]))); host.appendChild(row);
    });
  }
  /* Mỗi khung trong "Lớp của thầy" gập lại, bấm nút để hiện ra (nhớ trạng thái trên máy thầy) */
  (function(){
    var KEY = 'i8-cls-open', st = {};
    try{ st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }catch(e){ st = {}; }
    function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} }
    var panels = [].slice.call(document.querySelectorAll('#viewClass .cls-panel'));
    function setOpen(p, on, remember){
      p.classList.toggle('shut', !on);
      var b = p.querySelector('.cls-tog'); if(b){ b.textContent = on ? 'Ẩn ▴' : 'Hiện ▾'; b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
      if(remember){ st[p.dataset.pk] = on; save(); }
    }
    panels.forEach(function(p, i){
      var ph = p.querySelector('.cls-ph'), h = ph && ph.querySelector('h3'); if(!ph || !h) return;
      p.dataset.pk = p.id || ('p' + i + ':' + h.textContent.replace(/\d+/g, '').trim().slice(0, 30));
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cls-tog';
      ph.appendChild(b);
      function flip(){ setOpen(p, p.classList.contains('shut'), true); }
      b.addEventListener('click', flip);
      h.addEventListener('click', flip); h.classList.add('cls-htog');
      setOpen(p, st[p.dataset.pk] === undefined ? p.id === 'clsActBox' : st[p.dataset.pk] === true, false);
    });
    window.I8_CLS_OPEN = function(x){
      var n = typeof x === 'string' ? document.getElementById(x) : x;
      var p = n && n.closest ? n.closest('.cls-panel') : null;
      if(p && p.classList.contains('shut')) setOpen(p, true, true);
    };
  })();
  function busy(){
    var root = document.getElementById('viewClass');
    if(root.querySelector('[data-dirty="1"]')) return true;
    var a = document.activeElement;
    return !!(a && root.contains(a) && a.id !== 'clsWeekSel' && a.id !== 'clsSort' && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
  }
  var stale = false, lastRender = 0, liteT = null;
  function viewOn(){ var v = document.getElementById('viewClass'); return !!(v && !v.hidden && !document.hidden); }
  function pushLite(){ if(liteT) return; liteT = setTimeout(function(){ liteT = null; try{ pushTeacher(Object.keys(students).map(function(k){ return { s: students[k] }; })); }catch(e){} }, 5000); }
  function render(force){
    timer = null;
    if(force !== true && !viewOn()){ stale = true; pushLite(); return; }
    if(force !== true && Date.now() - lastRender < 4000){ timer = setTimeout(render, 4000 - (Date.now() - lastRender)); return; }
    if(force !== true && busy()){ timer = setTimeout(render, 1500); return; }
    lastRender = Date.now(); stale = false;
    var arr = Object.keys(students).map(function(k){ return students[k]; })
      .filter(function(s){ return selfChk.checked || s.uid !== myId; });
    var rows = arr.map(function(s){ return { s: s, st: stats(s) }; });
    var totalW = 0, weekW = 0, attn = 0, maxTotal = 0, waiting = 0;
    rows.forEach(function(r){ totalW += r.st.total; weekW += r.st.week; waiting += r.st.waiting + r.st.waitT + r.st.waitS; if(r.st.attn) attn++; if(r.st.total > maxTotal) maxTotal = r.st.total; });
    document.getElementById('clsWait').textContent = waiting;
    document.getElementById('clsStudents').textContent = rows.length;
    document.getElementById('clsAttn').textContent = attn;
    document.getElementById('clsDue').textContent = rows.reduce(function(n, r){ return n + r.st.due; }, 0);
    classCnt.textContent = rows.length;
    var mode = sortSel.value;
    rows.sort(function(a, b){
      if(mode === 'least') return a.st.total - b.st.total;
      if(mode === 'recent') return a.st.idle - b.st.idle;
      if(mode === 'idle') return b.st.idle - a.st.idle;
      if(mode === 'due') return b.st.due - a.st.due || b.st.total - a.st.total;
      if(mode === 'wait') return (b.st.waiting + b.st.waitT + b.st.waitS) - (a.st.waiting + a.st.waitT + a.st.waitS);
      if(mode === 'name') return nameOf(a.s.uid).localeCompare(nameOf(b.s.uid), 'vi');
      return b.st.total - a.st.total;
    });
    list.textContent = '';
    if(!rows.length){ list.appendChild(el('div', 'nb-empty', 'Chưa có em nào vào trang. Khi em mở trang bằng tài khoản được mời, tên em sẽ hiện ở đây.')); return; }
    rows.forEach(function(r, i){ list.appendChild(studentEl(r.s, r.st, maxTotal, i)); });
    renderAct(rows); renderVid(rows); renderTable(rows); renderQueue(rows); renderWhy(rows); renderSpeak(rows);
    pushTeacher(rows);
  }
  function pushTeacher(rows){
    if(!window.I8_FBPUSH) return;
    var items = [];
    rows.forEach(function(r){
      var s = r.s, nm = nameOf(s.uid);
      (s.spsub || []).forEach(function(x){
        if(!spState(s, x.week).waiting) return;
        items.push({ key: 'tsp/' + s.uid + '/' + x.week, stamp: x.at, when: x.at, week: x.week, hash: '#class', label: nm + ' · Speaking Tuần ' + x.week,
          sub: 'Đã nộp bài nói lên Drive · ' + fmtWhen(x.at),
          prep: function(){ if(spWeek && +spWeek.value !== x.week){ spWeek.value = String(x.week); try{ localStorage.setItem('i8-cls-spw', spWeek.value); }catch(e){} render(true); } } });
      });
      s.essays.forEach(function(e){ if(e.comment || e.band || e.link) return;
        items.push({ key: 'tq/e/' + s.uid + '/' + e.id, stamp: e.at, when: e.at, week: e.week, hash: '#class', label: nm + ' · Writing Task ' + e.task, sub: 'Nộp bài viết · ' + fmtWhen(e.at) }); });
      (s.trans || []).forEach(function(x){ if(x.score || x.comment) return;
        items.push({ key: 'tq/t/' + s.uid + '/' + x.id, stamp: x.at, when: x.at, week: x.week, hash: '#class', label: nm + ' · Bài dịch ' + (SNQ[x.section] || x.section), sub: 'Nộp bài dịch · ' + fmtWhen(x.at) }); });
      (s.vocabex || []).forEach(function(x){ if(true) return;
        items.push({ key: 'tq/v/' + s.uid + '/' + x.id, stamp: x.at, when: x.at, week: x.week, hash: '#class', label: nm + ' · Bài tập từ vựng Tuần ' + x.week, sub: 'Phần 1 đúng ' + x.score1 + '/' + x.total1 + ' · ' + fmtWhen(x.at) }); });
    });
    window.I8_FBPUSH('teacher', items);
  }

  /* --- Speaking: thầy ghi band / nhận xét / link cho từng em theo tuần --- */
  var spWeek = document.getElementById('clsSpWeek');
  if(spWeek){
    var spw0 = 1; try{ spw0 = +localStorage.getItem('i8-cls-spw') || (window.CLS_CUR_WEEK || 1); }catch(e){}
    for(var wi = 1; wi <= TOTAL_WEEKS; wi++){ var ow = el('option', null, 'Tuần ' + wi); ow.value = String(wi); if(wi === spw0) ow.selected = true; spWeek.appendChild(ow); }
    spWeek.addEventListener('change', function(){ try{ localStorage.setItem('i8-cls-spw', spWeek.value); }catch(e){} render(true); });
  }
  function spRow(s, wk){
    var ss = spState(s, wk), fb = ss.fb;
    var key = 'sp/' + s.uid + '/' + wk;
    var box = el('details', 'sp-fb-row' + (ss.waiting ? ' wait' : '')); if(openSet[key]) box.open = true;
    box.dataset.fbk = 'tsp/' + s.uid + '/' + wk;
    box.addEventListener('toggle', function(){ if(box.open) openSet[key] = true; else delete openSet[key]; });
    var sum = el('summary');
    var nm = el('span', 'sp-fb-nm'); nm.appendChild(el('b', null, nameOf(s.uid)));
    nm.appendChild(el('span', 'sp-fb-sub' + (ss.sub ? ' on' : ''), ss.sub ? '🎙 Đã nộp ' + fmtWhen(ss.sub.at) : 'Chưa báo nộp'));
    sum.appendChild(nm);
    sum.appendChild(ss.waiting ? el('span', 'pill accent', fb ? 'Nộp lại · chờ nhận xét' : 'Chờ nhận xét') : fb ? el('span', 'pill good', 'Đã gửi' + (fb.band ? ' · Band ' + fb.band : '') + ' · ' + fmtWhen(fb.at)) : el('span', 'pill', 'Chưa nhận xét'));
    box.appendChild(sum);
    var f = el('form', 'fb-form'); f.noValidate = true;
    var lb = el('label', null, 'Band (không bắt buộc)'); var band = el('input'); band.maxLength = 6; band.placeholder = 'vd: 6.0'; band.autocomplete = 'off'; band.value = fb ? fb.band : ''; lb.appendChild(band);
    var ll = el('label', null, 'Link (không bắt buộc)'); var li = el('input'); li.type = 'url'; li.maxLength = 800; li.placeholder = 'https://drive.google.com/…'; li.autocomplete = 'off'; li.value = fb ? fb.link : ''; ll.appendChild(li);
    var lc = el('label', 'full', 'Nhận xét gửi em'); var cm = el('textarea'); cm.rows = 4; cm.maxLength = 6000; cm.placeholder = 'Fluency, từ vựng, ngữ pháp, phát âm… và 1-2 điều cần sửa tuần sau'; cm.value = fb ? fb.comment : ''; lc.appendChild(cm);
    var row = el('div', 'sb-row'); var btn = el('button', 'submit-btn', fb ? 'Cập nhật' : 'Gửi nhận xét cho em'); btn.type = 'submit';
    var st = el('span', 'sb-status'); showFlash(key, st);
    row.appendChild(btn); row.appendChild(st);
    [lb, ll, lc, row].forEach(function(x){ f.appendChild(x); });
    f.addEventListener('input', function(){ dirty(f); });
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var b = band.value.trim(), u = li.value.trim(), t = cm.value.trim();
      if(!b && !u && !t){ st.textContent = 'Thầy ghi band, nhận xét hoặc dán link trước nhé.'; st.className = 'sb-status warn'; return; }
      if(u && !/^https:\/\/\S+$/.test(u)){ st.textContent = 'Link phải bắt đầu bằng https:// nhé.'; st.className = 'sb-status warn'; return; }
      btn.disabled = true; st.textContent = 'Đang gửi…'; st.className = 'sb-status';
      var now = new Date().toISOString();
      db.collection('books/' + s.uid + '/spfb').doc('w' + wk).set({ week: wk, band: b, comment: t, link: u, at: now, fbAt: now }).then(function(){
        clean(f); setFlash(key, st, 'Đã gửi. Em mở trang là có thông báo.', 'good'); enqueue(s);
      }, function(){ btn.disabled = false; st.textContent = 'Chưa gửi được, thầy thử lại.'; st.className = 'sb-status warn'; });
    });
    box.appendChild(f);
    return box;
  }
  function renderSpeak(rows){
    var host = document.getElementById('clsSp'); if(!host || !spWeek) return;
    var wk = +spWeek.value || 1;
    var dl = document.getElementById('clsSpDrive'); if(dl){ var u = (window.I8_SPDRIVE || {})[wk]; dl.textContent = 'thư mục Drive bài nói Tuần ' + wk; if(u){ dl.href = u; dl.removeAttribute('aria-disabled'); } else { dl.removeAttribute('href'); dl.setAttribute('aria-disabled', 'true'); } }
    host.textContent = '';
    if(!rows.length){ host.appendChild(el('div', 'stu-empty', 'Chưa có em nào.')); return; }
    rows.slice().sort(function(a, b){
      var wa = spState(a.s, wk).waiting ? 0 : 1, wb = spState(b.s, wk).waiting ? 0 : 1;
      return wa - wb || nameOf(a.s.uid).localeCompare(nameOf(b.s.uid), 'vi');
    })
      .forEach(function(r){ host.appendChild(spRow(r.s, wk)); });
  }

  /* --- bảng điểm quá trình --- */
  var weekSel = document.getElementById('clsWeekSel');
  for(var wi = 1; wi <= TOTAL_WEEKS; wi++){ var wo = el('option', null, 'Tuần ' + wi); wo.value = String(wi); weekSel.appendChild(wo); }
  weekSel.value = String(window.CLS_CUR_WEEK || 1);
  weekSel.addEventListener('change', function(){ render(true); });
  function scCell(v){
    var td = el('td');
    if(!v){ td.appendChild(el('span', 'sc-none', '–')); return td; }
    td.appendChild(el('b', /chờ/.test(v.main) ? 'sc-wait' : null, v.main));
    if(v.sub) td.appendChild(el('small', null, v.sub));
    return td;
  }

  /* --- Hoạt động học tập: nghe nhạc / game giới thiệu bài / luyện tập --- */
  var ACT = { m: { t: 'Nghe nhạc', unit: 'bài', empty: 'Chưa em nào bấm nghe nhạc.', top: 'Bài được nghe nhiều nhất' },
              g: { t: 'Game giới thiệu bài', unit: 'game', empty: 'Chưa em nào chơi game giới thiệu bài.', top: 'Game được chơi nhiều nhất' },
              p: { t: 'Luyện tập', unit: 'dạng bài', empty: 'Chưa em nào vào phần luyện tập.', top: 'Dạng bài được làm nhiều nhất' } };
  var actKind = 'm', actRange = document.getElementById('clsActRange');
  function fmtMin(sec){
    sec = Math.round(sec || 0); if(sec <= 0) return '0 phút';
    if(sec < 60) return '< 1 phút';
    var m = Math.round(sec / 60); if(m < 60) return m + ' phút';
    var h = Math.floor(m / 60); return h + ' giờ ' + p2(m % 60);
  }
  function dayAgo(n){ var d = new Date(); d.setDate(d.getDate() - n); return dayOf(d); }
  function actOf(s, kind, range){
    var a = s.act || {}, d = a.d || {}, from = range > 0 ? dayAgo(range - 1) : '', sec = 0, days = 0, spark = [], i;
    Object.keys(d).forEach(function(day){ if(from && day < from) return; var v = (d[day] && +d[day][kind]) || 0; if(v > 0){ sec += v; days++; } });
    for(i = 6; i >= 0; i--){ var dd = d[dayAgo(i)]; spark.push((dd && +dd[kind]) || 0); }
    var items = (a.it && a.it[kind]) || {}, top = null;
    Object.keys(items).forEach(function(k){ var x = items[k]; if(x && (!top || (+x.s || 0) > (+top.s || 0))) top = x; });
    var last = (a.last && a.last[kind]) || '';
    return { sec: sec, days: days, spark: spark, top: top, last: last, plays: Object.keys(items).reduce(function(n, k){ return n + (+items[k].n || 0); }, 0) };
  }
  function sparkEl(vals){
    var wrap = el('span', 'act-spark'), mx = Math.max.apply(null, vals.concat([1]));
    vals.forEach(function(v, i){ var b = el('i'); b.style.height = v > 0 ? Math.max(14, Math.round(v / mx * 100)) + '%' : '0'; if(v <= 0) b.className = 'z'; b.title = fmtMin(v); if(i === vals.length - 1) b.className += ' now'; wrap.appendChild(b); });
    return wrap;
  }
  /* --- Luyện tập: từng phần, từng học sinh làm được bao nhiêu bài --- */
  var PSECT = [
    { g: 'Reading', ic: '📖', it: [['a1', 'Cụm → paraphrase'], ['a2', 'Paraphrase → cụm'], ['a3', 'Từ đồng nghĩa'], ['a4', 'Từ trái nghĩa'], ['B', 'Bấm tìm câu trong bài'], ['C', 'Cùng nghĩa / khác nghĩa'], ['D', 'Điền câu viết lại']] },
    { g: 'Listening', ic: '🎧', it: [['L1', 'Nghe cụm → cụm cùng nghĩa'], ['L2', 'Nghe câu → câu viết lại'], ['L3', 'Nghe và điền từ'], ['map', 'Map'], ['mcq', 'Trắc nghiệm MCQ'], ['rf', 'Nghe phản xạ ngẫu nhiên']] },
    { g: 'Writing', ic: '✍️', it: [['wt1', 'Task 1 · Process diagram'], ['wgp', 'Grammar Practice'], ['wbody', 'Viết body Task 2'], ['wlg', 'Task 1 · Line graph'], ['wres', 'Cứu bài Task 2 (đã mở video)']] }
  ];
  function pstat(s, key){ var x = (s.act && s.act.it && s.act.it.p && s.act.it.p[key]) || null; return x ? { c: +x.c || 0, n: +x.n || 0, s: +x.s || 0 } : { c: 0, n: 0, s: 0 }; }
  function pgroup(s, g){ var r = { c: 0, n: 0, s: 0 }; g.it.forEach(function(k){ var x = pstat(s, k[0]); r.c += x.c; r.n += x.n; r.s += x.s; }); return r; }
  function renderPrac(rows, range){
    var host = document.getElementById('clsAct');
    var data = rows.map(function(r){ return { s: r.s, a: actOf(r.s, 'p', range) }; });
    data.forEach(function(x){ x.g = PSECT.map(function(g){ return pgroup(x.s, g); }); x.c = x.g.reduce(function(n, y){ return n + y.c; }, 0); x.min = x.a.sec; });
    var users = data.filter(function(x){ return x.a.sec > 0 || x.a.plays > 0; });
    var totSec = data.reduce(function(n, x){ return n + x.a.sec; }, 0), totC = data.reduce(function(n, x){ return n + x.c; }, 0);
    var tiles = el('div', 'cls-tiles act-tiles');
    function tile(v, l, cls){ var t = el('div', 'cls-tile' + (cls ? ' ' + cls : '')); t.appendChild(el('div', 'v', v)); t.appendChild(el('div', 'l', l)); tiles.appendChild(t); }
    tile(users.length + '/' + data.length, 'em đã vào phần Luyện tập', users.length ? '' : 'attn');
    tile(String(totC), 'bài đã làm xong (cả lớp)');
    tile(fmtMin(totSec), 'tổng thời gian luyện tập');
    tile(String(data.filter(function(x){ return x.a.spark[6] > 0; }).length), 'em luyện hôm nay');
    host.appendChild(tiles);
    host.appendChild(el('p', 'act-note', '“Bài xong” = số lần em làm xong một bài luyện tập, tính từ khi thầy bật theo dõi mới (10/12). Phút lấy theo khoảng thời gian ở ô chọn phía trên; số bài thì tính từ đầu đến giờ.'));
    // 1) từng phần: cả lớp
    PSECT.forEach(function(g){
      var box = el('div', 'act-top pr-grp'); box.appendChild(el('h4', null, g.ic + ' ' + g.g));
      var head = el('div', 'pr-row pr-h'); ['Phần', 'Số em', 'Bài xong', 'Thời gian'].forEach(function(t){ head.appendChild(el('span', null, t)); }); box.appendChild(head);
      var mx = 1; g.it.forEach(function(k){ var c = 0; data.forEach(function(x){ c += pstat(x.s, k[0]).c; }); mx = Math.max(mx, c); });
      g.it.forEach(function(k){
        var who = 0, c = 0, sec = 0; data.forEach(function(x){ var y = pstat(x.s, k[0]); if(y.c > 0 || y.s > 0 || y.n > 0) who++; c += y.c; sec += y.s; });
        var r = el('div', 'pr-row' + (who ? '' : ' pr-zero')); r.appendChild(el('span', 'pr-n', k[1])); r.appendChild(el('span', null, who + ' em'));
        var cc = el('span', 'pr-c'); cc.appendChild(el('b', null, String(c))); var bar = el('span', 'act-tbar'); var f = el('i'); f.style.width = (c ? Math.max(5, Math.round(c / mx * 100)) : 0) + '%'; bar.appendChild(f); cc.appendChild(bar); r.appendChild(cc);
        r.appendChild(el('span', null, sec ? fmtMin(sec) : '–')); box.appendChild(r);
      });
      host.appendChild(box);
    });
    var other = 0; data.forEach(function(x){ var y = pstat(x.s, 'hub'); other += y.s; });
    if(other > 0) host.appendChild(el('p', 'act-note', 'Ngoài ra ' + fmtMin(other) + ' nằm ở “màn chọn bài” (số liệu cũ và thời gian em đứng ở màn chọn bài, chưa vào phần nào).'));
    // 2) từng học sinh
    host.appendChild(el('h4', 'pr-sub', 'Từng học sinh làm được bao nhiêu bài'));
    data.sort(function(a, b){ return b.c - a.c || b.a.sec - a.a.sec || nameOf(a.s.uid).localeCompare(nameOf(b.s.uid), 'vi'); });
    var tb = el('table', 'sc-table act-table pr-table'), hr = el('tr');
    ['#', 'Học sinh'].concat(PSECT.map(function(g){ return g.ic + ' ' + g.g; }), ['Tổng bài xong', 'Thời gian', 'Gần nhất']).forEach(function(h){ hr.appendChild(el('th', null, h)); });
    var th = el('thead'); th.appendChild(hr); tb.appendChild(th);
    var body = el('tbody'), ncol = 7 + 1;
    data.forEach(function(x, i){
      var used = x.a.sec > 0 || x.a.plays > 0 || x.c > 0, tr = el('tr', used ? '' : 'act-none');
      tr.appendChild(el('td', 'sc-no', String(i + 1)));
      var nt = el('td', 'sc-name'); var nb = el('button', null, nameOf(x.s.uid)); nb.type = 'button'; nb.title = 'Bấm để xem chi tiết từng phần';
      var detail = null;
      nb.addEventListener('click', function(){
        if(detail){ detail.remove(); detail = null; return; }
        detail = el('tr', 'pr-detail'); var td = el('td'); td.colSpan = ncol + 1;
        PSECT.forEach(function(g){
          var col = el('div', 'pr-dcol'); col.appendChild(el('b', null, g.ic + ' ' + g.g));
          g.it.forEach(function(k){ var y = pstat(x.s, k[0]); var line = el('div', 'pr-dl' + (y.c || y.s ? '' : ' pr-zero')); line.appendChild(el('span', null, k[1])); line.appendChild(el('span', null, y.c + ' bài' + (y.s ? ' · ' + fmtMin(y.s) : ''))); col.appendChild(line); });
          td.appendChild(col);
        });
        var go = el('button', 'pr-go', 'Mở hồ sơ học sinh →'); go.type = 'button'; go.addEventListener('click', function(){ openSet[x.s.uid] = true; render(true); var d = list.querySelector('details.stu[data-uid="' + x.s.uid + '"]'); window.I8_CLS_OPEN(list); if(d) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        td.appendChild(go); detail.appendChild(td); tr.parentNode.insertBefore(detail, tr.nextSibling);
      });
      nt.appendChild(nb); tr.appendChild(nt);
      x.g.forEach(function(y){ var td = el('td', 'pr-cell' + (y.c || y.s ? '' : ' pr-zero')); td.appendChild(el('b', null, y.c ? y.c + ' bài' : '–')); if(y.s) td.appendChild(el('small', null, fmtMin(y.s))); tr.appendChild(td); });
      var tt = el('td', 'pr-cell pr-total'); tt.appendChild(el('b', null, used ? String(x.c) : '–')); tr.appendChild(tt);
      tr.appendChild(el('td', 'act-min', x.a.sec ? fmtMin(x.a.sec) : '–'));
      tr.appendChild(el('td', 'act-last', x.a.last ? relDay(dayFromIso(x.a.last)) : '–'));
      body.appendChild(tr);
    });
    tb.appendChild(body); var wrap = el('div', 'sc-wrap'); wrap.appendChild(tb); host.appendChild(wrap);
    host.appendChild(el('p', 'act-note', 'Bấm vào tên một em để xem em đó làm từng phần cụ thể bao nhiêu bài.'));
    if(!document.getElementById('prStyle')){ var st = document.createElement('style'); st.id = 'prStyle';
      st.textContent = '.pr-grp{margin-top:12px}.pr-row{display:grid;grid-template-columns:2.2fr .8fr 2fr 1fr;gap:10px;align-items:center;padding:7px 0;border-top:1px solid rgba(0,0,0,.07);font-size:14px}.pr-row.pr-h{border-top:0;font-size:12px;font-weight:700;color:var(--ink-muted,#666);text-transform:none}.pr-n{font-weight:600}.pr-c{display:flex;align-items:center;gap:8px}.pr-c b{min-width:28px;font-size:16px}.pr-c .act-tbar{flex:1}.pr-zero{opacity:.45}.pr-sub{margin:22px 0 8px;font-size:17px}.pr-cell b{display:block;font-size:15px}.pr-cell small{color:var(--ink-muted,#666);font-size:12px}.pr-total b{font-size:18px}.pr-detail td{background:rgba(0,0,0,.035);padding:12px 14px!important}.pr-dcol{display:inline-block;vertical-align:top;min-width:210px;margin:0 22px 8px 0}.pr-dl{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:3px 0;border-bottom:1px dashed rgba(0,0,0,.08)}.pr-go{margin-top:6px;border:0;background:transparent;color:var(--primary,#0f766e);font-weight:700;cursor:pointer}@media(max-width:640px){.pr-row{grid-template-columns:1.6fr .7fr 1.6fr .9fr;font-size:13px}}';
      document.head.appendChild(st); }
  }
  function renderAct(rows){
    var host = document.getElementById('clsAct'); if(!host) return;
    var kind = actKind, range = +actRange.value || 0, info = ACT[kind];
    host.textContent = '';
    if(kind === 'p'){ renderPrac(rows, range); return; }
    var data = rows.map(function(r){ return { s: r.s, a: actOf(r.s, kind, range) }; });
    var users = data.filter(function(x){ return x.a.sec > 0 || x.a.plays > 0; });
    var tot = data.reduce(function(n, x){ return n + x.a.sec; }, 0), t0 = today();
    var todayN = data.filter(function(x){ return x.a.spark[6] > 0; }).length;
    var tiles = el('div', 'cls-tiles act-tiles');
    function tile(v, l, cls){ var t = el('div', 'cls-tile' + (cls ? ' ' + cls : '')); t.appendChild(el('div', 'v', v)); t.appendChild(el('div', 'l', l)); tiles.appendChild(t); }
    tile(users.length + '/' + data.length, 'em đã dùng', users.length ? '' : 'attn');
    tile(fmtMin(tot), 'tổng thời gian');
    tile(users.length ? fmtMin(tot / users.length) : '0 phút', 'trung bình mỗi em đã dùng');
    tile(String(todayN), 'em dùng hôm nay');
    host.appendChild(tiles);
    if(!data.length){ host.appendChild(el('div', 'stu-empty', 'Chưa có em nào.')); return; }
    if(!users.length){ host.appendChild(el('div', 'stu-empty', info.empty + (range ? ' Thử chọn khoảng thời gian dài hơn.' : ''))); }
    // mục được dùng nhiều nhất (cả lớp, từ đầu đến giờ)
    var agg = {};
    data.forEach(function(x){ var it = (x.s.act && x.s.act.it && x.s.act.it[kind]) || {}; Object.keys(it).forEach(function(k){ var v = it[k]; if(!v) return; var g = agg[k] = agg[k] || { l: v.l || k, s: 0, n: 0, who: 0 }; g.s += +v.s || 0; g.n += +v.n || 0; if((+v.s || 0) > 0 || (+v.n || 0) > 0) g.who++; }); });
    var tops = Object.keys(agg).map(function(k){ return agg[k]; }).sort(function(a, b){ return b.s - a.s || b.n - a.n; }).slice(0, 6);
    if(tops.length){
      var box = el('div', 'act-top'); box.appendChild(el('h4', null, info.top + ' (từ đầu đến giờ)'));
      var mx = Math.max.apply(null, tops.map(function(t){ return t.s; }).concat([1]));
      tops.forEach(function(t){
        var row = el('div', 'act-trow'); row.appendChild(el('span', 'act-tn', t.l));
        var bar = el('span', 'act-tbar'); var f = el('i'); f.style.width = Math.max(4, Math.round(t.s / mx * 100)) + '%'; bar.appendChild(f); row.appendChild(bar);
        row.appendChild(el('span', 'act-tv', fmtMin(t.s) + ' · ' + t.who + ' em'));
        box.appendChild(row);
      });
      host.appendChild(box);
    }
    // bảng từng em
    data.sort(function(a, b){ return b.a.sec - a.a.sec || (b.a.last > a.a.last ? 1 : b.a.last < a.a.last ? -1 : 0) || nameOf(a.s.uid).localeCompare(nameOf(b.s.uid), 'vi'); });
    var tb = el('table', 'sc-table act-table'), hr = el('tr');
    ['#', 'Học sinh', 'Thời gian', 'Số ngày', '7 ngày qua', 'Gần nhất', 'Hay dùng nhất'].forEach(function(h){ hr.appendChild(el('th', null, h)); });
    var th = el('thead'); th.appendChild(hr); tb.appendChild(th);
    var body = el('tbody'), mxs = Math.max.apply(null, data.map(function(x){ return x.a.sec; }).concat([1]));
    data.forEach(function(x, i){
      var a = x.a, tr = el('tr'), used = a.sec > 0 || a.plays > 0; if(!used) tr.className = 'act-none';
      tr.appendChild(el('td', 'sc-no', String(i + 1)));
      var nt = el('td', 'sc-name'); var nb = el('button', null, nameOf(x.s.uid)); nb.type = 'button';
      nb.addEventListener('click', function(){ openSet[x.s.uid] = true; render(true); var d = list.querySelector('details.stu[data-uid="' + x.s.uid + '"]'); window.I8_CLS_OPEN(list); if(d) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      nt.appendChild(nb); tr.appendChild(nt);
      var tc = el('td', 'act-min');
      if(used){ tc.appendChild(el('b', null, fmtMin(a.sec))); var bar = el('span', 'act-tbar'); var f = el('i'); f.style.width = Math.max(3, Math.round(a.sec / mxs * 100)) + '%'; bar.appendChild(f); tc.appendChild(bar); }
      else tc.appendChild(el('span', 'act-no', 'chưa dùng'));
      tr.appendChild(tc);
      tr.appendChild(el('td', 'act-d', used ? String(a.days) : '–'));
      var sp = el('td', 'act-sp'); sp.appendChild(sparkEl(a.spark)); tr.appendChild(sp);
      tr.appendChild(el('td', 'act-last', a.last ? relDay(dayFromIso(a.last)) : '–'));
      tr.appendChild(el('td', 'act-topi', a.top && (+a.top.s > 0 || +a.top.n > 0) ? a.top.l : '–'));
      body.appendChild(tr);
    });
    tb.appendChild(body);
    var wrap = el('div', 'sc-wrap'); wrap.appendChild(tb); host.appendChild(wrap);
    host.appendChild(el('p', 'act-note', kind === 'm'
      ? 'Phút nghe = thời gian nhạc thật sự đang phát trên máy em (bấm dừng thì không tính). Em để nhạc chạy và đi làm việc khác thì vẫn tính.'
      : 'Phút = thời gian em thật sự đang ' + (kind === 'g' ? 'chơi game' : 'làm luyện tập') + ' trên trang. Đóng tab, chuyển sang app khác, hoặc 2 phút không chạm gì thì ngừng đếm.'));
  }
  Array.prototype.forEach.call(document.querySelectorAll('.act-seg button'), function(b){
    b.addEventListener('click', function(){ actKind = b.dataset.k; Array.prototype.forEach.call(document.querySelectorAll('.act-seg button'), function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b ? 'true' : 'false'); }); schedule(); render(true); });
  });
  if(actRange) actRange.addEventListener('change', function(){ render(true); });

  function renderTable(rows){
    var w = +weekSel.value || 1, host = document.getElementById('clsTable');
    host.textContent = '';
    if(!rows.length){ host.appendChild(el('div', 'stu-empty', 'Chưa có em nào.')); return; }
    var tb = el('table', 'sc-table'), hr = el('tr');
    ['#', 'Học sinh', 'Reading', 'Listening', 'Writing', 'Dịch'].forEach(function(h){ hr.appendChild(el('th', null, h)); });
    var th = el('thead'); th.appendChild(hr); tb.appendChild(th);
    var body = el('tbody');
    rows.forEach(function(r, i){
      var s = r.s, sc = window.I8_SCORE(w, s.attempts, s.essays, s.trans || []), tr = el('tr');
      tr.appendChild(el('td', 'sc-no', String(i + 1)));
      var nt = el('td', 'sc-name'); var nb = el('button', null, nameOf(s.uid)); nb.type = 'button';
      nb.addEventListener('click', function(){ openSet[s.uid] = true; render(true); var d = list.querySelector('details.stu[data-uid="' + s.uid + '"]'); window.I8_CLS_OPEN(list); if(d) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      nt.appendChild(nb); tr.appendChild(nt);
      [sc.reading, sc.listening, sc.writing, sc.dich].forEach(function(v){ tr.appendChild(scCell(v)); });
      body.appendChild(tr);
    });
    tb.appendChild(body);
    var wrap = el('div', 'sc-wrap'); wrap.appendChild(tb); host.appendChild(wrap);
  }

  /* --- danh sách bài chờ chấm: đánh số, có đề + bài làm + ô chấm --- */
  var SNQ = { reading: 'Passage 1', reading2: 'Passage 2', reading3: 'Passage 3', w2r1: 'Passage 1', w2r2: 'Passage 2', w2r3: 'Passage 3', w3r1: 'Passage 1', w3r2: 'Passage 2', w3r3: 'Passage 3', w4r1: 'Passage 1', w4r2: 'Passage 2', w4r3: 'Passage 3' };
  function essayPrompt(week, task){
    var boxes = document.querySelectorAll('#writing' + (week > 1 ? week : '') + ' .wtask-box');
    return boxes[task - 1] ? boxes[task - 1].textContent.trim().replace(/\s+/g, ' ') : '';
  }
  function paraText(section, p){
    var out = '';
    document.querySelectorAll('#' + section + ' .passage p').forEach(function(x){ var s = x.querySelector('.para'); if(s && s.textContent.trim() === p) out = x.textContent.replace(/^\s*\w+\s+/, '').trim(); });
    return out;
  }
  function qItem(n, q){
    var s = q.s, x = q.x, box = el('article', 'q-item'); box.dataset.qUid = s.uid;
    var V = q.kind === 'vocab', VX = V ? ((window.I8_VEX || {})[x.week] || { gap: [], tr: [] }) : null;
    box.dataset.fbk = (q.kind === 'essay' ? 'tq/e/' : V ? 'tq/v/' : 'tq/t/') + s.uid + '/' + x.id;
    var hd = el('div', 'q-hd');
    hd.appendChild(el('span', 'q-no', String(n)));
    var ht = el('div', 'q-ht');
    ht.appendChild(el('b', null, nameOf(s.uid)));
    ht.appendChild(el('span', null, (q.kind === 'essay' ? 'Writing Task ' + x.task : V ? 'Bài tập từ vựng' : 'Dịch ' + (SNQ[x.section] || x.section)) + ' · Tuần ' + x.week + ' · nộp ' + fmtWhen(x.at) + (q.kind === 'essay' ? ' · ' + x.words + ' từ' : '')));
    hd.appendChild(ht);
    /* xoá bài (vd: em nộp nhầm / nộp lại bài mới) */
    var colName = q.kind === 'essay' ? 'essays' : V ? 'vocabex' : 'trans', arr = q.kind === 'essay' ? 'essays' : V ? 'vocabex' : 'trans';
    var xb = el('button', 'q-del', 'Xoá bài'); xb.type = 'button'; xb.title = 'Xoá bài này khỏi danh sách chờ chấm';
    var cf = el('div', 'q-delbox'); cf.hidden = true;
    cf.appendChild(el('span', null, 'Xoá hẳn bài này của ' + nameOf(s.uid) + '? Em sẽ không thấy bài này nữa.'));
    var yes = el('button', 'nb-yes', 'Xoá'); yes.type = 'button';
    var no = el('button', 'nb-no', 'Không'); no.type = 'button';
    var dst = el('span', 'nb-err');
    cf.appendChild(yes); cf.appendChild(no); cf.appendChild(dst);
    xb.addEventListener('click', function(){ cf.hidden = false; xb.hidden = true; try{ no.focus(); }catch(e){} });
    no.addEventListener('click', function(){ cf.hidden = true; xb.hidden = false; dst.textContent = ''; });
    yes.addEventListener('click', function(){
      yes.disabled = true; yes.textContent = 'Đang xoá…'; dst.textContent = '';
      Promise.resolve(db.collection('books/' + s.uid + '/' + colName).doc(x.id).delete()).then(function(){
        s[arr] = (s[arr] || []).filter(function(y){ return y.id !== x.id; });
        flash['done'] = { text: 'Đã xoá bài của ' + nameOf(s.uid) + '.', kind: 'good', until: Date.now() + 8000 };
        enqueue(s); render(true);
      }, function(){ yes.disabled = false; yes.textContent = 'Xoá'; dst.textContent = 'Chưa xoá được, thầy thử lại.'; });
    });
    hd.appendChild(xb); box.appendChild(hd); box.appendChild(cf);
    var f = el('form', 'fb-form q-form'); f.noValidate = true;
    if(q.kind === 'essay'){
      var pr = essayPrompt(x.week, x.task);
      box.appendChild(el('div', 'q-k', 'Đề bài'));
      box.appendChild(el('div', 'q-prompt', pr || 'Đề Writing Task ' + x.task + ', Tuần ' + x.week));
      box.appendChild(el('div', 'q-k', 'Bài làm của em'));
      box.appendChild(el('div', 'essay-text q-work', x.text));
    } else if(V){
      box.appendChild(el('div', 'q-k', 'Phần 1 · điền từ (máy chấm)'));
      var wr = []; x.ans.forEach(function(a, k){ var g = VX.gap[k]; if(g && !String(g[1]).split('|').some(function(v){ return v.toLowerCase() === a.toLowerCase().trim(); })) wr.push((k + 1) + '. ' + (a || '(trống)') + ' → ' + String(g[1]).split('|')[0]); });
      box.appendChild(el('div', 'q-prompt', 'Đúng ' + x.score1 + '/' + x.total1 + (wr.length ? ' · Sai: ' + wr.join(' · ') : ' · không sai câu nào')));
      box.appendChild(el('div', 'q-k', 'Phần 2 · dịch Việt → Anh (thầy chấm)'));
      x.items.forEach(function(it){
        var t = VX.tr[+it.n - 1] || [];
        var r = el('div', 'vx-qrow');
        r.appendChild(el('div', 'vx-qvi', it.n + '. ' + (t[0] || '') + (t[1] ? ' (' + t[1] + ')' : '')));
        r.appendChild(el('div', 'essay-text q-work', it.en || '(bỏ trống)'));
        if(t[2]) r.appendChild(el('div', 'vx-qkey', 'Gợi ý: ' + t[2]));
        box.appendChild(r);
      });
    } else {
      x.items.forEach(function(it){
        box.appendChild(el('div', 'q-k', 'Đoạn ' + it.p + ' · đề (tiếng Anh)'));
        box.appendChild(el('div', 'q-prompt', paraText(x.section, it.p) || 'Đoạn ' + it.p));
        box.appendChild(el('div', 'q-k', 'Đoạn ' + it.p + ' · bài dịch của em'));
        box.appendChild(el('div', 'essay-text q-work', it.vi || '(bỏ trống)'));
      });
    }
    var key = (q.kind === 'essay' ? 'q/e/' : V ? 'q/v/' : 'q/t/') + s.uid + '/' + x.id;
    var lb = el('label', null, V ? 'Điểm phần dịch' : q.kind === 'trans' ? 'Điểm' : 'Band (không bắt buộc)'); var sc = el('input'); sc.maxLength = 10; sc.placeholder = q.kind !== 'essay' ? 'vd: 8/10' : 'vd: 6.0'; sc.autocomplete = 'off'; lb.appendChild(sc);
    var cm = null, lk = null;
    if(q.kind === 'essay'){ lk = linkField(''); f.appendChild(lk.label); }
    var lc = el('label', 'full', q.kind === 'essay' ? 'Nhận xét gửi em (không bắt buộc)' : 'Nhận xét gửi em'); cm = el('textarea'); cm.rows = 4; cm.maxLength = 6000; lc.appendChild(cm);
    f.appendChild(lb); f.appendChild(lc);
    var fixes = {};
    if(V) x.items.forEach(function(it){
      if(!it.en) return;
      var l = el('label', 'full', 'Sửa câu ' + it.n + ' (không bắt buộc)'); var ta = el('textarea'); ta.rows = 2; ta.maxLength = 600; l.appendChild(ta); f.appendChild(l); fixes[it.n] = ta;
    });
    if(q.kind === 'trans') x.items.forEach(function(it){
      var l = el('label', 'full', 'Bản chỉnh đoạn ' + it.p + ' (không bắt buộc)'); var ta = el('textarea'); ta.rows = 3; ta.maxLength = 4000; l.appendChild(ta); f.appendChild(l); fixes[it.p] = ta;
    });
    var row = el('div', 'sb-row'); var btn = el('button', 'submit-btn', 'Chấm xong, gửi cho em'); btn.type = 'submit';
    var st = el('span', 'sb-status'); showFlash(key, st);
    row.appendChild(btn); row.appendChild(st); f.appendChild(row);
    if(lk) f.appendChild(el('div', 'ret-hint', LINK_HINT));
    f.addEventListener('input', function(){ dirty(f); });
    f.addEventListener('submit', function(ev){
      ev.preventDefault();
      var a = sc.value.trim(), t = cm ? cm.value.trim() : '', u = lk ? lk.input.value.trim() : '';
      if(lk){
        if(!u && !a && !t){ st.textContent = 'Thầy dán link bài chữa hoặc ghi nhận xét trước nhé.'; st.className = 'sb-status warn'; return; }
        if(!linkOk(u)){ st.textContent = 'Link phải bắt đầu bằng https:// nhé.'; st.className = 'sb-status warn'; return; }
      } else if(!a && !t){ st.textContent = 'Thầy ghi điểm hoặc nhận xét trước nhé.'; st.className = 'sb-status warn'; return; }
      var upd = q.kind !== 'essay' ? { score: a, comment: t, fbAt: new Date().toISOString() } : { band: a, link: u, comment: t, fbAt: new Date().toISOString() };
      if(q.kind !== 'essay'){ var fx = {}; Object.keys(fixes).forEach(function(p){ var v = fixes[p].value.trim(); if(v) fx[p] = v; }); if(Object.keys(fx).length) upd.fixes = fx; }
      btn.disabled = true; st.textContent = 'Đang gửi…'; st.className = 'sb-status';
      db.collection('books/' + s.uid + '/' + (q.kind === 'essay' ? 'essays' : V ? 'vocabex' : 'trans')).doc(x.id).update(upd).then(function(){ enqueue(s);
        clean(f); flash['done'] = { text: 'Đã chấm bài của ' + nameOf(s.uid) + '.', kind: 'good', until: Date.now() + 8000 }; render(true);
      }, function(){ btn.disabled = false; st.textContent = 'Chưa gửi được, thầy thử lại.'; st.className = 'sb-status warn'; });
    });
    box.appendChild(f);
    return box;
  }
  function renderQueue(rows){
    var host = document.getElementById('clsQueue'), items = [];
    rows.forEach(function(r){
      r.s.essays.forEach(function(x){ if(!(x.band || x.comment || x.link)) items.push({ kind: 'essay', s: r.s, x: x }); });
      (r.s.trans || []).forEach(function(x){ if(!(x.score || x.comment)) items.push({ kind: 'trans', s: r.s, x: x }); });
      
    });
    items.sort(function(a, b){ return a.x.at < b.x.at ? -1 : 1; });
    document.getElementById('clsQn').textContent = items.length;
    host.textContent = '';
    var f = flash['done']; if(f && f.until > Date.now()) host.appendChild(el('p', 'sb-status good', f.text));
    if(!items.length){ host.appendChild(el('div', 'stu-empty', 'Không còn bài nào chờ chấm.')); return; }
    items.forEach(function(q, i){ host.appendChild(qItem(i + 1, q)); });
  }
  document.getElementById('clsDueBtn').addEventListener('click', function(){ sortSel.value = 'due'; render(true); window.I8_CLS_OPEN(list); list.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  document.getElementById('clsWaitBtn').addEventListener('click', function(){ window.I8_CLS_OPEN('clsQueueBox'); document.getElementById('clsQueueBox').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  function schedule(){ if(timer) return; timer = setTimeout(render, 80); }

  function resolveNames(){
    if(!user || !user.profiles) return;
    var ids = Object.keys(students).filter(function(uid){ return !names[uid]; });
    if(!ids.length) return;
    Promise.resolve(user.profiles(ids)).then(function(ps){
      ps = ps || {};
      Object.keys(ps).forEach(function(k){ names[k] = ps[k]; });
      schedule(); clsEvent();
    }, function(){});
  }

  /* Mỗi trang chỉ được theo dõi trực tiếp tối đa 64 luồng dữ liệu, mà mỗi em có 5 loại bài
     → lớp đông là vượt. Nên trang của thầy TẢI từng lượt (không theo dõi trực tiếp):
     tải khi mở trang, tự tải lại mỗi 60 giây, sau mỗi lần thầy chấm/gửi, và khi bấm "Cập nhật". */
  function mapW(snap, s){ s.words = snap.docs.map(function(d){ return normWord(d.data()); }); s.loadedW = true; }
  function mapA(snap, s){
    s.attempts = snap.docs.map(function(d){ var x = d.data() || {}; return { week: +x.week || 1, section: x.section, at: String(x.at || ''), score: x.score, total: x.total, items: x.items, secs: x.secs, why: (x.why && typeof x.why === 'object') ? x.why : null, score2: typeof x.score2 === 'number' ? x.score2 : null }; });
    s.loadedA = true;
  }
  function mapE(snap, s){
    s.essays = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, week: +x.week || 1, task: +x.task || 2, text: String(x.text || ''), words: +x.words || 0,
      at: String(x.at || ''), band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000), link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '' }; });
    s.loadedE = true;
  }
  function mapR(snap, s){
    s.returns = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, week: +x.week || 1, title: String(x.title || ''), name: String(x.name || ''),
      url: x.url, assetId: x.assetId, at: String(x.at || '') }; });
  }
  function mapT(snap, s){
    s.trans = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, week: +x.week || 1, section: String(x.section || ''), at: String(x.at || ''),
      items: Array.isArray(x.items) ? x.items.map(function(i){ return { p: String((i && i.p) || ''), vi: String((i && i.vi) || '') }; }) : [],
      score: String(x.score || '').slice(0, 10), comment: String(x.comment || '').slice(0, 6000), fixes: (x.fixes && typeof x.fixes === 'object') ? x.fixes : {} }; });
  }
  function mapG(snap, s){
    s.grammar = snap.docs.map(function(d){ var x = d.data() || {}; return { lesson: String(x.lesson || d.id), status: x.status === 'done' ? 'done' : 'progress',
      started: String(x.started || ''), done: String(x.done || ''), at: String(x.at || ''), tries: +x.tries || 0,
      practiced: Array.isArray(x.practiced) ? x.practiced.map(String).slice(-20) : [] }; });
  }
  function mapWL(snap, s){
    s.wlog = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, at: String(x.at || ''), src: String(x.src || ''), text: String(x.text || '').slice(0, 2500), words: +x.words || 0, sents: +x.sents || 0, errs: +x.errs || 0,
      tags: (x.tags && typeof x.tags === 'object') ? x.tags : {}, top: Array.isArray(x.top) ? x.top.slice(0, 10).map(function(t){ return { t: +(t && t.t) || 0, f: String((t && t.f) || ''), x: String((t && t.x) || '') }; }) : [] }; });
  }
  function mapPL(snap, s){
    s.plog = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, at: String(x.at || ''), title: String(x.title || 'Map').slice(0, 30), mode: x.mode === 'prac' ? 'prac' : 'exam', sc: +x.sc || 0, total: +x.total || 0, past: !!x.past }; });
  }
  /* Video chữa bài: em có xem không, xem bao lâu (books/<uid>/vlog) */
  function mapVL(snap, s){
    s.vlog = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, at: String(x.at || ''), secs: +x.secs || 0, opens: +x.opens || 0, est: !!x.est, mode: String(x.mode || ''), dur: +x.dur || 0,
      m: (x.m && typeof x.m === 'object') ? x.m : {} }; });
  }
  function vlOf(s, id){ var r = null; (s.vlog || []).forEach(function(x){ if(x.id === id) r = x; }); return r; }
  function vlMin(sec){ sec = Math.round(sec || 0); return sec < 60 ? sec + ' giây' : Math.floor(sec / 60) + ' phút' + (sec % 60 ? ' ' + (sec % 60) + ' giây' : ''); }
  function vlLine(s){
    var V = window.I8_VIDEOS || [];
    return V.map(function(v){ var x = vlOf(s, v.id);
      if(!x || (!x.opens && x.secs < 5)) return 'Video ' + v.label + ': chưa xem';
      return 'Video ' + v.label + ': ' + (x.secs >= 5 ? 'xem ' + (x.est ? '~' : '') + vlMin(x.secs) + (x.est ? ' (ước lượng)' : '') : 'đã bấm mở, chưa rõ xem bao lâu') + (x.opens > 1 ? ' · mở ' + x.opens + ' lần' : ''); }).join(' · ');
  }
  function renderVid(rows){
    var host = document.getElementById('clsVid'); if(!host) return; host.textContent = '';
    var V = window.I8_VIDEOS || [];
    V.forEach(function(v){
      var box = el('div', 'vid-box'); box.appendChild(el('h4', null, v.label));
      var seen = [], exact = [];
      rows.forEach(function(r){ var x = vlOf(r.s, v.id); if(x && (x.opens || x.secs >= 5)){ seen.push({ s: r.s, x: x }); if(x.mode === 'file') exact.push(x); } });
      var tl = el('div', 'vid-sum'); tl.appendChild(el('b', null, seen.length + '/' + rows.length)); tl.appendChild(document.createTextNode(' em đã mở video'));
      box.appendChild(tl);
      if(!seen.length){ box.appendChild(el('div', 'stu-empty', 'Chưa em nào mở video.')); host.appendChild(box); return; }
      seen.sort(function(a, b){ return b.x.secs - a.x.secs; });
      var ul = el('div', 'vid-list');
      seen.forEach(function(o){ var r = el('div', 'vid-row'); r.appendChild(el('b', null, nameOf(o.s.uid)));
        r.appendChild(el('span', null, (o.x.secs >= 5 ? (o.x.est ? '~' : '') + vlMin(o.x.secs) + (o.x.est ? ' (ước lượng)' : '') : 'đã bấm mở') + (o.x.opens > 1 ? ' · ' + o.x.opens + ' lần' : '') + (o.x.at ? ' · ' + fmtWhen(o.x.at) : ''))); ul.appendChild(r); });
      box.appendChild(ul);
      if(exact.length){
        var mx = 0, cnt = {}; exact.forEach(function(x){ Object.keys(x.m).forEach(function(k){ var mi = +k; if(isFinite(mi) && mi > mx) mx = mi; if((+x.m[k] || 0) >= 10) cnt[mi] = (cnt[mi] || 0) + 1; }); });
        var last = Math.max(mx, v.dur ? Math.ceil(v.dur / 60) - 1 : 0), top = 1; for(var i = 0; i <= last; i++) if((cnt[i] || 0) > top) top = cnt[i];
        box.appendChild(el('div', 'vid-ch-t', 'Số em xem từng phút của video (tính em xem ít nhất 10 giây ở phút đó)'));
        var ch = el('div', 'vid-ch');
        for(var k2 = 0; k2 <= last; k2++){ var c = cnt[k2] || 0, col = el('div', 'vid-col'), bar = el('i'); bar.style.height = (c ? Math.max(8, Math.round(c / top * 100)) : 0) + '%'; bar.title = 'Phút ' + k2 + ': ' + c + ' em';
          col.appendChild(bar); col.appendChild(el('small', null, String(k2))); ch.appendChild(col); }
        box.appendChild(ch);
      } else box.appendChild(el('div', 'stu-empty', 'Video là link ngoài (YouTube hoặc Google Drive) nên chỉ biết em bấm mở mấy lần và thời gian ước lượng em rời trang rồi quay lại, chưa có số em xem từng phút.'));
      host.appendChild(box);
    });
  }
  /* Question Type (Map) trong Listening Practice: gom theo từng bài Practice */
  function plGroup(L){
    var g = {}; ['Practice 1', 'Practice 2'].forEach(function(t){ g[t] = { exam: 0, prac: 0, best: null }; });
    (L || []).forEach(function(w){ var o = g[w.title] || (g[w.title] = { exam: 0, prac: 0, best: null });
      if(w.mode === 'prac') o.prac++; else { o.exam++; if(!o.best || w.sc > o.best.sc) o.best = { sc: w.sc, total: w.total }; } });
    return g;
  }
  function plLine(L){
    if(!(L || []).length) return 'chưa làm';
    var g = plGroup(L);
    return Object.keys(g).map(function(t){ var o = g[t], p = [];
      if(o.exam) p.push('thi thật ' + o.best.sc + '/' + o.best.total + (o.exam > 1 ? ' (' + o.exam + ' lần)' : ''));
      if(o.prac) p.push('luyện tập ' + o.prac + ' lần');
      return t + ': ' + (p.length ? p.join(', ') : 'chưa làm'); }).join(' · ');
  }
  var WL_SRC = { body: 'Viết body Task 2', process: 'Task 1 process', t1: 'Task 1', gp: 'Grammar Practice', ai: 'Claude sửa chi tiết', own: 'Sửa lại câu cũ' };
  function wlSrc(k){ return WL_SRC[k] || (k ? k : 'Writing'); }
  function wlTag(t){ return (window.GPG && window.GPG.TAGNAME && window.GPG.TAGNAME[t]) || ({ 21: 'Spelling', 22: 'Word Choice' })[t] || ('Nhóm ' + t); }
  function wlTop(list){
    var tot = {}; list.forEach(function(w){ Object.keys(w.tags).forEach(function(t){ tot[t] = (tot[t] || 0) + (+w.tags[t] || 0); }); });
    return Object.keys(tot).sort(function(a, b){ return tot[b] - tot[a]; }).slice(0, 5).map(function(t){ return { t: +t, n: tot[t] }; });
  }
  function clsEvent(){ try{ window.dispatchEvent(new Event('i8:clsdata')); }catch(e){} }
  window.I8_CLS_DATA = function(){
    return Object.keys(students).map(function(uid){ var s = students[uid]; return { uid: uid, self: uid === myId, name: nameOf(uid), grammar: s.grammar || [] }; })
      .sort(function(a, b){ return a.name.localeCompare(b.name, 'vi'); });
  };
  function mapV(snap, s){
    s.vocabex = snap.docs.map(function(d){ var x = d.data() || {}, g = (x.gap && typeof x.gap === 'object') ? x.gap : {};
      return { id: d.id, week: +x.week || 1, at: String(x.at || ''), score1: +g.score || 0, total1: +g.total || 0,
        ans: Array.isArray(g.ans) ? g.ans.map(function(v){ return String(v || '').slice(0, 60); }) : [],
        items: Array.isArray(x.items) ? x.items.map(function(i){ return { n: String((i && i.n) || ''), en: String((i && i.en) || '').slice(0, 600) }; }) : [],
        score: String(x.score || '').slice(0, 10), comment: String(x.comment || '').slice(0, 6000), fixes: (x.fixes && typeof x.fixes === 'object') ? x.fixes : {} }; });
  }
  function mapS(snap, s){
    s.spfb = snap.docs.map(function(d){ var x = d.data() || {}; return { id: d.id, week: +x.week || 1, band: String(x.band || '').slice(0, 6), comment: String(x.comment || '').slice(0, 6000),
      link: /^https:\/\/\S+$/.test(String(x.link || '')) ? String(x.link).slice(0, 800) : '', at: String(x.at || '') }; });
  }
  function mapAct(snap, s){ var d = snap.docs.filter(function(x){ return x.id === 'total'; })[0]; s.act = d ? (d.data() || null) : null; }
  function mapSub(snap, s){ s.spsub = snap.docs.map(function(d){ var x = d.data() || {}; return { week: +x.week || 1, at: String(x.at || '') }; }); }
  function spState(s, wk){
    var sb = (s.spsub || []).filter(function(x){ return x.week === wk; })[0] || null;
    var fb = (s.spfb || []).filter(function(x){ return x.week === wk; })[0] || null;
    return { sub: sb, fb: fb, waiting: !!(sb && (!fb || fb.at < sb.at)) };
  }
  var PULLS = [['words', 500, mapW, 'loadedW'], ['attempts', 100, mapA, 'loadedA'], ['essays', 60, mapE, 'loadedE'], ['returns', 60, mapR], ['trans', 60, mapT], ['vocabex', 60, mapV], ['grammar', 100, mapG], ['wlog', 40, mapWL], ['plog', 100, mapPL], ['vlog', 10, mapVL], ['spfb', 30, mapS], ['spsub', 30, mapSub], ['act', 3, mapAct]];
  var lastPull = 0, pullFail = 0;
  /* đọc hết một bộ sưu tập theo từng đợt 1000 (sổ từ > 1000 từ vẫn đủ) */
  function allDocs(ref){
    var acc = [], seen = {};
    function next(cut, pages){
      var q = cut == null ? ref.orderBy('at', 'desc').limit(1000) : ref.where('at', '<=', cut).orderBy('at', 'desc').limit(1000);
      return Promise.resolve(q.get()).then(function(sn){
        var ds = sn.docs, nc = ds.length ? (ds[ds.length - 1].data() || {}).at : cut;
        ds.forEach(function(d){ if(!seen[d.id]){ seen[d.id] = 1; acc.push(d); } });
        if(ds.length >= 1000 && pages < 40 && nc != null && nc !== cut) return next(nc, pages + 1);
        return { docs: acc };
      });
    }
    return next(null, 1);
  }
  function pull(s){
    return Promise.all(PULLS.map(function(j){
      return Promise.resolve(j[0] === 'words' ? allDocs(db.collection('books/' + s.uid + '/words')) : db.collection('books/' + s.uid + '/' + j[0]).orderBy('at', 'desc').limit(j[1]).get())
        .then(function(snap){ j[2](snap, s); }, function(){ pullFail++; if(j[3]) s[j[3]] = true; });
    })).then(function(){ s.pulled = Date.now(); schedule(); clsEvent(); try{ window.I8_BF_SYNC && window.I8_BF_SYNC(s.uid, nameOf(s.uid), s); }catch(e){} });
  }
  // tải lần lượt từng em (2 em một lúc) để không bị giới hạn số lần gọi
  var pullQ = [], pulling = 0;
  function enqueue(s){ if(pullQ.indexOf(s) < 0) pullQ.push(s); pump(); }
  function pump(){
    while(pulling < 2 && pullQ.length){
      var s = pullQ.shift(); if(!students[s.uid]) continue;
      pulling++;
      pull(s).then(function(){ pulling--; lastPull = Date.now(); stamp(); pump(); });
    }
  }
  function refreshAll(){ pullFail = 0; Object.keys(students).forEach(function(k){ enqueue(students[k]); }); }
  function stamp(){
    var e = document.getElementById('clsStamp'); if(!e) return;
    var d = new Date(lastPull || Date.now());
    e.textContent = (pulling || pullQ.length) ? 'Đang tải bài của các em…' : 'Cập nhật lúc ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0') + (pullFail ? ' · có ' + pullFail + ' phần chưa tải được, bấm Cập nhật lại' : '');
  }
  function watch(s){ enqueue(s); }
  function unwatch(s){ var i = pullQ.indexOf(s); if(i >= 0) pullQ.splice(i, 1); }
  window.I8_CLASS_PULL = function(uid){ if(students[uid]) enqueue(students[uid]); };

  window.addEventListener('i8:roomdata', function(){ if(tabClass && !tabClass.hidden && viewOn()) schedule(); }); // giờ học của các em đến muộn hơn bài nộp
  sortSel.addEventListener('change', function(){ render(true); });
  selfChk.addEventListener('change', function(){ render(true); });

  window.CLS_AUTH.then(function(a){
    if(!a.db || !a.isOwner) return;
    db = a.db; user = a.user; myId = a.myId;
    Promise.resolve(window.claude.use('assets')).then(function(x){ assets = x || null; render(true); }, function(){});
    tabClass.hidden = false;
    window.dispatchEvent(new Event('hashchange'));
    var guard = setTimeout(function(){ if(!Object.keys(students).length){ list.textContent = ''; list.appendChild(el('div', 'nb-empty', 'Chưa có em nào vào trang, hoặc mạng đang chậm.')); } }, 10000);
    db.collection('books').onSnapshot(function(snap){
      clearTimeout(guard);
      var ids = {};
      snap.docs.forEach(function(d){
        ids[d.id] = 1;
        var s = students[d.id];
        if(!s){ s = students[d.id] = { uid: d.id, joined: '', days: [], ach: 0, words: [], attempts: [], essays: [], returns: [], trans: [], vocabex: [], grammar: [], wlog: [], plog: [], vlog: [], speaks: [], spfb: [], spsub: [], loadedW: false, loadedA: false, loadedE: false }; watch(s); }
        var bx = d.data() || {};
        s.joined = String(bx.joined || '');
        s.name = typeof bx.name === 'string' ? bx.name.slice(0, 40) : '';
        s.alias = typeof bx.alias === 'string' ? bx.alias.slice(0, 40) : '';
        s.days = Array.isArray(bx.days) ? bx.days : [];
        s.ach = (bx.ach && typeof bx.ach === 'object') ? Object.keys(bx.ach).length : 0;
      });
      Object.keys(students).forEach(function(uid){ if(!ids[uid]){ unwatch(students[uid]); delete students[uid]; } });
      resolveNames(); schedule();
    }, function(){
      clearTimeout(guard);
      list.textContent = '';
      list.appendChild(el('div', 'nb-empty', 'Chưa mở được danh sách lớp lúc này. Thầy tải lại trang sau ít phút nhé.'));
    });
        window.addEventListener('hashchange', function(){ if(location.hash === '#class'){ setTimeout(function(){ if(viewOn() && stale) render(true); }, 30); } });
    document.addEventListener('visibilitychange', function(){ if(stale && viewOn()) render(true); });
    var rb = document.getElementById('clsRefresh');
    if(rb) rb.addEventListener('click', function(){ refreshAll(); stamp(); });
  });
})();
