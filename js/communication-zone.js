
/* ---------- Communication zone (A2): lộ trình theo tuần — từ vựng, reading, listening, speaking, writing ---------- */
(function(){
  var GT = window.I8_GT, view = document.getElementById('viewGt');
  if(!GT || !view) return;
  var W = GT.weeks, WN = Object.keys(W).map(Number).sort(function(a, b){ return a - b; });
  var me = null, db = null, isOwner = false;

  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function A(href, cls, text){ var a = el('a', cls, text); a.href = href; return a; }
  function html(tag, cls, h){ var e = el(tag, cls); e.innerHTML = h; return e; }
  function norm(s){ return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function p2(n){ return String(n).padStart(2, '0'); }
  var RND = Math.random;
  function hash32(str){ var h = 2166136261; for(var i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mkRnd(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  /* thứ tự câu hỏi cố định theo (học sinh, tuần, bộ bài, lần làm lại) để đáp án đang làm dở khôi phục đúng câu */
  var SEEDN = {};
  function seedKey(){ return 'i8-gt-seedn-' + (me || 'anon'); }
  function loadSeedN(){ try{ SEEDN = JSON.parse(localStorage.getItem(seedKey()) || '{}') || {}; }catch(e){ SEEDN = {}; } }
  function seedOf(sk){ return mkRnd(hash32((me || 'anon') + '|' + sk + '|' + (SEEDN[sk] || 0))); }
  function bumpSeed(sk){ SEEDN[sk] = (SEEDN[sk] || 0) + 1; try{ localStorage.setItem(seedKey(), JSON.stringify(SEEDN)); }catch(e){} FM.seedn = SEEDN; clearTimeout(fmT); fmT = setTimeout(fmFlush, 1500); }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(RND() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function savedSet(){ var o = {}; (window.I8_WORDS || []).forEach(function(w){ o[norm(w.word)] = 1; }); return o; }
  function speak(t){ try{ var s = window.speechSynthesis; if(!s) return; s.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.9; s.speak(u); }catch(e){} }
  function task(cat){ try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'task', cat: cat } })); }catch(e){} }
  function sysact(n, ok){ try{ window.dispatchEvent(new CustomEvent('i8:sysact', { detail: { k: 'practice', n: n, ok: ok } })); }catch(e){} }

  /* ===== tiến độ ===== */
  var PROG = { gap: {}, tr: {}, rp: {}, dl: {}, ak: {}, rd: {}, ls: {}, lg: {}, sp: {}, wr: {} };
  function pkey(){ return 'i8-gt-prog-' + (me || 'anon'); }
  function loadLocal(){ try{ var x = JSON.parse(localStorage.getItem(pkey()) || 'null'); if(x){ Object.keys(PROG).forEach(function(k){ PROG[k] = x[k] || {}; }); } }catch(e){} }
  var saveT = 0;
  function saveProg(){
    PROG.at = new Date().toISOString();
    try{ localStorage.setItem(pkey(), JSON.stringify(PROG)); }catch(e){}
    clearTimeout(saveT);
    saveT = setTimeout(function(){ if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('progress').set(JSON.parse(JSON.stringify(PROG)))).catch(function(){}); }catch(e){} } }, 800);
  }


  /* ===== lịch sử bài tập đã nộp (Vocabulary, Reading, Listening, Speaking): lưu câu hỏi, đáp án của học sinh, đúng/sai ===== */
  var ATT = [], ATTID = {};
  function hiKey(){ return 'i8-gt-hist2-' + (me || 'anon'); }
  function hiAdd(a){ if(!a || !a.id || ATTID[a.id]) return false; ATTID[a.id] = 1; ATT.push(a); return true; }
  function hiLoad(){
    try{ var x = JSON.parse(localStorage.getItem(hiKey()) || '[]'); if(x && x.forEach) x.forEach(hiAdd); }catch(e){}
    try{ var o = JSON.parse(localStorage.getItem('i8-gt-hist-' + (me || 'anon')) || '{}'); Object.keys(o || {}).forEach(function(k){ var v = o[k]; if(v && v.f) hiAdd({ id: k + '@' + v.at, f: v.f, wk: +v.wk, lb: String(v.lb || ''), ok: v.ok, tot: v.tot, rows: v.rows || [], at: v.at }); }); }catch(e){}
  }
  function hiStore(){ try{ localStorage.setItem(hiKey(), JSON.stringify(ATT)); }catch(e){} }
  /* mỗi lần nộp là một bản riêng (không ghi đè), nên học sinh nộp bao nhiêu lần cũng được giữ lại */
  function hiSave(f, wk, lb, ok, tot, rows){
    var at = new Date().toISOString(), id = 'h_' + Date.now() + '_' + f + '_' + wk + '_' + String(lb || '0');
    var a = { id: id, f: f, wk: +wk, lb: String(lb || ''), ok: ok, tot: tot, rows: rows || [], at: at };
    hiAdd(a); hiStore();
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc(id).set(JSON.parse(JSON.stringify(a)))).catch(function(){}); }catch(e){} }
  }
  function hiMergeSnap(snap){
    var ch = false;
    try{ snap.docs.forEach(function(d){
      var v = d.data ? d.data() : null; if(!v) return;
      if(/^h_/.test(d.id) && v.f){ if(hiAdd(v)) ch = true; }
      else if(d.id === 'history'){ Object.keys(v).forEach(function(k){ var x = v[k]; if(/^h_/.test(k) && x && x.f && hiAdd({ id: k + '@' + x.at, f: x.f, wk: +x.wk, lb: String(x.lb || ''), ok: x.ok, tot: x.tot, rows: x.rows || [], at: x.at })) ch = true; }); }
    }); }catch(e){}
    if(ch) hiStore(); return ch;
  }
  /* chụp lại một câu hỏi cùng đáp án học sinh đã chọn/điền */
  function snapNode(node){
    var c = node.cloneNode(true), o = node.querySelectorAll('input,select,textarea'), k = c.querySelectorAll('input,select,textarea');
    for(var i = 0; i < o.length && i < k.length; i++){
      var t = o[i].type === 'radio' ? (o[i].checked ? '◉' : '○') : '[' + (o[i].value || '…') + ']';
      k[i].parentNode.replaceChild(document.createTextNode(t), k[i]);
    }
    [].slice.call(c.querySelectorAll('.gt-fb')).forEach(function(f){ f.remove(); });
    [].slice.call(c.querySelectorAll('.gt-opt,.gt-qt,.gt-line')).forEach(function(b){ b.appendChild(document.createTextNode('\n')); });
    var fb = node.querySelector('.gt-fb');
    return { t: c.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*/g, '\n').trim().slice(0, 600), ok: node.classList.contains('gt-ok') ? 1 : 0, fb: fb ? fb.textContent.slice(0, 200) : '' };
  }
  /* ===== bài đã nộp: bản lưu trên máy để học sinh xem lại ===== */
  function subKey(){ return 'i8-gt-sub-' + (me || 'anon'); }
  function subLoad(){ try{ return JSON.parse(localStorage.getItem(subKey()) || '{}') || {}; }catch(e){ return {}; } }
  function subLocal(k, rec){ var o = subLoad(); o[k] = rec; try{ localStorage.setItem(subKey(), JSON.stringify(o)); }catch(e){} }
  /* ===== bản nháp Writing: tự lưu lên máy chủ, không cần bấm nộp ===== */
  var DR = {}, drT = 0;
  function drFlush(){
    clearTimeout(drT); var o = DR; DR = {};
    if(!Object.keys(o).length || !db || !me || isOwner) return Promise.resolve(true);
    try{ return Promise.resolve(db.collection('books/' + me + '/gt').doc('drafts').set(JSON.parse(JSON.stringify(o)), { merge: true })).then(function(){ return true; }, function(){ Object.keys(o).forEach(function(k){ if(!DR[k]) DR[k] = o[k]; }); return false; }); }catch(e){ return Promise.resolve(false); }
  }
  function drSave(k, text, st){
    DR[k] = { text: text, at: new Date().toISOString() };
    if(st) st.textContent = 'Saving draft…';
    clearTimeout(drT); drT = setTimeout(function(){ drFlush().then(function(ok){ if(st) st.textContent = ok ? 'Draft saved ✓' : 'Saved on this device (will retry)'; }); }, 1200);
  }
  document.addEventListener('visibilitychange', function(){ if(document.hidden) drFlush(); });
  window.addEventListener('pagehide', function(){ drFlush(); });
  function drMerge(d){
    if(!d || !me) return;
    Object.keys(d).forEach(function(k){
      var m = /^w(\d+)_(\d+)$/.exec(k); if(!m || !d[k] || !d[k].text) return;
      var key = 'i8-gt-wr-' + me + '-' + m[1] + '-' + m[2];
      try{ if(!localStorage.getItem(key)) localStorage.setItem(key, d[k].text); }catch(e){}
    });
  }
  /* ===== tự lưu mọi ô học sinh đang làm dở (vocab, reading, listening, speaking, writing) ===== */
  var FM = {}, fmT = 0;
  function fmKey(n, k){ return 'i8-gt-form-' + (me || 'anon') + '-w' + n + '-' + k; }
  function fmFlush(){
    clearTimeout(fmT); var o = FM; FM = {};
    if(!Object.keys(o).length || !db || !me || isOwner) return Promise.resolve(true);
    try{ return Promise.resolve(db.collection('books/' + me + '/gt').doc('forms').set(JSON.parse(JSON.stringify(o)), { merge: true })).then(function(){ return true; }, function(){ Object.keys(o).forEach(function(k){ if(!FM[k]) FM[k] = o[k]; }); return false; }); }catch(e){ return Promise.resolve(false); }
  }
  document.addEventListener('visibilitychange', function(){ if(document.hidden) fmFlush(); });
  window.addEventListener('pagehide', function(){ fmFlush(); });
  function fmFields(panel){ return [].slice.call(panel.querySelectorAll('input,textarea,select')).filter(function(e){ return !/^(button|submit|hidden|file|range)$/.test(e.type || ''); }); }
  function fmSnap(panel){
    var d = {}; fmFields(panel).forEach(function(e, i){
      if(e.type === 'radio' || e.type === 'checkbox'){ if(e.checked) d[i] = 1; }
      else if(e.value) d[i] = e.value;
    }); return d;
  }
  function fmBind(panel, n, k){
    if(panel._fmH){ panel.removeEventListener('input', panel._fmH); panel.removeEventListener('change', panel._fmH); }
    var tm = 0;
    panel._fmH = function(){
      var rec = { d: fmSnap(panel), at: new Date().toISOString() };
      try{ localStorage.setItem(fmKey(n, k), JSON.stringify(rec)); }catch(e){}
      FM['w' + n + '_' + k] = rec; clearTimeout(fmT); fmT = setTimeout(fmFlush, 1500);
    };
    panel.addEventListener('input', panel._fmH); panel.addEventListener('change', panel._fmH);
  }
  function fmRestore(panel, n, k){
    var rec = null; try{ rec = JSON.parse(localStorage.getItem(fmKey(n, k)) || 'null'); }catch(e){}
    if(!rec || !rec.d) return;
    fmFields(panel).forEach(function(e, i){
      var v = rec.d[i]; if(v == null) return;
      if(e.type === 'radio' || e.type === 'checkbox'){ if(!e.checked){ e.checked = true; e.dispatchEvent(new Event('change', { bubbles: false })); } }
      else if(!e.value){ e.value = v; e.dispatchEvent(new Event('input', { bubbles: false })); }
    });
  }
  function fmMerge(d){
    if(!d || !me) return;
    if(d.seedn && typeof d.seedn === 'object'){ Object.keys(d.seedn).forEach(function(k){ if((d.seedn[k] | 0) > (SEEDN[k] | 0)) SEEDN[k] = d.seedn[k] | 0; }); try{ localStorage.setItem(seedKey(), JSON.stringify(SEEDN)); }catch(e){} }
    Object.keys(d).forEach(function(key){
      var m = /^w(\d+)_([a-z])$/.exec(key); if(!m || !d[key] || !d[key].d) return;
      var lk = fmKey(m[1], m[2]), loc = null; try{ loc = JSON.parse(localStorage.getItem(lk) || 'null'); }catch(e){}
      if(!loc || String(loc.at || '') < String(d[key].at || '')){ try{ localStorage.setItem(lk, JSON.stringify(d[key])); }catch(e){} }
    });
  }
  /* nghĩa chỉ hiện tiếng Việt: lấy phần trong ngoặc cuối cùng của "English def (nghĩa Việt)" */
  function viM(m){ var x = /\(([^()]*)\)\s*$/.exec(String(m || '')); return x ? x[1].trim() : String(m || ''); }
  function better(a, b){ return !a || (b && b[1] && b[0] / b[1] > a[0] / a[1]); }
  function mergeProg(x){
    if(!x) return;
    ['gap', 'tr', 'rp', 'dl', 'ak', 'rd', 'ls', 'lg'].forEach(function(f){ var m = x[f] || {}; Object.keys(m).forEach(function(k){ if(better(PROG[f][k], m[k])) PROG[f][k] = m[k]; }); });
    ['sp', 'wr'].forEach(function(f){ var m = x[f] || {}; Object.keys(m).forEach(function(k){ if(m[k]) PROG[f][k] = m[k]; }); });
  }
  function frac(f, k){ var x = PROG[f][k]; return x && x[1] ? x[0] / x[1] : 0; }
  function weekProg(n){
    var ss = savedSet(), wd = W[n].words.concat(W[n].phrases, W[n].talk || []), saved = wd.filter(function(w){ return ss[norm(w.w)]; }).length;
    var parts = [frac('ls', n), PROG.sp[n] ? 1 : 0];
    return { saved: saved, total: wd.length, pct: Math.round(100 * parts.reduce(function(a, b){ return a + Math.min(1, b); }, 0) / parts.length) };
  }
  function ring(pct, size){
    var r = 19, c = 2 * Math.PI * r, d = c * pct / 100, w = el('div', 'fd-ring'); w.style.width = w.style.height = (size || 46) + 'px';
    w.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="gr-ring-bg"/><circle cx="22" cy="22" r="19" class="gr-ring-fg" stroke-dasharray="' + d.toFixed(1) + ' ' + c.toFixed(1) + '"/></svg><b>' + pct + '%</b>';
    return w;
  }
  function head(title, sub){
    var h = el('div', 'nb-head fd-head'); h.innerHTML = '<svg viewBox="0 0 110 86" aria-hidden="true"><use href="#climb"/></svg>';
    var d = el('div'); d.appendChild(el('h2', null, title)); d.appendChild(el('p', null, sub)); h.appendChild(d); return h;
  }

  /* ===== lưu từ vào sổ chung ===== */
  function addWord(w, wk, btn, msg){
    if(!window.I8_ADDWORD){ if(msg) msg.textContent = 'The vocabulary notebook is not ready. Please reload the page.'; return Promise.resolve('err'); }
    if(btn){ btn.disabled = true; btn.textContent = 'Saving…'; }
    var ex = String(w.ex || '').replace(/\{[^}]+\}/g, w.w);
    return Promise.resolve(window.I8_ADDWORD({ word: w.w, pos: w.pos, lit: viM(w.m), example: ex, week: window.CLS_CUR_WEEK || 1, source: 'Communication · Week ' + wk })).then(function(r){
      return r === false ? 'err' : 'ok';
    }, function(){ if(btn){ btn.disabled = false; btn.textContent = 'Save'; } return 'err'; });
  }

  /* ===== bộ câu hỏi dùng chung: tạo câu, kiểm tra, chấm điểm ===== */
  var showAns = true; /* false trong lúc 'Check' ở tuần 2+: chỉ báo đúng/sai, chưa lộ đáp án để học sinh tự sửa */
  function mark(row, ok, ans){
    row.classList.toggle('gt-ok', !!ok); row.classList.toggle('gt-bad', !ok);
    var f = row.querySelector('.gt-fb'); if(!f){ f = el('div', 'gt-fb'); row.appendChild(f); }
    f.textContent = ok ? '✓ Correct' : (showAns ? '→ ' + ans : '✗ Not quite — look again and fix it');
  }
  function inp(w){ var i = el('input', 'gt-in'); i.type = 'text'; i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false; i.size = Math.max(6, Math.min(16, (w || 8) + 2)); return i; }
  function mkFill(q){
    var row = el('div', 'gt-q'), line = el('div', 'gt-line'), i = inp(q[1].length);
    line.appendChild(document.createTextNode(q[0] + ' ')); line.appendChild(i); line.appendChild(document.createTextNode(' ' + q[2])); row.appendChild(line);
    return { node: row, check: function(){ var ok = norm(i.value) === norm(q[1]); mark(row, ok, q[1]); return ok; } };
  }
  function mkGapLine(q){
    var row = el('div', 'gt-q'), line = el('div', 'gt-line'), ins = [], ans = [];
    if(q[0]) line.appendChild(el('b', 'gt-who', q[0] + ': '));
    String(q[1]).split(/(\[[^\]]+\])/).forEach(function(p){
      var m = /^\[([^\]]+)\]$/.exec(p);
      if(m){ var i = inp(m[1].length); ins.push(i); ans.push(m[1]); line.appendChild(i); } else line.appendChild(document.createTextNode(p));
    });
    row.appendChild(line);
    return { node: row, check: function(){ var ok = ins.every(function(i, k){ return norm(i.value) === norm(ans[k]); }); mark(row, ok, ans.join(' · ')); return ok; } };
  }
  var uid = 0;
  function mkMC(q){
    var row = el('div', 'gt-q'), name = 'gtm' + (++uid), chosen = -1;
    row.appendChild(el('div', 'gt-qt', q[0]));
    q[1].forEach(function(o, k){
      var l = el('label', 'gt-opt'), r = el('input'); r.type = 'radio'; r.name = name; r.addEventListener('change', function(){ chosen = k; });
      l.appendChild(r); l.appendChild(document.createTextNode(' ' + 'ABCD'.charAt(k) + '. ' + o)); row.appendChild(l);
    });
    return { node: row, check: function(){ var ok = chosen === q[2]; mark(row, ok, 'ABCD'.charAt(q[2]) + '. ' + q[1][q[2]]); return ok; } };
  }
  function mkSel(q, opts){
    var row = el('div', 'gt-q'), line = el('div', 'gt-line'), s = el('select', 'gt-sel');
    var o0 = el('option', null, '— choose —'); o0.value = ''; s.appendChild(o0);
    opts.forEach(function(o){ var op = el('option', null, o); op.value = o; s.appendChild(op); });
    line.appendChild(el('b', null, q[0] + ' ')); line.appendChild(s); row.appendChild(line);
    return { node: row, check: function(){ var ok = norm(s.value) === norm(q[1]); mark(row, ok, q[1]); return ok; } };
  }
  function mkTF(q){ return mkSel([q[0], q[1]], ['TRUE', 'FALSE', 'NOT GIVEN']); }
  function variants(a){ var full = a.replace(/[()]/g, ''), cut = a.replace(/\([^)]*\)/g, ''); return [norm(full), norm(cut)]; }
  function mkShort(q){
    var row = el('div', 'gt-q'), i = inp(14), v = variants(q[1]);
    row.appendChild(el('div', 'gt-qt', q[0])); row.appendChild(i);
    return { node: row, check: function(){ var ok = v.indexOf(norm(i.value)) >= 0; mark(row, ok, q[1].replace(/[()]/g, '')); return ok; } };
  }
  function mkTrans(q){
    var row = el('div', 'gt-q'), t = el('textarea', 'gt-ta'); t.rows = 2; t.placeholder = 'Write your English translation…';
    row.appendChild(el('div', 'gt-qt', q[0] + '  (' + q[1] + ')')); row.appendChild(t);
    var keys = String(q[1]).split(',').map(norm).filter(Boolean);
    return { node: row, check: function(){
      var v = norm(t.value), ok = v.length > 3 && keys.every(function(k){ return v.indexOf(k) >= 0; });
      row.classList.toggle('gt-ok', ok); row.classList.toggle('gt-bad', !ok);
      var f = row.querySelector('.gt-fb'); if(!f){ f = el('div', 'gt-fb'); row.appendChild(f); }
      f.textContent = (ok ? '✓ You used the key word. ' : (showAns ? 'Key word not found. ' : '✗ Key word not found — fix it and check again.')) + (showAns ? 'Model answer: ' + q[2] : ''); return ok;
    } };
  }
  // dựng một bộ bài: build() trả về mảng {node, check}; lưu điểm vào PROG[field][week]
  function runSet(host, build, field, wk, label){
    var strict = parseInt(wk, 10) >= 2; /* tuần 2+: Check (sửa được) → Submit (nộp final) */
    var wrap = el('div', 'gt-set'), list = el('div', 'gt-qs'), bar = el('div', 'gt-bar'), score = el('span', 'gt-score');
    var go = el('button', 'fd-btn', 'Check'), again = el('button', 'fd-btn ghost', 'Try again'), sub = el('button', 'fd-btn gt-sub', 'Submit final answers'); go.type = again.type = sub.type = 'button'; again.hidden = true; sub.disabled = true;
    bar.appendChild(go); if(strict) bar.appendChild(sub); bar.appendChild(again); bar.appendChild(score);
    wrap.appendChild(list);
    if(strict){ var nt = el('p', 'gt-note', 'Press Check to see which answers are wrong. Fix them and check again as many times as you like. Press Submit only when you are happy: this saves your final score and shows the answers.'); wrap.appendChild(nt); }
    wrap.appendChild(bar); host.appendChild(wrap);
    var items = [], checked = false;
    var sk = field + '-' + wk + '-' + (label || '');
    function fresh(reroll){ if(reroll === true) bumpSeed(sk); list.textContent = ''; RND = seedOf(sk); try{ items = build(); }finally{ RND = Math.random; } items.forEach(function(it){ list.appendChild(it.node); }); score.textContent = ''; go.disabled = false; sub.disabled = true; checked = false; again.hidden = true; if(strict && PROG[field] && PROG[field][wk]){ score.textContent = 'Last submitted: ' + PROG[field][wk][0] + '/' + PROG[field][wk][1]; } if(reroll === true){ try{ list.dispatchEvent(new Event('input', { bubbles: true })); }catch(e){} } }
    function finish(ok, tot){
      if(better(PROG[field][wk], [ok, tot])){ PROG[field][wk] = [ok, tot]; saveProg(); }
      try{ hiSave(field, String(wk).split('_')[0], label || (String(wk).indexOf('_') > 0 ? String(wk).split('_')[1] : ''), ok, tot, items.map(function(it){ return snapNode(it.node); })); }catch(e){}
      sysact(tot, ok); if(tot >= 3){ var tc = field === 'rd' ? 'reading' : field === 'ls' ? 'listening' : field === 'lg' ? 'dictation' : ''; if(tc) task(tc); }
    }
    if(strict){
      list.addEventListener('input', clearRow); list.addEventListener('change', clearRow);
      function clearRow(e){ var row = e.target && e.target.closest ? e.target.closest('.gt-q') : null; if(!row || !checked) return; row.classList.remove('gt-ok', 'gt-bad'); var f = row.querySelector('.gt-fb'); if(f) f.remove(); score.textContent = 'Edited · press Check again'; }
      go.addEventListener('click', function(){
        showAns = false; var ok = 0; try{ items.forEach(function(it){ if(it.check()) ok++; }); }finally{ showAns = true; }
        var tot = items.length; checked = true; sub.disabled = false;
        score.textContent = ok === tot ? 'All correct ✓ · press Submit to save your final answers' : 'Correct ' + ok + '/' + tot + ' · fix the red ones and press Check again';
      });
      sub.addEventListener('click', function(){
        if(!checked) return; showAns = true; var ok = 0; items.forEach(function(it){ if(it.check()) ok++; });
        var tot = items.length; finish(ok, tot);
        [].slice.call(list.querySelectorAll('input,textarea,select')).forEach(function(e){ e.disabled = true; });
        go.disabled = true; sub.disabled = true; again.hidden = false;
        score.textContent = 'Submitted ✓ Final score ' + ok + '/' + tot + (ok === tot ? ' · Great job!' : ' · answers are shown above');
      });
    } else {
      go.addEventListener('click', function(){
        var ok = 0; items.forEach(function(it){ if(it.check()) ok++; });
        var tot = items.length; score.textContent = 'Correct ' + ok + '/' + tot + (ok === tot ? ' · Great job!' : ' · review the mistakes and try again');
        finish(ok, tot); go.disabled = true; again.hidden = false;
      });
    }
    again.addEventListener('click', function(){ fresh(true); });
    fresh();
  }

  /* ===== các bước trong một tuần ===== */
  var STEP = 'l';
  function stepVocab(host, n, d){
    var sec = el('section', 'card fd-sec'), wd = d.words.concat(d.phrases, d.talk || []), nTalk = d.words.length + d.phrases.length;
    var vh = el('div', 'fd-sec-h'); vh.appendChild(el('h3', null, 'Vocabulary & phrases (' + wd.length + ')'));
    var all = el('button', 'fd-btn', 'Save all to notebook'); all.type = 'button'; vh.appendChild(all); sec.appendChild(vh);
    var msg = el('p', 'fd-msg'); msg.setAttribute('aria-live', 'polite'); sec.appendChild(msg);
    var list = el('div', 'fd-vlist'); sec.appendChild(list); host.appendChild(sec);
    function paint(){
      list.textContent = ''; var ss = savedSet(), left = 0;
      wd.forEach(function(w, i){
        if(d.talk && d.talk.length && (i === 0 || i === nTalk)){ var gh = el('div', 'gt-vgrp', i === 0 ? '📌 Core words & phrases' : '💬 Words & sentences for real conversations'); gh.style.cssText = 'font-weight:700;margin:14px 0 6px;padding:6px 10px;border-radius:8px;background:rgba(127,127,127,.12)'; list.appendChild(gh); }
        var r = el('div', 'fd-w' + (ss[norm(w.w)] ? ' saved' : '')); r.appendChild(el('span', 'fd-wn', String(i + 1)));
        var m = el('div', 'fd-wm'), l1 = el('div', 'fd-wl'); l1.appendChild(el('b', null, w.w)); l1.appendChild(el('span', 'fd-pos', w.pos)); l1.appendChild(el('span', 'fd-ipa', w.ipa));
        var sp = el('button', 'gt-spk', '🔊'); sp.type = 'button'; sp.setAttribute('aria-label', 'Listen to ' + w.w); sp.addEventListener('click', function(){ speak(w.w); }); l1.appendChild(sp);
        m.appendChild(l1); var wv = el('div', 'fd-wv', viM(w.m)); wv.setAttribute('data-ugc', '1'); m.appendChild(wv);
        m.appendChild(el('div', 'fd-we', '“' + String(w.ex).replace(/\{[^}]+\}/g, w.w) + '”')); m.appendChild(el('div', 'fd-we', 'Collocations: ' + w.col)); r.appendChild(m);
        var b = el('button', 'fd-save', ss[norm(w.w)] ? 'Saved ✓' : 'Save'); b.type = 'button'; b.disabled = !!ss[norm(w.w)]; if(!ss[norm(w.w)]) left++;
        b.addEventListener('click', function(){ addWord(w, n, b, msg).then(function(){ paint(); }); });
        r.appendChild(b); list.appendChild(r);
      });
      all.disabled = !left; all.textContent = left ? 'Save all to notebook (' + left + ' words)' : 'All saved ✓';
    }
    all.addEventListener('click', function(){
      var ss = savedSet(), todo = wd.filter(function(w){ return !ss[norm(w.w)]; }), ok = 0, seq = Promise.resolve(); all.disabled = true; msg.textContent = 'Saving…';
      todo.forEach(function(w){ seq = seq.then(function(){ return addWord(w, n, null, null).then(function(r){ if(r === 'ok') ok++; }); }); });
      seq.then(function(){ msg.textContent = ok ? 'Saved ' + ok + ' words to your notebook. Review them on schedule tomorrow!' : 'Could not save. Please try again.'; paint(); });
    });
    paint(); window.addEventListener('i8:words', function f(){ if(!document.body.contains(list)){ window.removeEventListener('i8:words', f); return; } paint(); });

    var g = el('section', 'card fd-sec'); g.appendChild(el('h3', null, 'Exercise 1 · Fill in the gaps'));
    g.appendChild(el('p', 'fd-d', 'Fill in the words or phrases you learned. Change the form if needed (for example: worked overtime, gave a presentation).'));
    var bank = el('div', 'gt-bank'); RND = seedOf('bank-' + n); var bk = shuffle(d.gap.map(function(x){ return x[1]; })); RND = Math.random; bk.forEach(function(w){ bank.appendChild(el('span', 'fd-chip', w)); }); g.appendChild(bank);
    runSet(g, function(){ return shuffle(d.gap).map(mkFill); }, 'gap', n); host.appendChild(g);

    var t = el('section', 'card fd-sec'); t.appendChild(el('h3', null, 'Exercise 2 · Translate Vietnamese → English'));
    t.appendChild(el('p', 'fd-d', n >= 2 ? 'Translate each sentence using the hint in brackets. Press Check to see if you used the key word, fix your sentence, then Submit to see the model answers.' : 'Translate each sentence using the hint in brackets. Press Check to see a model answer and compare.'));
    runSet(t, function(){ return d.trans.map(mkTrans); }, 'tr', n); host.appendChild(t);
    var exn = 3;
    if(d.reply && d.reply.length){
      var rp = el('section', 'card fd-sec'); rp.appendChild(el('h3', null, 'Exercise ' + (exn++) + ' · Choose the best reply'));
      rp.appendChild(el('p', 'fd-d', 'Your friend says something. Choose the most natural reply, the one you could really say in a conversation.'));
      runSet(rp, function(){ return shuffle(d.reply).map(mkMC); }, 'rp', n); host.appendChild(rp);
    }
    if(d.dialog && d.dialog.lines){
      var dl = el('section', 'card fd-sec'); dl.appendChild(el('h3', null, 'Exercise ' + (exn++) + ' · Complete the conversations'));
      dl.appendChild(el('p', 'fd-d', 'Fill in the gaps with words and sentences from the box. Then read both conversations out loud, or practise them with a friend.'));
      var bk2 = el('div', 'gt-bank'); RND = seedOf('dbank-' + n); shuffle(d.dialog.bank).forEach(function(w){ bk2.appendChild(el('span', 'fd-chip', w)); }); RND = Math.random; dl.appendChild(bk2);
      runSet(dl, function(){ return d.dialog.lines.map(mkGapLine); }, 'dl', n); host.appendChild(dl);
    }
    if(d.ask && d.ask.items){
      var ak = el('section', 'card fd-sec'); ak.appendChild(el('h3', null, 'Exercise ' + (exn++) + ' · Ask the right question'));
      ak.appendChild(el('p', 'fd-d', 'Read each answer and choose the question that comes before it. Asking good questions keeps a conversation going!'));
      runSet(ak, function(){ return shuffle(d.ask.items).map(function(q){ return mkSel(q, d.ask.opts); }); }, 'ak', n); host.appendChild(ak);
    }
  }
  function stepReading(host, n, d){
    var r = d.reading, sec = el('section', 'card fd-sec'); sec.appendChild(el('h3', null, 'Reading · ' + r.title));
    r.paras.forEach(function(p){ sec.appendChild(html('p', 'gt-para', p)); }); host.appendChild(sec);
    var q = el('section', 'card fd-sec'); q.appendChild(el('h3', null, 'Questions'));
    q.appendChild(el('p', 'fd-d', 'Choose A/B/C, choose TRUE / FALSE / NOT GIVEN, then give short answers (up to 3 words).'));
    runSet(q, function(){
      return r.mc.map(mkMC).concat(r.tf.map(mkTF), r.short.map(mkShort));
    }, 'rd', n); host.appendChild(q);
  }
  function stepListening(host, n, d){
    var L = d.listening, sec = el('section', 'card fd-sec'); sec.appendChild(el('h3', null, 'Listening'));
    sec.appendChild(el('p', 'fd-d', L.intro));
    var s = L.src, c = el('div', 'gt-src');
    c.appendChild(html('div', 'gt-src-h', '🎧 <b>' + s.title + '</b> · ' + s.site + ' · ' + s.level));
    var a = A(s.url, 'fd-btn', 'Open the audio ↗'); a.target = '_blank'; a.rel = 'noopener noreferrer'; c.appendChild(a);
    c.appendChild(html('p', 'fd-d', s.how)); sec.appendChild(c); host.appendChild(sec);
    L.groups.forEach(function(g, gi){
      var gs = el('section', 'card fd-sec'); gs.appendChild(html('p', 'gt-instr', g.instr));
      runSet(gs, function(){
        return g.items.map(function(x){ return g.type === 'mc' ? mkMC(x) : g.type === 'fill' ? mkFill(x) : mkSel(x, g.opts); });
      }, 'ls', n + '_' + gi); host.appendChild(gs);
    });
    var dg = el('section', 'card fd-sec'); dg.appendChild(el('h3', null, 'Listen and fill in the gaps')); dg.appendChild(html('p', 'fd-d', L.gap.instr));
    runSet(dg, function(){ return L.gap.items.map(mkGapLine); }, 'lg', n); host.appendChild(dg);
  }
  function stepSpeakingOld(host, n, d){
    var S = d.speaking, SH = S.sheet || null, sec = el('section', 'card fd-sec'); sec.appendChild(el('h3', null, SH ? 'Speaking · Sheets + practice' : 'Speaking · IELTS-style practice'));
    sec.appendChild(el('p', 'fd-d', SH ? 'Each part has a sheet with idioms, collocations and chunks. Learn them first, then answer the questions aloud for 30–45 seconds and try to use at least 1 idiom, 2 collocations and 2 chunks. Speak out loud and do not stop to correct yourself.' : 'Read the question, answer aloud for 30–45 seconds, then open the idea hints to compare. Speak out loud and do not stop to correct yourself.'));
    function item(box, en, vi, ex){
      var r = el('div', 'sp-it'), t = el('div', 'sp-en'); t.appendChild(el('b', null, en));
      var b = el('button', 'gt-spk', '🔊'); b.type = 'button'; b.setAttribute('aria-label', 'Listen: ' + en);
      b.addEventListener('click', function(){ speak(String(en).replace(/…/g, '').replace(/\s*\/\s*/g, ' ')); }); t.appendChild(b); r.appendChild(t);
      var v = el('div', 'sp-vi', vi); v.setAttribute('data-ugc', '1'); r.appendChild(v);
      if(ex) r.appendChild(el('div', 'sp-ex', '“' + ex + '”'));
      box.appendChild(r);
    }
    function sheet(title, sh){
      var wrap = el('div', 'sp-sheet'), head = el('div', 'sp-head'); head.appendChild(el('b', null, '📋 Speaking sheet · ' + title));
      var cp = el('button', 'fd-btn ghost sp-copy', 'Copy sheet'); cp.type = 'button';
      cp.addEventListener('click', function(){
        var tx = 'SPEAKING SHEET · ' + title + '\n\nIDIOMS\n' + sh.idioms.map(function(x){ return '- ' + x[0] + ' = ' + x[1] + (x[2] ? '\n   e.g. ' + x[2] : ''); }).join('\n') +
          '\n\nCOLLOCATIONS\n' + sh.cols.map(function(x){ return '- ' + x[0] + ' = ' + x[1]; }).join('\n') + '\n\nCHUNKS\n' + sh.chunks.map(function(x){ return '- ' + x[0] + ' = ' + x[1]; }).join('\n');
        function ok(){ cp.textContent = 'Copied ✓'; setTimeout(function(){ cp.textContent = 'Copy sheet'; }, 1800); }
        try{ navigator.clipboard.writeText(tx).then(ok, function(){ cp.textContent = 'Could not copy'; }); }catch(e){ cp.textContent = 'Could not copy'; }
      });
      head.appendChild(cp); wrap.appendChild(head);
      if(sh.tip){ var tp = el('p', 'sp-tip', sh.tip); tp.setAttribute('data-ugc', '1'); wrap.appendChild(tp); }
      var grid = el('div', 'sp-grid');
      [['🎭 Idioms', sh.idioms, 'sp-c1'], ['🔗 Collocations', sh.cols, 'sp-c2'], ['🧩 Chunks', sh.chunks, 'sp-c3']].forEach(function(g){
        var col = el('div', 'sp-col ' + g[2]); col.appendChild(el('h5', null, g[0] + ' (' + g[1].length + ')'));
        g[1].forEach(function(x){ item(col, x[0], x[1], x[2]); }); grid.appendChild(col);
      });
      wrap.appendChild(grid); sec.appendChild(wrap);
    }
    function qlist(arr){
      arr.forEach(function(x){
        var dt = el('details', 'gt-det'), sm = el('summary'); sm.appendChild(document.createTextNode(x[0] + ' '));
        var b = el('button', 'gt-spk', '🔊'); b.type = 'button'; b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); speak(x[0]); }); sm.appendChild(b);
        dt.appendChild(sm); dt.appendChild(el('p', 'gt-hint', 'Idea hints: ' + x[1])); sec.appendChild(dt);
      });
    }
    sec.appendChild(el('h4', 'gt-h4', 'Part 1 · Short questions')); if(SH && SH.p1) sheet('Part 1', SH.p1); qlist(S.p1);
    sec.appendChild(el('h4', 'gt-h4', 'Part 2 · Cue card (1 minute to prepare, speak for 1–2 minutes)')); if(SH && SH.p2) sheet('Part 2', SH.p2);
    var cue = el('div', 'gt-cue'); cue.appendChild(el('b', null, S.cue[0])); cue.appendChild(el('div', 'gt-cue-s', 'You should say:'));
    var ul = el('ul'); S.cue[1].forEach(function(x){ var li = el('li'); li.appendChild(document.createTextNode(x[0])); li.appendChild(el('div', 'gt-hint', x[1])); ul.appendChild(li); }); cue.appendChild(ul);
    if(S.cue[2]) cue.appendChild(el('div', 'gt-hint', S.cue[2])); sec.appendChild(cue);
    sec.appendChild(el('h4', 'gt-h4', 'Part 3 · Deeper discussion')); if(SH && SH.p3) sheet('Part 3', SH.p3); qlist(S.p3);
    var done = el('button', 'fd-btn', PROG.sp[n] ? 'Speaking practised this week ✓' : 'Save my speaking practice'); done.type = 'button'; done.disabled = !!PROG.sp[n];
    function spRows(){ return [].slice.call(sec.querySelectorAll('.sp-q')).map(function(q){ var ta = q.querySelector('.sp-idea'), qt = q.querySelector('.sp-qt'), u = q.querySelector('.sp-use b'); return { t: (qt ? qt.textContent.replace('🔊', '').trim() : '') + (u ? '\nIdiom: ' + u.textContent : ''), ok: ta && ta.value.trim() ? 1 : 0, fb: ta && ta.value.trim() ? 'My ideas: ' + ta.value.trim().slice(0, 400) : '' }; }); }
    done.addEventListener('click', function(){ PROG.sp[n] = 1; saveProg(); var rs = spRows(), filled = rs.filter(function(r){ return r.ok; }).length; hiSave('sp', n, '', filled, rs.length, rs); done.textContent = 'Saved ✓ Speaking practised this week'; sysact(1, 1); });
    if(PROG.sp[n]){ done.disabled = false; done.textContent = 'Practised ✓ · save my ideas again'; }
    sec.appendChild(done); host.appendChild(sec);
  }
  /* Speaking tuần 2+: mỗi phần có 5 collocation + 5 idiom; mỗi idiom có câu hỏi, ô ghi ý tưởng tiếng Việt và nút gợi ý */
  function stepSpeaking(host, n, d){
    var S = d.speaking, SH = S.sheet; if(!SH || !SH.idioms){ stepSpeakingOld(host, n, d); return; }
    var sec = el('section', 'card fd-sec'); var COLL = SH.kind === 'coll'; sec.appendChild(el('h3', null, COLL ? 'Speaking · Collocations + phrasal verbs' : 'Speaking · Idioms + collocations'));
    sec.appendChild(el('p', 'fd-d', COLL ? 'Pick a tab: learn the phrases, answer the questions aloud, then translate the dialogues.' : 'For each question: write your ideas in Vietnamese in the box (or press the idea hint if you are stuck), then answer ALOUD in English for 30–45 seconds and try to use the idiom. Hide your idea while you speak, then show it again to compare.'));
    function spk(txt){ return String(txt).replace(/…/g, '').replace(/\s*\/\s*/g, ' '); }
    function sbtn(txt, fn, cls){ var b = el('button', cls || 'gt-spk', txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
    function qcard(q, hint, idiom){
      var c = el('div', 'sp-q'), qt = el('div', 'sp-qt'); qt.appendChild(document.createTextNode(q + ' '));
      qt.appendChild(sbtn('🔊', function(){ speak(q); })); c.appendChild(qt);
      if(idiom){
        var u = el('div', 'sp-use'); u.appendChild(document.createTextNode('Use: ')); u.appendChild(el('b', null, idiom[0]));
        u.appendChild(sbtn('🔊', function(){ speak(idiom[0]); })); var v = el('span', 'sp-vi', ' · ' + idiom[1]); v.setAttribute('data-ugc', '1'); u.appendChild(v); c.appendChild(u);
        if(idiom[2]){ c.appendChild(el('div', 'sp-ex', 'e.g. “' + idiom[2] + '”')); }
      }
      var ta = el('textarea', 'gt-ta sp-idea'); ta.rows = 2; ta.placeholder = 'Your ideas in Vietnamese… (then say it aloud in English)'; c.appendChild(ta);
      var bar = el('div', 'sp-bar'), hb = el('div', 'sp-hbox'); hb.hidden = true;
      var hv = el('div', 'sp-hv'); hv.setAttribute('data-ugc', '1');
      if(Array.isArray(hint)){ hint.forEach(function(x){ var r = el('div'); r.appendChild(el('b', null, x[0] + ': ')); r.appendChild(document.createTextNode(x[1])); hv.appendChild(r); }); }
      else hv.textContent = hint;
      hb.appendChild(hv);
      var cpy = sbtn('Copy hint into my box', function(){ if(!ta.value.trim()){ ta.value = hv.innerText.replace(/\n+/g, '\n'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }, 'fd-btn ghost sp-sm'); hb.appendChild(cpy);
      var ib = sbtn('💡 Idea hint (Vietnamese)', function(){ hb.hidden = !hb.hidden; }, 'fd-btn ghost sp-sm');
      var hide = sbtn('🙈 Hide my idea while speaking', function(){ ta.hidden = !ta.hidden; hide.textContent = ta.hidden ? '👀 Show my idea' : '🙈 Hide my idea while speaking'; }, 'fd-btn ghost sp-sm');
      bar.appendChild(ib); bar.appendChild(hide); c.appendChild(bar); c.appendChild(hb);
      return c;
    }
    function cols(arr){
      var box = el('div', 'sp-col sp-c2'); box.appendChild(el('h5', null, '🔗 Collocations (' + arr.length + ')'));
      var g = el('div', 'sp-cgrid');
      arr.forEach(function(x){ var r = el('div', 'sp-it'), t = el('div', 'sp-en'); t.appendChild(el('b', null, x[0])); t.appendChild(sbtn('🔊', function(){ speak(spk(x[0])); })); r.appendChild(t); var v = el('div', 'sp-vi', x[1]); v.setAttribute('data-ugc', '1'); r.appendChild(v); g.appendChild(r); });
      box.appendChild(g); return box;
    }
    function copyBtn(sh){
      var cp = el('button', 'fd-btn ghost sp-copy', 'Copy list'); cp.type = 'button';
      cp.addEventListener('click', function(){
        var tx = 'COLLOCATIONS\n' + sh.cols.map(function(x){ return '- ' + x[0] + ' = ' + x[1]; }).join('\n') + '\n\nIDIOMS\n' + sh.idioms.map(function(x){ return '- ' + x[0] + ' = ' + x[1] + '\n   e.g. ' + x[2] + '\n   Q: ' + [x[3]].concat((x[5] || []).map(function(q){ return q[0]; })).join('\n   Q: '); }).join('\n');
        function ok(){ cp.textContent = 'Copied ✓'; setTimeout(function(){ cp.textContent = 'Copy list'; }, 1800); }
        try{ navigator.clipboard.writeText(tx).then(ok, function(){ cp.textContent = 'Could not copy'; }); }catch(e){ cp.textContent = 'Could not copy'; }
      }); return cp;
    }
    /* hội thoại 2 người, mỗi bài là một khung gập lại được, ô dịch gọn dưới từng câu */
    function dlgBlock(arr, mode){
      var wrap = el('div', 'sp-dl-wrap');
      arr.forEach(function(dl, di){
        var card = document.createElement('details'); card.className = 'sp-dlg';
        var sm = document.createElement('summary'); var cnt = el('span', 'sp-dcnt', '0/' + dl.l.length);
        sm.appendChild(el('b', null, (di + 1) + '. ' + dl.t)); sm.appendChild(cnt); card.appendChild(sm);
        var ans = [], tas = [];
        dl.l.forEach(function(x){
          var q = el('div', 'sp-q sp-ql'), qt = el('div', 'sp-qt'); qt.appendChild(el('b', 'sp-who', x[0])); qt.appendChild(document.createTextNode(x[1] + ' '));
          if(mode === 'en') qt.appendChild(sbtn('🔊', function(){ speak(x[1]); }));
          if(mode === 'vi') qt.setAttribute('data-ugc', '1');
          q.appendChild(qt);
          var ta = el('textarea', 'gt-ta sp-idea'); ta.rows = 1; ta.placeholder = mode === 'en' ? 'Tiếng Việt…' : 'English…'; q.appendChild(ta); tas.push(ta);
          var a = el('div', 'sp-vi sp-ans'); a.setAttribute('data-ugc', '1'); a.hidden = true; a.textContent = '→ ' + x[2]; q.appendChild(a); ans.push(a);
          card.appendChild(q);
        });
        function cn(){ cnt.textContent = tas.filter(function(t){ return t.value.trim(); }).length + '/' + tas.length; }
        card.addEventListener('input', cn); card.addEventListener('toggle', cn); setTimeout(cn, 600);
        var sb = sbtn('Show answers', function(){ var h = !ans[0].hidden; ans.forEach(function(a){ a.hidden = h; }); sb.textContent = h ? 'Show answers' : 'Hide answers'; }, 'fd-btn ghost sp-sm'); card.appendChild(sb);
        wrap.appendChild(card);
      });
      return wrap;
    }
    /* chia thành các tab nhỏ để khỏi phải cuộn dài */
    var tabs = [], panes = [], tbar = el('div', 'sp-tabs');
    function addPane(label, node){
      var i = panes.length, b = el('button', 'sp-tab' + (i ? '' : ' on'), label); b.type = 'button';
      node.hidden = !!i; node.className = (node.className ? node.className + ' ' : '') + 'sp-pane';
      b.addEventListener('click', function(){ tabs.forEach(function(t, j){ t.classList.toggle('on', j === i); panes[j].hidden = j !== i; }); });
      tabs.push(b); panes.push(node); tbar.appendChild(b);
    }
    var pn1 = el('div'); var ph = el('div', 'sp-ph'); ph.appendChild(el('h4', 'gt-h4', 'Collocations')); ph.appendChild(copyBtn(SH)); pn1.appendChild(ph); pn1.appendChild(cols(SH.cols));
    var pn2 = el('div'); pn2.appendChild(el('p', 'fd-d', COLL ? 'Answer each question aloud, using the phrase.' : 'Answer each question aloud, using the idiom.'));
    var box = el('div', 'sp-col sp-c1');
    SH.idioms.forEach(function(x){ var id3 = [x[0], x[1], x[2]]; box.appendChild(qcard(x[3], x[4], id3)); (x[5] || []).forEach(function(q){ box.appendChild(qcard(q[0], q[1], id3)); }); }); pn2.appendChild(box);
    addPane('1 · Phrases', pn1); addPane('2 · Questions', pn2);
    if(SH.dlg){
      var pn3 = el('div'); pn3.appendChild(el('p', 'fd-d', 'English to Vietnamese: read each line and write the Vietnamese under it. Open a dialogue to start; press Show answers to compare.')); pn3.appendChild(dlgBlock(SH.dlg.en, 'en'));
      var pn4 = el('div'); pn4.appendChild(el('p', 'fd-d', 'Vietnamese to English: read each line and write the English under it. Open a dialogue to start; press Show answers to compare.')); pn4.appendChild(dlgBlock(SH.dlg.vi, 'vi'));
      addPane('3 · EN → VI (' + SH.dlg.en.length + ')', pn3); addPane('4 · VI → EN (' + SH.dlg.vi.length + ')', pn4);
    }
    sec.appendChild(tbar); panes.forEach(function(pn){ sec.appendChild(pn); });
    var done = el('button', 'fd-btn', PROG.sp[n] ? 'Sent to teacher ✓ · send again' : 'Send to teacher'); done.type = 'button';
    function spRows(){ return [].slice.call(sec.querySelectorAll('.sp-q')).map(function(q){ var ta = q.querySelector('.sp-idea'), qt = q.querySelector('.sp-qt'), u = q.querySelector('.sp-use b'); return { t: (qt ? qt.textContent.replace(/🔊/g, '').trim() : '') + (u ? '\n' + (COLL ? 'Phrase: ' : 'Idiom: ') + u.textContent : ''), ok: ta && ta.value.trim() ? 1 : 0, fb: ta && ta.value.trim() ? 'My answer: ' + ta.value.trim().slice(0, 400) : '' }; }); }
    /* bản nháp: tự lưu mọi ô, có thể dừng giữa chừng rồi quay lại làm tiếp (máy này hoặc máy khác) */
    var stat = el('span', 'gt-cnt'); stat.style.marginLeft = '10px';
    function filledN(){ var rs = spRows(); return rs.filter(function(r){ return r.ok; }).length + '/' + rs.length; }
    function stamp(t){ var d = new Date(); stat.textContent = t + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ' · answered ' + filledN(); }
    var stT = 0; sec.addEventListener('input', function(){ clearTimeout(stT); stat.textContent = 'Saving draft…'; stT = setTimeout(function(){ stamp('Draft saved ✓'); }, 900); });
    var dr = el('button', 'fd-btn ghost', 'Save draft'); dr.type = 'button';
    dr.addEventListener('click', function(){ dr.disabled = true; Promise.resolve(fmFlush()).then(function(ok){ dr.disabled = false; stamp(ok === false ? 'Saved on this device (will sync when online)' : 'Draft saved to your account ✓'); }); });
    done.addEventListener('click', function(){ PROG.sp[n] = 1; saveProg(); var rs = spRows(), filled = rs.filter(function(r){ return r.ok; }).length; hiSave('sp', n, '', filled, rs.length, rs); fmFlush(); done.textContent = 'Sent to teacher ✓ · send again'; stamp('Sent'); sysact(1, 1); });
    var note = el('p', 'fd-note', 'Your answers save automatically as you type. You can stop at any time, do something else, and come back later to continue. Press Send to teacher when you want the teacher to see your work (you can send again after changing it).');
    sec.insertBefore(note, sec.children[1]);
    var bar2 = el('div', 'gt-bar'); bar2.style.marginTop = '12px'; bar2.appendChild(dr); bar2.appendChild(done); bar2.appendChild(stat); sec.appendChild(bar2); host.appendChild(sec);
  }
  function stepWriting(host, n, d){
    d.writing.forEach(function(w, i){
      var sec = el('section', 'card fd-sec'); sec.appendChild(el('h3', null, 'Writing ' + (i + 1) + ' · ' + w.title)); sec.appendChild(el('p', 'gt-instr', w.prompt));
      var ol = el('ol', 'gt-steps-l'); w.steps.forEach(function(s){ ol.appendChild(html('li', null, '<b>' + s[0] + ':</b> ' + s[1])); }); sec.appendChild(ol);
      var key = 'i8-gt-wr-' + (me || 'anon') + '-' + n + '-' + i, t = el('textarea', 'gt-ta gt-wr'); t.rows = 7; t.placeholder = w.ph;
      try{ t.value = localStorage.getItem(key) || ''; }catch(e){}
      var cnt = el('span', 'gt-cnt'), msg = el('span', 'gt-score');
      function upd(){ var c = (t.value.trim().match(/\S+/g) || []).length; cnt.textContent = c + ' words'; }
      var dst = el('span', 'gt-cnt'); t.addEventListener('input', function(){ upd(); try{ localStorage.setItem(key, t.value); }catch(e){} drSave('w' + n + '_' + i, t.value, dst); }); upd();
      var strictW = n >= 2, chkd = false, wc = null, chk = null;
      var send = el('button', 'fd-btn', strictW ? 'Submit to teacher' : 'Send to teacher'); send.type = 'button';
      if(strictW){
        send.disabled = true; wc = el('div', 'gt-wcheck'); wc.hidden = true; chk = el('button', 'fd-btn ghost', 'Check my writing'); chk.type = 'button';
        chk.addEventListener('click', function(){
          var txt = t.value.trim(), words = (txt.match(/\S+/g) || []).length, rows = [];
          var m = /(\d+)\s*[–-]\s*(\d+)\s*từ/.exec(w.prompt || ''), lo = m ? +m[1] : 0, hi = m ? +m[2] : 0;
          if(lo) rows.push([words >= lo && words <= Math.round(hi * 1.25), 'Length: ' + words + ' words (aim for about ' + lo + '–' + hi + ')']);
          var sents = txt.match(/[^.!?]+[.!?]*/g) || [], low = sents.filter(function(x){ var c = x.trim().charAt(0); return c && c !== c.toUpperCase(); }).length;
          rows.push([low === 0 && txt.length > 0, 'Every sentence starts with a capital letter' + (low ? ' (' + low + ' to fix)' : '')]);
          rows.push([/[.!?]["”']?$/.test(txt), 'The text ends with a full stop (. ! ?)']);
          rows.push([!/(^|[\s(])i(?=[\s',.!?)])/.test(txt), 'The word “I” is always a capital letter']);
          var low2 = norm(txt), used = d.words.concat(d.phrases, d.talk || []).filter(function(x){ var k = norm(x.w); return k.length > 2 && (' ' + low2 + ' ').indexOf(' ' + k + ' ') >= 0; }).map(function(x){ return x.w; });
          var need = lo && lo < 60 ? 2 : 3;
          rows.push([used.length >= need, 'Uses words from this week: ' + used.length + ' found (try at least ' + need + ')' + (used.length ? ' · ' + used.slice(0, 6).join(', ') : '')]);
          wc.textContent = ''; wc.hidden = false;
          rows.forEach(function(r){ wc.appendChild(el('div', r[0] ? 'gt-wc-ok' : 'gt-wc-no', (r[0] ? '✓ ' : '✗ ') + r[1])); });
          var allok = rows.every(function(r){ return r[0]; });
          wc.appendChild(el('div', 'gt-note', allok ? 'Everything looks good. Read it once more, then press Submit to send it to your teacher.' : 'Fix what you can, press Check again, then Submit. You can still submit if you are happy with it.'));
          chkd = true; send.disabled = false;
        });
      }
      send.addEventListener('click', function(){
        if(t.value.trim().length < 20){ msg.textContent = 'Please write a little more before sending.'; return; }
        var o = {}; o['w' + n + '_' + i] = { text: t.value, at: new Date().toISOString() };
        PROG.wr[n] = 1; saveProg(); subLocal('w' + n + '_' + i, o['w' + n + '_' + i]); hiSave('w', n, i, 0, 0, [{ t: w.title + ' (' + (t.value.trim().match(/\S+/g) || []).length + ' words)\n\n' + t.value, ok: 1, fb: '' }]);
        if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('writing').set(o, { merge: true })).then(function(){ msg.textContent = 'Sent to your teacher ✓'; }, function(){ msg.textContent = 'Could not send. Please try again.'; }); }catch(e){ msg.textContent = 'Could not send. Please try again.'; } }
        else msg.textContent = 'Saved on this device ✓';
        sysact(1, 1); task('writing');
      });
      var bar = el('div', 'gt-bar'); if(chk) bar.appendChild(chk); bar.appendChild(send); bar.appendChild(cnt); bar.appendChild(dst); bar.appendChild(msg);
      sec.appendChild(t); if(wc) sec.appendChild(wc); sec.appendChild(bar); host.appendChild(sec);
    });
  }

  /* ===== trang ===== */
  function drawRoad(){
    view.textContent = '';
    view.appendChild(head('Communication Roadmap · A2', 'One topic per week: listening and speaking. A little every day is enough.'));
    var tot = 0; WN.forEach(function(n){ tot += weekProg(n).pct; });
    var ov = el('div', 'fd-over'); ov.appendChild(ring(Math.round(tot / WN.length), 56));
    var nx = WN[0]; for(var i = 0; i < WN.length; i++){ if(weekProg(WN[i]).pct < 100){ nx = WN[i]; break; } nx = WN[WN.length - 1]; }
    var ot = el('div'); ot.appendChild(el('div', 'fd-over-h', 'You are on Week ' + nx + ' · ' + W[nx].short)); ot.appendChild(el('div', 'fd-over-d', WN.length + ' weeks open')); ov.appendChild(ot);
    ov.appendChild(A('#gt/week-' + nx, 'fd-go', 'Continue Week ' + nx + ' →')); view.appendChild(ov);
    var grid = el('div', 'fd-grid');
    WN.forEach(function(n){
      var d = W[n], p = weekProg(n), c = A('#gt/week-' + n, 'fd-unit' + (p.pct >= 100 ? ' done' : ''));
      var top = el('div', 'fd-u-top'); top.appendChild(el('span', 'fd-u-n', 'Week ' + n)); top.appendChild(ring(p.pct, 40)); c.appendChild(top);
      c.appendChild(el('h3', null, d.topic)); c.appendChild(el('p', 'fd-u-goal', d.note.split('. ')[0].replace(/\.$/, '') + '.'));
      var ch = el('div', 'fd-chips');
      ch.appendChild(el('span', 'fd-chip' + (frac('ls', n) >= 0.8 ? ' ok' : ''), '🎧 Listening'));
      ch.appendChild(el('span', 'fd-chip' + (PROG.sp[n] ? ' ok' : ''), '🗣️ Speaking'));
      c.appendChild(ch); grid.appendChild(c);
    });
    view.appendChild(grid);
    view.appendChild(el('p', 'fd-note', 'Tip: listen first, then practise speaking out loud. Study in the Study Room to track your time and earn XP with the class.'));
  }
  function drawWeek(n){
    var d = W[n]; view.textContent = '';
    if(!d){ view.appendChild(el('p', 'nb-empty', 'This week is not open yet.')); view.appendChild(A('#gt', 'gr-back', '← Roadmap')); return; }
    var p = weekProg(n);
    view.appendChild(A('#gt', 'gr-back', '← Communication Roadmap'));
    var hd = el('div', 'fd-uhead'); var t = el('div'); t.appendChild(el('div', 'fd-kicker', 'Week ' + n)); t.appendChild(el('h2', null, d.topic)); hd.appendChild(t); hd.appendChild(ring(p.pct, 60)); view.appendChild(hd);
    view.appendChild(html('div', 'gt-note', d.note));
    var steps = [['l', 'Listening', '🎧'], ['s', 'Speaking', '🗣️']];
    if(d.talk && d.talk.length) steps.unshift(['v', 'Vocabulary', '🔤']);
    if(!steps.some(function(x){ return x[0] === STEP; })) STEP = steps[0][0];
    var bar = el('div', 'fd-steps gt-steps'), panel = el('div', 'fd-panel'); view.appendChild(bar); view.appendChild(panel);
    function show(k){
      STEP = k; bar.textContent = ''; panel.textContent = '';
      steps.forEach(function(x){
        var b = el('button', 'fd-step' + (x[0] === k ? ' on' : '')); b.type = 'button'; b.appendChild(el('span', null, x[2])); b.appendChild(el('b', null, x[1]));
        b.addEventListener('click', function(){ show(x[0]); window.scrollTo(0, 0); }); bar.appendChild(b);
      });
      ({ v: stepVocab, r: stepReading, l: stepListening, s: stepSpeaking, w: stepWriting })[k](panel, n, d); fmRestore(panel, n, k); fmBind(panel, n, k);
    }
    show(STEP);
  }

  function drawMine(){
    view.textContent = '';
    view.appendChild(head('My Class', 'All the work you have done and sent. Open any week to look at it again and review.'));
    var host = el('div'); view.appendChild(host);
    function fmtD(x){ return x ? String(x).slice(0, 10) : ''; }
    function render(sub, drafts){
      host.textContent = '';
      var nSub = Object.keys(sub).length, nDone = 0; WN.forEach(function(n){ if(weekProg(n).pct >= 100) nDone++; });
      var sm = el('div', 'fd-chips'); sm.style.margin = '0 0 14px';
            sm.appendChild(el('span', 'fd-chip' + (nDone ? ' ok' : ''), '✅ ' + nDone + '/' + WN.length + ' weeks complete'));
      host.appendChild(sm);
      WN.forEach(function(n){
        var d = W[n], p = weekProg(n);
        var rows = [['🎧 Listening', PROG.ls[n]]];
        var any = ATT.some(function(h){ return +h.wk === n; }) || rows.some(function(r){ return r[1]; }) || PROG.sp[n] || (d.writing || []).some(function(w, i){ return sub['w' + n + '_' + i] || drafts['w' + n + '_' + i]; });
        var sec = el('section', 'card fd-sec');
        var top = el('div', 'fd-u-top'); top.appendChild(el('span', 'fd-u-n', 'Week ' + n)); top.appendChild(ring(p.pct, 40)); sec.appendChild(top);
        sec.appendChild(el('h3', null, d.topic));
        if(!any){ sec.appendChild(el('p', 'fd-note', 'Nothing here yet. ')); sec.appendChild(A('#gt/week-' + n, 'fd-go', 'Start Week ' + n + ' →')); host.appendChild(sec); return; }
        var ch = el('div', 'fd-chips');
        rows.forEach(function(r){ var v = r[1]; ch.appendChild(el('span', 'fd-chip' + (v && v[1] && v[0] / v[1] >= 0.8 ? ' ok' : ''), r[0] + ' ' + (v ? v[0] + '/' + v[1] : '–'))); });
        ch.appendChild(el('span', 'fd-chip' + (PROG.sp[n] ? ' ok' : ''), '🗣️ Speaking ' + (PROG.sp[n] ? 'done' : '–')));
        sec.appendChild(ch);
        (d.writing || []).forEach(function(w, i){
          var k = 'w' + n + '_' + i, r = sub[k], dr = drafts[k];
          if(!r && !(dr && dr.text)) return;
          var box = el('div', 'gt-sub'); box.style.cssText = 'margin-top:12px;border-top:1px solid rgba(128,128,128,.25);padding-top:10px';
          var wcount = function(t){ return (String(t).trim().match(/\S+/g) || []).length; };
          var line = el('div'); line.appendChild(el('b', null, '✍️ Writing ' + (i + 1) + ' · ' + w.title));
          line.appendChild(el('span', 'fd-chip' + (r ? ' ok' : ''), r ? 'Sent ' + fmtD(r.at) : 'Draft · not sent')); line.lastChild.style.marginLeft = '8px'; box.appendChild(line);
          var txt = (r || dr).text; box.appendChild(el('div', 'gt-note', w.prompt));
          var body = el('div', 'gt-wrrow-text', txt); body.style.cssText = 'white-space:pre-wrap;margin:8px 0;padding:10px;border-radius:10px;background:rgba(128,128,128,.1)'; body.hidden = true;
          var bar = el('div', 'gt-bar'), tg = el('button', 'fd-btn ghost', 'Show my writing'); tg.type = 'button';
          tg.addEventListener('click', function(){ body.hidden = !body.hidden; tg.textContent = body.hidden ? 'Show my writing' : 'Hide'; });
          var cp = el('button', 'fd-btn ghost', 'Copy'); cp.type = 'button';
          cp.addEventListener('click', function(){ function ok(){ cp.textContent = 'Copied ✓'; setTimeout(function(){ cp.textContent = 'Copy'; }, 1500); } try{ navigator.clipboard.writeText(txt).then(ok, function(){}); }catch(e){} });
          bar.appendChild(tg); bar.appendChild(cp); bar.appendChild(el('span', 'gt-cnt', wcount(txt) + ' words')); bar.appendChild(A('#gt/week-' + n, 'fd-btn ghost', 'Rewrite in Week ' + n));
          box.appendChild(bar); box.appendChild(body); sec.appendChild(box);
        });
        var NAMES = { gap: '🔤 Vocabulary · Fill in the gaps', tr: '🔤 Vocabulary · Translation', rp: '💬 Choose the best reply', dl: '💬 Complete the conversations', ak: '💬 Ask the right question', rd: '📖 Reading questions', ls: '🎧 Listening', lg: '🎧 Listening · Gap-fill', sp: '🗣️ Speaking', w: '✍️ Writing' };
        var ORD = ['gap', 'tr', 'rp', 'dl', 'ak', 'rd', 'ls', 'lg', 'sp', 'w'], groups = {};
        ATT.forEach(function(h){ if(+h.wk !== n) return; var g = h.f + '|' + h.lb; (groups[g] = groups[g] || []).push(h); });
        Object.keys(groups).sort(function(x, y){ var a = x.split('|'), b = y.split('|'); return ORD.indexOf(a[0]) - ORD.indexOf(b[0]) || a[1].localeCompare(b[1]); }).forEach(function(g){
          var list = groups[g].slice().sort(function(a, b){ return String(b.at).localeCompare(String(a.at)); }), h0 = list[0];
          var best = list.reduce(function(m, h){ return h.tot && (!m || h.ok / h.tot > m.ok / m.tot) ? h : m; }, null);
          var box = el('div', 'gt-sub'); box.style.cssText = 'margin-top:12px;border-top:1px solid rgba(128,128,128,.25);padding-top:10px';
          var line = el('div'); line.appendChild(el('b', null, (NAMES[h0.f] || h0.f) + (h0.f === 'ls' ? ' · Part ' + (+h0.lb + 1) : h0.f === 'w' ? ' ' + (+h0.lb + 1) : '')));
          var sc = el('span', 'fd-chip' + (h0.f === 'sp' || h0.f === 'w' || (best && best.ok / best.tot >= 0.8) ? ' ok' : ''), (h0.f === 'sp' || h0.f === 'w' ? '' : 'Best ' + (best ? best.ok + '/' + best.tot + ' · ' : '')) + list.length + (list.length > 1 ? ' attempts' : ' attempt')); sc.style.marginLeft = '8px'; line.appendChild(sc); box.appendChild(line);
          var body = el('div'); body.hidden = true; body.style.margin = '8px 0';
          list.forEach(function(h, li){
            var at = el('div'); at.style.cssText = 'margin:8px 0;padding:6px 0;border-bottom:1px dashed rgba(128,128,128,.25)';
            var hd = el('div'); hd.appendChild(el('b', null, '#' + (list.length - li) + ' · ' + (function(d){ return isNaN(d) ? String(h.at).slice(0, 10) : d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); })(new Date(h.at))));
            if(h.f !== 'sp' && h.f !== 'w') hd.appendChild(el('span', 'fd-chip' + (h.tot && h.ok / h.tot >= 0.8 ? ' ok' : ''), h.ok + '/' + h.tot)); hd.lastChild.style.marginLeft = '8px'; at.appendChild(hd);
            var det = el('div'); det.hidden = true;
            (h.rows || []).forEach(function(r, ri){
              var q = el('div', 'gt-q ' + (h.f === 'sp' || h.f === 'w' ? '' : r.ok ? 'gt-ok' : 'gt-bad')); q.style.cssText = 'white-space:pre-wrap;margin:6px 0;padding:8px 10px;border-radius:10px;background:rgba(128,128,128,.1)';
              q.appendChild(document.createTextNode(h.f === 'w' ? r.t : (ri + 1) + '. ' + r.t)); if(r.fb) q.appendChild(el('div', 'gt-fb', r.fb)); det.appendChild(q);
            });
            if(!(h.rows || []).length) det.appendChild(el('p', 'fd-note', 'No detail was saved for this one.'));
            var tg2 = el('button', 'fd-btn ghost', 'Show my answers'); tg2.type = 'button'; tg2.style.marginTop = '6px';
            tg2.addEventListener('click', function(){ det.hidden = !det.hidden; tg2.textContent = det.hidden ? 'Show my answers' : 'Hide'; });
            at.appendChild(tg2); at.appendChild(det); body.appendChild(at);
          });
          var bar = el('div', 'gt-bar'), tg = el('button', 'fd-btn ghost', 'Show all attempts'); tg.type = 'button';
          tg.addEventListener('click', function(){ body.hidden = !body.hidden; tg.textContent = body.hidden ? 'Show all attempts' : 'Hide'; });
          bar.appendChild(tg); bar.appendChild(A('#gt/week-' + n, 'fd-btn ghost', 'Do it again')); box.appendChild(bar); box.appendChild(body); sec.appendChild(box);
        });
        var go = A('#gt/week-' + n, 'fd-go', 'Review Week ' + n + ' →'); go.style.display = 'inline-block'; go.style.marginTop = '12px'; sec.appendChild(go);
        host.appendChild(sec);
      });
    }
    hiLoad();
    var sub = subLoad(), drafts = {};
    try{ WN.forEach(function(n){ ((W[n].writing) || []).forEach(function(w, i){ var t = localStorage.getItem('i8-gt-wr-' + (me || 'anon') + '-' + n + '-' + i); if(t && t.trim()) drafts['w' + n + '_' + i] = { text: t, at: '' }; }); }); }catch(e){}
    render(sub, drafts);
    if(db && me && !isOwner){
      try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('writing').get()).then(function(sn){
        var o = sn && sn.data ? sn.data() || {} : {}, ch = false;
        Object.keys(o).forEach(function(k){ if(/^w\d+_\d+$/.test(k) && o[k] && o[k].text){ if(!sub[k] || String(sub[k].at) < String(o[k].at)){ sub[k] = o[k]; ch = true; subLocal(k, o[k]); } } });
        if(ch && /^gt\/class/.test((location.hash || '').replace(/^#/, ''))) render(sub, drafts);
      }, function(){}); }catch(e){}
    }
  }
  function drawClass(){
    view.textContent = ''; view.appendChild(head('Communication class', 'Only the teacher can see this page. Students\' submitted writing appears in the Writing column.'));
    var host = el('div'); view.appendChild(host); host.appendChild(el('p', 'fd-note', 'Loading…'));
    if(!db){ host.textContent = 'Not connected.'; return; }
    Promise.resolve(db.collection('books').get()).then(function(snap){
      var rows = []; snap.docs.forEach(function(d){ var b = d.data() || {}; if(b.zone === 'gt') rows.push({ uid: d.id, name: b.alias || b.name || ('Student ' + d.id.slice(2, 6)) }); });
      host.textContent = '';
      if(!rows.length){ host.appendChild(el('div', 'nb-empty', 'No student has chosen the Communication zone yet.')); return; }
      return Promise.all(rows.map(function(r){
        return Promise.all([db.collection('books/' + r.uid + '/gt').doc('progress').get(), db.collection('books/' + r.uid + '/gt').doc('writing').get(), db.collection('books/' + r.uid + '/gt').doc('drafts').get()]).then(function(x){
          r.pr = x[0] && x[0].data ? x[0].data() || {} : {}; r.wr = x[1] && x[1].data ? x[1].data() || {} : {}; r.dr = x[2] && x[2].data ? x[2].data() || {} : {};
        }, function(){ r.pr = {}; r.wr = {}; });
      })).then(function(){
        var wrap = el('div', 'fd-tw'), tb = el('table', 'fd-table'), th = el('tr');
        ['Student', 'Vocabulary', 'Reading', 'Listening', 'Speaking', 'Writing', 'Last active'].forEach(function(h){ th.appendChild(el('th', null, h)); }); tb.appendChild(th);
        rows.forEach(function(r){
          var tr = el('tr'); function td(x, c){ var e = el('td', c || null, x); tr.appendChild(e); return e; }
          td(r.name, 'n');
          function chips(f, extra){ var c = el('td'); WN.forEach(function(n){ var v = (r.pr[f] || {})[n]; c.appendChild(el('span', 'fd-chip' + (v && v[1] && v[0] / v[1] >= 0.8 ? ' ok' : ''), 'T' + n + ' ' + (v ? v[0] + '/' + v[1] : '–'))); }); tr.appendChild(c); }
          chips('gap'); chips('rd'); chips('ls');
          var sp = el('td'); WN.forEach(function(n){ sp.appendChild(el('span', 'fd-chip' + ((r.pr.sp || {})[n] ? ' ok' : ''), 'T' + n)); }); tr.appendChild(sp);
          var wr = el('td'); var keys = Object.keys(r.wr).filter(function(k){ return /^w\d+_\d+$/.test(k); });
          keys.sort().forEach(function(k){
            var b = el('button', 'fd-chip ok', k.replace('w', 'T').replace('_', '·') ); b.type = 'button'; b.title = 'Click to read';
            b.addEventListener('click', function(){ var box = tr.nextSibling && tr.nextSibling.className === 'gt-wrrow' ? tr.nextSibling : null; if(box){ box.remove(); return; } var row = el('tr', 'gt-wrrow'), cell = el('td'); cell.colSpan = 7; cell.appendChild(el('b', null, r.name + ' · ' + k + ' · ' + String(r.wr[k].at || '').slice(0, 16).replace('T', ' '))); cell.appendChild(el('p', 'gt-wrtext', r.wr[k].text)); row.appendChild(cell); tr.parentNode.insertBefore(row, tr.nextSibling); });
            wr.appendChild(b);
          });
          Object.keys(r.dr || {}).filter(function(k){ return /^w\d+_\d+$/.test(k) && !r.wr[k] && r.dr[k] && r.dr[k].text; }).sort().forEach(function(k){
            var b = el('button', 'fd-chip', k.replace('w', 'T').replace('_', '·') + ' draft'); b.type = 'button'; b.title = 'Draft (not submitted) · click to read';
            b.addEventListener('click', function(){ var box = tr.nextSibling && tr.nextSibling.className === 'gt-wrrow' ? tr.nextSibling : null; if(box){ box.remove(); return; } var row = el('tr', 'gt-wrrow'), cell = el('td'); cell.colSpan = 7; cell.appendChild(el('b', null, r.name + ' · ' + k + ' · DRAFT · ' + String(r.dr[k].at || '').slice(0, 16).replace('T', ' '))); cell.appendChild(el('p', 'gt-wrtext', r.dr[k].text)); row.appendChild(cell); tr.parentNode.insertBefore(row, tr.nextSibling); });
            wr.appendChild(b); keys.push(k);
          });
          if(!keys.length) wr.textContent = '–'; tr.appendChild(wr);
          td(r.pr.at ? String(r.pr.at).slice(0, 10) : 'not yet'); tb.appendChild(tr);
        });
        wrap.appendChild(tb); host.appendChild(wrap);
      });
    }, function(){ host.textContent = 'Could not load the list.'; });
  }

  /* ===== khu + điều hướng ===== */
  var tabsIelts = document.querySelector('nav.tabs');
  var gtTabs = el('nav', 'tabs gt-tabs'); gtTabs.id = 'gtTabs'; gtTabs.setAttribute('aria-label', 'Choose a Communication page');
  var TAB = {};
  [['road', '#gt', 'Roadmap'], ['words', '#words', 'My Vocabulary'], ['room', '#room', 'Study Room'], ['class', '#gt/class', 'My Class']].forEach(function(d){
    var a = A(d[1], 'tab'); a.appendChild(el('span', null, d[2])); TAB[d[0]] = a; gtTabs.appendChild(a);
  });
  var fdt = document.getElementById('fdTabs'); (fdt || tabsIelts).parentNode.insertBefore(gtTabs, (fdt || tabsIelts).nextSibling);
  var last = '';
  function route(){
    var h = (location.hash || '').replace(/^#/, ''), inGt = document.body.classList.contains('zone-gt');
    var cur = /^gt\/class/.test(h) ? 'class' : /^gt(\/|$)/.test(h) ? 'road' : h === 'words' ? 'words' : h === 'room' ? 'room' : '';
    Object.keys(TAB).forEach(function(k){ if(inGt && k === cur) TAB[k].setAttribute('aria-current', 'page'); else TAB[k].removeAttribute('aria-current'); });
    if(!/^gt(\/|$)/.test(h)){ last = ''; return; }
    if(h === last) return; last = h;
    var m = /^gt\/week-(\d+)$/.exec(h);
    if(h === 'gt/class') (isOwner ? drawClass : drawMine)();
    else if(m){ drawWeek(+m[1]); window.scrollTo(0, 0); }
    else drawRoad();
  }
  window.addEventListener('hashchange', function(){ setTimeout(route, 0); });
  window.addEventListener('i8:zone', function(){ last = ''; });
  var rb = document.getElementById('rmBack');
  if(rb) rb.addEventListener('click', function(e){ if(document.body.classList.contains('zone-gt')){ e.preventDefault(); e.stopImmediatePropagation(); location.hash = '#gt'; } });
  window.CLS_AUTH.then(function(a){
    me = a.myId; db = a.db; isOwner = !!a.isOwner; loadLocal(); loadSeedN();
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('forms').get()).then(function(sn){ fmMerge(sn && sn.data ? sn.data() : null); last = ''; route(); }, function(){}); }catch(e){} }
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('drafts').get()).then(function(sn){ drMerge(sn && sn.data ? sn.data() : null); last = ''; route(); }, function(){}); }catch(e){} }
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').doc('progress').get()).then(function(sn){ mergeProg(sn && sn.data ? sn.data() : null); last = ''; route(); }, function(){}); }catch(e){} }
    hiLoad();
    if(db && me && !isOwner){ try{ Promise.resolve(db.collection('books/' + me + '/gt').get()).then(function(sn){ if(hiMergeSnap(sn)){ last = ''; route(); } }, function(){}); }catch(e){} }
    last = ''; route();
  });
  loadLocal(); loadSeedN(); route();
  /* cho thế giới 3D (js/world-tracks.js) biết tuần nào có gì, đã làm tới đâu, và mở thẳng một phần */
  window.I8_GTZ = { weeks: WN, topic: function(n){ return W[n] ? W[n].topic : ''; },
    state: function(n){ var p = weekProg(n), q = PROG.ls[n]; return { voc: W[n].talk && W[n].talk.length ? [p.saved, p.total] : null, ls: q && q[1] ? [q[0], q[1]] : [0, 0], sp: !!PROG.sp[n], pct: p.pct }; },
    open: function(n, k){ STEP = k; last = ''; var h = '#gt/week-' + n; if(location.hash === h) route(); else location.hash = h; } };
})();
