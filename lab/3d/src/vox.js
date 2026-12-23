/* ================= Giọng đọc thu sẵn: mỗi nhân vật một giọng ================= */
/* VOX.p: tên gói -> tệp mp3 ghép; VOX.k: khóa (vai|câu) -> [gói, vị trí, độ dài, mili giây] */
const VOX=/*VOX*/{p:[],k:{}},VR=['n','m','h','c','t','s','g','b','mg','mb'],GIRL={n:1,h:1,g:1,mg:1};
const vkey=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const vfind=(t,r)=>{for(const q of r?[r,...VR]:VR){const v=VOX.k[vkey(q+'|'+t)];if(v)return v}return null};
let au=null,cur=null,vnext=null,vtok=0,vlast={t:'',at:0,slow:0};const vpk={};
function pack(i){if(!vpk[i]){const p=vpk[i]=fetch(C3D_BASE+'../audio/c3d/'+VOX.p[i]).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()});p.catch(()=>{delete vpk[i]})}return vpk[i]}
/* tải trước lần lượt, mỗi lúc một gói để không chiếm mạng */
async function vprep(names){for(const n of names){const i=VOX.p.findIndex(f=>f.startsWith(n+'.'));if(i>=0)try{await pack(i)}catch(e){}}}
/* iPhone chỉ cho phát tiếng sau khi chạm: lần chạm đầu phát một đoạn im lặng để mở khóa loa, sau đó đổi câu thoải mái */
const VEV=['pointerdown','pointerup','touchend','click','keydown'];let unl=false,vsil='';
function vmake(){if(au)return;au=new Audio();au.preload='auto';au.onended=()=>{if(cur&&cur.go&&au.ended)vend()};au.onerror=()=>{if(cur&&cur.go)vend()};const b=atob('/*SIL*/'),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);vsil=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))}
const vopen=()=>{unl=true;for(const n of VEV)wrap.removeEventListener(n,vgest,true)};
function vgest(){if(unl)return;vmake();if(cur&&cur.go)return;au.src=vsil;const p=au.play();if(p)p.then(vopen,e=>{if(e&&e.name!=='NotAllowedError')vopen()})}
for(const n of VEV)wrap.addEventListener(n,vgest,true);
function vend(){const c=cur,n=vnext;cur=null;vnext=null;if(c){if(c.end)c.end();if(c.ms>5000&&A.duck)A.duck(false)}if(n)vplay(n)}
function hush(){vtok++;vnext=null;const c=cur;cur=null;if(c){if(c.end)c.end();if(c.ms>5000&&A.duck)A.duck(false)}if(au)try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
async function vplay(o){vtok++;const k=vtok,v=o.v;cur=o;if(o.ms>5000&&A.duck)A.duck(true);
  try{const b=await Promise.race([pack(v[0]),new Promise((_,no)=>setTimeout(no,7000,Error('chậm')))]);if(k!==vtok)return;vmake();const old=au.src;au.src=URL.createObjectURL(new Blob([b.slice(v[1],v[1]+v[2])],{type:'audio/mpeg'}));if(/^blob:/.test(old)&&old!==vsil)URL.revokeObjectURL(old);au.playbackRate=o.slow?.78:1;o.go=1;await au.play();if(k===vtok&&o.start)o.start()}
  catch(e){if(k!==vtok||e&&e.name==='NotAllowedError'){if(k===vtok)vend();return}if(e&&e.name==='AbortError')return;cur=null;if(o.end)o.end();vtts(o.t,GIRL[o.r])}}
/* dự phòng khi không tải được tệp: giọng có sẵn của máy, đọc từng câu */
function vtts(t,girl){try{if(!snd||!window.speechSynthesis)return;speechSynthesis.cancel();const L=speechSynthesis.getVoices(),nat=/natural|premium|enhanced|neural|google/i,v=L.filter(v=>/^en[-_](GB|US)/.test(v.lang)).sort((a,b)=>(nat.test(b.name)-nat.test(a.name))||(/GB/.test(b.lang)-/GB/.test(a.lang)))[0];for(const s of t.match(/[^.!?]+[.!?]*/g)||[t]){const u=new SpeechSynthesisUtterance(s.trim());u.lang=v?v.lang:'en-GB';u.rate=.92;u.pitch=girl?1.12:1;if(v)u.voice=v;speechSynthesis.speak(u)}}catch(e){}}
/* o: r vai, who nhân vật đang nói, queue chờ người trước nói xong, start/end báo lúc bắt đầu và kết thúc, tap bấm nút loa */
function voice(t,o={}){if(!snd)return;const v=vfind(t,o.r);
  if(o.tap&&cur&&cur.t===t&&cur.ms>4000){hush();return}
  if(!v){hush();vtts(t,GIRL[o.r]);return}
  const now=performance.now(),slow=o.tap&&v[3]<6000&&vlast.t===t&&now-vlast.at<9000?!vlast.slow:false;if(o.tap)vlast={t,at:now,slow};
  const q={...o,t,v,ms:v[3],slow};if(cur&&(o.queue||o.who&&o.who!==me&&cur.who===me)){vnext=q;return}
  if(cur&&cur.end)cur.end();if(cur&&cur.ms>5000&&q.ms<=5000&&A.duck)A.duck(false);vnext=null;cur=null;try{speechSynthesis.cancel()}catch(e){}vplay(q)}
const roleOf=a=>a.vr||(a===tea?'t':a===santa?'s':a.me?(a.c.girl?'mg':'mb'):a.c.girl?'g':'b');
