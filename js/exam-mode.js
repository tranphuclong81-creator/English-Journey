/* Thi thật Reading / Listening — nằm trong Weekly Roadmap: mở Reading/Listening của tuần → 2 ô "📝 Thi thật" (trái) | "🎯 Luyện tập" (phải). Practice không còn tab thi thật.
   Thi thật = giao diện như thi trên máy: đề full, đếm giờ, làm một mạch, nộp xong mới biết điểm.
   Đề đăng ký qua window.I8_EXAMS (xem js/exam-w3.js); nội dung câu hỏi lấy từ chính đề của tuần đó trong trang. */
(function(){
  'use strict';
  var EX = window.I8_EXAMS = window.I8_EXAMS || [];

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
  var uid = 'guest', db = null, canW = false, owner = false;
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
  '.xm-qs{background:#fff}.xm.listen .xm-qs{flex:1 1 100%;width:100%;max-width:880px;margin:0 auto}' +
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
  '@media (max-width:820px){.xm-main{flex-direction:column}.xm-pass,.xm-qs{flex:1 1 auto;border:0;padding:14px}.xm.read .xm-pass,.xm.read .xm-qs{display:none}.xm.read.show-p .xm-pass{display:block}.xm.read.show-q .xm-qs{display:block}.xm-tog{display:flex;gap:8px;padding:8px 14px;background:#eef2f6;border-bottom:1px solid #cfd4da}.xm-tog button{flex:1;font:inherit;font-weight:800;padding:9px;border-radius:8px;border:1.5px solid #0a5a9c;background:#fff;color:#0a5a9c;cursor:pointer}.xm-tog button.on{background:#0a5a9c;color:#fff}.xm-top{padding:6px 10px}.xm-sub{display:none}.xm-n{min-width:26px;height:28px}.xm-nav{flex-wrap:nowrap;gap:8px;padding:8px 10px}.xm-parts{min-width:0;gap:6px}.xm-arrow{flex:0 0 38px;width:38px;height:44px}.xm-pal{order:9;flex:1 0 100%}.xm-chip{padding:6px 8px}.xm-qs>* table.rtable:not(.ltable){display:block;overflow-x:auto;max-width:100%}}.xm-swipe{margin:0 0 6px;font-size:14px;font-weight:700;color:#0a5a9c}';
  css += 'body:has(.xm) .hn-p{display:none!important}.xm-hm{position:absolute;z-index:6;min-width:170px;background:#fff;border:1px solid #8a949e;border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.28);padding:4px;display:flex;flex-direction:column}.xm-hm.mini{min-width:0}.xm-hm button{font:inherit;font-size:15px;font-weight:700;text-align:left;border:0;background:none;color:#1c1c1c;padding:8px 12px;border-radius:6px;cursor:pointer}.xm-hm button:hover,.xm-hm button:focus-visible{background:#fff3a8}';
  css += '.xm mark.xmh{background:#FFE14D;color:inherit;border-radius:0;padding:0;margin:0;cursor:pointer}.xm-pass,.xm-qs{-webkit-user-select:text;user-select:text}';
  css += '.xm.rv .xm-qs input:disabled{background:#f4f6f8;color:#1c1c1c;-webkit-text-fill-color:#1c1c1c;opacity:1}.xm-rvi{display:block;margin:6px 0 10px;padding:7px 10px;border-radius:8px;font-size:14px;line-height:1.45;font-weight:600}.xm-rvi.inl{display:inline-block;margin:2px 0 2px 6px;padding:2px 8px;font-size:13px;vertical-align:middle}.xm-rvi.ok{background:#e6f6ea;border:1.5px solid #1e8e3e;color:#14632a}.xm-rvi.no{background:#fdecea;border:1.5px solid #d93025;color:#8c1c14}.xm-rvi.nt{background:#eef4fb;border:1.5px solid #0a5a9c;color:#0a3c6b}.xm-rvi .key{background:#fff;border-radius:5px;padding:1px 7px;border:1px solid currentColor;font-weight:800;margin-left:4px}.xm-n.ok{background:#1e8e3e;border-color:#1e8e3e;color:#fff}.xm-n.bad{background:#d93025;border-color:#d93025;color:#fff}.xm-rvbar{flex:0 0 auto;display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:8px 14px;background:#fff7e0;border-bottom:1px solid #e8d49a;font-size:14px}.xm-rvbar button{font:inherit;font-weight:800;font-size:13px;min-width:34px;padding:4px 8px;border-radius:7px;border:1.5px solid #d93025;background:#fdecea;color:#b3261e;cursor:pointer}.xm-rvbar button.blank{border-style:dashed}.xm-rvbar .g{color:#14632a;font-weight:800}';
  var st0 = document.createElement('style'); st0.textContent = css; document.head.appendChild(st0);

  /* ---------- gom đề từ trang ---------- */
  function collect(cfg){
    var parts = [], items = [], missing = false;
    cfg.parts.forEach(function(p, pi){
      var pass, q;
      if(p.qHtml){ /* đề cho sẵn bằng HTML trong file đăng ký (vd. js/exam-w4-test1.js) */
        pass = p.passHtml ? h('div', '', p.passHtml) : null; q = h('div', '', p.qHtml);
      }else{
        var root = document.querySelector(p.root); if(!root){ missing = true; return; }
        pass = p.pass ? root.querySelector(p.pass) : null; q = p.q ? root.querySelector(p.q) : root;
      }
      if(!q){ missing = true; return; }
      var P = { label: p.label, hint: p.hint || '', pass: pass ? pass.cloneNode(true) : null, q: q.cloneNode(true), items: [] };
      [P.pass, P.q].forEach(function(n){ if(!n) return;
        n.hidden = false; n.removeAttribute('hidden'); /* phần đang bị ẩn trên trang (vd. Part 2-4 Listening) thì bản sao trong phòng thi vẫn phải hiện */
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

  function startExam(cfg, resume, rv){
    if(cur) return;
    if(cfg.openAt && Date.now() < cfg.openAt){ alert('Đề này chưa mở. Em quay lại đúng giờ thầy hẹn nhé.'); return; }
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
    if(rv){ root.classList.add('rv'); cur.finished = true; var sb0 = root.querySelector('.xm-submit'); if(sb0) sb0.style.display = 'none'; var qb0 = root.querySelector('.xm-quit'); if(qb0) qb0.textContent = 'Đóng'; root.querySelector('.xm-clock').textContent = 'Review'; var cl0 = root.querySelector('.xm-cl'); if(cl0) cl0.textContent = ''; }
    var clock = root.querySelector('.xm-clock'), partsEl = root.querySelector('.xm-parts'), passEl = root.querySelector('.xm-pass'), qsEl = root.querySelector('.xm-qs'), partbar = root.querySelector('.xm-partbar');
    if(listen) passEl.style.display = 'none';

    /* khôi phục bài đang làm (Reading) */
    var S = (resume && !rv) ? loadSt(cfg.id) : null;
    if(S && S.t0){ cur.t0 = S.t0; }
    function snapshot(){
      if(listen || rv) return;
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
    if(!listen && !S && !rv) snapshot();

    var rvMap = {};
    if(rv && rv.items) rv.items.forEach(function(x){ rvMap[x.n] = x; });
    function rvKey(it){ if(it.type === 'text') return it.ans.split('|').map(function(x){ return x.trim(); }).join(' / '); if(it.type === 'mcq') return it.ans; return it.want.join(', '); }
    function rvApply(){
      D.parts.forEach(function(P){ P.q.querySelectorAll('input').forEach(function(i){ i.disabled = true; }); });
      D.items.forEach(function(it){
        var x = rvMap[it.n], key = rvKey(it), got = x ? String(x.given || '') : null;
        if(got){
          if(it.type === 'text') it.el.value = got;
          else if(it.type === 'mcq'){ var r = it.el.querySelector('input[value="' + got.replace(/"/g, '') + '"]'); if(r) r.checked = true; }
          else if(it.idx === 0){ got.split(', ').forEach(function(v){ var c = it.el.querySelector('input[value="' + v + '"]'); if(c) c.checked = true; }); }
        }
        if(it.type === 'pick' && it.idx) return;
        var info = h('span', 'xm-rvi'), lab = it.type === 'pick' ? 'Câu ' + it.n + '–' + (it.n + 1) : '';
        if(!x){ info.classList.add('nt'); info.innerHTML = (lab ? lab + ' · ' : '') + 'Đáp án: <span class="key">' + esc(key) + '</span>'; }
        else{
          var ok = x.ok; if(it.type === 'pick'){ var nx = rvMap[it.n + 1]; ok = x.ok && (!nx || nx.ok); }
          info.classList.add(ok ? 'ok' : 'no');
          info.innerHTML = ok ? '✓ Đúng' + (lab ? ' (' + lab + ')' : '') + ' · <span class="key">' + esc(key) + '</span>' : '✗ ' + (lab ? lab + ' · ' : '') + (got ? 'Em chọn/điền: <b>' + esc(got) + '</b>' : 'Em bỏ trống') + ' · Đáp án: <span class="key">' + esc(key) + '</span>';
        }
        if(it.type === 'text') info.classList.add('inl');
        it.el.insertAdjacentElement('afterend', info);
      });
    }
    function palette(){
      partsEl.textContent = '';
      D.parts.forEach(function(P, pi){
        var done = rv && rv.items ? P.items.filter(function(it){ var x = rvMap[it.n]; return x && x.ok; }).length : P.items.filter(answered).length;
        var chip = h('button', 'xm-chip' + (pi === cur.part ? ' on' : ''), esc(P.label) + ' · ' + done + '/' + P.items.length); chip.type = 'button';
        chip.addEventListener('click', function(){ showPart(pi); });
        partsEl.appendChild(chip);
        if(pi === cur.part){
          var pal = h('div', 'xm-pal');
          P.items.forEach(function(it){
            if(it.type === 'pick' && it.idx && P.items[P.items.indexOf(it) - 1] && P.items[P.items.indexOf(it) - 1].el === it.el && false) return;
            var b = h('button', 'xm-n' + (rv ? (rvMap[it.n] ? (rvMap[it.n].ok ? ' ok' : ' bad') : '') : (answered(it) ? ' done' : '')), String(it.n)); b.type = 'button';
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
    function setView(v){ if(listen) return; root.classList.toggle('show-p', v === 'p'); root.classList.toggle('show-q', v === 'q'); root.querySelectorAll('.xm-tog button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); }); if(v === 'q') swipe(); }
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
      swipe();
    }
    /* bảng rộng hơn màn hình: nhắc em vuốt ngang */
    function swipe(){
      qsEl.querySelectorAll('.tbl-scroll, table.rtable:not(.ltable)').forEach(function(t){
        var p = t.previousElementSibling, had = p && p.className === 'xm-swipe', wide = t.scrollWidth > t.clientWidth + 4;
        if(wide && !had) t.insertAdjacentElement('beforebegin', h('p', 'xm-swipe', 'Bảng rộng, em vuốt ngang để xem hết →'));
        else if(!wide && had && t.clientWidth) p.remove();
      });
    }
    root.querySelectorAll('.xm-tog button').forEach(function(b){ b.addEventListener('click', function(){ setView(b.getAttribute('data-v')); }); });
    /* bút tô vàng trong phòng thi: bôi đen chữ trong bài/câu hỏi rồi thả chuột là tô; bấm vào chỗ đã tô để bỏ */
    var hlG = 0;
    function hlWrap(range){
      hlG++;
      var nodes = [], w = document.createTreeWalker(range.commonAncestorContainer.nodeType === 3 ? range.commonAncestorContainer.parentNode : range.commonAncestorContainer, NodeFilter.SHOW_TEXT, { acceptNode: function(t){
        if(!range.intersectsNode(t)) return NodeFilter.FILTER_REJECT;
        var p = t.parentElement; if(!p || p.closest('input,textarea,select,button,script,style')) return NodeFilter.FILTER_REJECT;
        return /\S/.test(t.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
      var n; while((n = w.nextNode())) nodes.push(n);
      nodes.forEach(function(t){
        var s0 = t === range.startContainer ? range.startOffset : 0, e0 = t === range.endContainer ? range.endOffset : t.length;
        if(e0 <= s0 || t.parentElement.closest('mark.xmh')) return;
        if(e0 < t.length) t.splitText(e0);
        var mid = s0 > 0 ? t.splitText(s0) : t;
        var m = document.createElement('mark'); m.className = 'xmh'; m.dataset.g = hlG; m.title = 'Bấm để bỏ tô';
        mid.parentNode.insertBefore(m, mid); m.appendChild(mid);
      });
    }
    function hlGo(ev){
      setTimeout(function(){
        var sel = window.getSelection(); if(!sel || sel.isCollapsed || !sel.rangeCount) return;
        var r = sel.getRangeAt(0), host = function(x){ var e = x && (x.nodeType === 1 ? x : x.parentElement); return e && e.closest('.xm-pass,.xm-qs'); };
        var h1 = host(r.startContainer), h2 = host(r.endContainer); if(!h1 || h1 !== h2) return;
        hlWrap(r); sel.removeAllRanges();
      }, 0);
    }
    /* đề từ tuần 6 (hlMenu): bôi đen rồi bấm chuột phải, hoặc bấm nút nhỏ hiện cạnh chữ, để chọn Highlight. Điện thoại vẫn tô ngay khi thả tay như các tuần trước */
    var hm = null, touchAt = 0, hmAt = 0;
    function hmOff(){ if(hm){ hm.remove(); hm = null; } }
    function hmHost(x){ var e = x && (x.nodeType === 1 ? x : x.parentElement); return e && e.closest ? e.closest('.xm-pass,.xm-qs') : null; }
    function hmRange(){ var s = window.getSelection(); if(!s || s.isCollapsed || !s.rangeCount) return null; var r = s.getRangeAt(0), a = hmHost(r.startContainer), b = hmHost(r.endContainer); if(!a && !b) return null;
      if(a !== b){ /* kéo lố ra ngoài khung: chỉ lấy phần nằm trong khung đọc hoặc khung câu hỏi */ var q = r.cloneRange(); if(a) q.setEndAfter(a.lastChild); else q.setStartBefore(b.firstChild); r = q; } return /\S/.test(r.toString()) ? r.cloneRange() : null; }
    function hmUn(g){ [].slice.call(root.querySelectorAll('mark.xmh')).forEach(function(x){ if(g != null && x.dataset.g !== g) return; var p = x.parentNode; while(x.firstChild) p.insertBefore(x.firstChild, x); p.removeChild(x); p.normalize(); }); }
    function hmShow(x, y, items, mini){
      hmOff(); hmAt = Date.now(); hm = h('div', 'xm-hm' + (mini ? ' mini' : '')); hm.setAttribute('role', 'menu');
      items.forEach(function(o){ var b = h('button', '', o.t); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.addEventListener('click', function(e){ e.stopPropagation(); hmOff(); o.f(); var s = window.getSelection(); if(s) s.removeAllRanges(); }); hm.appendChild(b); });
      hm.addEventListener('mousedown', function(e){ e.preventDefault(); e.stopPropagation(); }); hm.addEventListener('mouseup', function(e){ e.stopPropagation(); }); hm.addEventListener('contextmenu', function(e){ e.preventDefault(); e.stopPropagation(); });
      root.appendChild(hm); hm.style.left = Math.max(6, Math.min(x, root.clientWidth - hm.offsetWidth - 6)) + 'px'; hm.style.top = Math.max(6, Math.min(y, root.clientHeight - hm.offsetHeight - 6)) + 'px';
    }
    if(cfg.hlMenu){
      root.addEventListener('touchend', function(e){ touchAt = Date.now(); hlGo(e); });
      root.addEventListener('mouseup', function(e){ if(e.button || Date.now() - touchAt < 900) return; var x = e.clientX, y = e.clientY; setTimeout(function(){ var r = hmRange(); if(r && root.isConnected) hmShow(x + 8, y + 10, [{ t: '🖍 Highlight', f: function(){ hlWrap(r); } }], 1); }, 0); });
      root.addEventListener('mousedown', function(){ hmOff(); });
      root.addEventListener('contextmenu', function(e){
        if(!hmHost(e.target) || Date.now() - touchAt < 900 || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
        var r = hmRange(), m = e.target.closest('mark.xmh'), L = []; if(r) L.push({ t: '🖍 Highlight', f: function(){ hlWrap(r); } });
        if(m) L.push({ t: 'Bỏ highlight', f: function(){ hmUn(m.dataset.g); } }); if(root.querySelector('mark.xmh')) L.push({ t: 'Bỏ hết highlight', f: function(){ hmUn(null); } });
        if(!L.length) return; e.preventDefault(); hmShow(e.clientX, e.clientY, L);
      });
      root.addEventListener('scroll', function(){ if(hm && Date.now() - hmAt > 500) hmOff(); }, true); root.addEventListener('keydown', hmOff);
    }else{ root.addEventListener('mouseup', hlGo); root.addEventListener('touchend', hlGo); }
    root.addEventListener('click', function(ev){
      var m = ev.target.closest && ev.target.closest('mark.xmh');
      if(m){ ev.preventDefault(); var g = m.dataset.g; Array.prototype.slice.call(root.querySelectorAll('mark.xmh')).filter(function(x){ return x.dataset.g === g; }).forEach(function(x){ var p = x.parentNode; while(x.firstChild) p.insertBefore(x.firstChild, x); p.removeChild(x); p.normalize(); }); return; }
      var sel = window.getSelection(); if(sel && !sel.isCollapsed && ev.target.closest && ev.target.closest('label.opt')) ev.preventDefault();
    }, true);
    root.querySelector('.xm-prev').addEventListener('click', function(){ showPart(cur.part - 1); });
    root.querySelector('.xm-next').addEventListener('click', function(){ showPart(cur.part + 1); });
    function onChange(){ palette(); snapshot(); }
    root.addEventListener('input', onChange); root.addEventListener('change', onChange);
    if(rv){
      rvApply();
      var bar = h('div', 'xm-rvbar'), bad = rv.items ? D.items.filter(function(it){ var x = rvMap[it.n]; return x && !x.ok; }) : [];
      if(rv.items){
        bar.innerHTML = '<span>Kết quả: <b>' + (rv.score != null ? rv.score + '/' + rv.total : '') + '</b>' + (rv.band != null ? ' · band ' + Number(rv.band).toFixed(1) : '') + '</span>' + (bad.length ? '<span>· Câu sai, bấm để xem lại:</span>' : '<span class="g">· Em đúng hết, tuyệt vời!</span>');
        bad.forEach(function(it){ var b = h('button', rvMap[it.n].given ? '' : 'blank', String(it.n)); b.type = 'button'; b.title = rvMap[it.n].given ? 'Câu sai' : 'Câu bỏ trống';
          b.addEventListener('click', function(){ showPart(it.part, true); setView('q'); setTimeout(function(){ var t = it.el; try{ t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }catch(e){} t.classList.add('flash'); setTimeout(function(){ t.classList.remove('flash'); }, 1400); }, 30); });
          bar.appendChild(b); });
      }else{ bar.textContent = owner ? 'Chế độ xem đáp án (dành cho thầy).' : 'Bài làm lần trước chưa lưu chi tiết từng câu, nên bên dưới chỉ hiện đáp án đúng để em đối chiếu.'; }
      partbar.parentNode.insertBefore(bar, partbar.nextSibling);
    }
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
      pushHist(Object.assign({}, rec, { items: G.map(function(x){ return { n: x.n, given: x.given, ans: x.ans, ok: x.ok, part: x.part }; }) }));
      var sent = 'idle';
      if(db && canW){ try{ db.collection('books/' + uid + '/exams').add(Object.assign({}, rec, { items: G })).then(function(){ var s = root.querySelector('.xm-sent'); if(s) s.textContent = '✔ Đã gửi kết quả cho thầy.'; }, function(){ var s = root.querySelector('.xm-sent'); if(s) s.textContent = 'Chưa gửi được cho thầy (mạng/quyền), kết quả vẫn lưu trên máy em.'; }); sent = 'sending'; }catch(e){} }
      renderResult(G, rec, sent);
      try{ window.dispatchEvent(new CustomEvent('i8:exam-done', { detail: rec })); }catch(e){}
    }
    function renderResult(G, rec, sent){
      root.querySelectorAll('.xm-modal').forEach(function(m){ m.remove(); });
      root.querySelector('.xm-top').querySelector('.xm-submit').style.display = 'none';
      root.querySelector('.xm-nav').style.display = 'none'; root.querySelector('.xm-partbar').style.display = 'none';
      var tg = root.querySelector('.xm-tog'); if(tg) tg.style.display = 'none';
      var main = root.querySelector('.xm-main'); main.textContent = '';
      var byPart = D.parts.map(function(P, pi){ var g = G.filter(function(x){ return x.part === pi; }); return P.label + ': ' + g.filter(function(x){ return x.ok; }).length + '/' + g.length; });
      var wrong = G.filter(function(x){ return !x.ok; });
      var res = h('div', 'xm-res');
      res.innerHTML = '<h2 style="margin:0 0 4px">Kết quả bài thi</h2><div class="mut" style="color:#555">' + esc(cfg.title) + (rec.auto ? ' · hết giờ nên bài tự nộp' : '') + '</div>' +
        '<div class="xm-score"><div class="xm-sc"><b>' + rec.score + '/' + rec.total + '</b><span>Số câu đúng</span></div><div class="xm-sc"><b>' + rec.band.toFixed(1) + '</b><span>Band ước lượng*</span></div><div class="xm-sc"><b>' + mmss(rec.secs) + '</b><span>' + (listen ? 'Thời gian nghe' : 'Thời gian làm') + '</span></div></div>' +
        '<p>' + esc(byPart.join('  ·  ')) + '</p><p class="xm-sent" style="color:#555;font-size:14px">' + (sent === 'sending' ? 'Đang gửi kết quả cho thầy…' : 'Kết quả được lưu trên máy này.') + '</p>' +
        '<p style="color:#555;font-size:13px">*Band quy đổi theo thang IELTS Academic ' + (listen ? 'Listening' : 'Reading') + ' phổ biến, chỉ để tham khảo.</p>' +
        '<div class="xm-wrongbox">' + (wrong.length ? '<b>Câu sai (' + wrong.length + ' câu):</b><div class="xm-wl">' + wrong.map(function(x){ return '<span class="xm-wn' + (x.given ? '' : ' blank') + '">' + x.n + '</span>'; }).join('') + '</div><p style="color:#555;font-size:13px;margin:8px 0 0">Ô viền nét đứt là câu em bỏ trống. ' + (cfg.hlMenu ? 'Bấm <b>Review bài làm</b> để xem em điền gì và đáp án từng câu.' : cfg.noPrac ? 'Đáp án chi tiết không hiện ở đây, thầy sẽ chữa bài cùng em.' : 'Đáp án chi tiết không hiện ở đây: em vào <b>Luyện tập</b> của phần này để làm lại các câu sai và xem giải thích.') + '</p>' : '<b style="color:#1e8e3e">Em đúng hết các câu. Tuyệt vời!</b>') + '</div>' +
        '<div class="xm-row" style="max-width:460px"><button type="button" class="go xm-close">Đóng</button>' + (!listen ? '<button type="button" class="xm-prac xm-review">Review bài làm</button>' : '') + '' + (wrong.length && !cfg.noPrac ? '<button type="button" class="xm-prac">Vào Luyện tập làm lại</button>' : '') + '</div>';
      main.appendChild(res);
      res.querySelector('.xm-close').addEventListener('click', closeExam);
      var rb = res.querySelector('.xm-review'); if(rb) rb.addEventListener('click', function(){ var id = cfg.id; closeExam(); setTimeout(function(){ if(window.I8_EXAM_REVIEW) window.I8_EXAM_REVIEW(id); }, 60); });
      var pb = res.querySelector('.xm-prac:not(.xm-review)'); if(pb) pb.addEventListener('click', function(){ var id = cfg.id; closeExam(); setTimeout(function(){ if(window.I8_EXAM_PRACTICE) window.I8_EXAM_PRACTICE(id); }, 60); });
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
    if(rv){ /* xem lại: không có đồng hồ */ }
    else if(!listen){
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

  /* ---------- 2 ô trong Weekly Roadmap: Thi thật (trái) | Luyện tập (phải) ---------- */
  var tiles = {};
  function lastLine(c){
    var hs = hist(c.id), sv = c.sk === 'r' ? loadSt(c.id) : null, left = sv && sv.t0 ? Math.round((sv.t0 + c.minutes * 60000 - Date.now()) / 1000) : 0;
    if(left > 0) return 'Em đang làm dở (còn ' + mmss(left) + ') · bấm để làm tiếp';
    if(!hs.length) return 'Chưa thi lần nào';
    var x = hs[hs.length - 1], d = new Date(x.at);
    return 'Lần gần nhất: ' + x.score + '/' + x.total + ' câu · band ' + x.band.toFixed(1) + ' (' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ')' + (hs.length > 1 ? ' · đã thi ' + hs.length + ' lần' : '');
  }
  function renderLanding(){ Object.keys(tiles).forEach(function(id){ var c = EX.filter(function(x){ return x.id === id; })[0], t = tiles[id]; if(c && t && t.sub) t.sub.textContent = lastLine(c); }); }
  function setPrac(id, on){
    var t = tiles[id]; if(!t) return;
    t.body.classList.toggle('xm-pick', !on);
    t.tPrac.classList.toggle('on', on); t.box.classList.toggle('compact', on);
  }
  window.I8_EXAM_PRACTICE = function(id){
    var t = tiles[id]; if(!t) return;
    if(!t.det.open) t.det.open = true;
    setPrac(id, true);
    try{ t.det.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){}
  };
  window.I8_EXAM_OPEN = function(id){ var c = EX.filter(function(x){ return x.id === id; })[0]; if(!c || cur) return; var sv = c.sk === 'r' ? loadSt(c.id) : null; startExam(c, !!(sv && sv.t0)); /* bài dở dang mà đã hết giờ thì mở ra là tự nộp luôn bằng phần đã làm, không cho thi lại từ đầu */ };
  /* Review: xem lại bài đã nộp (đáp án em chọn, đúng/sai, đáp án đúng); lấy từ máy, nếu thiếu thì tìm bản đã lưu trên web */
  function hasAns(r){ return !!(r && r.items && r.items.some(function(x){ return String(x.given || '').trim(); })); }
  /* bài làm thật = bản gần nhất có em trả lời (lần vào lại bị tự nộp trắng không được che mất bài đã làm) */
  function pickRec(arr){ var good = arr.filter(hasAns); if(good.length) return good[good.length - 1]; var wi = arr.filter(function(x){ return x && x.items; }); return wi.length ? wi[wi.length - 1] : (arr.length ? arr[arr.length - 1] : null); }
  function dbExams(id, cb){
    if(!(db && uid && uid !== 'guest')){ cb(null); return; }
    try{ Promise.resolve(db.collection('books/' + uid + '/exams').get()).then(function(sn){ var arr = []; ((sn && sn.docs) || []).forEach(function(d){ var x = d.data && d.data(); if(x && x.id === id) arr.push(x); }); arr.sort(function(a, b){ return String(a.at) < String(b.at) ? -1 : 1; }); cb(arr); }, function(){ cb(null); }); }catch(e){ cb(null); }
  }
  function getRec(c, cb){
    var hs = hist(c.id).concat(guestHist(c.id)), loc = pickRec(hs);
    if(hasAns(loc)){ cb(loc); return; }
    dbExams(c.id, function(arr){ var r = arr && arr.length ? pickRec(arr) : null; cb(hasAns(r) ? r : (loc || r)); });
  }
  /* Bài đã nộp từ trước khi sửa lỗi "guest" nằm trong máy em dưới tên guest, chưa lên hệ thống: nhập lại vào tên em và lưu lên web */
  function guestHist(id){ if(uid === 'guest') return []; try{ return (JSON.parse(localStorage.getItem('i8_exam_hist_guest') || '[]') || []).filter(function(x){ return !id || x.id === id; }); }catch(e){ return []; } }
  var dbHas = {};
  function syncOld(){
    if(!(db && canW && uid && uid !== 'guest')) return;
    var local = hist().concat(guestHist()); if(!local.length) return;
    try{ Promise.resolve(db.collection('books/' + uid + '/exams').get()).then(function(sn){
      var have = {}; ((sn && sn.docs) || []).forEach(function(d){ var x = d.data && d.data(); if(x){ have[x.id + '|' + x.at] = 1; if(x.id) dbHas[x.id] = 1; } });
      var seen = {}, mine = [];
      local.forEach(function(r){ if(!r || !r.id || !r.at) return; var k = r.id + '|' + r.at; if(seen[k]) return; seen[k] = 1; mine.push(r); });
      mine.forEach(function(r){ var k = r.id + '|' + r.at; dbHas[r.id] = 1; if(have[k]) return; try{ db.collection('books/' + uid + '/exams').add(r); }catch(e){} });
      /* gộp bản guest vào lịch sử của em để nút Review thấy */
      var g = guestHist(); if(g.length){ try{ var cur0 = hist(), keys = {}; cur0.forEach(function(r){ keys[r.id + '|' + r.at] = 1; }); g.forEach(function(r){ if(!keys[r.id + '|' + r.at]) cur0.push(r); }); cur0.sort(function(a, b){ return String(a.at) < String(b.at) ? -1 : 1; }); localStorage.setItem(histKey(), JSON.stringify(cur0.slice(-40))); }catch(e){} }
    }, function(){}); }catch(e){}
  }
  window.I8_EXAM_CAN_REVIEW = function(id){ var c = EX.filter(function(x){ return x.id === id; })[0]; return !!(c && c.sk === 'r' && (owner || hist(id).length || guestHist(id).length || dbHas[id])); };
  window.I8_EXAM_REVIEW = function(id){
    var c = EX.filter(function(x){ return x.id === id; })[0]; if(!c || cur || c.sk !== 'r') return;
    getRec(c, function(rec){
      if(!rec && !owner){ alert('Chưa thấy bài đã nộp của em. Em nộp bài thi xong thì mới xem lại được nhé.'); return; }
      startExam(c, false, rec ? rec : { items: null });
    });
  };
  window.addEventListener('i8:reset', function(){ try{ Object.keys(localStorage).filter(function(k){ return k.indexOf('i8_exam_') === 0; }).forEach(function(k){ localStorage.removeItem(k); }); }catch(e){} });
  function boot(a){ owner = !!(a && a.isOwner); uid = (a && a.myId) || 'guest'; db = a && a.db || null; canW = !!(a && a.canWrite && a.myId); renderLanding(); syncOld(); EX.forEach(function(c){ if(c.sk === 'r') dbExams(c.id, function(arr){ if(arr && arr.length) dbHas[c.id] = 1; }); }); }
  /* data-spdrive.js (tạo CLS_AUTH) nạp SAU file này, nên phải đợi trang nạp xong mới biết em nào đang đăng nhập; không thì kết quả bị lưu dưới tên 'guest' và không gửi được cho thầy */
  function hookAuth(){ if(window.CLS_AUTH && window.CLS_AUTH.then){ window.CLS_AUTH.then(boot, function(){}); return true; } return false; }
  if(!hookAuth()){ boot({}); window.addEventListener('load', function(){ hookAuth(); }); }
  /* Lối vào trong từng tuần (Weekly Roadmap) */
  function mountTiles(){
    EX.forEach(function(c){
      if(!c.entry || tiles[c.id]) return; var det = document.querySelector(c.entry); var body = det && det.querySelector('.sk-body'); if(!body || body.querySelector('.xm-choose')) return;
      var lis = c.sk === 'l', nm = lis ? 'Listening' : 'Reading';
      var box = h('div', 'xm-choose');
      box.innerHTML = '<button type="button" class="xm-tile t-exam"><span class="xt-ic">📝</span><b>Thi thật</b><span class="xt-d">' + esc(c.title) + ' · ' + (lis ? 'audio chạy một mạch, không tua lại' : c.minutes + ' phút đếm ngược') + ' · nộp xong biết số câu đúng và câu sai</span><span class="xt-s"></span></button>' +
        '<button type="button" class="xm-tile t-prac"><span class="xt-ic">🎯</span><b>Luyện tập</b><span class="xt-d">Làm ' + nm + ' của tuần này từng phần, có đáp án và giải thích để sửa lại câu sai</span><span class="xt-s">Bấm để mở bài luyện tập</span></button>';
      var tExam = box.querySelector('.t-exam'), tPrac = box.querySelector('.t-prac');
      tiles[c.id] = { det: det, body: body, box: box, tPrac: tPrac, sub: tExam.querySelector('.xt-s') };
      tExam.addEventListener('click', function(){ window.I8_EXAM_OPEN(c.id); });
      tPrac.addEventListener('click', function(){ setPrac(c.id, !tPrac.classList.contains('on')); });
      body.insertBefore(box, body.firstChild);
      body.classList.add('xm-pick');
      renderLanding();
    });
  }
  var cssT = document.createElement('style'); cssT.textContent =
    '.xm-choose{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 14px}.xm-tile{display:flex;flex-direction:column;gap:6px;text-align:left;font:inherit;color:var(--ink,#2b2118);cursor:pointer;padding:16px;border-radius:16px;border:2.5px solid var(--line,#e2d6bd);background:var(--surface,#fff)}' +
    '.xm-tile .xt-ic{font-size:28px;line-height:1}.xm-tile b{font-size:20px}.xm-tile .xt-d{font-size:14px;color:var(--ink-muted,#7a6a58);line-height:1.4}.xm-tile .xt-s{font-size:13px;font-weight:700;color:#0a5a9c;margin-top:2px}' +
    '.xm-tile.t-exam{border-color:#0a5a9c;background:rgba(10,90,156,.08)}.xm-tile.t-prac{border-color:#1e8e3e;background:rgba(30,142,62,.08)}.xm-tile.t-prac .xt-s{color:#1e8e3e}.xm-tile.t-prac.on{background:#1e8e3e;color:#fff}.xm-tile.t-prac.on .xt-d,.xm-tile.t-prac.on .xt-s{color:#fff}' +
    '.xm-tile:hover{filter:brightness(.97)}.xm-choose.compact .xm-tile{padding:10px 14px;flex-direction:row;align-items:center;gap:10px}.xm-choose.compact .xt-d{display:none}.xm-choose.compact .xt-ic{font-size:20px}.xm-choose.compact b{font-size:16px}.xm-choose.compact .xt-s{margin:0 0 0 auto}' +
    '.sk-body.xm-pick>:not(.xm-choose){display:none!important}' +
    '.xm-wrongbox{margin:14px 0;padding:14px;border:2px solid #e1e5ea;border-radius:12px;background:#fafbfc}.xm-wl{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.xm-wn{min-width:40px;text-align:center;padding:6px 10px;border-radius:8px;background:#fdecea;border:2px solid #d93025;color:#b3261e;font-weight:800;font-size:16px}.xm-wn.blank{background:#fff;border-style:dashed}.xm-row button.xm-prac{background:#1e8e3e;color:#fff;border-color:#1e8e3e}' +
    '@media (max-width:640px){.xm-choose{grid-template-columns:1fr}}';
  document.head.appendChild(cssT);
  mountTiles(); window.addEventListener('load', mountTiles); document.addEventListener('DOMContentLoaded', mountTiles);
  document.addEventListener('toggle', function(e){ if(e.target && e.target.tagName === 'DETAILS'){ mountTiles(); renderLanding(); } }, true);
})();
