
/* ---------- Listening 3 bước: Làm bài → Tự sửa → Phân tích lỗi (kèm bài nghe từng Part) ----------
   Chỉ sắp xếp lại giao diện. Audio, câu hỏi, chấm điểm, lưu bài, transcript và lịch sử
   vẫn do js_listen / js_ltrans / js_submit / js_evidence xử lý như cũ. */
(function(){
  var TAGS = function(){ return window.I8_WHY_TAGS || ['Không nghe ra', 'Sai chính tả', 'Bị bẫy', 'Thiếu s / số ít-nhiều', 'Không theo kịp', 'Khác']; };
  var STEPS = [['Làm bài', 'Nghe và trả lời 40 câu'], ['Tự sửa', 'Nghe lại từng câu sai'], ['Phân tích lỗi', 'Đối chiếu bài nghe, ghi vì sao sai']];
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function mmss(t){ t = Math.max(0, Math.round(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
  function when(iso){ var d = new Date(iso); if(isNaN(d)) return ''; var p = function(n){ return String(n).padStart(2, '0'); }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + ' lúc ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function norm(t){ return String(t || '').toLowerCase().trim().replace(/\s+/g, ' '); }
  function keyOf(q){ var m = /(\d+(?:[–-]\d+)?)/.exec(String(q || '')); return m ? m[1] : ''; }
  function ls(k, v){ try{ if(v === undefined){ return JSON.parse(localStorage.getItem(k) || 'null'); } localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } }

  document.querySelectorAll('section.ls-test').forEach(function(sec){
    var box = sec.querySelector('.submit-box'); if(!box || box.dataset.fix !== '1') return;
    var SECTION = box.dataset.section, SID = sec.id, scope = document.getElementById(box.dataset.scopes.split(',')[0]);
    var host = sec.querySelector('.ls-host'), wrap = sec.querySelector('.ls-wrap'), ltw = sec.querySelector('.lt-wrap'), ltl = sec.querySelector('.lt-locked');
    var hist = box.querySelector('.sb-hist');
    sec.classList.add('lflow');

    /* ---- dựng khung 4 bước, dời các phần có sẵn vào đúng bước ---- */
    var nav = el('ol', 'lf-nav'); nav.setAttribute('aria-label', 'Các bước làm bài Listening');
    var steps = [], navs = [];
    STEPS.forEach(function(s, i){
      var li = el('li', 'lf-ni'); var b = el('button', 'lf-nb'); b.type = 'button';
      b.appendChild(el('span', 'lf-dot', String(i + 1))); var t = el('span', 'lf-nt'); t.appendChild(el('b', null, s[0])); t.appendChild(el('small', null, s[1])); b.appendChild(t);
      li.appendChild(b); nav.appendChild(li); navs.push(b);
      var st = el('div', 'lf-step'); st.dataset.s = String(i + 1);
      var hd = el('button', 'lf-sh'); hd.type = 'button';
      hd.appendChild(el('span', 'lf-dot', String(i + 1)));
      var ht = el('span', 'lf-sht'); ht.appendChild(el('b', null, 'Bước ' + (i + 1) + ' · ' + s[0])); ht.appendChild(el('span', 'lf-sum')); hd.appendChild(ht);
      hd.appendChild(el('span', 'lf-act'));
      hd.addEventListener('click', function(){ open(i + 1, true); });
      var bd = el('div', 'lf-sb');
      st.appendChild(hd); st.appendChild(bd); steps.push({ root: st, head: hd, body: bd, sum: ht.querySelector('.lf-sum'), act: hd.querySelector('.lf-act') });
    });
    var h3 = sec.querySelector('.sec-h');
    /* thanh trên: Part 1 · 2 · 3 · 4 — bấm Part nào hiện đề Part đó; audio tới Part nào tự chuyển */
    var pbar = el('div', 'lf-ptop'); pbar.setAttribute('role', 'tablist'); pbar.setAttribute('aria-label', 'Chọn Part');
    var lparts = [].slice.call(scope.querySelectorAll('.lpart')), pbtn = [], curP = 1;
    function showP(n){
      curP = n;
      lparts.forEach(function(x){ x.hidden = +x.dataset.part !== n; });
      pbtn.forEach(function(b, i){ var on = i + 1 === n; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    }
    lparts.forEach(function(x){
      var n = +x.dataset.part, b = el('button', 'lf-pt'); b.type = 'button'; b.setAttribute('role', 'tab');
      var qs = x.querySelector('.lp-q');
      b.appendChild(el('b', null, 'Part ' + n)); b.appendChild(el('small', null, qs ? qs.textContent.replace('Questions', 'Câu') : ''));
      b.addEventListener('click', function(){ showP(n); try{ var r = pbar.getBoundingClientRect(); if(r.top < 0) pbar.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){} });
      pbar.appendChild(b); pbtn.push(b);
    });
    sec.addEventListener('i8:lpart', function(ev){ var n = +(ev.detail || 0); if(n && n !== curP) showP(n); });
    var holder = el('div', 'lf-steps'); h3.insertAdjacentElement('afterend', holder);
    steps.forEach(function(s){ holder.appendChild(s.root); });
    /* Tự sửa / Phân tích lỗi: 2 nút gọn, nộp bài xong mới hiện, bấm vào mới mở */
    var tools = el('div', 'lf-tools'); tools.hidden = true;
    var tbtn = [2, 3].map(function(n){
      var b = el('button', 'lf-tb'); b.type = 'button';
      b.appendChild(el('span', 'lf-ti', n === 2 ? '✎' : '🔍'));
      var t = el('span', 'lf-tt'); t.appendChild(el('b', null, STEPS[n - 1][0])); t.appendChild(el('small')); b.appendChild(t);
      b.appendChild(el('span', 'lf-ta2'));
      b.addEventListener('click', function(){ if(view === n){ view = 0; force = true; paint(); } else open(n, true); });
      tools.appendChild(b); return b;
    });
    steps[0].root.insertAdjacentElement('afterend', tools);
    showP(1);
    steps[0].body.appendChild(pbar); steps[0].body.appendChild(host); steps[0].body.appendChild(wrap); steps[0].body.appendChild(box);
    if(ltl) ltl.remove();
    var hd2 = el('details', 'lf-hist'); var hs = el('summary', null, 'Kết quả gần nhất'); hd2.appendChild(hs);
    if(hist){ hd2.appendChild(hist); box._hist = hd2; }
    holder.insertAdjacentElement('afterend', hd2);
    var s2 = el('div', 'lf2'), s4 = el('div', 'lf4');
    steps[1].body.appendChild(s2); steps[2].body.appendChild(s4);
    var tcol = el('div', 'lf-tcol'); if(ltw) tcol.appendChild(ltw);
    var park = el('div', 'lf-park'); park.hidden = true; park.appendChild(tcol); sec.appendChild(park); // bài nghe luôn nằm trong trang (để tô đáp án, tính đoạn nghe lại)

    /* ---- trạng thái ---- */
    var lastSig = '', force = false, msg4 = '';
    var info = null, view = 0, viewed = false, state = { avail: [1], done: [], active: 1 };
    function attWrong(att){ return (Array.isArray(att.items) ? att.items : []).filter(function(x){ return x && !x.ok; }); }
    function stillWrong(att){
      var f2 = {}; (Array.isArray(att.items2) ? att.items2 : []).forEach(function(y){ if(y && y.q) f2[y.q] = y; });
      return attWrong(att).filter(function(x){ return !(f2[x.q] && f2[x.q].ok); }).map(function(x){ return { q: x.q, given: x.given, ans: x.ans, given2: f2[x.q] ? f2[x.q].given : null }; });
    }
    function prog(att){ return (att && ls('i8-lf-' + SECTION + '-' + att._id)) || {}; }
    function setProg(att, k){ if(!att) return; var p = prog(att); p[k] = 1; ls('i8-lf-' + SECTION + '-' + att._id, p); }
    function whyDone(att, rem){ var w = att.why || {}; return rem.length > 0 && rem.every(function(x){ return /^\[[^\]]+\]/.test(String(w[x.q] || '')); }); }
    function compute(){
      info = window.I8_LATT ? window.I8_LATT(SECTION) : null;
      var att = info && !info.redo ? info.att : null, s = { avail: [1], done: [], active: 1 };
      if(info && info.owner && !att){ s.avail = [1, 2, 3]; s.active = 1; state = s; return; }
      if(att){
        var wrong = attWrong(att), fixed = !wrong.length || !!att.fixAt, rem = fixed ? stillWrong(att) : [], p = prog(att);
        s.done.push(1); s.avail.push(2);
        if(fixed){ s.done.push(2); s.avail.push(3); if(!rem.length || whyDone(att, rem)) s.done.push(3); s.active = 3; }
        else s.active = 2;
      }
      state = s;
    }
    function open(n, user){
      if(state.avail.indexOf(n) < 0) return;
      view = n; viewed = !!user; force = true; paint();
      if(user){ try{ steps[n - 1].root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){} }
    }
    function paint(){
      var cur = view;
      steps.forEach(function(s, i){
        var n = i + 1, av = state.avail.indexOf(n) >= 0, dn = state.done.indexOf(n) >= 0, on = n === 1 || n === cur;
        s.root.className = 'lf-step' + (on ? ' on' : '') + (dn ? ' done' : '') + (!av ? ' locked' : '');
        s.root.hidden = !on; s.body.hidden = !on;
      });
      tools.hidden = state.avail.indexOf(2) < 0;
      tbtn.forEach(function(b, i){
        var n = i + 2, av = state.avail.indexOf(n) >= 0, dn = state.done.indexOf(n) >= 0, on = n === cur;
        b.disabled = !av; b.className = 'lf-tb' + (on ? ' on' : '') + (dn ? ' done' : '') + (!av ? ' locked' : '') + (av && !dn && !on && state.active === n ? ' next' : '');
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
        b.querySelector('.lf-ta2').textContent = !av ? '🔒' : on ? 'Ẩn ▴' : dn ? 'Xem lại ▾' : 'Mở ▾';
      });
      summaries();
      tbtn[0].querySelector('small').textContent = steps[1].sum.textContent;
      tbtn[1].querySelector('small').textContent = steps[2].sum.textContent;
      var att = info && info.att, sig = cur + '|' + (info && info.redo ? 'r' : '') + '|' + (att ? att._id + '|' + att.fixAt + '|' + JSON.stringify(att.why || {}) : '-');
      if(sig === lastSig && !force) return; lastSig = sig; force = false;
      if(cur === 2) draw2(); if(cur === 3) draw4();
    }
    function summaries(){
      var att = info && !info.redo ? info.att : null;
      steps[0].sum.textContent = info && info.redo ? 'Em đang làm lại bài' : att ? 'Lần 1: ' + att.score + '/' + att.total + ' · làm ' + when(att.at) : 'Nghe liền một mạch như thi thật, xong thì chấm điểm';
      if(!att){ steps[1].sum.textContent = 'Mở sau khi chấm điểm'; steps[2].sum.textContent = 'Mở sau khi tự sửa'; return; }
      var wrong = attWrong(att);
      steps[1].sum.textContent = !wrong.length ? 'Không có câu sai 🎉' : att.fixAt ? 'Tự sửa: ' + att.score + ' → ' + (att.score2 != null ? att.score2 : att.score) + '/' + att.total : groups(att).length + ' câu sai cần nghe lại';
      var rem = att.fixAt || !wrong.length ? stillWrong(att) : [];
      var tagged = rem.filter(function(x){ return /^\[[^\]]+\]/.test(String((att.why || {})[x.q] || '')); }).length;
      steps[2].sum.textContent = att.fixAt || !wrong.length ? (rem.length ? rem.length + ' câu vẫn sai sau khi tự sửa · ' + tagged + ' câu đã ghi lý do' : 'Không còn câu sai') : 'Mở sau khi tự sửa';
    }

    /* ---- bước 2: tự sửa từng câu ---- */
    var cur2 = 0, heard = {};
    function span(key){
      var refs = window.I8_EVIDENCE_REFS ? window.I8_EVIDENCE_REFS(SID, key) : [], t0 = Infinity, t1 = -Infinity;
      refs.forEach(function(lab){ sec.querySelectorAll('.lt p').forEach(function(p){ var l = p.querySelector('.para'); if(l && l.textContent.trim() === lab){ t0 = Math.min(t0, +p.dataset.t0); t1 = Math.max(t1, +p.dataset.t1); } }); });
      return isFinite(t0) ? [Math.max(0, t0 - 15), t1 + 3] : null;
    }
    function target(key){ return scope ? scope.querySelector('[data-q="Câu ' + key + '"]') : null; }
    function answerNow(key){
      var t = target(key); if(!t) return '';
      if(t.matches('input')) return t.value.trim();
      return Array.prototype.map.call(t.querySelectorAll('input:checked'), function(x){ return x.value; }).join(', ');
    }
    function groups(att){
      var out = [], seen = {};
      attWrong(att).forEach(function(x){ var k = keyOf(x.q); if(!k || seen[k]) return; seen[k] = 1; out.push({ key: k, given: x.given || '' }); });
      return out;
    }
    function context(t){
      var wrap = el('div', 'lf-ctx'), lp = t.closest('.lpart');
      if(lp){
        var ins = Array.prototype.filter.call(lp.querySelectorAll('.instr'), function(x){ return x.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING; });
        var head = el('div', 'lf-ctx-k', 'Part ' + lp.dataset.part); if(ins.length) head.appendChild(el('span', null, ' · ' + ins[ins.length - 1].textContent.trim()));
        wrap.appendChild(head);
      }
      return wrap;
    }
    function questionCard(g){
      var t = target(g.key), card = el('div', 'lf-q');
      if(!t){ card.appendChild(el('p', 'lf-muted', 'Không tìm thấy câu này trong đề.')); return card; }
      card.appendChild(context(t));
      var r = span(g.key);
      if(t.matches('input')){
        var c = t.closest('li') || t.closest('td') || t.closest('p') || t.parentNode, line = el('div', 'lf-stem');
        if(c.matches('td')){ var tr = c.closest('tr'), th = tr && tr.querySelector('th'), idx = Array.prototype.indexOf.call(tr.children, c), hth = c.closest('table').querySelectorAll('thead th')[idx];
          if(th || hth) line.appendChild(el('div', 'lf-stem-k', [th ? th.textContent.trim() : '', hth ? hth.textContent.trim() : ''].filter(Boolean).join(' · '))); }
        if(c.matches('li')){ // dòng dẫn phía trên danh sách (vd: "This can give the carer:")
          var lead = [], ul = c.parentElement, pv = ul && ul.previousElementSibling, pl = ul && ul.parentElement;
          if(pl && pl.matches('li')){ var t0 = ''; pl.childNodes.forEach(function(n){ if(n.nodeType === 3 || (n.nodeType === 1 && !n.matches('ul'))) t0 += n.textContent; }); if(t0.trim()) lead.push(t0.trim()); pv = pl.parentElement && pl.parentElement.previousElementSibling; }
          if(pv && /^(P|H4|H5)$/.test(pv.tagName) && !pv.querySelector('input')) lead.unshift(pv.textContent.trim());
          if(lead.length) line.appendChild(el('div', 'lf-stem-k', lead.join(' › ')));
        }
        var cl = c.cloneNode(true); cl.querySelectorAll('ul').forEach(function(u){ if(!u.querySelector('[data-q="Câu ' + g.key + '"]')) u.remove(); });
        cl.querySelectorAll('.qbox, .fix-inline').forEach(function(x){ x.remove(); });
        var px = el('input', 'lf-in'); px.type = 'text'; px.autocomplete = 'off'; px.spellcheck = false; px.value = t.value; px.setAttribute('aria-label', 'Sửa câu ' + g.key);
        cl.querySelectorAll('input').forEach(function(x){ if(x.dataset.q === 'Câu ' + g.key) x.replaceWith(px); else x.replaceWith(el('span', 'lf-blank', '______')); });
        var body = el('div', 'lf-stem-t'); while(cl.firstChild) body.appendChild(cl.firstChild); line.appendChild(body); card.appendChild(line);
        px.addEventListener('input', function(){ t.value = px.value; t.dispatchEvent(new Event('input', { bubbles: true })); mark(); });
      } else {
        var stem = t.querySelector('.q'), sline = el('div', 'lf-stem');
        if(stem){ var sc = stem.cloneNode(true); sc.querySelectorAll('.qbox, .fix-inline').forEach(function(x){ x.remove(); }); sline.appendChild(el('div', 'lf-stem-t', sc.textContent.trim())); }
        card.appendChild(sline);
        var opts = el('div', 'lf-opts'), multi = t.classList.contains('pick2');
        t.querySelectorAll('label.opt').forEach(function(lb){
          var src = lb.querySelector('input'), o = el('label', 'lf-opt'), inp = el('input'); inp.type = multi ? 'checkbox' : 'radio'; inp.name = 'lf-' + SID + '-' + g.key; inp.value = src.value; inp.checked = src.checked;
          o.appendChild(inp); o.appendChild(el('b', null, src.value)); o.appendChild(el('span', null, lb.textContent.replace(/^\s*[A-E]\s*/, '').trim())); opts.appendChild(o);
          inp.addEventListener('change', function(){
            if(!multi) t.querySelectorAll('input').forEach(function(x){ x.checked = x.value === inp.value; });
            else src.checked = inp.checked;
            src.dispatchEvent(new Event('change', { bubbles: true })); src.dispatchEvent(new Event('input', { bubbles: true })); mark();
          });
        });
        card.appendChild(opts);
        if(multi) card.appendChild(el('p', 'lf-muted', 'Chọn đúng 2 đáp án.'));
      }
      var row = el('div', 'lf-qrow');
      var was = el('div', 'lf-was'); was.appendChild(el('span', null, 'Lần 1 em trả lời: ')); was.appendChild(el('b', null, g.given || '(bỏ trống)')); row.appendChild(was);
      if(r){
        var pb = el('button', 'lf-play', '▶ Nghe lại đoạn có đáp án (' + mmss(r[0]) + '–' + mmss(r[1]) + ')'); pb.type = 'button';
        pb.addEventListener('click', function(){ heard[g.key] = 1; if(window.I8_LPLAY) window.I8_LPLAY(r[0], r[1], pb, SID); nav2(); });
        row.appendChild(pb);
      }
      card.appendChild(row);
      function mark(){ nav2(); summary2(); }
      return card;
    }
    var nav2, summary2;
    function draw2(){
      s2.textContent = '';
      var att = info && info.att;
      if(!att || info.redo){ s2.appendChild(el('p', 'lf-muted', 'Phần này mở sau khi em chấm điểm.')); return; }
      var gs = groups(att);
      var top = el('div', 'lf-score');
      top.appendChild(el('div', 'lf-big', att.score + '/' + att.total));
      var tt = el('div'); tt.appendChild(el('b', null, att.fixAt ? 'Điểm lần 1 · đã tự sửa xong' : 'Điểm lần 1'));
      tt.appendChild(el('p', null, !gs.length ? 'Em không sai câu nào, tuyệt vời!' : att.fixAt ? 'Lần 2 em được ' + (att.score2 != null ? att.score2 : att.score) + '/' + att.total + '. Đáp án và bài nghe ở phần Phân tích lỗi.' : 'Nghe lại từng câu sai rồi sửa. Chưa xem đáp án đâu nhé, tự nghe ra mới nhớ lâu!'));
      top.appendChild(tt); s2.appendChild(top);
      if(!gs.length || att.fixAt){ var nx = el('button', 'lf-next', 'Sang Phân tích lỗi →'); nx.type = 'button'; nx.addEventListener('click', function(){ open(3, true); }); s2.appendChild(nx); return; }
      if(cur2 >= gs.length) cur2 = 0;
      var chips = el('div', 'lf-chips'); s2.appendChild(chips);
      var stage = el('div', 'lf-stage'); s2.appendChild(stage);
      var foot = el('div', 'lf-foot'); s2.appendChild(foot);
      var sum = el('div', 'lf-fixsum'); s2.appendChild(sum);
      var row = el('div', 'lf-go'), go = el('button', 'submit-btn', 'Chấm lần 2'), st = el('span', 'sb-status'); go.type = 'button';
      row.appendChild(go); row.appendChild(st); s2.appendChild(row);
      function changed(g){ return norm(answerNow(g.key)) !== norm(g.given); }
      nav2 = function(){
        chips.textContent = '';
        gs.forEach(function(g, i){ var c = el('button', 'lf-chip' + (i === cur2 ? ' on' : '') + (changed(g) ? ' fixed' : '') + (heard[g.key] ? ' heard' : ''), g.key); c.type = 'button';
          c.title = changed(g) ? 'Đã sửa' : 'Chưa sửa'; c.addEventListener('click', function(){ cur2 = i; show(); }); chips.appendChild(c); });
      };
      summary2 = function(){
        var f = gs.filter(changed), n = gs.length - f.length;
        sum.textContent = '';
        sum.appendChild(el('span', 'lf-pill ok', '✎ Đã sửa ' + f.length));
        var left = gs.filter(function(g){ return !changed(g); }).map(function(g){ return g.key; });
        sum.appendChild(el('span', 'lf-pill', 'Chưa sửa ' + n + (n ? ': câu ' + left.slice(0, 8).join(', ') + (left.length > 8 ? '…' : '') : '')));
      };
      function show(){
        stage.textContent = ''; var g = gs[cur2];
        stage.appendChild(el('div', 'lf-qh', 'Câu ' + g.key + ' · ' + (cur2 + 1) + '/' + gs.length));
        stage.appendChild(questionCard(g));
        foot.textContent = '';
        var pv = el('button', 'lf-btn ghost', '← Câu trước'); pv.type = 'button'; pv.disabled = cur2 === 0; pv.addEventListener('click', function(){ cur2--; show(); });
        var nx = el('button', 'lf-btn', cur2 === gs.length - 1 ? 'Xong, xem tổng kết ↓' : 'Câu sau →'); nx.type = 'button';
        nx.addEventListener('click', function(){ if(cur2 < gs.length - 1){ cur2++; show(); } else { try{ row.scrollIntoView({ behavior: 'smooth', block: 'center' }); }catch(e){} } });
        foot.appendChild(pv); foot.appendChild(nx);
        nav2(); summary2();
        var inp = stage.querySelector('.lf-in'); if(inp && viewed) setTimeout(function(){ try{ inp.focus({ preventScroll: true }); }catch(e){} }, 30);
      }
      go.addEventListener('click', function(){
        var left = gs.filter(function(g){ return !changed(g); }).length;
        if(left && go.dataset.c !== '1'){ go.dataset.c = '1'; go.textContent = 'Vẫn chấm lần 2'; st.textContent = 'Còn ' + left + ' câu em chưa sửa. Sửa tiếp, hoặc bấm lần nữa để chấm luôn.'; st.className = 'sb-status warn'; return; }
        go.disabled = true; st.textContent = 'Đang chấm…'; st.className = 'sb-status';
        (window.I8_FIX2 ? window.I8_FIX2(SECTION) : Promise.reject()).then(function(){ view = 3; }, function(){ go.disabled = false; st.textContent = 'Chưa chấm được, em thử lại nhé.'; st.className = 'sb-status warn'; });
      });
      show();
    }

    /* ---- bước 3: transcript theo Part và từng đoạn ---- */
    var built3 = false, f3 = 'bad', reveal = false;
    function build3(){
      if(built3 || !ltw) return; built3 = true;
      var pass = ltw.querySelector('.passage.lt'), h = ltw.querySelector('.lt-h'); if(h) h.remove();
      var kids = Array.prototype.slice.call(pass.children), grp = null;
      kids.forEach(function(k){
        if(k.classList.contains('lt-part')){
          grp = el('div', 'lt-grp'); var hh = el('div', 'lt-gh'); hh.appendChild(el('b', null, k.textContent.trim())); hh.appendChild(el('span', 'lt-gc')); grp.appendChild(hh);
          pass.insertBefore(grp, k); k.remove(); grp._list = el('div', 'lt-segs'); grp.appendChild(grp._list); return;
        }
        if(k.matches('p') && grp){
          grp._list.appendChild(k); k.classList.add('lt-seg');
          if(!k.classList.contains('lt-gap')){
            var b = el('button', 'lt-play'); b.type = 'button'; b.setAttribute('aria-label', 'Nghe lại đoạn ' + (k.querySelector('.para') || {}).textContent); k.insertBefore(b, k.firstChild);
            var tm = el('span', 'lt-tm', mmss(+k.dataset.t0)); var lab = k.querySelector('.para'); if(lab) lab.insertAdjacentElement('afterend', tm);
          }
        }
      });
    }
    var p3 = 0;
    function partOf(key){ var n = parseInt(key, 10); return n ? Math.min(4, Math.ceil(n / 10)) : 0; }
    function apply3(){
      if(!ltw) return;
      ltw.classList.add('lf-reveal');
      ltw.querySelectorAll('.lt-grp').forEach(function(g, gi){
        var mine = gi + 1 === p3;
        g.hidden = !mine; if(!mine) return;
        g.querySelectorAll('.lt-seg').forEach(function(p){
          var ks = []; p.querySelectorAll('mark.ev').forEach(function(m){ if(ks.indexOf(m.dataset.q) < 0) ks.push(m.dataset.q); });
          var tag = p.querySelector('.lt-qs'); if(tag) tag.remove();
          if(ks.length){ tag = el('span', 'lt-qs', 'Câu ' + ks.join(', ')); var lab = p.querySelector('.lt-tm') || p.querySelector('.para'); if(lab) lab.insertAdjacentElement('afterend', tag); }
          p.classList.toggle('lt-bad', !!ks.length);
          p.hidden = f3 === 'bad' && !ks.length && !!ltw.querySelector('.lt-grp:not([hidden]) mark.ev');
        });
      });
    }
    function goSeg(k){
      var m = ltw && ltw.querySelector('mark.ev[data-q="' + k + '"]'), pp = m && m.closest('.lt-seg'); if(!pp) return;
      try{ pp.scrollIntoView({ behavior: 'smooth', block: 'center' }); }catch(e){}
      pp.classList.remove('lt-flash'); void pp.offsetWidth; pp.classList.add('lt-flash');
    }

    /* ---- bước 4: phân tích lỗi ---- */
    var draft4 = {};
    function partPaper(n, remKeys){
      var col = el('div', 'lf-dcol'), src = scope && scope.querySelector('.lpart[data-part="' + n + '"]');
      col.appendChild(el('div', 'lf-colh', 'Đề Part ' + n));
      if(!src){ col.appendChild(el('p', 'lf-muted', 'Không tìm thấy đề.')); return col; }
      var c = src.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('hidden'); c.hidden = false; c.classList.remove('now');
      c.querySelectorAll('[id]').forEach(function(x){ x.removeAttribute('id'); });
      c.querySelectorAll('.fix-inline').forEach(function(x){ x.remove(); });
      var a = src.querySelectorAll('input'), b = c.querySelectorAll('input');
      b.forEach(function(x, i){ if(x.name) x.name = 'lfc-' + SID + '-' + x.name; });
      b.forEach(function(x, i){ var o = a[i]; if(!o) return; if(x.type === 'radio' || x.type === 'checkbox') x.checked = o.checked; else x.value = o.value; x.disabled = true; x.tabIndex = -1; });
      c.querySelectorAll('[data-q]').forEach(function(q){ var k = keyOf(q.dataset.q); if(remKeys.indexOf(k) >= 0){ q.classList.add('lf-still'); q.title = 'Câu ' + k + ': bấm để xem chỗ có đáp án trong bài nghe'; } });
      c.addEventListener('click', function(e){ var q = e.target.closest('[data-q]'); if(q) goSeg(keyOf(q.dataset.q)); });
      var w = el('div', 'lf-paper'); w.appendChild(c); col.appendChild(w);
      return col;
    }
    function draw4(){
      build3(); park.appendChild(tcol); s4.textContent = '';
      var att = info && info.att;
      var rem = att && !info.redo ? stillWrong(att) : [];
      if(!att || info.redo){
        if(info && info.owner){ p3 = p3 || 1; s4.appendChild(partTabs({ 1: [], 2: [], 3: [], 4: [] }, false)); s4.appendChild(pair([])); setTimeout(apply3, 0); return; }
        s4.appendChild(el('p', 'lf-muted', 'Phần này mở sau khi em tự sửa xong.')); return;
      }
      var byPart = { 1: [], 2: [], 3: [], 4: [] };
      rem.forEach(function(x){ var pn = partOf(keyOf(x.q)); if(pn) byPart[pn].push(x); });
      if(!p3 || (!byPart[p3].length && rem.length)) p3 = [1, 2, 3, 4].filter(function(n){ return byPart[n].length; })[0] || p3 || 1;
      var why = att.why || {}, cur = {};
      rem.forEach(function(x){ var v = draft4[att._id + x.q] != null ? draft4[att._id + x.q] : String(why[x.q] || ''); var m = /^\[([^\]]+)\]\s*/.exec(v); cur[x.q] = { tag: m ? m[1] : '', note: m ? v.slice(m[0].length) : v }; });
      if(!rem.length){
        var ok = el('div', 'lf-score'); ok.appendChild(el('b', null, 'Sau khi tự sửa, em không còn câu sai nào. Giỏi lắm! 🎉')); s4.appendChild(ok);
        s4.appendChild(partTabs(byPart, false)); s4.appendChild(pair([])); setTimeout(apply3, 0); return;
      }
      s4.appendChild(el('p', 'lf-lead', 'Đây là những câu em đã nghe lại khi Tự sửa mà vẫn chưa làm được. Chọn Part để xem đề và bài nghe của Part đó, đối chiếu rồi ghi vì sao em sai ở bên dưới.'));
      var sumBox = el('div', 'lf-esum');
      s4.appendChild(partTabs(byPart, true));
      s4.appendChild(pair(byPart[p3].map(function(x){ return keyOf(x.q); })));
      var list = el('div', 'lf-elist'); s4.appendChild(list);
      if(byPart[p3].length) list.appendChild(el('div', 'lf-colh lf-colh2', 'Vì sao em sai? · Part ' + p3));
      s4.appendChild(sumBox);
      function stash(q){ var c = cur[q]; draft4[att._id + q] = (c.tag ? '[' + c.tag + '] ' : '') + c.note; }
      function drawSum(){
        sumBox.textContent = ''; var cnt = {}, n = 0;
        rem.forEach(function(x){ var t = cur[x.q].tag; if(t){ cnt[t] = (cnt[t] || 0) + 1; n++; } });
        var h = el('div', 'lf-esh'); h.appendChild(el('b', null, 'Tổng hợp lỗi')); h.appendChild(el('span', null, n + '/' + rem.length + ' câu đã chọn lý do')); sumBox.appendChild(h);
        var max = 0; TAGS().forEach(function(t){ max = Math.max(max, cnt[t] || 0); });
        TAGS().forEach(function(t){
          var r = el('div', 'lf-ebar' + (cnt[t] ? '' : ' zero')); r.appendChild(el('span', 'lf-ek', t));
          var b = el('span', 'lf-eb'); var f = el('i'); f.style.width = (max ? (cnt[t] || 0) / max * 100 : 0) + '%'; b.appendChild(f); r.appendChild(b);
          r.appendChild(el('span', 'lf-en', String(cnt[t] || 0))); sumBox.appendChild(r);
        });
        var tb = s4.querySelectorAll('.lf-ptab');
        [1, 2, 3, 4].forEach(function(pn){ var left = byPart[pn].filter(function(x){ return !cur[x.q].tag; }).length, sp = tb[pn - 1] && tb[pn - 1].querySelector('span');
          if(sp && byPart[pn].length) sp.textContent = left ? left + '/' + byPart[pn].length + ' câu chưa ghi' : '✓ đã ghi đủ'; });
      }
      if(!byPart[p3].length) list.appendChild(el('p', 'lf-muted', 'Part ' + p3 + ' em không còn câu sai. Chọn Part khác ở trên để ghi lý do nhé.'));
      byPart[p3].forEach(function(x){
        var c = el('div', 'lf-e'), k = keyOf(x.q);
        var hd = el('div', 'lf-eh'); hd.appendChild(el('b', null, x.q));
        var r = span(k); if(r){ var pb = el('button', 'lf-play sm', '▶ ' + mmss(r[0]) + '–' + mmss(r[1])); pb.type = 'button'; pb.addEventListener('click', function(){ window.I8_LPLAY && window.I8_LPLAY(r[0], r[1], pb, SID); goSeg(k); }); hd.appendChild(pb); }
        var gs = el('button', 'lf-link', 'Xem trong bài nghe'); gs.type = 'button'; gs.addEventListener('click', function(){ goSeg(k); }); hd.appendChild(gs);
        c.appendChild(hd);
        var ans = el('div', 'lf-ans');
        var a1 = el('div'); a1.appendChild(el('span', null, 'Lần 1')); a1.appendChild(el('s', null, x.given || '(bỏ trống)')); ans.appendChild(a1);
        if(x.given2 != null){ var a2 = el('div'); a2.appendChild(el('span', null, 'Nghe lại lần 2')); a2.appendChild(el('s', null, x.given2 || '(bỏ trống)')); ans.appendChild(a2); }
        var a3 = el('div', 'ok'); a3.appendChild(el('span', null, 'Đáp án')); a3.appendChild(el('b', null, String(x.ans || ''))); ans.appendChild(a3);
        c.appendChild(ans);
        var chips = el('div', 'lf-tags'); chips.setAttribute('role', 'radiogroup'); chips.setAttribute('aria-label', 'Lý do sai ' + x.q);
        TAGS().forEach(function(t){
          var b = el('button', 'lf-tag' + (cur[x.q].tag === t ? ' on' : ''), t); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', cur[x.q].tag === t ? 'true' : 'false');
          b.addEventListener('click', function(){ cur[x.q].tag = cur[x.q].tag === t ? '' : t; stash(x.q); chips.querySelectorAll('.lf-tag').forEach(function(z){ var on = z.textContent === cur[x.q].tag; z.classList.toggle('on', on); z.setAttribute('aria-checked', on ? 'true' : 'false'); }); drawSum(); });
          chips.appendChild(b);
        });
        c.appendChild(chips);
        var ta = el('textarea', 'lf-ta'); ta.rows = 2; ta.maxLength = 900; ta.placeholder = 'Vì sao em sai? (em nghe nhầm thành gì, bẫy nằm ở đâu…)'; ta.value = cur[x.q].note;
        ta.addEventListener('input', function(){ cur[x.q].note = ta.value; stash(x.q); });
        c.appendChild(ta); list.appendChild(c);
      });
      drawSum();
      var row = el('div', 'lf-go'), sv = el('button', 'submit-btn', 'Lưu phân tích lỗi'), st = el('span', 'sb-status'); sv.type = 'button';
      row.appendChild(sv); row.appendChild(st); list.appendChild(row);
      if(msg4){ st.textContent = msg4; st.className = 'sb-status good'; msg4 = ''; }
      sv.addEventListener('click', function(){
        var out = {}; rem.forEach(function(x){ var c = cur[x.q], v = ((c.tag ? '[' + c.tag + '] ' : '') + c.note.trim()).trim(); if(v) out[x.q] = v; });
        Object.keys(why).forEach(function(k){ if(!(k in out) && !rem.some(function(x){ return x.q === k; })) out[k] = why[k]; });
        if(!Object.keys(out).length){ st.textContent = 'Em chọn lý do cho ít nhất 1 câu nhé.'; st.className = 'sb-status warn'; return; }
        sv.disabled = true; st.textContent = 'Đang lưu…'; st.className = 'sb-status';
        (window.I8_SAVEWHY ? window.I8_SAVEWHY(att._id, out) : Promise.reject()).then(function(){
          rem.forEach(function(x){ delete draft4[att._id + x.q]; });
          msg4 = 'Đã lưu phần giải thích của cả 4 Part! Hiểu vì sao sai là lần sau làm đúng.';
          sv.disabled = false; st.textContent = msg4; st.className = 'sb-status good';
        }, function(){ sv.disabled = false; st.textContent = 'Chưa lưu được, em thử lại nhé.'; st.className = 'sb-status warn'; });
      });
      setTimeout(apply3, 0);
    }
    function pair(remKeys){
      var g = el('div', 'lf-agrid'); g.appendChild(partPaper(p3, remKeys));
      var t = el('div', 'lf-tside'), th = el('div', 'lf-colrow'); th.appendChild(el('div', 'lf-colh', 'Bài nghe Part ' + p3));
      if(remKeys.length){ var seg = el('div', 'lf-seg sm');
        [['bad', 'Đoạn có câu sai'], ['all', 'Cả Part']].forEach(function(z){ var b = el('button', f3 === z[0] ? 'on' : '', z[1]); b.type = 'button'; b.addEventListener('click', function(){ f3 = z[0]; seg.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); }); apply3(); }); seg.appendChild(b); });
        th.appendChild(seg); }
      t.appendChild(th); t.appendChild(tcol); g.appendChild(t);
      var dh = g.querySelector('.lf-dcol .lf-colh'); if(dh){ var dr = el('div', 'lf-colrow'); dh.replaceWith(dr); dr.appendChild(dh); }
      return g;
    }
    function partTabs(byPart, counts){
      var wrapT = el('div', 'lf-pwrap');
      var tabs = el('div', 'lf-ptabs'); tabs.setAttribute('role', 'tablist');
      [1, 2, 3, 4].forEach(function(n){
        var b = el('button', 'lf-ptab' + (n === p3 ? ' on' : '')); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', n === p3 ? 'true' : 'false');
        b.appendChild(el('b', null, 'Part ' + n));
        b.appendChild(el('span', byPart[n].length ? 'bad' : 'ok', !counts ? 'Bài nghe' : byPart[n].length ? byPart[n].length + ' câu sai' : '✓ không sai'));
        b.addEventListener('click', function(){ p3 = n; force = true; paint(); });
        tabs.appendChild(b);
      });
      wrapT.appendChild(tabs);
      return wrapT;
    }

    /* ---- nối với hệ thống có sẵn ---- */
    function refresh(){ compute(); if(view && state.avail.indexOf(view) < 0) view = 0; paint(); if(view === 3) setTimeout(apply3, 0); }
    window.addEventListener('i8:att', refresh);
    ['i8:reset', 'i8:submitted', 'i8:lfix'].forEach(function(n){ window.addEventListener(n, function(ev){ if(ev.detail && ev.detail.section === SECTION) setTimeout(refresh, 80); }); });
    var goEv = window.I8_EVIDENCE_GO;
    if(goEv && !goEv._lf){ window.I8_EVIDENCE_GO = function(section, key){ window.dispatchEvent(new CustomEvent('i8:lfopen', { detail: { section: section, key: key, step: 3 } })); var a = arguments; setTimeout(function(){ goEv.apply(null, a); }, 60); return true; }; window.I8_EVIDENCE_GO._lf = 1; }
    window.addEventListener('i8:lfopen', function(ev){ if(ev.detail && ev.detail.section === SID && state.avail.indexOf(3) >= 0){ if(ev.detail.key) p3 = partOf(ev.detail.key) || p3; open(3, false); } });
    compute(); paint();
  });
})();
