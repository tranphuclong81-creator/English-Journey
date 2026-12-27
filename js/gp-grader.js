/* Bộ chấm câu tiếng Anh (không chấm theo "khớp từng chữ"), dùng cho mọi chỗ web tự soi ngữ pháp.
   V→E: chuẩn hoá câu -> so với đáp án mẫu + biến thể; nếu khác thì kiểm tra (1) ý nghĩa (nhóm từ khoá), (2) lỗi ngữ pháp
        chung (mạo từ, danh từ không đếm được, hoà hợp chủ–vị, dạng động từ, dấu câu...) và lỗi riêng của từng câu.
   E→V: chấm theo mức hiểu: mỗi nhóm ý (số ít/số nhiều, thì, quan hệ...) có gắn chủ điểm; thiếu ý nào ghi lỗi chủ điểm đó. */
(function(root){
  'use strict';
  var TAGNAME = {
    1:'Singular / Plural', 2:'Countable / Uncountable', 3:'Articles (a / an / the / zero)', 4:'Quantifiers',
    5:'Subject–Verb Agreement', 6:'Verb Forms', 7:'Verb Tenses', 8:'Modal Verbs',
    9:'Basic Sentence Structure', 10:'Conjunctions', 11:'Comparatives / Superlatives', 12:'Passive Voice', 13:'Relative Clauses',
    14:'Prepositions', 15:'Pronouns / Determiners', 16:'Gerunds / Infinitives', 17:'Word Forms', 18:'Conditionals', 19:'Complex Sentences', 20:'Punctuation / Sentence Boundaries'
  };
  var GROUPS = [
    ['A', 'Danh từ & lượng từ', [1,2,3,4]],
    ['B', 'Động từ', [5,6,7,8]],
    ['C', 'Cấu trúc câu', [9,10,11,12,13]],
    ['D', 'Ngữ pháp nâng cao & chính xác', [14,15,16,17,18,19,20]]
  ];

  var CONTR = [
    [/\bcan't\b/g,'cannot'],[/\bwon't\b/g,'will not'],[/\bshan't\b/g,'shall not'],[/\blet's\b/g,'let us'],
    [/\b(\w+)n't\b/g,'$1 not'],[/\b(\w+)'re\b/g,'$1 are'],[/\b(\w+)'ve\b/g,'$1 have'],[/\b(\w+)'ll\b/g,'$1 will'],
    [/\b(\w+)'d\b/g,'$1 would'],[/\bi'm\b/g,'i am'],[/\b(it|he|she|that|there|here|what|who)'s\b/g,'$1 is']
  ];
  function normEn(s){
    s = String(s == null ? '' : s).toLowerCase().replace(/[‘’´`]/g, "'").replace(/[“”]/g, '"');
    for(var i = 0; i < CONTR.length; i++) s = s.replace(CONTR[i][0], CONTR[i][1]);
    s = s.replace(/\b(do|does|did|is|are|was|were|have|has|had|should|would|could|must)nt\b/g, '$1 not').replace(/\bcant\b/g, 'cannot').replace(/\bwont\b/g, 'will not');
    s = s.replace(/-/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').replace(/'/g, '').replace(/\s+/g, ' ').trim();
    return s;
  }
  function normVi(s){
    s = String(s == null ? '' : s).toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '');
    return s.replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function re(src){ return new RegExp(src, 'i'); }

  var UNC = 'information|advice|equipment|furniture|knowledge|homework|luggage|evidence|traffic|pollution|money|water|food|rice|progress|research|music|time|work|weather|violence|crime|electricity|housing';
  var PLN = 'students|people|books|cars|jobs|friends|problems|things|ideas|children|places|countries|cities|reasons|ways|days|years|hours|chairs|computers|phones|accidents|tourists|teachers|workers|families|houses|animals|trees|plants|schools|factories|companies|roads|buses|bicycles|vehicles|farmers|bricks|tomatoes|stages|steps|machines|bottles|boxes|trucks|pieces|strips|stems|rivers|clouds|turbines|pipes|gates|caps|seeds|skins|fibres|fibers|sheets|rolls|molds|moulds';
  var UNC_PLURAL = 'informations|advices|equipments|furnitures|knowledges|homeworks|luggages|evidences|progresses|musics';
  var VB = 'go|have|do|make|take|get|need|want|like|think|know|live|work|study|come|become|cause|help|lead|include|provide|require|give|keep|show|use|play|say|see|tell|try|find|feel|increase|decrease|improve|reduce|affect|depend|allow|enjoy|prefer|believe|rise|fall|remain|continue';
  var VBS = 'goes|has|is|makes|takes|gets|needs|wants|likes|thinks|knows|lives|works|studies|comes|becomes|causes|helps|leads|includes|provides|requires|gives|keeps|shows|uses|plays|says|sees|tells|tries|finds|feels|increases|decreases|improves|reduces|affects|depends|allows|enjoys|prefers|believes|rises|falls|remains|continues|reads|writes|speaks|teaches|learns|runs|moves|starts|stops|buys|pays|sells|asks|calls|turns|follows|builds|creates|develops|produces|encourages|supports|protects|prevents|ensures|spends|saves|wastes|travels|visits|meets|joins|attends|leaves|holds|brings|reaches|achieves|completes|finishes|fails|breaks|changes|sends|receives|accepts|agrees|argues|discusses|explains|suggests|recommends|consults|considers|expects|hopes|wishes|chooses|decides|plans|prepares|practises|practices|trains|treats|waits|walks|watches|wears';
  var PAST_IRR = 'went|had|made|took|got|saw|came|studied|worked|lived|used|needed|wanted|gave|found|knew|thought|told|wrote|ate|began|rose|fell|grew|became';

  /* kiểm tra chung, chạy trên câu gốc (raw) + câu chuẩn hoá (n) */
  var VOWEL_EXC_A = /^(uni(?![mdnh])|use|usu|usa|uti|ute|ubi|ura|uri|uro|uku|unan|une|eu|ewe|one|once|uk$|us$|ufo)/;
  var CONS_EXC_AN = /^(hour|honest|honou?r|heir|mba|hr|fm|sms|mp|historic|[a-z]$)/;
  function generic(raw, n, o){
    var E = [], m;
    function add(t, msg, pen, found){ E.push({ t: t, m: msg, p: pen == null ? 2 : pen, f: found || '' }); }
    var words = n.split(' '), ACR = {};
    (String(raw).match(/\b[A-Z]{2,}\b/g) || []).forEach(function(a){ ACR[a.toLowerCase()] = 1; });
    for(var i = 0; i < words.length - 1; i++){
      if(ACR[words[i + 1]]) continue;
      if(words[i] === 'a' && /^[aeiou]/.test(words[i + 1]) && !VOWEL_EXC_A.test(words[i + 1])) add(3, 'Trước từ bắt đầu bằng nguyên âm (' + words[i + 1] + ') phải dùng "an", không dùng "a".', 2, 'a ' + words[i + 1]);
      else if(words[i] === 'an' && /^[bcdfgjklmnpqrstvwxyz]/.test(words[i + 1]) && !CONS_EXC_AN.test(words[i + 1])) add(3, 'Trước từ bắt đầu bằng phụ âm (' + words[i + 1] + ') phải dùng "a", không dùng "an".', 2, 'an ' + words[i + 1]);
    }
    if((m = n.match(re('\\b(' + UNC_PLURAL + ')\\b')))) add(2, '"' + m[1] + '" là danh từ không đếm được, không thêm -s.', 2, m[1]);
    if((m = String(raw).toLowerCase().match(/\b(childs|peoples|mans|womans|foots|tooths|mouses)\b(?!['\u2019])/))) add(1, 'Dạng số nhiều không đúng: "' + m[1] + '" (child → children, people, man → men, woman → women, foot → feet, tooth → teeth, mouse → mice).', 2, m[1]);
    if((m = n.match(re('\\bmany (' + UNC + ')\\b')))) add(4, '"many" chỉ đi với danh từ đếm được số nhiều; "' + m[1] + '" không đếm được → dùng "much" / "a lot of".', 2, 'many ' + m[1]);
    if((m = n.match(re('\\bmuch (' + PLN + ')\\b')))) add(4, '"much" đi với danh từ không đếm được; "' + m[1] + '" đếm được số nhiều → dùng "many" / "a lot of".', 2, 'much ' + m[1]);
    if((m = n.match(re('\\b(few|fewer|a few|several) (' + UNC + ')\\b')))) add(4, '"' + m[1] + '" đi với danh từ đếm được số nhiều, mà "' + m[2] + '" không đếm được.', 2, m[1] + ' ' + m[2]);
    if((m = n.match(re('\\b(little|a little) (' + PLN + ')\\b')))) add(4, '"' + m[1] + '" đi với danh từ không đếm được, mà "' + m[2] + '" đếm được số nhiều → dùng "few" / "a few".', 2, m[1] + ' ' + m[2]);
    if((m = n.match(re('\\bthe amount of (' + PLN + ')\\b')))) add(4, '"the amount of" đi với danh từ không đếm được; với "' + m[1] + '" dùng "the number of".', 2, 'the amount of ' + m[1]);
    if((m = n.match(re('\\ba number of (' + UNC + ')\\b')))) add(4, '"a number of" đi với danh từ đếm được số nhiều; với "' + m[1] + '" dùng "the amount of" / "a large amount of".', 2, 'a number of ' + m[1]);
    // hoà hợp chủ – vị
    if((m = n.match(re('(^|\\b(?:and|that|because|if|when|while|but|as|since|although|though|so|whereas|which) )(he|she|it) (' + VB + ')\\b')))) add(5, 'Chủ ngữ số ít "' + m[2] + '" → động từ phải thêm -s/-es: "' + m[3] + '" → "' + m[3] + 's".', 2, m[2] + ' ' + m[3]);
    if((m = n.match(/\b(they|we|you|people|students|children|these|those|many \w+|several \w+|both \w+) (is|has|does|was)\b/)) && !/^you was$/.test(m[1] + ' ' + m[2]) && !/(?:\b(?:of|each|every|either|neither|one)\s+(?:\w+\s+){0,6}|\b\w+ing\s+(?:\w+\s+){0,2}|\b(?:what|whatever)\s+\w+\s+)$/.test(n.slice(0, m.index))) add(5, 'Chủ ngữ số nhiều "' + m[1] + '" đi với động từ số nhiều (are/have/do/were), không dùng "' + m[2] + '".', 2, m[1] + ' ' + m[2]);
    if((m = n.match(/\b(i) (is|has|does|are)\b/)) && !/\bi am\b/.test(n)) add(5, 'Với chủ ngữ "I" dùng "am/have/do", không dùng "' + m[2] + '".', 2, 'i ' + m[2]);
    if((m = n.match(/\bthere (is|was) (many|several|few|a number|two|three|four|five|six|some \w*[^suis]s|more \w*[^suis]s)\b/)) && !/\bthere (is|was) (?:some|more) news\b/.test(n)) add(5, '"there ' + m[1] + '" đi với danh từ số ít/không đếm được; với số nhiều dùng "there are/were".', 2, 'there ' + m[1] + ' ' + m[2]);
    if((m = n.match(/\bthere (are|were) (a|an|much|little|one) (?!(?:lot|lots|number|few|total|variety|range|series|couple|handful|host|bunch|majority|minority|group|set|pair|great|large|small|huge|wide|vast|good|significant|considerable|growing|limited|big|high|low|substantial|certain|broad|diverse|or|hundred|thousand|million|billion|of|in|more|less|half|third|quarter|fifth|tenth)\b)/))) add(5, '"there ' + m[1] + '" đi với danh từ số nhiều; với số ít dùng "there is/was".', 2, 'there ' + m[1] + ' ' + m[2]);
    // dạng động từ
    if((m = n.match(re('\\b(can|could|should|must|may|might|will|would|do|does|did|not) (' + VBS + ')\\b'))) && !(/^(can|could|should|must|may|might|will|would)$/.test(m[1]) && /^(is|has|does|are|was)$/.test(m[2]))) add(/^(do|does|did|not)$/.test(m[1]) ? 6 : 8, 'Sau "' + m[1] + '" phải dùng động từ nguyên mẫu (không thêm -s/-es).', 2, m[1] + ' ' + m[2]);
    if((m = n.match(/\b(can|could|should|must|may|might|will|would)( not)? to\b/))) add(8, 'Sau động từ khuyết thiếu "' + m[1] + '" không dùng "to".', 2, m[1] + (m[2] || '') + ' to');
    if((m = n.match(re('\\b(did|did not|didnt) (' + PAST_IRR + ')\\b')))) add(6, 'Sau "did / did not" động từ trở về nguyên mẫu, không chia quá khứ.', 2, m[1] + ' ' + m[2]);
    if((m = n.match(/\b(more|most) (bigger|smaller|easier|faster|cheaper|higher|lower|better|worse|larger|longer|older|younger|happier|healthier|safer|harder|busier|heavier|taller|biggest|smallest|easiest|fastest|cheapest|highest|lowest|best|worst|largest|longest|oldest|youngest|happiest|healthiest|safest|hardest|busiest|heaviest|tallest)\b/))) add(11, 'Không dùng "' + m[1] + '" cùng lúc với dạng so sánh -er/-est: "' + m[1] + ' ' + m[2] + '" sai.', 2, m[1] + ' ' + m[2]);
    if((m = n.match(/\b(more) (good|bad)\b(?! than (?:harm|good|bad|evil|ill)\b)/)) ) add(11, 'Dạng so sánh bất quy tắc: good → better, bad → worse.', 2, m[1] + ' ' + m[2]);
    // dấu câu / viết hoa (chỉ phạt 1 điểm)
    var t = String(raw).trim();
    if(o.punct !== false){
      if(t && !/^[A-Z"'(\d\u201c\u2018\[]/.test(t)) add(20, 'Chữ cái đầu câu cần viết hoa.', 1, t.split(/\s+/)[0]);
      if(t && !/[.!?:]["')\u201d\u2019]*$/.test(t)) add(20, 'Cuối câu cần có dấu chấm (.) hoặc dấu câu kết thúc.', 1, '');
      if(/(^|[\s,.;:])i(?!\.e\.)(?=[\s,.;:!?']|$)/.test(t)) add(20, 'Đại từ "I" luôn viết hoa.', 1, 'i');
      var tt = t.replace(/\b(?:[A-Za-z]\.){2,}/g, 'X');
      if((m = tt.match(/\.\s+([a-z]\w*)/)) && !/\b(e\.g|i\.e|etc|vs|approx|fig|cf|mr|mrs|ms|dr|prof)\./i.test(t)) add(20, 'Sau dấu chấm phải viết hoa chữ cái đầu câu mới.', 1, m[1]);
      if(/\w,\w|\w\.[A-Z]/.test(tt) && !/\d[.,]\d/.test(tt)) add(20, 'Sau dấu phẩy / dấu chấm cần có khoảng trắng.', 1, '');
      if(/,\s*(and|but|so)\s*[a-z]+\s*[.?!]?$/i.test('') ) {}
    }
    return E;
  }

  function matchExact(n, list){
    for(var i = 0; i < list.length; i++) if(normEn(list[i]) === n) return true;
    return false;
  }

  /* chấm V→E: it = câu hỏi; ans = bài làm của học sinh */
  /* so với câu mẫu gần nhất: câu giống mẫu mà chỉ hụt hay sai một từ ngữ pháp (thiếu is, are, a, an; is thành are; has thành have; mất s) thì chắc chắn sai.
     Chỉ báo khi từ đứng ngay trước và ngay sau vẫn trùng mẫu, và cách viết của em không có trong câu mẫu nào khác. */
  var BE = { is: 'are', are: 'is', was: 'were', were: 'was', has: 'have', have: 'has', does: 'do', 'do': 'does' }, TDT = { is: 1, are: 1, was: 1, were: 1, am: 1, be: 1, been: 1, has: 1, have: 1, had: 1, will: 1 }, DET = SETG('a an the this that these those my your his her its our their each every some any no one another'), MOT = SETG('a an this that each every one another'), NGOI = SETG('i you we they');
  function SETG(x){ var o = {}; x.split(' ').forEach(function(w){ o[w] = 1; }); return o; }
  function canh(a, b){ /* a: mẫu, b: bài làm. Trả về các chỗ khác nhau [chỉ số a hay -1, chỉ số b hay -1] */
    var n = a.length, m = b.length, D = [], i, j; for(i = 0; i <= n; i++){ D.push([i]); for(j = 1; j <= m; j++) D[i][j] = i ? Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; }
    var o = []; i = n; j = m; while(i || j){ if(i && j && a[i - 1] === b[j - 1] && D[i][j] === D[i - 1][j - 1]){ i--; j--; } else if(i && j && D[i][j] === D[i - 1][j - 1] + 1){ o.unshift([--i, --j]); } else if(i && D[i][j] === D[i - 1][j] + 1){ i--; o.unshift([i, -1, j]); } else { j--; o.unshift([-1, j, i]); } } return o;
  }
  function soMau(n, all){
    var b = n.split(' '), best = null, R = all.map(function(x){ return normEn(x); }); if(b.length > 60) return [];
    R.forEach(function(r){ var a = r.split(' '), o; if(Math.abs(a.length - b.length) > 4) return; o = canh(a, b); if(!best || o.length < best.o.length) best = { a: a, o: o }; });
    if(!best || best.o.length > Math.max(3, Math.floor(best.a.length * .3))) return [];
    var a = best.a, out = [], K = {}, KB = {}; best.o.forEach(function(x){ if(x[0] >= 0) K[x[0]] = 1; if(x[1] >= 0) KB[x[1]] = 1; });
    function bao(t, m, sai, dung){ if(R.some(function(r){ return (' ' + r + ' ').indexOf(' ' + sai + ' ') >= 0; })) return; out.push({ t: [t], m: m, p: 2, f: sai, fix: dung }); }
    best.o.forEach(function(x){
      if(x[0] < 0) return; var i = x[0], w = a[i], tr = i ? a[i - 1] : '', sa = a[i + 1] || '', j = x[1], gan = !K[i - 1] && !K[i + 1]; if(!gan) return;
      function cum(v){ return [tr, v, sa].filter(Boolean).join(' '); }
      if(j < 0){ /* thiếu một từ */
        if(KB[x[2]] || KB[x[2] - 1]) return;
        if(/^ha(s|ve|d)$/.test(w) && !/^(been|gone|done|seen|written|taken|risen|grown|become|given|known|begun|chosen|driven|fallen|eaten|broken|spoken|shown)$/.test(sa)) return; /* bỏ have mà vẫn thành quá khứ đơn thì không chắc sai */
        if((TDT[w] || w === 'a' || w === 'an') && (K[i + 2] || K[i + 3])) return;
        if(TDT[w]) bao(w === 'be' || w === 'been' ? 6 : 9, 'Thiếu "' + w + '" trong câu.', cum(''), cum(w));
        else if(w === 'a' || w === 'an') bao(3, 'Thiếu mạo từ "' + w + '" trước "' + sa + '".', cum(''), cum(w));
        else if(w === 'the' && /^(number|amount|majority|rest|same|most|least|first|second|third|only|main|best|worst|world|government|environment|internet|future|past|sun|end|beginning|[a-z]{3,}est)$/.test(sa) && !/^(interest|request|forest|harvest|protest|honest)$/.test(sa)) bao(3, 'Thiếu "the" trước "' + sa + '".', cum(''), cum(w));
        return;
      }
      var v = b[j]; if(!v) return;
      if(BE[w] === v){ var c = 0; for(var k = Math.max(0, i - 6); k < i; k++) if(K[k]) c++; if(!c) bao(5, 'Động từ chưa hợp với chủ ngữ: ở đây dùng "' + w + '", không dùng "' + v + '".', cum(v), cum(w)); return; }
      if((w === 'a' && v === 'an') || (w === 'an' && v === 'a')){ bao(3, 'Trước "' + sa + '" dùng "' + w + '".', cum(v), cum(w)); return; }
      if(/^(math|maths|lot|lots)$/.test(w) || K[i - 2] || K[i - 3] || K[i - 4]) return;
      var thieuS = w === v + 's' || w === v + 'es' || (/y$/.test(v) && w === v.slice(0, -1) + 'ies'), duS = v === w + 's' || v === w + 'es' || (/y$/.test(w) && v === w.slice(0, -1) + 'ies');
      if(thieuS && v.length > 2 && !DET[tr] && !NGOI[tr]) bao(/^(he|she|it|who|which|that)$/.test(tr) ? 5 : 1, 'Thiếu "s": ở đây viết "' + w + '", không viết "' + v + '".', cum(v), cum(w));
      else if(duS && w.length > 2 && (MOT[tr] || NGOI[tr] || /^(people|children|women|men)$/.test(w))) bao(NGOI[tr] ? 5 : 1, 'Dư "s": ở đây viết "' + w + '", không viết "' + v + '".', cum(v), cum(w));
    });
    return out;
  }

  function gradeVE(it, ans, opts){
    opts = opts || {};
    var raw = String(ans || '').trim();
    var res = { score: 0, c: 0, errors: [], missing: [], pass: false, exact: false, dir: 've' };
    if(!raw || normEn(raw).split(' ').length < 2){ res.errors.push({ t: [9], m: 'Chưa viết thành câu hoàn chỉnh.', f: '' }); return res; }
    var n = normEn(raw);
    var all = [it.ref].concat(it.acc || []);
    var gen = generic(raw, n, opts), E = [];
    if(matchExact(n, all)){
      res.exact = true; res.c = 1;
    } else {
      // nghĩa
      var gs = it.g || [], tw = 0, got = 0;
      gs.forEach(function(g){
        var r = typeof g === 'string' ? g : g[0], w = (typeof g === 'string' || g[1] == null) ? 1 : g[1];
        tw += w;
        var ok = false; try{ ok = re(r).test(n); }catch(e){ ok = true; }
        if(ok) got += w; else res.missing.push(r);
      });
      res.c = tw ? got / tw : 1;
      // lỗi riêng của câu
      (it.chk || []).forEach(function(c){
        if(c.i && !re(c.i).test(n)) return;
        var hit = null;
        if(c.b){ var mm = n.match(re(c.b)); if(mm) hit = mm[0]; }
        else if(c.n){ if(!re(c.n).test(n)) hit = ''; }
        if(hit !== null) E.push({ t: c.t, m: c.m, p: c.p == null ? 2 : c.p, f: hit, fix: c.fix || '' });
      });
    }
    (it.rc || []).forEach(function(c){ var mm = raw.match(re(c.b)); if(mm) E.push({ t: c.t, m: c.m, p: c.p == null ? 1 : c.p, f: mm[0] }); });
    // gộp lỗi chung + riêng, mỗi chủ điểm trong 1 câu chỉ phạt 1 lần cho lỗi giống nhau
    var seen = {};
    gen.forEach(function(e){ E.push({ t: [e.t], m: e.m, p: e.p, f: e.f }); });
    // bộ bắt lỗi mở rộng (js/gram-plus.js): bắt thêm MỌI lỗi cơ bản, không chỉ lỗi đầu tiên của từng kiểu
    if(!res.exact && typeof window !== 'undefined' && window.GRAM_PLUS){
      try{
        window.GRAM_PLUS.check(raw, {}).forEach(function(e){
          var f = String(e.f || '').toLowerCase().replace(/\s+/g, ' ').trim();
          var dup = false;
          E.forEach(function(x){
            var xf = String(x.f || '').toLowerCase().replace(/\s+/g, ' ').trim();
            if((x.t || []).some(function(tg){ return (e.t || []).indexOf(tg) >= 0; }) && (!f || !xf || xf.indexOf(f) >= 0 || f.indexOf(xf) >= 0)){
              dup = true;
              if(!x.fix && e.x && e.f){ x.fix = e.x; x.f = e.f; }   // lấy gợi ý sửa của bộ mở rộng cho lỗi đã có
            }
          });
          if(!dup) E.push({ t: e.t || [], m: e.m, p: e.p == null ? 1 : Math.min(e.p, 2), f: e.f || '', fix: e.x || '' });
        });
      }catch(err){}
    }
    if(!res.exact) try{
      soMau(n, all).forEach(function(e){ var f = e.f; if(E.some(function(x){ var y = normEn(x.f || ''); return y && (f.indexOf(y) >= 0 || y.indexOf(f) >= 0) && (x.t || []).some(function(z){ return z === e.t[0] || (z === 5 || z === 9 || z === 6 || z === 12) && (e.t[0] === 5 || e.t[0] === 9 || e.t[0] === 6); }); })) return; E.push(e); });
    }catch(err){}
    var pen = 0;
    E.forEach(function(e){
      var key = e.t.join(',') + '|' + e.m;
      if(seen[key]) return; seen[key] = 1;
      res.errors.push({ t: e.t, m: e.m, f: e.f || '', fix: e.fix || '' });
      pen += e.p;
    });
    var meaningOnly = res.c < 0.8;
    var s = 10 * res.c - pen;
    if(res.c < 0.5) s = Math.min(s, 4);
    s = Math.max(0, Math.min(10, Math.round(s)));
    if(res.errors.length && s === 10) s = 9;
    res.score = s;
    res.meaning = meaningOnly;
    res.pass = res.errors.length === 0 && res.c >= 0.8;
    if(res.exact && !res.errors.length){ res.score = 10; res.pass = true; }
    return res;
  }

  /* chấm E→V: nhóm ý, mỗi nhóm {r, t:[tag]|null, m, w} */
  function gradeEV(it, ans){
    var raw = String(ans || '').trim();
    var res = { score: 0, c: 0, errors: [], missing: [], pass: false, dir: 'ev' };
    var n = normVi(raw);
    if(!n || n.split(' ').length < 2){ res.errors.push({ t: [9], m: 'Chưa dịch thành câu hoàn chỉnh.', f: '' }); return res; }
    var tw = 0, got = 0, tagBad = 0;
    (it.g || []).forEach(function(g){
      var w = g.w == null ? 1 : g.w; tw += w;
      var ok = false; try{ ok = re(g.r).test(n); }catch(e){ ok = true; }
      if(ok) got += w;
      else if(g.t && g.t.length){ tagBad++; res.errors.push({ t: g.t, m: g.m, f: '', fix: g.fix || '' }); }
      else res.missing.push(g.m || g.r);
    });
    res.c = tw ? got / tw : 1;
    var s = Math.round(10 * res.c);
    if(res.c < 0.5) s = Math.min(s, 4);
    if(tagBad && s === 10) s = 9;
    res.score = Math.max(0, Math.min(10, s));
    res.pass = tagBad === 0 && res.c >= 0.8;
    res.meaning = res.c < 0.8;
    // ý không gắn chủ điểm bị thiếu => lỗi nghĩa (chưa hiểu từ/ý)
    (it.g || []).forEach(function(g){ if(!(g.t && g.t.length)){ var ok = false; try{ ok = re(g.r).test(n); }catch(e){ ok = true; } if(!ok) res.errors.push({ t: [], m: g.m || 'Thiếu ý trong câu.', f: '', fix: '', meaning: true }); } });
    return res;
  }

  function grade(it, ans, opts){ return it.d === 'ev' ? gradeEV(it, ans) : gradeVE(it, ans, opts); }

  var API = { TAGNAME: TAGNAME, GROUPS: GROUPS, generic: generic, normEn: normEn, normVi: normVi, grade: grade, soMau: soMau, gradeVE: gradeVE, gradeEV: gradeEV };
  if(typeof module !== 'undefined' && module.exports) module.exports = API;
  root.GPG = API;
})(typeof window !== 'undefined' ? window : globalThis);
