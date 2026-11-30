/* Thi thật Reading / Listening — tab con "📝 Thi thật" | "🎯 Luyện tập" trong Practice.
   Thi thật = giao diện như thi trên máy: đề full, đếm giờ, làm một mạch, nộp xong mới biết điểm.
   Đề đăng ký qua window.I8_EXAMS (xem js/exam-w3.js); nội dung câu hỏi lấy từ chính đề của tuần đó trong trang. */
(function(){
  'use strict';
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];
  var hR = document.getElementById('practiceHost'), hL = document.getElementById('practiceHostL');
  var skillBar = document.querySelector('.pr-skill'), btnW = document.getElementById('prSkW');
  if(!hR || !hL || !skillBar) return;

  /* ---------- tiện ích ---------- */
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function h(tag, cls, html){ var e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function mmss(s){ s = Math.max(0, Math.floor(s)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
  function norm(t){ return String(t || '').toLowerCase().trim().replace(/^(the|a|an)\s+/, '').replace(/\.$/, '').replace(/[^a-z0-9.]/g, ''); }
  function nums(q){ var m = String(q || '').match(/(\d+)\s*[–\-]\s*(\d+)/); if(m){ var r = []; for(var i = +m[1]; i <= +m[2]; i++) r.push(i); return r; } m = String(q || '').match(/\d+/); return m ? [+m[0]] : []; }
  var BAND_R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
  var BAND_L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
  function band(sk, n){ var T = sk === 'l' ? BAND_L : BAND_R; for(var i = 0; i < T.length; i++) if(n >= T[i][0]) return T[i][1]; return n >= 1 ? 2 : 0; }

  /* ---------- người dùng + lịch sử ---------- */
  var uid = 'guest', db = null, canW = false;
  function histKey(){ return 'i8_exam_hist_' + uid; }
  function hist(id){ try{ return (JSON.parse(localStorage.getItem(histKey()) || '[]') || []).filter(function(x){ return !id || x.id === id; }); }catch(e){ return []; } }
  function pushHist(rec){ try{ var a = JSON.parse(localStorage.getItem(histKey()) || '[]') || []; a.push(rec); localStorage.setItem(histKey(), JSON.stringify(a.slice(-40))); }catch(e){} }
  function stKey(id){ return 'i8_exam_state_' + uid + '_' + id; }
  function loadSt(id){ try{ return JSON.parse(localStorage.getItem(stKey(id)) || 'null'); }catch(e){ return null; } }
  function saveSt(id, o){ try{ if(o) localStorage.setItem(stKey(id), JSON.stringify(o)); else localStorage.removeItem(stKey(id)); }catch(e){} }

  /* ---------- CSS ---------- */
  var css = '' +
  '.xm-entry{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:0 0 14px;padding:12px 14px;border:2px solid #0a5a9c;border-radius:14px;background:rgba(10,90,156,.08)}.xm-entry .xm-et{flex:1 1 240px;display:flex;flex-direction:column;gap:2px;font-size:14px}.xm-entry .xm-et b{font-size:16px}.xm-entry button{border:0;background:#0a5a9c;color:#fff;font:inherit;font-weight:800;font-size:15px;padding:10px 18px;border-radius:10px;cursor:pointer}.xm-seg[hidden]{display:none!important}.xm-seg{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.xm-seg button{flex:1 1 180px;border:1.5px solid var(--line,#e2d6bd);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#2b2118);font:inherit;font-weight:800;font-size:15px;padding:10px 14px;cursor:pointer;text-align:left}.xm-seg button.on{border-color:#0a5a9c;box-shadow:0 0 0 2px rgba(10,90,156,.18)}' +
  '.xml{color:var(--ink,#2b2118)}.xml h2{font-size:22px;margin:0 0 4px}.xml p{margin:6px 0}.xml .mut{color:var(--ink-muted,#7a6a58);font-size:14px}' +
  '.xml-card{background:var(--surface,#fff);border:1.5px solid var(--line,#e2d6bd);border-radius:16px;padding:16px;margin:0 0 12px}.xml-card h3{margin:0 0 6px;font-size:18px}' +
  '.xml-meta{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.xml-meta span{font-size:13px;font-weight:700;padding:4px 10px;border-radius:99px;background:rgba(10,90,156,.1);color:#0a5a9c}' +
  '.xml-btn{border:0;background:#0a5a9c;color:#fff;font:inherit;font-weight:800;font-size:16px;padding:12px 22px;border-radius:10px;cursor:pointer}.xml-btn.sec{background:transparent;color:#0a5a9c;border:1.5px solid #0a5a9c}.xml-btn:disabled{opacity:.5;cursor:not-allowed}' +
  '.xml-hist{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}.xml-hist td,.xml-hist th{padding:6px 8px;border-bottom:1px dashed var(--line,#e2d6bd);text-align:left}' +
  /* overlay */
  '.xm{--ink:#1c1c1c;--ink-muted:#555;--line:#cfd4da;--surface:#fff;--primary:#0a5a9c;--accent:#0a5a9c;--accent-ink:#fff;--good:#1e8e3e;--warn:#d93025;position:fixed;inset:0;z-index:100000;background:#fff;color:#1c1c1c;display:flex;flex-direction:column;font-family:Arial,Helvetica,sans-serif;font-size:16px}' +
  '.xm *{box-sizing:border-box}.xm-top{flex:0 0 auto;display:flex;align-items:center;gap:12px;background:#1f2933;color:#fff;padding:8px 14px;flex-wrap:wrap}' +
  '.xm-brand{font-weight:800;font-size:17px;letter-spacing:.02em}.xm-brand b{color:#7cc4ff}.xm-sub{font-size:13px;opacity:.8;flex:1 1 auto}' +
  '.xm-clock{font-variant-numeric:tabular-nums;font-size:22px;font-weight:800;padding:2px 10px;border-radius:8px;background:rgba(255,255,255,.12)}.xm-clock.low{background:#d93025}.xm-top small{opacity:.8;font-size:12px}' +
  '.xm-top button{font:inherit;font-weight:700;font-size:14px;border-radius:8px;padding:8px 14px;cursor:pointer;border:1.5px solid #fff;background:transparent;color:#fff}.xm-top button.go{background:#fff;color:#1f2933}' +
  '.xm-partbar{flex:0 0 auto;background:#eef2f6;border-bottom:1px solid #cfd4da;padding:8px 14px;font-size:14px}.xm-partbar b{margin-right:6px}' +
  '.xm-main{flex:1 1 auto;min-height:0;display:flex}.xm-pass,.xm-qs{flex:1 1 50%;min-width:0;overflow:auto;padding:18px 22px}.xm-pass{border-right:1px solid #cfd4da;background:#fff;line-height:1.65}' +
  '.xm-qs{background:#fff}.xm.listen .xm-qs{flex:1 1 100%;max-width:880px;margin:0 auto}' +
  '.xm-pass .passage-title{font-size:22px;font-weight:800;margin:0 0 12px}.xm-pass p{margin:0 0 12px}.xm-pass .para{display:inline-block;min-width:22px;font-weight:800;color:#0a5a9c}' +
  '.xm-qs .qnum{font-weight:800;color:#0a5a9c;font-size:17px}.xm-qs .instr{font-size:15px;color:#1c1c1c;font-weight:600;margin:4px 0 10px;border:0;padding:0}' +
  '.xm-qs .qbox{background:#fff;border-color:#1c1c1c;color:#1c1c1c;font-weight:800}.xm-qs .mcq .q,.xm-qs .pick2 .q{font-size:16px}.xm-qs .opt{font-size:16px;padding:5px 0}' +
  '.xm-qs input[type=text],.xm-qs input:not([type]){font:inherit;border:1.5px solid #8a949e;border-radius:6px;padding:4px 8px;background:#fff;color:#1c1c1c;width:140px}.xm-qs input.letter{width:62px}' +
  '.xm-qs .summary,.xm-qs .lnotes{background:#fff;color:#1c1c1c}.xm-qs .lpart-h{border-color:#0a5a9c}.xm-qs .lp-k{color:#0a5a9c}' +
  '.xm-qs [data-qn].flash{outline:3px solid #f2b705;outline-offset:3px;border-radius:6px}.xm-qs .opt:hover{background:#f3f7fb}' +
  '.xm-nav{flex:0 0 auto;border-top:1px solid #cfd4da;background:#f6f8fa;padding:8px 12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}' +
  '.xm-parts{display:flex;gap:8px;flex-wrap:wrap;flex:1 1 auto}.xm-chip{border:1.5px solid #8a949e;background:#fff;color:#1c1c1c;border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.xm-chip.on{border-color:#0a5a9c;background:#0a5a9c;color:#fff}' +
  '.xm-pal{display:flex;gap:4px;flex-wrap:wrap;align-items:center}.xm-n{min-width:30px;height:30px;border:1.5px solid #8a949e;background:#fff;color:#1c1c1c;border-radius:6px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;padding:0 4px}.xm-n.done{background:#0a5a9c;border-color:#0a5a9c;color:#fff}' +
  '.xm-arrow{border:1.5px solid #0a5a9c;background:#fff;color:#0a5a9c;border-radius:8px;width:42px;height:34px;font-size:18px;font-weight:800;cursor:pointer}' +
  '.xm-tog{display:none}.xm-modal{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:5}.xm-box{background:#fff;border-radius:14px;padding:20px 22px;max-width:460px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.4)}' +
  '.xm-box h3{margin:0 0 8px;font-size:20px}.xm-box p{margin:8px 0;line-height:1.5}.xm-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}.xm-row button{flex:1 1 140px;font:inherit;font-weight:800;font-size:15px;padding:11px 14px;border-radius:10px;cursor:pointer;border:1.5px solid #0a5a9c;background:#fff;color:#0a5a9c}.xm-row button.go{background:#0a5a9c;color:#fff}.xm-row button.bad{border-color:#d93025;color:#d93025}' +
  '.xm-aud{flex:1 1 220px;display:flex;flex-direction:column;gap:4px;min-width:180px}.xm-aud .bar{height:8px;border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden}.xm-aud .bar i{display:block;height:100%;background:#7cc4ff;width:0}.xm-aud span{font-size:12px;opacity:.85}' +
  '.xm-res{flex:1 1 auto;overflow:auto;padding:22px;max-width:900px;margin:0 auto;width:100%}.xm-score{display:flex;gap:12px;flex-wrap:wrap;margin:12px 0}.xm-sc{flex:1 1 150px;border:2px solid #cfd4da;border-radius:12px;padding:12px;text-align:center}.xm-sc b{display:block;font-size:34px;color:#0a5a9c}.xm-sc span{font-size:13px;color:#555}' +
  '.xm-tab{width:100%;border-collapse:collapse;font-size:14.5px}.xm-tab th,.xm-tab td{padding:7px 8px;border-bottom:1px solid #e1e5ea;text-align:left}.xm-tab tr.no td{background:#fff3f1}.xm-tab tr.ok td:first-child{color:#1e8e3e}.xm-tab tr.no td:first-child{color:#d93025}' +
  '@media (max-width:820px){.xm-main{flex-direction:column}.xm-pass,.xm-qs{flex:1 1 auto;border:0;padding:14px}.xm.read .xm-pass,.xm.read .xm-qs{display:none}.xm.read.show-p .xm-pass{display:block}.xm.read.show-q .xm-qs{display:block}.xm-tog{display:flex;gap:8px;padding:8px 14px;background:#eef2f6;border-bottom:1px solid #cfd4da}.xm-tog button{flex:1;font:inherit;font-weight:800;padding:9px;border-radius:8px;border:1.5px solid #0a5a9c;background:#fff;color:#0a5a9c;cursor:pointer}.xm-tog button.on{background:#0a5a9c;color:#fff}.xm-top{padding:6px 10px}.xm-sub{display:none}.xm-n{min-width:26px;height:28px}}';
  var st0 = document.createElement('style'); st0.textContent = css; document.head.appendChild(st0);

  /* ---------- gom đề từ trang ---------- */
  function collect(cfg){
    var parts = [], items = [], missing = false;
    cfg.parts.forEach(function(p, pi){
      var root = document.querySelector(p.root); if(!root){ missing = true; return; }
      var pass = p.pass ? root.querySelector(p.pass) : null, q = p.q ? root.querySelector(p.q) : root;
      if(!q){ missing = true; return; }
      var P = { label: p.label, hint: p.hint || '', pass: pass ? pass.cloneNode(true) : null, q: q.cloneNode(true), items: [] };
      [P.pass, P.q].forEach(function(n){ if(!n) return;
        n.removeAttribute('id'); n.querySelectorAll('[id]').forEach(function(x){ x.removeAttribute('id'); });
        n.querySelectorAll('.submit-box,.wc-box,.copy-btn,.fix-inline').forEach(function(x){ x.remove(); });
        n.querySelectorAll('input[type=radio]').forEach(function(r){ r.name = 'ex_' + cfg.id + '_' + r.name; });
        n.querySelectorAll('input[data-ans]').forEach(function(i){ i.value = ''; });
      });
      P.q.querySelectorAll('input[data-ans], .mcq[data-ans], .pick2[data-ans]').forEach(function(el){
        var ns = nums(el.getAttribute('data-q'));
        if(el.classList.contains('pick2')){
          var want = el.getAttribute('data-ans').split(',');
          ns.forEach(function(n, i){ var it = { n: n, type: 'pick', el: el, idx: i, want: want, part: pi }; items.push(it); P.items.push(it); });
        }else{
          var it2 = { n: ns[0], type: el.classList.contains('mcq') ? 'mcq' : 'text', el: el, ans: el.getAttribute('data-ans'), part: pi };
          items.push(it2); P.items.push(it2);
        }
        if(!el.getAttribute('data-qn')) el.setAttribute('data-qn', ns[0]);
      });
      P.items.sort(function(a, b){ return a.n - b.n; });
      parts.push(P);
    });
    items.sort(function(a, b){ return a.n - b.n; });
    return { parts: parts, items: items, missing: missing || !items.length };
  }
  function given(it){
    if(it.type === 'text') return it.el.value.trim();
    if(it.type === 'mcq'){ var c = it.el.querySelector('input:checked'); return c ? c.value : ''; }
    var g = Array.prototype.map.call(it.el.querySelectorAll('input:checked'), function(x){ return x.value; });
    return g.join(', ');
  }
  function answered(it){
    if(it.type === 'pick') return it.el.querySelectorAll('input:checked').length > it.idx;
    return given(it) !== '';
  }
  function gradeAll(items){
    return items.map(function(it){
      var g = given(it), ok = false, ans;
      if(it.type === 'text'){ var vs = it.ans.split('|'); ans = vs[0]; ok = !!g && vs.some(function(a){ return norm(a) === norm(g); }); }
      else if(it.type === 'mcq'){ ans = it.ans; ok = !!g && g === it.ans; }
      else{ ans = it.want.join(', '); var got = g ? g.split(', ') : []; ok = got.length > 0 && it.want.some(function(w, i){ return false; }) || (got.length > 0 && gotMatch(it, got)); }
      return { n: it.n, given: g, ans: ans, ok: ok, part: it.part };
    });
  }
  function gotMatch(it, got){
    /* câu chọn 2 đáp án: mỗi câu tính 1 điểm cho 1 đáp án đúng (không phân biệt thứ tự), như bài nộp thường */
    var right = got.filter(function(x){ return it.want.indexOf(x) >= 0; });
    return right.length > it.idx;
  }

  /* ---------- màn thi ---------- */
  var cur = null;   // phiên thi đang mở
  function closeExam(){
    if(!cur) return;
    try{ if(cur.tick) clearInterval(cur.tick); if(cur.au){ cur.au.pause(); cur.au.src = ''; } }catch(e){}
    if(cur.root && cur.root.parentNode) cur.root.parentNode.removeChild(cur.root);
    document.documentElement.style.overflow = cur.ov || '';
    cur = null; renderLanding();
  }
  function modal(html, buttons){
    var m = h('div', 'xm-modal'), b = h('div', 'xm-box', html), row = h('div', 'xm-row');
    buttons.forEach(function(x){ var btn = h('button', x.cls || '', esc(x.t)); btn.addEventListener('click', function(){ m.remove(); if(x.fn) x.fn(); }); row.appendChild(btn); });
    b.appendChild(row); m.appendChild(b); cur.root.appendChild(m); return m;
  }

  function startExam(cfg, resume){
    if(cur) return;
    var D = collect(cfg);
    if(D.missing){ alert('Chưa tải được đề này, em tải lại trang rồi thử lại nhé.'); return; }
    var listen = cfg.sk === 'l', root = h('div', 'xm ' + (listen ? 'listen' : 'read show-p'));
    cur = { cfg: cfg, D: D, root: root, part: 0, ov: document.documentElement.style.overflow, t0: Date.now(), finished: false, listen: listen };
    document.documentElement.style.overflow = 'hidden';
    var total = D.items.length;
    root.innerHTML = '<div class="xm-top"><div class="xm-brand">IELTS <b>' + (listen ? 'Listening' : 'Reading') + '</b></div><div class="xm-sub">' + esc(cfg.title) + '</div>' +
      (listen ? '<div class="xm-aud"><div class="bar"><i></i></div><span class="xm-ainfo">Chưa bắt đầu</span></div>' : '') +
      '<div><span class="xm-clock">' + (listen ? '--:--' : mmss(cfg.minutes * 60)) + '</span> <small class="xm-cl">' + (listen ? 'còn lại' : 'còn lại') + '</small></div>' +
      '<button type="button" class="go xm-submit">Nộp bài</button><button type="button" class="xm-quit">Thoát</button></div>' +
      '<div class="xm-partbar"></div>' +
      (listen ? '' : '<div class="xm-tog"><button type="button" data-v="p" class="on">Bài đọc</button><button type="button" data-v="q">Câu hỏi</button></div>') +
      '<div class="xm-main"><div class="xm-pass"></div><div class="xm-qs"></div></div><div class="xm-nav"><button type="button" class="xm-arrow xm-prev" aria-label="Phần trước">‹</button><div class="xm-parts"></div><button type="button" class="xm-arrow xm-next" aria-label="Phần sau">›</button></div>';
    document.body.appendChild(root);
    var clock = root.querySelector('.xm-clock'), partsEl = root.querySelector('.xm-parts'), passEl = root.querySelector('.xm-pass'), qsEl = root.querySelector('.xm-qs'), partbar = root.querySelector('.xm-partbar');
    if(listen) passEl.style.display = 'none';

    /* khôi phục bài đang làm (Reading) */
    var S = resume ? loadSt(cfg.id) : null;
    if(S && S.t0){ cur.t0 = S.t0; }
    function snapshot(){
      if(listen) return;
      var a = {}; D.items.forEach(function(it){ var g = given(it); if(g !== '' && !(it.type === 'pick' && it.idx)) a[it.n] = it.type === 'pick' ? g : g; });
      saveSt(cfg.id, { t0: cur.t0, a: a });
    }
    if(S && S.a){
      D.items.forEach(function(it){
        var v = S.a[it.n]; if(v == null) return;
        if(it.type === 'text') it.el.value = v;
        else if(it.type === 'mcq'){ var r = it.el.querySelector('input[value="' + String(v).replace(/"/g, '') + '"]'); if(r) r.checked = true; }
        else if(it.idx === 0){ String(v).split(', ').forEach(function(x){ var c = it.el.querySelector('input[value="' + x + '"]'); if(c) c.checked = true; }); }
      });
    }
    if(!listen && !S) snapshot();

    function palette(){
      partsEl.textContent = '';
      D.parts.forEach(function(P, pi){
        var done = P.items.filter(answered).length;
        var chip = h('button', 'xm-chip' + (pi === cur.part ? ' on' : ''), esc(P.label) + ' · ' + done + '/' + P.items.length); chip.type = 'button';
        chip.addEventListener('click', function(){ showPart(pi); });
        partsEl.appendChild(chip);
        if(pi === cur.part){
          var pal = h('div', 'xm-pal');
          P.items.forEach(function(it){
            if(it.type === 'pick' && it.idx && P.items[P.items.indexOf(it) - 1] && P.items[P.items.indexOf(it) - 1].el === it.el && false) return;
            var b = h('button', 'xm-n' + (answered(it) ? ' done' : ''), String(it.n)); b.type = 'button';
            b.addEventListener('click', function(){
              if(!listen) setView('q');
              var t = it.el; t.scrollIntoView({ block: 'center', behavior: 'smooth' });
              t.classList.add('flash'); setTimeout(function(){ t.classList.remove('flash'); }, 1200);
              var inp = it.type === 'text' ? it.el : it.el.querySelector('input'); if(inp && inp.focus) try{ inp.focus({ preventScroll: true }); }catch(e){}
            });
            pal.appendChild(b);
          });
          partsEl.appendChild(pal);
        }
      });
    }
    function setView(v){ if(listen) return; root.classList.toggle('show-p', v === 'p'); root.classList.toggle('show-q', v === 'q'); root.querySelectorAll('.xm-tog button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); }); }
    function showPart(pi, keepView){
      if(pi < 0 || pi >= D.parts.length) return;
      cur.part = pi; var P = D.parts[pi];
      passEl.textContent = ''; qsEl.textContent = '';
      if(P.pass && !listen) passEl.appendChild(P.pass);
      qsEl.appendChild(P.q);
      var first = P.items[0], last = P.items[P.items.length - 1];
      partbar.innerHTML = '<b>' + esc(P.label) + '</b>' + (listen ? 'Listen and answer questions ' : 'Read the text and answer questions ') + (first ? first.n + '–' + last.n : '') + '.';
      palette(); qsEl.scrollTop = 0; passEl.scrollTop = 0;
      if(!keepView && !listen) setView('p');
    }
    root.querySelectorAll('.xm-tog button').forEach(function(b){ b.addEventListener('click', function(){ setView(b.getAttribute('data-v')); }); });
    root.querySelector('.xm-prev').addEventListener('click', function(){ showPart(cur.part - 1); });
    root.querySelector('.xm-next').addEventListener('click', function(){ showPart(cur.part + 1); });
    function onChange(){ palette(); snapshot(); }
    root.addEventListener('input', onChange); root.addEventListener('change', onChange);
    showPart(0);

    /* nộp bài */
    function finish(auto){
      if(cur.finished) return; cur.finished = true;
      if(cur.tick){ clearInterval(cur.tick); cur.tick = null; }
      if(cur.au){ try{ cur.au.pause(); }catch(e){} }
      var secs = listen ? Math.round(cur.au ? cur.au.currentTime : 0) : Math.min(cfg.minutes * 60, Math.round((Date.now() - cur.t0) / 1000));
      var G = gradeAll(D.items), score = G.filter(function(x){ return x.ok; }).length, bd = band(cfg.sk, score);
      saveSt(cfg.id, null);
      var rec = { id: cfg.id, sk: cfg.sk, wk: cfg.wk, title: cfg.title, at: new Date().toISOString(), score: score, total: G.length, band: bd, secs: secs, auto: !!auto };
      pushHist(rec);
      var sent = 'idle';
      if(db && canW){ try{ db.collection('books/' + uid + '/exams').add(Object.assign({}, rec, { items: G })).then(function(){ var s = root.querySelector('.xm-sent'); if(s) s.textContent = '✔ Đã gửi kết quả cho thầy.'; }, function(){ var s = root.querySelector('.xm-sent'); if(s) s.textContent = 'Chưa gửi được cho thầy (mạng/quyền), kết quả vẫn lưu trên máy em.'; }); sent = 'sending'; }catch(e){} }
      renderResult(G, rec, sent);
    }
    function renderResult(G, rec, sent){
      root.querySelectorAll('.xm-modal').forEach(function(m){ m.remove(); });
      root.querySelector('.xm-top').querySelector('.xm-submit').style.display = 'none';
      root.querySelector('.xm-nav').style.display = 'none'; root.querySelector('.xm-partbar').style.display = 'none';
      var tg = root.querySelector('.xm-tog'); if(tg) tg.style.display = 'none';
      var main = root.querySelector('.xm-main'); main.textContent = '';
      var byPart = D.parts.map(function(P, pi){ var g = G.filter(function(x){ return x.part === pi; }); return P.label + ': ' + g.filter(function(x){ return x.ok; }).length + '/' + g.length; });
      var res = h('div', 'xm-res');
      res.innerHTML = '<h2 style="margin:0 0 4px">Kết quả bài thi</h2><div class="mut" style="color:#555">' + esc(cfg.title) + (rec.auto ? ' · hết giờ nên bài tự nộp' : '') + '</div>' +
        '<div class="xm-score"><div class="xm-sc"><b>' + rec.score + '/' + rec.total + '</b><span>Số câu đúng</span></div><div class="xm-sc"><b>' + rec.band.toFixed(1) + '</b><span>Band ước lượng*</span></div><div class="xm-sc"><b>' + mmss(rec.secs) + '</b><span>' + (listen ? 'Thời gian nghe' : 'Thời gian làm') + '</span></div></div>' +
        '<p>' + esc(byPart.join('  ·  ')) + '</p><p class="xm-sent" style="color:#555;font-size:14px">' + (sent === 'sending' ? 'Đang gửi kết quả cho thầy…' : 'Kết quả được lưu trên máy này.') + '</p>' +
        '<p style="color:#555;font-size:13px">*Band quy đổi theo thang IELTS Academic ' + (listen ? 'Listening' : 'Reading') + ' phổ biến, chỉ để tham khảo.</p>' +
        '<div class="xm-row" style="max-width:420px"><button type="button" class="go xm-close">Đóng</button><button type="button" class="xm-wrong">Chỉ xem câu sai</button></div>' +
        '<table class="xm-tab"><thead><tr><th>Câu</th><th>Em chọn / viết</th><th>Đáp án</th></tr></thead><tbody>' +
        G.map(function(x){ return '<tr class="' + (x.ok ? 'ok' : 'no') + '"><td>' + x.n + ' ' + (x.ok ? '✔' : '✘') + '</td><td>' + (x.given ? esc(x.given) : '<i style="color:#999">bỏ trống</i>') + '</td><td>' + esc(x.ans) + '</td></tr>'; }).join('') + '</tbody></table>';
      main.appendChild(res);
      res.querySelector('.xm-close').addEventListener('click', closeExam);
      var only = false; res.querySelector('.xm-wrong').addEventListener('click', function(){ only = !only; this.textContent = only ? 'Xem tất cả câu' : 'Chỉ xem câu sai'; res.querySelectorAll('.xm-tab tbody tr.ok').forEach(function(r){ r.style.display = only ? 'none' : ''; }); });
      root.querySelector('.xm-top .xm-quit').style.display = 'none';
      var clk = root.querySelector('.xm-clock'); clk.textContent = 'Đã nộp'; root.querySelector('.xm-cl').textContent = '';
    }
    cur.finish = finish;
    root.querySelector('.xm-submit').addEventListener('click', function(){
      var blank = D.items.filter(function(it){ return !answered(it); }).length;
      modal('<h3>Nộp bài?</h3><p>' + (blank ? 'Em còn <b>' + blank + '</b> câu chưa trả lời.' : 'Em đã trả lời hết các câu.') + ' Nộp rồi sẽ không sửa được nữa.</p>', [{ t: 'Làm tiếp', cls: '' }, { t: 'Nộp bài', cls: 'go', fn: function(){ finish(false); } }]);
    });
    root.querySelector('.xm-quit').addEventListener('click', function(){
      if(cur.finished){ closeExam(); return; }
      modal('<h3>Thoát bài thi?</h3><p>' + (listen ? 'Audio không tạm dừng được nên thoát là <b>huỷ bài thi này</b>.' : 'Bài làm được giữ lại nhưng <b>đồng hồ vẫn chạy</b>. Em có thể vào lại để làm tiếp nếu còn thời gian.') + '</p>', [{ t: 'Ở lại làm', cls: '' }, { t: 'Thoát', cls: 'bad', fn: function(){ if(listen) saveSt(cfg.id, null); closeExam(); } }]);
    });

    /* đồng hồ */
    if(!listen){
      var end = cur.t0 + cfg.minutes * 60000;
      var tick = function(){ var left = Math.round((end - Date.now()) / 1000); clock.textContent = mmss(left); clock.classList.toggle('low', left <= 300); if(left <= 0) finish(true); };
      tick(); cur.tick = setInterval(tick, 500);
    }else{
      listenFlow(cfg, D, cur, root, showPart, finish);
    }
  }

  /* ---------- Listening: audio chạy một mạch ---------- */
  function listenFlow(cfg, D, cur, root, showPart, finish){
    var clock = root.querySelector('.xm-clock'), info = root.querySelector('.xm-ainfo'), bar = root.querySelector('.xm-aud .bar i');
    var qs = root.querySelector('.xm-main'); qs.style.visibility = 'hidden';
    var au = new Audio(); au.preload = 'auto'; au.src = cfg.audio; cur.au = au;
    var started = false, REVIEW = 120, revLeft = REVIEW, phase = 'gate';
    var gate = modal('<h3>Bắt đầu nghe</h3><p>Audio chạy <b>một mạch khoảng ' + Math.round(cfg.total / 60) + ' phút</b>, <b>không tạm dừng hay tua lại được</b>, giống thi thật. Đeo tai nghe, ngồi chỗ yên tĩnh rồi bấm bắt đầu.</p><p>Hết audio em có <b>2 phút</b> kiểm tra lại đáp án, sau đó bài tự nộp.</p>', [{ t: 'Thoát', cls: '', fn: closeExam }, { t: 'Bắt đầu nghe', cls: 'go', fn: begin }]);
    gate.querySelector('.xm-row button').addEventListener('click', function(){});
    function partAt(t){ var p = 0; (cfg.starts || []).forEach(function(s, i){ if(t >= s - 0.5) p = i; }); return p; }
    function begin(){
      phase = 'play'; qs.style.visibility = ''; info.textContent = 'Đang tải audio…';
      var pr = au.play(); if(pr && pr.catch) pr.catch(function(){ info.textContent = 'Không phát được audio. Em kiểm tra mạng/âm lượng rồi thoát và vào lại nhé.'; });
      started = true;
    }
    au.addEventListener('error', function(){ if(phase === 'play') info.textContent = 'Không tải được audio. Em kiểm tra mạng rồi thoát và vào lại nhé.'; });
    au.addEventListener('playing', function(){ info.textContent = 'Đang nghe · ' + D.parts[cur.part].label; });
    au.addEventListener('timeupdate', function(){
      var d = au.duration && isFinite(au.duration) ? au.duration : cfg.total;
      bar.style.width = Math.min(100, au.currentTime / d * 100) + '%';
      clock.textContent = mmss(d - au.currentTime);
      var p = partAt(au.currentTime); if(p !== cur.lastP){ cur.lastP = p; showPart(p); }
    });
    au.addEventListener('ended', function(){
      phase = 'review'; info.textContent = 'Hết audio. Kiểm tra lại đáp án.'; root.querySelector('.xm-cl').textContent = 'để kiểm tra'; bar.style.width = '100%';
      var tk = function(){ revLeft--; clock.textContent = mmss(revLeft); clock.classList.toggle('low', revLeft <= 30); if(revLeft <= 0){ clearInterval(cur.tick); cur.tick = null; finish(true); } };
      clock.textContent = mmss(revLeft); cur.tick = setInterval(tk, 1000);
    });
  }

  /* ---------- màn chờ (tab "Thi thật") ---------- */
  var hX = document.createElement('div'); hX.id = 'practiceHostX'; hX.className = 'xml'; hX.hidden = true;
  hR.parentNode.insertBefore(hX, hR);
  var seg = document.createElement('div'); seg.className = 'xm-seg'; seg.setAttribute('role', 'tablist');
  var bExam = h('button', '', '📝 Thi thật<br><small style="font-weight:500">Đề full · đếm giờ · như thi trên máy</small>'), bPrac = h('button', 'on', '🎯 Luyện tập<br><small style="font-weight:500">Làm từng dạng bài, có giải thích</small>');
  bExam.type = bPrac.type = 'button'; seg.appendChild(bExam); seg.appendChild(bPrac);
  skillBar.parentNode.insertBefore(seg, skillBar.nextSibling);
  function place(){ if(seg.previousElementSibling !== skillBar && skillBar.parentNode) skillBar.parentNode.insertBefore(seg, skillBar.nextSibling); }
  try{ new MutationObserver(place).observe(skillBar.parentNode, { childList: true }); }catch(e){}
  var mode = 'prac';
  function skill(){ if(btnW && btnW.classList.contains('on')) return 'w'; var on = document.querySelector('.pr-sk.on'); return on && on.getAttribute('data-sk') === 'l' ? 'l' : 'r'; }
  function apply(){
    var sk = skill(), isW = sk === 'w';
    seg.hidden = isW;
    if(isW){ if(!hX.hidden) hX.hidden = true; return; }
    bExam.classList.toggle('on', mode === 'exam'); bPrac.classList.toggle('on', mode !== 'exam');
    bExam.setAttribute('aria-selected', String(mode === 'exam')); bPrac.setAttribute('aria-selected', String(mode !== 'exam'));
    if(mode === 'exam'){
      if(!hR.hidden) hR.hidden = true; if(!hL.hidden) hL.hidden = true; if(hX.hidden) hX.hidden = false;
      renderLanding();
    }else{
      if(!hX.hidden) hX.hidden = true;
      var wantR = sk === 'r'; if(hR.hidden === wantR) hR.hidden = !wantR; if(hL.hidden === !wantR) hL.hidden = wantR;
    }
  }
  var lastSk = '', lastMode = '';
  function renderLanding(){
    var sk = skill(); if(mode !== 'exam' || sk === 'w' || cur) return;
    var list = EX.filter(function(e){ return e.sk === sk; });
    var H = '<h2>📝 Thi thật ' + (sk === 'l' ? 'Listening' : 'Reading') + '</h2><p class="mut">Giao diện như thi trên máy: làm <b>cả đề một lúc</b>, có đồng hồ đếm ngược, nộp xong mới biết điểm. Không có gợi ý hay giải thích trong lúc làm.</p>';
    if(!list.length) H += '<div class="xml-card"><p>Chưa có đề thi thật cho phần này. Thầy đang cập nhật.</p></div>';
    list.forEach(function(c){
      var sv = sk === 'r' ? loadSt(c.id) : null, left = sv && sv.t0 ? Math.round((sv.t0 + c.minutes * 60000 - Date.now()) / 1000) : 0;
      var hs = hist(c.id).slice(-5).reverse();
      H += '<div class="xml-card"><h3>' + esc(c.wkLabel || ('Tuần ' + c.wk)) + ' · ' + esc(c.title) + '</h3><div class="xml-meta"><span>' + esc(c.meta1) + '</span><span>' + esc(c.meta2) + '</span><span>40 câu</span></div><p class="mut">' + esc(c.note || '') + '</p>' +
        (left > 0 ? '<p><b>Em đang làm dở bài này</b> (còn ' + mmss(left) + ').</p><button type="button" class="xml-btn" data-ex="' + c.id + '" data-r="1">Làm tiếp</button> <button type="button" class="xml-btn sec" data-ex="' + c.id + '">Làm lại từ đầu</button>' :
          '<button type="button" class="xml-btn" data-ex="' + c.id + '">Bắt đầu thi</button>') +
        (hs.length ? '<p style="margin-top:14px"><b>Các lần thi trước</b></p><table class="xml-hist"><tbody>' + hs.map(function(x){ var d = new Date(x.at); return '<tr><td>' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</td><td><b>' + x.score + '/' + x.total + '</b></td><td>Band ' + (+x.band).toFixed(1) + '</td><td>' + mmss(x.secs) + '</td></tr>'; }).join('') + '</tbody></table>' : '') + '</div>';
    });
    H += '<p class="mut">Các tuần khác sẽ được thêm dần.</p>';
    hX.innerHTML = H;
  }
  hX.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-ex]'); if(!b) return;
    var c = EX.filter(function(x){ return x.id === b.getAttribute('data-ex'); })[0]; if(!c) return;
    var resume = b.getAttribute('data-r') === '1'; if(!resume) saveSt(c.id, null);
    startExam(c, resume);
  });
  bExam.addEventListener('click', function(){ mode = 'exam'; apply(); });
  bPrac.addEventListener('click', function(){ mode = 'prac'; apply(); });
  document.querySelectorAll('.pr-sk, #prSkW').forEach(function(b){ b.addEventListener('click', function(){ setTimeout(apply, 0); setTimeout(apply, 80); }); });
  try{ [hR, hL].forEach(function(x){ new MutationObserver(function(){ if(mode === 'exam') apply(); }).observe(x, { attributes: true, attributeFilter: ['hidden'] }); }); }catch(e){}
  document.addEventListener('i8-prac-tab', function(){ setTimeout(apply, 0); });
  window.addEventListener('i8:reset', function(){ try{ Object.keys(localStorage).filter(function(k){ return k.indexOf('i8_exam_') === 0; }).forEach(function(k){ localStorage.removeItem(k); }); }catch(e){} });
  function boot(a){ uid = (a && a.myId) || 'guest'; db = a && a.db || null; canW = !!(a && a.canWrite && a.myId); if(mode === 'exam') renderLanding(); }
  if(window.CLS_AUTH && window.CLS_AUTH.then) window.CLS_AUTH.then(boot, function(){}); else boot({});
  window.I8_EXAM_OPEN = function(id){ var c = EX.filter(function(x){ return x.id === id; })[0]; if(!c || cur) return; var sv = c.sk === 'r' ? loadSt(c.id) : null, left = sv && sv.t0 ? (sv.t0 + c.minutes * 60000 - Date.now()) : 0; startExam(c, left > 0); };
  /* Lối vào ngay trong từng tuần (Weekly Roadmap): khung "Thi thật" ở đầu phần Reading / Listening */
  EX.forEach(function(c){
    if(!c.entry) return; var det = document.querySelector(c.entry); var body = det && det.querySelector('.sk-body'); if(!body || body.querySelector('.xm-entry')) return;
    var box = h('div', 'xm-entry', '<div class="xm-et"><b>📝 Thi thật</b><span>' + esc(c.title) + ' · làm cả đề một lúc, ' + (c.sk === 'l' ? 'audio chạy một mạch như thi thật' : c.minutes + ' phút đếm ngược') + ', nộp xong mới biết điểm</span></div><button type="button">Vào thi thật</button>');
    box.querySelector('button').addEventListener('click', function(){ window.I8_EXAM_OPEN(c.id); });
    body.insertBefore(box, body.firstChild);
  });
  apply();
})();
