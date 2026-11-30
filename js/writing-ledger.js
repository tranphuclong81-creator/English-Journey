/* Sổ ngữ pháp từ bài VIẾT (Task 1, body Task 2, Claude sửa chi tiết).
   - Mỗi lần chấm bài: ghi lại số lỗi theo từng chủ điểm (tag 1–20) → thống kê "hay sai nhất / đang ổn".
   - Mỗi câu sai của học sinh được lưu (câu gốc + lỗi + gợi ý sửa) → Grammar Practice có chế độ "Sửa lại câu em đã viết sai".
   API: WLEDGER.setUid(id) · record(src, text, G) · recordAI(r, src) · stats() · own() · markDone(id) · panelHtml(opt) · css()
   Lưu: localStorage i8_wled_<uid>. Trong iframe (bài làm gạch) dùng uid của trang cha. */
(function(root){
'use strict';
var _uid = 'guest';
function parentL(){ try{ if(root.parent && root.parent !== root && root.parent.WLEDGER) return root.parent.WLEDGER; }catch(e){} return null; }
function uid(){ var p = parentL(); return p ? p.uid() : _uid; }
function setUid(id){ _uid = id || 'guest'; }
function key(){ return 'i8_wled_' + uid(); }
function load(){ try{ var b = JSON.parse(localStorage.getItem(key()) || 'null'); if(b && b.v === 1) return b; }catch(e){} return { v: 1, subs: [], own: [] }; }
function save(b){ try{ localStorage.setItem(key(), JSON.stringify(b)); }catch(e){} try{ root.dispatchEvent(new CustomEvent('i8:wled')); }catch(e){} }
function norm(s){ return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
var EXTRA = { 21: 'Spelling', 22: 'Word Choice / Meaning' };
function tagName(t){ return (root.GPG && root.GPG.TAGNAME && root.GPG.TAGNAME[t]) || EXTRA[t] || 'Grammar'; }
function slim(e){ return { t: (e.t && e.t.length ? [e.t[0]] : []), m: String(e.m || '').slice(0, 260), f: String(e.f || '').slice(0, 80), x: String(e.x || e.fix || '').slice(0, 120) }; }

function addOwn(b, o){
  var k = norm(o.s); if(k.split(' ').length < 3) return;
  var i = -1; b.own.forEach(function(x, j){ if(x.k === k) i = j; });
  var it = { id: 'o' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), k: k, s: String(o.s).trim().slice(0, 400), src: o.src || '', e: o.e, fixed: o.fixed || '', at: Date.now(), done: false };
  if(i >= 0){ it.id = b.own[i].id; if(!o.fixed) it.fixed = b.own[i].fixed || ''; b.own[i] = it; }
  else b.own.unshift(it);
  if(b.own.length > 80){ var d = -1; for(var j = b.own.length - 1; j >= 0; j--){ if(b.own[j].done){ d = j; break; } } b.own.splice(d >= 0 ? d : b.own.length - 1, 1); }
}
function addSub(b, k, src, sents, tags, n){
  var i = -1; b.subs.forEach(function(x, j){ if(x.k === k) i = j; });
  if(i >= 0){ var o = b.subs[i]; Object.keys(tags).forEach(function(t){ o.tags[t] = Math.max(o.tags[t] || 0, tags[t]); }); o.errs = Math.max(o.errs, n); o.at = Date.now(); }
  else { b.subs.push({ k: k, src: src, at: Date.now(), sents: sents, errs: n, tags: tags }); if(b.subs.length > 60) b.subs.shift(); }
}

/* ---- gửi bản tóm tắt mỗi lần chấm lên Firestore books/<uid>/wlog để thầy xem trong My Class ---- */
var _db = null, _cw = false, _q = [];
function bootAuth(a){ _db = a && a.db || null; _cw = !!(a && a.canWrite && a.myId); if(a && a.myId && uid() === 'guest') _uid = a.myId; flushQ(); }
function flushQ(){
  if(!_db || !_cw){ return; }
  var uu = uid(); if(!uu || uu === 'guest') return;
  while(_q.length){ var d = _q.shift(); try{ var pr = _db.collection('books/' + uu + '/wlog').add(d); if(pr && pr.catch) pr.catch(function(){}); }catch(e){} }
}
var _last = '', _lastAt = 0;
function pushLog(d){
  var key = d.src + '|' + d.text.slice(0, 200) + '|' + d.errs, nowT = Date.now(); if(key === _last && nowT - _lastAt < 120000) return; _last = key; _lastAt = nowT;
  var par = parentL(); if(par && par.pushLog && par !== api){ par.pushLog(d); return; }
  _q.push(d); if(_q.length > 30) _q.shift(); flushQ();
}
function mkLog(src, text, tags, n, sents, top){
  return { at: new Date().toISOString(), src: String(src || ''), text: String(text || '').slice(0, 2500), words: String(text || '').trim().split(/\s+/).filter(Boolean).length, sents: sents || 0, errs: n || 0, tags: tags || {}, top: (top || []).slice(0, 10) };
}
/* G = { list:[{s, e:[{t,m,f,x}]}], count } — kết quả của WXCHK._grammar */
function record(src, text, G){
  try{
    if(!G || !G.list) return;
    var b = load(), tags = {}, n = 0, k = norm(text).slice(0, 400);
    G.list.forEach(function(x){
      if(!x.e || !x.e.length) return;
      x.e.forEach(function(e){ var t = e.t && e.t[0]; if(t) tags[t] = (tags[t] || 0) + 1; n++; });
      addOwn(b, { s: x.s, src: src, e: x.e.slice(0, 5).map(slim) });
    });
    addSub(b, k, src, G.count || G.list.length, tags, n);
    save(b);
    var top = []; G.list.forEach(function(x){ (x.e || []).forEach(function(e){ if(top.length < 10) top.push({ t: (e.t && e.t[0]) || 0, f: String(e.f || '').slice(0, 60), x: String(e.x || '').slice(0, 80) }); }); });
    pushLog(mkLog(src, text, tags, n, G.count || G.list.length, top));
  }catch(e){}
}
/* r = kết quả Claude: { sentences:[{s, fixed, errors:[{t, wrong, right, why, rule}]}] } */
function recordAI(r, src){
  try{
    if(!r || !r.sentences) return;
    var b = load(), tags = {}, n = 0, k = norm(r.sentences.map(function(x){ return x.s; }).join(' ')).slice(0, 400);
    r.sentences.forEach(function(x){
      if(!x.errors || !x.errors.length) return;
      x.errors.forEach(function(e){ if(e.t) tags[e.t] = (tags[e.t] || 0) + 1; n++; });
      addOwn(b, { s: x.s, src: src || 'ai', fixed: x.fixed || '', e: x.errors.slice(0, 5).map(function(e){ return { t: e.t ? [e.t] : [], m: (e.wrong ? '"' + e.wrong + '" → "' + e.right + '": ' : '') + (e.why || ''), f: e.wrong || '', x: e.right || '' }; }) });
    });
    if(n) addSub(b, k, src || 'ai', r.sentences.length, tags, n);
    save(b);
    if(n){ var top2 = []; r.sentences.forEach(function(x){ (x.errors || []).forEach(function(e){ if(top2.length < 10) top2.push({ t: e.t || 0, f: String(e.wrong || '').slice(0, 60), x: String(e.right || '').slice(0, 80) }); }); }); pushLog(mkLog(src || 'ai', r.sentences.map(function(x){ return x.s; }).join(' '), tags, n, r.sentences.length, top2)); }
  }catch(e){}
}
function own(){ return load().own.filter(function(x){ return !x.done; }); }
function ownAll(){ return load().own; }
function markDone(id){ var b = load(); b.own.forEach(function(x){ if(x.id === id){ x.done = true; x.doneAt = Date.now(); } }); save(b); }
function stats(){
  var b = load(), N = b.subs.length, tot = {}, w = {};
  b.subs.forEach(function(s){ Object.keys(s.tags).forEach(function(t){ tot[t] = (tot[t] || 0) + s.tags[t]; w[t] = (w[t] || 0) + 1; }); });
  var list = Object.keys(w).map(function(t){ return { t: +t, errs: tot[t], subs: w[t], rate: N ? w[t] / N : 0 }; }).sort(function(a, c){ return (c.rate - a.rate) || (c.errs - a.errs); });
  var recent = b.subs.slice(-3), good = [], improved = [];
  if(N >= 2){
    for(var t = 1; t <= 20; t++){
      var inRecent = recent.some(function(s){ return s.tags[t]; });
      if(inRecent) continue;
      if(w[t]) improved.push(t); else if(N >= 3 && /^(1|2|3|5|7|8|12|14|17|20)$/.test(String(t))) good.push(t);
    }
  }
  return { N: N, list: list, improved: improved, good: good, pend: b.own.filter(function(x){ return !x.done; }).length, done: b.own.filter(function(x){ return x.done; }).length, rate: function(tag){ return N >= 2 && w[tag] ? w[tag] / N : (N >= 2 ? 0 : null); } };
}
function css(){
  var d = root.document; if(!d || d.getElementById('wl-css')) return;
  var s = d.createElement('style'); s.id = 'wl-css';
  s.textContent = '.wl{border:2px solid #cdb9f5;background:#f8f4ff;border-radius:12px;padding:10px 13px;margin:12px 0;text-align:left;color:var(--ink,#2b2118);font-size:15px;line-height:1.55}' +
    '.wl h4{margin:0 0 6px;font-size:16px}.wl .wl-row{display:flex;gap:8px;align-items:center;margin:4px 0;flex-wrap:wrap}.wl .wl-bar{flex:1 1 90px;max-width:160px;height:9px;background:#e6dcf7;border-radius:99px;overflow:hidden}' +
    '.wl .wl-bar i{display:block;height:100%;background:#d64541;border-radius:99px}.wl .wl-n{font-size:13px;color:#6b5a45}.wl .wl-ok{color:#1f8a43;font-weight:700}' +
    '.wl button{font:inherit;font-weight:800;font-size:13.5px;border:0;border-radius:99px;padding:4px 12px;cursor:pointer;background:#2b2118;color:#fff;margin:2px 4px 2px 0}.wl button.wl-pri{background:#7a4b22}' +
    '.wl .wl-t{background:#fff;color:#2b2118;border:1.5px solid #cdb9f5;font-weight:700}';
  d.head.appendChild(s);
}
/* khối thống kê cho trang kết quả bài viết */
function panelHtml(opt){
  opt = opt || {}; css();
  var s = stats(), h = '<div class="wl"><h4>📊 Ngữ pháp của em qua ' + s.N + ' bài viết</h4>';
  if(s.N < 2) h += '<div class="wl-n">Mới có ' + s.N + ' bài. Viết thêm ít nhất 2 bài để thấy em hay sai chủ điểm nào nhất.</div>';
  else {
    if(s.list.length){
      h += '<div><b>Hay sai nhất</b></div>';
      s.list.slice(0, 5).forEach(function(x, i){
        h += '<div class="wl-row"><span>' + (i + 1) + '. ' + esc(tagName(x.t)) + '</span><span class="wl-bar"><i style="width:' + Math.round(x.rate * 100) + '%"></i></span><span class="wl-n">sai ở ' + x.subs + '/' + s.N + ' bài · ' + x.errs + ' lỗi</span>' +
          (x.t <= 20 ? '<button type="button" class="wl-t" data-jump="' + x.t + '">Luyện ➜</button>' : '') + '</div>';
      });
    } else h += '<div class="wl-ok">Chưa có lỗi nào được ghi lại. Tốt!</div>';
    if(s.improved.length) h += '<div style="margin-top:6px"><span class="wl-ok">✅ Đã cải thiện</span> <span class="wl-n">(không sai ở 3 bài gần nhất):</span> ' + s.improved.slice(0, 6).map(function(t){ return esc(tagName(t)); }).join(' · ') + '</div>';
    if(s.good.length) h += '<div style="margin-top:4px"><span class="wl-ok">✅ Chưa sai lần nào</span> <span class="wl-n">:</span> ' + s.good.slice(0, 6).map(function(t){ return esc(tagName(t)); }).join(' · ') + '</div>';
  }
  if(s.pend) h += '<div style="margin-top:8px"><button type="button" class="wl-pri" data-wl="own">✍️ Sửa lại ' + s.pend + ' câu em đã viết sai (trong Grammar Practice) ➜</button></div>';
  else if(s.done) h += '<div class="wl-ok" style="margin-top:6px">🎉 Em đã sửa lại hết các câu từng viết sai (' + s.done + ' câu).</div>';
  return h + '</div>';
}
/* bấm nút "Sửa lại câu em đã viết sai" ở bất kỳ nơi nào có khối thống kê */
if(root.document && !root.__wlBound){
  root.__wlBound = 1;
  root.document.addEventListener('click', function(ev){
    var b = ev.target && ev.target.closest && ev.target.closest('[data-wl="own"]'); if(!b) return;
    var J = root.GP_OWN || (function(){ try{ return root.parent && root.parent.GP_OWN; }catch(e){} })();
    if(J) J();
  });
}
var api = root.WLEDGER = { pushLog: pushLog, setUid: setUid, uid: uid, record: record, recordAI: recordAI, stats: stats, own: own, ownAll: ownAll, markDone: markDone, panelHtml: panelHtml, css: css, tagName: tagName };
if(!parentL()){ var _tries = 0; (function waitAuth(){ try{ if(root.CLS_AUTH && root.CLS_AUTH.then){ root.CLS_AUTH.then(bootAuth, function(){}); return; } }catch(e){} if(_tries++ < 40) setTimeout(waitAuth, 500); })(); }
})(typeof window !== 'undefined' ? window : globalThis);
