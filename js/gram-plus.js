/* Bộ bắt lỗi ngữ pháp mở rộng cho phần Writing (Task 1 process, Viết body Task 2...).
   Mục tiêu: bắt được TOÀN BỘ các lỗi điển hình của học sinh Việt trong một câu (mỗi luật quét mọi vị trí, không dừng ở lỗi đầu tiên),
   để học sinh sửa hết một lượt thay vì chấm đi chấm lại từng lỗi.
   API: window.GRAM_PLUS.check(rawSentence) -> [{t:[tag], m:'giải thích', p:2, f:'đoạn bị lỗi'}]   (tag = số chủ điểm trong GPG.TAGNAME)
   Nguyên tắc: thà bỏ sót còn hơn bắt oan; luật nào mơ hồ thì thêm điều kiện ngữ cảnh. */
(function(root){
'use strict';
function A(s){ return s.split(/\s+/).filter(Boolean).join('|'); }
function SET(s){ var o = {}; s.split(/\s+/).forEach(function(w){ if(w) o[w] = 1; }); return o; }

/* ---------- từ vựng ---------- */
/* danh từ đếm được thông dụng (số ít). Cố ý KHÔNG đưa vào danh từ hay dùng như không đếm được / thành ngữ không mạo từ
   (education, life, society, history, time, experience, influence, action, change, progress, power, health, nature, school, university, hospital...). */
var NOUN_ALL = A('animal turtle bird bag student child person country city company worker employee employer tradition festival skill job problem solution parent teacher course lecture ' +
 'phone smartphone screen doctor patient consumer customer colleague candidate platform criminal village film habit benefit advantage disadvantage reason idea report road vehicle street park gym ' +
 'option vegetable drink bottle product factory machine website video game friend neighbour neighbor graduate citizen teenager adult youngster resident owner manager leader member driver passenger ' +
 'tourist visitor writer artist player athlete scientist expert researcher lesson exam subject degree qualification firm brand shop supermarket farmer pupil kid boy girl man woman car bus train plane ' +
 'bike bicycle truck motorbike building house apartment room library museum gallery cinema theatre restaurant cafe hotel airport station bridge tunnel farm garden forest river lake mountain beach ' +
 'island planet star computer laptop tablet device gadget app program system network page article book newspaper magazine novel story song movie programme channel advertisement campaign message email ' +
 'letter photo picture image camera tool engine battery tree plant flower crop insect dog cat horse pig cow chicken lion tiger elephant whale dolphin bear monkey snake rabbit duck meal team club match ' +
 'event party meeting conference ceremony holiday trip journey tour vacation rule regulation policy tax penalty punishment sentence offender victim prisoner politician minister president mayor vote ' +
 'election career profession occupation salary wage interview application certificate diploma test assignment project essay presentation seminar workshop topic field area sector industry store mall ' +
 'bank account loan charge fee bill rate issue challenge difficulty obstacle threat hazard disaster injury illness disease virus infection symptom treatment medicine drug consequence ' +
 'factor element aspect feature characteristic trend difference similarity gap increase decrease rise decline improvement reduction method technique approach strategy plan scheme measure ' +
 'effort attempt goal aim target objective priority opportunity chance possibility alternative choice decision opinion belief concept theory theme argument claim statement mistake role cause way thing');
var IRR_PL = { child: 'children', person: 'people', man: 'men', woman: 'women' };
function plural(w){ return IRR_PL[w] || (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|x|z|ch|sh)$/.test(w) ? w + 'es' : w + 's'); }
var NS = SET(NOUN_ALL.replace(/\|/g, ' ')), PLN = {};
Object.keys(NS).forEach(function(w){ PLN[plural(w)] = w; });
delete PLN.people; delete PLN.men; delete PLN.women;
/* danh từ dùng sau động từ / giới từ mà thiếu mạo từ (loại các danh từ hay đi trong thành ngữ không mạo từ) */
var NOUN_VP_EX = SET('plant drink plan vote visit holiday vacation school hospital college university prison town class account benefit theory medicine tax difficulty effect impact risk danger charge debt law accident example purpose view fact step country city company class office screen phone result cause way thing field area system program plan aim target test');
var NOUN_VP = Object.keys(NS).filter(function(w){ return !NOUN_VP_EX[w]; }).join('|');
var NOUN_VP_ADJ = '(?:(?:good|bad|great|big|small|large|new|old|young|serious|major|important|common|popular|healthy|different|useful|effective|particular|special|positive|negative|main|real|huge|wide|public|private|local|modern|cloth|plastic|single-use|fast|junk|reusable|electric|private|cheap|expensive|cheaper|better) )?';
var LA_NP = '(?=\\s?[.,;:!?]|$|\\s(?:to|for|in|on|with|and|or|but|because|as|when|if|at|than|so|which|that|instead|rather|during|every|whose|since|while|are|is|can|will|may|should|must|could|would|has|have|does|do|whenever|wherever|anytime|anywhere|everyday|online|regularly|carefully|easily|without|from|by|after|before|until|there|here|together)\\b)';
var VERBS_NP = A('have has had having need needs needed get gets got getting take takes took taking make makes made making find finds found finding use uses used using buy buys bought buying ' +
 'build builds built reduce reduces provide provides offer offers create creates solve solves ban bans choose chooses own owns read reads write writes watch watches play plays drive drives driving ride rides cook cooks ' +
 'visit visits attend attends join joins follow follows meet meets help helps hire hires train trains educate educates punish punishes protect protects encourage encourages support supports reward rewards ' +
 'avoid avoids pay pays sell sells keep keeps call ask asks love like hate prefer want see know become becomes became');
var PREPS_NP = 'in|on|at|with|for|into|through|without|within';

var BASE_V = SET('go come work study live travel stay walk eat sleep think learn buy sell make take get give find know see spend drive feel bring send choose lose die happen appear become exist ban solve ' +
 'protect prevent reduce improve provide require produce create encourage educate teach punish destroy replace restrict force consider accept expect recycle discard throw promote reward treat spread influence ' +
 'tell hold keep develop build pay help try ask meet leave start begin stop use need want like cause affect increase decrease change allow enable offer save waste damage harm limit control support follow join attend');
var VERB_FOR_TO = SET('go come work study live travel stay walk eat sleep think learn buy sell make take get give find know see spend drive feel bring send choose lose do be have help try ask meet leave start begin stop use need want like cause affect increase decrease change allow save waste protect prevent reduce improve provide require produce create encourage educate teach punish destroy replace restrict consider accept expect recycle promote reward treat spread influence tell hold keep develop build pay limit control support follow join attend avoid reach achieve ensure solve ban');
var BASE_V_SAFE = A('go come work live travel stay walk eat sleep think learn buy sell make take get give find know see spend drive feel bring send choose lose do happen appear become exist ban solve protect prevent ' +
 'reduce improve provide require produce create encourage educate teach punish destroy replace restrict recycle promote reward spread tell hold keep develop build pay help try meet leave start begin stop ' +
 'use cause affect increase decrease allow enable save limit control support follow join attend avoid reach achieve ensure have');
var SV3 = A('is has does makes takes gives causes leads helps shows becomes affects increases reduces requires provides gets uses plays keeps brings creates improves needs wants allows encourages ' +
 'prevents protects produces spends costs seems tends remains continues loses lives works goes comes finds feels thinks knows sees');
var PEOPLE_OBJ = A('them us him her me you people students children kids parents teenagers youngsters citizens workers employees others everyone drivers customers consumers users adults individuals residents ' +
 'passengers learners pupils members');
var NOT_ING_VERB = SET('thing something anything everything nothing king ring spring string bring sing swing sting wing evening morning building ceiling feeling meaning clothing training ending beginning ' +
 'housing funding marketing advertising engineering farming shopping schooling painting banking accounting nursing gardening publishing learning reading spending planning heating wedding ' +
 'warning offering saving earnings savings findings surroundings belongings');

/* chính tả sai thường gặp → đúng */
var SPELL = { nowdays: 'nowadays', nowaday: 'nowadays', knowledges: 'knowledge', beacuse: 'because', imformation: 'information', sucessful: 'successful', comming: 'coming', politican: 'politician', teh: 'the', agian: 'again', technologys: 'technologies', tehnology: 'technology', studient: 'student', studients: 'students', childen: 'children', chidren: 'children', pollutions: 'pollution', advertisment: 'advertisement', advertisments: 'advertisements', conclusin: 'conclusion', opinon: 'opinion', adventage: 'advantage', adventages: 'advantages', disadventage: 'disadvantage', disadventages: 'disadvantages', experiances: 'experiences', excersise: 'exercise', exercice: 'exercise', intrested: 'interested', interrested: 'interested', favourit: 'favourite', favorit: 'favorite', helpfull: 'helpful', wonderfull: 'wonderful', lenguage: 'language', languege: 'language', communiction: 'communication', sociaty: 'society', secrity: 'security', safty: 'safety', heigh: 'high', wieght: 'weight', mesure: 'measure', mesurement: 'measurement', proccess: 'process', proces: 'process', procces: 'process', proccesing: 'processing', manufacure: 'manufacture', manufactor: 'manufacturer', mixure: 'mixture', temprature: 'temperature', tempreture: 'temperature', tempurature: 'temperature', machin: 'machine', machinary: 'machinery', equipement: 'equipment', dimond: 'diamond', bambo: 'bamboo', enviroment: 'environment', enviroments: 'environments', enviromental: 'environmental', environmet: 'environment', goverment: 'government', govenment: 'government', governmant: 'government',
 goverments: 'governments', tecnology: 'technology', technolgy: 'technology', techonology: 'technology', develope: 'develop', developement: 'development', developping: 'developing',
 importent: 'important', inportant: 'important', importan: 'important', differrent: 'different', diffrent: 'different', diffirent: 'different', difference_: '',
 benifit: 'benefit', benifits: 'benefits', benefical: 'beneficial', advantge: 'advantage', disadvantge: 'disadvantage', becuase: 'because', becouse: 'because', beacause: 'because',
 bacause: 'because', becasue: 'because', becaus: 'because', definately: 'definitely', definitly: 'definitely', recieve: 'receive', beleive: 'believe', belive: 'believe', freind: 'friend',
 freinds: 'friends', thier: 'their', alot: 'a lot', acheive: 'achieve', acheivement: 'achievement', accomodation: 'accommodation', adress: 'address', agressive: 'aggressive',
 basicly: 'basically', begining: 'beginning', buisness: 'business', bussiness: 'business', comunity: 'community', comunicate: 'communicate', comunication: 'communication',
 commited: 'committed', concious: 'conscious', curiousity: 'curiosity', desparate: 'desperate', dissapear: 'disappear', dissapoint: 'disappoint', embarass: 'embarrass',
 existance: 'existence', experiance: 'experience', familar: 'familiar', finaly: 'finally', foriegn: 'foreign', gaurd: 'guard', gratefull: 'grateful', happend: 'happened',
 immediatly: 'immediately', independant: 'independent', intresting: 'interesting', interesing: 'interesting', knowlege: 'knowledge', knowlegde: 'knowledge', libary: 'library',
 maintainance: 'maintenance', neccessary: 'necessary', necesary: 'necessary', neccesary: 'necessary', noticable: 'noticeable', occassion: 'occasion', occured: 'occurred',
 occurence: 'occurrence', peice: 'piece', perfomance: 'performance', perfom: 'perform', posession: 'possession', prefered: 'preferred', priviledge: 'privilege', probaly: 'probably',
 realy: 'really', reccomend: 'recommend', recomend: 'recommend', refered: 'referred', relevent: 'relevant', religous: 'religious', responsability: 'responsibility',
 seperate: 'separate', similiar: 'similar', sincerly: 'sincerely', speach: 'speech', succesful: 'successful', sucess: 'success', suprise: 'surprise', tommorow: 'tomorrow',
 tommorrow: 'tomorrow', truely: 'truly', untill: 'until', unfortunatly: 'unfortunately', usefull: 'useful', vegatable: 'vegetable', wierd: 'weird', writting: 'writing',
 writen: 'written', peaple: 'people', peopel: 'people', peple: 'people', poeple: 'people', childern: 'children', chilren: 'children', contry: 'country', countrys: 'countries',
 citys: 'cities', familys: 'families', familly: 'family', studing: 'studying', studyed: 'studied', healty: 'healthy', helthy: 'healthy', heathy: 'healthy', polution: 'pollution',
 pollutuion: 'pollution', plastice: 'plastic', plasitc: 'plastic', recyle: 'recycle', recicle: 'recycle', educaton: 'education', eduction: 'education', educatoin: 'education',
 tranport: 'transport', tranportation: 'transportation', transpotation: 'transportation', puclic: 'public', morden: 'modern', modren: 'modern', problen: 'problem', probelm: 'problem',
 porblem: 'problem', solutoin: 'solution', soluton: 'solution', informaton: 'information', infomation: 'information', infromation: 'information', theirselves: 'themselves',
 themself: 'themselves', thiefs: 'thieves', runing: 'running', geting: 'getting', stoping: 'stopping', swiming: 'swimming', sitted: 'sat', teached: 'taught', thinked: 'thought',
 buyed: 'bought', spended: 'spent', goed: 'went', maked: 'made', taked: 'took', gived: 'gave', eated: 'ate', writed: 'wrote', rised: 'rose', growed: 'grew', knowed: 'knew', catched: 'caught',
 payed: 'paid', beautifull: 'beautiful', carefull: 'careful', diferent: 'different', excercise: 'exercise', exersice: 'exercise', exercize: 'exercise', sience: 'science', scince: 'science',
 healh: 'health', heath: 'health', lenght: 'length', wich: 'which', whitch: 'which', wheather: 'weather', wether: 'whether', diffcult: 'difficult', dificult: 'difficult', difficulity: 'difficulty',
 comfortble: 'comfortable', confortable: 'comfortable', convinient: 'convenient', convenence: 'convenience', improvment: 'improvement', managment: 'management', goverance: 'governance',
 accross: 'across', adventange: 'advantage', amoung: 'among', anual: 'annual', apparant: 'apparent', arguement: 'argument', artical: 'article', awfull: 'awful', behaviour_: '',
 cheep: 'cheap', choise: 'choice', colleage: 'colleague', criticise_: '', diet_: '', effecive: 'effective', efective: 'effective', enviornment: 'environment', everyday_: '', facinating: 'fascinating',
 fourty: 'forty', futher: 'further', gernerally: 'generally', harmfull: 'harmful', hieght: 'height', humman: 'human', increse: 'increase', inovation: 'innovation', intelligant: 'intelligent',
 langauge: 'language', laguage: 'language', mesage: 'message', mobil: 'mobile', negetive: 'negative', nessesary: 'necessary', oppurtunity: 'opportunity', oppertunity: 'opportunity',
 oppinion: 'opinion', paticular: 'particular', pernament: 'permanent', physicly: 'physically', populaton: 'population', preasure: 'pressure', pressue: 'pressure', proffesional: 'professional',
 profesional: 'professional', publich: 'public', qualitiy: 'quality', reponsible: 'responsible', resourse: 'resource', resourses: 'resources', sentance: 'sentence', seriuos: 'serious',
 sevices: 'services', shoud: 'should', shuold: 'should', socity: 'society', soceity: 'society', speacial: 'special', strenght: 'strength', surpport: 'support', suport: 'support',
 temperture: 'temperature', thougth: 'thought', throught: 'through', togather: 'together', tomorow: 'tomorrow', traffice: 'traffic', trafic: 'traffic', univercity: 'university',
 univeristy: 'university', universitie: 'university', universitys: 'universities', univercities: 'universities', countrysied: 'countryside', contryside: 'countryside', countryside_: '', flexable: 'flexible', flexibel: 'flexible', flexiblity: 'flexibility', conveniant: 'convenient', convinience: 'convenience', lession: 'lesson', lessions: 'lessons', computor: 'computer', studdent: 'student', studens: 'students', stuents: 'students', teacher_: '', anywere: 'anywhere', everywere: 'everywhere', whereever: 'wherever', thier_: '', alway: 'always', usally: 'usually', ussually: 'usually', especialy: 'especially', espacially: 'especially', expecially: 'especially', oppotunity: 'opportunity', opportunites: 'opportunities', unemployement: 'unemployment', unemploment: 'unemployment', vaccum: 'vacuum', varity: 'variety', waether: 'weather', welth: 'wealth', wich_: '' };
SPELL.stacket = 'stacked'; SPELL.stackted = 'stacked'; SPELL.strucks = 'trucks'; SPELL.struck_ = ''; SPELL.packge = 'package'; SPELL.packaget = 'packaged'; SPELL.transfered = 'transferred'; SPELL.heatted = 'heated'; SPELL.cuted = 'cut'; SPELL.puted = 'put'; SPELL.baked_ = '';
Object.keys(SPELL).forEach(function(k){ if(!SPELL[k]) delete SPELL[k]; });
var SPELL_RE = new RegExp('\\b(' + Object.keys(SPELL).join('|') + ')\\b', 'gi');

var PAST_AS_PP = { went: 'gone', took: 'taken', wrote: 'written', ate: 'eaten', began: 'begun', saw: 'seen', did: 'done', drove: 'driven', knew: 'known', grew: 'grown', rose: 'risen', fell: 'fallen',
 broke: 'broken', chose: 'chosen', spoke: 'spoken', drank: 'drunk', flew: 'flown', forgot: 'forgotten', hid: 'hidden', rode: 'ridden', stole: 'stolen', wore: 'worn', swam: 'swum',
 sang: 'sung', gave: 'given', threw: 'thrown', drew: 'drawn', shook: 'shaken', woke: 'woken', froze: 'frozen', came: 'come', became: 'become', ran: 'run' };

var COMP_ADJ = A('cheap big small fast high low large long old young easy hard happy healthy safe tall wide rich poor strong clean cold hot near quick slow short thin thick deep early late busy heavy nice simple wealthy');
var COMP_FIX = { cheap: 'cheaper', big: 'bigger', small: 'smaller', fast: 'faster', high: 'higher', low: 'lower', large: 'larger', long: 'longer', old: 'older', young: 'younger', easy: 'easier',
 hard: 'harder', happy: 'happier', healthy: 'healthier', safe: 'safer', tall: 'taller', wide: 'wider', rich: 'richer', poor: 'poorer', strong: 'stronger', clean: 'cleaner', cold: 'colder',
 hot: 'hotter', near: 'nearer', quick: 'quicker', slow: 'slower', short: 'shorter', thin: 'thinner', thick: 'thicker', deep: 'deeper', early: 'earlier', late: 'later', busy: 'busier',
 heavy: 'heavier', nice: 'nicer', simple: 'simpler', wealthy: 'wealthier' };
var UNC_A = A('advice information equipment knowledge furniture homework luggage evidence traffic pollution money music news progress food water weather rubbish garbage noise permission accommodation vocabulary software feedback jewellery scenery machinery clothing');
var PLURAL_A = A('people children men women police clothes goods ways years things reasons problems countries cities students jobs animals bags cars schools parents teachers friends families workers customers products ' +
 'companies governments benefits advantages disadvantages effects results ideas opinions laws rules rates prices costs taxes skills facilities activities subjects courses lessons exams degrees universities ' +
 'colleges hospitals doctors patients diseases illnesses habits choices options decisions factors causes solutions measures steps actions efforts programmes programs projects resources materials');

/* ---------- luật ---------- */
var RULES = [];
function R(id, tag, src, msg, o){
  o = o || {};
  RULES.push({ id: id, t: tag, re: new RegExp(src, 'gi'), msg: msg, skip: o.skip, f: o.f, x: o.x, p: o.p == null ? 2 : o.p, raw: !!o.raw, style: !!o.style });
}
var FUNC_NEXT = SET('such like including especially etc is are was were and or but that which who to for of in on at with by from as than so because if when while has have had can will may should must could would does do did not also then be been being it they we he she there here this these those the a an their its his her our my your'); 
function nextTok(c, m){ var t = c.low.slice(c.idx + m[0].length).replace(/^\s+/, ''); var w = (t.match(/^[a-z'\-]+/) || [''])[0]; return w; }
var VERB_SET = SET('recommend argue say believe think suggest claim state agree disagree consider support oppose worry spoil introduce depend rely ' + Object.keys(BASE_V).join(' ') + ' ' + Object.keys(VERB_FOR_TO).join(' '));
var NOUNISH_S = SET('works uses increases needs costs rises changes plays benefits results effects limits supports reports uses falls drops shows looks lives returns offers figures');
function stem3(w){ if(/^[^aeiou]ies$/.test(w)) return w.slice(0, -1); if(/ies$/.test(w)) return w.slice(0, -3) + 'y'; if(/(ss|x|z|ch|sh)es$/.test(w) || /^(go|do|echo|veto)es$/.test(w)) return w.slice(0, -2); return w.replace(/([^s])s$/, '$1'); }
function verbish(w){ return !!(VERB_SET[w] || VERB_SET[stem3(w)] || /ed$/.test(w)); }
function compoundNext(c, m){ var w = nextTok(c, m); return !!w && !FUNC_NEXT[w] && !verbish(w) && !/^(very|really|also|often|always|never|more|most|less|too|now|today|nowadays|still|just|only|even|already|usually|sometimes|generally|especially|particularly|currently|recently|easily|quickly|highly|extremely|greatly|badly|seriously|significantly)$/.test(w); }
function before(c){ return c.low.slice(0, c.idx); }
function prevWords(c, n){ return before(c).trim().split(/\s+/).slice(-n); }
var SUBORD_START = /^(if|when|although|though|while|since|because|as|once|after|before|unless|whereas|whether|even|in order|by|with|to|for|on|in|at|during|despite|given|due|following|having|being|according|thanks|instead|besides|apart|aside|without|from|through|among|between|under|over|until|whenever|wherever|whatever|however|therefore|moreover|furthermore|thus|hence|nevertheless|overall|first|firstly|secondly|finally|next|then|today|nowadays|currently|recently|nowadays|in addition|for example|for instance|as a result|of course)\b/;

/* ===== 1. chủ ngữ – động từ ===== */
R('sv_indef', 5, '\\b(everyone|everybody|someone|somebody|anyone|nobody|everything|something|nothing|each|every [a-z]+) (are|were|have|do)\\b',
  function(m){ return '"' + m[1] + '" là chủ ngữ số ít → dùng ' + ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[2]] + ', không dùng "' + m[2] + '".'; },
  { skip: function(m, c){ return /\b(and|or|both|of|between)\s+(\w+\s+)?$/.test(before(c)); } });
R('sv_oneof', 5, '(?:^|, |; )one of the ((?:[a-z]+ ){1,4})(are|were|have|do)\\b',
  function(m){ return '"One of the …" → chủ ngữ chính là "one" (số ít) → dùng ' + ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[2]] + '.'; },
  { skip: function(m){ return /\b(that|which|who|why|how|people|they|we|students|many|some|where|when|these|those|their|our)\b/.test(m[1]); } });
R('sv_unc', 5, '\\b(information|education|technology|pollution|traffic|knowledge|advice|equipment|research|money|health|travel|transport|housing|unemployment|violence|poverty|corruption|obesity|inflation|software|homework|furniture|luggage|evidence|progress|music|food|water|electricity|energy|tourism|globalisation|globalization|advertising|crime) (are|were|have|do)\\b',
  function(m){ return '"' + m[1] + '" là danh từ không đếm được / số ít → động từ số ít (' + ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[2]] + ').'; },
  { skip: function(m, c){ var b = before(c), toks = b.trim().split(/\s+/).filter(Boolean); if(/\b(and|or|both|between|as well as|plus|including)\b/.test(toks.slice(-5).join(' '))) return true; if(toks.slice(-8).some(function(t){ return /^(of|for|in|on|about|from|with|by|between|to|regarding|among|into|through|during)$/.test(t); })) return true; if(/^(which|what|how|where|why|when|who|whom|whose|is|are|do|does|did|can|will)\b/.test(c.low)) return true; return false; } });
R('sv_num_of', 5, '\\bthe number of (?:[a-z]+ ){1,2}?(are|were|have)\\b',
  function(){ return '"the number of …" → chủ ngữ là "number" (số ít) → dùng is/was/has.'; },
  { skip: function(m){ return /\b(who|that|which)\b/.test(m[0]); } });
R('sv_a_num_of', 5, '\\ba (?:large |small |great |growing |increasing |huge )?number of (?:[a-z]+ ){1,2}?(is|was|has)\\b',
  function(){ return '"a number of + danh từ số nhiều" → chủ ngữ số nhiều → dùng are/were/have.'; });
R('sv_general_pl', 5, '\\b([a-z]{3,}[^s\\W])s (is|was|has|does)\\b',
  function(m){ return '"' + m[1] + 's" là danh từ số nhiều → động từ số nhiều (' + ({ is: 'are', was: 'were', has: 'have', does: 'do' })[m[2]] + ', không phải "' + m[2] + '").'; },
  { f: function(m){ return m[1] + 's ' + m[2]; },
    skip: function(m, c){
      var w = m[1] + 's';
      if(/^(which|what|how|where|why|when|who|whom|whose|is|are|do|does|did|can|will)\b/.test(c.low)) return true;
      if(/(us|is|ous)$/.test(w)) return true;
      var cap = c.raw.match(new RegExp('\\b' + w.charAt(0).toUpperCase() + w.slice(1) + '\\b')); if(cap && cap.index > 0) return true;
      if(/^(news|maths|physics|economics|politics|mathematics|athletics|ethics|statistics|series|species|means|gas|bus|lens|atlas|bias|canvas|chaos|focus|status|virus|campus|bonus|census|cosmos|pros|cons|its|his|hers|ours|yours|theirs|this|thus|plus|always|sometimes|perhaps|towards|afterwards|process|business|class|glass|success|address|crisis|analysis|basis|thesis|diabetes|measles|mumps|headquarters|works|goods|clothes|jeans|series|tennis|chess|lens|iris|pancreas|emphasis|hypothesis|stress|progress|access|illness|happiness|sickness|kindness|fitness|awareness|loneliness|darkness|weakness|laziness|business|dress|mess|press|guess|boss|loss|cross|moss|bass|mass|pass|lass)$/.test(w)) return true;
      var b = before(c), toks = b.trim().split(/\s+/).filter(Boolean), last = toks[toks.length - 1] || '';
      if(toks.slice(-6).some(function(t){ return /^(in|on|among|with|from|by|for|at|about|between|regarding|concerning|within|under|over|through|across|to|than|after|before|during|against|into|like)$/.test(t); })) return true;
      if(/^(of|each|every|either|neither|one|any|the number|amount)$/.test(last)) return true;
      if(toks.slice(-7).indexOf('of') >= 0) return true;
      if(/^[a-z]+ing$/.test(toks[0] || '') && c.idx < 40 && !/^(the|a|an)$/.test(toks[0])) return true;
      if(/^(in|on|at|for|with|from|by|to|about|than|like|as|per|into|during|after|before|through|without|within|under|over|among|between|against)$/.test(last) && !/^(that|which|who)$/.test(last)) { if(!/^(and|but|that|because|if|when|while|so|as|since|although)$/.test(toks[toks.length - 2] || '') && toks.length > 1) return true; }
      if(/[a-z]{3,}s$/.test(last) && !/^(this|its|his|is|was|has|does|as|us|plus)$/.test(last)) return true;      // danh từ ghép: "bags problems is"
      if(/^(that|which|who|whose|what)$/.test(last) && false) return true;
      if(/\b(there|here|where|what|how|it|this|that|which|who)$/.test(last) && /^(is|was|has|does)$/.test(m[2])) return false;
      return false;
    } });
R('sv_sing_base', 5, '(?:^|[,;] |\\b(?:and|that|because|if|when|while|but|as|since|although|though|so|whereas|which) )(technology|education|pollution|the internet|social media|the environment|tourism|unemployment|poverty|crime|obesity|traffic|globali[sz]ation|advertising|the economy|smoking|everyone|everybody|nobody|somebody|the world|health|another [a-z]+|each [a-z]+|every [a-z]+|the number of [a-z]+|the use of [a-z]+|the development of [a-z]+) (make|cause|help|lead|have|do|provide|bring|create|affect|improve|reduce|need|want|play|become|give|take|allow|require|spend|get|keep|encourage|prevent|protect|produce)\\b',
  function(m){ return 'Chủ ngữ số ít "' + m[1] + '" → động từ thêm -s/-es: "' + m[2] + '" → "' + m[2].replace(/^have$/, 'has').replace(/^do$/, 'does').replace(/^go$/, 'goes').replace(/y$/, 'ies') + (/^(have|do|go)$/.test(m[2]) ? '' : (/(s|sh|ch|x|o)$/.test(m[2]) ? 'es' : (/y$/.test(m[2]) ? '' : 's'))) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m){ return m[1] === 'this' && false; } });
R('sv_pron_base', 5, '(?:^|[,;] |\\b(?:and|that|because|if|when|while|but|as|since|although|though|so|whereas|which) )(this|it|he|she) (make|lead|have|do|provide|bring|create|affect|improve|reduce|become|give|take|allow|require|spend|get|encourage|prevent|cause|help)\\b',
  function(m){ return 'Chủ ngữ số ít "' + m[1] + '" → động từ thêm -s/-es: "' + m[2] + '" → "' + m[2].replace(/^have$/, 'has').replace(/^do$/, 'does').replace(/^go$/, 'goes').replace(/y$/, 'ies') + (/^(have|do|go)$/.test(m[2]) ? '' : (/(s|sh|ch|x|o)$/.test(m[2]) ? 'es' : (/y$/.test(m[2]) ? '' : 's'))) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m){ return m[1] === 'this' && false; } });
R('sv_miss_be', 5, '\\b(it|this|that|he|she|technology|education|which|everyone) (very|really|so|too|quite|extremely|more|less) (important|necessary|useful|good|bad|difficult|easy|dangerous|harmful|beneficial|popular|common|expensive|cheap|convenient|healthy|effective|essential|serious|hard|helpful|interesting|boring|safe)\\b',
  function(m){ return 'Thiếu động từ to be: "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' is ' + m[2] + ' ' + m[3] + '".'; },
  { skip: function(m, c){ return /\b(think|believe|find|consider|make|makes|made|feel|feels|found|keep|keeps|so|as|that|than|more|is|are|was|were|am|be|been|do|does|did|can|will|would|should|could|if|whether|how|why|what)$/.test(before(c).trim()) || /^(is|are|was|were|do|does|did|can|will|would|should|could)\b/.test(c.low); } });
R('sv_miss_be2', 5, '\\b(problem|issue|situation|factor|reason|solution|pollution|obesity|unemployment|crime|trend|number|rate|cost|price|role|education|technology|internet|government|exam|test|food|life|job|work|traffic) (very|really|so|too|extremely) (important|necessary|useful|good|bad|difficult|easy|dangerous|harmful|beneficial|popular|common|expensive|cheap|convenient|healthy|effective|essential|serious|hard|helpful|stressful|high|low)\\b',
  function(m){ return 'Thiếu động từ to be: "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' is ' + m[2] + ' ' + m[3] + '".'; });
R('double_v', 8, '\\b(is|are|was|were|am) (can|will|should|must|may|might|could|would|does|do|did|has|have)\\b',
  function(m){ return 'Hai động từ chia liền nhau: "' + m[1] + ' ' + m[2] + '" — bỏ một trong hai (hoặc "' + m[1] + ' able to" / "can be").'; },
  { skip: function(m, c){ return /\b(what|who|which|that|how|where|why|there|here)\s*$/.test(before(c)) && false; } });
R('double_modal', 8, '\\b(can|will|should|must|may|might|could|would) (can|will|should|must|may|might|could|would)\\b',
  function(m){ return 'Hai động từ khuyết thiếu liền nhau: "' + m[1] + ' ' + m[2] + '" — chỉ dùng một.'; });
R('can_able', 8, '\\b(can|could|will|must|should|may|might) able\\b',
  function(m){ return '"' + m[1] + ' able" sai: dùng "' + m[1] + '" + V nguyên mẫu, hoặc "' + (/^(can|could)$/.test(m[1]) ? 'be able to' : m[1] + ' be able to') + '".'; });
R('to_3sg', 6, '\\b(want|wants|need|needs|try|tries|help|helps|able|ought|have|has|had|going|used|decide|decided|hope|plan|allow|allows|enable|enables|encourage|encourages|important|necessary|essential|possible|easy|hard|difficult|better|way|chance|opportunity|ability|order|how) to (is|has|makes|takes|gives|causes|leads|helps|shows|becomes|affects|increases|reduces|requires|provides|gets|uses|plays|keeps|brings|creates|improves|does|goes)\\b',
  function(m){ return 'Sau "to" dùng động từ nguyên mẫu: "to ' + m[2] + '" → "to ' + m[2].replace(/^(is)$/, 'be').replace(/^has$/, 'have').replace(/^does$/, 'do').replace(/^goes$/, 'go').replace(/ies$/, 'y').replace(/(ses|xes|ches|shes)$/, function(x){ return x.slice(0, -2); }).replace(/([^s])s$/, '$1') + '".'; },
  { skip: function(m){ return /^(uses|increases|shows|plays|keeps|gets|gives|takes|makes|needs|helps|plays)$/.test(m[2]) && /^(way|chance|opportunity|ability|order|how|better|going|used)$/.test(m[1]) && false; } });
R('to_ed', 6, '\\b(want|wants|wanted|need|needs|try|tries|decide|decides|hope|plan|allow|allows|able|important|necessary|easy|hard|difficult|possible|way|order|how|going|have|has|had|used|ought|chance|opportunity) to ([a-z]{3,}ed)\\b',
  function(m){ return 'Sau "to" dùng động từ nguyên mẫu, không chia -ed: "to ' + m[2] + '" → "to ' + m[2].replace(/(ied)$/, 'y').replace(/([^e])ed$/, '$1').replace(/ed$/, '') + '".'; },
  { skip: function(m){ return /^(hundred|red|bed|speed|seed|weed|breed|feed|proceed|exceed|succeed|indeed|shed|sled|wicked|naked|crooked|rugged|wretched|beloved|sacred|learned|aged|blessed|talented|skilled|need|embed|bleed|tweed|reed|greed|deed|steed|heed|kneed|hatred|kindred)$/.test(m[2]); } });
R('to_ing', 16, '\\b(want|wants|wanted|need|needs|needed|try|tries|decide|decides|hope|plan|able|ought|order|chance|opportunity|ability|how) to ([a-z]{3,}ing)\\b',
  function(m){ return 'Sau "' + m[1] + ' to" dùng động từ nguyên mẫu, không dùng V-ing: "to ' + m[2] + '" → "to ' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1') + '…".'; },
  { skip: function(m){ return !!NOT_ING_VERB[m[2]]; } });
R('v_ing_after', 16, '\\b(enjoy|enjoys|enjoyed|avoid|avoids|avoided|mind|minds|consider|considers|considered|suggest|suggests|suggested|finish|finishes|finished|keep|keeps|practi[cs]e|practices|risk|risks|admit|admits|deny|denies|postpone|quit|quits|dislike|dislikes|imagine|imagines|recommend|recommends|resist|miss|misses) to ([a-z]+)\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng V-ing (không dùng "to + V"): "' + m[1] + ' ' + m[2].replace(/^/, 'to ') + '" → "' + m[1] + ' ' + (/e$/.test(m[2]) && !/ee$/.test(m[2]) ? m[2].slice(0, -1) : m[2]) + 'ing".'; },
  { skip: function(m){ return !BASE_V[m[2]]; } });
R('v_ing_need', 16, '\\b(want|wants|wanted|hope|hopes|plan|plans|decide|decides|decided|learn|learns|manage|manages|afford|refuse|refuses|expect|expects|promise|wish|wishes|tend|tends|seem|seems|fail|fails|choose|chooses|agree|agrees|intend|attempt|threaten|would like) ([a-z]{3,}ing)\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng "to + V" (không dùng V-ing): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' to ' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1') + '…".'; },
  { skip: function(m){ return !!NOT_ING_VERB[m[2]] || /^(plans|hopes|wishes|learns)$/.test(m[1]) && /^(training|building|housing|funding)$/.test(m[2]); } });
R('make_to', 16, '\\b(make|makes|made|making|let|lets|letting) (' + PEOPLE_OBJ + ') to ([a-z]+)\\b',
  function(m){ return 'Sau "' + m[1] + ' + ' + m[2] + '" dùng V nguyên mẫu, KHÔNG có "to": "' + m[1] + ' ' + m[2] + ' ' + m[3] + '…".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' to'; } });
R('make_to2', 16, '\\b(make|makes|made|making|let|lets|letting) (their|his|her|our|my|your|the) (children|kids|students|parents|employees|workers|friends|people|teenagers|citizens) to ([a-z]+)\\b',
  function(m){ return 'Sau "' + m[1] + ' + tân ngữ" dùng V nguyên mẫu, KHÔNG có "to".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3] + ' to'; } });
R('allow_noto', 16, '\\b(allow|allows|allowed|enable|enables|enabled|encourage|encourages|encouraged|force|forces|forced|persuade|persuades|permit|permits|require|requires|required|cause|causes|caused|advise|advises|remind|reminds|invite|invites|expect|expects|want|wants|tell|tells|ask|asks|teach|teaches|train|trains|motivate|motivates|inspire|inspires|urge|urges|oblige|obliges|convince|convinces) (' + PEOPLE_OBJ + '|their [a-z]+|the [a-z]+s) (' + BASE_V_SAFE + ')\\b(?! to)',
  function(m){ return 'Sau "' + m[1] + ' + ' + m[2] + '" cần "to + V": "' + m[1] + ' ' + m[2] + ' to ' + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, skip: function(m, c){ var nx = c.low.slice(c.idx + m[0].length).trim().split(/\s+/)[0] || ''; return /^(to|and|or)$/.test(nx) && false; } });
R('look_fwd', 16, '\\blook(?:s|ing|ed)? forward to (go|see|hear|meet|work|have|get|visit|read|study|learn|do|make|take|be)\\b',
  function(m){ return '"look forward to" + V-ing: "look forward to ' + m[1] + '" → "look forward to ' + m[1].replace(/e$/, '') + 'ing".'; });
R('used_to_ing', 16, '\\bused to ([a-z]{3,}ing)\\b',
  function(m){ return '"used to" (thói quen trong quá khứ) + V nguyên mẫu; "be used to" + V-ing: "used to ' + m[1] + '" cần xem lại.'; },
  { skip: function(m, c){ return !!NOT_ING_VERB[m[1]] || /\b(be|am|is|are|was|were|get|got|become|became|being|been|getting|gets|not|never|get|become)\s+(?:\w+\s+)?$/.test(before(c)); } });
R('very_verb', 17, '\\bvery (like|love|agree|enjoy|hate|prefer|understand|believe)\\b',
  function(m){ return 'Không dùng "very" trước động từ: "very ' + m[1] + '" → "' + m[1] + ' … very much" / "really ' + m[1] + '".'; });
R('suggest_obj', 16, '\\b(suggest|suggests|suggested|recommend|recommends|recommended) (me|us|him|her|them|you|people|students|children|parents|the government|governments|citizens|everyone) to ([a-z]+)\\b',
  function(m){ return '"' + m[1] + '" không đi với "tân ngữ + to V": dùng "' + m[1] + ' that + S + (should) + V" hoặc "advise/encourage + O + to V".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' to'; }, skip: function(m){ return !BASE_V[m[3]] && !VERB_FOR_TO[m[3]]; } });
R('for_v', 16, '\\bfor (improve|reduce|solve|achieve|prevent|increase|avoid|ensure|provide|reach|save|buy|get|find|keep|stop|protect|make|build|have|become|learn|study|work|live|travel|help|go|spend|earn|gain|develop|create|enjoy|relax|do) (?!(?:the|a|an|their|his|her|its|our|my|your|this|that|these|those|many|more|some|any|all|each|every|no|one|two|three)\\b)',
  function(m){ return 'Chỉ mục đích: "for + V" sai → dùng "to + V" hoặc "for + V-ing": "for ' + m[1] + '" → "to ' + m[1] + '" / "for ' + m[1].replace(/e$/, '') + 'ing".'; },
  { f: function(m){ return 'for ' + m[1]; }, skip: function(m, c){ var w = m[1]; if(/^(help|work|study|learn|keep|stop|find|go|get|save|buy|make|do|build|have|earn|gain|enjoy|relax|spend|live|travel|develop|create|become|protect|reach|provide)$/.test(w)){ var nx = c.low.slice(c.idx + m[0].length - 0); return !/^(?:[a-z]+ )?(the|a|an|their|his|her|its|our|my|your|this|that|these|those|many|more|some|any|all|each|every)\b|^[a-z]+ (?:the|a|an)\b/.test(nx) && !/^improve|reduce|solve|achieve|prevent|increase|avoid|ensure|reach/.test(w); } return false; } });
R('reason_because', 10, '\\b(reason|reasons) (?:[a-z]+ )?(is|was|are|were) because\\b',
  function(){ return '"The reason is because" thừa: dùng "The reason is that …" hoặc "This is because …".'; });
R('in_order', 16, '\\bin order (?!to\\b|that\\b|for\\b|of\\b)([a-z]+)',
  function(m){ return 'Thiếu "to": "in order to + V".'; });
R('order_ing', 16, '\\b(?:in order|so as) to ([a-z]{3,}ing)\\b',
  function(m){ return 'Sau "in order to / so as to" dùng V nguyên mẫu, không dùng V-ing.'; },
  { skip: function(m){ return !!NOT_ING_VERB[m[1]]; } });

/* ===== 2. thì & dạng động từ ===== */
R('have_base', 7, '\\b(have|has|had|having) (go|do|take|make|get|give|see|begin|know|grow|find|think|write|eat|drive|learn|bring|keep|leave|lose|win|buy|spend)\\b(?! (?:a|an|the|some|any|no|many|more|little|much)\\b)',
  function(m){ return 'Thì hiện tại hoàn thành: "' + m[1] + '" + V3 (quá khứ phân từ), không dùng V nguyên mẫu: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + (({ go: 'gone', do: 'done', take: 'taken', make: 'made', get: 'got/gotten', give: 'given', see: 'seen', come: 'come', become: 'become', begin: 'begun', know: 'known', grow: 'grown', find: 'found', think: 'thought', write: 'written', eat: 'eaten', drive: 'driven', learn: 'learned', bring: 'brought', put: 'put', keep: 'kept', leave: 'left', lose: 'lost', win: 'won', buy: 'bought', spend: 'spent' })[m[2]] || 'V3') + '".'; },
  { skip: function(m, c){ return /\b(to|will|would|can|could|should|must|may|might|do|does|did|not|don't|doesn't)\s*$/.test(before(c).trim()) && /^(have|has)$/.test(m[1]) && /\b(to)\s*$/.test(before(c).trim()) === false && false; } });
R('have_pastsimple', 7, '\\b(have|has|had|having) (' + Object.keys(PAST_AS_PP).join('|') + ')\\b',
  function(m){ return '"' + m[1] + '" + V3 (quá khứ phân từ): "' + m[2] + '" → "' + PAST_AS_PP[m[2]] + '".'; },
  { skip: function(m){ return /^(came|ran|become|did)$/.test(m[2]) && false; } });
R('have_3sg', 7, '\\b(has|have) (makes|takes|goes|causes|gives|leads|helps|becomes|affects|increases|reduces|requires|provides|brings|creates|improves)\\b(?! (?:in|of|to)\\b)',
  function(m){ return 'Thì hiện tại hoàn thành: "' + m[1] + '" + V3, không thêm -s: "' + m[1] + ' ' + m[2] + '" → dùng quá khứ phân từ.'; });
R('be_base', 12, '\\b(is|are|was|were|be|been|being|am) (' + A('go come work live travel stay walk eat sleep think learn buy sell make take get give find know see spend drive feel bring send choose lose die happen appear become exist ban solve do have') + ')\\b(?! (?:to|up|out|off|about|on|in)\\b)',
  function(m){ return 'Sau "' + m[1] + '" không dùng động từ nguyên mẫu: bị động → V3 ("' + m[1] + ' ' + (({ make: 'made', take: 'taken', give: 'given', find: 'found', buy: 'bought', sell: 'sold', send: 'sent', choose: 'chosen', lose: 'lost', know: 'known', see: 'seen', do: 'done', bring: 'brought', spend: 'spent', drive: 'driven', eat: 'eaten', get: 'got', have: 'had' })[m[2]] || m[2].replace(/e$/, '') + 'ed') + '"); tiếp diễn → V-ing ("' + m[1] + ' ' + m[2].replace(/e$/, '') + 'ing").'; },
  { skip: function(m, c){ return /\b(to|that|which|who)\s*$/.test(before(c).trim()) && false; } });
R('be_base2', 12, '\\b(is|are|was|were|be|been|being) (affect|solve|ban|reduce|improve|provide|require|protect|prevent|build|create|produce|encourage|allow|educate|teach|train|punish|destroy|replace|restrict|force|consider|accept|expect|recycle|discard|throw|promote|reward|treat|influence|tell|develop|limit|damage|waste|follow|join|attend|avoid|achieve|ensure|save)\\b(?! (?:to|up|out|off|about)\\b)',
  function(m){ return 'Câu bị động = be + V3: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + (m[2].replace(/y$/, 'ied').replace(/([^aeiou])e$/, '$1ed').replace(/e$/, 'd').replace(/([^d])$/, function(x, y){ return /d$/.test(m[2].replace(/y$/, 'ied').replace(/e$/, 'd')) ? '' : 'ed'; }) || m[2] + 'ed') + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
R('intrans_passive', 12, '\\b(is|are|was|were|be|been) (happened|occurred|appeared|emerged|disappeared|existed|died|consisted|became|arrived|remained|belonged|depended|stayed|seemed)\\b',
  function(m){ return '"' + m[2].replace(/ed$/, '') + '" là nội động từ, không dùng bị động: bỏ "' + m[1] + '" → "' + m[2].replace(/^became$/, 'became') + '".'; });
R('is_verb_basic', 17, '\\b(am|is|are|was|were) (not )?(agree|disagree|think|know|believe|enjoy|prefer|understand|remember)\\b',
  function(m){ return 'Không dùng "' + m[1] + '" trước động từ thường: "' + m[1] + ' ' + m[3] + '" → "' + (m[1] === 'am' ? 'I ' : '') + m[3] + '".'; });
R('past_marker_present', 7, '\\b(?:yesterday|last (?:week|month|year|night|summer)|\\d+ (?:years?|months?|weeks?|days?) ago|ten years ago|in (?:19\\d\\d|20[01]\\d))\\b[^.;]{0,60}?\\b(is|are|has|have|do|does)\\b',
  function(m){ return 'Có mốc thời gian quá khứ ("' + m[0].split(/\\b/)[0].slice(0, 20) + '…") → dùng thì quá khứ đơn (was/were/had/did…), không dùng "' + m[1] + '".'; },
  { f: function(m){ return m[1]; }, skip: function(m, c){ return /\b(today|now|nowadays|currently|at present|still|these days|but|while|whereas|than|and now|compared|since|that|which|who|because)\b/.test(m[0]) || /^(?:since|for)\b/.test(c.low); } });
R('pp_past_marker', 7, '\\b(has|have) (?:[a-z]+ed|gone|done|taken|made) (?:yesterday|last (?:week|month|year|night)|\\d+ (?:years?|months?|weeks?|days?) ago|in (?:19\\d\\d|20[01]\\d))\\b',
  function(){ return 'Có mốc thời gian quá khứ xác định → dùng quá khứ đơn, không dùng hiện tại hoàn thành.'; });
R('since_for', 7, '\\bsince (?:two|three|four|five|six|seven|eight|nine|ten|\\d+|many|several|a few) (?:years|months|weeks|days|hours|decades|centuries)\\b',
  function(){ return '"since" + mốc thời điểm; "for" + khoảng thời gian → "for five years".'; });
R('for_year', 7, '\\bfor (?:19\\d\\d|20[012]\\d)\\b',
  function(){ return '"for" + khoảng thời gian; "since" + mốc thời điểm → "since 2010".'; });
R('if_will', 18, '(?:^|, |\\. )(?:if|unless) ((?:[a-z\']+ ){1,8}?)(will|would)\\b(?! (?:like|mind|prefer|be willing|rather|please|care|be so kind))',
  function(m){ return 'Mệnh đề "if/unless" không dùng "' + m[2] + '": dùng hiện tại đơn (If + S + V(s), S + will + V).'; },
  { f: function(m){ return m[0].replace(/^(?:, |\. )/, '').trim(); }, skip: function(m, c){ return /,/.test(m[1]) || /\b(then|and)\b/.test(m[1]) && false; } });
R('when_will', 18, '^(?:when|as soon as|before|after|until|once) ((?:[a-z\']+ ){1,6}?)will\\b',
  function(m){ return 'Mệnh đề thời gian không dùng "will": dùng hiện tại đơn để nói về tương lai.'; },
  { f: function(m){ return m[0]; }, skip: function(m){ return /,/.test(m[1]) || /^when will\b/.test(m[0]); } });
R('unless_not', 18, '\\bunless ((?:[a-z]+ ){1,6}?)(not|never|no)\\b',
  function(){ return '"unless" đã mang nghĩa phủ định (= if … not): không dùng thêm "not".'; },
  { f: function(m){ return m[0]; }, skip: function(m){ return /,/.test(m[1]); } });
R('should_of', 8, '\\b(should|would|could|must|might) of\\b',
  function(m){ return '"' + m[1] + ' of" sai → "' + m[1] + ' have".'; });
R('did_not_ed', 6, '\\b(did not|didn\'t|do not|don\'t|does not|doesn\'t) ([a-z]{3,}(?:ed|s))\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng V nguyên mẫu: "' + m[2] + '" → nguyên mẫu.'; },
  { skip: function(m){ return !/^(went|had|made|took|got|saw|came|studied|worked|lived|used|needed|wanted|gave|found|knew|thought|told|wrote|ate|began|rose|fell|grew|became|goes|does|has|makes|takes|gets|comes|wants|needs|likes|uses|works|lives|gives|finds|knows|thinks|says|seems|looks|helps|plays|causes|leads|affects|reduces|increases|provides|requires|keeps|brings|creates|improves|studied|worked|lived|used|needed|wanted|looked|helped|played|caused|tried|asked|started|stopped|learned|moved|decided|believed|agreed)$/.test(m[2]) || /^(does not|doesn't)$/.test(m[1]) && /s$/.test(m[2]) === false; } });

/* ===== 3. danh từ, mạo từ, lượng từ ===== */
R('quant_sing', 1, '\\b(many|several|various|numerous|few|a few|both|these|those|two|three|four|five|six|seven|eight|nine|ten|hundreds of|thousands of|millions of|dozens of|a lot of|lots of|a number of|a large number of|a great number of|an increasing number of|a growing number of|a variety of|a range of|a wide range of|plenty of|all of the|all the|all) ' + NOUN_VP_ADJ + '(' + Object.keys(NS).join('|') + ')\\b(?!\\s*(?:of|[-\'’]|care|labour|labor|abuse|safety|protection|rights|development|education|support|friendly|oriented|based|related|centre|center|card|number|group|team|world|government|status|market|rate|price|health|service|services|policy|programme|program|system|training|skills?|industry|business|company|bag|bags|user|users|worker|workers|student|students|teacher|teachers|parent|parents|friend|friends|owner|owners|manager|managers|leader|leaders|member|members))',
  function(m){ var n = m[2]; return '"' + m[1] + '" đi với danh từ đếm được SỐ NHIỀU: "' + n + '" → "' + plural(n) + '".'; },
  { f: function(m){ return m[0].trim(); }, skip: function(m, c){ if(compoundNext(c, m)) return true; if(/^(all|all the|all of the)$/.test(m[1]) && !/^(student|child|animal|worker|person|bag|car|friend|parent|teacher|country|city|job|problem|product|reason|factor|benefit|advantage|disadvantage|skill|idea|way|thing)$/.test(m[2])) return true; return false; } });
R('a_plural', 1, '\\b(a|an|each|every|another|one) ' + '(?:(?:good|bad|great|big|small|large|new|old|young|serious|major|important|common|popular|healthy|different|useful|effective|particular|special|positive|negative|main|real|huge|wide) )?' + '(' + Object.keys(PLN).join('|') + '|' + PLURAL_A + ')\\b(?!\\s*(?:of\\b|[-\'’]))',
  function(m){ var w = m[2]; var one = PLN[w] || ({ people: 'person', children: 'child', men: 'man', women: 'woman' })[w]; return '"' + m[1] + '" đi với danh từ SỐ ÍT: "' + w + '"' + (one ? ' → "' + one + '"' : '') + '.'; },
  { f: function(m){ return m[0].trim(); }, skip: function(m, c){ if(/^(one)$/.test(m[1]) && /\b(of|no|every|each|at|in)\s*$/.test(before(c)) ) return true; if(m[2] === 'people' || m[2] === 'police' || m[2] === 'goods' || m[2] === 'clothes') return m[2] !== 'clothes' && m[2] !== 'goods' ? true : false; return /^(a|an)$/.test(m[1]) && /\b(number|lot|variety|range|series|couple|group|set|pair|majority|minority)$/.test(before(c).trim().split(/\s+/).slice(-1)[0] || '') && false; } });
R('a_uncount', 2, '\\b(a|an|each|every|another) (' + UNC_A + ')\\b',
  function(m){ return '"' + m[2] + '" là danh từ không đếm được → không dùng "' + m[1] + '" (dùng "a piece of ' + m[2] + '" / bỏ "' + m[1] + '").'; },
  { skip: function(m, c){ return compoundNext(c, m); } });
R('uncount_plural', 2, '\\b(staffs|researches|traffics|pollutions|accommodations|feedbacks|softwares|wealths|moneys|rubbishes|garbages|advices|informations|equipments|furnitures|knowledges|homeworks|luggages|evidences|progresses|musics|weathers|behaviours|behaviors|scenerys|machineries|transportations|infrastructures|educations|healths|labours|clothings|jewelleries)\\b',
  function(m){ return '"' + m[1] + '" là danh từ không đếm được, không thêm -s.'; });
R('irreg_pl', 1, '\\b(mens|womens|childrens|peoples|childs|mans|womans|foots|tooths|mouses|persons)\\b(?![\'’])',
  function(m){ return 'Dạng số nhiều không đúng: "' + m[1] + '" → ' + ({ mens: 'men', womens: 'women', childrens: 'children', peoples: 'people', childs: 'children', mans: 'men', womans: 'women', foots: 'feet', tooths: 'teeth', mouses: 'mice', persons: 'people' })[m[1]] + '.'; },
  { skip: function(m){ return m[1] === 'persons' || m[1] === 'peoples'; } });
R('num_of_sing', 1, '\\b(?:the|a) (?:large |small |great |growing |increasing |huge |total )?(?:number|variety|range|majority|minority|group|series|total) of (?:(?:the|these|those|their|our|its) )?(' + Object.keys(NS).join('|') + ')\\b(?!\\s*(?:of\\b|[-\'’]))',
  function(m){ return '"number/variety/range… of" + danh từ SỐ NHIỀU: "' + m[1] + '" → "' + plural(m[1]) + '".'; },
  { f: function(m){ return m[0].replace(/^(?:the|a) /, ''); } });
R('one_of_sing', 1, '\\bone of (?:the |these |those |their |our )?(?:(?:most|best|biggest|main|major|key|top|leading|largest|greatest|worst|common) )?(?:(?:important|serious|effective|common|popular|beneficial|harmful|significant|useful|powerful|dangerous|efficient|big|good|bad|great|major) )?(' + Object.keys(NS).join('|') + ')\\b(?!\\s*(?:of\\b|[-\'’]|s\\b))',
  function(m){ return '"one of the …" + danh từ SỐ NHIỀU: "' + m[1] + '" → "' + plural(m[1]) + '".'; },
  { f: function(m){ return m[0].replace(/^one of /, ''); } });
R('other_sing', 1, '\\b(others|another) (' + Object.keys(PLN).join('|') + ')\\b',
  function(m){ return m[1] === 'others' ? '"others" là đại từ, không đi trước danh từ → dùng "other + danh từ số nhiều".' : '"another" + danh từ SỐ ÍT: "' + m[2] + '" → "' + PLN[m[2]] + '" (hoặc "other ' + m[2] + '").'; });
R('this_pl', 15, '\\b(this) (' + Object.keys(PLN).join('|') + ')\\b(?!\\s+(?:of|[-\'’]))',
  function(m){ return '"this" đi với danh từ số ít: "this ' + m[2] + '" → "these ' + m[2] + '" / "this ' + PLN[m[2]] + '".'; },
  { skip: function(m, c){ return /\b(that|which)\s*$/.test(before(c)) || /\b(people|police|goods|clothes|news)\b/.test(m[2]); } });
R('these_sing', 15, '\\b(these|those) (' + Object.keys(NS).join('|') + ')\\b(?!\\s*(?:of|[-\'’]|s\\b|care|labour))',
  function(m){ return '"' + m[1] + '" đi với danh từ số nhiều: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + plural(m[2]) + '" / "' + (m[1] === 'these' ? 'this' : 'that') + ' ' + m[2] + '".'; },
  { skip: function(m, c){ return true; } });
R('less_pl', 4, '\\bless (people|students|children|jobs|cars|accidents|animals|friends|books|hours|problems|trees|countries|cities|families|workers|tourists|crimes|things|opportunities|choices|options|times|days|years|items|products|goods|bags|teachers|parents)\\b',
  function(m){ return 'Danh từ đếm được số nhiều → dùng "fewer": "less ' + m[1] + '" → "fewer ' + m[1] + '".'; });
R('np_missing_art_vp', 3, '\\b(' + VERBS_NP + ') ' + NOUN_VP_ADJ + '(' + NOUN_VP + ')\\b' + LA_NP,
  function(m){ return 'Danh từ đếm được số ít "' + m[2] + '" sau "' + m[1] + '" cần có mạo từ (a / the…) hoặc dùng số nhiều ("' + plural(m[2]) + '").'; },
  { f: function(m){ return m[0].trim().replace(/[.,;:!?]$/, ''); }, skip: function(m, c){ if(m[1] === 'own' && /(?:\b(?:my|your|his|her|its|our|their|whose)|['’]s?)\s*$/.test(before(c))) return true; /* its own garden */ var w = m[2]; var nx = c.low.slice(c.idx + m[0].length).trim().split(/\s+/)[0] || ''; if(/^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|each|every|another|one|any|some|no|such|more|most|many|much|other|both|all|several|few|little|own)\b/.test(m[1] === w ? '' : '') ) return true; return false; } });
R('np_missing_art_prep', 3, '\\b(' + PREPS_NP + ') ' + NOUN_VP_ADJ + '(' + NOUN_VP + ')\\b' + LA_NP,
  function(m){ return 'Danh từ đếm được số ít "' + m[2] + '" sau "' + m[1] + '" cần có mạo từ (a / the…) hoặc dùng số nhiều ("' + plural(m[2]) + '").'; },
  { f: function(m){ return m[0].trim().replace(/[.,;:!?]$/, ''); } });
R('affect_effect_v', 17, '\\b(will|can|could|may|might|would|should|must|to|not|does|do|did|also) effect (the|our|people|their|his|her|its|many|all|on?)\\b',
  function(m){ return '"effect" là danh từ; động từ "ảnh hưởng" là "affect": "' + m[1] + ' affect…".'; });
R('affect_effect_n', 17, '\\b(an|the|negative|positive|bad|good|serious|major|harmful|adverse|great|big|huge|significant|direct|side) affects?( on| of| in| to)\\b',
  function(m){ return '"affect" là động từ; danh từ "tác động" là "effect": "' + m[1] + ' effect' + m[2] + '".'; });
R('affect_to', 14, '\\b(affect|affects|affected|affecting) (to|on)\\b',
  function(m){ return '"affect" là ngoại động từ, không cần giới từ: "affect ' + m[2] + ' …" → "affect …".'; });
R('effect_to', 14, '\\b(effects?|impacts?) (to|for)\\b',
  function(m){ return '"' + m[1] + '" đi với "on": "' + m[1] + ' on …" (không dùng "' + m[2] + '").'; });
R('adj_noun_form', 17, '\\b(is|are|was|were|be|become|becomes|became|very|so|too|extremely|really|quite) (danger|benefit|harm|health|beauty|success|pollute|safety|importance|care|economy|difference|science)\\b(?!\\s+(?:of|to|for|in|on|and))',
  function(m){ var fx = { danger: 'dangerous', benefit: 'beneficial', harm: 'harmful', health: 'healthy', beauty: 'beautiful', success: 'successful', pollute: 'polluted', safety: 'safe', importance: 'important', care: 'careful', economy: 'economic', difference: 'different', science: 'scientific' }; return 'Sai từ loại: sau "' + m[1] + '" cần tính từ → "' + m[2] + '" → "' + fx[m[2]] + '".'; },
  { skip: function(m, c){ return /\b(a|an|the)$/.test(before(c).trim()); } });
R('different_noun', 17, '\\b(a|the|big|main|major|huge|clear|great|obvious|significant|key) different (between|in|of)\\b',
  function(m){ return 'Sai từ loại: danh từ là "difference": "' + m[1] + ' difference ' + m[2] + '".'; });
R('enough_adj', 11, '\\benough (good|big|large|strong|safe|old|young|rich|clean|cheap|fast|careful|early|late|wide|high|serious|educated|skilled|qualified|expensive|healthy|comfortable|important|easy|hard)(?=\\s(?:to|for|and|but|or|that)\\b|[.,;])',
  function(m){ return '"enough" đứng SAU tính từ: "enough ' + m[1] + '" → "' + m[1] + ' enough".'; });
R('more_adj', 11, '\\b(more|most) (' + COMP_ADJ + ')\\b(?![-\'’])(?!\\s*(?:people|time|money|and more))',
  function(m){ return 'Tính từ ngắn dùng -er/-est: "' + m[1] + ' ' + m[2] + '" → "' + (m[1] === 'more' ? COMP_FIX[m[2]] : 'the ' + COMP_FIX[m[2]].replace(/er$/, 'est').replace(/ier$/, 'iest')) + '".'; },
  { skip: function(m, c){ var nx = c.low.slice(c.idx + m[0].length).trim().split(/\s+/)[0] || ''; return m[1] === 'most' || /^(hard|late|early|long|high|low|near|slow|fast|quick|deep|short|clean|cold|hot|old|young|large|small|big)$/.test(m[2]) && /^(people|time|money|than|and|is|are|working|-)/.test(nx) === false && /^(hard|long|high|low|late|early|fast|deep|near|slow|quick|clean|old|young|large|small|big|cold|hot|short)$/.test(m[2]) && /^(to|as|for|in|on|of|with|by|that|which|who)$/.test(nx) === false ? false : /^(people|time|money|work|attention|effort|than)$/.test(nx) && false; } });
R('then_than', 11, '\\b(more|less|better|worse|higher|lower|bigger|smaller|larger|easier|cheaper|faster|older|younger|longer|stronger|harder|happier|healthier|safer|taller|wider|richer|poorer|fewer|greater|further|rather|other|different|fun|important|expensive|convenient|effective|useful|popular|common|dangerous|serious|difficult|beneficial|harmful) then\\b',
  function(m){ return 'So sánh dùng "than" (không phải "then"): "' + m[1] + ' than".'; });
R('as_than', 11, '\\bas (good|bad|big|large|small|high|low|long|old|young|easy|hard|cheap|fast|important|expensive|popular|common|serious|much|many) than\\b',
  function(m){ return 'So sánh bằng: "as … as" (không dùng "than").'; });
R('prefer_than', 11, '\\bprefer (?:[a-z]+ ){0,5}?than\\b',
  function(){ return '"prefer A to B" (hoặc "would rather A than B"), không dùng "prefer … than".'; },
  { f: function(m){ return m[0].replace(/^prefer /, '').split(' ').slice(-1)[0] === 'than' ? 'than' : m[0]; }, skip: function(m){ return /\brather\b/.test(m[0]); } });
R('to_much', 4, '\\b(is|are|was|were|be|been|eat|eats|spend|spends|drink|drinks|sleep|sleeps|watch|watches|worry|worries|talk|talks|cost|costs) to (much|many)\\b(?! (?:of|people|[a-z]+s|different|more)\\b)',
  function(m){ return '"to much/many" sai → "too much/too many" (quá nhiều).'; },
  { f: function(m){ return 'to ' + m[2]; } });
R('alot', 4, '\\b(alot|a lots of|a lots|lots of of|a lot of of)\\b',
  function(m){ return '"' + m[1] + '" sai → "a lot of" / "lots of" (alot không tồn tại).'; });
R('most_of_pl', 15, '\\b(most|many|some|all|few|several|both) of (people|students|children|teenagers|parents|workers|countries|cities|youngsters|adults|men|women|them|us)\\b',
  function(m){ return '"' + m[1] + ' of" + danh từ cần "the/these/their": "' + m[1] + ' of the ' + m[2] + '" (hoặc bỏ "of": "' + m[1] + ' ' + m[2] + '").'; },
  { skip: function(m){ return /^(them|us)$/.test(m[2]) || m[1] === 'both' && false; } });
R('a_lot_adj', 4, '\\b(a|an) (lot|number) (?!of\\b)(?:[a-z]+)',
  function(m){ return '"a ' + m[2] + '" phải đi với "of": "a ' + m[2] + ' of …".'; },
  { skip: function(m, c){ var nx = c.low.slice(c.idx + m[0].length).trim().split(/\s+/)[0] || ''; return true; } });
R('rel_which_people', 13, '\\b(people|person|man|woman|children|students|teachers|workers|parents|those|everyone|anyone|someone|doctors|drivers|citizens|users|youngsters|adults|individuals|customers|consumers|teenagers|employees|friends|children) which\\b',
  function(m){ return 'Đại từ quan hệ chỉ NGƯỜI dùng "who/that": "' + m[1] + ' which" → "' + m[1] + ' who".'; });
R('rel_who_things', 13, '\\b(things?|problems?|ways?|bags|products|cars|countries|cities|places|reasons|machines|plastic|technology|pollution|factories|schools|jobs|companies|governments|effects|results|animals|cars) who\\b',
  function(m){ return 'Đại từ quan hệ chỉ VẬT dùng "which/that": "' + m[1] + ' who" → "' + m[1] + ' which".'; });
R('rel_comma_that', 13, '[a-z], that (is|are|was|were|has|have|can|will|makes|causes|leads|helps|gives|allows|means|provides)\\b',
  function(m){ return 'Mệnh đề quan hệ không xác định (có dấu phẩy) dùng "which", không dùng "that": ", which ' + m[1] + '…".'; },
  { f: function(m){ return ', that ' + m[1]; }, skip: function(m, c){ return /\bit (is|was|has been)\b/.test(c.low) || /^(not|only)\b/.test(c.low); } });
R('all_what', 13, '\\b(all|everything|something|anything|nothing|the thing|the only thing) what\\b',
  function(m){ return '"' + m[1] + ' what" sai → "' + m[1] + ' that".'; });
R('rel_which_pronoun', 13, '\\bwhich (?:is |are |was |were )?(?:it|they) (is|are|was|were|can|will|has|have)\\b',
  function(){ return 'Thừa đại từ sau "which": "which" đã thay cho chủ ngữ.'; },
  { skip: function(m){ return true; } });

/* ===== 4. giới từ & cụm cố định ===== */
var PREP_FIX = [
 ['discuss about', 'discuss', 'Động từ "discuss" không cần giới từ: "discuss about X" → "discuss X".'],
 ['mention about', 'mention', '"mention" không cần giới từ: "mention X".'],
 ['emphasi[sz]e on', 'emphasize', '"emphasize" không cần giới từ: "emphasize X" (hoặc "put emphasis on X").'],
 ['return back', 'return', '"return" đã có nghĩa "quay lại" → bỏ "back".'],
 ['explain about', 'explain', '"explain" không cần "about": "explain X".'],
 ['describe about', 'describe', '"describe" không cần "about".'],
 ['contact to', 'contact', '"contact" không cần "to": "contact X".'],
 ['reach to', 'reach', '"reach" không cần "to": "reach X".'],
 ['enter to', 'enter', '"enter" không cần "to": "enter X".'],
 ['marry with', 'marry', '"marry" không cần "with": "marry X".'],
 ['resemble to', 'resemble', '"resemble" không cần "to".'],
 ['attend to (?:the )?(?:class|school|lesson|meeting|course|university|college)', 'attend', '"attend" không cần "to": "attend a class".'],
 ['listen (?:the |to the )?(?:music|radio|songs?|news|podcasts?|teachers?)', 'listen to', '"listen" đi với "to": "listen to music".'],
 ['depend(?:s|ed|ing)? (?:of|in|from|to)\\b', 'depend on', '"depend" đi với "on": "depend on".'],
 ['rely(?:ing)? (?:in|at|of|to)\\b', 'rely on', '"rely" đi với "on".'],
 ['relies (?:in|at|of|to)\\b', 'relies on', '"rely" đi với "on".'],
 ['focus(?:es|ed|ing)? (?:in|at|about|to)\\b', 'focus on', '"focus" đi với "on".'],
 ['concentrate (?:in|at|to|about)\\b(?! (?:class|classes|school|lessons?|lectures?|a|an|the|such|noisy|quiet|silence|crowded|public|front|libraries|library|offices?|environments?|places?|rooms?)\\b)', 'concentrate on', '"concentrate" đi với "on".'],
 ['interested (?:on|at|about|with|to)\\b', 'interested in', '"interested" đi với "in".'],
 ['different with\\b', 'different from', '"different" đi với "from" (hoặc "to"), không dùng "with".'],
 ['similar with\\b', 'similar to', '"similar" đi với "to".'],
 ['capable to\\b', 'capable of', '"capable" đi với "of" + V-ing.'],
 ['responsible of\\b', 'responsible for', '"responsible" đi với "for".'],
 ['participate (?:at|to|on)\\b', 'participate in', '"participate" đi với "in".'],
 ['suffer(?:s|ed|ing)? of\\b', 'suffer from', '"suffer" đi với "from".'],
 ['consist (?:in|from)\\b', 'consist of', '"consist" đi với "of".'],
 ['graduate (?:university|college|school|high school)\\b', 'graduate from', '"graduate" đi với "from".'],
 ['pay attention (?:on|at|about|for)\\b', 'pay attention to', '"pay attention" đi với "to".'],
 ['arrive(?:s|d)? to\\b', 'arrive at/in', '"arrive" đi với "at/in", không dùng "to".'],
 ['go to home\\b', 'go home', '"go home" (không có "to").'],
 ['contribute(?:s|d)? (?:for|in)\\b', 'contribute to', '"contribute" đi với "to".'],
 ['contributing (?:for|in)\\b', 'contributing to', '"contribute" đi với "to".'],
 ['lack(?:s|ed)? (?:in|for|from)\\b', 'lack of', '"lack" đi với "of" (hoặc ngoại động từ "lack X").'],
 ['in the other hand\\b|in other hand\\b|on other hand\\b', 'on the other hand', '"On the other hand" (giới từ "on", có "the").'],
 ['besides of\\b', 'besides', '"besides" không đi với "of".'],
 ['despite of\\b', 'despite', '"despite" không đi với "of" (in spite of / despite).'],
 ['in spite (?!of)', 'in spite of', '"in spite of" cần có "of".'],
 ['in term of\\b|in terms (?!of)', 'in terms of', '"in terms of" (có "s" và "of").'],
 ['in conclude\\b|in the conclusion\\b|at the conclusion\\b', 'in conclusion', '"In conclusion" (hoặc "To conclude").'],
 ['according to me\\b|according me\\b', 'in my opinion', 'Không nói "according to me": dùng "In my opinion".'],
 ['at nowadays\\b|in nowadays\\b|in the nowadays\\b|the nowadays\\b', 'nowadays', '"nowadays" đứng một mình, không có giới từ/mạo từ phía trước.'],
 ['at the present\\b', 'at present', '"at present" (không có "the").'],
 ['in the future time\\b', 'in the future', '"in the future".'],
 ['beside that\\b', 'besides that', '"besides" (thêm s) mới có nghĩa "ngoài ra".'],
 ['and etc\\b', 'etc.', '"etc." đã có nghĩa "và…", không dùng "and etc."'],
 ['in my point of views?\\b|in my view point\\b', 'in my opinion', 'Dùng "In my opinion" hoặc "From my point of view".'],
 ['in my opinion,? i (?:think|believe|feel|agree)\\b', 'In my opinion', '"In my opinion, I think" bị lặp ý: chỉ dùng một trong hai.'],
 ['as we know that\\b', 'as we know', '"As we know" (bỏ "that").']
];
PREP_FIX.forEach(function(x, i){
  R('prep' + i, 14, '\\b(?:' + x[0] + ')', function(m){ return x[2]; }, { f: function(m){ return m[0].trim(); } });
});

/* ===== 5. cấu trúc câu & liên từ ===== */
R('although_but', 10, '^(?:although|though|even though|even if) [^.]*?, but\\b',
  function(){ return '"Although … , but …" sai: chỉ dùng MỘT trong hai (Although … , S + V / S + V, but …).'; },
  { f: function(){ return ', but'; } });
R('because_so', 10, '^(?:because|since|as) [^.]*?, so\\b',
  function(){ return '"Because … , so …" sai: chỉ dùng MỘT trong hai (Because … , S + V / … so …).'; },
  { f: function(){ return ', so'; }, skip: function(m){ return /^as\b/.test(m[0]) && false; } });
R('because_of_clause', 10, '\\b(because of|due to|owing to|thanks to) (it|they|he|she|we|people|there|this|that|i|you) (is|are|was|were|have|has|can|will|do|does|make|makes|cause|causes)\\b',
  function(m){ return '"' + m[1] + '" + danh từ/V-ing; trước một mệnh đề (S + V) phải dùng "because": "because ' + m[2] + ' ' + m[3] + '…".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
R('despite_clause', 10, '\\b(despite|in spite of) (it|they|he|she|we|there|this|that|i|you) (is|are|was|were|have|has|can|will|do|does)\\b',
  function(m){ return '"' + m[1] + '" + danh từ/V-ing, không + mệnh đề: dùng "although + S + V".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
R('comma_splice_adv', 20, '\\b[a-z]{3,}, (however|therefore|moreover|furthermore|nevertheless|consequently|thus|hence),? (?:the|a|an|it|they|we|he|she|this|these|those|people|there|many|some|more|i)\\b',
  function(m){ return 'Hai mệnh đề đầy đủ không nối bằng dấu phẩy + "' + m[1] + '": tách thành 2 câu (dùng dấu chấm) hoặc dùng dấu chấm phẩy (;) trước "' + m[1] + '".'; },
  { f: function(m){ return ', ' + m[1]; }, skip: function(m, c){ var w = before(c).trim().split(/\s+/); return w.length < 6 || SUBORD_START.test(c.low) && /,/.test(before(c)) === false; } });
R('adv_no_punct', 20, '[a-z] (however|moreover|furthermore|nevertheless|consequently|therefore) (?:the|a|an|it|they|we|he|she|this|these|those|people|there|many|some|i|students|children)\\b',
  function(m){ return 'Trước "' + m[1] + '" cần dấu chấm hoặc dấu chấm phẩy, sau "' + m[1] + '" cần dấu phẩy.'; },
  { f: function(m){ return m[1]; }, skip: function(m, c){ return /[,;]$/.test(before(c).trim()) || /^(however|therefore)\b/.test(c.low) && c.idx < 3; } });
R('comma_splice_pron', 20, '\\b[a-z]{3,}, (it|this|they|he|she|we|these|those|people|there|students|children|parents) (is|are|was|were|can|will|should|must|may|might|could|would|has|have|had|does|do|did|make|makes|lead|leads|cause|causes|take|takes|get|gets|become|becomes|need|needs|want|wants|use|uses|help|helps|provide|provides|give|gives|prefer|think|believe|feel|spend|spends|show|shows|cause|harm|damage|waste|lose|contribute|result|suffer|prefer|love|hate|enjoy|avoid|reduce|improve|increase|protect|prevent|produce|create|provide|bring|allow|encourage|keep)\\b',
  function(m){ return 'Lỗi nối câu bằng dấu phẩy (comma splice): hai mệnh đề đầy đủ cần "and/but/so/because", hoặc tách thành 2 câu: ", ' + m[1] + ' ' + m[2] + '…".'; },
  { f: function(m){ return ', ' + m[1] + ' ' + m[2]; }, skip: function(m, c){ if(/^(?:(?:but|and|so|yet|then|however) )?(to|by|with|in|on|at|for|from|after|before|during|despite|without|instead|given|according|as|since|although|though|while|when|if|because|once|unless|whereas)\b/.test(c.low)) return true;
      var b = before(c), first = c.low.split(/\s+/)[0] || '';
      if(/^(but |and |so )?([a-z]+ing|to|in|on|at|as|for|with|by|from|after|before|during|under|over|through|given|despite|according|due|owing|instead|besides|without|within|between|among|across|about|regarding|because|if|when|while)\b/.test(c.low)) return true;
      if(b.indexOf(',') >= 0 || /^[a-z]+ly\b|^(later|then|now|today|once|first|next|finally|thus|hence|also|still|yet|even)\b/.test(c.low) || /^to\b|\bin order to\b/.test(c.low)) return true;
      if(/\b(because|if|when|while|although|though|since|unless|once|whenever|after|before|as soon as|with|by|through|during|without|despite)\b[^,]*$/.test(b)) return true;
      if(SUBORD_START.test(c.low) || /^the (more|less|better|worse|higher|lower|bigger|smaller|larger|easier|harder)\b/.test(c.low) || /^(this|that|these|those)\b/.test(c.low) && false) return true;
      if(!/\b(is|are|was|were|can|will|should|must|may|might|could|would|has|have|had|does|do|did|make|makes|lead|leads|cause|causes|take|takes|get|gets|become|becomes|need|needs|want|wants|use|uses|help|helps|provide|provides|give|gives|prefer|think|believe|feel|spend|spends|show|shows|[a-z]+s)\b/.test(b)) return true;
      if(b.trim().split(/\s+/).length < 3) return true;
      var segs = b.split(',');
      if(segs.length > 1 && SUBORD_START.test(segs[segs.length - 2].trim() + ' ')) return false;
      return false; } });
R('frag_because', 10, '^(because|although|though|whereas|even though|even if) [^,]+$',
  function(m){ return 'Câu bắt đầu bằng "' + m[1] + '" mà không có mệnh đề chính: thiếu dấu phẩy + mệnh đề chính, hoặc nối vào câu trước (câu chưa hoàn chỉnh).'; },
  { f: function(m){ return m[1]; }, skip: function(m, c){ return c.low.split(/\s+/).length < 4; } });
R('no_subject_adj', 9, '^(is|are|was|were|can|will|should|must) (very |really |so |quite )?(important|necessary|good|bad|difficult|easy|possible|true|clear|better|essential|beneficial|harmful|hard|dangerous|obvious|helpful|useful)\\b',
  function(m){ return 'Thiếu chủ ngữ: "' + m[1].charAt(0).toUpperCase() + m[1].slice(1) + ' ' + m[3] + '…" → "It ' + m[1] + ' ' + m[3] + '…".'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3]; } });
R('no_subject_have', 9, '^(have|has) (many|a|an|some|several|much|a lot|lots|numerous|various)\\b',
  function(m){ return 'Thiếu chủ ngữ: "' + m[1] + ' ' + m[2] + '…" nghĩa là "có" → "There ' + (m[2] === 'a' || m[2] === 'an' || m[2] === 'much' ? 'is' : 'are') + ' ' + m[2] + '…".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
R('there_have', 9, '\\bthere (have|has) (many|a|an|some|several|much|a lot of|lots of|numerous|various|no|few|two|three|four|five)\\b',
  function(m){ return '"there have/has" sai → "there is/are" (có…).'; });
R('there_is_pl', 5, '\\bthere (is|was) (many|several|few|numerous|various|two|three|four|five|six|a lot of|lots of|a number of|a variety of|a range of)\\b',
  function(m){ return '"there ' + m[1] + ' ' + m[2] + '" → dùng "there ' + (m[1] === 'is' ? 'are' : 'were') + '" với danh từ số nhiều.'; },
  { skip: function(m, c){ return /\b(a lot of|lots of)\b/.test(m[2]) && /\b(of)\s+(?:the\s+)?(?:information|money|food|water|traffic|pollution|time|noise|evidence|research|knowledge|advice|work|homework|waste|rubbish|energy|space|stress|pressure|crime|violence|damage|progress|stuff)\b/.test(c.low.slice(c.idx)); } });
R('start_conj', 20, '^(and|but|so) (?!that\\b)',
  function(m){ return 'Văn viết học thuật không bắt đầu câu bằng "' + m[1] + '": dùng "In addition, / However, / Therefore, …".'; },
  { f: function(m){ return m[1]; }, p: 1, style: true });
R('contraction', 20, '\\b(?:don\'t|doesn\'t|can\'t|won\'t|isn\'t|aren\'t|wasn\'t|weren\'t|haven\'t|hasn\'t|didn\'t|couldn\'t|shouldn\'t|wouldn\'t|it\'s|that\'s|there\'s|i\'m|they\'re|we\'re|you\'re|i\'ve|we\'ve|they\'ve|let\'s|what\'s)\\b',
  function(m){ return 'Tránh viết tắt trong bài viết học thuật: "' + m[0] + '" → viết đầy đủ (' + ({ "don't": 'do not', "doesn't": 'does not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "didn't": 'did not', "couldn't": 'could not', "shouldn't": 'should not', "wouldn't": 'would not', "it's": 'it is', "that's": 'that is', "there's": 'there is', "i'm": 'I am', "they're": 'they are', "we're": 'we are', "you're": 'you are', "i've": 'I have', "we've": 'we have', "they've": 'they have', "let's": 'let us', "what's": 'what is' })[m[0]] + ').'; },
  { p: 1, style: true });
R('informal', 20, '\\b(stuff|guys|gonna|wanna|gotta|kinda|sorta|yeah|awesome|tons of|a bunch of|big deal|lots of stuff)\\b',
  function(m){ return 'Từ quá thân mật cho bài viết học thuật: "' + m[1] + '" → dùng từ trang trọng hơn.'; },
  { p: 1, style: true });
R('sp_before_punct', 20, '[a-z0-9] [,.;:!?](?:\\s|$)',
  function(){ return 'Không có khoảng trắng trước dấu câu (. , ; : ! ?).'; },
  { f: function(m){ return m[0].trim(); }, p: 1, skip: function(m, c){ return /\d [.,]\d/.test(m[0]) ; } });
R('intro_comma', 20, '^(however|therefore|moreover|furthermore|in addition|for example|for instance|in conclusion|on the other hand|as a result|in contrast|consequently|nevertheless|additionally|besides|similarly|firstly|secondly|thirdly|lastly|thus|hence|in summary|to conclude|in short|of course|in fact|unfortunately|fortunately) (?!,)(?=[a-z])',
  function(m){ return 'Sau từ nối "' + m[1] + '" ở đầu câu cần có dấu phẩy: "' + m[1].charAt(0).toUpperCase() + m[1].slice(1) + ', …".'; },
  { f: function(m){ return m[1]; }, p: 1, skip: function(m, c){ return /^(thus|hence|besides|similarly|additionally|lastly)\b/.test(c.low) && /^(thus|hence)\b/.test(c.low) === false && false; } });
R('spelling', 17, '\\b(' + Object.keys(SPELL).join('|') + ')\\b',
  function(m){ return 'Sai chính tả: "' + m[1] + '" → "' + SPELL[m[1].toLowerCase()] + '".'; },
  { skip: function(){ return false; } });


/* ===== 6. bổ sung: modal/to/giới từ + dạng động từ sai ===== */
var V3S = A('saves makes takes causes leads helps gives becomes reduces requires provides brings creates improves allows encourages prevents protects produces keeps gets finds knows goes comes spends wastes damages harms affects increases');
var V3S_TO = A('saves makes takes causes leads helps gives becomes reduces requires provides brings creates improves allows encourages prevents protects produces keeps gets finds knows goes comes');
var VERB_ONLY = A('invest improve reduce solve achieve prevent avoid ensure join attend play enjoy build protect find make take get give buy sell eat drive live stay do be have go see meet send choose reach provide encourage educate teach punish destroy replace consider accept recycle promote reward spread develop pay keep leave start begin stop');
var PEOPLE_PL = A('people children students teenagers parents workers citizens adults youngsters employees customers consumers drivers users individuals residents tourists experts scientists teachers doctors farmers companies governments countries cities families friends animals jobs cars problems benefits advantages disadvantages effects results factors reasons skills');
R('modal_s', 8, '\\b(can|could|will|would|should|must|may|might|shall|do|does|did|cannot) ([a-z]{3,}s)\\b',
  function(m){ var b = third2base(m[2]); return 'Sau "' + m[1] + '" dùng động từ nguyên mẫu (không thêm -s): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + b + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m){ return !verbish(m[2]) || !!NOUNISH_S[m[2]] || !/s$/.test(m[2]) || /(ss|us|is)$/.test(m[2]) || !VERB_SET[third2base(m[2])]; } });
R('modal_to', 8, '\\b(can|could|will|would|should|must|may|might|shall) to (' + A('be do have make take get go use protect reduce improve solve ban keep give find ensure provide') + ')\\b',
  function(m){ return 'Sau "' + m[1] + '" KHÔNG dùng "to": "' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' to'; } });
R('modal_to_any', 8, '\\b(should|must|could|would|might) to ([a-z]{3,})\\b',
  function(m){ return 'Sau "' + m[1] + '" KHÔNG dùng "to": "' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' to'; } });
R('modal_ing', 8, '\\b(can|could|will|would|should|must|may|might|shall) (?:not |never |also |always |often )?([a-z]{3,}ing)\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng động từ nguyên mẫu, không dùng V-ing: "' + m[2] + '" → "' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1') + '".'; },
  { f: function(m){ return m[1] + ' ' + m[0].slice(m[1].length + 1); }, skip: function(m){ return !!NOT_ING_VERB[m[2]] || /^(being)$/.test(m[2]) && false; } });
R('modal_past', 8, '\\b(can|could|will|would|should|must|may|might|shall|to) (lost|went|took|made|got|gave|saw|came|did|found|knew|thought|wrote|began|became|ran|grew|spent|bought|brought|taught|chose|worse)\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng động từ nguyên mẫu, không dùng quá khứ: "' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ return m[2] === 'worse' || m[1] === 'to' && /\b(due|owing|according|compared|similar|thanks|key|solution|access|response|addition|reference|next|prior|close|relevant|contrary)\s*$/.test(before(c).trim()); } });
R('to_s_verb', 6, '\\bto (' + V3S_TO + ')\\b',
  function(m){ return 'Sau "to" dùng động từ nguyên mẫu: "to ' + m[1] + '" → bỏ -s.'; },
  { f: function(m){ return 'to ' + m[1]; }, skip: function(m, c){ return /\b(due|owing|according|compared|similar|thanks|key|solution|access|response|addition|reference|attention|leads?|contributes?|contributed|related|relating|limited|exposed|committed|devoted|dedicated|opposed|object|objects|next)\s*$/.test(before(c).trim()); } });
R('to_ing_gen', 16, '\\b(help|helps|helped|helping|chance|chances|opportunity|opportunities|try|tries|tried|want|wants|wanted|need|needs|needed|like|likes|learn|learns|able|important|necessary|easy|hard|difficult|possible|ability|decide|decides|decided|plan|plans|hope|hopes|how|children|students|people|them|us|him|her|teenagers|parents|everyone|time|way|ways|enough|better|best|good|useful|essential|vital|crucial|encourage|encourages|encouraged|allow|allows|allowed|enable|enables|force|forces|forced|ask|asks|asked|tell|tells|told|advise|advises|persuade|persuades|inspire|inspires) to ([a-z]{3,}ing)\\b',
  function(m){ return 'Sau "to" dùng động từ nguyên mẫu, không dùng V-ing: "to ' + m[2] + '" → "to ' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1') + '".'; },
  { f: function(m){ return 'to ' + m[2]; }, skip: function(m){ return !!NOT_ING_VERB[m[2]]; } });
R('prep_bare_verb', 16, '\\b(by|instead of|without|after|before|of|about|from|for|than|while|on|in|at) (' + VERB_ONLY + ')\\b(?= (?:the|a|an|their|his|her|its|our|my|your|more|less|many|much|some|any|all|clubs|people|students|friends|children|[a-z]+s)\\b|[.,;]|$)',
  function(m){ return 'Sau giới từ "' + m[1] + '" dùng V-ing: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + (/[^aeiou][aeiou][^aeiouwxy]$/.test(m[2]) && m[2].length <= 4 ? m[2] + m[2].slice(-1) : m[2].replace(/e$/, '')) + 'ing".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ return /^(in|at|on|of|from|about)$/.test(m[1]) && /^(be|do|have|make|take|get|give|go|see|find|keep|meet|send|buy|sell|eat|drive|live|stay|play|pay|stop|start|leave|begin)$/.test(m[2]) || /\b(how|what|where|when|why|who|whether|not|to|can|will|would|should|must|may|might|could|do|does|did|let|lets|make|makes|made|help|helps|see|hear|watch|and|or|but)\s*$/.test(before(c).trim()) && /^(by|about|from|for|than|while|on|in|at|of)$/.test(m[1]) && false || /\b(the|a|an|this|that|these|those|my|your|his|her|their|our|its)\s*$/.test(before(c).trim()); } });
R('prefer_bare', 16, '\\bprefer (live|work|study|stay|eat|buy|use|play|travel|spend) (?=in|at|on|with|a|an|the|to|alone|outside|abroad|online|from|by|near)',
  function(m){ return '"prefer" + V-ing hoặc "to + V": "prefer ' + m[1] + '" → "prefer ' + m[1].replace(/e$/, '') + 'ing / prefer to ' + m[1] + '".'; },
  { f: function(m){ return 'prefer ' + m[1]; } });
R('to_missing', 16, '\\b(need|needs|needed|want|wants|wanted|hope|hopes|plan|plans|decide|decides|decided|try|tries|tried|tend|tends|manage|manages|managed|refuse|refuses|expect|expects|promise|promises|agree|agrees|afford|fail|fails|choose|chooses|ought) (' + VERB_ONLY + ')\\b(?= (?:the|a|an|their|his|her|its|our|my|your|more|less|many|much|some|any|all|people|students|them|us|it)\\b)',
  function(m){ return 'Sau "' + m[1] + '" cần "to + V": "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' to ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ return /\b(to|that|the|a|an|will|can|would|should|must|may|might|could|do|does|did)\s*$/.test(before(c).trim()) && /^(need|needs|plan|plans|try|tries|hope|hopes|promise|promises|agree|agrees|decide)$/.test(m[1]) && /\b(the|a|an)\s*$/.test(before(c).trim()); } });
R('spend_to', 16, '\\bspend(?:s|ing)? (?:a lot of |much |most of their |too much |more |most of his |most of her )?(?:time|money|hours|days|years) to (play|watch|use|study|work|read|do|surf|chat|browse|scroll|talk|learn|travel|shop)\\b',
  function(m){ return '"spend time + V-ing" (không dùng "to V"): "to ' + m[1] + '" → "' + m[1].replace(/e$/, '') + 'ing".'; },
  { f: function(m){ return 'to ' + m[1]; } });
R('pronoun_s_base', 5, '\\b(it|he|she) (?:also |always |often |usually |sometimes |even |really |just |still |only |not |never )?(help|make|cause|lead|have|do|take|give|bring|allow|require|provide|need|want|become|improve|reduce|increase|affect|play|show|keep|get|use|save|waste|create|encourage|prevent|protect|produce|spend|seem|tend|remain|continue|mean|contain|depend|rely|result|involve|offer|cost|lose|go|come|know|think|feel|say|look)\\b(?! (?:to|that|as)\\b)',
  function(m){ return 'Chủ ngữ "' + m[1] + '" (ngôi 3 số ít) → động từ thêm -s/-es: "' + m[0].split(' ').slice(-1)[0] + '" → "' + m[0].split(' ').slice(-1)[0].replace(/^have$/, 'has').replace(/^do$/, 'does').replace(/^go$/, 'goes').replace(/y$/, 'ies').replace(/^(.*[^s])$/, function(x){ return /(ies|s|oes|has|does)$/.test(x) ? x : (/(sh|ch|x|ss)$/.test(x) ? x + 'es' : x + 's'); }) + '".'; },
  { f: function(m){ return m[0]; }, skip: function(m, c){ return /\b(let|make|makes|made|help|helps|see|sees|watch|hear|that|than|and|or|to|will|would|can|could|should|must|may|might|do|does|did|not|if|whether|how|what|why|where|when|who|which|because|so|then|but|although|though|while|since|as|unless|until|before|after|once|than|like)\s*$/.test(before(c).trim()) && /^(let|make|makes|made|help|helps|see|sees|watch|hear|to|will|would|can|could|should|must|may|might|do|does|did|not)$/.test(before(c).trim().split(/\s+/).pop()) || /\b(the|a|an|that|this|these|those|each|every|some|any|no)\s*$/.test(before(c).trim()) && false; } });
R('people_sg', 5, '\\b(' + Object.keys(PLN).join('|') + '|people|police|children|men|women|many people|most people|some people|other people|young people|old people|a lot of people|all people|these people|those people|few people|parents|students|teenagers|workers|citizens|adults|youngsters|drivers|customers|consumers|users|experts|scientists|teachers|doctors|farmers|companies|governments|countries|cities|families|friends|animals|employers|employees|residents|tourists|individuals|researchers|critics|supporters|opponents|youths|kids|learners|pupils|graduates|patients|athletes|players|writers|politicians|leaders|managers|members|owners|neighbours|neighbors|criminals|offenders|victims|authorities) (is|has|was|does|[a-z]{3,}s|believes|argues|says|thinks|spends|makes|takes|gives|wants|needs|likes|prefers|feels|tends|uses|lives|works|goes|comes|finds|knows|sees|gets|becomes|causes|leads|helps|provides|requires|chooses|loses|suffers|pays|buys|loves|hates|enjoys|claims|suggests|states|agrees|disagrees|considers|supports|opposes|worries|travels|studies|plays|watches|reads|writes|learns|teaches|stays|keeps|brings|builds|creates|earns|spends|wastes|damages|harms|affects|increases|reduces|prevents|protects|produces|encourages|allows|enables|forces|offers|avoids|decides|expects|hopes|plans|tries|asks|tells|shows|moves|joins|meets|follows|leaves|starts|stops|begins|ends|runs)\\b',
  function(m){ var v = m[2]; var fx = ({ is: 'are', has: 'have', was: 'were', does: 'do' })[v] || v.replace(/ies$/, 'y').replace(/(ses|xes|ches|shes|oes)$/, function(x){ return x.slice(0, -2); }).replace(/([^s])s$/, '$1'); return 'Chủ ngữ số nhiều "' + m[1] + '" → động từ số nhiều: "' + v + '" → "' + fx + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ if(gerSubj(c)) return true;
      if(!/^(is|has|was|does)$/.test(m[2]) && (!verbish(m[2]) || NOUNISH_S[m[2]] || /^(its|this|plus|always|sometimes|perhaps|thus|gas|bias|class|business|process|access|success|stress|progress|address|focus|bonus|virus|status|campus|lens|crisis|basis|analysis|series|species|news|physics|economics|politics|mathematics|maths|athletics|ethics|statistics|means)$/.test(m[2]))) return true;
      var b = before(c).trim(), toks = b.split(/\s+/).filter(Boolean), last = toks[toks.length - 1] || '';
      if(/^(which|what|how|where|why|when|who|whom|whose|is|are|do|does|did|can|will|to)\b/.test(c.low) || (/^[a-z]+ing\b/.test(c.low) && !NOT_ING_VERB[c.low.split(' ')[0]] && c.idx < 60)) return true;
      if(toks.slice(-7).some(function(t){ return /^(in|on|among|with|from|by|for|at|about|between|regarding|concerning|within|under|over|through|across|to|than|after|before|during|against|into|like|that|which|of)$/.test(t); }) && !/^(many|most|some|young|other|few|all)\s/.test(m[1])) return true;
      if(/^(of|each|every|either|neither|one|any|the number|amount|and|or|with|by|from|that|which|whose|than)$/.test(last) && /^(of|each|every|either|neither|one|any)$/.test(last)) return true;
      if(toks.slice(-6).indexOf('of') >= 0 && !/^(many|most|some|few|all|these|those|young|old|other|a lot of)/.test(m[1])) return true;
      if(/^(in|on|at|for|with|from|by|to|about|like|as|per|into|during|after|before|through|without|within|under|over|among|between|against)$/.test(last) && !/^(many|most|some|young)/.test(m[1]) && false) return true;
      return false; } });
R('rel_who_sg', 5, '\\b(people|children|students|parents|workers|teachers|adults|teenagers|citizens|drivers|users|customers|employers|employees|youngsters|those|friends|doctors|experts|companies|governments|countries|animals|things|jobs|cars|bags|products|factories|schools|problems|solutions|benefits|reasons|ways|methods|laws|rules|policies|programmes|programs) (who|that|which) (is|has|was|does|loses|needs|wants|prefers|tends|lives|works|likes|spends|makes|takes|causes|leads|helps|provides|requires|gives|uses|plays|believes|thinks|feels|comes|goes|gets|finds|knows|seems|continues|remains|keeps|brings|creates|improves|reduces|increases|affects|damages|harms|allows|encourages|prevents|protects|produces|breaks|commits|suffers|pays|buys|sells|owns|drives|smokes|drinks|eats|studies|travels|learns|teaches|trains|earns)\\b',
  function(m){ var v = m[3]; var fx = ({ is: 'are', has: 'have', was: 'were', does: 'do' })[v] || v.replace(/ies$/, 'y').replace(/(ses|xes|ches|shes|oes)$/, function(x){ return x.slice(0, -2); }).replace(/([^s])s$/, '$1'); return 'Sau "' + m[2] + '" thay cho "' + m[1] + '" (số nhiều) → động từ số nhiều: "' + v + '" → "' + fx + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, skip: function(m){ return m[1] === 'those' && false; } });
R('sing_start_noun', 1, '^(' + Object.keys(NS).join('|') + ') (should|can|must|will|may|might|could|would|who|which|is|has|does|need|needs|do|have)\\b',
  function(m){ return 'Danh từ đếm được số ít "' + m[1] + '" đứng đầu câu cần mạo từ (a/the…) hoặc dùng số nhiều ("' + plural(m[1]) + '").'; },
  { f: function(m){ return m[1]; }, skip: function(m){ return /^(this|that|reason|way|thing|cause|effect|fact|result)$/.test(m[1]); } });
R('different_sing', 1, '\\b(from|in|between|among|with|to|for|about|of) different (' + Object.keys(NS).join('|') + ')\\b(?!\\s*(?:of\\b|[-\'’]|s\\b))',
  function(m){ return '"different" + danh từ số nhiều khi nói chung: "different ' + m[2] + '" → "different ' + plural(m[2]) + '".'; },
  { f: function(m){ return 'different ' + m[2]; } });
R('plural_unc2', 2, '\\b(transports|entertainments|sciences|jobss|informations|advices|furnitures|equipments|knowledges|educations|healths|happinesses|evidencess)\\b',
  function(m){ return '"' + m[1] + '" dạng sai/không đếm được: bỏ -s ("' + m[1].replace(/s$/, '') + '").'; },
  { skip: function(m){ return m[1] === 'sciences' || m[1] === 'rised'; } });
R('a_adj_pl', 1, '\\ba (?:[a-z]+ )?(resources|skills|benefits|facilities|opportunities|chances|activities|ideas|habits|laws|rules|jobs|ways|problems|reasons|results|effects|solutions|measures|choices|options)\\b(?! (?:of|that|which))',
  function(m){ return '"a" đi với danh từ số ít: "' + m[1] + '" → "' + m[1].replace(/ies$/, 'y').replace(/s$/, '') + '".'; },
  { f: function(m){ return m[0]; }, skip: function(m, c){ return /^a (lot|number|variety|range|series|couple|few|wide|great|large|growing|huge|small|total|vast|good|bad|total)\b/.test(m[0]) && /^(a (?:wide|great|large|growing|huge|small|good|bad|vast|total) (?:variety|range|number|amount|deal))/.test(c.low.slice(c.idx)) || /^a (lot|number|variety|range|series|couple|few)\b/.test(m[0]) || /\b(variety|range|number|series|couple|lot|total|group|set|pair|majority|minority|amount|deal)\s+of\b/.test(c.low.slice(c.idx - 20, c.idx + m[0].length)); } });
R('the_econ', 17, '\\bthe economic\\b(?! (?:growth|development|crisis|situation|system|impact|benefits?|activity|activities|conditions|problems?|policy|policies|reasons?|status|factors?|damage|cost|costs|recession|downturn|stability|progress|power|performance|reform|reforms|inequality|opportunities|pressure|burden|changes?|issues?|aspects?|sectors?|hardship|difficulties|health|prosperity|success|benefit|well-being|wellbeing|incentives?|security|strength|output|future|environment|and|or|but|,))',
  function(){ return '"the economic" là tính từ: dùng danh từ "the economy" (hoặc "economic + danh từ").'; },
  { f: function(){ return 'the economic'; } });
R('the_abstract', 3, '\\b(of|with|in|from|about|for) the (technology|tourism|pollution|unemployment|poverty|globali[sz]ation|education|happiness)(?= ?[,.;]| (?:people|we|students|children|everyone|many|more|all|and|nowadays))',
  function(m){ return 'Danh từ trừu tượng nói chung không dùng "the": "' + m[1] + ' the ' + m[2] + '" → "' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return 'the ' + m[2]; } });
R('be_become', 7, '\\b(is|are|was|were|am|be|been) become\\b',
  function(m){ return '"' + m[1] + ' become" sai: dùng "become(s)" hoặc "have/has become" ("are becoming").'; });
R('be_base3', 12, '\\b(is|are|was|were|be|been|being) (teach|tell|write|hold|keep|leave|pay|speak|break|steal|understand|forbid|grow|draw|forget|throw|lose|win|build|hide|wear|feed|sell|buy|send)\\b(?! (?:to|up|out|off|about|on|in)\\b)(?! (?:the|a|an|their|his|her|its|my|your|our)\\b)',
  function(m){ return 'Câu bị động = be + V3 (quá khứ phân từ), không dùng nguyên mẫu: "' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
R('sv_head_pl', 5, '\\b(advantages|disadvantages|benefits|effects|reasons|causes|problems|results|impacts|consequences|ways|methods|solutions|dangers|risks|aims|goals|features|characteristics|differences|similarities|reasons|factors|signs|symptoms|issues|challenges|needs|rights|duties|responsibilities|skills|habits|conditions|types|kinds|examples|steps|measures|strategies) of ((?:[a-z]+ ){1,6}?)(is|was|has|does)\\b',
  function(m){ return 'Chủ ngữ chính là "' + m[1] + '" (số nhiều) → động từ số nhiều: "' + m[3] + '" → "' + ({ is: 'are', was: 'were', has: 'have', does: 'do' })[m[3]] + '".'; },
  { f: function(m){ return m[3]; }, skip: function(m, c){ return /\b(that|which|who|whose|there|here|where|when|what|how|why|because|if|and|or|but|while|as|so|then|than|it|this|he|she)\b|,/.test(m[2]) || /\b(one|each|some|many|most|none|any|either|neither|all) of (the |these |those |their |our )?(?:[a-z]+ ){0,3}$/.test(before(c)) || /^(one|each)\b/.test(c.low); } });
R('sv_head_sg', 5, '\\b(?:the |a )(food|number|rate|price|cost|use|quality|level|amount|lack|importance|development|growth|increase|rise|decline|spread|impact|effect|percentage|proportion|cause|reason|price|population|popularity|availability|age|height|speed|size|safety|health) (?:of|in|on|at|for|with|by|from) ((?:[a-z]+ ){1,6}?)(are|were|have)\\b',
  function(m){ return 'Chủ ngữ chính là "' + m[1] + '" (số ít) → động từ số ít: "' + m[3] + '" → "' + ({ are: 'is', were: 'was', have: 'has' })[m[3]] + '".'; },
  { f: function(m){ return m[3]; }, skip: function(m, c){ return /^a number\b/.test(m[0]) || /\b(who|that|which|whose)\s*$/.test(m[2]) || /\b(there|here|where|when|what|how|why|because|if|and|or|but|while|as|so|then|than|they|these|those|we)\b|,/.test(m[2]) || /\b(of|in|on|at|regarding|about|with|from|for|by|to|and|between|among|that|which|concerning)\s*$/.test(before(c).trim()); } });
R('rate_have', 5, '\\b(rate|number|level|price|cost|amount|percentage|proportion|population|quality|use|figure|total) (have|are|were|do)\\b(?! (?:to|you|we|they|people))',
  function(m){ return 'Chủ ngữ "' + m[1] + '" số ít → "' + ({ have: 'has', are: 'is', were: 'was', 'do': 'does' })[m[2]] + '" (không dùng "' + m[2] + '").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ return /\b(of|the|and|or|these|those|many|all)\s*$/.test(before(c).trim()) && /\b(of|many|all|these|those|and|or)\s*$/.test(before(c).trim()) || /\b(that|which|who|what|where|how|why)\s*$/.test(before(c).trim()); } });
R('unc_noun_base', 5, '\\b(pollution|education|technology|information|traffic|unemployment|poverty|obesity|violence|tourism|corruption|globali[sz]ation|inflation|congestion|crime|stress|smoking|waste|energy|water|health|knowledge|money|software|research|evidence) (make|cause|help|lead|have|do|provide|bring|create|affect|improve|reduce|increase|need|become|give|take|allow|require|use|show|play|keep|harm|damage|encourage|prevent|protect|produce|contribute|result|remain|become|spread|rise|grow|fall)\\b(?! (?:to|more|less)\\b(?! (?:a|an|the)))',
  function(m){ return 'Chủ ngữ không đếm được / số ít "' + m[1] + '" → động từ thêm -s: "' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ var b = before(c).trim(), last = b.split(/\s+/).pop() || ''; return !( /^(the|air|water|noise|plastic|environmental|social|traffic|noise|this|that|and|or|,|)$/.test(last) || b === '' || /[,;]$/.test(b) ) || /^(and|or)$/.test(last) && false || /\b(to|can|will|would|should|must|may|might|could|do|does|did|not|and|or|of|help|helps|reduce|prevent|stop|fight|tackle|solve|improve|increase|cause|causes|about|for|with|by|from|through|against|without|on|in|at|than|like|using|use|uses|used)\s*$/.test(b); } });
R('gerund_subj_base', 5, '^(?:[a-z]+ing)(?: [a-z]+){0,6}? (make|cause|help|lead|have|do|provide|bring|create|affect|improve|reduce|increase|give|take|allow|require|save|keep|protect|produce|encourage|prevent|harm|damage|become|play|seem|show|cost|waste)\\b(?= (?:the|a|an|their|his|her|its|our|my|your|more|less|many|much|some|any|all|people|students|them|us|it|children|time|money|you|me|him|serious|big|great|good|bad|huge|very|our)\\b)',
  function(m){ return 'Chủ ngữ là cụm V-ing (số ít) → động từ thêm -s: "' + m[1] + '" → "' + m[1].replace(/^have$/, 'has').replace(/^do$/, 'does').replace(/y$/, 'ies').replace(/^(.*[^s])$/, function(x){ return /(ies|has|does)$/.test(x) ? x : (/(sh|ch|x|ss)$/.test(x) ? x + 'es' : x + 's'); }) + '".'; },
  { f: function(m){ return m[1]; }, skip: function(m){ var w = m[0].split(' '); return w.length < 2 || /,/.test(m[0]) || /\b(that|which|who|and|or|they|we|people|students|children|parents|workers|many|some|these|those|are|is|can|will|to|for|of|in|on|at|by|with)\b/.test(w.slice(1, -1).join(' ')) && !/\b(of|in|on|for|a|the|foreign|new|more|their|his|her)\b/.test(w.slice(1, -1).join(' ')); } });
R('sg_subj_base', 5, '^(?:[a-z]+, )?(?:the |a |an )?(?:[a-z]+ ){0,2}?(language|waste|home|work|exercise|internet|life|school|money|time|travel|food|water|smoking|music|sport|sports|reading|health|nature|study|studying|teacher|student|government|company|child|person|parent) (make|cause|help|lead|have|do|provide|bring|create|affect|improve|reduce|increase|give|take|allow|require|save|keep|protect|produce|encourage|prevent|harm|damage|become|play|seem|show|cost|waste|need|want|use|get)\\b(?= (?:to|the|a|an|their|his|her|its|our|my|your|more|less|many|much|some|any|all|people|students|them|us|it|children|time|money|you|me|him|serious|big|great|good|bad|huge|very|our)\\b)',
  function(m){ return 'Chủ ngữ số ít "' + m[1] + '" → động từ thêm -s: "' + m[2] + '" → "' + m[2].replace(/^have$/, 'has').replace(/^do$/, 'does').replace(/y$/, 'ies').replace(/^(.*[^s])$/, function(x){ return /(ies|has|does)$/.test(x) ? x : (/(sh|ch|x|ss)$/.test(x) ? x + 'es' : x + 's'); }) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m, c){ return /^(how|what|which|why|where|when|who)\b/.test(m[0]); } });
R('past_marker_base', 7, '\\b(?:yesterday|last (?:week|month|year|night|summer|decade|century)|\\d+ (?:years?|months?|weeks?|days?|decades?) ago|in (?:19\\d\\d|20[01]\\d))\\b,? [^.;,]{0,70}? (increase|rise|fall|decrease|grow|decline|drop|go|come|become|take|make|get|use|buy|spend|cost|rise|think|believe|prefer|travel|study|live|work|use|want|need|have|are|is)\\b(?! (?:to|up|by)\\b(?!\\s*\\d))',
  function(m){ return 'Có mốc thời gian quá khứ → dùng thì quá khứ đơn: "' + m[1] + '" → V2 (quá khứ).'; },
  { f: function(m){ return m[1]; }, skip: function(m, c){ var w = m[0].split(' '); var k = m[0].lastIndexOf(m[1]); var pre = m[0].slice(0, k).trim().split(/\s+/).pop() || ''; return /^(to|will|would|can|could|should|must|may|might|did|not|and|or|that|which|who|of|in|for|from|by|with|the|a|an|their|his|her|its|our|more|less|many|much|some|any|all|no|every|each|other|this|these|those|such|use|cost|rise|fall|drop|growth|increase|decrease|decline|go|come|take|make|get|has|have|had|be|been|being|is|are|was|were|am|than|as|but|because|if|when|while|so|still|also|even|just|only|now)$/.test(pre) && !/^(people|students|children|parents|workers|tourists|companies|prices|rates|numbers|figures|sales|costs|wages|salaries|governments|countries)$/.test(pre) || /\b(today|now|nowadays|currently|at present|still|these days|than|compared|since|that|which|who|because|while)\b/.test(m[0]); } });




/* ===== 8. bổ sung từ bài thật của học sinh ===== */
var ADJ2N = { flexible: 'flexibility', convenient: 'convenience', beneficial: 'benefit', important: 'importance', different: 'difference', popular: 'popularity', healthy: 'health', independent: 'independence',
 responsible: 'responsibility', creative: 'creativity', confident: 'confidence', efficient: 'efficiency', productive: 'productivity', comfortable: 'comfort', successful: 'success', happy: 'happiness',
 free: 'freedom', safe: 'safety', dangerous: 'danger', harmful: 'harm', useful: 'use', stressful: 'stress', lonely: 'loneliness', available: 'availability', accessible: 'access', difficult: 'difficulty' };
R('adj_as_noun', 17, '\\b(a|an|the|big|great|huge|lots of|a lot of|some|good|real|significant) (?:(?:big|great|huge|lot of|real|good) )?(' + Object.keys(ADJ2N).join('|') + ')(?= (?:for|to|of|in|on)\\b|\\s?[,.;]|$)',
  function(m){ return 'Sau "' + m[1] + '" cần DANH TỪ, không dùng tính từ: "' + m[2] + '" → "' + ADJ2N[m[2]] + '".'; },
  { f: function(m){ return m[2]; }, x: function(m){ return ADJ2N[m[2]]; }, skip: function(m, c){ return /^(the|a|an|more|less|much|very)$/.test(m[1]) && /\b(is|are|was|were|be|been|become|becomes|seem|seems|feel|feels|look|looks|get|gets|make|makes|made|keep|keeps|find|finds|remain|remains|stay|stays)\s*$/.test(before(c).trim()) || m[1] === 'the' && /^(different|important|popular)$/.test(m[2]) || /^(many|more|less|some)$/.test(m[1]) && /^(different)$/.test(m[2]); } });
R('in_internet', 14, '\\b(in|at) (the internet|internet|online|social media)\\b',
  function(m){ return '"Trên mạng" dùng giới từ "on": "' + m[0] + '" → "on ' + (m[2] === 'internet' ? 'the internet' : m[2]) + '".'; },
  { x: function(m){ return 'on ' + (m[2] === 'internet' ? 'the internet' : m[2]); }, skip: function(m){ return m[2] === 'online'; } });
R('go_to_adv', 14, '\\b(go|goes|going|went|gone|travel|travels|travelling|traveling|come|comes|coming|came|move|moves|moving|return|returns|returning|get|gets|getting) to (anywhere|somewhere|everywhere|nowhere|home|abroad|overseas|there|here|downtown)\\b',
  function(m){ return '"' + m[2] + '" là trạng từ chỉ nơi chốn, không cần "to": "' + m[0] + '" → "' + m[1] + ' ' + m[2] + '".'; },
  { x: function(m){ return m[1] + ' ' + m[2]; } });
R('want_to_noverb', 16, '\\b(want|wants|wanted|like|likes|need|needs|would like) to (anytime|any time|anywhere|everywhere|whenever|wherever|now|today|tomorrow|everyday|every day|always|often|there|here|more|much)\\b',
  function(m){ return 'Sau "' + m[1] + ' to" phải có động từ nguyên mẫu (ví dụ: want to study), "' + m[2] + '" không phải động từ.'; },
  { f: function(m){ return m[1] + ' to'; } });
R('redund_time', 22, '\\b(whenever|anytime|any time)\\b[^.;]{0,40}?\\b(anytime|any time|whenever|at any time)\\b',
  function(m){ return 'Lặp ý: "' + m[1] + '" và "' + m[2] + '" cùng nghĩa "bất cứ lúc nào" — chỉ giữ một.'; },
  { f: function(m){ return m[2]; } });
R('thing_human', 9, '\\b(application|applications|app|apps|technology|technologies|computer|computers|phone|phones|smartphone|smartphones|internet|machine|machines|website|websites|platform|platforms|software|device|devices|tablet|tablets|lesson|lessons|course|courses|book|books|this method|this way|this flexibility) (?:can |could |will |may |might |should |must |cannot |also |easily )?(watch|learn|study|think|feel|enjoy|attend|decide|understand|listen|practise|practice|remember|choose)\\b(?! (?:to|from)\\b)',
  function(m){ return 'Chủ ngữ sai nghĩa: "' + m[1] + '" (vật) không thể tự "' + m[2] + '" — người làm hành động là học sinh/người dùng. Viết lại: "Thanks to ' + m[1] + ', students can ' + m[2] + ' …" hoặc "' + m[1] + ' allows/helps students to ' + m[2] + ' …".'; },
  { f: function(m){ return m[0]; } });
R('verb_subject', 16, '(?:^|, |\\b(?:because|that|so|and|but|while|although|if) )(study|learn|work|live|travel|read|play|exercise|cook|shop|swim|walk|cycle) (?:(?:in|on|at|abroad|online|from|with|alone|hard|by|in the|on the)\\b[^,.;]{0,30}? )?(can|could|might|may|will|would|should|must|is|was|has|helps|makes|brings|gives|provides|allows|do not|does not|don\'t|doesn\'t|need|needs|might)\\b',
  function(m){ return 'Chủ ngữ là một hoạt động → dùng V-ing: "' + m[1] + '" → "' + (m[1].replace(/e$/, '').replace(/^(swim|shop)$/, function(x){ return x + x.slice(-1); })) + 'ing" (hoặc dùng người làm: "students…").'; },
  { f: function(m){ return m[0].slice(0, m[0].indexOf(m[1]) + m[1].length).replace(/^, /, '').trim(); }, x: function(m){ var pre = m[0].slice(0, m[0].indexOf(m[1])).replace(/^, /, '').trim(); if(/^(do not|don't|need|needs|does not|doesn't)$/.test(m[2])) return (pre ? pre + ' ' : '') + (m[1] === 'study' || m[1] === 'learn' || m[1] === 'read' ? 'students' : 'people'); return (pre ? pre + ' ' : '') + m[1].replace(/e$/, '').replace(/^(swim|shop)$/, function(x){ return x + x.slice(-1); }) + 'ing'; },
    skip: function(m, c){ var t = m[0].replace(/^, |^\w+ /, ''); return /\b(a|the|this|my|our|their|his|her|its|one|each|every|recent|new|further|such|that)\s*$/.test(before(c).trim()) && false || /^(?:, )?$/.test('') && /^(work|play|exercise|study)$/.test(m[1]) && /\b(the|a|this|that|their|our|his|her|my|hard|good|much|more)\s+$/.test(c.low.slice(0, c.idx + m[0].indexOf(m[1]))); } });
R('fragment_end', 9, '(?:^|, |\\b(?:so|and|but|then|therefore|thus) )(?:(?:many|most|some|a lot of|lots of|all) )?(people|students|children|they|we|i|everyone|many|most|some|users|learners) (like|likes|love|loves|enjoy|enjoys|prefer|prefers|choose|chooses|use|uses|need|needs|want|wants|have|has|make|makes|bring|brings|get|gets)\\s*[.!?]?$',
  function(m){ return 'Câu chưa hoàn chỉnh: "' + m[2] + '" cần tân ngữ (ví dụ: "' + m[2] + ' it" / "' + m[2] + ' this way of learning") và câu phải kết thúc bằng dấu chấm.'; },
  { f: function(m){ return m[2]; }, x: function(m){ return m[2] + ' it.'; }, skip: function(m, c){ return /\b(as|if|what|whatever|whenever|wherever|when|where|how|than|which|that|whom|who)\b(?:\s+\w+){0,2}\s*$/.test(before(c)); } });
R('art_unique', 3, '\\b(in|from|to|into|on|around|across|of) (countryside|world|environment|sea|ocean|sky|sun|moon|atmosphere|city centre|city center|economy)\\b',
  function(m){ return 'Danh từ chỉ vật duy nhất / nơi chung cần "the": "' + m[0] + '" → "' + m[1] + ' the ' + m[2] + '".'; },
  { x: function(m){ return m[1] + ' the ' + m[2]; }, skip: function(m, c){ var nx = c.low.slice(c.idx + m[0].length).trim().split(/\s+/)[0] || ''; if(nx && !FUNC_NEXT[nx.replace(/[^a-z]/g, '')] && /^[a-z]/.test(nx)) return true; return /^(of|is|are)$/.test(nx) && /^(future|past)$/.test(m[2]) || /^(pollution|protection|problems?|issues?|policy|policies|spending|sector|services?|transport|health|life|areas?|friendly|growth|crisis|news|leaders?|officials?|agencies|level|population|cup|war|record|class|market|trade|bank|levels?)$/.test(nx) || /^(public)$/.test(m[2]) && /^(in)$/.test(m[1]); } });

/* ===== 7. bài QUY TRÌNH (Task 1 process): bị động của động từ quy trình — chỉ chạy khi check(raw, {process:true}) ===== */
var PV3 = { input: 'inputted', dig: 'dug', mix: 'mixed', shape: 'shaped', heat: 'heated', cool: 'cooled', package: 'packaged', pack: 'packed', deliver: 'delivered', place: 'placed', put: 'put', cut: 'cut',
 crush: 'crushed', filter: 'filtered', soften: 'softened', spin: 'spun', weave: 'woven', plant: 'planted', harvest: 'harvested', dry: 'dried', burn: 'burned', fire: 'fired', bake: 'baked',
 sort: 'sorted', wash: 'washed', peel: 'peeled', boil: 'boiled', pump: 'pumped', store: 'stored', transport: 'transported', collect: 'collected', pour: 'poured', press: 'pressed',
 grind: 'ground', roll: 'rolled', separate: 'separated', add: 'added', remove: 'removed', sell: 'sold', send: 'sent', make: 'made', produce: 'produced', process: 'processed', grow: 'grown',
 pick: 'picked', clean: 'cleaned', squeeze: 'squeezed', extract: 'extracted', ferment: 'fermented', mould: 'moulded', mold: 'molded', cast: 'cast', load: 'loaded', ship: 'shipped',
 export: 'exported', treat: 'treated', purify: 'purified', cook: 'cooked', chop: 'chopped', crack: 'cracked', split: 'split', feed: 'fed', turn: 'turned', convert: 'converted',
 refine: 'refined', distribute: 'distributed', test: 'tested', check: 'checked', inspect: 'inspected', label: 'labelled', bottle: 'bottled', freeze: 'frozen', melt: 'melted', blend: 'blended',
 stir: 'stirred', chill: 'chilled', stack: 'stacked', pass: 'passed', carry: 'carried', move: 'moved', lift: 'lifted', dump: 'dumped', spray: 'sprayed', sprinkle: 'sprinkled', cover: 'covered',
 fill: 'filled', seal: 'sealed', weigh: 'weighed', measure: 'measured', record: 'recorded', send_: '', gather: 'gathered', grate: 'grated', slice: 'sliced', dehydrate: 'dehydrated',
 sieve: 'sieved', strain: 'strained', steam: 'steamed', roast: 'roasted', smoke: 'smoked', salt: 'salted', sweeten: 'sweetened', flavour: 'flavoured', flavor: 'flavored', can_: '',
 pasteurise: 'pasteurised', pasteurize: 'pasteurized', compress: 'compressed', drill: 'drilled', release: 'released', analyse: 'analysed', analyze: 'analyzed', broadcast: 'broadcast',
 dig_: '', mine: 'mined', quarry: 'quarried', fertilise: 'fertilised', fertilize: 'fertilized', irrigate: 'irrigated', bury: 'buried', recycle: 'recycled', discard: 'discarded', throw: 'thrown',
 rinse: 'rinsed', soak: 'soaked', dip: 'dipped', coat: 'coated', paint: 'painted', polish: 'polished', print: 'printed', wrap: 'wrapped', tie: 'tied', bind: 'bound', sew: 'sewn', knit: 'knitted', dye: 'dyed' };
Object.keys(PV3).forEach(function(k){ if(!PV3[k] || /_$/.test(k)) delete PV3[k]; });
var PVB = Object.keys(PV3).join('|');
function pvIng(w){ var m = /^([a-z]+?)(?:ing)$/.exec(w); if(!m) return ''; var st = m[1]; var c = [st, st + 'e', st.replace(/([^aeiou])\1$/, '$1')]; for(var i = 0; i < c.length; i++) if(PV3[c[i]]) return c[i]; return ''; }
function pvBaseOf(w){ if(PV3[w]) return w; var c = [w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/([^aeiou])\1ed$/, '$1')]; for(var i = 0; i < c.length; i++) if(PV3[c[i]]) return c[i]; return ''; }
var PROC = [];
function RP(id, tag, src, msg, o){ var n = RULES.length; R(id, tag, src, msg, o); PROC.push(RULES.pop()); }
RP('pv_be_base', 12, '\\b(is|are|was|were|be|been|being) (?:then |also |first |next |later |carefully |gradually |finally )?(' + PVB + ')\\b(?! (?:to|of|for)\\b)',
  function(m){ return 'Quy trình dùng bị động = be + V3: "' + m[2] + '" → "' + PV3[m[2]] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[0].replace(new RegExp(m[2] + '$'), PV3[m[2]]); },
    skip: function(m, c){ if(PV3[m[2]] === m[2]) return true; return /^(dry|cool|clean|fire|test|mine|process|mould|mold|turn|feed|cast|split|put|cut|broadcast)$/.test(m[2]) && /^(dry|cool|clean)$/.test(m[2]) && /\b(enough|very|too|completely|fully)\s*$/.test(before(c).trim()) || /^(test|fire|process|mine|turn)$/.test(m[2]) && /\b(a|the)\s*$/.test(before(c)); } });
RP('pv_be_ing', 12, '\\b(is|are|was|were) ([a-z]{3,}ing)\\b',
  function(m){ var b = pvIng(m[2]); return 'Trong bài quy trình, vật bị tác động → dùng bị động (be + V3), không dùng V-ing: "' + m[0] + '" → "' + m[1] + ' ' + PV3[b] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + PV3[pvIng(m[2])]; }, skip: function(m, c){ return !pvIng(m[2]) || /\b(being)\s*$/.test(before(c)) || /\b(people|workers|farmers|the farmer|the worker|machines?|a machine|the machine|they|we|he|she)\s*$/.test(before(c).trim()); } });
RP('pv_and_ing', 12, '\\b(?:is|are|was|were) (?:[a-z]+,? ){1,3}(and|or|then) ([a-z]{3,}ing)\\b',
  function(m){ var b = pvIng(m[2]); return 'Hai động từ bị động nối bằng "' + m[1] + '" phải cùng dạng V3: "' + m[2] + '" → "' + PV3[b] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + PV3[pvIng(m[2])]; }, skip: function(m){ return !pvIng(m[2]); } });
RP('pv_and_base', 12, '\\b(?:is|are|was|were) (?:[a-z]+ed|' + Object.keys(PV3).map(function(k){ return PV3[k]; }).join('|') + ') (and|or) (' + PVB + ')\\b(?! (?:the|a|an|it|them)\\b)',
  function(m){ return 'Hai động từ bị động nối bằng "' + m[1] + '" phải cùng dạng V3: "' + m[2] + '" → "' + PV3[m[2]] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + PV3[m[2]]; } });
RP('pv_active', 12, '\\b(it|they|these|the mixture|the clay|the bricks?|the product|the products|the material|the liquid|the pulp|the fibres|the fibers|the yarn|the fabric|the water|the seeds?|the fruit|the beans|the leaves|the tomatoes|the coconuts?|the milk|the juice|the sugar|the paste|the dough|the wood|the paper|the glass|the cans?|the bottles?|the stems|the strips) (?:then |also |first |next |later |finally |immediately |carefully )?([a-z]{3,})\\b(?! (?:to|from|into|in|out|up|through)\\b(?! (?:a|an|the)\\b))',
  function(m){ var b = pvBaseOf(m[2]); return 'Trong bài quy trình, "' + m[1] + '" là vật bị tác động → dùng bị động: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + (/^(they|these|the bricks|the products|the fibres|the fibers|the seeds|the beans|the leaves|the tomatoes|the coconuts|the cans|the bottles|the stems|the strips)$/.test(m[1]) ? 'are' : 'is') + ' ' + PV3[b] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ var b = pvBaseOf(m[2]); return m[1] + ' ' + (/^(they|these|the bricks|the products|the fibres|the fibers|the seeds|the beans|the leaves|the tomatoes|the coconuts|the cans|the bottles|the stems|the strips)$/.test(m[1]) ? 'are' : 'is') + ' ' + m[0].slice(m[1].length + 1, m[0].length - m[2].length) + PV3[b]; },
    skip: function(m, c){ var b = pvBaseOf(m[2]); if(!b) return true; if(/ed$/.test(m[2]) && /\b(is|are|was|were|be|been|being|has|have|had)\s*$/.test(before(c))) return true; if(/^(grow|grows|grew|turn|turns|cool|cools|dry|dries|melt|melts|boil|boils|move|moves|pass|passes|roll|rolls|spin|spins|split|splits|crack|cracks|ferment|ferments|freeze|freezes|feed|feeds|fill|fills|release|releases|test|tests|check|checks|process|processes|make|makes|produce|produces|carry|carries|send|sends|cut|cuts|mix|mixes)$/.test(m[2]) && /^(it|they|which|this|these)$/.test(m[1]) && /^(grow|grows|turn|turns|cool|cools|dry|dries|melt|melts|boil|boils|move|moves|pass|passes|roll|rolls|spin|spins|crack|cracks|ferment|ferments|freeze|freezes|release|releases)$/.test(m[2])) return true; if(/\b(the|a|an|of|is|are)\s*$/.test(before(c).trim()) && /^(this|these|which)$/.test(m[1])) return true; return false; } });
RP('pv_to_cust', 3, '\\b(to|for) (customer|consumer|shop|supermarket|factory|market|store|retailer|warehouse|kiln|oven|machine|tank|container)\\b',
  function(m){ return 'Danh từ đếm được số ít "' + m[2] + '" cần mạo từ (a/the) hoặc dùng số nhiều ("' + plural(m[2]) + '").'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + plural(m[2]); } });
RP('pv_how_sg', 1, '\\bhow ((?:' + 'brick|bottle|can|coconut|tomato|bean|seed|leaf|cup|bag|box|chair|table|toy|car|cake|cookie|biscuit|tile|pot|vase|jar|candle|book|newspaper|tyre|tire|shoe|pencil|cigarette|chocolate bar' + '))s? (is|are) ([a-z]+)\\b',
  function(m){ return 'Nói về sản phẩm nói chung → danh từ số nhiều + are: "how ' + m[1] + ' ' + m[2] + '" → "how ' + plural(m[1]) + ' are".'; },
  { f: function(m){ return m[0].split(' ').slice(0, 3).join(' '); }, x: function(m){ return 'how ' + plural(m[1]) + ' are'; }, skip: function(m){ return /s (is|are)/.test(m[0]) && m[2] === 'are'; } });

/* ===== 9. chủ ngữ số ít + động từ nguyên mẫu; thiếu "the" trước thiết bị/vật đã nhắc; hai mệnh đề không có từ nối ===== */
var SGN = 'picture|map|illustration|image|flowchart|flow chart|pie chart|bar chart|line graph|infographic|process|stage|step|digger|bulldozer|excavator|conveyor belt|crusher|mixer|kiln|oven|furnace|machine|truck|lorry|tank|factory|press|mould|mold|filter|pump|turbine|generator|boiler|diagram|chart|graph|table|figure|production|procedure|method|system|tractor|harvester|grinder|roller|cutter';
var SGV = 'begin|start|finish|end|move|carry|take|put|use|go|lead|involve|include|show|contain|consist|produce|heat|cool|dry|mix|shape|cut|press|break|crush|dig|transport|load|pour|fill|turn|pass|come|follow|continue|stop|give|require|need|have|do|make|help|allow|remove|separate|store|release|rise|fall|increase|decrease|remain|reach|represent|illustrate|describe|compare|display|present|indicate|provide|collect|wash|grind|squeeze|bake|fire|feed|send|deliver|spread|drop|lift|push|pull|stir|boil|melt|roll|slice|pack|wrap|sort|select|add|combine|convert|change|become|get|keep|run|work|operate|form|create';
var EQ = 'digger|bulldozer|excavator|conveyor belt|crusher|mixer|kiln|oven|furnace|machine|truck|lorry|tank|factory|press|mould|mold|filter|pump|turbine|generator|boiler|reservoir|roller|cutter|grinder|tractor|harvester';
var CLAUSE_B = '(?:^|[.!?;,] |\\b(?:and|then|that|because|when|while|where|after|before|once|which|but|so) )';
function head(w){ return w.split(' ').pop(); }
var SGV_SET = SET(SGV.replace(/\|/g, ' '));
function notCompound(w){ return !w || FUNC_NEXT[w] || verbish(w) || /(?:s|ed)$/.test(w) || VERB_SET[w] || SGV_SET[w]; }
R('sg_noun_base', 5, CLAUSE_B + '((?:(?:the|this|each|a|an|first|second|third|next|final|last|whole) )?(?:[a-z]+ )??(?:' + SGN + ')) (' + SGV + ')\\b',
  function(m){ return '"' + head(m[1]) + '" là chủ ngữ SỐ ÍT (he/she/it) → động từ phải thêm -s/-es: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + base2third(m[2]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + base2third(m[2]); } });
R('equip_bare_subj', 3, CLAUSE_B + '(' + EQ + ') ([a-z]+)\\b',
  function(m){ return 'Thiếu mạo từ: "' + m[1] + '" là danh từ đếm được số ít → cần "the ' + m[1] + '" (vật đã nhắc / đã xác định) hoặc "a ' + m[1] + '" (nhắc lần đầu).'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return 'the ' + m[1] + ' ' + m[2]; }, skip: function(m){ return !notCompound(m[2]); } });
R('equip_bare_prep', 3, '\\b(to|into|in|on|onto|from|through|inside|at|with|using|by|via|near|across|along|towards|toward|of|off|onto) (' + EQ.replace('|factory', '') + ')\\b(?: ([a-z]+))?',
  function(m){ return 'Thiếu mạo từ: "' + m[2] + '" là danh từ đếm được số ít → "' + m[1] + ' the ' + m[2] + '" (đã xác định) hoặc "' + m[1] + ' a ' + m[2] + '" (nhắc lần đầu).'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' the ' + m[2]; },
    skip: function(m){ if(m[1] === 'by' && /^(machine|truck|lorry|tractor|harvester)$/.test(m[2])) return true; if(m[3] && !notCompound(m[3])) return true; return false; } });
/* run-on: hai mệnh đề đầy đủ ghép liền, không có từ nối ("... with water it is shaped ...") */
var RUN_SKIP = SET('and but so that which because if when while as then where how what why since once after before until whether than although though whereas unless whenever whose who whom to of for in on at by with from into or nor yet either neither both not also just only even still now here there');
R('runon_pron', 10, '\\b([a-z]{3,}) (it|they) (is|are|was|were) (?:(?:then|also|next|finally|first|later|often|usually|generally) )?([a-z]{3,}(?:ed|en)|' + Object.keys(PV3).map(function(k){ return PV3[k]; }).join('|') + ')\\b',
  function(m){ return 'Câu có 2 mệnh đề đầy đủ ("…' + m[1] + '" và "' + m[2] + ' ' + m[3] + ' ' + m[4] + '…") nhưng KHÔNG có từ nối. Cách sửa: (1) nối bằng and / and then; (2) dùng mệnh đề quan hệ ", which is …" khi mệnh đề sau nói về danh từ ngay trước; (3) tách thành 2 câu.'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ', and ' + m[2] + ' ' + m[3]; },
    skip: function(m, c){ if(RUN_SKIP[m[1]] || verbish(m[1]) || /(?:ing|ly)$/.test(m[1])) return true; var b = before(c), seg = b.split(/[.!?;]/).pop().trim(); if(SUBORD_START.test(seg + ' ')) return true; if(!/\b(is|are|was|were|has|have|had|can|will)\b|\b[a-z]{3,}ed\b/.test(seg)) return true; if(/\b(that|because|if|when|while|which|who|since|although|so)\b[^,]*$/.test(seg)) return true; if(/[a-z]+ing$/.test(seg.split(' ')[0] || '')) return true; return false; } });
R('comma_splice_noun', 10, '\\b[a-z]{3,}, ((?:the|this|these|those) [a-z]+(?: [a-z]+)?) (is|are|was|were|has|have|can|will|[a-z]{3,}s|' + SGV + ')\\b',
  function(m){ return 'Hai mệnh đề đầy đủ nối bằng dấu phẩy (comma splice). Cách sửa: (1) ", and then ' + m[1] + ' …"; (2) mệnh đề quan hệ ", which …" nếu nói thêm về danh từ trước; (3) tách thành 2 câu bằng dấu chấm.'; },
  { f: function(m){ return ', ' + m[1] + ' ' + m[2]; }, x: function(m){ return ', and then ' + m[1] + ' ' + m[2]; },
    skip: function(m, c){ var seg = before(c).split(/[.!?;]/).pop().trim(); var seg2 = seg.replace(/^(?:[a-z]+ly|first|second|third|next|then|finally|later|now|after that|at this point|at this stage|subsequently|initially|eventually|lastly|meanwhile),? /, ''); if(seg2.indexOf(',') >= 0) return true; if(SUBORD_START.test(seg2 + ' ') || /^(?:the more|the less)\b/.test(seg2)) return true; if(seg2.split(/\s+/).length < 3) return true; if(!new RegExp('\\b(is|are|was|were|has|have|had|can|will|may|must|' + SGV + ')\\b|\\b[a-z]{3,}(?:ed|s)\\b').test(seg2)) return true; if(/\b(because|if|when|while|although|though|since|unless|once|whenever|after|before|as soon as|which|who|that)\b[^,]*$/.test(seg2)) return true; if(/^[a-z]+ing\b/.test(seg2)) return true; if(/[a-z]{3,}s$/.test(m[2]) && !verbish(m[2])) return true; return false; } });
/* vật đã nhắc bằng "a/an X" thì lần sau phải là "the X" */
function repeatArt(low, push){
  var re = new RegExp('\\b(?:a|an) (' + EQ + '|' + NOUN_ALL + ')\\b', 'g'), m, done = {};
  while((m = re.exec(low))){
    var N = m[1]; if(done[N]) continue; done[N] = 1;
    var rest = low.slice(m.index + m[0].length), base = m.index + m[0].length;
    var r2 = new RegExp('(^|[^a-z\'-])(' + N + ')(?![a-z\'-])', 'g'), k;
    while((k = r2.exec(rest))){
      var pos = k.index + k[1].length, pre = rest.slice(0, pos).replace(/\s+$/, ''), prevTok = (pre.match(/([a-z'-]+|[.,;!?])$/) || [''])[0];
      var after = rest.slice(pos + N.length), nx = (after.match(/^ ([a-z'-]+)/) || ['', ''])[1];
      var okPrev = !prevTok || /^[.,;!?]$/.test(prevTok) || /^(and|or|then|by|to|into|in|on|onto|from|through|with|using|of|at|via|that|which|because|when|while|after|before|until|near|inside|across|along|is|are|was|were|where|but|so)$/.test(prevTok);
      if(!okPrev) continue;
      if(nx && !notCompound(nx)) continue;
      var pw = /^[.,;!?]$/.test(prevTok) ? '' : prevTok;
      var f = (pw ? pw + ' ' : '') + N + (nx ? ' ' + nx : ''), x = (pw ? pw + ' ' : '') + 'the ' + N + (nx ? ' ' + nx : '');
      push({ t: [3], m: '"' + N + '" đã nhắc ở trên ("a ' + N + '") → lần sau là vật đã xác định, phải dùng "the ' + N + '".', p: 2, f: f, id: 'repeat_art', x: x });
    }
  }
}

/* ===== 10. danh sách lỗi dự đoán của học sinh Việt (Task 1 + Task 2) ===== */
function ing(w){ if(/ie$/.test(w)) return w.slice(0, -2) + 'ying'; if(/[^e]e$/.test(w)) return w.slice(0, -1) + 'ing'; if(/^(cut|put|run|stir|get|set|sit|swim|begin|plan|stop|drop|chat|shop|win|hit|let)$/.test(w)) return w + w.slice(-1) + 'ing'; return w + 'ing'; }
var KNOWN_BASE = SET('see meet hear visit get read study travel learn be join share talk go come do make take have give work live play buy sell eat sleep help use write speak watch start stay find know build save protect improve reduce increase solve live drive cook clean wear ride walk run teach think try spend enjoy buy sell open close wait');
function isBase(w){ return !!(VERB_SET[w] || SGV_SET[w] || KNOWN_BASE[w]); }
function ing2base(w){ var st = w.replace(/ing$/, ''); var c = [st, st + 'e', st.replace(/([^aeiou])\1$/, '$1'), /y$/.test(st) ? '' : '', st.replace(/y$/, 'ie')]; for(var i = 0; i < c.length; i++){ if(c[i] && isBase(c[i])) return c[i]; } return ''; }
function IR(id, tag, src, msg, o){ R(id, tag, src, msg, o); }
/* 1. Task 1: how is X made / 3 stage / is use to / used for cut / the clay it is */
IR('how_is_order', 9, '\\b(shows?|illustrates?|explains?|describes?|demonstrates?|depicts?|presents?|knows?) how (is|are|was|were) ((?:the |a |an )?[a-z]+)\\b',
  function(m){ return 'Sau "' + m[1] + ' how" dùng trật tự câu khẳng định (chủ ngữ + be), không đảo: "how ' + m[2] + ' ' + m[3] + '…" → "how ' + m[3] + ' ' + m[2] + '…".'; },
  { f: function(m){ return 'how ' + m[2] + ' ' + m[3]; }, x: function(m){ return 'how ' + m[3] + ' ' + m[2]; }, skip: function(m){ return /^(the|a|an)$/.test(m[3]) || /^(it|this|that|there|they|he|she)$/.test(m[3]); } });
var SGX = Object.keys(NS).concat(['stage', 'step', 'phase', 'part', 'type', 'kind', 'way', 'method', 'level', 'region', 'category', 'group', 'age', 'month', 'week', 'decade', 'century', 'minute', 'hour', 'meter', 'metre', 'kilometre', 'kilometer', 'dollar', 'pound', 'euro', 'tonne', 'ton', 'degree', 'bar', 'column', 'line', 'point', 'item', 'figure', 'sector', 'cause', 'effect', 'result']).filter(function(w, i, a){ return a.indexOf(w) === i; }).join('|');
IR('num_sg', 1, '\\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fifteen|twenty|several|numerous|various|(?:[2-9]|\\d\\d+)(?= (?:stage|step|phase|year|month|week|day|hour|minute|decade|century|country|city|student|person|company|factory|machine|product|group|type|kind|way|reason|problem|solution|advantage|disadvantage|benefit|effect|result|factor|idea|example|region|category|sector)\\b)) ((?:[a-z]+ )?)(' + SGX + ')\\b',
  function(m){ return 'Sau số lượng "' + m[1] + '" danh từ phải ở dạng SỐ NHIỀU: "' + m[3] + '" → "' + plural(m[3]) + '".'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3]; }, x: function(m){ return m[1] + ' ' + (m[2] || '') + plural(m[3]); },
    skip: function(m, c){ if(/^[a-z]+ing$|^(of|more|than|other|different|major|main|key|big|small|large|new|old|best|whole|total|entire)$/.test(m[2].trim()) && m[2].trim() && false) return true; if(/^\d+$/.test(m[1]) && /^(century|degree|point|bar|figure|line|group|level|age)$/.test(m[3]) && false) return true; var w = m[2].trim(); if(w && !/^(more|other|different|major|main|key|big|small|large|new|old|best|main|main|short|long|simple|basic|separate|similar|special|important|common|popular|different|young|old|good|bad|high|low)$/.test(w)) return true; if(compoundNext(c, m)) return true; if(/^\d+$/.test(m[1]) && /\b(page|chapter|figure|table|question|part|unit|lesson|section|step|stage|level|grade|room|no|number|exercise|task|example|day)\s*$/.test(before(c))) return true; if(/\b(page|chapter|figure|table|question|part|unit|section|grade|room|task|exercise|day|number|no|version|step|stage)$/.test(before(c).trim()) ) return true; return false; } });
IR('be_use_to', 6, '\\b(is|are|was|were|be|been) (use|using) (to|for)\\b',
  function(m){ return 'Bị động: "' + m[1] + ' used ' + m[3] + '…" (V3 của use là "used"): "' + m[2] + '" → "used".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' used'; } });
IR('used_for_base', 16, '\\b(used|use|uses|using) for (' + SGV + '|cut|make|produce|join|clean|wash)\\b(?! (?:the|a|an)?\\s?[a-z]*ing)',
  function(m){ return 'Sau giới từ "for" dùng V-ing: "for ' + m[2] + '" → "for ' + ing(m[2]) + '" (hoặc dùng "to ' + m[2] + '").'; },
  { f: function(m){ return 'for ' + m[2]; }, x: function(m){ return 'for ' + ing(m[2]); } });
IR('dup_subject', 9, CLAUSE_B + '((?:the|this|these|those|a|an) [a-z]+(?: [a-z]+)?) (it|they|he|she) (is|are|was|were)\\b',
  function(m){ return 'Thừa chủ ngữ: "' + m[1] + '" đã là chủ ngữ rồi, không thêm "' + m[2] + '": "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' ' + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ' ' + m[3]; }, skip: function(m){ var w = m[1].split(' '); return /^(is|are|was|were|has|have|can|will|and|but|that|which|who|if|when|because)$/.test(w[w.length - 1]) || /^the (more|less|most|better|best|worse|higher|lower)\b/.test(m[1]) || /^(impact|effect|effects|result|results|reason|reasons|way|ways|time|place|thing|things|people|one|ones|problem|problems|mechanism|part|rest|same|extent|degree|amount|number|fact|idea|kind|type|sort)$/.test(w[w.length - 1]); } });
IR('of_process_art', 3, '\\b(of|in|from|at|to|during|by|through|throughout) (process|diagram|graph|chart|picture|production)\\b(?: ([a-z0-9]+))?',
  function(m){ return 'Thiếu mạo từ: "' + m[2] + '" là danh từ đếm được số ít → "' + m[1] + ' the ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' the ' + m[2]; }, skip: function(m){ return !!m[3] && !notCompound(m[3]) || m[2] === 'production' || (m[1] === 'by' && false); } });
IR('prop_of_sg', 5, '\\bthe (percentage|proportion|amount|rate|level|ratio|price|cost|size|age) of ((?:[a-z]+ ){1,4}?)(are|were|have)\\b',
  function(m){ return '"the ' + m[1] + ' of …" có danh từ chính là "' + m[1] + '" (số ít) → động từ số ít: "' + m[3] + '" → "' + (m[3] === 'are' ? 'is' : m[3] === 'were' ? 'was' : 'has') + '".'; },
  { f: function(m){ return m[3] === 'are' ? 'are' : m[3]; }, x: function(m){ return m[3] === 'are' ? 'is' : m[3] === 'were' ? 'was' : 'has'; }, skip: function(m){ return / and /.test(' ' + m[2]) || / (who|that|which) $/.test(' ' + m[2]) && false; } });
/* xu hướng: adj/adv */
var ADV_OF = { slight: 'slightly', sharp: 'sharply', significant: 'significantly', dramatic: 'dramatically', gradual: 'gradually', steady: 'steadily', rapid: 'rapidly', considerable: 'considerably', marked: 'markedly', substantial: 'substantially', moderate: 'moderately', sudden: 'suddenly', slow: 'slowly', quick: 'quickly' };
var ADJ_OF = {}; Object.keys(ADV_OF).forEach(function(k){ ADJ_OF[ADV_OF[k]] = k; });
IR('trend_adj', 17, '\\b(increased|decreased|rose|fell|grew|dropped|declined|fluctuated|improved|worsened|went up|went down|climbed|recovered|increase|decrease|rise|fall|grow|drop|decline) (' + Object.keys(ADV_OF).join('|') + ')\\b',
  function(m){ return 'Bổ nghĩa cho ĐỘNG TỪ phải dùng TRẠNG TỪ (-ly): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + ADV_OF[m[2]] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + ADV_OF[m[2]]; } });
IR('trend_adv_noun', 17, '\\b(a|an|the) (' + Object.keys(ADJ_OF).join('|') + ') (increase|decrease|rise|fall|growth|drop|decline|fluctuation|recovery|improvement|change|difference)\\b',
  function(m){ return 'Bổ nghĩa cho DANH TỪ phải dùng TÍNH TỪ: "' + m[2] + ' ' + m[3] + '" → "' + ADJ_OF[m[2]] + ' ' + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ' ' + ADJ_OF[m[2]] + ' ' + m[3]; } });
IR('rose_from_to', 14, '\\b(increased|decreased|rose|fell|grew|dropped|declined|climbed|jumped) (\\d[\\d,.]*(?:%| percent| million| thousand| billion)?) to\\b',
  function(m){ return 'Thiếu "from": "' + m[1] + ' ' + m[2] + ' to …" → "' + m[1] + ' from ' + m[2] + ' to …" (hoặc "by" nếu chỉ mức tăng).'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' to'; }, x: function(m){ return m[1] + ' from ' + m[2] + ' to'; } });
IR('at_year', 14, '\\b(at|on) (?:the year )?((?:19|20)\\d\\d)\\b',
  function(m){ return 'Với năm dùng giới từ "in": "' + m[1] + ' ' + m[2] + '" → "in ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return 'in ' + m[2]; } });
IR('in_weekday', 14, '\\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b',
  function(m){ return 'Thứ trong tuần dùng "on": "in ' + m[1] + '" → "on ' + m[1] + '".'; }, { f: function(m){ return 'in ' + m[1]; }, x: function(m){ return 'on ' + m[1]; } });
IR('at_month', 14, '\\bat (january|february|march|april|june|july|august|september|october|november|december)\\b',
  function(m){ return 'Tháng dùng "in": "at ' + m[1] + '" → "in ' + m[1] + '".'; }, { f: function(m){ return 'at ' + m[1]; }, x: function(m){ return 'in ' + m[1]; } });
IR('between_to', 10, '\\bbetween ((?:19|20)\\d\\d|\\d+%?) to ((?:19|20)\\d\\d|\\d+%?)\\b',
  function(m){ return '"between … AND …" (không dùng "to"): "between ' + m[1] + ' to ' + m[2] + '" → "between ' + m[1] + ' and ' + m[2] + '" (hoặc "from ' + m[1] + ' to ' + m[2] + '").'; },
  { f: function(m){ return 'between ' + m[1] + ' to ' + m[2]; }, x: function(m){ return 'between ' + m[1] + ' and ' + m[2]; } });
IR('from_and', 10, '\\bfrom ((?:19|20)\\d\\d|\\d+%?) and ((?:19|20)\\d\\d|\\d+%?)\\b',
  function(m){ return '"from … TO …" (không dùng "and"): "from ' + m[1] + ' and ' + m[2] + '" → "from ' + m[1] + ' to ' + m[2] + '" (hoặc "between … and …").'; },
  { f: function(m){ return 'from ' + m[1] + ' and ' + m[2]; }, x: function(m){ return 'from ' + m[1] + ' to ' + m[2]; } });
/* so sánh */
var CMPW = 'bigger|biggest|higher|highest|lower|lowest|larger|largest|smaller|smallest|better|best|worse|worst|easier|easiest|harder|hardest|faster|fastest|cheaper|cheapest|older|oldest|younger|youngest|longer|longest|shorter|shortest|stronger|strongest|taller|tallest|greater|greatest|happier|happiest|safer|safest|cleaner|cleanest|healthier|healthiest|richer|richest|closer|closest|earlier|earliest|poorer|poorest|wider|widest|heavier|heaviest|busier|busiest|nicer|nicest';
IR('double_cmp', 11, '\\b(more|most) (' + CMPW + ')\\b',
  function(m){ return 'Sai so sánh kép: "' + m[1] + ' ' + m[2] + '" → chỉ dùng "' + m[2] + '" (tính từ ngắn đã có -er/-est).'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[2]; } });
IR('more_short_adj', 11, '\\bmore (easy|big|small|fast|cheap|old|young|long|short|high|low|happy|early|busy|wide|strong|weak|rich|poor|near|cold|hot|warm|slow|quick|large|tall|nice|heavy|light)(?= than\\b|[.,;!?]|$| and\\b)',
  function(m){ return 'Tính từ ngắn so sánh hơn thêm -er (không dùng "more"): "more ' + m[1] + '" → "' + (/y$/.test(m[1]) ? m[1].slice(0, -1) + 'ier' : /e$/.test(m[1]) ? m[1] + 'r' : /^(big|hot)$/.test(m[1]) ? m[1] + m[1].slice(-1) + 'er' : m[1] + 'er') + '".'; },
  { f: function(m){ return 'more ' + m[1]; }, x: function(m){ return /y$/.test(m[1]) ? m[1].slice(0, -1) + 'ier' : /e$/.test(m[1]) ? m[1] + 'r' : /^(big|hot)$/.test(m[1]) ? m[1] + m[1].slice(-1) + 'er' : m[1] + 'er'; } });
IR('in_compare', 14, '\\bin (compare|compared|comparing|comparision) (with|to)\\b',
  function(m){ return 'Cụm đúng: "in comparison with" / "compared with": "in ' + m[1] + ' ' + m[2] + '" → "in comparison ' + m[2] + '".'; },
  { f: function(m){ return 'in ' + m[1] + ' ' + m[2]; }, x: function(m){ return 'in comparison ' + m[2]; } });
IR('same_with', 14, '\\b(is|are|was|were|be|been) the same (with|like|to)\\b',
  function(m){ return '"the same AS": "the same ' + m[2] + '" → "the same as".'; }, { f: function(m){ return 'the same ' + m[2]; }, x: function(){ return 'the same as'; } });
IR('discuss_about', 14, '\\b(discuss|discusses|discussed|discussing|mention|mentions|mentioned|mentioning) about\\b',
  function(m){ return '"' + m[1] + '" là ngoại động từ, không đi với "about": "' + m[1] + ' about" → "' + m[1] + '".'; }, { f: function(m){ return m[1] + ' about'; }, x: function(m){ return m[1]; } });
/* chia số nhiều/số ít */
IR('one_of_my_sg', 1, '\\bone of (my|his|her|their|our|your|these|those) (?:(?:best|main|major|biggest|greatest|top|key|close|old|good|great|new|first|few) )*(' + Object.keys(NS).join('|') + ')\\b(?!s)',
  function(m){ return 'Sau "one of ' + m[1] + '" danh từ phải ở dạng SỐ NHIỀU: "' + m[2] + '" → "' + plural(m[2]) + '".'; },
  { f: function(m){ return m[2]; }, x: function(m){ return plural(m[2]); }, skip: function(m, c){ return compoundNext(c, m) && false; } });
IR('other_sg', 1, '\\b(many|several|few|numerous|various|two|three|four|five|most|all|these|those|lots of|a lot of) other (' + Object.keys(NS).join('|') + ')\\b(?!s)',
  function(m){ return 'Sau "' + m[1] + ' other" danh từ phải ở dạng SỐ NHIỀU: "' + m[2] + '" → "' + plural(m[2]) + '".'; },
  { f: function(m){ return 'other ' + m[2]; }, x: function(m){ return 'other ' + plural(m[2]); }, skip: function(m, c){ return compoundNext(c, m); } });
IR('many_people_v', 5, '\\b(many|most|some|young|other|few|all|these|those|old|more) people (lives|works|uses|needs|costs|plays|thinks|believes|wants|likes|prefers|spends|goes|has|is|does)\\b',
  function(m){ return '"people" là số nhiều → động từ số nhiều: "' + m[2] + '" → "' + (({ is: 'are', has: 'have', does: 'do' })[m[2]] || third2base(m[2])) + '".'; },
  { f: function(m){ return 'people ' + m[2]; }, x: function(m){ return 'people ' + (({ is: 'are', has: 'have', does: 'do' })[m[2]] || third2base(m[2])); } });
IR('peoples', 1, '(?:^|[.!?] |\\b(?:many|some|most|young|old|few|more) )(peoples)\\b',
  function(){ return '"people" đã là số nhiều, không thêm -s: "peoples" → "people".'; },
  { f: function(m){ return m[1]; }, x: function(){ return 'people'; }, skip: function(m, c){ return false; } });
IR('sg_det_pl_verb', 5, '(?:^|[.!?;,] |\\b(?:and|because|when|while|if|but|so|that) )(a|an|each|every|this|another) ((?:[a-z]+ )??)(' + Object.keys(NS).join('|') + ') (have|are|were|do|don\\\'t|go|make|help|cause|lead|take|get|give|become|need|provide|allow|bring|create)\\b',
  function(m){ return 'Chủ ngữ "' + m[1] + ' ' + (m[2] || '') + m[3] + '" là SỐ ÍT → động từ phải chia số ít: "' + m[4] + '" → "' + (({ have: 'has', are: 'is', were: 'was', 'do': 'does', "don't": "doesn't" })[m[4]] || base2third(m[4])) + '".'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3] + ' ' + m[4]; }, x: function(m){ return m[1] + ' ' + (m[2] || '') + m[3] + ' ' + (({ have: 'has', are: 'is', were: 'was', 'do': 'does', "don't": "doesn't" })[m[4]] || base2third(m[4])); },
    skip: function(m, c){ return compoundNext(c, { 0: m[0] }) && !/^(have|are|were|do|don't)$/.test(m[4]) && false; } });
IR('pron_base_any', 5, '(?:^|[.!?;,] |\\b(?:and|then|because|when|while|after|before|once|but|so|if) )(he|she|it) (go|come|like|want|think|know|say|see|get|give|find|tell|feel|try|leave|call|ask|work|seem|help|turn|start|play|run|live|believe|bring|happen|write|stand|lose|pay|meet|learn|change|watch|follow|stop|speak|read|spend|grow|open|walk|teach|offer|remember|consider|appear|buy|wait|serve|die|send|build|stay|fall|reach|raise|pass|sell|decide|return|explain|hope|develop|carry|break|receive|agree|support|eat|choose|cause|point|listen|study|travel|drive|sleep|wake|cook|wear|ride|enjoy|love|hate|prefer|save|waste|damage|harm|improve|reduce|increase|affect|prevent|protect|encourage|allow|require|provide|create|cost|depend|exist|include|involve|mean|keep|put|show|take|use|begin|make|have|do)\\b(?! (?:not|n\\\'t)\\b)',
  function(m){ return 'Chủ ngữ "' + m[1] + '" (số ít) → động từ phải thêm -s/-es: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + base2third(m[2]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + base2third(m[2]); }, skip: function(m, c){ var b = before(c).trim(); return /\b(let|make|help|see|watch|hear|let's|why|how|what|should|would|could|can|will|may|might|must|to)\s*$/.test(b) || /\b(suggest|recommend|insist|demand|require|propose|advise|request|important|essential|vital|necessary)\b[^.]*\bthat\s*$/.test(b); } });
IR('i_verb_form', 5, '\\bi (has|is|does|are|were)\\b',
  function(m){ return 'Với chủ ngữ "I" dùng "' + ({ has: 'have', is: 'am', does: 'do', are: 'am', were: 'was' })[m[1]] + '", không dùng "' + m[1] + '".'; },
  { f: function(m){ return 'i ' + m[1]; }, x: function(m){ return 'I ' + ({ has: 'have', is: 'am', does: 'do', are: 'am', were: 'was' })[m[1]]; } });
IR('we_was', 5, '\\b(they|we|you) was\\b',
  function(m){ return 'Chủ ngữ "' + m[1] + '" đi với "were", không dùng "was".'; }, { f: function(m){ return m[1] + ' was'; }, x: function(m){ return m[1] + ' were'; } });
/* giới từ / cụm cố định */
IR('on_social', 14, '\\bin (the )?(facebook|instagram|youtube|tiktok|twitter|zalo|messenger|social media|social network|social networks|internet|tv|television|radio)\\b(?: ([a-z]+))?',
  function(m){ var w = m[2]; return 'Trên mạng/truyền thông dùng "on": "in ' + (m[1] || '') + w + '" → "on ' + (/^(internet|radio)$/.test(w) ? 'the ' : (m[1] || '')) + w + '".'; },
  { f: function(m){ return 'in ' + (m[1] || '') + m[2]; }, x: function(m){ return 'on ' + (/^(internet|radio)$/.test(m[2]) ? 'the ' : (m[1] || '')) + m[2]; }, skip: function(m){ return !!m[3] && !notCompound(m[3]) && !/^(and|or|but|so)$/.test(m[3]); } });
IR('on_newspaper', 14, '\\bon the (newspaper|magazine|newspapers|magazines)\\b',
  function(m){ return '"in the ' + m[1] + '" (không dùng "on").'; }, { f: function(m){ return 'on the ' + m[1]; }, x: function(m){ return 'in the ' + m[1]; } });
IR('return_back', 9, '\\b(return|returns|returned|returning|repeat|repeats|repeated|repeating) (back|again)\\b',
  function(m){ return 'Thừa từ: "' + m[1] + '" đã mang nghĩa "' + m[2] + '" rồi: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + '".'; }, { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1]; } });
IR('married_with', 14, '\\b(married|marry|marries|marrying) with\\b',
  function(m){ return '"' + m[1] + ' with" sai: "married TO sb" hoặc "marry sb" (không có giới từ).'; }, { f: function(m){ return m[1] + ' with'; }, x: function(m){ return m[1] === 'married' ? 'married to' : m[1]; } });
IR('explain_me', 9, '\\b(explain|explains|explained|suggest|suggests|suggested) (me|us|him|her)\\b(?! (?:to|that))',
  function(m){ return '"' + m[1] + '" không đi với tân ngữ chỉ người ngay sau: "' + m[1] + ' ' + m[2] + ' …" → "' + m[1] + ' (điều gì) to ' + m[2] + '" (hoặc dùng "tell ' + m[2] + '").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; } });
IR('said_me', 9, '\\b(said|says) (me|him|her|us|them)\\b',
  function(m){ return '"say" không đi trực tiếp với người nghe: "' + m[1] + ' ' + m[2] + '" → "told ' + m[2] + '" hoặc "said to ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return 'told ' + m[2]; } });
/* động từ + to / V-ing */
IR('used_to_base', 16, '\\b(am|is|are|was|were|get|gets|got|getting|become|became|be|been) used to (' + A('get go do make take work study live eat sleep wake stay use play read write speak travel drive walk cook wear have be see learn help buy sell ride swim deal handle face live spend') + ')\\b',
  function(m){ return '"' + m[1] + ' used to" (quen với) + V-ING: "' + m[1] + ' used to ' + m[2] + '" → "' + m[1] + ' used to ' + ing(m[2]) + '".'; },
  { f: function(m){ return 'used to ' + m[2]; }, x: function(m){ return 'used to ' + ing(m[2]); } });
IR('enjoy_to', 16, '\\b(enjoy|enjoys|enjoyed|avoid|avoids|avoided|finish|finishes|finished|consider|considers|considered|mind|minds|practise|practice|practises|imagine|imagines|admit|admits|deny|denies|risk|risks|delay|delays|postpone|postpones|suggest|suggests|suggested|recommend|recommends|recommended|quit) to ([a-z]+)\\b',
  function(m){ return 'Sau "' + m[1] + '" dùng V-ING (không dùng to V): "' + m[1] + ' to ' + m[2] + '" → "' + m[1] + ' ' + ing(m[2]) + '".'; },
  { f: function(m){ return m[1] + ' to ' + m[2]; }, x: function(m){ return m[1] + ' ' + ing(m[2]); }, skip: function(m, c){ return !isBase(m[2]) || m[2] === 'be' || (/ed$/.test(m[1]) && /\b(is|are|was|were|been|be|being)\s*$/.test(before(c).trim())); } });
IR('forward_to_base', 16, '\\b(look|looks|looked|looking) forward to ([a-z]+)\\b',
  function(m){ return 'Trong "look forward to", "to" là giới từ → dùng V-ING/danh từ: "to ' + m[2] + '" → "to ' + ing(m[2]) + '".'; },
  { f: function(m){ return 'forward to ' + m[2]; }, x: function(m){ return 'forward to ' + ing(m[2]); }, skip: function(m){ return !isBase(m[2]) || /^(the|a|an|your|my|our|his|her|their)$/.test(m[2]); } });
IR('want_to_ing', 16, '\\b(want|wants|wanted|need|needs|needed|hope|hopes|hoped|decide|decides|decided|plan|plans|planned|try|tries|tried|able|ought|order|wish|wishes|wished|expect|expects|expected|afford|manage|manages|managed|refuse|refused|learn|learns|learned|promise|promised) to ([a-z]+ing)\\b',
  function(m){ return 'Sau "' + m[1] + ' to" dùng động từ NGUYÊN MẪU (không -ing): "to ' + m[2] + '" → "to ' + (ing2base(m[2]) || m[2].replace(/ing$/, '')) + '".'; },
  { f: function(m){ return 'to ' + m[2]; }, x: function(m){ return 'to ' + ing2base(m[2]); }, skip: function(m){ return !ing2base(m[2]); } });
IR('to_not', 9, '\\bto not ([a-z]+)\\b',
  function(m){ return 'Dạng phủ định của to-V là "NOT TO + V": "to not ' + m[1] + '" → "not to ' + m[1] + '".'; },
  { f: function(m){ return 'to not ' + m[1]; }, x: function(m){ return 'not to ' + m[1]; }, p: 1, style: true });
IR('for_to', 9, '\\bfor to ([a-z]+)\\b',
  function(m){ return 'Không dùng "for to": "for to ' + m[1] + '" → "to ' + m[1] + '" (hoặc "for + V-ing").'; },
  { f: function(m){ return 'for to ' + m[1]; }, x: function(m){ return 'to ' + m[1]; } });
IR('it_is_adj_ing', 16, '\\bit is (important|necessary|difficult|easy|useful|possible|impossible|essential|beneficial|dangerous|crucial|vital|helpful|harmful|convenient) (?:for [a-z]+ )?([a-z]+ing)\\b',
  function(m){ return 'Cấu trúc "It is + adj + TO V": "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' to ' + (ing2base(m[2]) || m[2]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' to ' + ing2base(m[2]); }, skip: function(m){ return !ing2base(m[2]); } });
IR('reason_because', 10, '\\b(reason|reasons) (?:why )?(?:is|are|was|were) because\\b',
  function(){ return '"The reason is THAT …" (không dùng "because" sau "reason is").'; }, { f: function(m){ return m[1] + ' is because'; }, x: function(m){ return m[1] + ' is that'; } });
IR('such_etc', 9, '\\b(such as|for example|including|like) [^.;]{3,80}?\\b(etc|and so on|and so forth)\\b',
  function(m){ return 'Lặp ý: sau "' + m[1] + '" (liệt kê ví dụ) không dùng thêm "' + m[2] + '". Chọn một trong hai.'; },
  { f: function(m){ return m[2]; } });
/* chính tả / dùng nhầm từ */
IR('their_is', 5, '\\btheir (is|are|was|were|has|have|will|can|should|must|may|might|would|could|no|also|not)\\b',
  function(m){ return '"there ' + m[1] + '" mới đúng (there is/are = có). "their" = của họ.'; }, { f: function(m){ return 'their ' + m[1]; }, x: function(m){ return 'there ' + m[1]; } });
IR('there_own', 15, '\\bthere (own|parents|children|friends|families|opinions|ideas|countries|culture|language|rights|lifestyles|habits|family)\\b',
  function(m){ return '"their" (của họ) mới đúng: "there ' + m[1] + '" → "their ' + m[1] + '".'; },
  { f: function(m){ return 'there ' + m[1]; }, x: function(m){ return 'their ' + m[1]; }, skip: function(m, c){ return /\b(is|are|was|were|isn't|aren't|exist|exists|existed|if|whether|that|any|no|are there|is there)\s*$/.test(before(c).trim()); } });
IR('its_a', 20, '\\bits (a|an|not|worth|true|possible|necessary|clear|likely|been|going)\\b',
  function(m){ return '"it\'s" = "it is" (không phải "its"): "its ' + m[1] + '" → "it is ' + m[1] + '" (viết đầy đủ trong bài học thuật).'; },
  { f: function(m){ return 'its ' + m[1]; }, x: function(m){ return 'it is ' + m[1]; } });
IR('your_a', 20, '\\byour (a|an|not|wrong|going|welcome|being|really)\\b',
  function(m){ return '"you\'re" = "you are" (không phải "your"): "your ' + m[1] + '" → "you are ' + m[1] + '".'; },
  { f: function(m){ return 'your ' + m[1]; }, x: function(m){ return 'you are ' + m[1]; } });
IR('loose_lose', 17, '\\b(loose|loosing) (their|the|his|her|your|my|our|weight|money|jobs?|time|control|interest|touch|face|motivation|confidence|focus|friends?|everything|it)\\b',
  function(m){ return 'Nhầm từ: "loose" (lỏng) ≠ "lose" (mất): "' + m[1] + ' ' + m[2] + '" → "' + (m[1] === 'loosing' ? 'losing' : 'lose') + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return (m[1] === 'loosing' ? 'losing' : 'lose') + ' ' + m[2]; } });
IR('weather_whether', 17, '\\bweather (it|they|we|he|she|people|students|you|i|to|or not)\\b',
  function(m){ return 'Nhầm từ: "weather" (thời tiết) ≠ "whether" (liệu): "weather ' + m[1] + '" → "whether ' + m[1] + '".'; },
  { f: function(m){ return 'weather ' + m[1]; }, x: function(m){ return 'whether ' + m[1]; } });
IR('is_to_adj', 17, '\\b(is|are|was|were|be|very|so|really) to (hard|difficult|expensive|late|early|small|big|young|old|busy|dangerous|easy|fast|slow|tired|bad|heavy|far|crowded|noisy|much|many)\\b',
  function(m){ return 'Nhầm "to" và "too" (quá): "' + m[1] + ' to ' + m[2] + '" → "' + m[1] + ' too ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' to ' + m[2]; }, x: function(m){ return m[1] + ' too ' + m[2]; } });
var DOV = { make: 'do', makes: 'does', made: 'did', making: 'doing' }, MAKEV = { 'do': 'make', does: 'makes', did: 'made', doing: 'making', done: 'made' };
IR('make_homework', 17, '\\b(make|makes|made|making) (a |an |some )?(research|homework|housework)\\b',
  function(m){ return 'Collocation: "do research / do homework / do housework" (không dùng "make"): "' + m[1] + ' ' + (m[2] || '') + m[3] + '" → "' + DOV[m[1]] + ' ' + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3]; }, x: function(m){ return DOV[m[1]] + ' ' + m[3]; } });
IR('do_mistake', 17, '\\b(do|does|did|doing|done) (a |an |some |many |the )?(mistakes?|progress|decisions?|noise|efforts?|money|friends|profits?)\\b',
  function(m){ return 'Collocation: "make a mistake / make progress / make a decision / make an effort / make money" (không dùng "do"): "' + m[1] + ' ' + (m[2] || '') + m[3] + '" → "' + MAKEV[m[1]] + ' ' + (m[2] || '') + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3]; }, x: function(m){ return MAKEV[m[1]] + ' ' + (m[2] || '') + m[3]; } });
IR('go_to_home', 14, '\\b(go|goes|went|going|come|comes|came|coming|get|gets|got|getting|arrive) to (home|abroad|there|here|downtown|upstairs|overseas)\\b',
  function(m){ return '"' + m[2] + '" là trạng từ nên không có "to": "' + m[1] + ' to ' + m[2] + '" → "' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' to ' + m[2]; }, x: function(m){ return m[1] + ' ' + m[2]; } });
/* dạng từ */
var NOUN_OF = { different: 'difference', important: 'importance', difficult: 'difficulty', healthy: 'health', safe: 'safety', popular: 'popularity', effective: 'effectiveness', convenient: 'convenience', necessary: 'necessity', possible: 'possibility', dangerous: 'danger', successful: 'success', useful: 'usefulness' };
IR('big_adj_noun', 17, '\\b(a|the|an) (big|huge|great|major|significant|clear|real|main|key|only) (' + Object.keys(NOUN_OF).join('|') + ')\\b',
  function(m){ return 'Sau tính từ "' + m[2] + '" cần DANH TỪ: "' + m[3] + '" → "' + NOUN_OF[m[3]] + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return m[2] + ' ' + NOUN_OF[m[3]]; }, skip: function(m, c){ return compoundNext(c, m); } });
IR('the_adj_of', 17, '\\bthe (' + Object.keys(NOUN_OF).join('|') + ') (of|between)\\b',
  function(m){ return 'Sau "the" cần DANH TỪ (không phải tính từ): "the ' + m[1] + ' ' + m[2] + '" → "the ' + NOUN_OF[m[1]] + ' ' + m[2] + '".'; },
  { f: function(m){ return 'the ' + m[1] + ' ' + m[2]; }, x: function(m){ return 'the ' + NOUN_OF[m[1]] + ' ' + m[2]; } });
IR('good_healthy', 17, '\\b(good|bad|poor|better|great) healthy\\b',
  function(m){ return '"' + m[1] + ' health" (danh từ), không dùng tính từ "healthy": "' + m[1] + ' healthy" → "' + m[1] + ' health".'; },
  { f: function(m){ return m[1] + ' healthy'; }, x: function(m){ return m[1] + ' health'; }, skip: function(m, c){ return compoundNext(c, m); } });
var ADJ_FROM_N = { danger: 'dangerous', harm: 'harmful', stress: 'stressful', luck: 'lucky', benefit: 'beneficial', convenience: 'convenient', difficulty: 'difficult', necessity: 'necessary', popularity: 'popular', fame: 'famous', safety: 'safe' };
IR('noun_as_adj', 17, '\\b(it|this|that|he|she|they|smoking|driving|exercise|[a-z]+ing|exam|test|job|work|life|trip|journey|game|lesson|class|film|movie|food|weather|traffic|road|place) (is|are|was|were) (' + Object.keys(ADJ_FROM_N).join('|') + ')\\b(?! (?:that|who|of|in)\\b)',
  function(m){ return 'Sau "' + m[2] + '" cần TÍNH TỪ, không dùng danh từ: "' + m[3] + '" → "' + ADJ_FROM_N[m[3]] + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return m[2] + ' ' + ADJ_FROM_N[m[3]]; }, skip: function(m, c){ return /\bthere\s*$/.test(before(c).trim()) || /\b(no|any|some|much|little|more)\s*$/.test(before(c).trim()); } });
IR('person_is_noun', 17, '\\b(he|she|they|you|we|i) (is|are|was|were|am) (success|fame|luck|happiness|health|beauty|wealth|popularity|importance)\\b',
  function(m){ return 'Sau "' + m[2] + '" cần TÍNH TỪ: "' + m[3] + '" → "' + ({ success: 'successful', fame: 'famous', luck: 'lucky', happiness: 'happy', health: 'healthy', beauty: 'beautiful', wealth: 'wealthy', popularity: 'popular', importance: 'important' })[m[3]] + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return m[2] + ' ' + ({ success: 'successful', fame: 'famous', luck: 'lucky', happiness: 'happy', health: 'healthy', beauty: 'beautiful', wealth: 'wealthy', popularity: 'popular', importance: 'important' })[m[3]]; } });
IR('ordinal_th', 20, '\\b(\\d*?)(1|2|3)th\\b',
  function(m){ return 'Số thứ tự viết sai: "' + m[1] + m[2] + 'th" → "' + m[1] + m[2] + ({ 1: 'st', 2: 'nd', 3: 'rd' })[m[2]] + '".'; },
  { f: function(m){ return m[1] + m[2] + 'th'; }, x: function(m){ return m[1] + m[2] + ({ 1: 'st', 2: 'nd', 3: 'rd' })[m[2]]; }, skip: function(m){ return /1$/.test(m[1]) || /^\d+[1-3]$/.test(m[1]) && false; } });
var ED_OF = { boring: 'bored', interesting: 'interested', exciting: 'excited', surprising: 'surprised', annoying: 'annoyed', tiring: 'tired', worrying: 'worried', confusing: 'confused', frightening: 'frightened', embarrassing: 'embarrassed', disappointing: 'disappointed', shocking: 'shocked', amazing: 'amazed', relaxing: 'relaxed', satisfying: 'satisfied', depressing: 'depressed', frustrating: 'frustrated', terrifying: 'terrified', fascinating: 'fascinated' };
IR('feel_ing_adj', 17, '\\b(i|we|they|you|he|she|students|children|people|kids|teenagers|everyone) (am|is|are|was|were|feel|feels|felt|get|gets|got|become|becomes|became) (?:(?:very|so|really|too|quite|extremely) )?(' + Object.keys(ED_OF).join('|') + ')(?= (?:in|with|about|by|at|of|because|when|after|if|while)\\b|[.,;!?]|$)',
  function(m){ return 'Chủ ngữ là NGƯỜI (cảm xúc) → dùng tính từ -ED: "' + m[3] + '" → "' + ED_OF[m[3]] + '" (tính từ -ING mô tả vật/sự việc gây ra cảm xúc).'; },
  { f: function(m){ return m[2] + ' ' + (/(?:very|so|really|too|quite|extremely) /.test(m[0]) ? m[0].match(/(very|so|really|too|quite|extremely) /)[0] : '') + m[3]; }, x: function(m){ return m[2] + ' ' + (/(?:very|so|really|too|quite|extremely) /.test(m[0]) ? m[0].match(/(very|so|really|too|quite|extremely) /)[0] : '') + ED_OF[m[3]]; } });
IR('be_base_trend', 12, '\\b(is|are|was|were) (increase|decrease|improve|grow|change|develop|raise|rise|fall|expand|worsen|decline|drop)\\b(?! (?:to|up|in|of|by)\\b)',
  function(m){ return 'Sau "' + m[1] + '" không dùng động từ nguyên mẫu: đang tăng/giảm → V-ING ("' + m[1] + ' ' + ing(m[2]) + '"); bị tác động → V3.'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + ing(m[2]); } });
IR('sg_have_noun', 5, '(?:^|[.!?;,] |\\b(?:and|because|when|while|if|but|so) )((?:the|a|an|each|every|this) (?:[a-z]+ )??(?:computer|phone|smartphone|machine|system|car|student|person|child|teacher|company|government|city|country|website|device|app|school|university|family|building|house|tool|program|book|game|robot|vehicle|bike|bus|train|plane|factory|farm|doctor|worker|driver|player|singer|writer|artist|manager|leader|member|citizen)) (have|are|do|don\\\'t|were)\\b(?! (?:been|to|not)\\b)',
  function(m){ return 'Chủ ngữ "' + m[1] + '" là SỐ ÍT → "' + m[2] + '" phải chia: "' + (({ have: 'has', are: 'is', 'do': 'does', "don't": "doesn't", were: 'was' })[m[2]]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + (({ have: 'has', are: 'is', 'do': 'does', "don't": "doesn't", were: 'was' })[m[2]]); } });

/* ---- gợi ý sửa tự động (x = đoạn thay cho f) ---- */
function third2base(w){ if(/^[^aeiou]ies$/.test(w)) return w.slice(0, -1); if(/ies$/.test(w)) return w.slice(0, -3) + 'y'; if(/(ss|x|z|ch|sh)es$/.test(w) || /^(go|do|echo|veto)es$/.test(w)) return w.slice(0, -2); return w.replace(/([^s])s$/, '$1'); }
function base2third(w){ return w === 'have' ? 'has' : w === 'do' ? 'does' : w === 'go' ? 'goes' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|sh|ch|x|z|o)$/.test(w) ? w + 'es' : w + 's'; }
var BE_PL = { is: 'are', was: 'were', has: 'have', does: 'do' }, BE_SG = { are: 'is', were: 'was', have: 'has', 'do': 'does' };
var PAST2BASE = { lost: 'lose', went: 'go', took: 'take', made: 'make', got: 'get', gave: 'give', saw: 'see', came: 'come', did: 'do', found: 'find', knew: 'know', thought: 'think', wrote: 'write', began: 'begin', became: 'become', ran: 'run', grew: 'grow', spent: 'spend', bought: 'buy', brought: 'bring', taught: 'teach', chose: 'choose' };
function npPlural(m){ return m[0].trim().replace(/[.,;:!?]$/, '').replace(new RegExp(m[2] + '$'), plural(m[2])); }
var FIXES = {
  modal_past: function(m){ return PAST2BASE[m[2]] ? m[1] + ' ' + PAST2BASE[m[2]] : ''; },
  np_missing_art_vp: npPlural, np_missing_art_prep: npPlural,
  modal_s: function(m){ return m[1] + ' ' + third2base(m[2]); },
  to_s_verb: function(m){ return 'to ' + third2base(m[1]); },
  modal_to: function(m){ return m[1] + ' ' + m[2]; },
  modal_to_any: function(m){ return m[1] + ' ' + m[2]; },
  to_ing_gen: function(m){ return 'to ' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1'); },
  people_sg: function(m){ var v = m[2]; return m[1] + ' ' + (BE_PL[v] || third2base(v)); },
  rel_who_sg: function(m){ var v = m[3]; return m[2] + ' ' + (BE_PL[v] || third2base(v)); },
  sv_general_pl: function(m){ return m[1] + 's ' + BE_PL[m[2]]; },
  sv_indef: function(m){ return m[1] + ' ' + BE_SG[m[2]]; },
  sv_unc: function(m){ return m[1] + ' ' + BE_SG[m[2]]; },
  rate_have: function(m){ return m[1] + ' ' + BE_SG[m[2]]; },
  sv_pron_base: function(m){ return m[1] + ' ' + base2third(m[2]); },
  sv_sing_base: function(m){ return m[1] + ' ' + base2third(m[2]); },
  unc_noun_base: function(m){ return m[1] + ' ' + base2third(m[2]); },
  gerund_subj_base: function(m){ return base2third(m[1]); },
  sg_subj_base: function(m){ return m[1] + ' ' + base2third(m[2]); },
  there_have: function(m){ return 'there ' + (/^(a|an|much|no)$/.test(m[2]) ? 'is' : 'are') + ' ' + m[2]; },
  there_is_pl: function(m){ return 'there ' + (m[1] === 'is' ? 'are' : 'were') + ' ' + m[2]; },
  should_of: function(m){ return m[1] + ' have'; },
  can_able: function(m){ return /^(can|could)$/.test(m[1]) ? 'be able to'.replace(/^/, m[1] === 'can' ? 'can' : 'could').replace(/(can|could) be able to/, m[1] === 'can' ? 'can' : 'could') : m[1] + ' be able to'; },
  a_plural: function(m){ var w = m[2]; var one = PLN[w] || ({ people: 'person', children: 'child', men: 'man', women: 'woman' })[w]; return one ? m[0].trim().replace(new RegExp(w + '$', 'i'), one) : ''; },
  irreg_pl: function(m){ return ({ mens: 'men', womens: 'women', childrens: 'children', childs: 'children', mans: 'men', womans: 'women', foots: 'feet', tooths: 'teeth', mouses: 'mice' })[m[1]] || ''; },
  uncount_plural: function(m){ return m[1].replace(/s$/, ''); },
  spelling: function(m){ return SPELL[m[1].toLowerCase()] || ''; },
  this_pl: function(m){ return 'these ' + m[2]; },
  less_pl: function(m){ return 'fewer ' + m[1]; },
  then_than: function(m){ return m[1] + ' than'; },
  be_become: function(m){ return 'have become'; },
  affect_effect_v: function(m){ return m[1] + ' affect ' + m[2]; },
  to_much: function(m){ return m[1] + ' too ' + m[2]; },
  modal_ing: function(m){ return m[1] + ' ' + m[2].replace(/ing$/, '').replace(/([^aeiou])\1$/, '$1'); },
  make_to: function(m){ return m[1] + ' ' + m[2]; },
  make_to2: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; },
  to_ed: function(m){ return 'to ' + m[2].replace(/ied$/, 'y').replace(/ed$/, ''); },
  in_order: function(m){ return 'in order to ' + m[1]; },
  contraction: function(m){ return ({ "don't": 'do not', "doesn't": 'does not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "didn't": 'did not', "couldn't": 'could not', "shouldn't": 'should not', "wouldn't": 'would not', "it's": 'it is', "that's": 'that is', "there's": 'there is', "i'm": 'I am', "they're": 'they are', "we're": 'we are', "you're": 'you are', "i've": 'I have', "we've": 'we have', "they've": 'they have', "let's": 'let us', "what's": 'what is' })[m[0]] || ''; }
};
RULES.forEach(function(r){ if(FIXES[r.id] && !r.x) r.x = FIXES[r.id]; });

/* chữ hoa (dùng câu gốc) */
/* ===== 11. another / other / others, after-before + V-ing, the next step, danh từ số nhiều sau into, thiếu "be" ở process ===== */
var ADJ_NP = SET('new other extra different similar unwanted useless harmful useful important big small large bad good major minor common various special dangerous natural raw solid hard heavy waste additional further more same certain several unnecessary unneeded unusual typical rare wet dry hot cold fresh clean dirty tiny huge');
var PL_EXTRA = /(?:ials|ments|tions|sions|ities|ances|ences|ures|ages|ables|ers|ors|ingredients|items|objects|substances|impurities|particles|chemicals|stones|rocks|parts|ideas|ways|methods|steps|stages|things|people|factors|reasons|points|areas|places|countries|cities|animals|species_)$/;
var NOT_PL = SET('is was has does goes makes takes gives needs uses means seems looks helps shows becomes comes always sometimes perhaps process class business news series species physics economics politics mathematics gas bus lens glass grass pass mass boss loss success access stress progress address'); 
function isPlNoun(w){ if(NOT_PL[w] || /(ss|us|is|ics|ous)$/.test(w)) return false; return !!PLN[w] || PL_EXTRA.test(w); }
function singularize(w){ if(/ies$/.test(w)) return w.slice(0, -3) + 'y'; if(/(ches|shes|xes|sses|zes)$/.test(w)) return w.slice(0, -2); return w.replace(/s$/, ''); }
IR('another_pl', 1, '\\banother ((?:[a-z]+ )?)([a-z]{3,}s)\\b',
  function(m){ var np = m[1] + singularize(m[2]); return '"another" chỉ đi với danh từ SỐ ÍT đếm được: "another ' + m[1] + m[2] + '" → "another ' + np + '". Muốn nói "những … khác" (số nhiều) dùng "other ' + m[1] + m[2] + '" (không có "an").'; },
  { f: function(m){ return 'another ' + m[1] + m[2]; }, x: function(m){ return 'other ' + m[1] + m[2]; },
    skip: function(m){ var a = m[1].trim(); if(a && !ADJ_NP[a] && !/(ed|ful|ous|less|able|ible)$/.test(a)) return true; if(/^(seed|need|speed|bed|feed|weed|shed)$/.test(a)) return true; return !isPlNoun(m[2]); } });
IR('other_sing', 1, '\\b(and|many|some|several|various|all|any|few|including|with|of|as well as) other ((?:[a-z]+ )?)(material|step|stage|ingredient|substance|impurity|object|item|waste|part|thing|factor|reason|method|way|problem|animal|product|person|country|machine|tool|process|solution|benefit|advantage|disadvantage|effect|activity|skill|issue|' + Object.keys(NS).join('|') + ')\\b(?!s|\\w)',
  function(m){ return '"other" đứng một mình đi với danh từ SỐ NHIỀU: "other ' + m[2] + m[3] + '" → "other ' + m[2] + plural(m[3]) + '" (hoặc "another ' + m[2] + m[3] + '" nếu chỉ một cái nữa).'; },
  { f: function(m){ return m[1] + ' other ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' other ' + m[2] + plural(m[3]); },
    skip: function(m, c){ var a = m[2].trim(); if(!!a && !ADJ_NP[a] && !/(ed|ful|ous|less|able|ible)$/.test(a)) return true; var nx = c.low.slice(m.index + m[0].length).match(/^ ([a-z]+)/); return !!(nx && !/^(is|are|was|were|can|will|has|have|had|and|or|to|in|of|for|that|which|as|by|with|from|on|at|such|like|but|than|also|may|should|could|would|must|does|do|did|be|been|so|because|when|while|if|then|after|before|during|through|into|are)$/.test(nx[1])); } });
IR('others_noun', 15, '\\b(the )?others ((?:(?:unwanted|useless|harmful|different|new|similar|small|large|other|useful|important|various) )?)(' + Object.keys(PLN).join('|') + '|materials|ingredients|substances|impurities|items|objects|particles|chemicals|stones|steps|stages|parts|methods|ways|things|factors|reasons|points)\\b',
  function(m){ return '"others" là đại từ (thay cho danh từ), không đứng trước danh từ: "others ' + m[2] + m[3] + '" → "other ' + m[2] + m[3] + '" (dùng "others" khi KHÔNG có danh từ phía sau: "some … others …").'; },
  { f: function(m){ return 'others ' + m[2] + m[3]; }, x: function(m){ return 'other ' + m[2] + m[3]; } });
IR('other_pronoun', 15, '\\b(?:some|many|most|few|several|a few) [a-z ]{0,25}?(?:,|while|whereas|and|but) other (are|were|have|can|do|prefer|think|believe|say|want|use|choose)\\b',
  function(m){ return 'Đại từ chỉ "những người/vật khác" ở số nhiều là "others" (không có "other" một mình): "other ' + m[1] + '" → "others ' + m[1] + '".'; },
  { f: function(m){ return 'other ' + m[1]; }, x: function(m){ return 'others ' + m[1]; } });
IR('another_uncount', 2, '\\banother (information|advice|equipment|furniture|money|knowledge|homework|luggage|traffic|pollution|water|clay|sand|dirt|rubbish|evidence|research|progress|news|software|machinery|waste|damage|food|air|soil|energy|electricity|heat)\\b',
  function(m){ return '"' + m[1] + '" là danh từ KHÔNG đếm được nên không dùng "another": "another ' + m[1] + '" → "more ' + m[1] + '" / "other ' + m[1] + '" / "another piece/source of ' + m[1] + '".'; },
  { f: function(m){ return 'another ' + m[1]; }, x: function(m){ return 'more ' + m[1]; } });
IR('the_another', 15, '\\b(the another|another the|another other|other another|an other|the others? another)\\b',
  function(m){ return 'Dùng thừa/trùng từ hạn định: "' + m[1] + '" → chỉ chọn một: "another" (một cái nữa) hoặc "the other" (cái còn lại) hoặc "other + số nhiều".'; },
  { x: function(m){ return /an other/.test(m[1]) ? 'another' : /the another/.test(m[1]) ? 'another' : 'another'; } });
/* after / before / while / without + V-ing */
var NOUNISH_V = SET('work use change increase decrease rise return study test start end finish rest drink play practice walk talk visit plan answer call care control cost cut_ look mind move need order own party place point process rain record request research result review rule run score search show sign sleep smoke stay stop store support talk touch train travel trip turn view wait watch water way wish');
IR('after_base', 16, '\\b(after|before|while|without|upon) (?:then |also |first )?([a-z]{3,})\\b(?= (?:the|a|an|this|that|these|those|[a-z]+ (?:in|to|from|into|with|on|by)\\b|[a-z]+ ?[,.;]|[a-z]+$|[a-z]+ and\\b|it|them|its|their|all))',
  function(m){ var b = m[2]; return 'Sau "' + m[1] + '" dùng V-ing (hoặc một mệnh đề đủ chủ ngữ + động từ): "' + m[1] + ' ' + b + '" → "' + m[1] + ' ' + ing(b) + '" (vd: "' + m[1] + ' ' + ing(b) + ' …" hoặc "' + m[1] + ' the clay is …").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + ing(m[2]); },
    skip: function(m){ var w = m[2]; return NOUNISH_V[w] || !isBase(w) || /ing$/.test(w); } });
var ED_NOT = SET('limited related based advanced developed educated experienced skilled qualified trained married retired used interested concerned named called required needed unwanted');
IR('after_ed', 16, '\\b(after|before|while|without|upon) ([a-z]{3,}ed)\\b(?= (?:the|a|an|this|that|these|those|it|them|its|their|all|[a-z]+ (?:in|to|from|into|with)\\b|[a-z]+ ?[,.;]))',
  function(m){ var base = m[2].replace(/ied$/, 'y').replace(/ed$/, ''); if(!isBase(base)) base = m[2].replace(/d$/, ''); return 'Sau "' + m[1] + '" dùng V-ing, không dùng quá khứ "' + m[2] + '": "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + ing(base) + '" (hoặc "' + m[1] + ' the … was ' + m[2] + '").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ var base = m[2].replace(/ied$/, 'y').replace(/ed$/, ''); if(!isBase(base)) base = m[2].replace(/d$/, ''); return m[1] + ' ' + ing(base); },
    skip: function(m){ var w = m[2]; if(ED_NOT[w]) return true; var b = w.replace(/ied$/, 'y').replace(/ed$/, ''); return !(isBase(b) || isBase(w.replace(/d$/, ''))); } });
/* các bước: the next step / first stage ... */
IR('step_art_start', 3, '(?:^|[.!?;] |, )((?:first|second|third|fourth|fifth|next|last|final|following|previous) (?:step|stage|phase))(,)?(?= |$)',
  function(m){ var ph = m[1]; return 'Thiếu mạo từ: "' + ph + '" là danh từ đếm được số ít → cần "the": ' + (m[2] ? '"In the ' + ph + ', …"' : '"The ' + ph + ' is …"') + ' (hoặc dùng "Next," / "Then," cho gọn).'; },
  { f: function(m){ return m[1]; }, x: function(m, c){ return m[2] ? 'in the ' + m[1] : 'the ' + m[1]; } });
IR('step_art_prep', 3, '\\b(in|at|during|from|after|before|for) ((?:first|second|third|fourth|fifth|next|last|final|following|previous) (?:step|stage|phase))\\b',
  function(m){ return 'Thiếu mạo từ: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' the ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' the ' + m[2]; } });
IR('step_no_comma', 9, '\\b(in )?the ((?:first|second|third|fourth|fifth|next|last|final|following) (?:step|stage|phase)) (?!is\\b|was\\b|are\\b|were\\b|will\\b|involves\\b|includes\\b|requires\\b|can\\b|should\\b|of\\b|in\\b|after\\b|before\\b|to\\b|for\\b|which\\b|that\\b|begins\\b|starts\\b|ends\\b|and\\b|or\\b|but\\b|has\\b|had\\b|comes\\b|came\\b|consists\\b|shows\\b|then\\b|also\\b|here\\b|where\\b|when\\b|by\\b|as\\b|on\\b|with\\b|at\\b|from\\b|may\\b|must\\b|would\\b|could\\b|means\\b|takes\\b|took\\b|uses\\b|used\\b|uses\\b|[,.;]|$)([a-z]+)',
  function(m){ var base = 'the ' + m[2]; return 'Thiếu giới từ / dấu phẩy: "' + (m[1] || '') + base + ' ' + m[3] + '…" — cụm "the ' + m[2] + '" là trạng ngữ nên cần "In" và dấu phẩy: "In the ' + m[2] + ', ' + m[3] + '…" (hoặc "The ' + m[2] + ' is …").'; },
  { f: function(m){ return (m[1] || '') + 'the ' + m[2] + ' ' + m[3]; }, x: function(m){ return 'in the ' + m[2] + ', ' + m[3]; } });
/* danh từ chung chung sau into */
var INTO_SG = 'brick|piece|slice|strip|block|chunk|cube|part|section|layer|bar|ring|sheet|stick|bit|particle|grain|pellet|flake|fragment|portion|segment|shape|ball|loaf|bottle|tile|panel|plank|board|roll|bag|fibre|fiber|thread|crumb|cake|lump|disc|disk|bundle|batch|pack|tablet|capsule|can|cup|container|box|jar|wafer|wedge|cutlet|fillet|stripe|square|cylinder|sphere|rectangle|triangle|pot|mould|mold|sausage|noodle|bean|seed|chip|dice|cutting';
IR('into_sg', 1, '\\b(cut|cuts|sliced|slice|chopped|chop|divided|divide|broken|break|split|splits|shaped|shape|formed|form|made|make|pressed|press|rolled|roll|molded|moulded|mould|mold|crushed|ground|torn|processed|transformed|converted|packed|pack|packaged|turned|turn|cutting|slicing|chopping|dividing|pressing|moulding|molding|shaping|forming|pressed) (?:up )?(?:in|into) (?:(?:small|thin|thick|large|big|different|equal|even|similar|several|many|various|rectangular|square|round|long|short) )?(' + INTO_SG + ')\\b(?! (?:shape|form|size|mould|mold|of|and then)\\b)(?!-)',
  function(m){ return 'Khi nói chung chung về nhiều sản phẩm (chia/cắt/ép THÀNH …) danh từ phải ở SỐ NHIỀU: "' + m[1] + ' into ' + m[2] + '" → "' + m[1] + ' into ' + plural(m[2]) + '" (hoặc "into a ' + m[2] + '" nếu chỉ MỘT cái).'; },
  { f: function(m){ return m[1] + ' into ' + m[2]; }, x: function(m){ return m[1] + ' into ' + plural(m[2]); },
    skip: function(m, c){ return /\b(into|in) (a|an|the|one|each|every)\b/.test(c.low.slice(m.index, m.index + m[0].length + 4)); } });
IR('with_temperature', 3, '\\b(with|at) (temperature)\\b(?! of\\b)',
  function(m){ return 'Thiếu mạo từ: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' a ' + m[2] + ' of …" (vd: "at a temperature of 200°C", "under high pressure").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' a ' + m[2] + ' of'; } });
IR('adj_temperature', 3, '\\b(with|at|under|in|to|from) ((?:very |extremely |fairly )?(?:high|low|extreme|moderate|constant|certain|specific|particular|hot|cold|warm|different|stable|steady|suitable|right|proper|controlled|fixed|same)) temperature\\b(?!s)',
  function(m){ return 'Thiếu mạo từ: "temperature" (nhiệt độ cụ thể) là danh từ số ít đếm được → "' + m[1] + ' a ' + m[2] + ' temperature" (hoặc "at ' + m[2] + ' temperatures" nếu nói chung chung).'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' temperature'; }, x: function(m){ return m[1] + ' a ' + m[2] + ' temperature'; } });
IR('remove_in', 14, '\\b(remove|removes|removed|removing|get rid of|gets rid of|filter|filters|filtered|filtering) (?:the |all |any )?(dirt|stones|impurities|rocks|unwanted materials|waste|air|water|dust|sand|particles|rubbish) in\\b',
  function(m){ return 'Giới từ sau "remove … ": tách thứ gì RA KHỎI cái gì → "from": "' + m[0] + '" → "' + m[0].replace(/ in$/, ' from') + ' the …".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[0].replace(/ in$/, ' from'); } });
RP('pv_missing_be', 12, '(?:^|[.!?;] |, )(?:(?:after that|then|next|finally|first|second|third|at this stage|after this|later)(?:,)? )?(the |these |those )?(clay|sand|water|dirt|mixture|bricks?|raw materials?|materials?|ingredients?|dough|liquid|paste|pulp|product|products|milk|juice|sugar|fruit|beans?|seeds?|logs?|trunks?|wood|paper|glass|bottles?|cans?) (moved|transported|sent|added|mixed|heated|cooled|stored|packed|packaged|washed|dried|baked|fired|pressed|crushed|poured|collected|delivered|removed|filtered|carried|dumped|loaded|unloaded|sorted|cleaned|boiled|fried|roasted|ground|milled|squeezed) (to|into|in|from|on|by|at|for|through|with|and|up|out|together)\\b',
  function(m){ var plural_ = /s$/.test(m[2]) && !/^(glass|dirt)$/.test(m[2]); var be = (m[1] && /^(these|those)/.test(m[1])) || plural_ ? 'were' : 'was'; return 'Quy trình dùng BỊ ĐỘNG = be + V3 — thiếu "' + be + '": "' + (m[1] || '') + m[2] + ' ' + m[3] + '" → "' + (m[1] || '') + m[2] + ' ' + be + ' ' + m[3] + '".'; },
  { f: function(m){ return (m[1] || '') + m[2] + ' ' + m[3]; }, x: function(m){ var plural_ = /s$/.test(m[2]) && !/^(glass|dirt)$/.test(m[2]); var be = (m[1] && /^(these|those)/.test(m[1])) || plural_ ? 'were' : 'was'; return (m[1] || '') + m[2] + ' ' + be + ' ' + m[3]; } });

/* ===== 12. the space / chủ ngữ số ít + cụm giới từ + động từ nguyên mẫu / at the time / in under / chính tả tự động ===== */
IR('the_space', 3, '\\b(in|from|into|to|through|across|of|into|out of|beyond) the space\\b(?! (?:between|of|provided|above|below|around|where|for|under|inside|beside|left|available|station|shuttle|agency|programme|program|race|age|exploration|ship|travel|industry|bar|suit|telescope|centre|center|mission|craft|flight|rocket|science|probe|that|which|needed|required|allowed|each|next|beneath|behind|in front|within|on|at|by|with|around))',
  function(m){ return '"space" (không gian VŨ TRỤ) nói chung không dùng "the": "' + m[1] + ' the space" → "' + m[1] + ' space" ("in space"). "the space" chỉ dùng khi nói một khoảng trống CỤ THỂ mà ai cũng biết (vd: "park in the space").'; },
  { f: function(m){ return m[1] + ' the space'; }, x: function(m){ return m[1] + ' space'; } });
var PP_HEAD_NOT = SET('number lot couple variety range series group set majority minority total kind type sort bunch pair handful rest half part percentage proportion percent amount majority plenty mass host variety array');
var PP_IRR = SET('people children men women police staff data media criteria phenomena');
var PP_VERBS = A('take make collect send detect use show record provide give have measure produce monitor observe capture store process transmit receive carry help cause lead play need want go come work run move see get become keep allow enable follow contain include involve require release travel orbit find look turn start begin change affect support protect improve reduce increase decrease create build buy sell read write watch teach learn live die grow fall rise drop stay serve act feel think believe know say tell ask answer meet join leave bring put set hold open close cut break fix test check study explain describe discuss mention appear remain exist matter count cost depend rely tend');
var PP_NOUNISH = SET('use show record need help cause lead play work run move look travel change support increase decrease produce process watch cut check matter count answer order plan turn start stay act fix break set drop rise fall cost test study find hold open close release store capture serve return mention');
IR('sv_pp_base', 5, '\\b(a|an|each|every|one|the|this|that) ([a-z]{3,}) (?:in|on|at|from|near|under|inside|above|below|over|beside|behind|with|among|between|within|around|across|along|outside) (?:(?:the|a|an|this|that|its|their|his|her|our|my|your|some|any|many) )?((?:[a-z-]+ ){0,2}?)(' + PP_VERBS + ')\\b(?! (?:to|from|of|in|on|at|for|by|up|out|off|over|down|with)\\b(?! the))',
  function(m){ var v = m[4]; return 'Chủ ngữ chính là "' + m[1] + ' ' + m[2] + '" (SỐ ÍT, bỏ cụm giới từ phía sau) → động từ phải thêm -s/-es: "' + v + '" → "' + base2third(v) + '".'; },
  { f: function(m){ return m[0].split(' ').slice(-2).join(' '); }, x: function(m){ var w = m[0].split(' ').slice(-2); return w[0] + ' ' + base2third(m[4]); },
    skip: function(m, c){
      var det = m[1], head = m[2], gap = m[3].trim(), v = m[4];
      if(PP_HEAD_NOT[head] || PP_IRR[head] || /s$/.test(head) && !/(ss|us|is)$/.test(head)) return true;
      if(/^(the|this|that)$/.test(det) && !NS[head]) return true;
      if(/(^| )(to|and|or|but|that|which|who|whom|whose|may|might|can|could|will|would|should|must|is|are|was|were|has|have|had|do|does|did|not|so|because|if|when|while|as|than|then|also|just|often|always|never|usually|often|there|here|it|they|we|he|she|you|i)( |$)/.test(gap)) return true;
      var gw = gap ? gap.split(' ') : [];
      var GN = function(w){ return !!NS[w] || /^(school|university|hospital|home|space|sea|ground|world|area|country|town|village|office|class|college|kitchen|street|sky|air|water|river|lake|ocean|market|bank|park)$/.test(w); };
      if(PP_NOUNISH[v] && !(gw.length && GN(gw[gw.length - 1]))) return true;
      if(gw.length === 2 && !GN(gw[1])) return true;
      if(/\b(to|that|which|who|can|will|may|might|must|should|would|could|and|or|not|did|does|do|let|make|makes|made|help|helps|if|whether|what|how|why|when|where|than|as)\s$/.test(c.low.slice(Math.max(0, m.index - 12), m.index))) return true;
      return false; } });
IR('at_the_time', 17, '(?:^|[.!?;:] |, |\\band |\\bbut )(at the time)(?= ?,)|\\b(in the same time)\\b',
  function(m){ return m[2] ? '"in the same time" sai → "at the same time" (cùng lúc).' : 'Muốn nói "cùng lúc / đồng thời" → "at the same time". "At the time" = vào thời điểm đó trong QUÁ KHỨ (vd: "At the time, I was a student").'; },
  { f: function(m){ return m[1] || m[2]; }, x: function(m){ return m[2] ? 'at the same time' : 'at the same time'; } });
IR('double_prep_loc', 14, '\\b(in|on|at) (under|above|below|beneath|behind|beside|inside|outside|near|underneath)\\b',
  function(m){ return 'Hai giới từ liền nhau: "' + m[1] + ' ' + m[2] + '" → bỏ "' + m[1] + '": "' + m[2] + '" (vd: "a radar under the ground").'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[2]; } });
IR('under_land', 17, '\\b(under|beneath|below|in) the (land|earth)\\b(?! (?:and|or|of|owned|used))',
  function(m){ return 'Nói "dưới mặt đất / lòng đất" → "under the ground" (hoặc "underground"): "' + m[1] + ' the ' + m[2] + '" chưa tự nhiên.'; },
  { f: function(m){ return m[1] + ' the ' + m[2]; }, x: function(m){ return (m[1] === 'in' ? 'under' : m[1]) + ' the ground'; },
    skip: function(m){ return m[1] === 'in' || m[2] === 'earth' && m[1] !== 'under'; } });

/* chính tả tự động: từ không có trong từ điển lớp nhưng sai đúng 1 ký tự so với một từ phổ biến */
var DICT = null, DRANK = null, VALID = null;
/* danh sách từ 445 KB chỉ cần khi chấm Writing: tải sau khi web đã mở xong, lúc máy rảnh */
if(typeof document !== 'undefined' && !root.I8_VALID){ (function(){ var b = (document.currentScript && document.currentScript.src || 'js/gram-plus.js').replace(/gram-plus\.js.*$/, ''); function go(){ var s = document.createElement('script'); s.src = b + 'spell-valid.js'; s.async = true; s.onerror = function(){ s.remove(); setTimeout(go, 15000); }; document.head.appendChild(s); } function on(){ setTimeout(function(){ if(root.requestIdleCallback) root.requestIdleCallback(go, { timeout: 6000 }); else go(); }, 5000); } if(document.readyState === 'complete') on(); else root.addEventListener('load', on); })(); }
function dictInit(){
  if(DICT && VALID) return true;
  var raw = root.I8_DICT, vl = root.I8_VALID; if(!raw || !vl) return false;
  var arr = raw.split(' '); DICT = {}; DRANK = {};
  for(var i = 0; i < arr.length; i++){ DICT[arr[i]] = 1; DRANK[arr[i]] = i; }
  VALID = {}; var prev = '', re = /(\d)([a-z]*)/g, m;
  while((m = re.exec(vl))){ prev = prev.slice(0, +m[1]) + m[2]; VALID[prev] = 1; }
  return true;
}
var STEMS = [['ies', 'y'], ['ied', 'y'], ['ing', ''], ['ing', 'e'], ['ed', ''], ['ed', 'e'], ['es', ''], ['s', ''], ['d', ''], ['ly', ''], ['er', ''], ['ers', ''], ['ers', 'er'], ['est', ''], ['ment', ''], ['ments', ''], ['ness', ''], ['ful', ''], ['ity', ''], ['al', ''], ['ally', 'al'], ['ion', 'e'], ['ions', 'e'], ['ation', 'e'], ['ations', 'e']];
function known(w){
  if(DICT[w]) return true;
  for(var i = 0; i < STEMS.length; i++){ var sfx = STEMS[i][0]; if(w.length > sfx.length + 2 && w.slice(-sfx.length) === sfx){ var b = w.slice(0, -sfx.length) + STEMS[i][1]; if(DICT[b]) return true; if(b.length > 2 && b.charAt(b.length - 1) === b.charAt(b.length - 2) && DICT[b.slice(0, -1)]) return true; } }
  if(w.slice(-3) === 'ing' || w.slice(-2) === 'ed'){ var st = w.replace(/(ing|ed)$/, ''); if(st.length > 3 && st.charAt(st.length - 1) === st.charAt(st.length - 2) && DICT[st.slice(0, -1)]) return true; }
  return false;
}
var AL = 'abcdefghijklmnopqrstuvwxyz';
function edits1(w){
  var out = [], i, j;
  for(i = 0; i < w.length; i++) out.push(w.slice(0, i) + w.slice(i + 1));
  for(i = 0; i < w.length - 1; i++) out.push(w.slice(0, i) + w.charAt(i + 1) + w.charAt(i) + w.slice(i + 2));
  for(i = 0; i < w.length; i++) for(j = 0; j < 26; j++) out.push(w.slice(0, i) + AL.charAt(j) + w.slice(i + 1));
  for(i = 0; i <= w.length; i++) for(j = 0; j < 26; j++) out.push(w.slice(0, i) + AL.charAt(j) + w.slice(i));
  return out;
}
function dialectNorm(x){ return x.replace(/ou/g, 'o').replace(/z/g, 's').replace(/ll/g, 'l').replace(/ae/g, 'e').replace(/re\b/g, 'er').replace(/ph/g, 'f'); }
var SPELL_SKIP = SET('wifi youtube tiktok facebook google zalo vietnam smartphone smartphones online offline internet email blog app apps website websites login logout wellbeing gonna wanna'); 
function spellAuto(raw, push, seenWords){
  if(!dictInit()) return;
  var rr = String(raw), re = /(^|[^A-Za-z'’-])([A-Za-z]{6,16})(?![A-Za-z'’-])/g, m, guard = 0;
  while((m = re.exec(rr)) && guard++ < 400){
    var orig = m[2], w = orig.toLowerCase(); if(SPELL_SKIP[w] || SPELL[w] || seenWords[w]) continue;
    if(orig.charAt(0) !== orig.charAt(0).toLowerCase() && m.index > 0 && !/[.!?]\s*$/.test(rr.slice(0, m.index + m[1].length))) continue; // tên riêng giữa câu
    if(orig === orig.toUpperCase()) continue;
    if(VALID[w] || known(w)) continue;
    var best = null, cand = edits1(w), i;
    for(i = 0; i < cand.length; i++){ var c = cand[i]; if(c.length < 5) continue; if(DICT[c]){ if(best === null || DRANK[c] < DRANK[best]) best = c; } }
    if(best === null){ // dạng biến đổi: thử sửa phần gốc (vd informtions)
      for(i = 0; i < STEMS.length && best === null; i++){ var sf = STEMS[i][0]; if(w.length > sf.length + 5 && w.slice(-sf.length) === sf){ var stem = w.slice(0, -sf.length), cs = edits1(stem); for(var k = 0; k < cs.length; k++){ if(cs[k].length >= 5 && DICT[cs[k] + STEMS[i][1]]){ best = cs[k] + sf; break; } } } }
    }
    if(!best) continue;
    if(dialectNorm(best) === dialectNorm(w) || best.charAt(0) !== w.charAt(0) && w.length < 7) continue;
    seenWords[w] = 1;
    push({ t: [17], m: 'Sai chính tả: "' + orig + '" → "' + best + '".', p: 2, f: orig, id: 'spell_auto', x: best });
  }
}

/* ===== 13. thiếu mạo từ trước cụm danh từ ghép / đồ vật số ít (on radar screen, establish synoptic chart) ===== */
var HEAD_EQ = 'screen|chart|map|diagram|forecast|station|tower|machine|tank|belt|tube|pipe|chamber|bureau|office|building|factory|device|sensor|camera|dish|antenna|balloon|ship|plane|truck|model|report|oven|kiln|furnace|roller|crusher|mixer|cutter|conveyor|computer|server|monitor|display|network|database|system|program|programme|telescope|thermometer|barometer|gauge|detector|transmitter|receiver|signal|graph|table|plan|diagram|layout';
var NOT_MOD = SET('the a an this that these those my your his her its our their each every some any many much no one two three four five six seven eight nine ten all both another other such what which whose several few more most less least same own first last next final main only another via per');
var VERB_MAKE = 'establish|draw|create|produce|prepare|compile|build|construct|generate|issue|plot|install|launch|design|develop|publish|operate';
var DET_NEED = '(?!(?:the|a|an|this|that|these|those|my|your|his|her|its|our|their|each|every|some|any|no|another|one|two|three|its|such)\\b)';
IR('art_comp_prep', 3, '\\b(on|in|at|by|from|into|to|onto|through|using|with|via|inside|within|near|behind|above|below|under) ' + DET_NEED + '((?:[a-z]{3,}-)?[a-z]{3,}) (' + HEAD_EQ + ')\\b' + LA_NP,
  function(m){ var art = /^[aeiou]/.test(m[2]) ? 'an' : 'a'; return 'Thiếu mạo từ: "' + m[2] + ' ' + m[3] + '" là danh từ đếm được SỐ ÍT → cần "the" (đã xác định) hoặc "' + art + '" (nhắc lần đầu): "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' the ' + m[2] + ' ' + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ' the ' + m[2] + ' ' + m[3]; },
    skip: function(m){ var mod = m[2]; if(NOT_MOD[mod] || /s$/.test(mod) && !/(ss|us|is)$/.test(mod) || /(ing|ed|ly)$/.test(mod) && /^(by|using)$/.test(m[1]) && false) return true; if(/^(computer|data|information|science|studies|mass|social|public|social)$/.test(mod) && m[3] === 'system' || mod === 'computer' && /^(science|program|programme|system|network|screen)$/.test(m[3]) && false) return true; if(mod === m[3]) return true; if(/^(real|full|half|good|bad|great|more|less|much|very|so|too|how|what|that|than|then|also|just|even|still|only|both|either|neither|not|its|it)$/.test(mod)) return true; return false; } });
IR('art_comp_verb', 3, '\\b(' + VERB_MAKE + ')(?:s|d|ed|ing)? ' + DET_NEED + '((?:[a-z]{3,}-)?[a-z]{3,} )?(chart|map|diagram|forecast|model|report|graph|table|plan|device|sensor|camera|machine|system|program|programme|network|database|layout|screen|station|tower)\\b' + LA_NP,
  function(m){ var w = (m[2] || '').trim(), art = /^[aeiou]/.test(w || m[3]) ? 'an' : 'a'; return 'Thiếu mạo từ: "' + (w ? w + ' ' : '') + m[3] + '" là danh từ đếm được SỐ ÍT → "' + art + ' ' + (w ? w + ' ' : '') + m[3] + '" (hoặc "the …" nếu đã xác định).'; },
  { f: function(m){ return m[1] + ' ' + (m[2] || '') + m[3]; }, x: function(m){ var w = (m[2] || '').trim(), art = /^[aeiou]/.test(w || m[3]) ? 'an' : 'a'; return m[1] + ' ' + art + ' ' + (w ? w + ' ' : '') + m[3]; },
    skip: function(m){ var w = (m[2] || '').trim(); return !!w && (NOT_MOD[w] || /s$/.test(w) && !/(ss|us|is)$/.test(w) || /^(and|or|but|also|then|new|more|the)$/.test(w)); } });

/* ===== 14. lỗi từ bài body Task 2 "public transportation" (30/11) ===== */
var LESS_ADJ = SET('personal private public big small large new old modern different various other important unnecessary extra plastic harmful polluting electric physical social local private green young foreign');
IR('less_plural_any', 4, '\\bless ((?:[a-z]+ )?)([a-z]{3,}s)\\b(?! (?:than|of)\\b)',
  function(m){ return '"less" chỉ đi với danh từ KHÔNG đếm được. "' + m[2] + '" đếm được số nhiều → dùng "fewer": "less ' + m[1] + m[2] + '" → "fewer ' + m[1] + m[2] + '".'; },
  { f: function(m){ return 'less ' + m[1] + m[2]; }, x: function(m){ return 'fewer ' + m[1] + m[2]; },
    skip: function(m){ var a = m[1].trim(), n = m[2]; if(NOT_PL[n] || /(ss|us|is|ics)$/.test(n)) return true; if(a && !LESS_ADJ[a] && !/(al|ful|ive|ous|ed|ing)$/.test(a)) return true; if(/^(less|more|most|least)$/.test(a)) return true; return !(PLN[n] || PL_EXTRA.test(n) || /(ies|ves|ors|ers|ents|ions|ities|icles|ples|cles|tes|nes|des|kes|ges|bes)$/.test(n) || /^(people|children|vehicles|buses|cars|trucks|jobs|trees|cities|accidents|animals)$/.test(n)); } });
IR('lead_to_the_comp', 3, '\\b(leading to|lead to|leads to|led to|result in|results in|resulting in|resulted in|contribute to|contributes to) the ((?:[a-z]+er|more [a-z]+)(?: and (?:[a-z]+er|more [a-z]+))?) ([a-z]+)\\b',
  function(m){ return 'Nói chung chung về kết quả thì không dùng "the" trước tính từ so sánh + danh từ: "' + m[1] + ' the ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" (hoặc "a ' + m[2].split(' and ')[0] + ' ' + m[3] + '").'; },
  { f: function(m){ return m[1] + ' the ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; },
    skip: function(m){ return /^(other|another|further|together|whether|either|neither|rather|never|ever|however|after|before|under|over|inner|outer|upper|lower|later|water|paper|number|order|power|answer|computer|teacher|member|user|driver|worker|farmer|leader|manager|owner|player|reader|writer|singer|dancer|partner|centre|center|river|summer|winter|border|letter|matter|manner|career|offer|barrier|trigger|danger|stranger|corner|master|monster|silver|finger|hunger|anger|bother|brother|mother|father|sister|daughter|cover|server|trader|buyer|seller|supplier|producer|consumer|customer|researcher)$/.test(m[2].split(' ')[0]); } });
IR('clearer_air', 17, '\\b(clearer|clear) (atmosphere|air|environment|city|cities|streets?)\\b',
  function(m){ return 'Không khí/môi trường sạch dùng "cleaner / fresher", không dùng "clearer" ("clearer" = rõ ràng hơn): "' + m[0] + '" → "cleaner ' + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return (m[1] === 'clearer' ? 'cleaner ' : 'clean ') + m[2]; }, skip: function(m, c){ return /(cleaner|clean|fresher|fresh) (and|or) $/.test(c.low.slice(Math.max(0, m.index - 14), m.index)); } });
IR('perfect_and_base', 6, '\\b(?:has|have|had) ([a-z]+(?:ed|en|ne|lt|ilt|ught|ade|ven|own|uilt|ound|oken|ung)) ((?:[a-z-]+ ){1,8}?)and (control|reduce|limit|improve|build|make|provide|develop|encourage|manage|expand|introduce|create|promote|use|invest|increase|decrease|cut|restrict|ban|tax|charge|offer|install|ensure|launch|implement|adopt|establish|apply|enforce|regulate|monitor|support|protect|prevent|solve|stop|keep|take|give|set|put|bring|reach|achieve|attract|train|educate|fund|run|operate|maintain|upgrade|replace|connect)\\b',
  function(m){ return 'Song song về thì: "has/have ' + m[1] + ' … and ' + m[3] + '" → hai động từ nối bằng "and" phải cùng dạng V3: "and ' + m[3] + '" → "and ' + toV3(m[3]) + '" (has built … and controlled …).'; },
  { f: function(m){ return 'and ' + m[3]; }, x: function(m){ return 'and ' + toV3(m[3]); },
    skip: function(m){ return /^(because|that|which|who|when|if|so|to)\b/.test(m[2]) || /\b(to|will|can|should|must|may|might)\s/.test(m[2]); } });
function toV3(w){ var irr = { build: 'built', make: 'made', take: 'taken', give: 'given', set: 'set', put: 'put', bring: 'brought', keep: 'kept', run: 'run', cut: 'cut', ban: 'banned', stop: 'stopped', control: 'controlled', plan: 'planned', 'use': 'used' }; if(irr[w]) return irr[w]; if(/e$/.test(w)) return w + 'd'; if(/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied'; if(/^(ban|stop|plan|control|permit|submit|commit|refer|prefer)$/.test(w)) return w + w.slice(-1) + 'ed'; return w + 'ed'; }
IR('amount_of_pl', 2, '\\b(amount of|amounts of) (?:(?:[a-z]+ )?)(' + Object.keys(PLN).join('|') + '|people|children|vehicles|buses|trains|cars|motorbikes|bikes|bicycles)\\b',
  function(m){ return '"amount of" dùng với danh từ KHÔNG đếm được. "' + m[2] + '" đếm được số nhiều → dùng "number of": "' + m[0] + '" → "number of ' + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[0].replace(/amounts? of/, 'number of'); }, skip: function(m){ return /^(drinks|goods|products|supplies|sweets|snacks|clothes|savings|funds|resources|materials|chemicals|nutrients|emissions|gases)$/.test(m[2]); } });
IR('number_of_unc', 2, '\\b(number of|numbers of) (?:(?:[a-z]+ )?)(water|money|traffic|pollution|information|food|time|equipment|furniture|advice|homework|knowledge|rubbish|waste|energy|electricity|air|damage|research|noise|congestion|trash|garbage|oil|fuel|rain|work|luggage)\\b',
  function(m){ return '"number of" dùng với danh từ ĐẾM ĐƯỢC số nhiều. "' + m[2] + '" không đếm được → dùng "amount of": "' + m[0] + '" → "amount of ' + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[0].replace(/numbers? of/, 'amount of'); } });

/* ===== 15. many / much / few / little + danh từ đếm được / không đếm được (30/11) ===== */
var FW_NEXT = SET('is are was were am be been being have has had do does did can could will would shall should may might must and or but to in on at for with from by as that which who whom whose when while where because if than so of into onto through about over under after before during since until there here not no never also just only still even already really very too more most less much many often always usually sometimes rarely seldom nowadays today now then thus therefore however moreover');
function nextTok2(c, m){ var r = c.low.slice(m.index + m[0].length).match(/^\s*([,.;:!?)]|[a-z\']+|$)/); return r ? r[1] : ''; }
var VB_NEXT = SET('fail pass attend lose win choose pick refuse prefer enjoy suffer face struggle spend pay earn get use take make give go come see watch want need like love hate think believe know feel say tell ask answer buy sell eat drink live work study learn teach play read write drive ride travel leave stay move live die grow rise fall drop increase decrease decline cause harm affect help lead show prefer agree disagree complain worry suffer become remain keep let start begin stop finish try fix break damage pollute waste save protect reduce improve produce create build join apply expect hope plan decide tend rely depend gain lack carry bring send receive pursue graduate quit drop');
function nextOk(c, m){ var w = nextTok2(c, m); if(w === '' || /^[,.;:!?)]$/.test(w)) return true; if(FW_NEXT[w] || VB_NEXT[w]) return true; return isBase(w); }
var UNC_N = 'harm|damage|pollution|traffic|money|information|education|advice|equipment|knowledge|evidence|research|homework|progress|furniture|luggage|rubbish|garbage|noise|stress|pressure|crime|violence|waste|food|water|air|oil|fuel|electricity|energy|space|land|weather|music|health|happiness|freedom|employment|unemployment|poverty|congestion|smoke|plastic|rain|sugar|salt|fat|bread|rice|milk|coffee|tea|cash|wealth|jewellery|clothing|accommodation|machinery|software|feedback|access|entertainment|news|internet|attention|fun|sleep|exercise|trouble|support|help|confidence|motivation|patience|experience|work|sunlight|heat|waste|competition|inflation|corruption|discrimination|bullying|cheating';
IR('many_unc', 4, '\\b(many|a few|few|several|these|those|numerous|various|too many|so many|how many) (' + UNC_N + ')\\b(?!\\s*(?:s\\b))',
  function(m){ return '"' + m[2] + '" là danh từ KHÔNG đếm được → không dùng "' + m[1] + '". Dùng "' + (/few/.test(m[1]) ? (/^a few/.test(m[1]) ? 'a little' : 'little') : /^(too|so|how) many$/.test(m[1]) ? m[1].replace('many', 'much') : 'much / a lot of') + '": "' + m[1] + ' ' + m[2] + '" → "' + (/few/.test(m[1]) ? (/^a few/.test(m[1]) ? 'a little ' : 'little ') : /^(too|so|how) many$/.test(m[1]) ? m[1].replace('many', 'much') + ' ' : 'much ') + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return (/few/.test(m[1]) ? (/^a few/.test(m[1]) ? 'a little' : 'little') : /^(too|so|how) many$/.test(m[1]) ? m[1].replace('many', 'much') : 'much') + ' ' + m[2]; },
    skip: function(m, c){ var w = nextTok2(c, m); return !nextOk(c, m) && !(w && /^[a-z]+$/.test(w) && /(ed|ing|s)$/.test(w) && false); } });
var PL_COMMON = '(?:people|children|vehicles|buses|trains|cars|trucks|motorbikes|bikes|bicycles|jobs|students|teachers|friends|problems|reasons|ways|things|ideas|animals|trees|factories|accidents|cities|countries|families|workers|books|phones|bags|bottles|products|hours|days|years|times|chances|choices|options|skills|lessons|exams|tests|games|videos|websites|apps|devices|machines|stations|roads|routes|buildings|houses|shops|stores|restaurants|tourists|visitors|users|customers|patients|doctors|drivers|passengers|residents|citizens|workers|employees)';
IR('much_pl', 4, '\\b(much|so much|too much|how much|very much) ((?:[a-z]+ )?)(' + PL_COMMON + '|' + Object.keys(PLN).join('|') + ')\\b',
  function(m){ var base = m[1].replace('much', 'many'); return '"much" chỉ đi với danh từ KHÔNG đếm được. "' + m[3] + '" đếm được số nhiều → dùng "' + base + '": "' + m[1] + ' ' + m[2] + m[3] + '" → "' + base + ' ' + m[2] + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1].replace('much', 'many') + ' ' + m[2] + m[3]; },
    skip: function(m){ var a = m[2].trim(); if(a && (/^(more|less|better|worse|fewer|of|than|as|the|a|an|this|that|these|those|my|your|his|her|its|our|their)$/.test(a))) return true; if(a && !LESS_ADJ[a] && !/(al|ful|ive|ous|ed|ing|ic|y)$/.test(a)) return true; return false; } });
var SG_FEW = Object.keys(NS).filter(function(w){ return !/^(way|thing)$/.test(w); }).concat(['time', 'person', 'hour', 'day', 'year', 'week', 'month', 'kid', 'adult', 'chance', 'place', 'friend']).join('|');
IR('many_sg', 4, '\\b(many|several|numerous|various|a few|few|both|too many|so many|how many|a large number of|a number of|hundreds of|thousands of|millions of) ((?:[a-z]+ )?)(' + SG_FEW + ')\\b(?!s\\b)',
  function(m, c){ var n = m[3]; var t = n === 'time' ? (/^(how|too|so) many$/.test(m[1]) && /^(do|does|did|will|would|can|should|have|has|is|are|you|we|they|people|students)$/.test(nextTok2(c, m)) ? 'Nói về LƯỢNG thời gian (thời gian nói chung, không đếm được) → dùng "much": "' + m[1] + ' time" → "' + m[1].replace('many', 'much') + ' time". (Chỉ dùng "many times" khi nói SỐ LẦN.)' : 'Nếu nói "nhiều lần" → "many times"; nếu nói "nhiều thời gian" → "much time" / "a lot of time".') : '"' + m[1] + '" đi với danh từ đếm được SỐ NHIỀU: "' + n + '" → "' + plural(n) + '".'; return t; },
  { f: function(m){ return m[0]; }, x: function(m, c){ return m[3] === 'time' ? (/^(how|too|so) many$/.test(m[1]) && /^(do|does|did|will|would|can|should|have|has|is|are|you|we|they|people|students)$/.test(nextTok2(c, m)) ? m[1].replace('many', 'much') + ' ' + m[2] + 'time' : m[1] + ' ' + m[2] + 'times') : m[1] + ' ' + m[2] + plural(m[3]); },
    skip: function(m, c){ var a = m[2].trim(); if(a && !LESS_ADJ[a] && !ADJ_NP[a] && !/(al|ful|ive|ous|ed|ing|ic)$/.test(a)) return true; if(/^(hundreds|thousands|millions|a number)/.test(m[1]) && !a && false) return true; if(/^(both)$/.test(m[1]) && !a && false) return true; if(m[3] === 'time' && /^(a|the)$/.test(a)) return true; if(m[1] === 'both' && nextTok2(c, m) === 'and') return true; return !nextOk(c, m); } });
IR('much_more_pl', 4, '\\bmuch (more|fewer|less) (' + PL_COMMON + ')\\b',
  function(m){ return '"much more" chỉ đi với danh từ KHÔNG đếm được. "' + m[2] + '" đếm được số nhiều → "many more ' + m[2] + '" (hoặc "far more ' + m[2] + '").'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] === 'more' ? 'many more ' + m[2] : 'many ' + m[1] + ' ' + m[2]; }, skip: function(m){ return m[1] !== 'more'; } });
IR('little_pl', 4, '\\b(little|a little) ((?:[a-z]+ )?)(' + PL_COMMON + ')\\b',
  function(m){ return '"' + m[1] + '" chỉ đi với danh từ KHÔNG đếm được. "' + m[3] + '" đếm được số nhiều → dùng "' + (m[1] === 'little' ? 'few' : 'a few') + '": "' + m[0] + '" → "' + (m[1] === 'little' ? 'few ' : 'a few ') + m[2] + m[3] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return (m[1] === 'little' ? 'few ' : 'a few ') + m[2] + m[3]; }, skip: function(m){ var a = m[2].trim(); return !!a && !LESS_ADJ[a] && !/(al|ful|ive|ous|ed|ing|ic)$/.test(a); } });

/* ===== 16. luật bổ sung từ bộ tình huống thực tế (IELTS Task 1/2, lỗi người Việt hay mắc) ===== */
var AUXW = SET('is are was were am be been being can could will would shall should may might must do does did has have had not');
var V_EXTRA = SET('receive provide require improve reduce increase decrease encourage affect cause create produce develop prevent protect support suggest recommend consider continue depend rely believe think want need like prefer enjoy avoid pollute damage harm save waste spend use make take give get find know see feel bring send choose lose help allow enable force persuade advise invite urge permit remind motivate inspire teach ask tell expect show play work live travel study learn buy sell eat drink drive walk run stay leave start stop begin finish try move change grow reach remain become seem appear happen exist achieve access share connect communicate contribute depend focus participate result lead cost keep hold carry wear fill pay earn borrow lend rent own offer apply compare contain include involve limit maintain manage operate order organise organize pass pick plan prepare present press promote publish raise remove repair replace report respond review run serve set settle solve sort spread suffer supply target test train treat trust turn visit wait watch win write ban cut put let hit read lack invest benefit decompose fail argue contain limit die decay break build burn catch check clean close collect compete complete concern control cover damage deal decide deliver destroy develop disappear discuss earn emit ensure enter escape expand explain face fight fix follow gain generate grow handle hurt identify influence inform join kill lift lower lie mean meet mention note notice obtain occur open pay perform pollute predict produce promise provide purchase push put recover reflect refuse relate release reply represent resolve restrict return rise sell shape shift sleep spread start store struggle succeed suit supply survive switch tend throw tie touch trade transport trouble understand upset value vary violate waste wish worry yield');
function V_ok(w){ return !!(VERB_SET[w] || V_EXTRA[w] || isBase(w)); }
function fin3(w){ return /s$/.test(w) && !/(ss|us|is)$/.test(w) && !NOUNISH_S[w] && V_ok(third2base(w)); }
function ingBase(w){ var st = w.replace(/ing$/, ''); var c = [st, st + 'e']; if(/(.)\1$/.test(st)) c.unshift(st.slice(0, -1)); if(/i$/.test(st)) c.push(st.slice(0, -1) + 'y'); for(var i = 0; i < c.length; i++) if(isBase(c[i])) return c[i]; return c[0]; }
function sentOf(c){ return before(c).split(/[.!?]/).pop(); }
function wc(t){ return t.trim() ? t.trim().split(/\s+/).length : 0; }
var ADV_OF = { convenient: 'conveniently', efficient: 'efficiently', effective: 'effectively', easy: 'easily', quick: 'quickly', safe: 'safely', careful: 'carefully', clear: 'clearly', common: 'commonly', frequent: 'frequently', rapid: 'rapidly', smooth: 'smoothly', comfortable: 'comfortably', simple: 'simply', serious: 'seriously', fluent: 'fluently', real: 'really', serious: 'seriously', successful: 'successfully', significant: 'significantly', obvious: 'obviously', proper: 'properly' };
var ADJ_OF_N = { convenience: 'convenient', danger: 'dangerous', difficulty: 'difficult', importance: 'important', necessity: 'necessary', efficiency: 'efficient', effectiveness: 'effective', safety: 'safe', ease: 'easy', comfort: 'comfortable', usefulness: 'useful', popularity: 'popular', strength: 'strong', health: 'healthy', happiness: 'happy', success: 'successful', reliability: 'reliable', accessibility: 'accessible', beauty: 'beautiful', benefit: 'beneficial', harm: 'harmful', cost: 'costly' };
var PAST_IRR = 'went|saw|took|made|gave|got|came|ate|wrote|knew|thought|told|found|had|began|became|bought|brought|felt|kept|left|lost|met|paid|ran|said|sold|sent|spent|stood|taught|understood|wore|won|drove|chose|spoke|broke|did|built|drew|forgot|grew|heard|held|led|rose|sat|slept|swam|threw|woke';
var PAST_BASE = { went: 'go', saw: 'see', took: 'take', made: 'make', gave: 'give', got: 'get', came: 'come', ate: 'eat', wrote: 'write', knew: 'know', thought: 'think', told: 'tell', found: 'find', had: 'have', began: 'begin', became: 'become', bought: 'buy', brought: 'bring', felt: 'feel', kept: 'keep', left: 'leave', lost: 'lose', met: 'meet', paid: 'pay', ran: 'run', said: 'say', sold: 'sell', sent: 'send', spent: 'spend', stood: 'stand', taught: 'teach', understood: 'understand', wore: 'wear', won: 'win', drove: 'drive', chose: 'choose', spoke: 'speak', broke: 'break', did: 'do', built: 'build', drew: 'draw', forgot: 'forget', grew: 'grow', heard: 'hear', held: 'hold', led: 'lead', rose: 'rise', sat: 'sit', slept: 'sleep', swam: 'swim', threw: 'throw', woke: 'wake' };
function pastToBase(w){ return PAST_BASE[w] || w.replace(/ied$/, 'y').replace(/ed$/, ''); }

// do/did + động từ quá khứ BẤT QUY TẮC
IR('did_not_pst', 6, "\\b(did not|didn't|do not|don't|does not|doesn't) (" + PAST_IRR + ")\\b",
  function(m){ var b = PAST_BASE[m[2]] || m[2]; return 'Sau "' + m[1] + '" dùng V nguyên mẫu (không chia quá khứ): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + b + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + (PAST_BASE[m[2]] || m[2]); },
    skip: function(m, c){ return false; } });
// he/she/it/singular + don't
IR('dont_3rd', 5, "\\b(he|she|it|[a-z]+ (?:student|government|child|person|teacher|city|country|company|man|woman|parent)) (don't|do not)\\b",
  function(m){ return 'Chủ ngữ số ít "' + m[1] + '" → dùng "' + (m[3] === "don't" ? "doesn't" : 'does not') + '", không dùng "' + m[3] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + (m[3] === "don't" ? "doesn't" : 'does not'); } });
// gerund subject + động từ số nhiều (studying abroad provide …)
IR('gerund_subj_pl', 5, "(?:^|[,;] |\\bthat |\\bbecause |\\band |\\bbut |\\bwhile |\\bif )((?:studying|learning|using|living|working|traveling|travelling|reading|eating|exercising|spending|driving|taking|speaking|watching|playing|having|owning|attending|going|doing|growing|building|reducing|increasing|protecting|investing|wasting|buying|sharing|relying) (?:[a-z]+ ){0,3}?)(provide|help|make|allow|enable|cause|lead|require|give|improve|reduce|increase|affect|encourage|create|offer|bring|become|are|have|were|do|save|cost|keep|protect|produce|prevent|harm|damage|take|need|involve|mean|result|contribute|play|show|seem)\\b(?= (?:the|a|an|more|less|many|much|some|any|all|people|students|them|us|it|children|their|its|our|his|her|to|in|on|for|from|opportunities|benefits|difficult|easier|very|serious|big|great|good|bad|huge|important|available|popular|common|expensive|cheap|helpful|useful|essential|necessary)\\b)",
  function(m){ var v = m[2], t = { are: 'is', have: 'has', were: 'was', 'do': 'does' }[v] || base2third(v); return 'Chủ ngữ là cụm V-ing → luôn là chủ ngữ SỐ ÍT → động từ thêm -s: "' + v + '" → "' + t + '".'; },
  { f: function(m){ return m[2]; }, x: function(m){ return { are: 'is', have: 'has', were: 'was', 'do': 'does' }[m[2]] || base2third(m[2]); },
    skip: function(m){ var g = m[1].trim().split(' '); return g.length < 2 || /\b(of|and|or|to|that|which|who|is|are|can|will|may|should|must|has|have|they|we|people|students|children|parents|teachers|workers|many|some|these|those|more|their)\b/.test(g.slice(1).join(' ')) && !/^(foreign|new|their|public|other|different|abroad|online|regularly|often|every|a|an|the)$/.test(g[1]); } });
// danh từ đếm được SỐ ÍT thiếu -s sau lượng từ / different
var CNT_SG = 'bridge|library|hospital|park|tree|house|shop|store|market|office|bank|restaurant|hotel|museum|station|airport|apartment|bike|bicycle|train|truck|plane|ship|boat|book|story|website|app|game|film|movie|library|degree|student|country|culture|person|child|teacher|parent|worker|city|company|factory|school|friend|problem|solution|job|idea|reason|way|method|skill|habit|day|year|tradition|language|community|vehicle|car|bus|road|product|service|program|programme|course|subject|exam|animal|plant|building|family|farm|farmer|doctor|patient|customer|employee|citizen|society|nation|region|area|place|event|activity|opportunity|advantage|disadvantage|benefit|effect|result|factor|issue|measure|policy|law|rule|change|difference|aspect|type|kind|form|example|case|point|opinion|view|trend|figure|item|machine|device|tool|step|stage|part|section|group|member|friend|neighbour|neighbor|colleague|competitor|visitor|tourist|resident|driver|passenger';
IR('some_sg', 4, "\\b(some|most|all|these|those|two|three|four|five|six|seven|eight|nine|ten|numerous|multiple|other|different|various|several) ((?:[a-z]+ )?)(" + CNT_SG + ")\\b(?!s\\b|'|-)",
  function(m){ var n = m[3]; return '"' + m[1] + '" đi với danh từ đếm được SỐ NHIỀU: "' + n + '" → "' + plural(n) + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + plural(m[3]); },
    skip: function(m, c){ var a = m[2].trim(); if(a && !LESS_ADJ[a] && !ADJ_NP[a] && !/(al|ful|ive|ous|ed|ing|ic|er|est|ish)$/.test(a)) return true; if(/^(most|all)$/.test(m[1]) && a) return true; var b = before(c).trim().split(/\s+/).pop() || ''; if(m[1] === 'different' || m[1] === 'other') { if(/^(a|an|the|one|each|every|this|that|another|any|no|its|his|her|their|our|my|your|of|any|what|which|whose)$/.test(b)) return true; if(m[1] === 'other' && /^(the|an?|one|each|every|no|any)$/.test(b)) return true; } if(m[1] === 'all' && /^(of|and)$/.test(nextTok2(c, m))) return true; if(/^(most|all)$/.test(m[1]) && /(^|\s)(day|year|time|week)$/.test(m[3])) return true; if(m[1] === 'some' && /^(day|time|way|extent|reason|point|place|stage|form|kind|sort|degree|year|month|week|hour)$/.test(m[3])) return true; var nx = nextTok2(c, m); if(nx && !/^[,.;:!?)]$/.test(nx) && !FW_NEXT[nx] && !VB_NEXT[nx] && !isBase(nx) && !/^(also|often|usually|always|never|still|only|just|may|might|can|could|would|should|will|tend|find|think|believe|prefer|like|want|need|have|has|is|are|was|were|do|does|did|of|in|on|at|for|with|from|to|by|who|which|that|and|or|but|than|as)$/.test(nx)) return true; return false; } });
// bare singular countable subject ở đầu câu (Government should / policy may)
IR('bare_subj', 3, "(?:^|[.!?] |, )(?:(?:however|moreover|therefore|furthermore|also|thus|firstly|secondly|finally|besides|overall|first|second|third|next|then),? )?(government|policy|school|teacher|company|city|country|community|solution|problem) (?=(?:should|must|can|may|might|could|will|would|needs|need|has|have|is|are|does|do|plays|play|provides|provide)\\b)",
  function(m){ var n = m[1]; return 'Danh từ đếm được số ít "' + n + '" làm chủ ngữ cần mạo từ/từ hạn định: "the ' + n + '" (nói về cái cụ thể) hoặc "' + plural(n) + '" (nói chung).'; },
  { f: function(m){ return m[1]; }, x: function(m){ return 'the ' + m[1]; }, skip: function(m, c){ return false; } });
// protect/pollute … environment thiếu the
IR('verb_the_env', 3, "\\b(protect|pollute|damage|harm|save|improve|destroy|preserve|clean|affect|benefit|help|protecting|polluting|damaging|harming|saving|improving|destroying|preserving|cleaning|affecting|benefiting|helping) (environment|atmosphere|ocean|sea|climate)\\b(?! (?:friendly|protection|agency|damage|pollution))",
  function(m){ return '"' + m[2] + '" (môi trường chung của Trái Đất) cần mạo từ "the": "' + m[1] + ' the ' + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' the ' + m[2]; } });
// danh từ KHÔNG đếm được (vật liệu) + are/were trong quy trình
IR('mass_pl_verb', 5, "\\b(clay|sand|water|steel|cement|glass|paper|wood|rubber|plastic|oil|flour|sugar|milk|juice|fuel|gravel|soil|metal|mud|concrete|coal|iron|cotton|wool|copper|salt|rice|wheat|ink|dough|paste|pulp|liquid|waste|rubbish|smoke|steam|heat|electricity|energy|stone|limestone|lime|sawdust|grain|cocoa|coffee|tea) (are|were)\\b",
  function(m){ return '"' + m[1] + '" là danh từ KHÔNG đếm được → động từ số ít: "' + m[2] + '" → "' + (m[2] === 'are' ? 'is' : 'was') + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + (m[2] === 'are' ? 'is' : 'was'); }, skip: function(m, c){ return /\b(and|or|with|both|between|of)\s*$/.test(before(c).trim()); } });
// Quy trình: danh từ số nhiều + then + V (thiếu are … -ed)
RP('pv_then_base', 12, "\\b((?:the |these )?(?:materials|products|bricks|parts|items|goods|boxes|pieces|components|ingredients|logs|sheets|bottles|cans|beans|leaves|fruits|plants|tiles|grains|seeds|bags|packages|trays|blocks|plates|eggs|nuts|pellets|crystals)) then (" + PVB.replace(/\|/g, '|') + "|transport|ship|send|carry|collect|crush|grind|melt|fill|pour|store|wash|sort|dry|press|bake|fire|cut|mix|heat|cool|move|take|pack|package|deliver|place)\\b",
  function(m){ var v = m[2]; var pp = PV3[v] || (/e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed'); return 'Quy trình mô tả bằng BỊ ĐỘNG (be + V3): "' + m[0] + '" → "' + m[1] + ' are then ' + pp + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ var v = m[2]; var pp = PV3[v] || (/e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed'); return m[1] + ' are then ' + pp; } });
// avoid/finish… + to V
IR('avoid_to', 16, "\\b(avoid|avoids|avoided|finish|finished|mind|practise|practice|risk|miss|imagine|postpone|delay|quit|keep on|give up|can't help|cannot help|enjoy|enjoys|enjoyed) to ([a-z]+)\\b",
  function(m){ var b = m[2]; return 'Sau "' + m[1] + '" dùng V-ing (không dùng to V): "' + m[1] + ' to ' + b + '" → "' + m[1] + ' ' + ing(b) + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + ing(m[2]); }, skip: function(m, c){ return /^(stop)$/.test(m[1]) || /^(quit|stop|enjoy|enjoys|enjoyed)$/.test(m[1]) && false; } });
// encourage/allow … + object + V-ing → to V
IR('enc_obj_ing', 16, "\\b(encourage|encourages|encouraged|allow|allows|allowed|enable|enables|enabled|force|forces|forced|persuade|persuades|persuaded|advise|advises|advised|invite|invited|require|requires|required|urge|urged|permit|permits|permitted|remind|reminded|motivate|motivates|inspire|inspires|oblige|compel|empower|teach|teaches|taught|ask|asks|asked|tell|tells|told|expect|expects|expected|want|wants|wanted|cause|causes|caused) (people|students|citizens|children|them|us|him|her|everyone|employees|workers|residents|drivers|users|customers|parents|teenagers|youngsters|individuals|families|consumers|farmers|pupils|learners|others|companies|schools|governments|employers|patients|passengers|adults|kids|teachers|citizens|society|residents|tourists|visitors|me|you) ([a-z]+ing)\\b",
  function(m){ var b = ingBase(m[3]); return 'Cấu trúc "' + m[1] + ' + tân ngữ + to V": "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' ' + m[2] + ' to ' + b + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + ' to ' + ingBase(m[3]); }, skip: function(m){ return /^(during|being|including|according|following|existing|growing|increasing|decreasing|rising|falling|remaining|developing|improving|changing|working|living|training|building|housing|spending|boarding|marketing)$/.test(m[3]) && !/^(working|living|spending|training)$/.test(m[3]) || /^(want|wants|wanted)$/.test(m[1]) && false || /^(teach|teaches|taught|ask|asks|asked|tell|tells|told)$/.test(m[1]) && /^(them|us|him|her|me|you)$/.test(m[2]) && false; } });
// prevent/stop … + object + to V → from V-ing
IR('prevent_to', 14, "\\b(prevent|prevents|prevented|stop|stops|stopped|discourage|discourages|discouraged|prohibit|prohibits|ban|bans|banned|keep|keeps|kept|protect|protects) ((?:the |these |those |many |some |all |most )?[a-z]+) to ([a-z]+)\\b",
  function(m){ return 'Cấu trúc "' + m[1] + ' + tân ngữ + from + V-ing": "' + m[1] + ' ' + m[2] + ' to ' + m[3] + '" → "' + m[1] + ' ' + m[2] + ' from ' + ing(m[3]) + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + ' from ' + ing(m[3]); }, skip: function(m, c){ return /^(to|and|or|in|on|of|at|by)$/.test(m[2]) || !V_ok(m[3]); } });
// mệnh đề phụ (because/although…) đứng riêng, không có mệnh đề chính
IR('frag_subord', 9, "^(because|although|though|whereas) ((?:[a-z']+ ){3,16}?[a-z']+)\\.$",
  function(m){ return 'Câu chưa hoàn chỉnh (sentence fragment): mệnh đề phụ "' + m[1] + ' …" không thể đứng một mình. Nối vào câu trước (bỏ dấu chấm, không viết hoa) hoặc thêm mệnh đề chính.'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, skip: function(m){ if(/^because of\b/.test(m[0])) return true; var ws = m[2].split(' '); var n = 0; ws.forEach(function(w, i){ if(i && /^(to|a|an|the|my|our|their|his|her|its)$/.test(ws[i - 1])) return; if(AUXW[w] || isBase(w) || fin3(w) || PAST_BASE[w] || /(ed)$/.test(w) && w.length > 4) n++; }); return n >= 2 || /^(the|a|an)\s/.test(m[2]) && false; } });
// mệnh đề quan hệ đứng riêng ở đầu câu
IR('frag_which', 9, "^(which|whose) (?!one|of the two|is better|is more|is the|do you|would|did)([a-z']+ ){2,}[a-z']+\\.$",
  function(m){ return 'Câu chưa hoàn chỉnh: mệnh đề quan hệ "' + m[1] + ' …" không thể đứng thành câu riêng. Nối vào câu trước bằng dấu phẩy: "…, ' + m[1] + ' …".'; },
  { f: function(m){ return m[1]; } });
// câu kết thúc bằng liên từ
IR('frag_end_conj', 9, "\\b(because|although|whereas|unless|and|but|or|if|which|who|while)\\.$",
  function(m){ return 'Câu chưa hoàn chỉnh: kết thúc bằng liên từ "' + m[1] + '" mà không có mệnh đề đi sau. Thêm mệnh đề sau "' + m[1] + '" hoặc bỏ liên từ.'; },
  { f: function(m){ var i = m.index; return m[1]; }, skip: function(m, c){ return /\b(so|or|and)\s+(on|forth)$/.test(m[0]) || false; } });
// comma splice: mệnh đề độc lập + , + đại từ chủ ngữ + động từ
IR('comma_splice', 9, ", (it|this|that|they|these|those|he|she|we|there) (?:also |often |usually |always |never |can |may |will |must |should |could |would |still |even |just |only )*(is|are|was|were|has|have|had|makes?|helps?|allows?|gives?|provides?|causes?|leads?|brings?|creates?|means?|shows?|can|may|will|could|would|should|must|need|needs|become|becomes|increase|increases|improve|improves)\\b",
  function(m){ return 'Lỗi comma splice: hai mệnh đề độc lập không được nối chỉ bằng dấu phẩy. Dùng dấu chấm, hoặc thêm liên từ (and, but, so, because) / dấu chấm phẩy: "…, ' + m[1] + ' …".'; },
  { f: function(m){ return ', ' + m[1]; }, x: function(m){ return '. ' + m[1].charAt(0).toUpperCase() + m[1].slice(1); },
    skip: function(m, c){ var seg = sentOf(c).trim(); if(wc(seg) < 4) return true; if(SUBORD_START.test(seg) && !/,.*,/.test(seg + ',')) return true; if(/^(not only|neither|either|both|while|whereas|so|and|but|or|if|when|although|because|since|as|after|before|once|unless|even|in|on|at|by|for|with|to|during|despite|according|for example|for instance|in addition|as a result|first|second|third|finally|overall|over|within|from|throughout|between|since|until|across|among|under|through|against|into|around|about|per|like|as for|compared|in terms|in contrast|on the other hand|in conclusion|to conclude|to sum up|today|nowadays|recently|currently|generally|usually|typically|obviously|clearly|of course|indeed|in fact|in general|in particular|at the same time|at present|at first|by contrast|for this reason|due to|thanks to|instead|meanwhile|similarly|likewise|otherwise|besides|still|yet|then|next|later|afterwards|consequently|hence|thus|accordingly|namely|specifically|particularly|especially|every|each|many|some|most|all|few|several|both|one of|in the|on the|at the|for the|by the)\b/.test(seg)) return true; if(/\b(which|who|whose|whom|that|because|although|if|when|while|since|and|but|or|so|as)\s+[a-z']*\s*[a-z']*\s*$/.test(seg) && false) return true; var tail = seg.split(',').pop(); if(/\b(and|but|or|so|yet)\b/.test(tail) || /\b(which|who|that|where)\b/.test(tail) || /\b(because|although|though|while|whereas|if|when|since|unless|once|after|before|as soon as)\b/.test(seg)) return true; var hasV = seg.split(/\s+/).some(function(w){ return AUXW[w] || isBase(w) || fin3(w) || PAST_BASE[w] || /ed$/.test(w) && w.length > 4; }); return !hasV; } });
// comma splice kiểu ", these/this + N + V"
IR('comma_splice2', 9, ", (these|this|that|those) ([a-z]+) (is|are|was|were|can|will|may|have|has|helps?|makes?|allows?|provides?)\\b",
  function(m){ return 'Lỗi comma splice: "' + m[1] + ' ' + m[2] + ' …" là mệnh đề mới → không nối bằng dấu phẩy. Dùng "which" (", which …"), liên từ, hoặc tách thành hai câu.'; },
  { f: function(m){ return ', ' + m[1] + ' ' + m[2]; }, x: function(m){ return ', which ' + ({ is: 'is', are: 'are', was: 'was', were: 'were' }[m[3]] || m[3]); },
    skip: function(m, c){ var seg = sentOf(c).trim(); if(wc(seg) < 4) return true; if(/^(if|when|although|because|while|since|as|after|before|once|unless|whereas|though|in|on|at|by|for|with|to|during|despite|according|for example|for instance|in addition|as a result|first|second|finally|overall|moreover|however|therefore|furthermore|over|within|from|throughout|between|since|until|across|among|under|through|against|into|around|about|per|like|as for|compared|in terms|in contrast|on the other hand|in conclusion|to conclude|to sum up|today|nowadays|recently|currently|generally|usually|typically|obviously|clearly|of course|indeed|in fact|in general|in particular|at the same time|at present|at first|by contrast|for this reason|due to|thanks to|instead|meanwhile|similarly|likewise|otherwise|besides|still|yet|then|next|later|afterwards|consequently|hence|thus|accordingly|namely|specifically|particularly|especially|every|each|many|some|most|all|few|several|both|one of|in the|on the|at the|for the|by the)\b/.test(seg)) return true; var tail = seg.split(',').pop(); if(/\b(and|but|or|so|yet|which|who|that)\b/.test(tail)) return true; var hasV2 = seg.split(/\s+/).some(function(w){ return AUXW[w] || V_ok(w) || fin3(w) || PAST_BASE[w] || /ed$/.test(w) && w.length > 4; }); return !hasV2; } });
// V-ing đứng đầu câu làm "chủ ngữ" nhưng không có động từ chính
IR('missing_main_v', 9, "(?:^|[.!?] )((?:many|some|most|all|several|these|those|the|few|more|other)? ?(?:people|students|children|teachers|workers|parents|employees|young people|teenagers|drivers|companies|schools|countries|governments|users|customers|citizens)) ((?:using|doing|having|taking|playing|spending|learning|studying|working|living|going|making|getting|wasting|buying|watching|reading|travelling|traveling|driving|eating|relying|choosing|looking|trying|spending|finding|facing|choosing) [^.!?]{3,70})\\.",
  function(m){ return 'Câu thiếu động từ chính (chia thì): "' + m[1] + ' ' + m[2].split(' ')[0] + ' …" → V-ing không thể là động từ chính của câu. Dùng "are + V-ing" hoặc chia động từ: "' + m[1] + ' ' + (function(v){ return base2third(ingBase(v)).replace(/s$/, ''); })(m[2].split(' ')[0]) + ' …".'; },
  { f: function(m){ return m[1] + ' ' + m[2].split(' ')[0]; }, x: function(m){ return m[1] + ' ' + ingBase(m[2].split(' ')[0]); },
    skip: function(m, c){ var rest = m[2].split(' ').slice(1); var n = 0; if(/\b(often|usually|always|never|also|still|generally|typically|frequently|sometimes|rarely|even|just|already|now|really|only|not)\b/.test(rest.join(' '))) return true; rest.forEach(function(w, i){ if(i && /^(to|a|an|the|my|our|their|his|her|its|of|in|on|for|by|with|many|some|more|less|any|all)$/.test(rest[i - 1])) return; if(AUXW[w] && !/^(not|be|been|being)$/.test(w) || V_ok(w) && !/^(online|use|work|study|display|place|time|show|plan|face|post)$/.test(w) || fin3(w) || PAST_BASE[w] || /ed$/.test(w) && w.length > 4 && !/(ed)$/.test(rest[i - 1] || '')) n++; }); return n >= 1; } });
// because of + mệnh đề
IR('because_of_clause', 10, "\\bbecause of ((?:the |these |those |many |some |most |all |few |more )?[a-z]+) (are|is|was|were|have|has|do|does|can|will|may|must|should)\\b",
  function(m){ return '"because of" + DANH TỪ/CỤM DANH TỪ; trước một mệnh đề (S + V) dùng "because": "because of ' + m[1] + ' ' + m[2] + '" → "because ' + m[1] + ' ' + m[2] + '".'; },
  { f: function(m){ return 'because of ' + m[1] + ' ' + m[2]; }, x: function(m){ return 'because ' + m[1] + ' ' + m[2]; }, skip: function(m){ return /^(this|that|it|them|him|her|us|you|what|which|these|those)$/.test(m[1]) || /^(is|are|was|were)$/.test(m[2]) && /^(the|these|those|many|some|most|all|few|more)\s/.test(m[1]) === false && false; } });
// not only + V … but also + modal (song song)
IR('not_only_also_modal', 10, "\\bnot only (?!(?:should|can|could|will|would|do|does|did|is|are|was|were|has|have|had|must|may|might)\\b)((?:[a-z]+ ){1,8}?)but also (should|must|can|could|will|would|may|might|need to|has to|have to)\\b",
  function(m){ return 'Cấu trúc song song "not only … but also …": hai vế phải cùng dạng. Vế đầu là "' + m[1].trim() + '" (không có "' + m[2] + '") nên vế sau cũng bỏ "' + m[2] + '": "but also + V".'; },
  { f: function(m){ return 'but also ' + m[2]; }, x: function(m){ return 'but also' }, skip: function(m, c){ return /\b(should|must|can|could|will|would|may|might)\s*$/.test(before(c).trim()) === false && /\b(the government|people|students|they|we|it|he|she|governments|schools)$/.test(before(c).trim()) ; } });
// who/which + possessive thừa → whose
IR('who_their', 13, "\\b(who|whom|which) (their|his|her|its|my|our|your) ([a-z]+)\\b",
  function(m){ return 'Quan hệ sở hữu: "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → dùng "whose ' + m[3] + '" (whose thay cho cả đại từ quan hệ lẫn sở hữu).'; },
  { f: function(m){ return m[0]; }, x: function(m){ return 'whose ' + m[3]; } });
// that they apply for them (đại từ thừa)
IR('rel_resumptive', 13, "\\b(that|which|whom) (?:they|we|you|i|he|she|people|students|employees|workers|companies|governments) (?:[a-z]+ ){1,3}?(?:for|with|to|in|on|about|at|from|by|of) (them|it|him|her|us) (?=(?:are|is|were|was|can|will|may|often|usually|sometimes|have|has)\\b)",
  function(m){ return 'Đại từ quan hệ "' + m[1] + '" đã thay cho danh từ phía trước → KHÔNG lặp lại bằng đại từ "' + m[2] + '": bỏ "' + m[2] + '".'; },
  { f: function(m){ return m[2]; }, x: function(m){ return ''; } });
// indirect question: explain what do employees need
IR('indirect_q', 13, "\\b(?:explain|know|understand|decide|tell|ask|show|wonder|clarify|describe|realise|realize|discuss|consider|find out|learn|remember|think about|understand|explains|explained|knows|asked|asks|tells|shows) (?:[a-z]+ )?(?:[a-z]+ )?(what|why|how|where|when|who|which|how many|how much) (do|does|did) ((?:the |these |those |many |most |all |their |our )?[a-z]+)\\b(?! not)",
  function(m){ return 'Câu hỏi gián tiếp (embedded question) giữ trật tự câu KHẲNG ĐỊNH, không dùng trợ động từ "' + m[2] + '": "' + m[1] + ' ' + m[2] + ' ' + m[3] + ' …" → "' + m[1] + ' ' + m[3] + ' …".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + ' ' + m[3]; }, x: function(m){ return m[1] + ' ' + m[3]; }, skip: function(m){ return /^(not|you|i)$/.test(m[3]) && false; } });
// adj dùng thay trạng từ sau động từ thường: study more convenient at home
IR('adj_for_adv', 17, "\\b(study|work|learn|live|travel|communicate|access|move|drive|think|write|speak|read|use|spend|grow|develop|operate|run|perform|respond|react|solve|interact|participate|shop|talk|act|behave|play|train|teach|eat|sleep|exercise|operate|treat|handle|manage|deal|plan) (more|most|less) (convenient|efficient|effective|easy|quick|safe|careful|clear|common|frequent|rapid|smooth|comfortable|simple|serious|successful|significant|obvious|proper)\\b(?= (?:at|in|on|than|and|or|with|from|by|during|every|daily|today|when|if|as|,|\\.)|[,.]|$)",
  function(m){ return 'Bổ nghĩa cho ĐỘNG TỪ phải dùng TRẠNG TỪ: "' + m[1] + ' ' + m[2] + ' ' + m[3] + '" → "' + m[1] + ' ' + m[2] + ' ' + (ADV_OF[m[3]] || m[3] + 'ly') + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + ' ' + (ADV_OF[m[3]] || m[3] + 'ly'); }, skip: function(m, c){ var nx = nextTok2(c, m); return !(nx === '' || /^[,.;:!?)]$/.test(nx) || /^(at|in|on|than|and|or|with|from|by|during|every|daily|today|when|if|as)$/.test(nx)); } });
// The more …, they … (thiếu the ở vế sau)
IR('the_more_no_the', 11, "\\bthe (more|less|fewer|better|worse|higher|lower|greater|bigger|faster|easier|harder|longer|older|younger|cheaper|larger|smaller|stronger|healthier) ([^.,;!?]{3,60}), (?!the\\b|more\\b|less\\b)([a-z']+)",
  function(m){ return 'Cấu trúc so sánh kép "The + so sánh hơn …, the + so sánh hơn …": vế sau cũng phải bắt đầu bằng "the + so sánh hơn": "…, they become more …" → "…, the more …".'; },
  { f: function(m){ return ', ' + m[3]; }, x: function(m){ return ', the more ' + m[3]; }, skip: function(m){ return /\b(than|as)\b/.test(m[2]) || /^(is|are|was|were|will|can|may|should|must)$/.test(m[3]) && false; } });
// 3rd conditional: if … had V3, … will have → would have
IR('cond3_will', 18, "\\bif ((?:[a-z']+ ){1,6}?)had ((?:[a-z]+ ){0,2}?[a-z]+(?:ed|en|wn|ne|nt|ght|ld|ft|de|ng|ut|id|sen|ven|ken))[, ]+([^.;!?]{0,40}?)(will have|will)\\b(?! (?:to|be able))",
  function(m){ return 'Câu điều kiện loại 3 (giả định quá khứ): "if + had + V3, … would have + V3" → "' + m[4] + '" → "would have".'; },
  { f: function(m){ return m[4]; }, x: function(m){ return 'would have'; }, skip: function(m){ return /\bthen\b|\band\b|\bif\b/.test(m[3]); } });
// wish + hiện tại
IR('wish_present', 18, "\\bwish(?:es)? (?:that )?((?:the |these |those |our |their |my |his |her )?[a-z]+(?: [a-z]+)?) (is|are|has|have|can|will|does|do|takes?|[a-z]+s)\\b(?! (?:to|for)\\b)",
  function(m){ return 'Sau "wish" (ước điều không có thật ở hiện tại) dùng QUÁ KHỨ: "wish ' + m[1] + ' ' + m[2] + '" → "wish ' + m[1] + ' ' + (({ is: 'were', are: 'were', has: 'had', have: 'had', can: 'could', will: 'would', does: 'did', 'do': 'did' })[m[2]] || 'V2') + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return 'wish ' + m[1] + ' ' + (({ is: 'were', are: 'were', has: 'had', have: 'had', can: 'could', will: 'would', does: 'did', 'do': 'did' })[m[2]] || ''); },
    skip: function(m){ var v = m[2]; if(/^(is|are|has|have|can|will|does|do)$/.test(v)) return false; if(!fin3(v)) return true; return /^(the|these|those|our|their|my|his|her)$/.test(m[1].split(' ')[0]) === false && /^(best|good|you|them|him|her|us|me|all|everyone|well)$/.test(m[1]); } });
// unless + phủ định
IR('unless_do_not', 18, "\\bunless (?:[a-z]+ ){1,6}?(do not|does not|don't|doesn't|did not|will not|won't|cannot|can't|is not|are not|isn't|aren't|never)\\b",
  function(m){ return '"unless" = "if … not" đã mang nghĩa phủ định → không dùng thêm "' + m[1] + '": "unless people change" hoặc "if people do not change".'; },
  { f: function(m){ return m[0]; } });
// V thêm -s sau they/we/you/I
IR('pron_pl_s', 5, "\\b(they|we|you) ((?:also |often |usually |always |never |still |just |all )?)([a-z]+s)\\b",
  function(m){ var b = third2base(m[3]); return 'Chủ ngữ "' + m[1] + '" → động từ KHÔNG thêm -s: "' + m[3] + '" → "' + b + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + third2base(m[3]); },
    skip: function(m){ var w = m[3]; return !fin3(w) || /^(is|has|was|this|its|his|us|yes|as|always|sometimes|perhaps|towards|across|less|unless|business|class|does|goes)$/.test(w) || !!NOUNISH_S[w]; } });
// help/let/make/allow + subject pronoun → object pronoun
IR('obj_pron', 15, "\\b(help|helps|helped|let|lets|make|makes|made|allow|allows|allowed|enable|enables|enabled|encourage|encourages|teach|teaches|force|forces|persuade|advise|prevent|stop|with|for|about|from|of|by|at|on|in|like) (they|she|he|we)\\b(?! (?:is|are|was|were|have|has|had|do|does|did|can|will|would|may|must|should|could|might|who|which|that)\\b[^.]{0,0}$)",
  function(m){ var o = { they: 'them', she: 'her', he: 'him', we: 'us' }[m[2]]; return 'Sau "' + m[1] + '" cần ĐẠI TỪ TÂN NGỮ (object pronoun): "' + m[2] + '" → "' + o + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + ({ they: 'them', she: 'her', he: 'him', we: 'us' })[m[2]]; },
    skip: function(m, c){ var nx = nextTok2(c, m); if(/^(with|for|about|from|of|by|at|on|in|like)$/.test(m[1])) return !(nx === '' || /^[,.;:!?)]$/.test(nx) || /^(and|or|but)$/.test(nx)); return !(isBase(nx) || /^(improve|develop|learn|do|get|use|communicate|study|work|become|feel|understand|find)$/.test(nx) || nx === 'to'); } });
// each/one of them have
IR('each_of_have', 5, "\\b(each|one) of (them|us|you|these|those|the [a-z]+|my [a-z]+|our [a-z]+|their [a-z]+) (have|are|were|do)\\b",
  function(m){ return '"' + m[1] + ' of …" → chủ ngữ chính là "' + m[1] + '" (số ít) → "' + ({ have: 'has', are: 'is', were: 'was', 'do': 'does' })[m[3]] + '", không dùng "' + m[3] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' of ' + m[2] + ' ' + ({ have: 'has', are: 'is', were: 'was', 'do': 'does' })[m[3]]; } });
// more + noun thay adj: makes communication more convenience
IR('degree_noun', 17, "\\b(makes?|made|is|are|was|were|becomes?|became|seems?|feels?|remains?|gets?|keeps?) (?:[a-z]+ ){0,2}?(more|less|very|too|so|quite|really|extremely|rather|most) (convenience|danger|difficulty|importance|necessity|efficiency|effectiveness|safety|ease|comfort|usefulness|popularity|strength|health|happiness|success|reliability|accessibility|beauty)\\b(?! (?:store|stores|food|items?))",
  function(m){ var a = ADJ_OF_N[m[3]]; return 'Sau "' + m[2] + '" cần TÍNH TỪ, không dùng danh từ: "' + m[2] + ' ' + m[3] + '" → "' + m[2] + ' ' + a + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return m[2] + ' ' + ADJ_OF_N[m[3]]; }, skip: function(m, c){ return /\bthere\s*$/.test(before(c).trim()) || /\b(provide|provides|offer|offers|bring|brings|give|gives|need|needs|want|wants|have|has)\s*$/.test(before(c).trim()) && false; } });
// modal + adj + V (can easy access)
IR('modal_adj_v', 17, "\\b(can|could|will|would|may|might|should|must) (easy|simple|rapid|safe|fluent|effective|efficient|clear|careful|serious|real|smooth|comfortable|convenient|quick) (access|find|get|use|learn|communicate|check|reach|buy|share|connect|obtain|understand|achieve|solve|improve|reduce|increase|study|read|write|work|travel|talk|speak|contact|compare|choose|solve|apply|search|order|book|pay|keep|stay|move|express)\\b",
  function(m){ var a = ADV_OF[m[2]] || m[2] + 'ly'; return 'Bổ nghĩa cho ĐỘNG TỪ phải dùng TRẠNG TỪ: "' + m[2] + ' ' + m[3] + '" → "' + a + ' ' + m[3] + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return (ADV_OF[m[2]] || m[2] + 'ly') + ' ' + m[3]; }, skip: function(m, c){ return m[1] === 'to' && /\b(ways?|methods?|ability|chance|opportunity|time|way)\s*$/.test(before(c).trim()) && false; } });
// is benefit / is importance (danh từ thay tính từ sau be)
IR('be_noun_adj', 17, "\\b(is|are|was|were|be|becomes?|became|seems?|remains?) ((?:really |very |especially |particularly |highly |extremely |also |quite |so |too )*)(benefit|harm|importance|danger|convenience|difficulty|necessity)\\b(?! (?:to|of)\\b)",
  function(m){ var a = ADJ_OF_N[m[3]]; return 'Sau "' + m[1] + '" (+ trạng từ) cần TÍNH TỪ: "' + m[3] + '" (danh từ) → "' + a + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + ADJ_OF_N[m[3]]; }, skip: function(m, c){ return /\bthere\s*$/.test(before(c).trim()) || /\b(no|any|some|a|an|the)\s*$/.test(before(c).trim()); } });
// is interesting in / are interesting in
IR('ing_adj_prep', 17, "\\b(am|is|are|was|were|be|been|get|gets|become|becomes|became) ((?:very |really |quite |so |not |also |more |too |extremely |highly |all |often )*)(interesting|boring|exciting|surprising|confusing|tiring|frustrating|disappointing|worrying|embarrassing|annoying|shocking|amazing|satisfying|relaxing|fascinating) (in|about|by|with|at|of)\\b",
  function(m){ var map = { interesting: 'interested', boring: 'bored', exciting: 'excited', surprising: 'surprised', confusing: 'confused', tiring: 'tired', frustrating: 'frustrated', disappointing: 'disappointed', worrying: 'worried', embarrassing: 'embarrassed', annoying: 'annoyed', shocking: 'shocked', amazing: 'amazed', satisfying: 'satisfied', relaxing: 'relaxed', fascinating: 'fascinated' }; return 'Chủ ngữ là NGƯỜI (cảm thấy) → dùng tính từ -ed: "' + m[3] + ' ' + m[4] + '" → "' + map[m[3]] + ' ' + m[4] + '" (-ing mô tả sự vật gây ra cảm xúc, -ed mô tả người cảm thấy).'; },
  { f: function(m){ return m[3] + ' ' + m[4]; }, x: function(m){ var map = { interesting: 'interested', boring: 'bored', exciting: 'excited', surprising: 'surprised', confusing: 'confused', tiring: 'tired', frustrating: 'frustrated', disappointing: 'disappointed', worrying: 'worried', embarrassing: 'embarrassed', annoying: 'annoyed', shocking: 'shocked', amazing: 'amazed', satisfying: 'satisfied', relaxing: 'relaxed', fascinating: 'fascinated' }; return map[m[3]] + ' ' + m[4]; },
    skip: function(m, c){ var b = before(c).trim().split(/\s+/).pop() || ''; return /^(it|this|that|which|what|there)$/.test(b); } });
// thì: mốc quá khứ + hiện tại đơn (Task 1)
IR('past_year_present', 7, "\\b(?:in|by|during|between|from|until|at the end of|in early|in late|in mid)? ?(19[5-9]\\d|20[01]\\d|202[0-5])\\b([^.;!?]{0,70}?) (is|are|increases|decreases|rises|falls|drops|reaches|grows|remains|stays|fluctuates|declines|peaks|stands|goes|doubles|jumps|climbs|dips|totals|accounts|shows|has|have)\\b(?! been\\b)",
  function(m){ return 'Mốc thời gian QUÁ KHỨ (' + m[1] + ') → dùng thì QUÁ KHỨ đơn: "' + m[3] + '" → V2 (quá khứ).'; },
  { f: function(m){ return m[3]; }, x: function(m){ var v = m[3]; var map = { is: 'was', are: 'were', has: 'had', have: 'had', increases: 'increased', decreases: 'decreased', rises: 'rose', falls: 'fell', drops: 'dropped', reaches: 'reached', grows: 'grew', remains: 'remained', stays: 'stayed', fluctuates: 'fluctuated', declines: 'declined', peaks: 'peaked', stands: 'stood', goes: 'went', doubles: 'doubled', jumps: 'jumped', climbs: 'climbed', dips: 'dipped', totals: 'totalled', accounts: 'accounted', shows: 'showed' }; return map[v] || ''; },
    skip: function(m, c){ var s = sentOf(c) + m[0]; if(/\b(will|forecast|predicted|expected|projected|prediction|is expected|are expected|since|has been|have been|had been|used to|by 20(2[6-9]|[3-9]\d))\b/.test(s)) return true; if(/\b(the (chart|graph|table|diagram|figure|pie|bar|line|map)s?|figures|data|statistics|information)\b[^.]{0,30}\b(shows?|illustrates?|compares?|presents?|gives?|provides?|describes?|represents?|indicates?|depicts?)\b/.test(s)) return true; if(/^(shows|has|have|totals|accounts|stands)$/.test(m[3]) && true) return true; if(/\b(before|after|when|while|as|if|that|which|who|and|but|or)\b/.test(m[2]) && /\b(is|are)\b/.test(m[3])) return true; return false; } });
// nowadays + quá khứ
IR('now_past', 7, "\\b(?:nowadays|these days|at present|currently|every day|each day|today)\\b,? ?(?:[a-z]+ ){0,5}?(?:people|students|children|teenagers|families|workers|parents|companies|governments|users|many|most|millions|millions of people|everyone) (used|went|took|made|spent|had|got|came|chose|bought|wasted|preferred|liked|needed|wanted|worked|lived|studied|played)\\b(?! to\\b)",
  function(m){ return 'Có trạng từ thời gian HIỆN TẠI (nowadays/every day…) → dùng thì HIỆN TẠI đơn: "' + m[1] + '" → ' + (({ used: 'use', went: 'go', took: 'take', made: 'make', spent: 'spend', had: 'have', got: 'get', came: 'come', chose: 'choose', bought: 'buy' })[m[1]] || 'V nguyên mẫu / V-s') + '.'; },
  { f: function(m){ return m[1]; }, x: function(m){ return ({ used: 'use', went: 'go', took: 'take', made: 'make', spent: 'spend', had: 'have', got: 'get', came: 'come', chose: 'choose', bought: 'buy' })[m[1]] || pastToBase(m[1]); } });
IR('now_past2', 7, "\\b(people|students|children|teenagers|families|workers|parents|users|many|most|millions|millions of people|everyone) (used|went|took|made|spent|had|got|came|chose|bought|wasted) ([^.;!?]{0,50}?)\\b(every day|each day|every week|every year|nowadays|these days|at present|currently)\\b",
  function(m){ return 'Có trạng từ thời gian HIỆN TẠI (' + m[4] + ') → dùng thì HIỆN TẠI đơn: "' + m[2] + '" → ' + (({ used: 'use', went: 'go', took: 'take', made: 'make', spent: 'spend', had: 'have', got: 'get', came: 'come', chose: 'choose', bought: 'buy', wasted: 'waste' })[m[2]] || 'V nguyên mẫu') + '.'; },
  { f: function(m){ return m[2]; }, x: function(m){ return ({ used: 'use', went: 'go', took: 'take', made: 'make', spent: 'spend', had: 'have', got: 'get', came: 'come', chose: 'choose', bought: 'buy', wasted: 'waste' })[m[2]] || pastToBase(m[2]); },
    skip: function(m, c){ return /\bused to\b/.test(m[0]) || /\b(last|ago|yesterday|in 19|in 20)\b/.test(sentOf(c) + m[0]); } });
// tương lai + quá khứ
IR('future_past', 7, "\\b(?:in the future|in future|in the next [a-z]+|in the coming [a-z]+|next (?:year|decade|century|month)|by 20(?:2[6-9]|[3-9]\\d)|by the end of the century)\\b,? ?(?:[a-z]+ ){0,6}?(this trend|this|the trend|the number|the figure|it|they|people|the situation|prices|demand) (continued|increased|decreased|became|grew|developed|changed|improved|rose|fell|declined|worsened)\\b",
  function(m){ return 'Có mốc thời gian TƯƠNG LAI → dùng thì tương lai: "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' will ' + pastToBase(m[2]) + '" (hoặc is likely to + V).'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' will ' + pastToBase(m[2]); } });


// danh từ số ít + (caused by …) + động từ số nhiều
IR('sv_head_pp', 5, "\\b(pollution|traffic|congestion|waste|damage|noise|crime|violence|education|information|research|money|energy|advice|stress|obesity|unemployment|poverty|corruption|inflation|use|number|amount|level|rate|cost|price|quality|lack|importance|development|growth|rise|increase|decline|impact|effect|damage|harm|danger) (?:caused|created|produced|generated|made|brought|used|needed|provided|spent|emitted|released|resulting|coming|arising|related|associated|linked|connected|obtained|gained|gathered|collected) (?:by|from|to|with|in) ((?:[a-z]+ ){1,4}?)(have|are|were|do)\\b",
  function(m){ return 'Chủ ngữ chính là "' + m[1] + '" (số ít/không đếm được); cụm "caused by ' + m[2].trim() + '" chỉ bổ nghĩa, không phải chủ ngữ → "' + m[3] + '" → "' + ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[3]] + '".'; },
  { f: function(m){ return m[3]; }, x: function(m){ return ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[3]]; }, skip: function(m){ return /\b(and|or|who|that|which|,)\b|,/.test(m[2]) || /\b(of|between)\b/.test(m[2]); } });

/* ===== 17. luật tổng quát từ đợt tình huống 1 (không phụ thuộc danh sách từ cố định) ===== */
function plStem(w){ if(/ies$/.test(w)) return w.slice(0, -3) + 'y'; if(/(s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2); return w.slice(0, -1); }
function isPlN(w){ if(/^(people|children|men|women|police|feet|teeth)$/.test(w)) return true; if(/(ics|ths)$/.test(w) && !/^(paths|baths|months|youths|births|deaths|truths|growths|myths|moths|cloths)$/.test(w)) return false; if(!/s$/.test(w) || /(ss|us|is)$/.test(w) || NOT_PL[w]) return false; if(PLN[w]) return true; if(NS[plStem(w)] || NS[w.slice(0, -1)] || PLURAL_A[w]) return true; var st = plStem(w); return st.length >= 3 && (I8_has(st) || I8_has(w)) && !V_ok(st) && !/^(is|as|us|this|his|has|was|yes|its|thus|plus|bus)$/.test(w); }
var DET_PL = SET('the these those many some most all few several both two three four five six seven eight nine ten numerous various other more fewer certain different');
var PREP_W = SET('of in on at for with from by to between among about than as like into onto over under through during against within without across toward towards per');
var ADV_PRE = SET('also often usually always never even still just really only generally sometimes currently already now recently frequently rarely especially');
function subjVerbBefore(c){ var seg = before(c).split(/[,;.!?]|\b(?:that|because|while|if|when|although|and|but|which|who|whereas|since|so|as|after|before|then|though|whether)\b/).pop().trim(); if(!seg) return false; return seg.split(/\s+/).some(function(t){ return AUXW[t] || t === 'to' || fin3(t) || PAST_BASE[t] || /ed$/.test(t) && t.length > 4 && !/^(united|limited|advanced|related|developed|needed|detailed|skilled|crowded|polluted|educated)$/.test(t) || (VERB_SET[t] || V_EXTRA[t]) && !NS[t] && !/^(public|major|fast|free|cheap|clean|clear|safe|high|low|new|old|big|small|long|short|late|early|hard|light|close|open|right|left|real|poor|rich|due|even|just|only|still|well|good|bad|better|best|worst|worse|more|most|less|least|much|many|few|other|such|same|own|about|over|under|up|down|out|off|back|near|far|so|too|very|quite|rather)$/.test(t); }); }
function ppBefore(c){ var seg = before(c).split(/[,;.!?]|\b(?:that|because|while|if|when|although|and|but|which|who|whereas|since|so|after|before|then|though|whether)\b/).pop().trim(); return seg.split(/\s+/).some(function(t){ return /^(of|in|on|at|for|with|from|by|between|among|about|than|like|into|over|under|through|during|within|without|across|against)$/.test(t); }); }
function capMid(c, w){ if(!c.raw) return false; var cap = w.charAt(0).toUpperCase() + w.slice(1); return new RegExp('[a-z0-9,;:] ' + cap + '\\b').test(String(c.raw)); }
function whQ(c){ return /^(?:(?:but|and|so|then) )?(which|what|how|why|where|when|who|whom|do|does|did|is|are|was|were|can|could|will|would|should|have|has)\b/.test(c.low); }
function gerSubj(c){ var seg = before(c).split(/[,;.!?]/).pop().trim(); return /^(?:(?:online|public|foreign|modern|regular|formal|home|new|early|excessive|constant|long|private|group|physical|social|digital)\s+)?[a-z]+ing\b/.test(seg) && !/^(many|some|most|all|several|these|those|the|a|an)\s/.test(seg); }
function prevTok(c){ var t = before(c).trim().split(/\s+/); return t[t.length - 1] || ''; }
function sp_pp(w){ var irr = { build: 'built', buy: 'bought', make: 'made', take: 'taken', bring: 'brought', give: 'given', see: 'seen', choose: 'chosen', show: 'shown', grow: 'grown', know: 'known', write: 'written', begin: 'begun', do: 'done', find: 'found', hold: 'held', keep: 'kept', lead: 'led', leave: 'left', lose: 'lost', pay: 'paid', sell: 'sold', send: 'sent', spend: 'spent', teach: 'taught', tell: 'told', think: 'thought', win: 'won', drive: 'driven', eat: 'eaten', break: 'broken', speak: 'spoken', draw: 'drawn', throw: 'thrown', wear: 'worn', put: 'put', cut: 'cut', set: 'set', run: 'run', come: 'come', get: 'got', have: 'had', rise: 'risen', fall: 'fallen', hide: 'hidden', ride: 'ridden' }; if(irr[w]) return irr[w]; if(PV3[w]) return PV3[w]; if(/e$/.test(w)) return w + 'd'; if(/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied'; if(/^(stop|plan|drop|ship|step|prefer|admit|occur)$/.test(w)) return w + w.slice(-1) + 'ed'; return w + 'ed'; }

// modal + động từ -s (TỔNG QUÁT: sau modal không thể là danh từ)
IR('modal_s_gen', 8, "\\b(can|could|will|would|should|must|may|might|shall|cannot|to) ((?:also |often |usually |always |never |even |still |just |really |only |not )?)([a-z]{3,}s)\\b",
  function(m){ var b = third2base(m[3]); return 'Sau "' + m[1] + '" dùng động từ nguyên mẫu (không thêm -s): "' + m[3] + '" → "' + b + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + third2base(m[3]); },
    skip: function(m, c){ var w = m[3]; if(/(ss|us|is)$/.test(w) || /^(always|sometimes|perhaps|besides|thus|nowadays|towards|afterwards|regardless|unless|less|yes|this|his|its|as|has|was|does|goes|means|series|species|news|physics|economics|politics|mathematics|headquarters|whereas|plus|thanks|lots|times|hours|days|years|ways|things|people)$/.test(w)) return true; var b = third2base(w); if(m[1] === 'to'){ if(!(V_ok(b) && /^[a-z]+$/.test(b) && !isPlN(w))) return true; var pt = prevTok(c); if(/^(back|close|next|due|according|thanks|up|prior|key|access|contribute|committed|devoted|opposed|used|object|lead|leads|led|related|similar|compared|attention|response|solution|answer|visit|trip|move|reference|damage|harm|threat|contribution|addition|exposure|invest|commitment)$/.test(pt)) return true; if(!/^(want|wants|wanted|need|needs|needed|how|ways?|able|going|has|have|had|try|tries|tried|used|plan|plans|planned|hope|hopes|decide|decides|decided|order|in|enough|time|chance|opportunity|ability|right|reason|way|help|helps|helped|allow|allows|allowed|enable|enables|encourage|encourages|forced|force|forces|seem|seems|seemed|tend|tends|expect|expects|expected|ask|asks|asked|tell|tells|told|learn|learns|learned|afford|manage|refuse|promise|agree|fail|choose|prefer|prefers|like|likes|love|loves|begin|begins|start|starts|continue|continues|so|not|and|or|but|how|what|where|when|who|whether)$/.test(pt)) return true; return false; } return !(V_ok(b) || /^[a-z]+$/.test(b) && !isPlN(w) && !NS[b] && I8_has(b)); } });
function I8_has(w){ try{ return dictInit() && !!(VALID[w] || DICT[w] || known(w)); }catch(e){ return false; } }

// danh từ số nhiều (làm chủ ngữ) + động từ -s
IR('pl_subj_vs', 5, "\\b([a-z]{3,}s) ((?:also |often |usually |always |never |even |still |just |really |only |generally |sometimes |currently |already )?)([a-z]{3,}s)\\b",
  function(m){ var b = third2base(m[3]); return 'Chủ ngữ "' + m[1] + '" là danh từ SỐ NHIỀU → động từ KHÔNG thêm -s: "' + m[3] + '" → "' + b + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + third2base(m[3]); },
    skip: function(m, c){ var w1 = m[1], w3 = m[3]; if(capMid(c, w1) || !isPlN(w1) || /^(is|was|has|does|this|his|its|us|yes|as|always|sometimes|perhaps|besides|thus|nowadays|towards|afterwards|means|less|unless|times|ways|things|goes|says|makes|gives|takes)$/.test(w1)) return true; if(/(ss|us|is)$/.test(w3) || /^(is|was|has|does|this|his|its|us|yes|as|always|sometimes|perhaps|besides|thus|nowadays|towards|afterwards|unless|less|whereas|plus|means)$/.test(w3)) return true; var b = third2base(w3); if(!V_ok(b)) return true; var pt = prevTok(c); var amb = isPlN(w3) || !!NOUNISH_S[w3]; if(PREP_W[pt] || /^(and|or|,|\bthe|a|an|this|that|his|her|its|their|our|my|your|any|every|each|no|another|one|what|which|whose)$/.test(pt) && !/^(and|or)$/.test(pt) && !amb && false) return true; if(/^(a|an|this|that|every|each|another|one|no)$/.test(pt)) return true; if(PREP_W[pt]) return true; if(/\b(of|in|on|at|for|with|from|by|to|between|among|about|than|as|like)\s*$/.test(before(c).trim())) return true; if(subjVerbBefore(c) || ppBefore(c) || gerSubj(c)) return true; if(amb){ if(!(DET_PL[pt] || DET_PL[(before(c).trim().split(/\s+/).slice(-2, -1)[0]) || ''])) return true; var nx = nextTok2(c, m); if(/^(of|in|on|at|for|and|or|by|to|with|from|as|than|[,.;:!?)])$/.test(nx) || nx === '') return true; } return false; } });
// danh từ số nhiều + is/was/has/does
IR('pl_subj_be', 5, "\\b([a-z]{3,}s) (is|was|has|does)\\b",
  function(m){ return 'Chủ ngữ "' + m[1] + '" là danh từ SỐ NHIỀU → "' + m[2] + '" → "' + ({ is: 'are', was: 'were', has: 'have', does: 'do' })[m[2]] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + ({ is: 'are', was: 'were', has: 'have', does: 'do' })[m[2]]; },
    skip: function(m, c){ var w = m[1]; if(!isPlN(w) || capMid(c, w) || whQ(c) || /^(this|his|its|us|yes|as|always|sometimes|perhaps|besides|thus|nowadays|towards|afterwards|means|less|unless|news|series|species|economics|politics|physics|mathematics|athletics|statistics|ethics|headquarters|crossroads|works|goods|people)$/.test(w)) return true; var bt = before(c).trim(); if(/\b(a lot of|lots of|plenty of|a number of|a large number of|a majority of)$/.test(bt)) return false; if(/\b(?:of|in|on|at|for|with|from|by|between|among|about|than)\s+(?:[a-z-]+\s+){0,2}(?:and|or)\s+(?:[a-z-]+\s+){0,2}$/.test(bt + ' ')) return true; /* the difference between houses for cool and warm climates is */ if(PREP_W[prevTok(c)] || /\b(of|in|on|at|for|with|from|by|to|between|among|about|than|as|like|that|which|who)\s*(?:[a-z]+\s*)?$/.test(bt) && /\b(of|in|on|at|for|with|from|by|between|among|about|than)\s+(?:[a-z]+\s+){0,2}$/.test(bt + ' ')) return true; if(/^(there|here)$/.test(prevTok(c))) return true; if(gerSubj(c) || subjVerbBefore(c) || (ppBefore(c) && !/\b(a lot of|lots of|plenty of|a number of|a large number of|a majority of)$/.test(before(c).trim()))) return true; return false; } });
// danh từ số ít + PP + danh từ số nhiều + are
IR('pp_head_pl', 5, "\\b(?:the|a|an|this|that|each|every|one) (?:[a-z]+ )?([a-z]+) (?:in|of|for|at|on|from|with|by|among|between) (?:the |these |those |many |some |most |all |other |major |big |large |different |public |urban |rural )?(?:[a-z]+ )?([a-z]+s) (are|were|have|do)\\b",
  function(m){ return 'Chủ ngữ chính là "' + m[1] + '" (số ít), cụm "' + m[0].split(' ').slice(-3, -1).join(' ') + '" chỉ bổ nghĩa → "' + m[3] + '" → "' + ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[3]] + '".'; },
  { f: function(m){ return m[3]; }, x: function(m){ return ({ are: 'is', were: 'was', have: 'has', 'do': 'does' })[m[3]]; },
    skip: function(m, c){ var h = m[1]; if(/^(very|most|best|first|last|many|few|other|same|only|main|all|both|some|any|such|several|more|less|least|fewest|whole|rest)$/.test(h) || /(ly|ed)$/.test(h) || isPlN(h) || /^(group|variety|range|majority|couple|lot|lots|plenty|series|pair|kind|type|sort|part|rest|half|bunch|handful|number|total|selection|collection|set|minority|percent|percentage|proportion|amount|quantity|most|number|one|all|both|many|few|several)$/.test(h)) return true; if(!isPlN(m[2])) return true; return /,|\b(and|or|who|that|which|there|because|if|when|while|as|than)\b/.test(m[0].replace(/^(?:the|a|an|this|that|each|every|one) /, '')) || /\b(of|in|on|at|for|with|from|by|to|between|among|about|and|that|which|who)\s*$/.test(before(c).trim()); } });
// V-ing làm chủ ngữ + are/have/were (không cần lookahead)
IR('gerund_subj_pl2', 5, "(?:^|[,;] |\\bthat |\\bbecause |\\band |\\bbut |\\bwhile |\\bif )((?:(?:online|public|foreign|modern|regular|formal|distance|home|fast|new|early|excessive|constant|long|private|group|physical|social|digital)\\s+)?(?:studying|learning|using|living|working|traveling|travelling|reading|eating|exercising|spending|driving|taking|speaking|watching|playing|having|owning|attending|going|doing|growing|building|reducing|increasing|protecting|investing|wasting|buying|sharing|relying|providing|developing|improving|educating|teaching|raising|banning|introducing|limiting|cutting|planting|recycling|encouraging|making|creating|creating|getting|keeping|giving) (?:[a-z]+ ){0,4}?)(are|have|were)\\b",
  function(m){ return 'Chủ ngữ là cụm V-ing → luôn SỐ ÍT → "' + m[2] + '" → "' + ({ are: 'is', have: 'has', were: 'was' })[m[2]] + '".'; },
  { f: function(m){ return m[2]; }, x: function(m){ return ({ are: 'is', have: 'has', were: 'was' })[m[2]]; },
    skip: function(m){ var g = m[1].trim().split(' '); return g.length < 2 || /\b(and|or|to|that|which|who|is|can|will|may|should|must|has|they|we|these|those|their|people who|students who)\b/.test(g.slice(1).join(' ')); } });
// who/which/that + V-s sau danh từ số nhiều
IR('rel_pl_vs', 13, "\\b([a-z]{3,}s) (who|which|that) ((?:also |often |usually |always |never |even |still |just |really |only )?)([a-z]{3,}s)\\b",
  function(m){ return 'Sau "' + m[2] + '" thay cho "' + m[1] + '" (số nhiều) → động từ KHÔNG thêm -s: "' + m[4] + '" → "' + third2base(m[4]) + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3] + m[4]; }, x: function(m){ return m[2] + ' ' + m[3] + third2base(m[4]); },
    skip: function(m, c){ var v = m[4]; if(capMid(c, m[1]) || ppBefore(c) || !isPlN(m[1]) || /(ss|us|is)$/.test(v) || /^(is|was|has|does|this|his|its|us|yes|as|always|perhaps|sometimes|besides|means|goes)$/.test(v)) return true; if(!V_ok(third2base(v))) return true; if(PREP_W[prevTok(c)] && !/^(of|with)$/.test(prevTok(c)) && false) return true; return !!NOUNISH_S[v] && /^(the|a|an|these|those|this|that|many|some|most|all|several|more|its|their|our)$/.test(nextTok2(c, m)) === false && false; } });
// one of … không hạn chế, đã có sv_oneof. he/she/it + are/were/have/do
IR('it_were', 5, "\\b(it|he|she|this) (were|are|have|do)\\b(?! not\\b)",
  function(m){ return 'Chủ ngữ số ít "' + m[1] + '" → "' + m[2] + '" → "' + ({ were: 'was', are: 'is', have: 'has', 'do': 'does' })[m[2]] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + ({ were: 'was', are: 'is', have: 'has', 'do': 'does' })[m[2]]; },
    skip: function(m, c){ var b = before(c).trim().split(/\s+/).slice(-4).join(' '); return whQ(c) || /^(do|does|did|will|would|can|could|should|may|might|must|shall|how|what|why|where|when|who|which)$/.test(prevTok(c)) || /\b(if|though|wish|suppose|imagine|as if|unless|whether)\b/.test(b) || m[1] === 'this' && /^(are|have)$/.test(m[2]) && /\b(of|in)\b/.test(b) && false; } });
// sau chủ ngữ SỐ ÍT (the figure for X) + V nguyên mẫu mô tả xu hướng
IR('trend_sg_base', 5, "\\bthe (?:figure|number|percentage|amount|proportion|rate|level|price|cost|total|average|consumption|production|population|revenue|income|sale|sales) (?:of|for|in|on) (?:[a-z]+ ){0,3}?(rise|fall|increase|decrease|grow|decline|drop|remain|stay|fluctuate|peak|reach|jump|climb|double|dip|go|stand|account)\\b",
  function(m){ return 'Chủ ngữ số ít → động từ phải chia: mô tả dữ liệu QUÁ KHỨ → dùng V2 (' + (({ rise: 'rose', fall: 'fell', increase: 'increased', decrease: 'decreased', grow: 'grew', decline: 'declined', drop: 'dropped', remain: 'remained', stay: 'stayed', fluctuate: 'fluctuated', peak: 'peaked', reach: 'reached', jump: 'jumped', climb: 'climbed', double: 'doubled', dip: 'dipped', go: 'went', stand: 'stood', account: 'accounted' })[m[1]]) + ').'; },
  { f: function(m){ return m[1]; }, x: function(m){ return ({ rise: 'rose', fall: 'fell', increase: 'increased', decrease: 'decreased', grow: 'grew', decline: 'declined', drop: 'dropped', remain: 'remained', stay: 'stayed', fluctuate: 'fluctuated', peak: 'peaked', reach: 'reached', jump: 'jumped', climb: 'climbed', double: 'doubled', dip: 'dipped', go: 'went', stand: 'stood', account: 'accounted' })[m[1]]; },
    skip: function(m, c){ return /\b(will|can|may|might|could|would|should|must|to|did|does|do)\s+(?:[a-z]+ )?$/.test(before(c).trim() + ' ') || /\b(will|can|may|might|could|would|should|must|to)\b/.test(m[0]); } });
// superlative + than
IR('super_than', 11, "\\b(much|far|slightly|a little|even|a bit|somewhat) (lowest|highest|largest|smallest|biggest|best|worst|greatest|fastest|slowest|cheapest|oldest|youngest|longest|shortest|strongest|weakest|most [a-z]+|least [a-z]+)( than)\\b",
  function(m){ return 'Có "than" → dùng SO SÁNH HƠN (không dùng so sánh nhất): "' + m[2] + '" → ' + (({ lowest: 'lower', highest: 'higher', largest: 'larger', smallest: 'smaller', biggest: 'bigger', best: 'better', worst: 'worse', greatest: 'greater', fastest: 'faster', slowest: 'slower', cheapest: 'cheaper', oldest: 'older', youngest: 'younger', longest: 'longer', shortest: 'shorter', strongest: 'stronger', weakest: 'weaker' })[m[2]] || m[2].replace(/^most /, 'more ').replace(/^least /, 'less ')) + '.'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' ' + (({ lowest: 'lower', highest: 'higher', largest: 'larger', smallest: 'smaller', biggest: 'bigger', best: 'better', worst: 'worse', greatest: 'greater', fastest: 'faster', slowest: 'slower', cheapest: 'cheaper', oldest: 'older', youngest: 'younger', longest: 'longer', shortest: 'shorter', strongest: 'stronger', weakest: 'weaker' })[m[2]] || m[2].replace(/^most /, 'more ').replace(/^least /, 'less ')) + m[3]; } });
// the + comparative … of (nhiều quốc gia) → superlative
IR('the_comp_of_many', 11, "\\bthe (larger|higher|bigger|greater|smaller|lower|better|worse|older|younger|longer|shorter|more [a-z]+|less [a-z]+) (number|amount|percentage|proportion|figure|total|share|rate|level) of\\b",
  function(m){ var sup = ({ larger: 'largest', higher: 'highest', bigger: 'biggest', greater: 'greatest', smaller: 'smallest', lower: 'lowest', better: 'best', worse: 'worst', older: 'oldest', younger: 'youngest', longer: 'longest', shorter: 'shortest' })[m[1]] || m[1].replace(/^more /, 'most ').replace(/^less /, 'least '); return 'So sánh giữa NHIỀU (≥3) đối tượng → dùng SO SÁNH NHẤT: "the ' + m[1] + ' ' + m[2] + '" → "the ' + sup + ' ' + m[2] + '". (So sánh hơn "the larger" chỉ dùng khi so sánh giữa HAI đối tượng.)'; },
  { f: function(m){ return 'the ' + m[1] + ' ' + m[2]; }, x: function(m){ return 'the ' + (({ larger: 'largest', higher: 'highest', bigger: 'biggest', greater: 'greatest', smaller: 'smallest', lower: 'lowest', better: 'best', worse: 'worst', older: 'oldest', younger: 'youngest', longer: 'longest', shorter: 'shortest' })[m[1]] || m[1].replace(/^more /, 'most ').replace(/^less /, 'least ')) + ' ' + m[2]; },
    skip: function(m, c){ var s = sentOf(c) + m[0] + c.low.slice(c.idx + m[0].length).split(/[.!?]/)[0]; return /\b(than|two|both|either|between|neither|of the two)\b/.test(s); } });
// số đếm + danh từ số ít
IR('num_sg', 1, "\\b([2-9]|[1-9]\\d+(?:[.,]\\d+)?)( (?:million|billion|thousand|hundred))? ((?:[a-z]+ )?)(" + CNT_SG + ")\\b(?!s\\b|'|-|\\d)",
  function(m){ var n = m[4]; return 'Sau số đếm lớn hơn 1 phải dùng danh từ SỐ NHIỀU: "' + (m[1] + (m[2] || '') + ' ' + m[3] + n).trim() + '" → "' + (m[1] + (m[2] || '') + ' ' + m[3] + plural(n)).trim() + '".'; },
  { f: function(m){ return (m[1] + (m[2] || '') + ' ' + m[3] + m[4]).trim(); }, x: function(m){ return (m[1] + (m[2] || '') + ' ' + m[3] + plural(m[4])).trim(); },
    skip: function(m, c){ var a = m[3].trim(); if(a && !LESS_ADJ[a] && !ADJ_NP[a] && !/(al|ful|ive|ous|ed|ing|ic|er|est|ish|y)$/.test(a)) return true; if(/^\s*[\d(]/.test(c.low.slice(c.idx + m[0].length))) return true; var nx = nextTok2(c, m); if(nx && !/^[,.;:!?)]$/.test(nx) && !FW_NEXT[nx] && !VB_NEXT[nx] && !isBase(nx) && !/^(also|often|usually|always|never|still|only|just|may|might|can|could|would|should|will|tend|find|think|believe|prefer|like|want|need|have|has|is|are|was|were|do|does|did|of|in|on|at|for|with|from|to|by|who|which|that|and|or|but|than|as|per|over|under|between)$/.test(nx)) return true; if(/\b(page|chapter|figure|table|question|part|section|step|stage|task|level|grade|class|year|unit|room|number|no\.?|item|exercise|week|day)\s*$/.test(before(c).trim())) return true; if(/(?:^|\s)(?:in|from|since|by|until|during|of|around|about)\s*$/.test(before(c)) && /^\d{4}$/.test(m[1])) return true; return false; } });
// peoples/childrens/womens/mens + N
IR('peoples_poss', 1, "\\b(peoples|childrens|womens|mens) ([a-z]+)\\b",
  function(m){ var base = m[1].replace(/s$/, ''); return '"' + base + '" đã là số nhiều bất quy tắc → không thêm s. Sở hữu cách: "' + base + '\'s ' + m[2] + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1].replace(/s$/, '') + "'s " + m[2]; }, skip: function(m){ return /^(who|which|that|are|were|have|do|think|say|believe|use|can|will|may|and|or|but|in|on|to|of|for|with|from|by|as|at|a|the|an)$/.test(m[2]) && !/^(health|lives|life|rights|needs|jobs|opinions|views|habits)$/.test(m[2]); } });
// have being / has being
IR('have_being', 6, "\\b(have|has|had) being\\b(?! (?:a|an|the|human|able|used)\\b)",
  function(m){ return 'Hiện tại hoàn thành / quá khứ hoàn thành = have/has/had + V3. Với "be" thì V3 là "been", không phải "being": "' + m[1] + ' being" → "' + m[1] + ' been".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' been'; }, skip: function(m, c){ return /\b(human|living|supreme|social)\s*$/.test(before(c).trim()); } });
// so sánh + then → than
IR('then_than', 11, "\\b(more|less|fewer|higher|lower|larger|smaller|bigger|greater|easier|harder|faster|slower|cheaper|better|worse|older|younger|longer|shorter|stronger|healthier|safer|happier|richer|poorer|earlier|later) ((?:[a-z]+ ){0,2}?)then\\b",
  function(m){ return 'So sánh dùng "THAN" (không phải "then"): "' + m[1] + ' ' + m[2] + 'then" → "' + m[1] + ' ' + m[2] + 'than".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + m[2] + 'than'; } });
// present perfect cần cho "in/over the past + khoảng thời gian"
IR('past_decades_pres', 7, "\\b(is|are|am) ((?:[a-z]+ ){0,2}?)([a-z]+ing)\\b([^.;!?]{0,40}?)\\b(?:in|over|during|for) the (?:past|last|recent) (?:[a-z]+ ){0,3}?(?:years?|decades?|months?|centuries|century|weeks?|time)\\b",
  function(m){ var h = m[1] === 'is' ? 'has been' : m[1] === 'am' ? 'have been' : 'have been'; return 'Khoảng thời gian kéo dài đến hiện tại ("in the past …") → dùng HIỆN TẠI HOÀN THÀNH (TIẾP DIỄN): "' + m[1] + ' ' + m[2] + m[3] + '" → "' + h + ' ' + m[2] + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return (m[1] === 'is' ? 'has been' : 'have been') + ' ' + m[2] + m[3]; }, skip: function(m, c){ return /\b(will|can|could|may|might|going to|used to)\b/.test(m[0]); } });
// by/in + năm quá khứ + has/have + V3
IR('past_year_perfect', 7, "\\b(?:in|by|during|between|until|from|at the end of) (19[5-9]\\d|20[01]\\d|202[0-5])\\b,? ?([^.;!?]{0,50}?)\\b(has|have) (been )?([a-z]+(?:ed|en|wn|nt|ne|ft|ld|ght|lt|ng|me|de|ilt|ade|ode|ook|ung))\\b",
  function(m){ var past = m[4] ? (m[3] === 'has' ? 'was' : 'were') : 'V2'; return 'Mốc thời gian QUÁ KHỨ (' + m[1] + ') → KHÔNG dùng hiện tại hoàn thành; dùng quá khứ đơn: "' + m[3] + ' ' + (m[4] || '') + m[5] + '" → "' + (m[4] ? past + ' ' + m[5] : 'V2') + '".'; },
  { f: function(m){ return m[3] + ' ' + (m[4] || '') + m[5]; }, x: function(m){ return m[4] ? (m[3] === 'has' ? 'was ' : 'were ') + m[5] : ''; },
    skip: function(m, c){ var s = sentOf(c) + m[0]; return /\b(since|for|so far|up to now|until now|yet|already|ever|never|recently|still|over the past|in the past|in recent)\b/.test(s) || /\bsince\s*$/.test(before(c).trim()); } });
// công trình bị động nhầm V-ing (road was building)
IR('passive_ing', 12, "\\b(?:a|the|new|several|two|three|many|some) (?:new |large |modern |small |big )?(road|bridge|hospital|supermarket|house|houses|building|buildings|school|park|factory|station|market|stadium|library|airport|railway|roads|bridges|schools|parks|factories|apartments|flats|offices|shops|car park|shopping centre|shopping mall|swimming pool|hotel|hotels|restaurant|restaurants) (was|were) ([a-z]+ing)\\b(?! (?:a|an|the|its|their|his|her)\\b)",
  function(m){ var b = ingBase(m[3]); return 'Công trình là đối tượng BỊ tác động → dùng BỊ ĐỘNG (be + V3): "' + m[2] + ' ' + m[3] + '" → "' + m[2] + ' ' + sp_pp(b) + '".'; },
  { f: function(m){ return m[2] + ' ' + m[3]; }, x: function(m){ return m[2] + ' ' + sp_pp(ingBase(m[3])); }, skip: function(m){ return !V_ok(ingBase(m[3])) || /^(being|during|existing|including|following|remaining)$/.test(m[3]); } });
// others (thay vì other) sau some … ,
IR('other_believes', 15, "\\b(?:some|many|a few|most|several|certain) [a-z ]{3,40}?(?:, |; )(?:but |while |whereas |and |yet )?(other) (believes?|thinks?|says?|argues?|prefers?|feels?|disagrees?|agrees?|claims?|wants?|likes?|support|supports|oppose|opposes|are|have|do|can|will)\\b",
  function(m){ return '"other" là tính từ, không đứng một mình làm chủ ngữ. Dùng đại từ "others" (= những người khác): "other ' + m[2] + '" → "others ' + third2base(m[2]).replace(/^(are|is)$/, 'are') + '".'; },
  { f: function(m){ return 'other ' + m[2]; }, x: function(m){ return 'others ' + ({ believes: 'believe', thinks: 'think', says: 'say', argues: 'argue', prefers: 'prefer', feels: 'feel', disagrees: 'disagree', agrees: 'agree', claims: 'claim', wants: 'want', likes: 'like', supports: 'support', opposes: 'oppose' }[m[2]] || m[2]); } });
// preposition + V nguyên mẫu
IR('prep_base_v', 16, "\\b(instead of|without|before|after|by|for|of|about|despite|besides|after|while) (do|make|take|get|have|buy|eat|learn|spend|go|build|reduce|solve|find|keep|give|bring|choose|send|invest|improve|prevent|avoid|ensure|provide|protect|deal|use)\\b(?! (?:of|by)\\b)(?![a-z])",
  function(m){ return 'Sau giới từ "' + m[1] + '" dùng V-ing (hoặc danh từ): "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + ing(m[2]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + ing(m[2]); },
    skip: function(m, c){ var nx = nextTok2(c, m); if(m[2] === 'use' && /^(of|by|in|only)$/.test(nx)) return true; if(/^(for|of|by)$/.test(m[1]) && /^(do|make|take|get|have|buy|learn|use|go|give|keep|find|bring|choose|send|spend)$/.test(m[2]) && !/^(the|a|an|more|less|many|much|some|any|all|plastic|their|his|her|its|our|my|your|this|that|these|those|people|students|children|it|them|him|us|me|you|him|good|better|best|public|healthy|public|new)$/.test(nx)) return true; if(m[1] === 'by' && /^(use|take|bring|give|make)$/.test(m[2]) && /^(the|a|an)$/.test(nx) === false) return true; if(/^(before|after|while|despite|besides)$/.test(m[1]) && /^(do|have|get|make|take|use)$/.test(m[2]) && /^(the|a|an|that|this|you|we|they|he|she|it|i|people)$/.test(nx) && /^(do|make|get|take)$/.test(m[2])) return true; return /\b(time|chance|opportunity|way|ability|right|permission|reason|need)\s*$/.test(before(c).trim()) && /^for$/.test(m[1]); } });
// time/chance/... for + V → to V
IR('noun_for_v', 16, "\\b(time|chance|opportunity|ability|way|reason|need|right|permission|space|room|place|tool|device|machine|method|money|energy|power|enough [a-z]+) for (do|make|take|get|have|buy|eat|learn|spend|go|build|study|play|read|work|use|exercise|relax|travel|rest|meet|visit|help|find|keep|give|bring|cook|clean|sleep|practise|practice|think|worry|talk|speak|write|watch|join|attend|finish|start|improve|solve|reduce)\\b(?! of\\b)(?![a-z])",
  function(m){ return 'Chỉ mục đích/khả năng sau danh từ dùng "to + V": "' + m[1] + ' for ' + m[2] + '" → "' + m[1] + ' to ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' for ' + m[2]; }, x: function(m){ return m[1] + ' to ' + m[2]; }, skip: function(m, c){ return /^(use|work|study|play|exercise|rest|travel|cook|help)$/.test(m[2]) && /^(of|in|and|or|by|to|[,.;])$/.test(nextTok2(c, m)) || /^(use|work|study|play|exercise|rest|travel|cook|help|read|practise|practice)$/.test(m[2]) && /^(the|a|an|more|their|its|our|his|her|my|your|this|that|these|those|many|much|some|any|all|public)$/.test(nextTok2(c, m)) === false && /^(use|work|study|play|exercise|rest|travel|cook|help)$/.test(m[2]); } });
// help + O + to V-ing
IR('help_to_ing', 16, "\\b(help|helps|helped|encourage|encourages|encouraged|allow|allows|allowed|enable|enables|enabled|want|wants|wanted|need|needs|needed|decide|decides|decided|hope|hopes|plan|plans|planned|try|tries|tried|learn|learns|learned|expect|expects|expected|ask|asks|asked|tell|tells|told|advise|advises|advised|persuade|persuades|force|forces|forced|remind|invite|cause|causes|caused|afford|manage|refuse|promise|agree|seem|tend|fail|choose|prefer) ((?:[a-z]+ ){0,2}?)to ([a-z]+ing)\\b",
  function(m){ var b = ingBase(m[3]); return 'Sau "to" dùng V NGUYÊN MẪU (không phải V-ing): "to ' + m[3] + '" → "' + (/^(help|helps|helped)$/.test(m[1]) ? 'to ' + b + '" (hoặc bỏ to: "' + m[1] + ' ' + m[2] + b + '")' : 'to ' + b + '"') + '.'; },
  { f: function(m){ return 'to ' + m[3]; }, x: function(m){ return 'to ' + ingBase(m[3]); }, skip: function(m){ var b = ingBase(m[3]); return !V_ok(b) || /^(morning|evening|nothing|something|anything|everything|thing|king|ring|spring|string|wing|ceiling|building|housing|training|clothing|meaning|beginning|feeling|warning|painting|parking|shopping|banking|marketing|engineering|learning|reading|writing)$/.test(m[3]) && !V_ok(b); } });
// don't need + V → need to V
IR('need_bare', 16, "\\b(don't|do not|doesn't|does not|didn't|did not|not|never) need (travel|go|buy|pay|drive|worry|wait|leave|move|eat|stay|spend|take|make|get|have|do|learn|bring|carry|check|call|see|find|look|hurry|apply|attend|visit|meet|ask|explain|read|write|walk|ride|commute|queue|use|study|work|worry)\\b(?! (?:insurance|expenses|costs|agent|agents|time|card|cards|allowance|documents|permit|permits|plans|arrangements|restrictions))",
  function(m){ return '"need" (động từ thường) + TO + V: "need ' + m[2] + '" → "need to ' + m[2] + '". (Chỉ dùng "needn\'t + V" như modal.)'; },
  { f: function(m){ return 'need ' + m[2]; }, x: function(m){ return 'need to ' + m[2]; }, skip: function(m, c){ return /^(use|work|study|care|help|time|money|support|advice|rest|change)$/.test(m[2]) && !/^(to|the|a|an|more|their|any)$/.test(nextTok2(c, m)) === false || /^(use|work|study|go|see|look|have|do|get|take|make|find|check|read|write|call|meet|visit|walk|ride|learn|bring|carry|pay|buy|eat|stay|spend)$/.test(m[2]) && /^(the|a|an|more|much|many|any|some|all|their|his|her|its|our|my|your|this|that|these|those|no|another|enough|extra|special|lots|plenty|good|better|private|public)$/.test(nextTok2(c, m)); } });
// modal + (not) + had/did/was/were/been
IR('modal_pst', 8, "\\b(would|could|should|must|might|may|will|can|shall) ((?:not |never |also |only |even )?)(had|did|was|were|been)\\b",
  function(m){ var f = ({ had: 'have', did: 'do', was: 'be', were: 'be', been: 'have been' })[m[3]]; return 'Sau modal "' + m[1] + '" dùng V NGUYÊN MẪU: "' + m[3] + '" → "' + f + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + ({ had: 'have', did: 'do', was: 'be', were: 'be', been: 'have been' })[m[3]]; },
    skip: function(m, c){ return false; } });
// bare singular subject + V (library gives)
IR('bare_subj_v', 3, "(?:^|[.!?] )(?:(?:however|moreover|therefore|furthermore|also|thus|firstly|secondly|finally|besides|overall|first|second|third|next|then),? )?(library|hospital|university|factory|vehicle|worker|doctor|nurse|student|child|parent|teacher|school|company|city|country|policy|government|bus|car|farmer|driver|passenger|customer|employee|citizen|tourist|volunteer|computer|smartphone|phone|internet) ([a-z]+s|has|have|is|are|can|may|should|must|will|does|do)\\b",
  function(m){ var n = m[1]; return 'Danh từ đếm được số ít "' + n + '" làm chủ ngữ cần mạo từ/từ hạn định: "a/the ' + n + '" hoặc dùng số nhiều "' + plural(n) + '".'; },
  { f: function(m){ return m[1]; }, x: function(m){ return 'the ' + m[1]; }, skip: function(m){ var v = m[2]; if(/^(has|have|is|are|can|may|should|must|will|does|do)$/.test(v)) return /^(internet)$/.test(m[1]); return !fin3(v) || /^(internet)$/.test(m[1]); } });
// sg_subj … + V nguyên mẫu cuối câu (time decrease.)
IR('sg_noun_base_end', 5, "\\b(time|traffic|pollution|education|technology|health|money|energy|information|travel|congestion|unemployment|crime|violence|poverty|inflation|tourism|demand|supply|income|stress|noise|awareness|obesity|competition|temperature|consumption|production) (decrease|increase|improve|reduce|rise|fall|change|grow|develop|vary|differ|suffer|help|become|remain|continue|worsen|decline|drop|disappear|expand|spread|cause)(?=[.;!?]|$|, | (?:in|on|to|by|for|with|from|at|and|but|as|if)\\b)",
  function(m){ return 'Chủ ngữ số ít/không đếm được "' + m[1] + '" → động từ thêm -s (hiện tại đơn): "' + m[2] + '" → "' + base2third(m[2]) + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + base2third(m[2]); }, skip: function(m, c){ var pt = prevTok(c); return /^(to|will|can|may|might|could|would|should|must|not|and|or|of|in|for|with|by|on|from|at|the|a|an|that|this|their|its|more|less|any|no|some|much|many)$/.test(pt) && !/^(the|a|an|that|this|their|its)$/.test(pt) || /\b(do|does|did|to)\s+(?:not )?$/.test(before(c)); } });
// quy trình: danh từ + V3 + giới từ (thiếu be)
RP('pv_noun_v3', 12, "\\b((?:the |these |those )?(?!workers|people|staff|farmers|machines?|employees|operators|he|she|they|it|we|i|which|that|who)[a-z]+) (packed|packaged|transported|delivered|sent|shipped|cut|mixed|dried|heated|cooled|washed|sorted|stored|processed|filled|pressed|baked|placed|collected|crushed|ground|melted|poured|moved|stacked|loaded|boiled|cleaned|peeled|removed|checked|tested|examined|treated|filtered|sprayed|rolled|sealed|bottled|canned|labelled|labeled) (in|into|by|to|at|for|on|onto|from|through|with|using|before|after)\\b",
  function(m){ return 'Quy trình dùng BỊ ĐỘNG: thiếu "is/are": "' + m[1] + ' ' + m[2] + '" → "' + m[1] + ' ' + (/(s|ves)$/.test(m[1]) && !/^(tea|glass|rice|water|steel|paper|clay|sand|sugar|flour|wood|rubber|plastic|cement|metal|oil|milk|juice|coffee|wheat|dough|ice|gas|fuel|salt|cotton|wool)$/.test(m[1].replace(/^(the|these|those) /, '')) ? 'are' : 'is') + ' ' + m[2] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2]; }, x: function(m){ return m[1] + ' ' + (/(s|ves)$/.test(m[1]) && !/^(tea|glass|rice|water|steel|paper|clay|sand|sugar|flour|wood|rubber|plastic|cement|metal|oil|milk|juice|coffee|wheat|dough|ice|gas|fuel|salt|cotton|wool)$/.test(m[1].replace(/^(the|these|those) /, '')) ? 'are' : 'is') + ' ' + m[2]; },
    skip: function(m, c){ var pt = prevTok(c); return /^(is|are|was|were|be|been|being|am)$/.test(m[1].replace(/^(the|these|those) /, '')) || /^(is|are|was|were|be|been|being|get|gets|got|has|have|had|will|can|may|must|should|could|would|that|which|who|whom|after|before|when|once|until)$/.test(pt) || /^(the|a|an)$/.test(m[1].trim()) || /^(then|also|finally|next|first|and|but|or)$/.test(m[1]); } });
// quy trình: and + V nguyên mẫu (song song bị động)
RP('pv_and_bare', 12, "\\band (mix|send|cut|pack|package|transport|ship|dry|heat|cool|wash|sort|store|fill|press|bake|place|collect|crush|grind|melt|pour|move|deliver|load|boil|clean|peel|remove|check|test|treat|filter|roll|seal|bottle|can|label|add|put|stack|distribute|export|import|use) (in|into|by|to|at|for|on|onto|from|through|with|together|before|after|the|a|an)\\b",
  function(m){ return 'Quy trình dùng BỊ ĐỘNG song song: "and ' + m[1] + '" → "and ' + sp_pp(m[1]) + '" (cùng dạng V3 với động từ bị động phía trước).'; },
  { f: function(m){ return 'and ' + m[1]; }, x: function(m){ return 'and ' + sp_pp(m[1]); }, skip: function(m, c){ var s = sentOf(c); return !(/\b(is|are|was|were|be|been)\b/.test(s) || /\b(packed|packaged|transported|delivered|sent|shipped|cut|mixed|dried|heated|cooled|washed|sorted|stored|processed|filled|pressed|baked|placed|collected|crushed|ground|melted|poured|moved|stacked|loaded|boiled|cleaned)\b/.test(s)) || /\b(workers?|people|they|we|he|she|machines?)\s+[a-z]+\s*$/.test(before(c).trim()) && false; } });


// modal + (adv) + to + V (must also to limit)
IR('modal_to_gen', 8, "\\b(can|could|would|should|must|may|might|shall) ((?:also |often |usually |always |never |even |still |just |really |only |not )?)to ([a-z]+)\\b",
  function(m){ return 'Sau modal "' + m[1] + '" KHÔNG dùng "to": "' + m[1] + ' ' + m[2] + 'to ' + m[3] + '" → "' + m[1] + ' ' + m[2] + m[3] + '".'; },
  { f: function(m){ return m[1] + ' ' + m[2] + 'to ' + m[3]; }, x: function(m){ return m[1] + ' ' + m[2] + m[3]; }, skip: function(m){ return !V_ok(m[3]); } });
// many/most/some/all/few/several/both of them/the N + V-s
IR('quant_of_vs', 5, "\\b(many|most|some|all|few|several|both) of (?:them|us|you|these|those|the [a-z]+s|their [a-z]+s|his [a-z]+s|our [a-z]+s|my [a-z]+s) ((?:also |often |usually |always |never |even |still |just )?)([a-z]{3,}s)\\b",
  function(m){ var b = third2base(m[3]); return '"' + m[1] + ' of …" → chủ ngữ SỐ NHIỀU → động từ KHÔNG thêm -s: "' + m[3] + '" → "' + b + '".'; },
  { f: function(m){ return m[3]; }, x: function(m){ return third2base(m[3]); }, skip: function(m){ var w = m[3]; return !fin3(w) || isPlN(w) || !!NOUNISH_S[w] || /^(is|was|has|does|this|his|its|us|yes|as|always|sometimes|perhaps|besides|thus|means|goes|says|makes|gives|takes)$/.test(w); } });
// plural subject + doesn't/hasn't/isn't/wasn't
IR('pl_subj_neg', 5, "\\b(they|we|you|[a-z]{3,}s|people|children|men|women) (doesn't|does not|hasn't|has not|isn't|is not|wasn't|was not)\\b",
  function(m){ var f = ({ "doesn't": "don't", 'does not': 'do not', "hasn't": "haven't", 'has not': 'have not', "isn't": "aren't", 'is not': 'are not', "wasn't": "weren't", 'was not': 'were not' })[m[2]]; return 'Chủ ngữ SỐ NHIỀU "' + m[1] + '" → "' + m[2] + '" → "' + f + '".'; },
  { f: function(m){ return m[0]; }, x: function(m){ return m[1] + ' ' + ({ "doesn't": "don't", 'does not': 'do not', "hasn't": "haven't", 'has not': 'have not', "isn't": "aren't", 'is not': 'are not', "wasn't": "weren't", 'was not': 'were not' })[m[2]]; },
    skip: function(m, c){ var w = m[1]; if(!/^(they|we|you)$/.test(w) && (!isPlN(w) || capMid(c, w))) return true; if(/^(this|his|its|us|yes|as|always|news|series|species|economics|politics|physics|mathematics|means|goods)$/.test(w)) return true; if(PREP_W[prevTok(c)] && !/^(they|we|you)$/.test(w)) return true; return !/^(they|we|you)$/.test(w) && (subjVerbBefore(c) || gerSubj(c)); } });
// there is/was + nhiều/số nhiều
IR('there_is_pl', 5, "\\bthere (is|was|has been) ((?:too |so |very |quite |really )?)(many|several|few|numerous|various|a few|two|three|four|five|six|seven|eight|nine|ten|dozens of|hundreds of|thousands of|millions of|a lot of|lots of|a number of|a large number of|plenty of|more|fewer|other) ?([a-z]*)",
  function(m){ var v = ({ is: 'are', was: 'were', 'has been': 'have been' })[m[1]]; return '"There + be" chia theo danh từ đứng SAU: "' + (m[3] + ' ' + m[4]).trim() + '" là số nhiều → "there ' + v + '".'; },
  { f: function(m){ return 'there ' + m[1]; }, x: function(m){ return 'there ' + ({ is: 'are', was: 'were', 'has been': 'have been' })[m[1]]; },
    skip: function(m){ var q = m[3]; var nx = m[4]; if(/^(a lot of|lots of|a number of|a large number of|plenty of|more|fewer|other)$/.test(q)) return !isPlN(nx); if(/^(many|several|few|numerous|various|a few)$/.test(q)) return !!nx && !isPlN(nx) && !/^(of|more|other|different|new|big|large|serious|major|great|good|bad)$/.test(nx) && false; return false; } });
// more + danh từ đếm được số ít
IR('more_sg', 4, "\\bmore ((?:[a-z]+ )?)(" + CNT_SG + ")\\b(?!s\\b|'|-)",
  function(m){ var n = m[2]; return '"more" + danh từ đếm được phải dùng SỐ NHIỀU: "more ' + (m[1] + n).trim() + '" → "more ' + (m[1] + plural(n)).trim() + '".'; },
  { f: function(m){ return 'more ' + m[1] + m[2]; }, x: function(m){ return 'more ' + m[1] + plural(m[2]); },
    skip: function(m, c){ var a = m[1].trim(); if(a && !LESS_ADJ[a] && !ADJ_NP[a] && !/(al|ful|ive|ous|ed|ing|ic|er|est|ish)$/.test(a)) return true; var pt = prevTok(c); if(/^(one|another|any|no|a|an|the|much|many|far|even|still|slightly|bit|lot|two|three|four|five|once|twice|day|week|year|month|hour|there|is|was|isn't|wasn't)$/.test(pt) && !/^(is|was|there)$/.test(pt) || /^(year|day|week|month|hour|time|way|part|case|example|kind|type|form|point|step|stage|place|change|difference)$/.test(m[2])) return true; var nx = nextTok2(c, m); if(nx && !/^[,.;:!?)]$/.test(nx) && !FW_NEXT[nx] && !VB_NEXT[nx] && !isBase(nx) && !/^(also|often|usually|always|never|still|only|just|may|might|can|could|would|should|will|tend|find|think|believe|prefer|like|want|need|have|has|is|are|was|were|do|does|did|of|in|on|at|for|with|from|to|by|who|which|that|and|or|but|than|as)$/.test(nx)) return true; return false; } });
// than + danh từ số ít không mạo từ
IR('than_bare_sg', 1, "\\bthan (" + CNT_SG + ")\\b(?!s\\b|'|-)",
  function(m){ var n = m[1]; return 'Sau "than" danh từ đếm được số ít cần mạo từ hoặc dùng SỐ NHIỀU (nói chung): "than ' + n + '" → "than ' + plural(n) + '" (hoặc "than a ' + n + '").'; },
  { f: function(m){ return 'than ' + m[1]; }, x: function(m){ return 'than ' + plural(m[1]); }, skip: function(m, c){ var nx = nextTok2(c, m); return !!nx && !/^[,.;:!?)]$/.test(nx) && !FW_NEXT[nx] && !VB_NEXT[nx] && !isBase(nx) && !/^(and|or|but|in|on|at|for|with|from|to|by|who|which|that|do|does|did|is|are|was|were|can|will|may|has|have|had)$/.test(nx); } });

var PROPER = /\b(vietnam|vietnamese|english|american|america|asia|asian|europe|european|china|chinese|japan|japanese|korea|korean|london|hanoi|australia|australian|french|france|germany|german|singapore|thailand|india|indian|russia|russian|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|facebook|youtube|tiktok|google)\b/g;

function normalize(raw){ return String(raw).replace(/[\u2018\u2019\u00b4`]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase(); }

function check(raw, opt){ opt = opt || {};
  var low = normalize(raw), out = [], seen = {};
  function push(e){ if(e._a != null){ for(var oi = 0; oi < out.length; oi++){ var o = out[oi]; if(o._a != null && o._s === e._s && o._a < e._b && e._a < o._b && (o.t[0] === e.t[0] || (Math.min(o._b, e._b) - Math.max(o._a, e._a)) >= 0.8 * Math.min(o._b - o._a, e._b - e._a) && Math.min(o._b - o._a, e._b - e._a) >= 0.6 * Math.max(o._b - o._a, e._b - e._a))){ if(!o.x && e.x) out[oi] = e; return; } } } var w = e.f.toLowerCase().split(' '); var k = e.t[0] + '|' + e.f.toLowerCase(); var k2 = e.t[0] + '|~' + w[w.length - 1]; if(seen[k] || (e.t[0] === 5 && seen[k2])) return; seen[k] = 1; seen[k2] = 1; out.push(e); }
  var SENTS = low.match(/(?:[^.!?]|[.!?](?![\s]|$))+[.!?]*/g) || [low];
  SENTS = SENTS.map(function(x){ return x.trim(); }).filter(Boolean);
  (opt.process ? RULES.concat(PROC) : RULES).forEach(function(r){
   if(r.style && !opt.style) return;
   SENTS.forEach(function(low, si){
    r.re.lastIndex = 0; var m, guard = 0;
    while((m = r.re.exec(low)) && guard++ < 50){
      if(m[0] === ''){ r.re.lastIndex++; continue; }
      var c = { low: low, idx: m.index, raw: raw };
      var skip = false; try{ skip = r.skip && r.skip(m, c); }catch(e){ skip = true; }
      if(skip) continue;
      var f = ''; try{ f = (r.f ? r.f(m) : m[0]).trim(); }catch(e){ f = m[0].trim(); }
      var msg = ''; try{ msg = r.msg(m, c); }catch(e){ msg = 'Lỗi ngữ pháp: "' + f + '".'; }
      var xx = ''; try{ xx = r.x ? (r.x(m, c) || '') : ''; }catch(e){ xx = ''; }
      var fp = low.indexOf(f.toLowerCase(), Math.max(0, m.index - 1)); var ev = { t: [r.t], m: msg, p: r.p, f: f, id: r.id, x: xx }; if(fp >= 0 && fp < m.index + m[0].length + 1){ ev._s = si; ev._a = fp; ev._b = fp + f.length; } push(ev);
      if(r.re.lastIndex <= m.index) r.re.lastIndex = m.index + 1;
    }
   });
  });
  try{ repeatArt(low, push); }catch(e){}
  try{ spellAuto(raw, push, {}); }catch(e){}
  try{ var rr = String(raw), im, ire = /(^|[\s"(,;:.])i(?=[\s',.!?;:])/g; while((im = ire.exec(rr))){ if(im[1] === '(' ) continue; var nxt = rr.slice(im.index + im[0].length).trim().split(/\s+/)[0] || ''; push({ t: [20], m: 'Đại từ "I" (tôi) luôn viết HOA: "i ' + nxt + '" → "I ' + nxt + '".', p: 1, f: ('i ' + nxt).trim(), id: 'lower_i', x: ('I ' + nxt).trim() }); } }catch(e){}
  var pm, rawS = String(raw);
  PROPER.lastIndex = 0;
  while((pm = PROPER.exec(rawS))){ if(pm[0] === pm[0].toLowerCase() && !/^(may)$/.test(pm[0])) push({ t: [20], m: 'Tên riêng / ngôn ngữ / quốc tịch / tháng phải viết hoa: "' + pm[0] + '" → "' + pm[0].charAt(0).toUpperCase() + pm[0].slice(1) + '".', p: 1, f: pm[0] }); }
  return out;
}
root.GRAM_PLUS = { check: check, _rules: RULES, _dbg: { I8_has: I8_has, plStem: plStem, NOT_PL: NOT_PL, isPlN: isPlN, V_ok: V_ok, third2base: third2base, fin3: fin3 } };
})(typeof window !== 'undefined' ? window : globalThis);
