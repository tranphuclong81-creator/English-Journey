
/* ---------- Tra & lưu từ vựng nhanh: nút nhỏ góc phải trên, lưu thẳng vào Sổ từ vựng ---------- */
(function(){
  var SITES = [
    ['Cambridge Anh-Việt', 'https://dictionary.cambridge.org/dictionary/english-vietnamese/{w}', 1],
    ['Cambridge Anh-Anh', 'https://dictionary.cambridge.org/dictionary/english/{w}', 1],
    ['Oxford', 'https://www.oxfordlearnersdictionaries.com/definition/english/{w}', 1],
    ['Google Dịch', 'https://translate.google.com/?sl=en&tl=vi&text={w}&op=translate', 0],
    ['Vdict', 'https://vdict.com/{w},1,0,0.html', 0],
    ['Cụm đi kèm', 'https://www.ozdic.com/collocation-dictionary/{w}', 0],
    ['Phát âm', 'https://youglish.com/pronounce/{w}/english', 0]
  ];
  function el(t, c, x){ var e = document.createElement(t); if(c) e.className = c; if(x != null) e.textContent = x; return e; }
  function field(label, ph){ var w = el('label', 'vs-f'); w.appendChild(el('span', null, label)); var i = el('input', 'vs-in'); i.type = 'text'; i.placeholder = ph; i.autocomplete = 'off'; i.spellcheck = false; w.appendChild(i); return { box: w, inp: i }; }
  var btn = el('button', 'vs-btn'); btn.type = 'button'; btn.title = 'Tra và lưu từ vựng'; btn.setAttribute('aria-label', 'Tra và lưu từ vựng');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke-width="2.4"/><path d="M15.2 15.2L21 21" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var panel = el('div', 'vs-panel'); panel.hidden = true;
  var head = el('div', 'vs-h'); head.appendChild(el('b', null, '🔎 Tra & lưu vào sổ từ vựng'));
  var x = el('button', 'vs-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); head.appendChild(x);
  var fw = field('Từ / cụm từ', 'ví dụ: resilient'), fm = field('Nghĩa tiếng Việt', 'ví dụ: kiên cường, mau phục hồi'), fe = field('Ví dụ (không bắt buộc)', 'một câu có dùng từ này');
  var row = el('div', 'vs-row'), look = el('div', 'vs-look');
  var sug = el('button', 'vs-sug', '✨ Gợi ý nghĩa'); sug.type = 'button';
  var save = el('button', 'vs-save', '💾 Lưu vào sổ từ vựng'); save.type = 'button';
  row.appendChild(sug); row.appendChild(save);
  var st = el('div', 'vs-st');
  look.appendChild(el('span', 'vs-lk', 'Tra nghĩa ở:'));
  SITES.forEach(function(s){ var a = el('a', 'vs-chip', s[0]); a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.addEventListener('click', function(e){ var w = word(); if(!w){ e.preventDefault(); say('Em gõ từ trước rồi mới tra nha.', 'warn'); fw.inp.focus(); return; } a.href = s[1].replace('{w}', encodeURIComponent(s[2] ? w.toLowerCase().replace(/ /g, '-') : w)); });
    look.appendChild(a); });
  var qrow = el('div', 'vs-row'), qbtn = el('button', 'vs-sug', '🔎 Tra nhanh'); qbtn.type = 'button'; qrow.appendChild(qbtn);
  var res = el('div', 'vs-res'); res.hidden = true;
  panel.appendChild(head); panel.appendChild(fw.box); panel.appendChild(qrow); panel.appendChild(res); panel.appendChild(look); panel.appendChild(fm.box); panel.appendChild(fe.box); panel.appendChild(row); panel.appendChild(st);
  function word(){ return fw.inp.value.trim().replace(/\s+/g, ' '); }
  function say(t, k){ st.textContent = t || ''; st.className = 'vs-st' + (k ? ' ' + k : ''); }
  function toggle(on){ panel.hidden = on == null ? !panel.hidden : !on; if(!panel.hidden) setTimeout(function(){ fw.inp.focus(); }, 30); }
  function suggest(){
    var w = word(); if(!w){ say('Em gõ từ trước nha.', 'warn'); fw.inp.focus(); return; }
    say('Đang tìm nghĩa…'); sug.disabled = true;
    var done = function(m){ sug.disabled = false; if(m){ fm.inp.value = m; say('Em xem lại nghĩa cho đúng ý rồi bấm Lưu nha.', 'good'); } else say('Chưa gợi ý được, em bấm tra ở trang bên trên rồi gõ nghĩa nha.', 'warn'); };
    try{
      fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=' + encodeURIComponent(w)).then(function(r){ return r.json(); }).then(function(j){ done(j && j[0] && j[0][0] && j[0][0][0]); }).catch(function(){ done(''); });
    }catch(e){ done(''); }
  }
  function doSave(){
    var w = word(), m = fm.inp.value.trim().replace(/\s+/g, ' '), ex = fe.inp.value.trim();
    if(!w){ say('Em gõ từ trước nha.', 'warn'); fw.inp.focus(); return; }
    if(!m){ say('Em ghi nghĩa tiếng Việt nha (có thể bấm "Gợi ý nghĩa").', 'warn'); fm.inp.focus(); return; }
    if(!window.I8_ADDWORD){ say('Sổ từ vựng chưa mở được, em tải lại trang nha.', 'warn'); return; }
    save.disabled = true; say('Đang lưu…');
    Promise.resolve(window.I8_ADDWORD({ word: w, lit: m, example: ex, week: window.CLS_CUR_WEEK || 1, source: 'Tra nhanh' })).then(function(r){
      save.disabled = false;
      if(r === 'dup'){ say('Từ "' + w + '" có trong sổ rồi nè.', 'warn'); return; }
      fw.inp.value = ''; fm.inp.value = ''; fe.inp.value = ''; res.hidden = true; res.textContent = ''; fw.inp.focus(); say('Đã lưu "' + w + '" vào Sổ từ vựng. Em nhập từ tiếp theo nha!', 'good');
    }, function(e){ save.disabled = false; say(e === 'loading' ? 'Sổ đang mở, em chờ xíu rồi bấm lại nha.' : 'Chưa lưu được, em thử lại nha.', 'warn'); });
  }

  /* ---------- Tra nhanh (miễn phí) + Phân tích sâu (Claude, chỉ khi bấm) ---------- */
  function enc(w){ return encodeURIComponent(w); }
  function getJ(u){ return fetch(u).then(function(r){ if(!r.ok) throw new Error('x'); return r.json(); }); }
  function estLevel(f){ if(f == null) return ''; return f >= 80 ? 'A2' : f >= 20 ? 'B1' : f >= 5 ? 'B2' : f >= 1.5 ? 'C1' : 'C2'; }
  function lvBadge(l, note){ var b = el('span', 'vs-lv lv-' + String(l).toLowerCase(), l); if(note) b.title = note; return b; }
  function sec(box, title, node){ var d = el('div', 'vs-sec'); d.appendChild(el('b', null, title)); d.appendChild(node); box.appendChild(d); }
  function listOf(a){ var u = el('ul', 'vs-ul'); a.forEach(function(x){ u.appendChild(el('li', null, x)); }); return u; }
  var curAudio = '';
  function speak(w){
    try{ if(curAudio){ var a = new Audio(curAudio); a.play().catch(function(){ tts(w); }); return; } }catch(e){}
    tts(w);
  }
  function tts(w){ try{ var u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }
  function parseDict(j){
    if(!Array.isArray(j) || !j.length) return null;
    var o = { ipa: '', audio: '', meanings: [], syn: [] };
    j.forEach(function(en){
      if(!o.ipa) o.ipa = en.phonetic || '';
      (en.phonetics || []).forEach(function(p){ if(!o.ipa && p.text) o.ipa = p.text; if(!o.audio && p.audio) o.audio = p.audio; });
      (en.meanings || []).forEach(function(m){
        if(o.meanings.length >= 3) return;
        var defs = (m.definitions || []).slice(0, 2).map(function(d){ return { d: d.definition || '', e: d.example || '' }; });
        o.meanings.push({ pos: m.partOfSpeech || '', defs: defs });
        (m.synonyms || []).slice(0, 4).forEach(function(x){ if(o.syn.length < 5 && o.syn.indexOf(x) < 0) o.syn.push(x); });
      });
    });
    return o.meanings.length ? o : null;
  }
  var qseq = 0;
  function quick(){
    var w = word(); if(!w){ say('Em gõ từ trước nha.', 'warn'); fw.inp.focus(); return; }
    var my = ++qseq; say('Đang tra…'); res.hidden = false; res.textContent = ''; res.appendChild(el('div', 'vs-ld', 'Đang tra "' + w + '"…'));
    var low = w.toLowerCase();
    var pD = getJ('https://api.dictionaryapi.dev/v2/entries/en/' + enc(low)).then(parseDict, function(){ return null; });
    var pF = getJ('https://api.datamuse.com/words?sp=' + enc(low) + '&md=f&max=1').then(function(j){ var t = j && j[0] && j[0].word === low && (j[0].tags || []).filter(function(x){ return x.indexOf('f:') === 0; })[0]; return t ? parseFloat(t.slice(2)) : null; }, function(){ return null; });
    var pV = getJ('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=' + enc(w)).then(function(j){ return j && j[0] && j[0][0] && j[0][0][0] || ''; }, function(){ return ''; });
    Promise.all([pD, pF, pV]).then(function(r){ if(my !== qseq) return; renderQuick(w, r[0], r[1], r[2]); });
  }
  function renderQuick(w, d, f, vi){
    res.textContent = ''; say('');
    if(!d && !vi){ res.appendChild(el('div', 'vs-ld', 'Chưa tra được từ "' + w + '". Em kiểm tra chính tả hoặc bấm một trang tra ở dưới nha.')); return; }
    var top = el('div', 'vs-top'); top.appendChild(el('b', 'vs-w', w));
    if(d && d.ipa) top.appendChild(el('span', 'vs-ipa', d.ipa));
    var sp = el('button', 'vs-spk', '🔊'); sp.type = 'button'; sp.setAttribute('aria-label', 'Nghe phát âm'); curAudio = d && d.audio ? (d.audio.indexOf('//') === 0 ? 'https:' + d.audio : d.audio) : ''; sp.onclick = function(){ speak(w); }; top.appendChild(sp);
    var lv = estLevel(f); if(lv){ var b = lvBadge('≈' + lv, 'Ước lượng theo độ phổ biến của từ, chỉ để tham khảo. Bấm Phân tích sâu để có mức chính xác hơn.'); b.id = 'vsLvq'; top.appendChild(b); }
    res.appendChild(top);
    if(vi){ var vr = el('div', 'vs-vi'); vr.appendChild(el('span', null, 'Nghĩa: ' + vi)); var use = el('button', 'vs-mini', 'Dùng'); use.type = 'button'; use.onclick = function(){ fm.inp.value = vi; say('Đã điền nghĩa. Em xem lại cho đúng ý nha.', 'good'); }; vr.appendChild(use); res.appendChild(vr); }
    if(d){
      var ml = el('div', 'vs-ml');
      d.meanings.forEach(function(m){ var row = el('div', 'vs-m'); row.appendChild(el('i', 'vs-pos', m.pos));
        var u = el('ul', 'vs-ul'); m.defs.forEach(function(x){ var li = el('li', null, x.d); if(x.e){ var e = el('div', 'vs-ex', '“' + x.e + '”'); var ub = el('button', 'vs-mini', 'Dùng ví dụ'); ub.type = 'button'; ub.onclick = function(){ fe.inp.value = x.e; say('Đã điền ví dụ.', 'good'); }; e.appendChild(ub); li.appendChild(e); } u.appendChild(li); });
        row.appendChild(u); ml.appendChild(row); });
      res.appendChild(ml);
      if(d.syn.length) res.appendChild(el('div', 'vs-syn', 'Từ gần nghĩa: ' + d.syn.join(', ')));
    }
    var deep = el('button', 'vs-deep', '✨ Phân tích sâu: mức B1–C2, dùng khi nào, Writing, Speaking'); deep.type = 'button';
    var out = el('div', 'vs-deepout'); res.appendChild(deep); res.appendChild(out);
    deep.onclick = function(){ runDeep(w, deep, out); };
    var c = deepCache(w); if(c){ deep.hidden = true; renderDeep(out, c, w); }
    else if(!window.__vsDeepOK){ claudeSample().then(function(sm){ if(!sm) deep.hidden = true; }); }
  }
  /* ---- Phân tích sâu bằng Claude: có giới hạn mỗi ngày + nhớ kết quả đã tra ---- */
  var smP = null;
  function claudeSample(){ if(!smP) smP = (window.claude && window.claude.use ? Promise.resolve(window.claude.use('sample')).catch(function(){ return null; }) : Promise.resolve(null)); return smP; }
  function dayk(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var CAP = 20;
  function usedToday(){ try{ var x = JSON.parse(localStorage.getItem('i8-deep-n') || '{}'); return x.d === dayk() ? x.n : 0; }catch(e){ return 0; } }
  function bump(){ try{ localStorage.setItem('i8-deep-n', JSON.stringify({ d: dayk(), n: usedToday() + 1 })); }catch(e){} }
  function deepCache(w){ try{ return JSON.parse(localStorage.getItem('i8-deep-c-' + w.toLowerCase()) || 'null'); }catch(e){ return null; } }
  function deepSave(w, v){ try{ localStorage.setItem('i8-deep-c-' + w.toLowerCase(), JSON.stringify(v)); }catch(e){} }
  function prompt(w){
    return 'You are an IELTS vocabulary coach for Vietnamese learners (band 4.5 to 7). Analyse the English word or phrase: "' + w + '".\n' +
      'Return ONLY one JSON object, no markdown, with exactly these keys:\n' +
      '{"level":"A1|A2|B1|B2|C1|C2 (CEFR level of this word in its most common meaning)","level_note":"Vietnamese, max 15 words, why this level",' +
      '"meaning_vi":"short Vietnamese meaning","definition_en":"one simple English definition (max 20 words)","register":"formal|neutral|informal",' +
      '"use_when":"Vietnamese, 1-2 sentences: when and in what situations to use it",' +
      '"writing":[{"ex":"IELTS Writing Task 2 style sentence using the word","tip":"Vietnamese tip, max 15 words"},{"ex":"...","tip":"..."}],' +
      '"speaking":[{"ex":"natural spoken sentence for IELTS Speaking"},{"ex":"..."}],' +
      '"collocations":["3 to 4 common collocations"],"ipa":"IPA","pron_tip":"Vietnamese tip about stress or hard sounds, max 20 words",' +
      '"watch_out":"Vietnamese, one common mistake or a word it is often confused with, max 25 words"}\n' +
      'Keep every example under 25 words and use simple correct English. If the word is not a real English word, return {"error":"not_a_word"}.';
  }
  function runDeep(w, btn, out){
    if(usedToday() >= CAP){ out.textContent = ''; out.appendChild(el('div', 'vs-ld', 'Hôm nay em đã dùng ' + CAP + ' lượt phân tích sâu rồi. Mai em tiếp tục nha, còn phần tra nhanh bên trên vẫn dùng thoải mái.')); return; }
    btn.disabled = true; out.textContent = ''; out.appendChild(el('div', 'vs-ld', 'Claude đang phân tích…'));
    claudeSample().then(function(sm){
      if(!sm){ btn.disabled = false; out.textContent = ''; out.appendChild(el('div', 'vs-ld', 'Phân tích sâu chưa dùng được trên thiết bị này. Em dùng phần tra nhanh hoặc các trang tra bên dưới nha.')); return; }
      var call = sm.json ? sm.json(prompt(w), { modelTier: 'quick' }) : sm(prompt(w), { modelTier: 'quick' }).then(function(r){ var t = (r && r.text || '').replace(/^```(?:json)?|```$/g, '').trim(); return JSON.parse(t); });
      return Promise.resolve(call).then(function(v){
        btn.disabled = false;
        if(!v || v.error || !v.level){ out.textContent = ''; out.appendChild(el('div', 'vs-ld', 'Em kiểm tra lại chính tả của từ nha.')); return; }
        bump(); deepSave(w, v); btn.hidden = true; renderDeep(out, v, w);
        var q = document.getElementById('vsLvq'); if(q) q.remove();
      });
    }).catch(function(e){ btn.disabled = false; out.textContent = ''; out.appendChild(el('div', 'vs-ld', e && e.code === 'rate_limited' ? 'Đang có nhiều người dùng, em đợi một lúc rồi thử lại nha.' : e && e.code === 'not_granted' ? 'Em chưa cho phép dùng Claude nên chưa phân tích được.' : 'Chưa phân tích được, em thử lại sau nha.')); });
  }
  function renderDeep(out, v, w){
    out.textContent = ''; var box = el('div', 'vs-deepbox');
    var h = el('div', 'vs-top'); h.appendChild(lvBadge(v.level, v.level_note || '')); h.appendChild(el('span', 'vs-reg', v.register || '')); if(v.ipa) h.appendChild(el('span', 'vs-ipa', v.ipa)); box.appendChild(h);
    if(v.level_note) box.appendChild(el('div', 'vs-note', v.level_note));
    if(v.meaning_vi || v.definition_en){ var m = el('div'); if(v.meaning_vi){ var vr = el('div', 'vs-vi'); vr.appendChild(el('span', null, v.meaning_vi)); var ub = el('button', 'vs-mini', 'Dùng'); ub.type = 'button'; ub.onclick = function(){ fm.inp.value = v.meaning_vi; say('Đã điền nghĩa.', 'good'); }; vr.appendChild(ub); m.appendChild(vr); } if(v.definition_en) m.appendChild(el('div', 'vs-ex', v.definition_en)); sec(box, 'Nghĩa', m); }
    if(v.use_when) sec(box, 'Dùng khi nào', el('div', null, v.use_when));
    function exs(arr, withTip){ var u = el('ul', 'vs-ul'); (arr || []).forEach(function(x){ var li = el('li', null, x.ex || ''); if(withTip && x.tip) li.appendChild(el('div', 'vs-tip', x.tip)); var b = el('button', 'vs-mini', 'Dùng ví dụ'); b.type = 'button'; b.onclick = function(){ fe.inp.value = x.ex; say('Đã điền ví dụ.', 'good'); }; li.appendChild(b); u.appendChild(li); }); return u; }
    if(v.writing && v.writing.length) sec(box, '✍️ Dùng trong Writing', exs(v.writing, true));
    if(v.speaking && v.speaking.length) sec(box, '🗣️ Dùng trong Speaking', exs(v.speaking, false));
    if(v.collocations && v.collocations.length) sec(box, 'Cụm hay đi cùng', el('div', null, v.collocations.join(' · ')));
    if(v.pron_tip) sec(box, '🔊 Phát âm', el('div', null, v.pron_tip));
    if(v.watch_out) sec(box, '⚠️ Lưu ý', el('div', null, v.watch_out));
    out.appendChild(box);
  }
  qbtn.onclick = quick;
  sug.onclick = suggest; save.onclick = doSave;
  fw.inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); if(fm.inp.value.trim()) doSave(); else quick(); } });
  fm.inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); doSave(); } });
  fe.inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); doSave(); } });
  panel.addEventListener('keydown', function(e){ if(e.key === 'Escape') toggle(false); });
  btn.onclick = function(){ toggle(); }; x.onclick = function(){ toggle(false); };
  document.addEventListener('mousedown', function(e){ if(!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) toggle(false); });
  document.body.appendChild(btn); document.body.appendChild(panel);
  window.I8_VSEARCH = { open: function(w){ if(w) fw.inp.value = w; toggle(true); } };
})();
