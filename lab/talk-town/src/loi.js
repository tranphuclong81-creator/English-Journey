/* Điền chỗ thay và gom mọi câu cần tiếng nói. Dùng chung cho game và cho máy thu tiếng. */
import{TOPICS,NPC,COMMON,PED,CARDS}from'./data.js';
export const ME='af_heart';
export function fill(t,v,me){return String(t).replace(/\{(\w+)(?:\.(\w))?\}/g,(m,k,f)=>k==='me'?(me||'Nam'):v&&v[k]?v[k][f||'e']:m)}
const vars=m=>Object.keys(m.vars);
function combos(m,t){let L=[{}];for(const k of vars(m))if(new RegExp('\\{'+k+'[}.]').test(t))L=L.flatMap(o=>m.vars[k].map(x=>({...o,[k]:x})));return L}
export const spoken=t=>t.replace(/[’]/g,"'").replace(/…/g,'').replace(/\?+$/,'?').trim();
export function voice(id){const n=NPC[id];return n.v+'@'+(n.pitch||1)}
export const key=(v,t)=>v+'|'+spoken(t);
export function all(){const S=new Map,add=(v,t)=>{t=spoken(t);if(t&&!/^\W*$/.test(t)&&!t.includes('{'))S.set(v+'|'+t,[v,t])},E=ME+'@1';
 for(const T of TOPICS){add(E,T.en);for(const m of T.m){
  for(const w of m.words){add(E,w.e);add(E,w.x)}
  for(const s of m.steps){
   for(const t of s.w||[])for(const v of combos(m,t))add(E,fill(t,v));
   if(s.miss)add(voice(s.missBy||(s.set==='crowd'?'jack':s.set==='doors'?'tom':'dan')),s.miss);
   if(!s.n)continue;const V=voice(s.n);
   if(s.a)add(V,s.a[0]);if(s.r)(Array.isArray(s.r)?[s.r]:Object.values(s.r)).forEach(x=>add(V,x[0]));(s.h||[]).forEach(x=>add(V,x[1]));
   if(!s.s[0][0].includes('{me}'))for(const q of s.s.slice(0,1))for(const v of combos(m,q[0]))add(E,fill(q[0],v))}
  for(const n of m.npc)for(const p of COMMON.pard)add(voice(n),p[0])}}
 for(const w of['kenji','emma'])for(const k in COMMON[w])for(const s of['left','right'])add(voice(w),COMMON[w][k][0].replace('{s}',s));
 for(const s of['m','f'])for(const k in PED.l)add(PED.v[s]+'@1',PED.l[k][0]);
 for(const k in CARDS)for(const q of CARDS[k])add(E,q[0]);
 return[...S.values()]}
