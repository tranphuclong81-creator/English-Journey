
/* ---------- nộp bài Reading (mỗi em một lịch sử riêng) ---------- */
(function(){
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.submit-box'));
  if(!boxes.length) return;

  function norm(t){
    return (t||'').toLowerCase().trim().replace(/^(the|a|an)\s+/,'')
      .replace(/\.$/,'').replace(/[^a-z0-9.]/g,'');
  }
  function grade(box){
    var items = [];
    box.dataset.scopes.split(',').forEach(function(id){
      var scope = document.getElementById(id);
      if(!scope) return;
      scope.querySelectorAll('input[data-ans]').forEach(function(inp, i){
        var variants = inp.dataset.ans.split('|');
        var given = (inp.value || '').trim().slice(0, 200);
        items.push({ q: inp.dataset.q || ('Câu ' + (i+1)), given: given, ans: variants[0],
          ok: variants.some(function(a){ return norm(a) === norm(given); }) });
      });
      scope.querySelectorAll('.mcq[data-ans]').forEach(function(g, i){
        var sel = g.querySelector('input:checked');
        items.push({ q: g.dataset.q || ('Câu ' + (i+1)), given: sel ? sel.value : '', ans: g.dataset.ans,
          ok: !!sel && sel.value === g.dataset.ans });
      });
      scope.querySelectorAll('.pick2[data-ans]').forEach(function(g){
        var want = g.dataset.ans.split(',');
        var got = Array.prototype.map.call(g.querySelectorAll('input:checked'), function(x){ return x.value; });
        var given = got.join(', ');
        want.forEach(function(w){
          items.push({ q: (g.dataset.q || 'Câu') + ' (' + w + ')', given: given, ans: w, ok: got.indexOf(w) >= 0 });
        });
      });
    });
    // xếp theo số câu cho dễ dò (Listening có điền từ, chọn đáp án xen kẽ)
    function qn(x){ var m = /(\d+)/.exec(String(x.q || '')); return m ? +m[1] : 9999; }
    items.forEach(function(x, i){ x._i = i; });
    items.sort(function(a, b){ return (qn(a) - qn(b)) || (a._i - b._i); });
    items.forEach(function(x){ delete x._i; });
    return items;
  }
  function fmtWhen(iso){
    var d = new Date(iso); if(isNaN(d)) return '';
    function p(n){ return String(n).padStart(2,'0'); }
    return p(d.getDate())+'/'+p(d.getMonth()+1)+' lúc '+p(d.getHours())+':'+p(d.getMinutes());
  }
  function mmss(x){ x = Math.max(0, Math.round(x)); return Math.floor(x/60) + ' phút ' + String(x % 60).padStart(2,'0') + ' giây' + (x > 1200 ? ' (quá giờ)' : ''); }
  function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
  function q(box, sel){ return box.querySelector(sel) || (box._hist ? box._hist.querySelector(sel) : null); }
  function setStatus(box, text, kind){ var s = q(box, '.sb-status'); s.textContent = text || ''; s.className = 'sb-status' + (kind ? ' ' + kind : ''); }
  function copyText(box){
    var items = grade(box);
    var right = items.filter(function(x){ return x.ok; }).length;
    var secs = window.I8_TIMER ? window.I8_TIMER.elapsed(box.dataset.section) : null;
    var lines = ['Bài ' + box.dataset.label + ' – Tuần ' + (+box.dataset.week || 1) + ' – ' + fmtWhen(new Date().toISOString()), 'Điểm: ' + right + '/' + items.length + (typeof secs === 'number' ? ' – làm trong ' + mmss(secs) : '')];
    items.forEach(function(x){ lines.push(x.q + ': ' + (x.given || '(bỏ trống)') + (x.ok ? ' ✓' : ' ✗')); });
    return lines.join('\n');
  }
  function enableCopy(box, note){ q(box, '.copy-btn').hidden = false; setStatus(box, note, 'warn'); }

  boxes.forEach(function(box){
    q(box, '.copy-btn').addEventListener('click', function(){
      var text = copyText(box);
      var ta = q(box, '.sb-copytext');
      function showBox(){ ta.hidden = false; ta.value = text; ta.focus(); ta.select(); setStatus(box, 'Em chọn hết đoạn bên dưới, sao chép rồi gửi thầy qua Zalo nha.', 'warn'); }
      try{
        navigator.clipboard.writeText(text).then(function(){ setStatus(box, 'Đã sao chép. Em dán gửi thầy qua Zalo nha.', 'good'); }, showBox);
      }catch(e){ showBox(); }
    });
  });

  var db = null, myId = null, isOwner = false, latest = [];
  function attemptsCol(){ return db.collection('books/' + myId + '/attempts'); }

  var openAtt = {}, whyMsg = {};
  function redo(section){ try{ return localStorage.getItem('i8-redo-' + section) === '1'; }catch(e){ return false; } }
  function setRedo(section, on){ try{ if(on) localStorage.setItem('i8-redo-' + section, '1'); else localStorage.removeItem('i8-redo-' + section); }catch(e){} }
  window.addEventListener('i8:reset', function(ev){
    var sec = ev.detail && ev.detail.section; if(!sec) return;
    if(latest.some(function(d){ return d.section === sec; })) setRedo(sec, true);
    renderHistory();
  });
  function histBusy(){
    var a = document.activeElement;
    return !!document.querySelector('.why-box[data-dirty="1"]') || !!(a && a.classList && a.classList.contains('why-ta'));
  }
  function renderHistory(){
    if(histBusy()){ setTimeout(renderHistory, 1500); return; }
    boxes.forEach(function(box){
      var list = q(box, '.sb-list');
      list.textContent = '';
      var mine = latest.filter(function(d){ return d.section === box.dataset.section && d.week === (+box.dataset.week || 1); });
      if(!mine.length){ list.appendChild(el('p', 'sb-empty', 'Em chưa làm bài này.')); return; }
      var sid = box.closest('section') ? box.closest('section').id : '';
      if(redo(box.dataset.section) || (window.I8_TIMER && window.I8_TIMER.active(box.dataset.section))){
        // em đang làm lại: giấu hết đáp án như lúc ban đầu
        if(window.I8_EVIDENCE && sid) window.I8_EVIDENCE(sid, []);
        list.appendChild(el('p', 'sb-empty redo-note', 'Em đang làm lại bài này. Đáp án và kết quả lần trước được giấu đi, làm xong sẽ hiện lại. Cố gắng lên!'));
        return;
      }
      // Listening: nộp xong phải nghe lại tự sửa (chấm lần 2) rồi mới được xem đáp án + transcript
      var fixBox = box.dataset.fix === '1';
      var wrong1 = (Array.isArray(mine[0].items) ? mine[0].items : []).filter(function(x){ return x && !x.ok; });
      var fixing = fixBox && !isOwner && wrong1.length > 0 && !mine[0].fixAt;
      if(fixBox){ try{ window.dispatchEvent(new CustomEvent('i8:lfix', { detail: { section: box.dataset.section, stage: fixing ? 'fix' : 'done' } })); }catch(e){} }
      // chỉ ẩn khi em đang làm lại bài (đã bấm giờ mà chưa nộp)
      var showEv = !fixing && !!(window.I8_EVIDENCE && sid && !(window.I8_TIMER && window.I8_TIMER.active(box.dataset.section)));
      if(fixBox) box.dataset.scopes.split(',').forEach(function(id){ var sc = document.getElementById(id); if(sc) sc.querySelectorAll('.fix-inline').forEach(function(x){ x.remove(); }); });
      if(fixing){ if(window.I8_EVIDENCE && sid) window.I8_EVIDENCE(sid, []); list.appendChild(fixPanel(box, mine[0], wrong1)); }
      if(showEv){
        var keys = [], ok2 = {};
        if(fixBox) (Array.isArray(mine[0].items2) ? mine[0].items2 : []).forEach(function(y){ if(y && y.ok) ok2[y.q] = 1; }); // Listening: chỉ tô câu vẫn sai sau khi tự sửa
        (Array.isArray(mine[0].items) ? mine[0].items : []).forEach(function(x){ if(x && !x.ok && !ok2[x.q]){ var m = /(\d+(?:[–-]\d+)?)/.exec(String(x.q || '')); if(m && keys.indexOf(m[1]) < 0) keys.push(m[1]); } });
        window.I8_EVIDENCE(sid, keys);
      }
      /* học sinh chỉ thấy lần làm gần nhất; mọi lần làm nằm ở trang Lịch sử học sinh của Thầy */
      (isOwner ? mine : mine.slice(0, 1)).forEach(function(d, idx){
        var det = el('details', 'att'), sum = el('summary');
        if(openAtt[d._id] === true || (openAtt[d._id] === undefined && idx === 0)) det.open = true;
        det.addEventListener('toggle', function(){ openAtt[d._id] = det.open; });
        var score = (typeof d.score === 'number' && typeof d.total === 'number') ? d.score + '/' + d.total : '—';
        sum.appendChild(el('span', 'att-score', score));
        if(typeof d.score2 === 'number') sum.appendChild(el('span', 'att-score2', 'tự sửa → ' + d.score2 + '/' + d.total));
        sum.appendChild(el('span', 'att-when', fmtWhen(d.at)));
        if(typeof d.secs === 'number') sum.appendChild(el('span', 'att-when', 'làm trong ' + mmss(d.secs)));
        det.appendChild(sum);
        var ol = el('ol', 'att-items');
        var fix2 = {}; (Array.isArray(d.items2) ? d.items2 : []).forEach(function(y){ if(y && y.q) fix2[y.q] = y; });
        (Array.isArray(d.items) ? d.items : []).forEach(function(x){
          if(!x || typeof x !== 'object') return;
          var y = fix2[x.q];
          var li = el('li', x.ok ? 'ok' : (y && y.ok ? 'fixed' : 'bad'));
          li.appendChild(document.createTextNode(String(x.q || '') + ': '));
          li.appendChild(el('b', null, x.given ? String(x.given) : '(bỏ trống)'));
          if(y) li.appendChild(el('span', 'fix2', '  → tự sửa: ' + (y.given ? String(y.given) : '(bỏ trống)') + (y.ok ? ' ✓' : ' ✗')));
          if(!x.ok && !fixing) li.appendChild(el('span', 'key', '  → đáp án: ' + String(x.ans || '')));
          if(!x.ok && idx === 0 && showEv){
            var km = /(\d+(?:[–-]\d+)?)/.exec(String(x.q || ''));
            if(km && window.I8_EVIDENCE_HAS(sid, km[1])){
              var go = el('button', 'ev-go', fixBox ? 'Xem chỗ đáp án trong transcript' : 'Xem chỗ đáp án trong bài'); go.type = 'button';
              go.addEventListener('click', function(){ window.I8_EVIDENCE_GO(sid, km[1]); });
              li.appendChild(go);
            }
          }
          ol.appendChild(li);
        });
        det.appendChild(ol);
        var wrong = (Array.isArray(d.items) ? d.items : []).filter(function(x){ return x && !x.ok; });
        if(wrong.length && !isOwner && !/dict/.test(box.dataset.section) && !fixing){
          var wb = el('div', 'why-box');
          wb.appendChild(el('div', 'why-h', fixBox ? 'Bước 4 · Vì sao em sai? Chọn lý do rồi ghi thêm nếu muốn' : 'Câu sai: vì sao em sai? Em tự giải thích nhé'));
          wb.appendChild(el('p', 'why-sub', fixBox ? 'Xem câu tô vàng trong transcript, bấm ▶ nghe lại, rồi bấm 1 lý do cho từng câu sai.' : 'Đọc lại đoạn có đáp án, rồi ghi ngắn gọn vì sao em chọn sai (hiểu nhầm từ nào, đọc sót chỗ nào…).'));
          var tas = {};
          wrong.forEach(function(x){
            var q = String(x.q || '');
            var l = el('label', 'why-l'); l.appendChild(el('span', null, q + ': em ghi "' + (x.given || 'bỏ trống') + '", đáp án "' + String(x.ans || '') + '"'));
            var ta = el('textarea', 'why-ta'); ta.rows = 2; ta.maxLength = 1000; ta.value = (d.why && typeof d.why[q] === 'string') ? d.why[q] : '';
            ta.placeholder = 'Vì sao em sai câu này?';
            var syncChips = function(){};
            ta.addEventListener('input', function(){ wb.dataset.dirty = '1'; syncChips(); });
            if(fixBox){
              var chips = el('div', 'why-chips');
              syncChips = function(){ var m = /^\[([^\]]+)\]/.exec(ta.value); chips.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', !!m && m[1] === b.textContent); }); };
              WHY_TAGS.forEach(function(t){
                var b = el('button', 'why-chip', t); b.type = 'button';
                b.addEventListener('click', function(){ ta.value = '[' + t + '] ' + ta.value.replace(/^\[[^\]]*\]\s*/, ''); wb.dataset.dirty = '1'; syncChips(); });
                chips.appendChild(b);
              });
              l.appendChild(chips); syncChips();
            }
            l.appendChild(ta); wb.appendChild(l); tas[q] = ta;
          });
          var row = el('div', 'sb-row'), sv = el('button', 'submit-btn', 'Lưu phần tự giải thích'), st = el('span', 'sb-status');
          if(whyMsg[d._id]){ st.textContent = whyMsg[d._id]; st.className = 'sb-status good'; }
          sv.type = 'button'; row.appendChild(sv); row.appendChild(st); wb.appendChild(row);
          sv.addEventListener('click', function(){
            var why = {}; Object.keys(tas).forEach(function(k){ var v = tas[k].value.trim(); if(v) why[k] = v; });
            if(!Object.keys(why).length){ st.textContent = 'Em viết giải thích cho ít nhất 1 câu nhé.'; st.className = 'sb-status warn'; return; }
            sv.disabled = true; st.textContent = 'Đang lưu…'; st.className = 'sb-status';
            attemptsCol().doc(d._id).update({ why: why, whyAt: new Date().toISOString() }).then(function(){
              whyMsg[d._id] = 'Đã lưu! Hiểu vì sao sai là lần sau làm đúng, giỏi lắm!'; delete wb.dataset.dirty; sv.disabled = false; st.textContent = whyMsg[d._id]; st.className = 'sb-status good';
            }, function(){ sv.disabled = false; st.textContent = 'Chưa lưu được, em thử lại nhé.'; st.className = 'sb-status warn'; });
          });
          det.appendChild(wb);
        }
        if(isOwner){
          var del = el('button', 'att-del', 'Xoá lần nộp này');
          del.type = 'button';
          del.addEventListener('click', function(){
            if(del.dataset.arm !== '1'){ del.dataset.arm = '1'; del.textContent = 'Bấm lần nữa để xoá'; return; }
            del.disabled = true;
            attemptsCol().doc(d._id).delete().catch(function(){ del.disabled = false; del.textContent = 'Chưa xoá được, thử lại'; });
          });
          det.appendChild(del);
        }
        list.appendChild(det);
      });
    });
  }

  var WHY_TAGS = ['Không nghe ra', 'Sai chính tả', 'Bị bẫy', 'Thiếu s / số ít-nhiều', 'Không theo kịp', 'Khác'];
  window.I8_WHY_TAGS = WHY_TAGS;
  function fixPanel(box, d, wrong1){
    var pn = el('div', 'fix-panel');
    pn.appendChild(el('div', 'fix-h', 'Bước 2 · Nghe lại và tự sửa'));
    pn.appendChild(el('p', 'fix-sub', 'Lần 1 em được ' + d.score + '/' + d.total + '. Trong đề, cạnh mỗi câu sai (ô đỏ) có nút cam "▶ Nghe lại": bấm vào là máy phát lại đúng đoạn audio có đáp án câu đó (khoảng 20 giây). Nghe xong thì sửa luôn trong đề, sửa hết rồi bấm Chấm lần 2 ở đây. Chưa xem đáp án đâu nhé, tự nghe ra mới nhớ lâu!'));
    var chips = el('div', 'fix-qs'), sid = box.closest('section') ? box.closest('section').id : '';
    function span(key){ // đoạn audio chứa đáp án: lùi 15 giây trước câu có đáp án, thêm 3 giây sau
      var refs = window.I8_EVIDENCE_REFS ? window.I8_EVIDENCE_REFS(sid, key) : [], t0 = Infinity, t1 = -Infinity;
      refs.forEach(function(lab){
        document.querySelectorAll('#' + sid + ' .lt p').forEach(function(p){
          var l = p.querySelector('.para'); if(l && l.textContent.trim() === lab){ t0 = Math.min(t0, +p.dataset.t0); t1 = Math.max(t1, +p.dataset.t1); }
        });
      });
      return isFinite(t0) ? [Math.max(0, t0 - 15), t1 + 3] : null;
    }
    function mmss(t){ t = Math.round(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
    wrong1.forEach(function(x){
      var m = /(\d+(?:[–-]\d+)?)/.exec(String(x.q || '')), key = m ? m[1] : '';
      if(!key || chips.querySelector('[data-k="' + key + '"]')) return;
      var r = span(key);
      var b = el('button', 'fix-q'); b.type = 'button'; b.dataset.k = key;
      b.appendChild(el('b', null, 'Câu ' + key)); if(r) b.appendChild(el('span', null, '▶ nghe lại ' + mmss(r[0]) + '–' + mmss(r[1])));
      var t = document.querySelector('#' + box.dataset.scopes.split(',')[0] + ' [data-q="Câu ' + key + '"]');
      b.addEventListener('click', function(){
        if(t){ var lp = t.closest('.lpart'), sc = t.closest('section'); if(lp && lp.hidden && sc){ try{ sc.dispatchEvent(new CustomEvent('i8:lpart', { detail: +lp.dataset.part })); }catch(e){} } try{ t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }catch(e){} }
        if(r && window.I8_LPLAY) window.I8_LPLAY(r[0], r[1], b, sid);
        b.classList.add('done');
      });
      chips.appendChild(b);
      // nút nghe lại đặt ngay cạnh câu sai trong đề, sửa xong không phải cuộn xuống tìm
      if(t && r){
        var ib = el('button', 'fix-inline', '▶ Nghe lại ' + mmss(r[0]) + '–' + mmss(r[1])); ib.type = 'button';
        ib.addEventListener('click', function(){ window.I8_LPLAY && window.I8_LPLAY(r[0], r[1], ib, sid); b.classList.add('done'); });
        if(t.matches('input')) t.insertAdjacentElement('afterend', ib);
        else { var qh = t.querySelector('.q'); if(qh) qh.appendChild(ib); else t.insertBefore(ib, t.firstChild); }
      }
    });
    pn.appendChild(el('div', 'fix-k', 'Câu em sai (bấm để nghe lại đoạn có đáp án):'));
    pn.appendChild(chips);
    var row = el('div', 'sb-row'), go = el('button', 'submit-btn', 'Chấm lần 2'), st = el('span', 'sb-status');
    go.type = 'button'; row.appendChild(go); row.appendChild(st); pn.appendChild(row);
    go.addEventListener('click', function(){
      go.disabled = true; st.textContent = 'Đang chấm…'; st.className = 'sb-status';
      fix2(box, d, wrong1).then(function(){}, function(){ go.disabled = false; st.textContent = 'Chưa chấm được, em thử lại nhé.'; st.className = 'sb-status warn'; });
    });
    return pn;
  }
  function fix2(box, d, wrong1){
    var now = grade(box), byQ = {};
    now.forEach(function(x){ byQ[x.q] = x; });
    var items2 = wrong1.map(function(x){ var y = byQ[x.q] || { given: '', ok: false }; return { q: x.q, given: y.given, ok: !!y.ok }; });
    var score2 = (d.score || 0) + items2.filter(function(y){ return y.ok; }).length;
    return attemptsCol().doc(d._id).update({ items2: items2, score2: score2, fixAt: new Date().toISOString() }).then(function(){
      markScopes(box);
      setStatus(box, 'Tự sửa xong! Lần 1: ' + d.score + '/' + d.total + ' → lần 2: ' + score2 + '/' + d.total + '.', 'good');
      return score2;
    });
  }
  // dùng cho giao diện Listening 4 bước: lấy lần nộp mới nhất, chấm lần 2, lưu phần "vì sao sai"
  function boxOf(section){ return boxes.filter(function(b){ return b.dataset.section === section; })[0]; }
  window.I8_LATT = function(section){
    var box = boxOf(section); if(!box) return null;
    var mine = latest.filter(function(d){ return d.section === section && d.week === (+box.dataset.week || 1); });
    var active = redo(section) || !!(window.I8_TIMER && window.I8_TIMER.active(section));
    return { ready: !!db, owner: isOwner, att: mine[0] || null, count: mine.length, redo: active };
  };
  window.I8_FIX2 = function(section){
    var box = boxOf(section), d = latest.filter(function(x){ return x.section === section; })[0];
    if(!box || !d || !db) return Promise.reject(new Error('none'));
    var wrong1 = (Array.isArray(d.items) ? d.items : []).filter(function(x){ return x && !x.ok; });
    return fix2(box, d, wrong1);
  };
  window.I8_SAVEWHY = function(attId, why){ if(!db) return Promise.reject(new Error('none')); return attemptsCol().doc(attId).update({ why: why, whyAt: new Date().toISOString() }); };

  function markScopes(box){
    box.dataset.scopes.split(',').forEach(function(id){
      var scope = document.getElementById(id); if(!scope) return;
      scope.querySelectorAll('input[data-ans]').forEach(function(inp){
        var ok = inp.dataset.ans.split('|').some(function(a){ return norm(a) === norm(inp.value); });
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok);
      });
      scope.querySelectorAll('.mcq[data-ans]').forEach(function(g){ var sel = g.querySelector('input:checked'); var ok = !!sel && sel.value === g.dataset.ans; g.classList.toggle('ok', ok); g.classList.toggle('bad', !ok); });
      scope.querySelectorAll('.pick2[data-ans]').forEach(function(g){
        var want = g.dataset.ans.split(','), got = Array.prototype.map.call(g.querySelectorAll('input:checked'), function(x){ return x.value; });
        var ok = want.every(function(w){ return got.indexOf(w) >= 0; }) && got.length === want.length; g.classList.toggle('ok', ok); g.classList.toggle('bad', !ok);
      });
    });
  }
  function submit(box){
    var items = grade(box);
    var right = items.filter(function(x){ return x.ok; }).length;
    var btn = q(box, '.submit-btn');
    btn.disabled = true;
    setStatus(box, 'Đang chấm…');
    var secs = window.I8_TIMER ? window.I8_TIMER.elapsed(box.dataset.section) : null;
    var doc = { week: +box.dataset.week || 1, section: box.dataset.section, at: new Date().toISOString(), score: right, total: items.length, items: items };
    if(typeof secs === 'number') doc.secs = secs;
    attemptsCol().add(doc).then(function(){
      setRedo(box.dataset.section, false);
      markScopes(box);
      setTimeout(renderHistory, 50);
      try{ window.dispatchEvent(new CustomEvent('i8:submitted', { detail: { section: box.dataset.section } })); }catch(e){}
      btn.disabled = false;
      setStatus(box, box.dataset.fix === '1' && right < items.length
        ? 'Xong! Lần 1 em được ' + right + '/' + items.length + '. Giờ bấm Tự sửa ở bên dưới để nghe lại và sửa các câu tô đỏ nhé!'
        : 'Xong! Em được ' + right + '/' + items.length + '. Đáp án đúng/sai ở ngay bên dưới, câu nào sai thì em tự giải thích vì sao nhé!', 'good');
    }, function(err){
      btn.disabled = false;
      var code = err && err.code;
      if(code === 'invalid_argument' || code === 'not_granted' || code === 'revoked'){
        btn.hidden = true;
        enableCopy(box, 'Em chưa có quyền nộp bài trên trang này. Em bấm "Sao chép bài làm" rồi gửi thầy qua Zalo nha.');
      } else if(code === 'quota_exceeded'){
        setStatus(box, 'Kho lưu bài đã đầy, em nhắn thầy nha.', 'warn');
      } else {
        setStatus(box, 'Mạng đang chập chờn nên chưa lưu được. Em bấm lại sau ít phút nha.', 'warn');
      }
    });
  }

  boxes.forEach(function(box){
    var btn = q(box, '.submit-btn'), conf = q(box, '.sb-confirm');
    btn.addEventListener('click', function(){
      if(!db) return;
      var blank = grade(box).filter(function(x){ return !x.given; }).length;
      if(blank > 0){ q(box, '.sb-blank').textContent = blank; conf.hidden = false; return; }
      submit(box);
    });
    q(box, '.sb-yes').addEventListener('click', function(){ conf.hidden = true; submit(box); });
    q(box, '.sb-no').addEventListener('click', function(){ conf.hidden = true; });
  });

  function noDb(note){
    boxes.forEach(function(box){
      q(box, '.submit-btn').hidden = true;
      enableCopy(box, note || 'Trang này chưa nộp bài trực tiếp được (em cần mở bằng tài khoản Claude thầy đã mời). Em bấm "Sao chép bài làm" rồi gửi thầy qua Zalo nha.');
      var list = q(box, '.sb-list'); list.textContent = '';
      list.appendChild(el('p', 'sb-empty', 'Kết quả chỉ hiện khi em mở trang bằng tài khoản được mời.'));
    });
  }

  boxes.forEach(function(box){ q(box, '.submit-btn').disabled = true; setStatus(box, 'Đang kết nối…'); });

  window.CLS_AUTH.then(function(a){
    db = a.db; myId = a.myId; isOwner = a.isOwner;
    if(!db || !myId){ noDb(); return; }
    if(!a.canWrite){
      noDb('Em đang chỉ có quyền xem nên chưa nộp bài trực tiếp được. Em bấm "Sao chép bài làm" rồi gửi thầy qua Zalo nha.');
      return;
    }
    boxes.forEach(function(box){ var btn = q(box, '.submit-btn'); btn.disabled = false; setStatus(box, ''); });
    var timer = setTimeout(function(){
      boxes.forEach(function(box){
        var list = q(box, '.sb-list');
        if(list.querySelector('.sb-empty') && list.textContent.indexOf('Đang tải') >= 0){ list.textContent = ''; list.appendChild(el('p', 'sb-empty', 'Chưa tải được lịch sử, có thể mạng đang chậm.')); }
      });
    }, 10000);
    attemptsCol().orderBy('at', 'desc').limit(100).onSnapshot(function(snap){
      if(!snap.metadata || !snap.metadata.fromCache) clearTimeout(timer);
      latest = snap.docs.map(function(d){
        var x = d.data() || {};
        return { _id: d.id, week: +x.week || 1, section: x.section, at: x.at, score: x.score, total: x.total, items: x.items, secs: x.secs, why: (x.why && typeof x.why === 'object') ? x.why : null,
          score2: typeof x.score2 === 'number' ? x.score2 : null, items2: Array.isArray(x.items2) ? x.items2 : null, fixAt: x.fixAt ? String(x.fixAt) : '' };
      });
      renderHistory();
      try{ window.dispatchEvent(new Event('i8:att')); }catch(e){}
      var wk = {}, perfect = 0, reads = 0, listens = {}, lfix = 0, lbest = 0, dict = {};
      var isRead = function(sec){ return /^reading\d?$|^w\d+r\d$/.test(sec || ''); };
      latest.forEach(function(d){
        if(isRead(d.section)){ reads++; (wk[d.week] = wk[d.week] || {})[d.section] = 1; if(typeof d.score === 'number' && d.score === d.total && d.total > 0) perfect = 1; }
        else if(/listening$/.test(d.section || '')){ listens[d.section] = 1; if(d.fixAt) lfix++; var sc = Math.max(+d.score || 0, typeof d.score2 === 'number' ? d.score2 : 0); if(d.total >= 40 && sc > lbest) lbest = sc; }
        else if(/dict/.test(d.section || '')) dict[d.section] = 1;
      });
      var full = Object.keys(wk).some(function(w){ return Object.keys(wk[w]).length >= 3; }) ? 1 : 0;
      try{ window.dispatchEvent(new CustomEvent('i8:stats', { detail: { reads: reads, fullTest: full, perfect: perfect, listens: Object.keys(listens).length, lfix: lfix, lbest: lbest, dict: Object.keys(dict).length } })); }catch(e){}
    }, function(){
      clearTimeout(timer);
      boxes.forEach(function(box){
        var list = q(box, '.sb-list'); list.textContent = '';
        list.appendChild(el('p', 'sb-empty', 'Chưa tải được kết quả lúc này.'));
      });
    });
  });
})();
