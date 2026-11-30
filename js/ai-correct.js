/* Sửa lỗi chi tiết bằng Claude cho mọi bài Writing (Task 1 process · Grammar Practice · Viết body Task 2).
   - Mỗi lỗi một dòng: chỗ sai → cách sửa · chủ điểm · vì sao sai · quy tắc cần nhớ; cuối mỗi câu có câu đã sửa hoàn chỉnh.
   - Bộ luật (WXCHK._grammar / GPG) vẫn chạy trước; lỗi của bộ luật được gửi kèm để Claude kiểm tra lại (bỏ báo oan, thêm lỗi còn thiếu).
   - Sổ lỗi: mọi lỗi được ghi theo chủ điểm (localStorage i8_errbook_<uid>), và trước khi viết bài mới học sinh thấy "lỗi em hay mắc".
   - Không có Claude (chưa cấp quyền, hết lượt, lỗi mạng) → trả về null, nơi gọi giữ nguyên kết quả của bộ luật.
   API: AICORR.run(opts) -> Promise<result|null>; AICORR.html(result) -> chuỗi HTML; AICORR.log(result, src); AICORR.reminder() -> HTML;
        AICORR.setUid(uid); AICORR.css(); AICORR.count(result) -> số lỗi. */
(function(){
'use strict';
var TAGX = { 21: 'Spelling (chính tả)', 22: 'Word Choice / Meaning (dùng từ, nghĩa)' };
function tagName(t){ return (window.GPG && window.GPG.TAGNAME && window.GPG.TAGNAME[t]) || TAGX[t] || 'Grammar'; }
function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
var NUM = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';
function num(i){ return i < NUM.length ? NUM.charAt(i) : '(' + (i + 1) + ')'; }

var uid = 'guest';
function setUid(u){ uid = u || 'guest'; try{ if(window.WLEDGER) window.WLEDGER.setUid(uid); }catch(e){} }

/* ---------- gọi Claude ---------- */
var smP = null;
function host(){ var c = window.claude; if(c && typeof c.use === 'function') return c; try{ if(window.parent && window.parent !== window && window.parent.claude && typeof window.parent.claude.use === 'function') return window.parent.claude; }catch(e){} return null; }
function sampleFn(){ if(!smP){ var c = host(); smP = c ? Promise.resolve(c.use('sample')).catch(function(){ return null; }) : Promise.resolve(null); } return smP; }

var TAGLIST = '1 Singular/Plural (s/es of nouns), 2 Countable/Uncountable, 3 Articles (a/an/the/missing article), 4 Quantifiers (many/much/few/less…), 5 Subject–Verb Agreement (incl. missing -s/-es on verbs), ' +
 '6 Verb Forms (modal + V, to + V, V-ing after prepositions, wrong past participle), 7 Tenses (wrong tense, mixed present/past), 8 Modal Verbs, 9 Basic Sentence Structure (missing subject/verb, fragments, illogical subject, word order), ' +
 '10 Conjunctions/Linking words, 11 Comparatives/Superlatives, 12 Passive Voice, 13 Relative Clauses, 14 Prepositions, 15 Pronouns/Determiners (their/they/this/these…), 16 Gerunds/Infinitives, ' +
 '17 Word Forms (noun/adjective/adverb/verb confusion), 18 Conditionals, 19 Complex Sentences, 20 Punctuation/Capitalization/run-on sentences/comma splices, 21 Spelling, 22 Word Choice/Meaning (wrong word, unclear or illogical meaning, redundancy, informal word)';

function buildPrompt(o){
  var p = 'You are an experienced IELTS writing teacher correcting the work of a Vietnamese student (band 4-6). Your job is to find EVERY mistake so the student can fix all of them and never repeat them.\n' +
   (o.kind === 'task1' ? 'Task: IELTS Writing Task 1 describing a process diagram (passive voice and sequencing words are expected; personal opinions are not appropriate).\n' :
    o.kind === 'body' ? 'Task: one body paragraph of an IELTS Writing Task 2 essay (academic style).\n' :
    'Task: translate ONE Vietnamese sentence into English.\nVietnamese sentence: "' + (o.vi || '') + '"\nA model answer (other correct wordings are also fine): "' + (o.ref || '') + '"\n') +
   'Check every sentence word by word for: articles (a/an/the or a missing article), singular/plural and missing -s/-es, countable/uncountable nouns, subject-verb agreement, tense and mixed past/present, verb forms after modals/to/prepositions, passive voice, word form (e.g. flexible vs flexibility), wrong or unclear word choice, illogical subject (e.g. a thing doing a human action), prepositions, pronouns, comparatives, relative clauses, linking words, sentence fragments, run-on sentences and comma splices, capitalization, punctuation, spelling, contractions and informal words in academic writing, redundant words.\n' +
   'Rules:\n' +
   '- Report only real mistakes. Do not change correct words just because another wording is nicer. A correct sentence has an empty "errors" list.\n' +
   '- One item per mistake, even when one sentence has many mistakes. Do not merge different mistakes into one item.\n' +
   '- "wrong": copy the exact words from the student\'s sentence (same spelling and case), the shortest span that contains the mistake (1-6 words). For a missing word, include the neighbouring word(s) (e.g. wrong "follow lesson", right "follow lessons"). For a missing full stop use the last word (e.g. wrong "like", right "like.").\n' +
   '- "right": the words that replace "wrong" in the corrected sentence.\n' +
   '- "tag": one number from this list: ' + TAGLIST + '.\n' +
   '- "why": Vietnamese, one short sentence explaining why it is wrong in this sentence.\n' +
   '- "rule": Vietnamese, one short general rule to remember so the student does not repeat the mistake (e.g. "Sau can/might/should luôn dùng động từ nguyên mẫu.").\n' +
   '- "fixed": the whole sentence corrected with as few changes as possible, keeping the student\'s ideas and words. If a fragment cannot be fixed safely, complete it in the simplest natural way.\n' +
   (o.kind === 'sentence' ? '- Also set "meaning_ok" to false if the English does not express the full meaning of the Vietnamese sentence, and explain what is missing or wrong in "meaning_note" (Vietnamese). A correct translation that differs from the model answer is still correct.\n' : '') +
   (o.hints && o.hints.length ? 'A simple rule-based checker flagged these possible problems. They may contain false alarms: include them only if they are real mistakes, and add every mistake it missed:\n' + o.hints.slice(0, 40).map(function(x){ return '- "' + x.f + '": ' + x.m; }).join('\n') + '\n' : '') +
   'Return ONLY one JSON object, no markdown:\n' +
   '{"sentences":[{"s":"<the original sentence, copied exactly>","fixed":"...","errors":[{"wrong":"...","right":"...","tag":3,"why":"...","rule":"..."}]}]' +
   (o.kind === 'sentence' ? ',"meaning_ok":true,"meaning_note":""' : '') +
   ',"summary":"Vietnamese, 1-2 sentences: the kinds of mistakes this student makes most and what to focus on"}\n' +
   'Include every sentence of the text in the original order, including correct ones.\n\n' +
   'Student\'s text:\n"""\n' + o.text + '\n"""';
  return p;
}

function parseJSON(t){
  t = String(t || '').replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim();
  try{ return JSON.parse(t); }catch(e){}
  var a = t.indexOf('{'), b = t.lastIndexOf('}');
  if(a >= 0 && b > a){ try{ return JSON.parse(t.slice(a, b + 1)); }catch(e){} }
  return null;
}
function clean(v, o){
  if(!v || !Array.isArray(v.sentences)) return null;
  var S = v.sentences.map(function(x){
    var s = String(x && x.s || '').trim(), errs = (x && Array.isArray(x.errors) ? x.errors : []).map(function(e){
      var t = parseInt(e && e.tag, 10); if(!(t >= 1 && t <= 22)) t = 22;
      return { wrong: String(e && e.wrong || '').trim(), right: String(e && e.right || '').trim(), t: t, why: String(e && e.why || '').trim(), rule: String(e && e.rule || '').trim() };
    }).filter(function(e){ return (e.wrong || e.right) && e.wrong !== e.right && (e.why || e.rule); });
    return { s: s, fixed: String(x && x.fixed || '').trim(), errors: errs };
  }).filter(function(x){ return x.s; });
  var r = { sentences: S, summary: String(v.summary || '').trim(), kind: o.kind };
  if(o.kind === 'sentence'){ r.meaningOk = v.meaning_ok !== false; r.meaningNote = String(v.meaning_note || '').trim(); }
  return r;
}

var MEMO = {}, DAYCAP = 80;
function dayk(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function used(){ try{ var x = JSON.parse(localStorage.getItem('i8_aicorr_n') || '{}'); return x.d === dayk() ? x.n : 0; }catch(e){ return 0; } }
function bump(){ try{ localStorage.setItem('i8_aicorr_n', JSON.stringify({ d: dayk(), n: used() + 1 })); }catch(e){} }

/* o: {text, kind:'task1'|'body'|'sentence', vi, ref, hints:[{f,m}]}  → Promise<result|null>; result.fail = lý do nếu không gọi được */
function run(o){
  var text = String(o.text || '').trim(); if(!text) return Promise.resolve(null);
  var k = o.kind + '|' + (o.vi || '') + '|' + text;
  if(MEMO[k]) return Promise.resolve(MEMO[k]);
  if(used() >= DAYCAP) return Promise.resolve({ fail: 'cap' });
  return sampleFn().then(function(sm){
    if(!sm) return { fail: 'none' };
    var opts = { modelTier: o.kind === 'sentence' ? 'default' : 'default' };
    return Promise.resolve(sm(buildPrompt(o), opts)).then(function(r){
      var v = clean(parseJSON(r && r.text), o);
      if(!v) return { fail: 'parse' };
      bump(); MEMO[k] = v; return v;
    });
  }).catch(function(e){ return { fail: (e && e.code) || 'error' }; });
}
function ok(r){ return !!(r && !r.fail && r.sentences); }
function count(r){ return ok(r) ? r.sentences.reduce(function(a, x){ return a + x.errors.length; }, 0) : 0; }
function failMsg(r){
  var c = r && r.fail;
  return c === 'not_granted' ? 'Em chưa cho phép dùng Claude nên chưa sửa chi tiết được (đang dùng bộ chấm cơ bản).' :
    c === 'rate_limited' ? 'Đang có nhiều người dùng, em đợi một lát rồi chấm lại để xem phần sửa chi tiết nhé.' :
    c === 'cap' ? 'Hôm nay em đã dùng hết lượt sửa chi tiết. Mai em chấm tiếp nhé (bộ chấm cơ bản vẫn chạy).' :
    c === 'none' ? 'Thiết bị này chưa dùng được phần sửa chi tiết bằng Claude (đang dùng bộ chấm cơ bản).' :
    'Chưa sửa chi tiết được lần này, em bấm chấm lại sau nhé (đang dùng bộ chấm cơ bản).';
}

/* ---------- hiển thị ---------- */
function markSentence(s, errs){
  var out = String(s), ph = [];
  errs.forEach(function(e, i){
    if(!e.wrong) return;
    var w = e.wrong.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    var rx = new RegExp('(^|[^A-Za-z\\u0001])(' + w + ')(?![A-Za-z])', /^[A-Z]/.test(e.wrong) ? '' : 'i'), m = rx.exec(out);
    if(!m){ rx = new RegExp('(^|[^A-Za-z\\u0001])(' + w + ')(?![A-Za-z])', 'i'); m = rx.exec(out); }
    if(!m) return;
    ph.push({ txt: m[2], i: i });
    out = out.slice(0, m.index) + m[1] + '\u0001' + (ph.length - 1) + '\u0002' + out.slice(m.index + m[0].length);
  });
  return esc(out).replace(/\u0001(\d+)\u0002/g, function(_, k){ var p = ph[+k]; return '<mark class="ac-m">' + esc(p.txt) + '<sup>' + num(p.i) + '</sup></mark>'; });
}
function diffBold(a, b){
  var A = String(a).split(/\s+/).filter(Boolean), B = String(b).split(/\s+/).filter(Boolean), L = [], i, j;
  for(i = 0; i <= A.length; i++) L.push(new Array(B.length + 1).fill(0));
  for(i = A.length - 1; i >= 0; i--) for(j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var out = []; i = 0; j = 0;
  while(j < B.length){ if(i < A.length && A[i] === B[j]){ out.push(esc(B[j])); i++; j++; } else if(i < A.length && L[i + 1][j] >= L[i][j + 1]){ i++; } else { out.push('<b>' + esc(B[j]) + '</b>'); j++; } }
  return out.join(' ').replace(/<\/b> <b>/g, ' ');
}
function html(r, opt){
  opt = opt || {};
  if(!ok(r)) return '<div class="ac-note">' + esc(failMsg(r)) + '</div>';
  var n = count(r), bad = r.sentences.filter(function(x){ return x.errors.length; }), good = r.sentences.length - bad.length;
  var h = '<div class="ac">';
  h += '<div class="ac-head">🤖 Sửa chi tiết: <b>' + n + ' lỗi</b> trong ' + bad.length + '/' + r.sentences.length + ' câu' + (opt.title ? ' · ' + esc(opt.title) : '') + '</div>';
  if(r.kind === 'sentence' && r.meaningOk === false) h += '<div class="ac-mean">📝 Ý nghĩa: ' + esc(r.meaningNote || 'Câu của em chưa diễn đạt đủ ý của câu tiếng Việt.') + '</div>';
  if(!n && !(r.kind === 'sentence' && r.meaningOk === false)) h += '<div class="ac-good">✅ Không còn lỗi nào. Rất tốt!</div>';
  bad.forEach(function(x, si){
    h += '<div class="ac-s"><div class="ac-orig">' + (r.sentences.length > 1 ? '<span class="ac-sn">Câu ' + (r.sentences.indexOf(x) + 1) + '</span> ' : '') + markSentence(x.s, x.errors) + '</div><ol class="ac-list">';
    x.errors.forEach(function(e, i){
      h += '<li><span class="ac-n">' + num(i) + '</span><div><div class="ac-fix">' + (e.wrong ? '<s>' + esc(e.wrong) + '</s>' : '<i>(thiếu)</i>') + ' → <b>' + esc(e.right || '(bỏ)') + '</b>' +
        (e.t <= 20 ? ' <button type="button" class="ac-tag" data-jump="' + e.t + '" title="Luyện chủ điểm này">' + esc(tagName(e.t)) + ' ➜</button>' : ' <span class="ac-tag">' + esc(tagName(e.t)) + '</span>') + '</div>' +
        (e.why ? '<div class="ac-why">' + esc(e.why) + '</div>' : '') + (e.rule ? '<div class="ac-rule">📌 Quy tắc: ' + esc(e.rule) + '</div>' : '') + '</div></li>';
    });
    h += '</ol>' + (x.fixed ? '<div class="ac-ok">✅ Câu đúng: ' + diffBold(x.s, x.fixed) + '</div>' : '') + '</div>';
  });
  if(good && bad.length) h += '<div class="ac-note">✔ ' + good + ' câu còn lại không có lỗi.</div>';
  if(r.summary && n) h += '<div class="ac-sum">💡 ' + esc(r.summary) + '</div>';
  if(n) h += '<div class="ac-note">Em sửa <b>từng lỗi</b> theo thứ tự ①②③… rồi chấm lại. Đọc kỹ dòng 📌 Quy tắc để lần sau không mắc lại.</div>';
  return h + '</div>';
}

/* ---------- sổ lỗi ---------- */
function bkKey(){ return 'i8_errbook_' + uid; }
function book(){ try{ var b = JSON.parse(localStorage.getItem(bkKey()) || 'null'); if(b && b.t) return b; }catch(e){} return { t: {}, n: 0 }; }
function log(r, src){
  if(!ok(r)) return;
  var b = book(), add = 0;
  r.sentences.forEach(function(x){ x.errors.forEach(function(e){
    var o = b.t[e.t] || (b.t[e.t] = { n: 0, ex: [] }); o.n++; add++;
    o.ex.unshift({ w: e.wrong, r: e.right, rule: e.rule, src: src || '', at: Date.now() });
    if(o.ex.length > 6) o.ex.length = 6;
  }); });
  if(!add) return; b.n += add;
  try{ var WL = window.WLEDGER || (window.parent && window.parent.WLEDGER); if(WL) WL.recordAI(r, src); }catch(e){}
  try{ localStorage.setItem(bkKey(), JSON.stringify(b)); }catch(e){}
  try{ window.dispatchEvent(new CustomEvent('i8:errbook')); }catch(e){}
}
function reminder(maxN){
  var b = book(), ks = Object.keys(b.t).sort(function(x, y){ return b.t[y].n - b.t[x].n; }).slice(0, maxN || 3);
  if(!ks.length) return '';
  var h = '<details class="ac-rem"><summary>⚠️ Trước khi viết, nhớ ' + ks.length + ' lỗi em hay mắc nhất</summary><ul>';
  ks.forEach(function(k){ var o = b.t[k], e = o.ex[0] || {};
    h += '<li><b>' + esc(tagName(+k)) + '</b> · ' + o.n + ' lần' + (e.w || e.r ? '<div>Ví dụ: <s>' + esc(e.w) + '</s> → <b>' + esc(e.r) + '</b></div>' : '') + (e.rule ? '<div class="ac-rule">📌 ' + esc(e.rule) + '</div>' : '') + '</li>'; });
  return h + '</ul></details>';
}

function css(){
  if(document.getElementById('ac-css')) return;
  var s = document.createElement('style'); s.id = 'ac-css';
  s.textContent = '.ac b,.ac s,.ac-rem b,.ac-rem s{display:inline;margin:0}.ac{margin:10px 0;text-align:left;color:var(--ink,#2b2118)}.ac-head{font-weight:900;font-size:16px;margin:0 0 8px}' +
   '.ac-s{border:2px solid #f0b4ab;background:#fff8f6;border-radius:12px;padding:10px 12px;margin:8px 0;line-height:1.55;font-size:15px}' +
   '.ac-orig{font-style:italic;margin-bottom:6px}.ac-sn{font-style:normal;font-size:12px;font-weight:800;background:#2b2118;color:#fff;border-radius:99px;padding:1px 8px}' +
   '.ac-m{background:#ffe08a;border-radius:3px;padding:0 2px;font-style:normal}.ac-m sup{color:#c0392b;font-weight:900;margin-left:1px}' +
   '.ac-list{list-style:none;margin:6px 0;padding:0}.ac-list li{display:flex;gap:8px;align-items:flex-start;border-top:1px dashed #e6c9bf;padding:6px 0}' +
   '.ac-n{flex:0 0 auto;font-weight:900;color:#c0392b;font-size:17px;line-height:1.3}.ac-fix s{color:#c0392b}.ac-fix b{color:#1f8a43}' +
   '.ac-tag{display:inline-block;font:inherit;font-size:11.5px;font-weight:800;background:#2b2118;color:#fff;border:0;border-radius:99px;padding:1px 8px;margin-left:4px;cursor:pointer;vertical-align:1px}span.ac-tag{cursor:default;background:#6b5a45}' +
   '.ac-why{font-size:14px}.ac-rule{font-size:13.5px;color:#6b4a12;background:#fff4d6;border-radius:6px;padding:2px 6px;margin-top:3px;display:inline-block}' +
   '.ac-ok{background:#eefaf1;border:2px solid #9ad3a8;border-radius:8px;padding:6px 9px;margin-top:6px}.ac-ok b{background:#c9f0d3;border-radius:3px;padding:0 2px}' +
   '.ac-good{border:2px solid #9ad3a8;background:#eefaf1;border-radius:10px;padding:10px 12px;font-weight:700}.ac-mean{border:2px solid #f0c27a;background:#fff7e6;border-radius:10px;padding:8px 11px;margin:6px 0}' +
   '.ac-sum{background:#f3ecff;border:2px solid #cdb9f5;border-radius:10px;padding:8px 11px;margin:8px 0}.ac-note{font-size:13.5px;color:#6b5a45;margin:8px 0}' +
   '.ac-load{border:2px dashed #cdb9f5;border-radius:10px;padding:10px 12px;margin:8px 0;font-weight:700;color:#5b3fa0}' +
   '.ac-rem{border:2px solid #f0c27a;background:#fff7e6;border-radius:10px;padding:8px 11px;margin:0 0 10px;text-align:left;color:#2b2118}.ac-rem summary{cursor:pointer;font-weight:800}.ac-rem ul{margin:6px 0 0;padding-left:18px}.ac-rem li{margin:5px 0;font-size:14px}.ac-rem s{color:#c0392b}.ac-rem b{color:inherit}';
  document.head.appendChild(s);
}
var LOADING = '<div class="ac-load">🤖 Claude đang đọc từng câu và sửa chi tiết từng lỗi… (khoảng 10–30 giây)</div>';

window.AICORR = { run: run, html: html, log: log, reminder: reminder, setUid: setUid, css: css, count: count, ok: ok, failMsg: failMsg, LOADING: LOADING, _prompt: buildPrompt, _clean: clean, _parse: parseJSON };
})();
