/* Bộ kiểm lỗi bổ sung cho "Viết body Task 2": bắt thêm các lỗi hay gặp của người Việt trong cả đoạn văn
   (danh từ đếm được thiếu mạo từ / sai số ít–số nhiều, modal + V-ed, chủ ngữ số nhiều + động từ số ít).
   Chỉ dựa trên danh sách danh từ đếm được thông dụng để hạn chế bắt oan. Trả về [{s, e:[{t,m,p,f}]}] giống WXCHK._grammar. */
(function(root){
'use strict';
var SING = ('animal turtle bag student child person country city company worker employee employer tradition festival skill job problem solution parent teacher university course lecture '+
 'phone smartphone screen doctor patient consumer customer colleague candidate platform headline prison criminal village film habit benefit advantage disadvantage reason idea report '+
 'road vehicle street park gym price option vegetable drink bottle product factory machine website video game friend neighbour neighbor graduate citizen teenager adult youngster resident '+
 'owner manager leader member driver passenger tourist visitor writer artist player athlete scientist expert researcher bag lesson exam subject degree qualification university college '+
 'hospital nurse firm brand shop supermarket market farmer pupil kid boy girl man woman').split(/\s+/);
var IRR = {child:'children',person:'people',man:'men',woman:'women'};
var SG = {}, PL = {};
SING.forEach(function(w){ if(!w) return; SG[w] = 1; var p = IRR[w] || (/[^aeiou]y$/.test(w) ? w.slice(0,-1) + 'ies' : /(s|x|ch|sh)$/.test(w) ? w + 'es' : w + 's'); PL[p] = w; });
delete PL.people; delete PL.men; delete PL.women;   // đã có luật riêng trong bộ chấm chung
var DET = /^(the|a|an|this|that|these|those|my|your|his|her|its|our|their|each|every|another|one|any|some|no|such|what|which|whose|many|much|more|most|other|both|either|neither|all|several|few|little|own)$/;
var PREP = /^(of|in|for|on|with|from|by|to|about|among|between|at|into|than|like|as|per|against|through|during|after|before|without|within)$/;
var SVERB = 'is|has|does|was|takes|makes|causes|leads|gives|helps|shows|needs|wants|becomes|affects|increases|reduces|requires|provides|gets|uses|plays|keeps|tends|seems|remains|continues|prefers|loses|lives|works|spends|costs|brings|creates|improves|damages|harms|suffers|enjoys|finds|feels|spreads|dies|goes|comes|says|knows|thinks';
var QUANT = 'many|several|various|numerous|few|a few|both|two|three|four|five|six|seven|eight|nine|ten|hundreds of|thousands of|millions of|a lot of|lots of|a number of|these|those|dozens of|plenty of';
var ADJ = '(?:(?:young|small|big|large|local|modern|other|different|new|old|poor|rich|wild|marine|international|foreign|famous|major|many|young|young|unemployed|private|public|single-use|plastic|cloth|fast|junk|unhealthy|healthy) )?';
var LA = '(?=\\s(?:is|are|was|were|has|have|can|will|should|must|may|could|would|might|does|do|did|die|live|suffer|eat|use|buy|go|come|need|want|think|know|get|take|make|become|feel|find|spend|work|play|cause|lead|help|prefer|choose|lose|face|earn|see|say|show|tend|often|usually|also|always|never|really|easily|and|or|but|to|in|of|for|on|by|with|at|from|because|that|which|who|when|while|if|as|than)\\b|[,.;:!?]|$)';
var NOUNS_S = Object.keys(SG).join('|'), NOUNS_P = Object.keys(PL).join('|');
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); }

function sentenceRules(raw){
  var E = [], low = raw.toLowerCase().replace(/[“”]/g,'"').replace(/[’‘]/g,"'"), m, seen = {};
  function add(t, msg, f){ var k = t + msg; if(seen[k]) return; seen[k] = 1; E.push({ t: [t], m: msg, p: 2, f: f || '' }); }
  /* 1) modal + V-ed / V-ing / V3: "should banned" */
  if((m = low.match(/\b(should|must|can|could|will|would|may|might|shall|cannot) ((?!be\b)[a-z]{3,}(?:[^e]ed|ied)|[a-z]{3,}ing)\b/)) && !/^(need|feed|speed|bleed|breed|proceed|exceed|succeed|indeed|seed|weed|bed|red|hundred|sled|shed)$/.test(m[2]) && !/^(thing|something|anything|nothing|everything|king|spring|string|bring|sing|ring|wing|swing|sting|cling|fling)$/.test(m[2]))
    add(8, 'Sau "' + m[1] + '" phải dùng động từ nguyên mẫu (không -ed / -ing): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + m[2].replace(/(ied)$/, 'y').replace(/(ing)$/, '').replace(/([^e])ed$/, '$1') + '…" (hoặc dùng bị động: ' + m[1] + ' be + V3).', m[1] + ' ' + m[2]);
  /* 2) từ chỉ số lượng + danh từ số ít: "many animal", "a lot of turtle" */
  if((m = low.match(new RegExp('\\b(' + QUANT + ') ' + ADJ + '(' + NOUNS_S + ')' + LA))))
    add(2, '"' + m[1] + '" đi với danh từ đếm được SỐ NHIỀU: "' + m[2] + '" → "' + (IRR[m[2]] || (/[^aeiou]y$/.test(m[2]) ? m[2].slice(0,-1) + 'ies' : /(s|x|ch|sh)$/.test(m[2]) ? m[2] + 'es' : m[2] + 's')) + '".', m[0]);
  /* 3) a/an/each/every + danh từ số nhiều */
  if((m = low.match(new RegExp('\\b(a|an|every|each|another|one) ' + ADJ + '(' + NOUNS_P + ')' + LA))))
    add(2, '"' + m[1] + '" đi với danh từ SỐ ÍT: "' + m[2] + '" → "' + PL[m[2]] + '".', m[0]);
  /* 4) chủ ngữ số nhiều + động từ số ít: "bags takes" */
  var gerund = /^(?:[a-z-]+ )?[a-z]+ing\b/.test(low) && !/^(?:the|a|an|this|that|these|those|many|some|all)\b/.test(low);
  var re4 = new RegExp('(?:^|[ ,])(?:([a-z]+) )?(' + NOUNS_P + ') (' + SVERB + ')\\b', 'g'), x;
  while(!gerund && (x = re4.exec(low))){
    var prev = low.slice(0, x.index + (x[0][0] === ' ' || x[0][0] === ',' ? 1 : 0)).trim().split(/\s+/).slice(-2);
    if(low.slice(0, x.index).trim().split(/\s+/).slice(-7).indexOf('of') >= 0) continue;
    if(x[1] && PREP.test(x[1])) continue;
    if(prev.some(function(w){ return PREP.test(w); }) && !/^(that|which|who)$/.test(prev[prev.length - 1] || '')) continue;
    if(x[1] === 'that' && false) continue;
    add(5, 'Chủ ngữ số nhiều "' + x[2] + '" → động từ không thêm -s ("' + x[3] + '" → "' + x[3].replace(/ies$/, 'y').replace(/^(is)$/, 'are').replace(/^has$/, 'have').replace(/^does$/, 'do').replace(/^was$/, 'were').replace(/(es|s)$/, function(z){ return /(ches|shes|sses|xes|oes)$/.test(x[3]) ? z.slice(0,-2) : z.slice(0,-1); }) + '").', x[2] + ' ' + x[3]);
    break;
  }
  /* 5) danh từ đếm được số ít làm chủ ngữ mà không có mạo từ: "Student can watch…", "Plastic bag is…" */
  var re5 = new RegExp('(^|(?:, |; )?\\b(?:and|but|because|that|if|when|while|so|since|as|although) |, )(?:([a-z-]+) )?(' + NOUNS_S + ') (is|has|can|will|should|must|may|does|was|could|would|might)\\b', 'g');
  while((x = re5.exec(low))){
    var adj = x[2];
    if(adj && (DET.test(adj) || PREP.test(adj) || /^(is|are|was|were|has|have|can|will|should|and|or|but|not|also|then|it|they|we|he|she|there|who|which|how|why|what|where|when|whether)$/.test(adj))) continue;
    if(!adj && x[1] === ', ') continue;
    add(3, 'Danh từ đếm được số ít "' + x[3] + '" cần có mạo từ (a / the / this…) hoặc dùng số nhiều ("' + (IRR[x[3]] || x[3] + 's') + '").', (adj ? adj + ' ' : '') + x[3]);
    break;
  }
  /* 6) động từ / giới từ + danh từ đếm được số ít không mạo từ: "use cloth bag.", "watch lecture." */
  var re6 = new RegExp('\\b(use|using|ban|buy|reduce|protect|need|take|cause|watch|attend|follow|find|get|improve|offer|provide|create|build|solve|choose|hire|train|help|encourage|allow|force|prevent|stop|punish|educate|support|reward|avoid|control|limit|tax|visit|join|meet|ask|tell|teach|read|see|play|make|keep|send|share|spend|waste|lose) ' + ADJ + '(' + NOUNS_S + ')(?= (?:is|are|was|were|has|have|can|will|should|must|and|or|to|in|of|for|because|that|which|who|when|while|if)\\b|[,.;:!?]|$)', 'g');
  while((x = re6.exec(low))){
    var before = low.slice(0, x.index).trim().split(/\s+/).pop() || '';
    if(/^(a|an|the|this|that|each|every|another|one|any|some|no|such)$/.test(before)) continue;
    if(x[1] === 'make' || x[1] === 'meet' || x[1] === 'follow') { /* "make sure", "meet the needs" không liên quan */ }
    add(3, 'Danh từ đếm được số ít "' + x[2] + '" sau "' + x[1] + '" cần có mạo từ (a / the…) hoặc dùng số nhiều ("' + (IRR[x[2]] || x[2] + 's') + '").', x[0]);
    break;
  }
  /* 7) thiếu "the": environment / government / internet */
  if((m = low.match(/(?:^|\b(?:protect|harm|damage|save|pollute|destroy|help|for|to|of|on|in|improve|and|because|that|if|when|while|so|since|as|although|but|by|with|from|about|affect|affects|threaten|threatens)\s+|[.,;]\s*)(environment|government|internet)(?=\s(?:is|are|was|were|has|have|can|will|should|must|may|and|or|to|in|of|for|on|by|with|because|that|which|who)\b|[,.;:!?]|$)/)) && !/\b(the|a|an|this|that|our|their|its|his|her|local|central|natural|working|learning|home|school|work|global|natural|online|healthy|safe|clean|political|national|federal|state|local|current|new|my|your|any|each|every|which|some|such|no)\s+(environment|government|internet)\b/.test(low.slice(Math.max(0, m.index - 40), m.index + m[0].length)))
    add(3, 'Cần có "the" trước "' + m[1] + '" (the ' + m[1] + ').', m[1]);
  return E;
}

function sentences(t){
  var out = [];
  String(t).replace(/\r/g, '').split(/\n+/).forEach(function(p){
    p = p.replace(/\s+/g, ' ').trim(); if(!p) return;
    /* không dùng regex nhìn lui (?<=…): iPhone dưới iOS 16.4 coi đó là lỗi cú pháp và bỏ cả tệp */
    p.replace(/([.!?]["')”’]*)\s+(?=[A-Z"(\[“‘'])/g, '$1\u0001').split('\u0001').forEach(function(s){ s = s.trim(); if(s) out.push(s); });
  });
  return out;
}
function check(text){
  var res = [];
  sentences(text).forEach(function(s){ var e = sentenceRules(s); if(e.length) res.push({ s: s, e: e }); });
  return res;
}
root.BODY_RULES = { check: check, _rules: sentenceRules };
})(typeof window !== 'undefined' ? window : globalThis);
