/* Viết body Task 2 – tab con trong Practice → Writing.
   Đề: 1 đoạn body tiếng Việt (ngẫu nhiên theo chủ đề) → học sinh viết lại thành 1 đoạn tiếng Anh chỉnh chu, không lỗi ngữ pháp.
   Chấm trên máy: ngữ pháp (WXCHK._grammar = bộ chấm của Grammar Practice) + đủ ý so với đoạn tiếng Việt. Dữ liệu: window.BODY_BANK (js/body-bank.js). */
(function(){
  'use strict';
  if(!window.GP_ADDTAB || !window.BODY_BANK || !window.WXCHK) return;
  var BANK = window.BODY_BANK, BY = {}; BANK.forEach(function(b){ BY[b.id] = b; });
  var MIN_W = 50, MIN_S = 4, MIN_IDEAS = 4, XP_PASS = 8;
  var host = document.createElement('div'); host.id = 'practiceHostB'; host.className = 'gp';
  var anchor = document.getElementById('practiceHostGP') || document.getElementById('practiceHostW');
  anchor.parentNode.insertBefore(host, anchor.nextSibling);

  var st = document.createElement('style');
  st.textContent = '.bd-part{display:flex;gap:10px;align-items:flex-start;margin:8px 0}.bd-vi{margin:0!important;font-size:17px!important}.bd-tag{flex:0 0 78px;text-align:center;font-size:11px;font-weight:900;letter-spacing:.04em;padding:4px 0;border-radius:99px;color:#fff;margin-top:3px}.bd-what{background:#7a4b22}.bd-why{background:#2f7ea8}.bd-how{background:#7a5bb5}.bd-example{background:#d98a1f}.bd-result{background:#2f9e5b}';
  document.head.appendChild(st);
  function h(tag, cls, kids, attrs){
    var e = document.createElement(tag); if(cls) e.className = cls;
    if(attrs) Object.keys(attrs).forEach(function(k){ e.setAttribute(k, attrs[k]); });
    (kids == null ? [] : Array.isArray(kids) ? kids : [kids]).forEach(function(c){ if(c == null || c === false) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function btn(label, cls, fn){ var b = h('button', 'gp-btn ' + (cls || ''), label, { type: 'button' }); b.addEventListener('click', fn); return b; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function words(t){ return (String(t).match(/[A-Za-z][A-Za-z'’-]*/g) || []).length; }

  /* ---------- trạng thái (localStorage, theo học sinh) ---------- */
  var uid = 'guest', S = { done: {}, cur: '', last: '' };
  function key(){ return 'i8_body_v1_' + uid; }
  function load(){ try{ var o = JSON.parse(localStorage.getItem(key()) || 'null'); if(o && o.done) S = { done: o.done, cur: o.cur || '', last: o.last || '' }; else S = { done: {}, cur: '', last: '' }; }catch(e){ S = { done: {}, cur: '', last: '' }; } }
  function save(){ try{ localStorage.setItem(key(), JSON.stringify(S)); }catch(e){} }
  function doneN(){ return BANK.filter(function(b){ return S.done[b.id]; }).length; }
  function pick(){
    var fresh = BANK.filter(function(b){ return !S.done[b.id] && b.id !== S.cur; });
    var pool = fresh.length ? fresh : BANK.filter(function(b){ return b.id !== S.cur; });
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  /* ---------- chấm bài ---------- */
  function check(b, text){
    var low = text.toLowerCase(), W = words(text);
    var sents = (text.match(/[^.!?]+[.!?]+/g) || []).filter(function(x){ return words(x) >= 3; }).length;
    var found = b.ideas.map(function(it){ return it.a.every(function(re){ return re.test(low); }); });
    var nf = found.filter(Boolean).length;
    var G = window.WXCHK._grammar(text);
    if(window.BODY_RULES){ var by = {}; G.list.forEach(function(x){ by[x.s] = x; });
      window.BODY_RULES.check(text).forEach(function(x){ if(by[x.s]) x.e.forEach(function(e){ if(!by[x.s].e.some(function(o){ return o.m === e.m; })) by[x.s].e.push(e); }); else { by[x.s] = x; G.list.push(x); } }); }
    var nerr = G.list.reduce(function(a, x){ return a + x.e.length; }, 0);
    return { W: W, sents: sents, found: found, nf: nf, G: G, nerr: nerr,
      pass: nerr === 0 && nf >= MIN_IDEAS && W >= MIN_W && sents >= MIN_S };
  }
  function errHtml(G){
    var out = '', shown = 0;
    G.list.forEach(function(x){
      if(shown >= 60) return;
      var sh = esc(x.s), marks = [];
      x.e.forEach(function(e){
        if(!e.f) return;
        try{
          var rx = new RegExp('(^|[^A-Za-z\u0001])(' + esc(e.f).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + ')(?![A-Za-z])', 'i');
          sh = sh.replace(rx, function(_, a, b){ marks.push(b); return a + '\u0001' + (marks.length - 1) + '\u0002'; });
        }catch(_){}
      });
      sh = sh.replace(/\u0001(\d+)\u0002/g, function(_, i){ return '<mark>' + marks[+i] + '</mark>'; });
      out += '<div class="gp-err"><blockquote>' + sh + '</blockquote>';
      var fx = window.WXCHK._suggest ? window.WXCHK._suggest(x.s, x.e) : '';
      if(fx) out += '<div class="gp-fix" style="background:#eefaf1;border:2px solid #9ad3a8;border-radius:8px;padding:6px 9px;margin:4px 0 6px">✏️ Gợi ý sửa: ' + fx + '</div>';
      x.e.forEach(function(e){
        shown++;
        out += '<div>' + (e.t && e.t[0] ? '<button type="button" class="gp-btn sm" data-jump="' + e.t[0] + '" style="margin:0 6px 4px 0">' + esc(window.GPG.TAGNAME[e.t[0]] || 'Grammar') + ' ➜</button>' : '') + esc(e.m) + '</div>';
      });
      out += '</div>';
    });
    return out;
  }

  /* ---------- giao diện ---------- */
  var tries = 0, shownModel = false, hintOn = false;
  function render(){
    host.textContent = '';
    var b = BY[S.cur]; if(!b){ S.cur = pick(); save(); b = BY[S.cur]; }
    var n = doneN();
    host.appendChild(h('div', null, [h('h2', null, '📝 Viết body Task 2'), h('p', 'gp-mut', 'Đọc đoạn body tiếng Việt, viết lại thành 1 đoạn tiếng Anh chỉnh chu: đủ ý, không lỗi ngữ pháp. Mỗi lần ra 1 chủ đề ngẫu nhiên.')]));
    var pr = h('div', 'gp-prog'); pr.appendChild(h('i', null, null, { style: 'width:' + Math.round(100 * n / BANK.length) + '%' }));
    host.appendChild(h('p', 'gp-mut', 'Đã hoàn thành ' + n + '/' + BANK.length + ' đề'));
    host.appendChild(pr);
    var card = h('div', 'gp-card');
    card.appendChild(h('div', 'gp-row', [h('span', 'gp-dir', b.ic + ' ' + b.tp.toUpperCase()), S.done[b.id] ? h('span', 'gp-ok', '✔ đã đạt') : null]));
    card.appendChild(h('p', 'gp-mut', 'Đề Task 2: ' + b.q));
    var ROLE = { What: ['WHAT', 'Nêu ý chính'], Why: ['WHY', 'Giải thích lý do'], How: ['HOW', 'Cách thức / diễn biến'], Example: ['EXAMPLE', 'Ví dụ cụ thể'], Result: ['RESULT', 'Kết quả / kết luận'] };
    var box = h('div', 'bd-parts');
    b.parts.forEach(function(p, i){ var r = b.ideas[i].r; box.appendChild(h('div', 'bd-part', [h('span', 'bd-tag bd-' + r.toLowerCase(), ROLE[r][0]), h('span', 'gp-q bd-vi', p)])); });
    card.appendChild(box);
    card.appendChild(h('p', 'gp-mut', 'Khung đoạn body: WHAT (ý chính) → WHY (lý do) → HOW (cách thức) → EXAMPLE (ví dụ) → RESULT (kết quả). Viết đủ 5 câu tương ứng, khoảng 60–90 từ.'));
    var det = h('details', null, [h('summary', null, '📖 Gợi ý từ vựng'), h('div', null, b.voc.map(function(v){ return h('div', 'gp-mut', '• ' + v); }))]);
    if(hintOn) det.open = true; det.addEventListener('toggle', function(){ hintOn = det.open; });
    card.appendChild(det);
    var ta = h('textarea', null, null, { placeholder: 'Viết đoạn body bằng tiếng Anh ở đây…', 'aria-label': 'Đoạn body tiếng Anh', spellcheck: 'false' });
    ta.value = draft[b.id] || '';
    var wc = h('div', 'gp-mut', '0 từ');
    ta.addEventListener('input', function(){ draft[b.id] = ta.value; wc.textContent = words(ta.value) + ' từ'; });
    wc.textContent = words(ta.value) + ' từ';
    if(window.AICORR){ window.AICORR.css(); var rem = window.AICORR.reminder(3); if(rem){ var rb = h('div'); rb.innerHTML = rem; card.appendChild(rb); } }
    card.appendChild(ta); card.appendChild(wc);
    var out = h('div', null, null, { 'aria-live': 'polite' });
    card.appendChild(h('div', 'gp-row', [
      btn('✅ Chấm bài', 'pri', function(){ grade(b, ta.value, out); }),
      btn('🎲 Đổi đề khác', '', function(){ S.cur = pick(); tries = 0; shownModel = false; hintOn = false; save(); render(); })
    ]));
    card.appendChild(out);
    host.appendChild(card);
    out.addEventListener('click', function(ev){
      var j = ev.target.closest && ev.target.closest('[data-jump]'); if(j && window.GP_JUMP) window.GP_JUMP(j.getAttribute('data-jump'));
    });
  }
  var draft = {};

  var gseq = 0;
  function grade(b, text, out){
    out.textContent = '';
    if(words(text) < 15){ out.appendChild(h('div', 'gp-fb', 'Em viết thêm đã nhé: đoạn body cần ít nhất ' + MIN_W + ' từ (hiện mới ' + words(text) + ' từ).')); return; }
    tries++;
    var R = check(b, text), my = ++gseq;
    if(!window.AICORR){ show(b, text, out, R, null); return; }
    window.AICORR.css();
    out.innerHTML = window.AICORR.LOADING;
    var hints = []; R.G.list.forEach(function(x){ x.e.forEach(function(e){ if(e.f) hints.push({ f: e.f, m: e.m }); }); });
    window.AICORR.run({ text: text, kind: 'body', hints: hints }).then(function(ai){ if(my === gseq) show(b, text, out, R, ai); });
  }
  function show(b, text, out, R, ai){
    out.textContent = ''; try{ window.I8_KHO && I8_KHO.cham && I8_KHO.cham('body'); }catch(e){} /* bảng số liệu của Thầy: mỗi lần chấm là một lượt */
    var useAI = !!(ai && window.AICORR && window.AICORR.ok(ai));
    if(useAI){ R.nerr = window.AICORR.count(ai); R.pass = R.nerr === 0 && R.nf >= MIN_IDEAS && R.W >= MIN_W && R.sents >= MIN_S; window.AICORR.log(ai, 'body'); }
    var first = R.pass && tries === 1;
    var fb = h('div', 'gp-fb' + (R.pass ? ' good' : ''));
    if(R.pass){
      fb.appendChild(h('h3', 'gp-ok', '🎉 Đạt! Đoạn body đủ ý và không có lỗi ngữ pháp.'));
      var firstTime = !S.done[b.id];
      var d = S.done[b.id] || { n: 0, first: false }; d.n++; if(first) d.first = true; d.at = Date.now(); S.done[b.id] = d; save(); try{ window.I8_ACT && I8_ACT.done('wbody', 'Writing · Viết body Task 2'); }catch(e){} 
      try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'wself', id: 'body_' + b.id, ok: true } })); }catch(e){}
      var xp = 0; try{ if(typeof window.I8_XPAWARD === 'function' && window.I8_XPAWARD('body_' + b.id, XP_PASS, { b: b.id }, 'Viết body Task 2 đạt')) xp = XP_PASS; }catch(e){}
      if(xp) fb.appendChild(h('p', 'gp-ok', '+' + xp + ' XP'));
      if(firstTime) fb.appendChild(h('p', 'gp-mut', 'Đã hoàn thành ' + doneN() + '/' + BANK.length + ' đề.'));
    }else{
      fb.appendChild(h('h3', 'gp-bad', 'Chưa đạt, em sửa rồi chấm lại nhé.'));
    }
    var list = '<ul style="list-style:none;padding:0;margin:6px 0">';
    b.ideas.forEach(function(it, i){ list += '<li>' + (R.found[i] ? '✔ ' : '✘ ') + '<b>' + it.r.toUpperCase() + '</b>: ' + esc(it.l) + '</li>'; });
    list += '</ul>';
    var box = h('div'); box.innerHTML = '<p><b>' + R.W + ' từ · ' + R.sents + ' câu · đủ ' + R.nf + '/' + b.ideas.length + ' ý</b> (cần ≥ ' + MIN_IDEAS + ' ý)</p>' + list;
    fb.appendChild(box);
    var low = text.toLowerCase(), SM = [
      [/\b(because|since|this is because|the reason|due to|owing to|as a consequence of)\b/.test(low), 'WHY: có từ chỉ lý do', 'Thêm câu giải thích bằng This is because… / The reason is that…'],
      [/\b(for example|for instance|such as|e\.g\.|a good example|to illustrate)\b/.test(low), 'EXAMPLE: có từ dẫn ví dụ', 'Thêm ví dụ cụ thể bằng For example, … / For instance, …'],
      [/\b(as a result|therefore|consequently|thus|hence|this leads to|this results in|in turn|so that)\b/.test(low), 'RESULT: có từ chỉ kết quả', 'Kết đoạn bằng As a result, … / Therefore, …'],
      [R.sents >= 5, 'Đủ 5 câu (What – Why – How – Example – Result)', 'Đoạn body nên có đủ 5 câu, mỗi câu một vai trò.']];
    var sh = '<p><b>📐 Khung What – Why – How – Example – Result</b></p><ul style="list-style:none;padding:0;margin:6px 0">';
    SM.forEach(function(x){ sh += '<li>' + (x[0] ? '✔ ' : '✘ ') + esc(x[1]) + (x[0] ? '' : '<br><small class="gp-mut">' + esc(x[2]) + '</small>') + '</li>'; });
    var sb = h('div'); sb.innerHTML = sh + '</ul><p class="gp-mut"><small>Phần khung chỉ để gợi ý; đạt hay chưa vẫn dựa vào ý và ngữ pháp.</small></p>'; fb.appendChild(sb);
    var msgs = [];
    if(R.W < MIN_W) msgs.push('Đoạn còn ngắn: cần ít nhất ' + MIN_W + ' từ.');
    if(R.sents < MIN_S) msgs.push('Cần ít nhất ' + MIN_S + ' câu hoàn chỉnh (mỗi câu kết thúc bằng dấu chấm).');
    if(R.nf < MIN_IDEAS) msgs.push('Còn thiếu ý so với đoạn tiếng Việt. Đọc lại và thêm các ý có dấu ✘.');
    msgs.forEach(function(m){ fb.appendChild(h('p', 'gp-bad', m)); });
    if(useAI) fb.appendChild(h('div', null, null)).innerHTML = '<h3>🧩 Ngữ pháp: ' + (R.nerr ? R.nerr + ' lỗi' : '0 lỗi ✔') + '</h3>' + window.AICORR.html(ai);
    else fb.appendChild(h('div', null, null)).innerHTML = (ai && window.AICORR ? window.AICORR.html(ai) : '') + '<h3>🧩 Ngữ pháp: ' + (R.nerr ? R.nerr + ' lỗi' : '0 lỗi ✔') + '</h3>' + (R.nerr ? errHtml(R.G) : '<p class="gp-ok">Không phát hiện lỗi ngữ pháp thường gặp.</p>') + '<p class="gp-mut">Máy chỉ bắt được các lỗi phổ biến (mạo từ, hoà hợp chủ–vị, thì, bị động, dạng động từ, dấu câu…).</p>';
    if(window.WLEDGER){ if(!useAI) window.WLEDGER.record('body', text, R.G); var wp = h('div'); wp.innerHTML = window.WLEDGER.panelHtml(); fb.appendChild(wp); }
    out.appendChild(fb);
    var row = h('div', 'gp-row');
    if(R.pass) row.appendChild(btn('Đề tiếp theo ➜', 'ok', function(){ S.cur = pick(); tries = 0; shownModel = false; hintOn = false; save(); render(); try{ host.scrollIntoView({ block: 'start', behavior: 'smooth' }); }catch(e){} }));
    var mb = btn(shownModel ? '🙈 Ẩn bài mẫu' : '👀 Xem bài mẫu', '', function(){ shownModel = !shownModel; var m = out.querySelector('.bd-model'); if(m){ m.hidden = !shownModel; mb.textContent = shownModel ? '🙈 Ẩn bài mẫu' : '👀 Xem bài mẫu'; } });
    row.appendChild(mb);
    out.appendChild(row);
    var model = h('div', 'gp-fb good bd-model', [h('h3', null, 'Bài mẫu'), h('p', null, b.model), h('p', 'gp-mut', 'Bài mẫu chỉ để tham khảo cách diễn đạt; em có thể viết khác miễn là đủ ý và đúng ngữ pháp.')]);
    model.hidden = !shownModel; out.appendChild(model);
    try{ out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){}
  }

  window.GP_ADDTAB('body', '📝 Viết body Task 2', host, function(){ render(); });
  function boot(a){ uid = (a && a.myId) || 'guest'; if(window.AICORR) window.AICORR.setUid(uid); load(); if(!BY[S.cur]){ S.cur = pick(); save(); } if(!host.hidden) render(); }
  boot({});
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(boot, function(){});
})();
