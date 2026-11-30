global.window=global;['spell-dict.js','spell-valid.js'].forEach(f=>(0,eval)(require('fs').readFileSync(__dirname+'/../js/'+f,'utf8')));(0,eval)(require('fs').readFileSync(__dirname+'/../js/gram-plus.js','utf8'));
const C=require('./spec_cases.js'),FP=require('./spec_fp.js');
let tot=0,hit=0;const miss=[];
for(const [id,p,txt,exp] of C){const es=GRAM_PLUS.check(txt,{process:!!p});const fs=es.map(e=>(e.f||'').toLowerCase());
 let h=0;for(const k of exp){tot++;const low=txt.toLowerCase(),ks=low.indexOf(k),ke=ks+k.length;const ok=ks>=0&&es.some(e=>{const f=(e.f||'').toLowerCase();if(!f)return false;let i=-1;while((i=low.indexOf(f,i+1))>=0){if(i<ke&&i+f.length>ks)return true}return false});if(ok){hit++;h++}else miss.push(id+': '+k)}
 console.log(id,h+'/'+exp.length,'(flags '+es.length+')');}
console.log('TOTAL',hit+'/'+tot);console.log('MISS:\n'+miss.join('\n'));
console.log('\nFALSE POSITIVES:');let fpn=0;for(const s of FP){const es=GRAM_PLUS.check(s,{});if(es.length){fpn++;console.log(s,'=>',es.map(e=>e.f+'|'+e.id).join('; '))}}console.log('fp sentences',fpn+'/'+FP.length);
console.log('\nDB checks:');for(const s of ["I didn't went to school.","How many time do you spend?","The more people travel, the more pollution is increase."]){console.log(s,'=>',GRAM_PLUS.check(s,{}).map(e=>e.f+' → '+e.x).join(' ; ')||'(none)')}
