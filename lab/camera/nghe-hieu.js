/* Hiểu lời nói: dạng động từ, cụm từ, câu tiếng Việt, và lọc tiếng Anh ra khỏi câu nói lẫn */
window.HIEU=(()=>{
const D=window.CAM;
/* ===== Dạng của động từ ===== */
const DOI='run swim sit get cut win stop hit put shop begin forget'.split(' ');
const ing=v=>{const p=v.split(' '),w=p[0],r=p.slice(1).join(' ');let o;if(w==='be')o='being';else if(w==='lie'||w==='die')o=w[0]+'ying';else if(DOI.includes(w))o=w+w.at(-1)+'ing';else if(/[^e]e$/.test(w))o=w.slice(0,-1)+'ing';else if(w==='travel')o='travelling';else o=w+'ing';return r?o+' '+r:o};
const thems=v=>{const p=v.split(' '),w=p[0],r=p.slice(1).join(' ');const o=w==='have'?'has':w==='be'?'is':/(s|x|ch|sh|o|z)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s';return r?o+' '+r:o};
const ma=new Map,vb=new Map; /* ma: dạng nào thuộc động từ nào */
for(const v of D.V){vb.set(v[0],v);const f=new Set([v[0],...v[1].split(' / '),v[2],ing(v[0]),thems(v[0])]);if(v[0]==='be')['am','is','are','was','were'].forEach(x=>f.add(x));for(const x of f)if(x&&!x.includes(' ')&&!ma.has(x))ma.set(x,v[0])}
for(const v of D.V)ma.set(v[0],v[0]);
for(const[a,b]of[['learned','learn'],['burned','burn'],['dreamed','dream'],['traveled','travel'],['traveling','travel'],['felt','feel'],['found','find'],['left','leave'],['lay','lie'],['fell','fall'],['saw','see']])if(vb.has(b))ma.set(a,b);
const PHU=new Set(['be','do','have','want','need','like','get','go','come','try','start','begin','stop','love','hate']),nhac=t=>t.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z' ]+/g,' ').split(/\s+/).filter(Boolean),SH=new Set(['my','your','his','her','our','their','the','a','an','some']);
const goc=w=>SH.has(w)?'_':w==='tv'||w==='television'?'tv':w==='movie'?'film':ma.get(w)||w;
const gon=L=>L.filter(w=>w!=='_');
const CUM=D.C.map(c=>({c,k:gon(nhac(c[0]).map(goc))})).sort((a,b)=>b.k.length-a.k.length);
const DT=new Map(D.W.map(w=>[w[0],w])),so=w=>DT.get(w)||DT.get(w.replace(/s$/,''))||DT.get(w.replace(/es$/,''))||DT.get(w.replace(/ies$/,'y'))||null;
/* đọc câu tiếng Anh: tìm cụm hay động từ nằm sau cùng, thêm các danh từ có hình */
function hieu(t){
  const w=nhac(t),g=w.map((x,i)=>({x,g:goc(x),i})).filter(q=>q.g!=='_');let best=null;
  for(const{c,k}of CUM)for(let i=g.length-k.length;i>=0;i--)if(k.every((z,j)=>g[i+j].g===z)){const e=i+k.length;if(!best||e>best.e||e===best.e&&k.length>best.n)best={e,n:k.length,c,v:vb.get(c[1]),a:g[i].i,b:g[e-1].i};break}
  for(let i=g.length-1;i>=0;i--){const v=vb.get(g[i].g);if(!v)continue;if(best&&i<best.e)break;if(g[i].x==='left'&&i&&/^(turn|on|the|your|my|to)$/.test(g[i-1].x))continue;const phu=PHU.has(v[0]);if(phu&&g.slice(i+1).some(q=>vb.has(q.g)&&!PHU.has(q.g)))continue;if(v[0]==='be'&&w.length>1)continue;if(v[0]==='like'&&i&&/^(look|be|feel|sound)$/.test(g[i-1].g))continue;const nx=g[i+1],hai=nx&&vb.get(v[0]+' '+nx.x);best={e:i+1,n:1,v:hai||v,a:g[i].i,b:hai?nx.i:g[i].i};break}
  const N=[];w.forEach((x,i)=>{if(best&&best.c&&i>=best.a&&i<=best.b)return;const hai=w[i+1]&&DT.get(x+' '+w[i+1]),n=hai||(!vb.has(goc(x))||x==='fish'&&best?so(x):null);if(n&&!N.includes(n))N.push(n)});
  return{w,best,N}
}
/* tiếng Việt: cụm dài trước, lấy cụm nằm sau cùng trong câu */
const VI=[...D.V.flatMap(v=>v[4].map(k=>({k,v}))),...D.C.map(c=>({k:c[2],c,v:vb.get(c[1])})),...D.W.flatMap(n=>n[2].split(/, |; /).map(k=>({k:k.replace(/^(con|cái|quả|bức|chiếc|ngôi|cây|quyển|cuốn) /,''),n})))].filter(z=>z.k.length>1).sort((a,b)=>b.k.length-a.k.length);
function hieuVi(t){const s=' '+t.toLowerCase().normalize('NFC').replace(/[^\p{L} ]+/gu,' ').replace(/\s+/g,' ')+' ';let b=null;const N=[];for(const z of VI){const i=s.lastIndexOf(' '+z.k+' ');if(i<0)continue;const e=i+z.k.length;if(z.v){if(!b||e>b.e+1)b={e,i,...z}}else if(!N.includes(z.n)&&N.length<3)N.push(z.n)}return{best:b&&{v:b.v,c:b.c},N:N.filter(n=>!b||!b.k.includes(n[2]))}}
/* đổi cả câu sang quá khứ khi có chủ ngữ rõ ràng: I want to go to sleep thành I wanted to go to sleep */
function quaKhu(t){
  const w=t.trim().split(/\s+/),SB=/^(i|you|we|they|he|she|it)$/i,TR=/^(always|usually|often|sometimes|never|really|also|just|still)$/i;
  for(let i=0;i<w.length-1;i++){if(!SB.test(w[i]))continue;if(i&&/^(do|does)$/i.test(w[i-1]))return{tr:w.slice(0,i-1).join(' '),y:i===1?'Did':'did',sau:w.slice(i).join(' ')};if(i&&/^(did|will|would|can|could|was|were|let|make|makes|help|if|to)$/i.test(w[i-1]))return null;let j=i+1;while(j<w.length-1&&TR.test(w[j]))j++;const x=w[j].toLowerCase().replace(/[.,!?]/g,'').replace('’',"'"),A={am:'was',is:'was',are:'were',"don't":"didn't","doesn't":"didn't","isn't":"wasn't","aren't":"weren't",can:'could',"can't":"couldn't",will:'would',"won't":"wouldn't",do:'did',does:'did',have:'had',has:'had'};let y=A[x];if(!y){const v=vb.get(ma.get(x));if(!v||x!==v[0]&&x!==thems(v[0])||v[1]===x&&v[0]===x&&!/^(put|cut|hit|cost|hurt|read)$/.test(x))return null;y=v[1].split(' / ')[0]}/* động từ nối bằng and, then cũng đổi theo */const S=w.slice(j+1);if(!/^(did|didn't|could|couldn't|would|wouldn't)$/.test(y))S.forEach((q,n)=>{const v=n&&/^(and|then)$/i.test(S[n-1])&&vb.get(ma.get(q.toLowerCase()));if(v&&(q.toLowerCase()===v[0]||q.toLowerCase()===thems(v[0])))S[n]=v[1].split(' / ')[0]});return{tr:w.slice(0,j).join(' '),y,sau:S.join(' ')}}
  return null
}

/* ===== Nghe lẫn Việt và Anh ===== */
/* chữ không dấu mà đúng khuôn vần tiếng Việt (can, to, do, ten) thì chưa chắc là tiếng Anh; vần đóng bằng p t c mà không dấu, hay có w f j z, thì chắc chắn là tiếng Anh */
const VAN=/^(ngh|ng|nh|gh|gi|kh|ph|qu|th|tr|ch|b|c|d|g|h|k|l|m|n|r|s|t|v|x)?(oai|oay|uay|uoi|uou|ieu|yeu|uya|ai|ao|au|ay|eo|eu|ia|iu|oi|ua|ue|ui|uu|uy|oa|oe|uo|a|e|i|o|u|y|(oa|oe|uo|uy|ie|ye|a|e|i|o|u)(ng|nh|m|n))$/;
const CHAC=new Set('go buy sing ring king hen run sun gun hi one you'.split(' ')),HU=new Set("a an the i you he she it we they me him her us them my your his our their this that these those is am are was were be been do does did will would can could should must may might to of in on at by for from with about into over under up down out off and or but so because if when where what who why how not no yes very too also some any many much there here then than as s t re ve ll d m n't don't doesn't didn't isn't aren't can't won't i'm it's he's she's let's let every day today yesterday tomorrow again home".split(' ')),BO=new Set('ok okay oke zalo facebook youtube tiktok google chrome claude internet'.split(' ')),TEN=/^(là|từ|chữ|anh|nói|đọc|sang|thành|word|verb|động)$/;
const tach=t=>t.normalize('NFC').replace(/[’]/g,"'").split(/\s+/).map(x=>x.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')).filter(Boolean);
const coTu=x=>vb.has(ma.get(x)||x)||!!so(x);
/* trả về mảng đúng sai: tiếng nào là tiếng Anh */
function loc(w){const l=w.map(x=>x.toLowerCase()),E=l.map(x=>/^[a-z']+$/.test(x)&&!BO.has(x)&&(CHAC.has(x)||!VAN.test(x)));
  for(let v=0;v<4;v++)l.forEach((x,i)=>{if(!E[i]&&/^[a-z']+$/.test(x)&&(HU.has(x)||coTu(x))&&(E[i-1]||E[i+1]))E[i]=true});
  l.forEach((x,i)=>{if(!E[i]&&/^[a-z]+$/.test(x)&&coTu(x)&&(l.length<2||TEN.test(l[i-1]||'')&&i===l.length-1))E[i]=true});
  /* một chữ chức năng đứng lẻ giữa câu tiếng Việt thì bỏ */
  l.forEach((x,i)=>{if(E[i]&&HU.has(x)&&!E[i-1]&&!E[i+1])E[i]=false});return E}
/* đọc một đoạn nghe được, trả về các mục theo thứ tự nói; anh=true khi chỉ nghe tiếng Anh */
function nhatTu(t,anh,het){
  const w=tach(t),E=anh?w.map(()=>true):loc(w),M=[];let i=0;
  while(i<w.length){if(!E[i]){i++;continue}let j=i;while(j<w.length&&E[j])j++;const doan=w.slice(i,j),L=doan.map(x=>x.toLowerCase());let k=0;
    while(k<L.length){let an=0;
      for(const{c}of CUM){const g=nhac(c[0]),n=g.length;if(k+n<=L.length&&g.every((z,q)=>goc(z)===goc(L[k+q]))){M.push({id:'v:'+c[1],k:'v',v:vb.get(c[1]),c,dang:L[k],a:i+k,b:i+k+n,cau:doan});an=n;break}}
      if(!an){const x=L[k],h=L[k+1]&&x+' '+L[k+1],n2=h&&DT.get(h),v=x==='left'&&/^(turn|on|the|your|my|to)$/.test(L[k-1]||'')?null:vb.get(ma.get(x)||x),v2=h&&v&&vb.get(v[0]+' '+L[k+1]),phu=v&&(PHU.has(v[0])||HU.has(x));
        if(n2){M.push({id:'n:'+n2[0],k:'n',n:n2,a:i+k,b:i+k+2,cau:doan});an=2}
        else if(v2){M.push({id:'v:'+v2[0],k:'v',v:v2,dang:x,a:i+k,b:i+k+2,cau:doan});an=2}
        else if(v&&!(x==='like'&&/^(look|looks|feel|sound|is|was)$/.test(L[k-1]||''))){if(!phu||het&&!L.slice(k+1).some(z=>vb.has(ma.get(z)||z)||so(z))&&!(HU.has(x)&&L.length>1))M.push({id:'v:'+v[0],k:'v',v,dang:x,a:i+k,b:i+k+1,cau:doan})}
        else{const n=!HU.has(x)&&so(x);if(n)M.push({id:'n:'+n[0],k:'n',n,a:i+k,b:i+k+1,cau:doan});else if(het&&!HU.has(x)&&x.length>2&&/^[a-z]+$/.test(x)&&L.length<4)M.push({id:'x:'+x,k:'x',x,a:i+k,b:i+k+1,cau:doan})}
      }k+=an||1}
    i=j}
  return{w,E,M}
}
/* câu mẫu theo chủ đề: trả về [câu tách sẵn phần cần nhấn, nghĩa] */
const KO=new Set('love like hate want need know understand have be cost freeze marry live work remember'.split(' '));
function cauMau(m,cd){
  if(m.k==='n')return m.n[3]?{t:m.n[3][0],n:m.n[0],vi:m.n[3][1]}:null;if(m.k!=='v')return null;
  const v=m.v;let[S,R,s,r,f]=v[5];const c=m.c;if(c){S='She';s='cô ấy';R=c[0].split(' ').slice(1).join(' ').replace(/\b(my|your|his)\b/,'her');r=c[2]}
  const hoa=x=>x[0].toUpperCase()+x.slice(1),ko=!c&&KO.has(v[0]),cu=w=>c?w.split(' ')[0]:w;
  const Q=cu(v[1].split(' / ')[0]),Q1=v[0]==='be'?'was':Q;
  if(cd==='qk')return ko?{t:`${S} ${Q1} ${R}.`,n:Q1,vi:hoa(s)+' đã '+r+'.'}:{t:`Yesterday, ${S==='He'||S==='She'||S==='It'||S.startsWith('The ')?S[0].toLowerCase()+S.slice(1):S} ${Q1} ${R}.`,n:Q1,vi:'Hôm qua, '+s+' '+r+'.'};
  if(cd==='ba')return{t:`${S} has never ${v[2]} ${R.replace(/\bsome\b/,'any')}.`,n:v[2],vi:hoa(s)+' chưa bao giờ '+r+'.'};
  if(cd==='ing'&&!f)return{t:`Look! ${S} is ${cu(ing(v[0]))} ${R}.`,n:cu(ing(v[0])),vi:'Nhìn kìa! '+hoa(s)+' đang '+r+'.'};
  const T=cu(thems(v[0]));return ko||f?{t:`${S} ${T} ${R}.`,n:T,vi:hoa(s)+' '+r+'.'}:{t:`${S} often ${T} ${R}.`,n:T,vi:hoa(s)+' thường '+r+'.'}
}
/* nếu Thầy nói trọn một câu tiếng Anh thì dùng chính câu đó */
function cauThay(m,cd){const L=m.cau;if(!L||L.length<4||m.k==='x')return null;const t=L.join(' '),dau=x=>x[0].toUpperCase()+x.slice(1);if(cd==='qk'){const q=quaKhu(t);if(!q)return null;return{t:dau((q.tr+' '+q.y+' '+q.sau).trim())+(q.y==='Did'?'?':'.'),n:q.y,vi:''}}if(!/^(i|you|he|she|it|we|they|the|my|this|there)$/i.test(L[0]))return null;return{t:dau(t)+'.',n:m.k==='n'?m.n[0]:m.dang,vi:''}}

return{D,ing,thems,vb,ma,so,CUM,hieu,hieuVi,quaKhu,loc,tach,nhatTu,cauMau,cauThay};
})();
