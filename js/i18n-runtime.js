
/* ---------- Runtime i18n: IELTS & Communication in English, Foundation stays Vietnamese ---------- */
(function(){
  var D = window.I8_I18N || {};
  function norm(s){ return String(s).replace(/\s+/g, ' ').trim(); }
  function esc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var exact = Object.create(null), subs = [];
  Object.keys(D).forEach(function(k){
    var n = norm(k); if(!n) return; exact[n] = D[k];
    if(n.length >= 12 && n.indexOf(' ') > 0) subs.push(n);
  });
  subs.sort(function(a, b){ return b.length - a.length; });
  var re = subs.length ? new RegExp(subs.map(esc).join('|'), 'g') : null;
  var VCH = 'ÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝàáâãèéêìíòóôõùúýĂăĐđĨĩŨũƠơƯưẠ-ỹ';
  var VI = new RegExp('[' + VCH + ']');
  var NL = '(?![A-Za-z' + VCH + '])', VW = new RegExp('[A-Za-z' + VCH + ']*[' + VCH + '][A-Za-z' + VCH + ']*', 'g');
  var WD = ['', '', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var RULES = [
    /* câu hay gặp: dịch trọn cả câu, tránh nửa Việt nửa Anh */
    [/^Đề thi thật như IELTS: 3 passage, 40 câu, đếm ngược 60 phút\.?$/, 'Just like the real IELTS: 3 passages, 40 questions, 60-minute countdown.'],
    [/audio chạy một mạch, không tua lại/g, 'the audio plays straight through, no rewinding'], [/nộp xong biết số câu đúng và band/g, 'see your score and band after submitting'], [/nộp xong biết số câu đúng và câu sai/g, 'see right and wrong answers after submitting'],
    [/(\d+) passage, (\d+) câu/g, '$1 passages, $2 questions'], [/(\d+) passage · (\d+) câu/g, '$1 passages · $2 questions'], [/(\d+) phút đếm ngược/g, '$1-minute countdown'],
    [/BÀI KIỂM TRA/g, 'TEST'], [/VIDEO CHỮA BÀI/g, 'REVIEW VIDEO'], [/Video chữa bài/g, 'Review video'], [/: điền từ$/, ': fill in the gaps'], [/: dịch câu$/, ': translate the sentences'],
    [/^Có (\d+) words? due/, 'You have $1 words due'], [/^Có (\d+) từ/, 'You have $1 words'], [/^Khoảng (\d+) (phút|min)/, 'About $1 min'], [/^Tuần (\d+) đến hôm nay$/, 'Week $1 so far'], [/^Ôn (\d+) (từ|words) đến hạn$/, 'Review $1 words due'],
    [/^(✓ )?Học (\d+) ngày$/, '$1Studied on $2 days'], [/(\d+) giờ (\d+) phút/g, '$1 hr $2 min'], [new RegExp('(\\d+) giờ' + NL, 'g'), '$1 hr'],
    [/chuỗi (\d+) ngày/gi, '$1-day streak'], [/^▶ Nghe$/, '▶ Listen'], [/^Tất cả/, 'All'], [/Chuỗi/g, 'Streak'], [/Tuần (\d+)/g, 'Week $1'],
    [/(\d+) đoạn nghe/g, '$1 audio clips'], [/(\d+) tài liệu/g, '$1 resources'], [/(\d+) huy hiệu/g, '$1 badges'],
    [/Next goal: (\d+) ngày/g, 'Next goal: $1 days'], [/Đạt ngày/g, 'Reached on'], [/Chờ ngày (\d+)/g, 'Waiting · day $1'],
    [/^Hết /, ''], [/Học (\d+) từ mới/g, 'Learn $1 new words'], [/Thêm (\d+) words to/g, 'Add $1 words to'],
    [/Còn (\d+) XP to unlock/g, '$1 XP left to unlock'], [/Giá (\d+) XP/g, 'Price: $1 XP'], [/🔒 Cần (\d+) XP/g, '🔒 Needs $1 XP'],
    [/(\d+) nghỉ/g, '$1 resting'], [/🔊 Âm thanh/g, '🔊 Sound'], [/Update week (\d+) · thầy nhắn/g, "Update week $1 · teacher's message"],
    [/Bước (\d) · Làm bài/g, 'Step $1 · Do the exercise'], [/Bước (\d) · Tự sửa/g, 'Step $1 · Self-correct'],
    [/Câu (\d+)–(\d+)/g, 'Questions $1–$2'], [/Câu (\d+) bằng tiếng Anh/g, 'Sentence $1 in English'], [/Chỗ trống câu (\d+)/g, 'Blank, sentence $1'],
    [/Chỗ trống (\d+)/g, 'Blank $1'], [/Câu (\d+)/g, 'Question $1'], [/Bản dịch đoạn (\w+)/g, 'Translation of paragraph $1'],
    [new RegExp('Đoạn ([A-Z0-9]+)' + NL, 'g'), 'Paragraph $1'], [/Dịch P(\d)/g, 'Translate P$1'],
    [/Thêm (.+?) vào sổ từ/g, 'Add $1 to vocabulary notebook'], [/Mục tiêu (\d)/g, 'Goal $1'], [/Thêm (\d+) words nữa: núi/g, 'Add $1 more word: mountain'], [/Bác Hồ/g, 'Ho Chi Minh'], [/Xem hình/g, 'View picture'],
    [new RegExp('(\\d+) từ' + NL, 'g'), '$1 words'], [/(\d+) phút/g, '$1 min'], [new RegExp('(\\d+) ngày' + NL, 'g'), '$1 days'],
    [/^T([2-7]) /, function(_, a){ return WD[+a] + ' '; }], [/^CN /, 'Sun '], [/: chưa vào/, ': not visited'],
    [new RegExp('^([A-Za-z][^()]*?) \\([^()]*[' + VCH + '][^()]*\\)$'), '$1']
  ];
  var cache = Object.create(null), cacheN = 0;
  function tr(s){
    if(!VI.test(s)) return s;
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, ' ');
    if(!core) return s;
    var r = cache[core];
    if(r === undefined){
      r = exact[core];
      if(r === undefined && core.length > 600) r = core;
      if(r === undefined){
        r = re ? core.replace(re, function(x){ return exact[x]; }) : core;
        if(VI.test(r)) for(var i = 0; i < RULES.length; i++) r = r.replace(RULES[i][0], RULES[i][1]);
        if((r.match(VW) || []).length > 3) r = core; /* còn nhiều chữ Việt: đây là câu tiếng Việt (đề bài, lời giảng), để nguyên cả câu */
      }
      if(++cacheN > 6000){ cache = Object.create(null); cacheN = 0; }
      cache[core] = r;
    }
    return r === core ? s : m[1] + r + m[3];
  }
  var active = false, nodes = new Set(), els = new Set(), origT = new WeakMap(), origA = new WeakMap();
  var ATTR = ['title', 'placeholder', 'aria-label', 'alt'];
  function skip(n, attr){
    var e = n.nodeType === 1 ? n : n.parentNode;
    if(!e || !e.closest) return true;
    var t = e.tagName;
    if(t === 'SCRIPT' || t === 'STYLE' || t === 'NOSCRIPT' || (!attr && t === 'TEXTAREA')) return true;
    if(e.closest('.vc-tag,.lbl,.gm-eq')) return !!e.closest('#viewFd');
    return !!e.closest('#viewFd, #viewG9, #g9Tabs, [data-ugc], .gm-mean, .gm-opt, .vc-mean, .vc-ex, .nb-ex, #rvMean, #rvEx, .wc-chip span');
  }
  function doText(n){
    var v = n.nodeValue; if(!v || !VI.test(v) || skip(n)) return;
    var r = tr(v); if(r === v) return;
    if(!origT.has(n)) origT.set(n, v);
    nodes.add(n); n.nodeValue = r;
  }
  function doAttrs(e){
    if(e.nodeType !== 1 || skip(e, 1)) return;
    ATTR.forEach(function(a){
      var v = e.getAttribute(a); if(!v || !VI.test(v)) return;
      var r = tr(v); if(r === v) return;
      var o = origA.get(e); if(!o){ o = {}; origA.set(e, o); }
      if(o[a] == null) o[a] = v;
      els.add(e); e.setAttribute(a, r);
    });
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType === 3){ doText(root); return; }
    if(root.nodeType !== 1) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
    while((n = w.nextNode())){ if(n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function restore(){
    nodes.forEach(function(n){ var o = origT.get(n); if(o != null && n.isConnected) n.nodeValue = o; });
    els.forEach(function(e){ var o = origA.get(e); if(o && e.isConnected) Object.keys(o).forEach(function(a){ e.setAttribute(a, o[a]); }); });
    nodes.clear(); els.clear();
  }
  var TITLE_VI = document.title, tEl = document.querySelector('title'), inT = false;
  function fixTitle(){ if(!active || inT) return; var t = document.title, n = t.replace('Đỉnh núi IETLS', 'IELTS'); if(n !== t){ inT = true; document.title = n; inT = false; } }
  if(tEl) new MutationObserver(fixTitle).observe(tEl, { childList: true, characterData: true, subtree: true });
  function sync(){
    var on = !document.body.classList.contains('zone-fd');
    if(on === active) return; active = on;
    if(on){ walk(document.body); fixTitle(); }
    else { restore(); document.title = document.title.replace('IELTS', 'Đỉnh núi IETLS'); }
  }
  var mo = new MutationObserver(function(recs){
    if(!active) return;
    recs.forEach(function(r){
      if(r.type === 'childList') r.addedNodes.forEach(walk);
      else if(r.type === 'characterData') doText(r.target);
      else if(r.type === 'attributes') doAttrs(r.target);
    });
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('i8:zone', function(){ setTimeout(sync, 0); });
  window.addEventListener('hashchange', function(){ setTimeout(sync, 0); });
  setInterval(function(){ if(nodes.size > 4000){ nodes.forEach(function(n){ if(!n.isConnected) nodes.delete(n); }); } }, 30000);
  active = null; sync();
  window.I8_TR = tr;
})();
