/* Thị trấn, bộ đọc bài Task 1 và bài mẫu. Không đụng tới giao diện nên chạy được bằng node (thu.js). */
(function(G){
'use strict';
/* loại công trình: tên trên map, cách gọi (số nhiều: pl), nhóm để tính xu hướng */
const T={
 trees:{n:'Trees',w:['trees','woodland','woods','forest','wooded area'],pl:/^(trees|woods)$/,g:'green',the:'the trees',a:'trees'},
 farm:{n:'Farmland',w:['farmland','farm land','farm','fields','agricultural land'],pl:/^fields$/,g:'green',the:'the farmland',a:'farmland'},
 park:{n:'Park',w:['public park','park'],g:'green',the:'the park',a:'a park'},
 houses:{n:'Houses',w:['housing estate','residential area','residential estate','houses','homes','housing'],pl:/^(houses|homes)$/,g:'home',the:'the houses',a:'a housing estate'},
 flats:{n:'Flats',w:['apartment blocks','apartment block','apartment buildings','apartment building','blocks of flats','block of flats','apartments','flats'],pl:/^(apartment blocks|apartment buildings|blocks of flats|apartments|flats)$/,g:'home',the:'the flats',a:'a block of flats'},
 shops:{n:'Shops',w:['row of shops','small shops','shops','stores'],pl:/^(small shops|shops|stores)$/,g:'shop',the:'the shops',a:'a row of shops'},
 market:{n:'Supermarket',w:['supermarket'],g:'shop',the:'the supermarket',a:'a supermarket'},
 hotel:{n:'Hotel',w:['hotel'],g:'shop',the:'the hotel',a:'a hotel'},
 office:{n:'Offices',w:['office block','office building','office blocks','office buildings','offices'],pl:/^(office blocks|office buildings|offices)$/,g:'shop',the:'the offices',a:'an office block'},
 school:{n:'School',w:['school'],g:'pub',the:'the school',a:'a school'},
 hosp:{n:'Hospital',w:['hospital'],g:'pub',the:'the hospital',a:'a hospital'},
 sport:{n:'Sports centre',w:['sports centre','sport centre','sports center','leisure centre'],g:'pub',the:'the sports centre',a:'a sports centre'},
 factory:{n:'Factory',w:['factory'],g:'ind',the:'the factory',a:'a factory'},
 carpark:{n:'Car park',w:['car park','parking lot','carpark'],g:'pub',the:'the car park',a:'a car park'}};
const GR={green:['Mảng xanh','natural land'],home:['Nhà ở','housing'],shop:['Mua bán, dịch vụ','commercial buildings'],pub:['Tiện ích công cộng','public facilities'],ind:['Công nghiệp','industry']};
/* tám khu đất: vị trí để viết, những cách nói vị trí chấp nhận được */
const P={nw:{l:'in the north-west',ok:['nw','n','w'],v:'tây bắc',r:'n'},n:{l:'in the north',ok:['n','c'],v:'phía bắc',r:'n'},ne:{l:'in the north-east',ok:['ne','n','e'],v:'đông bắc',r:'n'},w:{l:'in the west',ok:['w'],v:'phía tây',r:'s'},c:{l:'in the centre',ok:['c'],v:'trung tâm',r:'s'},e:{l:'in the east',ok:['e'],v:'phía đông',r:'s'},sw:{l:'in the south-west',ok:['sw','s','w'],v:'tây nam',r:'b'},se:{l:'in the south-east',ok:['se','s','e'],v:'đông nam',r:'b'}};
const PK=Object.keys(P),NAMES=['Brentham','Oakford','Millbrook','Westbury','Ashdale','Redhill','Lynton','Harwick'];
/* mốc thời gian */
const KY={now:{a:'1995',b:'today',vi:'Quá khứ tới hiện nay',A:'1995',B:'Hiện nay',ask:'between 1995 and the present day'},past:{a:'1990',b:'2010',vi:'Hai năm trong quá khứ',A:'1990',B:'2010',ask:'between 1990 and 2010'},fut:{a:'now',b:'2035',vi:'Hiện nay tới tương lai',A:'Hiện nay',B:'2035',ask:'now and the plans for its development by 2035'}};
/* st: {p:{nw:{t,b}|null}, road, br} */
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clone=s=>JSON.parse(JSON.stringify(s));
function dau(seed){const r=rng(seed),mix=a=>a.map(x=>[r(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);const L=mix(['trees','trees','farm','farm','houses','school',r()<.5?'shops':'factory',null]),st={p:{},road:0,br:0};PK.forEach((k,i)=>st.p[k]=L[i]?{t:L[i],b:0}:null);return st}
/* web vẽ giúp: sáu tới tám thay đổi có hướng rõ */
function ve(st,seed){const r=rng(seed*7+3),s=clone(st),mix=a=>a.map(x=>[r(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),used=Object.values(s.p).filter(Boolean).map(x=>x.t),pool=mix(['flats','market','hotel','carpark','hosp','sport','office','park']).filter(t=>!used.includes(t));let n=0,gi=0;
 for(const k of mix(PK)){const c=s.p[k];if(c&&(c.t==='trees'||c.t==='farm')){if(gi++===3)continue;s.p[k]={t:gi===1?'houses':pool.pop(),b:0};if(gi===1&&used.includes('houses'))s.p[k].t='flats',pool.splice(pool.indexOf('flats')>>>0,1);n++}else if(c&&(c.t==='school'||c.t==='houses')&&r()<.6){c.b=1;n++}else if(!c&&r()<.7){s.p[k]={t:pool.pop(),b:0};n++}else if(c&&(c.t==='shops'||c.t==='factory')&&r()<.75){s.p[k]=r()<.8?{t:pool.pop(),b:0}:null;n++}}
 if(r()<.75)s.road=1;if(r()<.35)s.br=1;return doi(st,s).length<5&&seed<1e9?ve(st,seed+1e6):s}
/* những gì đã đổi */
function doi(a,b){const L=[];PK.forEach(k=>{const x=a.p[k],y=b.p[k];if(!x&&!y)return;if(!x)L.push({k,ty:'add',n:y.t});else if(!y)L.push({k,ty:'gone',o:x.t});else if(x.t!==y.t)L.push({k,ty:'rep',o:x.t,n:y.t});else if(y.b>x.b)L.push({k,ty:'big',o:x.t})});if(b.road>a.road)L.push({k:'road',ty:'road'});if(b.br>a.br)L.push({k:'br',ty:'br'});return L}
/* bao nhiêu khu cho mỗi nhóm */
function dem(s){const o={green:0,home:0,shop:0,pub:0,ind:0};PK.forEach(k=>{const x=s.p[k];if(x)o[T[x.t].g]++});return o}
/* mức nổi bật của một thay đổi: đổi hẳn công năng của khu đất là nổi nhất */
const nang=c=>c.ty==='rep'?(T[c.o].g!==T[c.n].g?3:2):c.ty==='big'?1:2;
function huong(a,b){const x=dem(a),y=dem(b),L=Object.keys(x).map(g=>({g,d:y[g]-x[g]})).filter(z=>z.d).sort((p,q)=>Math.abs(q.d)-Math.abs(p.d));return L}

/* ================= đọc bài viết ================= */
const V={BUILD:['built','constructed','erected','added','created','opened','introduced','established','set up','developed'],GONE:['demolished','knocked down','pulled down','torn down','cut down','chopped down','removed','cleared','felled','destroyed'],REP:['replaced','converted','turned','transformed','redeveloped'],BIG:['enlarged','expanded','extended','lengthened','widened']};
const VA=Object.values(V).flat();
const BASE={build:'built',construct:'constructed',erect:'erected',add:'added',create:'created',open:'opened',demolish:'demolished',remove:'removed',clear:'cleared',replace:'replaced',convert:'converted',turn:'turned',transform:'transformed',enlarge:'enlarged',expand:'expanded',extend:'extended',cutted:'cut',builded:'built',builds:'built'};
const NOM=[[/\b(construction|addition|introduction|creation|opening|appearance|building|development) of\b/,'BUILD'],[/\b(demolition|removal|loss|disappearance|clearance) of\b/,'GONE'],[/\b(expansion|enlargement|extension) of\b/,'BIG'],[/\breplacement of\b/,'REP']];
const E=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),at=(t,w,i0)=>{const m=new RegExp('(^|[^a-z])('+E(w)+')(?![a-z])').exec(t.slice(i0||0));return m?m.index+m[1].length+(i0||0):-1};
/* mọi danh từ trong câu, cụm dài che cụm ngắn (car park che park) */
function danh(t){const L=[];let s=t;const all=[];for(const k in T)T[k].w.forEach(w=>all.push([w,k]));all.push(['main road','road'],['road','road'],['second bridge','br'],['new bridge','br'],['another bridge','br'],['bridge','br0'],['footbridge','br']);all.sort((a,b)=>b[0].length-a[0].length);for(const[w,k]of all){let i;while((i=at(s,w))>=0){L.push({k,w,i});s=s.slice(0,i)+'#'.repeat(w.length)+s.slice(i+w.length)}}return L.sort((a,b)=>a.i-b.i)}
/* vị trí nêu trong câu */
function viTri(t){const L=[],re=/\b(?:in|to|on|at|towards|across) the (?:far |very )?(north|south|east|west|centre|center|middle|heart)(?:ern)?(?:[- ]?(east|west)(?:ern)?)?( (?:side |part |corner |end )?of the ([a-z]+(?: [a-z]+)?))?/g;let m;while(m=re.exec(t)){const d=/^[cmh]/.test(m[1])?'c':m[1][0]+(m[2]?m[2][0]:'');if(m[4]&&/^(main road|road)/.test(m[4]))L.push({rel:'road',d});else if(m[4]&&/^river/.test(m[4]))L.push({rel:'river',d});else if(m[4]&&!/^(village|town|city|area|map|site|region|settlement|place)/.test(m[4])&&!/(side|part|corner|end) of/.test(m[0]))L.push({rel:'x'});else L.push({d})}const c=/\b(central|town centre|village centre|town center)\b/.test(t);if(c&&!L.length)L.push({d:'c'});if(/\b(next to|opposite|near|beside|close to|adjacent|alongside|along|between|behind|in front of|across the river|by the river|on the site|where the|in (its|their) place|instead)\b/.test(t))L.push({rel:'x'});return L}
const hopVT=(k,L)=>{const p=P[k];return!p||!L.some(v=>v.rel==='x'?0:v.rel==='road'?(v.d==='n'?p.r!=='n':v.d==='s'?p.r==='n':0):v.rel==='river'?(v.d==='s'?p.r!=='b':v.d==='n'?p.r==='b':0):!p.ok.includes(v.d))};
const tachCau=s=>{const L=[];s.replace(/[^.!?\n]+[.!?]?/g,m=>{if(/[a-z]/i.test(m))L.push(m.trim());return''});return L};
/* một câu thành các mệnh đề có động từ riêng */
function menhDe(c){const t=c.replace(/[’‘]/g,"'"),R=/\s*(?:;|,?\s*\b(?:while|whereas|although|but|meanwhile|as)\b|,\s*(?:and|with)\b|\s+and\b(?=\s+(?:the|a|an|its|another|one|two|some|new|several)\b[^,;]*\b(?:was|were|has|have|had|will|is|are)\b))\s*/i,L=[];let s=t,g=0;while(g++<9){const m=R.exec(s);if(!m)break;const a=s.slice(0,m.index),b=s.slice(m.index+m[0].length);L.push(a);s=b}L.push(s);return L.filter(x=>/[a-z]/i.test(x))}
const OV=/^(overall|in general|generally|it is (clear|evident|noticeable|apparent)|it can be seen|in summary|to sum up|what stands out|looking at the|the most (noticeable|significant|striking|notable|obvious|dramatic)|as an overview)/i,MO=/\b(maps?|plans?|diagrams?|pictures?)\b.*\b(show|shows|illustrate|illustrates|compare|compares|depict|depicts|give|gives|present|presents|describe|describes|demonstrate|demonstrates|outline|outlines)\b/i,GIU=/\b(unchanged|the same|remain|remains|remained|not changed|no change|untouched|still (stands|stand|there|exists)|intact)\b/i;
const THI={now:{sg:['was','has been'],pl:['were','have been']},past:{sg:['was','had been'],pl:['were','had been']},fut:{sg:['will be'],pl:['will be']}};
/* đọc một mệnh đề. ch: danh sách thay đổi thật. Trả {c,o,n} (thay đổi khớp; đã nói cái cũ mất, cái mới hiện) hoặc {e: lỗi} */
function doc(cl,ch,ky,truoc){
 let t=' '+cl.toLowerCase().replace(/[(),"“”:]/g,' ').replace(/\s+/g,' ').trim()+' ',N=danh(t);const VT=viTri(t),K=THI[ky];
 if(GIU.test(t))return{giu:N.map(x=>x.k)};
 /* loại động từ */
 let v=null;VA.forEach(w=>{let i=at(t,w);if(i>=0&&(!v||i<v.i))v={i,w,c:Object.keys(V).find(c=>V[c].includes(w))}});
 const raw=/\b(was|were|is|are|be|been)\s+([a-z]+)\b/.exec(t);if(raw&&BASE[raw[2]])return{e:'Sau “'+raw[1]+'” phải là V3: “'+raw[1]+' '+BASE[raw[2]]+'”.'};
 let nom=null;for(const[r,c]of NOM){const m=r.exec(t);if(m&&N.some(x=>x.i>m.index)){nom={i:m.index,c,e:m.index+m[0].length};break}}
 const act=/\b(gave way to|given way to|give way to|giving way to|made way for|make way for|became|become|turned into|appeared|sprang up|disappeared|vanished|there (?:is|are) now|now stands?|there will be|will stand|can now be (?:seen|found)|is now home to|expanded|grew|extends?|now runs)\b/.exec(t);
 if(!N.length)return v||act?{im:1}:{};
 const find=(f,ks)=>{let L=ch.filter(f);if(!L.length)return null;const M=L.filter(c=>hopVT(c.k,VT));if(!M.length)return{sai:L[0]};return{c:M.find(c=>!truoc.has(c.k))||M[0],nh:M.length>1&&!VT.length}};
 const vn=k=>T[k]?T[k].n.toLowerCase():k==='road'?'main road':'bridge',loc=k=>P[k]?P[k].l:'';
 const chot=(r,o,n)=>!r?null:r.sai?{e:'Sai vị trí. Trên map, chỗ này nằm '+loc(r.sai.k)+'.',c:r.sai,vt:1}:{c:r.c,o,n,nhap:r.nh,vt0:!VT.length&&!!P[r.c.k]};
 /* road, school… hay đứng sau giới từ làm mốc: bỏ khỏi vai chủ ngữ */
 const moc=x=>/\b(of|to|near|beside|opposite|along|from|by|across|behind|between|with|for|into)( the| its)?( main| old| new| existing)? $/.test(t.slice(0,x.i));
 const vi=nom&&(!v||nom.i<v.i||!N.some(x=>x.i<v.i&&!moc(x)))?nom:v&&(!act||v.i<=act.index||/^(make|made) way for|^turned into/.test(act[0])||N.some(x=>x.i<v.i))?v:act?{i:act.index,w:act[0],act:1}:v;
 if(!vi){return{}}
 const tr=N.filter(x=>x.i<vi.i),sau=N.filter(x=>x.i>vi.i),S=nom===vi?sau[0]:tr.filter(x=>!moc(x))[0]||tr[0],pl=S&&T[S.k]&&T[S.k].pl?T[S.k].pl.test(S.w):false;
 const sg=pl?'pl':'sg',be=K[sg][0];
 /* thì, bị động, số ít số nhiều cho động từ V3 */
 if(v&&vi===v&&S){
  const pre=t.slice(S.i,v.i),b=/\b(was|were|is|are|has been|have been|had been|will be|would be|will have been|(?:is|are) (?:going|planned|expected|set|due|scheduled|likely) to be|(?:is|are) to be|has|have|been|had|will|be)\s+(?:(?:\w+ly|also|then|later|all|both|now|since)\s+)*$/.exec(pre),re=/\b(which|that|and) (was|were|has been|have been|had been|will be)\b/.test(pre),B=b&&b[1];
  const actv=v.w==='replaced'&&!B&&sau.length&&!/\bby\b/.test(t.slice(v.i)),own=/^(expanded|extended|widened)$/.test(v.w)&&!B;
  if(actv){const o=sau.find(x=>!moc(x))||sau[0],r=chot(find(c=>c.ty==='rep'&&c.n===S.k&&c.o===o.k),1,1);return r||{e:ch.some(c=>c.ty==='rep'&&c.o===S.k)?'Câu đang bị ngược: cái mới đứng trước “replaced”, hoặc viết “'+T[S.k].the+' '+be+' replaced by …”.':'Trên map không có thay đổi này. Xem lại hai map.'}}
  if(!own&&!re){
   if(!B)return{e:'“'+S.w+'” không tự làm việc đó, cần bị động: “'+be+' '+v.w+'”.'};
   if(/^(has|have|been|had|be|will)$/.test(B))return{e:'Thiếu chữ, viết đủ: “'+K[sg][K[sg].length-1]+' '+v.w+'”.'};
   const fut=/^(will|would|is (going|planned|expected|set|due|scheduled|likely|to)|are (going|planned|expected|set|due|scheduled|likely|to))/.test(B);
   if(ky==='fut'?!fut:fut)return{e:ky==='fut'?'Map sau là kế hoạch tương lai: “will be '+v.w+'”.':'Đề này không nói về tương lai: “'+be+' '+v.w+'”.'};
   if(ky!=='fut'){if(/^(is|are)$/.test(B))return{e:'Đây là thay đổi đã xảy ra, không dùng hiện tại đơn: “'+K[sg].join(' '+v.w+'” hoặc “')+' '+v.w+'”.'};
    if(ky==='past'&&/^(has|have) been/.test(B))return{e:'Cả hai năm đều trong quá khứ, nên dùng “'+be+' '+v.w+'”, không dùng “'+B+'”.'};
    const hang=/\b(row|area|group|line|block|number) of [a-z ]*$/.test(t.slice(0,S.i));if(!hang&&!/ and /.test(t.slice(0,v.i))){if(/^(was|has been)$/.test(B)&&pl||/^(were|have been)$/.test(B)&&!pl)return{e:'“'+S.w+'” là số '+(pl?'nhiều':'ít')+', đi với “'+K[sg][/been/.test(B)?1:0]+'”.'}}}
  }}
 const thieu=x=>{if(!x||!T[x.k]||(T[x.k].pl&&T[x.k].pl.test(x.w))||/^(farmland|farm land|housing|woodland|agricultural land)$/.test(x.w))return'';const w=t.slice(0,x.i).trim().split(' ').slice(-4);return w.some(z=>/^(a|an|the|its|this|that|one|another|new-look|each|no|any)$/.test(z))?'':'Thiếu mạo từ trước “'+x.w+'”.'};
 const tra=(r,...L)=>{if(!r)return null;if(!r.e)for(const x of L){const m=thieu(x);if(m){r.w=m;break}}return r};
 const khong={e:'Trên map không thấy thay đổi này. So lại hai map xem em đang tả chỗ nào.',lac:1};
 /* đường và cầu */
 const rd=S&&S.k==='road'||nom===vi&&sau[0]&&sau[0].k==='road';
 if(rd&&(vi.c==='BIG'||act&&/extend|expand|runs/.test(act[0]))){const c=ch.find(c=>c.ty==='road');if(!c)return khong;if(!/\beast/.test(t))return{e:'Đường kéo dài về hướng nào? Thêm “to the east”.',c};return{c,o:1,n:1}}
 const br=N.find(x=>x.k==='br'||x.k==='br0');if(br&&(vi.c==='BUILD'||act&&/^appeared|there|stand|seen/.test(act[0]))&&(!S||S.k[0]==='b'&&S.k[1]==='r')){const c=ch.find(c=>c.ty==='br');if(!c)return khong;return tra({c,o:1,n:1},null)}
 const NT=N.filter(x=>T[x.k]),X=S&&T[S.k]?S:NT.find(x=>!moc(x))||NT[0];if(!X)return{};
 const khac=NT.filter(x=>x!==X&&x.k!==X.k),Y=khac.find(x=>ch.some(c=>c.ty==='rep'&&(c.o===X.k&&c.n===x.k||c.n===X.k&&c.o===x.k)));
 /* A thành B */
 const thanh=vi.c==='REP'||act&&/way|becam|become|turned into/.test(act[0])||/\b(make way for|give way to|replaced by|replaced with|converted into|turned into)\b/.test(t);
 if(thanh){
  if(!khac.length){const c0=ch.find(c=>c.ty==='rep'&&c.o===X.k);return{e:/converted|turned|transformed/.test(vi.w)?'Biến thành cái gì? Thêm “into …”.':'Bị thay bằng cái gì? Thêm “by …”.',c:c0}}
  if(vi.w==='replaced'&&vi===v&&!/\b(by|with)\b/.test(t.slice(v.i)))return{e:'“replaced” đi với “by”.'};
  if(/^(converted|transformed)$/.test(vi.w)&&!/\binto\b/.test(t.slice(vi.i)))return{e:'“'+vi.w+'” đi với “into”.'};
  const r=tra(chot(find(c=>c.ty==='rep'&&c.o===X.k&&khac.some(y=>y.k===c.n)),1,1),X,Y);if(r)return r;
  if(ch.some(c=>c.ty==='rep'&&c.n===X.k&&khac.some(y=>y.k===c.o)))return{e:'Câu đang bị ngược. Trên map, '+T[Y?Y.k:khac[0].k].the.replace('the ','')+' mới là cái cũ.'};
  return khong}
 if(vi.c==='BIG'||act&&/expanded|grew/.test(act[0])){const r=tra(chot(find(c=>c.ty==='big'&&c.o===X.k),1,1),X);return r||khong}
 if(vi.c==='BUILD'||act&&/^appeared|sprang|there|stand|seen|home/.test(act[0])){
  const Z=act&&vi.act?NT.filter(x=>x.i>vi.i).concat(X):[X],z=Z[0];
  const r=tra(chot(find(c=>(c.ty==='add'||c.ty==='rep')&&c.n===z.k),khac.some(y=>ch.some(c=>c.n===z.k&&c.o===y.k)),1),z);
  if(r&&!r.e&&r.c.ty==='add')r.o=1;if(r)return r;if(ch.some(c=>c.o===z.k))return{e:'“'+z.w+'” có sẵn từ đầu, không phải mới xây.'};return khong}
 if(vi.c==='GONE'||act&&/disappeared|vanished/.test(act[0])){
  const r=tra(chot(find(c=>(c.ty==='gone'||c.ty==='rep')&&c.o===X.k),1,0),X);if(r&&!r.e&&r.c.ty==='gone')r.n=1;if(r)return r;return khong}
 return{}}
/* cả bài */
const TU={urban:/\b(built[- ]?up|urban|urbani[sz]ed|modern|moderni[sz]ed|developed|development|developments|infrastructure|transform(ed|ation)|dramatic|significant|considerabl[ey]|substantial(ly)?|major)\b/i,green:/\b(natural|green|greenery|rural|vegetation|countryside|trees|farmland|open space|nature|agricultural)\b/i,home:/\b(residential|housing|houses|homes|population|accommodation|flats|apartments?)\b/i,shop:/\b(commercial|shops?|shopping|business(es)?|tourism|offices|services)\b/i,pub:/\b(public|facilities|amenities|leisure|recreation(al)?|services|community)\b/i,ind:/\b(industr(y|ial)|factor(y|ies))\b/i};
function bai(txt,a,b,ky){
 const ch=doi(a,b),S=tachCau(txt),co={},seen=new Set(),loi=[],vb=new Set();let ov=[],giu=0,mo=0;const n=(txt.match(/[A-Za-z][A-Za-z'’-]*/g)||[]).length;
 S.forEach((s,i)=>{const s0=s.replace(/^\s*(however|finally|firstly|first|secondly|also|in addition|additionally|moreover|furthermore|meanwhile|since then|by contrast|in contrast|similarly|likewise|as for [a-z ]+|regarding [a-z ]+|turning to [a-z -]+|today|by (today|2010|2035)|in (1995|1990|2010|2035)),?\s+/i,'');
  if(MO.test(s)&&i<2){mo=1;return}if(OV.test(s)&&(i<3||!/^the most/i.test(s))){ov.push(s);if(GIU.test(s))giu=1;return}
  VA.forEach(w=>{if(at(' '+s.toLowerCase()+' ',w)>=0)vb.add(w)});const m=/\b(make|made|gave|give|given) way\b/i.exec(s);if(m)vb.add('make way for');
  menhDe(s0).forEach(c=>{const r=doc(c,ch,ky,seen);if(r.giu){giu=1;return}if(r.e){loi.push({s:c.trim(),m:r.e});return}if(r.c){const z=co[r.c.k]||(co[r.c.k]={o:0,n:0});if(r.o)z.o=1;if(r.n)z.n=1;if(r.c.ty==='rep'&&r.n&&z.o||r.c.ty!=='rep')seen.add(r.c.k);if(r.c.ty==='rep'&&r.n&&r.o)seen.add(r.c.k);if(r.w)loi.push({s:c.trim(),m:r.w,nhe:1});if(r.nhap)loi.push({s:c.trim(),m:'Có nhiều hơn một chỗ như vậy trên map. Thêm vị trí để người đọc biết chỗ nào.',nhe:1});z.vt=z.vt||!r.vt0}})});
 const du=c=>{const z=co[c.k];return!!z&&(c.ty==='rep'?z.o&&z.n||z.n:z.o||z.n)},ok=ch.filter(du);
 return{n,ch,co,ok,thieu:ch.filter(c=>!du(c)),kvt:ok.filter(c=>P[c.k]&&!co[c.k].vt),loi,ov:xemOv(ov.join(' '),a,b),giu,mo,vb:[...vb],doan:txt.split(/\n+/).filter(x=>x.trim()).length}}
/* overview: có nói hướng chung không, có sa vào chi tiết không */
function xemOv(s,a,b){if(!s.trim())return{co:0,m:'Chưa có overview. Thêm một hai câu nói hướng chung của cả thị trấn.'};
 const H=huong(a,b),hit=H.filter(h=>TU[h.g].test(s)),ct=viTri(' '+s.toLowerCase()+' ').filter(v=>v.d&&!v.rel).length,N=danh(s.toLowerCase()).filter(x=>T[x.k]).length,L=[];
 const up=/\b(more|increase|increased|growth|grew|rise|rose|gain|new|expan|expand\w*|added|additional|improv\w*|addition)\b/i,dn=/\b(less|fewer|loss|lost|decrease|decreased|decline|declined|reduc\w*|disappear\w*|made way|make way|gave way|giving way|replac\w*|at the expense|expense|making way|shrank|cut)\b/i;
 if(!TU.urban.test(s)&&!hit.length)return{co:1,ok:0,m:'Overview chưa nói được hướng chung. Nhìn bảng số: nhóm nào tăng nhiều nhất, nhóm nào mất nhiều nhất?'};
 const top=H[0];if(!hit.length&&H.length)return{co:1,ok:0,m:'Mới nói là có thay đổi lớn. Nói rõ hơn: '+(top.d>0?'cái gì tăng lên':'cái gì mất đi')+' nhiều nhất?'};
 for(const h of hit)if(h.d<0&&up.test(s)&&!dn.test(s)&&hit.length===1)return{co:1,ok:0,m:GR[h.g][0]+' giảm đi chứ không tăng. Xem lại bảng số.'};
 if(ct>1||N>3)return{co:1,ok:0,m:'Overview đang sa vào chi tiết. Để tên từng khu và vị trí cho thân bài, ở đây chỉ nói hướng chung.'};
 return{co:1,ok:1,m:'Overview nói được hướng chung'+(hit.some(h=>h===top)?', và trúng thay đổi lớn nhất.':'. Thay đổi lớn nhất là '+GR[top.g][0].toLowerCase()+', em có thể nhắc thêm.')}}
/* map mà người đọc hình dung được từ bài */
function hinhDung(a,b,R){const s=clone(a);R.ch.forEach(c=>{const z=R.co[c.k];if(!z)return;if(c.k==='road')s.road=1;else if(c.k==='br')s.br=1;else if(c.ty==='rep')s.p[c.k]=z.n?clone(b.p[c.k]):z.o?null:s.p[c.k];else s.p[c.k]=clone(b.p[c.k])});return s}

/* ================= bài mẫu cho đúng map của học sinh ================= */
function mau(a,b,ky,ten,loaiT){
 const ch=doi(a,b),K=KY[ky],Cp=s=>s[0].toUpperCase()+s.slice(1),H=huong(a,b),up=H.filter(h=>h.d>0),dn=H.filter(h=>h.d<0);let q=0;
 const be=pl=>ky==='fut'?'will be':ky==='past'?(pl?'were':'was'):(q++%2?(pl?'have been':'has been'):(pl?'were':'was')),pl=t=>/^(trees|houses|flats|shops|office)$/.test(t);
 const intro=ky==='fut'?'The two maps compare the '+loaiT+' of '+ten+' as it is now with the plans for its development by 2035.':'The two maps show how the '+loaiT+' of '+ten+' changed between '+(ky==='now'?'1995 and the present day.':'1990 and 2010.');
 const lst=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
 const fix=['the church','the river'].concat(PK.filter(k=>a.p[k]&&b.p[k]&&a.p[k].t===b.p[k].t&&a.p[k].b===b.p[k].b&&PK.filter(j=>b.p[j]&&b.p[j].t===b.p[k].t||a.p[j]&&a.p[j].t===b.p[k].t).length===1).slice(0,1).map(k=>T[a.p[k].t].the));
 const rem=ky==='fut'?'will remain':'remained',sb=ky==='fut'?'will become':'became',nn=L=>lst(L.map(h=>GR[h.g][1]));
 const bu=dn.some(h=>h.g==='green')||up.some(h=>h.g!=='green');
 let o='Overall, the '+loaiT+' '+(bu?sb+' '+(dn.some(h=>h.g==='green')?'much more built-up':'more developed'):(ky==='fut'?'will change':'changed')+' considerably');
 if(up.length&&dn.length)o+=', as '+nn(dn.slice(0,2))+' '+(ky==='fut'?'will give way to ':'gave way to ')+nn(up.slice(0,2));else if(up.length)o+=', with a clear increase in '+nn(up.slice(0,2));else if(dn.length)o+=', with a clear loss of '+nn(dn.slice(0,2));
 o+='. In contrast, '+lst(fix.slice(0,3))+' '+rem+' unchanged.';
 const cau=(c,i)=>{const L=P[c.k]?P[c.k].l+(P[c.k].r==='b'?', across the river,':''):'',Lc=L.replace(/,$/,''),O=c.o&&T[c.o],N=c.n&&T[c.n];
  if(c.k==='road')return'the main road, which '+(ky==='fut'?'currently ends':'originally ended')+' near the church, '+be(0)+' extended to the east';
  if(c.k==='br')return'a second bridge '+be(0)+' built across the river in the east';
  if(c.ty==='add')return N.a+' '+be(0)+' '+(i%2?'constructed':'built')+' on empty land '+Lc;
  if(c.ty==='gone')return O.the+' '+L+' '+be(pl(c.o))+' '+(c.o==='trees'?'cut down':c.o==='farm'||c.o==='park'||c.o==='carpark'?'cleared':'demolished')+', leaving the site empty';
  if(c.ty==='big')return O.the+' '+L+' '+be(pl(c.o))+' '+(i%2?'expanded':'enlarged');
  if(c.o==='trees')return'the trees '+L+' '+be(1)+' cut down to make way for '+N.a;
  if(c.o==='farm'||c.o==='park')return O.the+' '+L+' '+be(0)+' '+(i%2?'transformed':'converted')+' into '+N.a;
  return i%2?O.the+' '+L+' '+be(pl(c.o))+' demolished to make way for '+N.a:O.the+' '+L+' '+be(pl(c.o))+' replaced by '+N.a};
 const doan=(L,mo)=>{if(!L.length)return'';const s=L.slice().sort((x,y)=>nang(y)-nang(x)).map(cau);let r=mo+' '+s[0]+'.';for(let i=1;i<s.length;i++){if(i+1<s.length&&i%2){r+=' '+Cp(s[i])+', while '+s[i+1]+'.';i++}else r+=' '+(i===s.length-1?'Finally, '+s[i]:Cp(s[i]))+'.'}return r};
 const xua=rr=>{const L=PK.filter(k=>rr.includes(P[k].r)&&a.p[k]).map(k=>T[a.p[k].t].a.replace(/^trees$/,'woodland'));return[...new Set(L)]},Y0={now:'In 1995',past:'In 1990',fut:'At present'}[ky],mo=(x,rr)=>{const L=xua(rr);return Y0+', '+x+' '+(ky==='fut'?'is':'was')+' '+(L.length?'mainly occupied by '+lst(L):'largely undeveloped')+'. '};
 const A=ch.filter(c=>c.k==='road'||P[c.k]&&P[c.k].r==='n'),B=ch.filter(c=>!A.includes(c));
 return[intro,o,doan(A,mo('the northern part of the '+loaiT,'n')+'The most noticeable change here '+(ky==='fut'?'will be':'was')+' that'),doan(B,mo('the rest of the area','sb')+'Most notably,')].filter(Boolean)}
const TV={T,P,PK,GR,KY,NAMES,dau,ve,doi,dem,huong,nang,bai,doc,xemOv,hinhDung,mau,clone,rng};
G.TOWN=TV;if(typeof module!=='undefined')module.exports=TV;
})(typeof window!=='undefined'?window:globalThis);
