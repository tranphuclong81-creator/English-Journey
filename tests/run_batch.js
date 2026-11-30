global.window=global;['spell-dict.js','spell-valid.js'].forEach(f=>(0,eval)(require('fs').readFileSync(__dirname+'/../js/'+f,'utf8')));(0,eval)(require('fs').readFileSync(__dirname+'/../js/gram-plus.js','utf8'));
const f=process.argv[2]||'batch1.js';const D=require('./'+f);let tot=0,hit=0;const miss=[];const fpCorr=[];const fpCtr=[];
for(const c of D){const low=c.text.toLowerCase();const es=GRAM_PLUS.check(c.text,{process:!!c.process});let h=0;
 for(const [w,r] of c.errors){tot++;const k=low.indexOf(w.toLowerCase());if(k<0){console.log('!! không tìm thấy',c.id,w);continue}const ke=k+w.length;
  const ok=es.some(e=>{const ff=(e.f||'').toLowerCase();if(!ff)return false;let i=-1;while((i=low.indexOf(ff,i+1))>=0){if(i<ke&&i+ff.length>k)return true}return false});if(ok){hit++;h++}else miss.push(c.id+': '+w+'  →  '+r)}
 // corrected paragraph
 let t=c.text;for(const [w,r] of c.errors){const i=t.toLowerCase().indexOf(w.toLowerCase());if(i>=0)t=t.slice(0,i)+r+t.slice(i+w.length)}
 const ce=GRAM_PLUS.check(t,{process:!!c.process});if(ce.length)fpCorr.push(c.id+': '+ce.map(e=>e.id+'|'+e.f).join('; ')+'\n    '+t);
 for(const s of c.counter){const ee=GRAM_PLUS.check(s,{process:!!c.process});if(ee.length)fpCtr.push(c.id+': '+s+' => '+ee.map(e=>e.id+'|'+e.f).join('; '))}
 console.log(c.id,c.task,h+'/'+c.errors.length,'flags',es.length)}
console.log('TOTAL',hit+'/'+tot);console.log('MISS:\n'+miss.join('\n'));console.log('\nBẢN ĐÃ SỬA BỊ BÁO (báo oan):\n'+fpCorr.join('\n'));console.log('\nCÂU ĐỐI CHỨNG BỊ BÁO:\n'+fpCtr.join('\n'));
