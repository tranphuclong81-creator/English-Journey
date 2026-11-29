const G=require('../../js/gp-grader.js');
const ve=[...require('./bank-ve.js'),...require('./bank-ve2.js')], ev=require('./bank-ev.js');
function ser(it){return JSON.parse(JSON.stringify(it,(k,v)=>v instanceof RegExp?v.source:v));}
let bad=0;
function fail(m){bad++;console.log('FAIL',m);}
const ids=new Set();
[...ve,...ev].forEach(raw=>{
  if(ids.has(raw.id))fail('dup '+raw.id);ids.add(raw.id);
  const it=ser(raw);
  const chk=(txt,label,expectPass)=>{const r=G.grade(it,txt);if(expectPass&&!(r.pass&&r.score>=8))fail(it.id+' '+label+' should pass: "'+txt+'" -> '+r.score+' c='+r.c.toFixed(2)+' '+JSON.stringify(r.errors.map(e=>e.m.slice(0,40)))+' miss='+JSON.stringify(r.missing));return r;};
  if(it.d==='ve'){
    chk(it.ref,'ref',true);(it.acc||[]).forEach(a=>chk(a,'acc',true));(it.ok||[]).forEach(a=>chk(a,'ok',true));
  } else {
    chk(it.ref,'ref',true);(it.ok||[]).forEach(a=>chk(a,'ok',true));
  }
  (it.w||[]).forEach(([txt,tag])=>{const r=G.grade(it,txt);
    if(r.pass||r.score>=10)fail(it.id+' wrong accepted: "'+txt+'" score '+r.score);
    else if(tag&&!r.errors.some(e=>(e.t||[]).includes(tag)))fail(it.id+' tag '+tag+' not flagged: "'+txt+'" -> '+JSON.stringify(r.errors.map(e=>e.t+':'+e.m.slice(0,30)))+' c='+r.c.toFixed(2));
  });
});
// tag coverage
const cov={};[...ve,...ev].forEach(i=>i.tags.forEach(t=>{cov[t]=cov[t]||{ve:0,ev:0};cov[t][i.d]++;}));
console.log('items',ve.length,ev.length);console.log(JSON.stringify(cov));console.log('fails',bad);
