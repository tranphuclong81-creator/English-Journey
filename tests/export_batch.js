global.window=global;['spell-dict.js','spell-valid.js'].forEach(f=>(0,eval)(require('fs').readFileSync(__dirname+'/../js/'+f,'utf8')));(0,eval)(require('fs').readFileSync(__dirname+'/../js/gram-plus.js','utf8'));
const D=require('./'+(process.argv[2]||'batch1.js'));const out=[];
const sents=t=>t.match(/(?:[^.!?]|[.!?](?![\s]|$))+[.!?]*/g).map(x=>x.trim());
for(const c of D){const low=c.text.toLowerCase();const es=GRAM_PLUS.check(c.text,{process:!!c.process});let t=c.text;const errs=[];
 c.errors.forEach(([w,r,cat,rule,vi],i)=>{const k=low.indexOf(w.toLowerCase());const sent=sents(c.text).find(s=>s.toLowerCase().includes(w.toLowerCase()))||'';const ke=k+w.length;
  const hit=es.find(e=>{const ff=(e.f||'').toLowerCase();let j=-1;while((j=low.indexOf(ff,j+1))>=0){if(ff&&j<ke&&j+ff.length>k)return true}return false});
  const si=sent.toLowerCase().indexOf(w.toLowerCase());const cs=sent.slice(0,si)+r+sent.slice(si+w.length);
  errs.push({id:c.id+'-E'+(i+1),sentence:sent,wrong:w,category:cat,rule,explanation_vi:vi,corrected:r,corrected_sentence:cs,detected:!!hit,engine_rule:hit?hit.id:null,engine_suggestion:hit?hit.x:null});
  const ti=t.toLowerCase().indexOf(w.toLowerCase());if(ti>=0)t=t.slice(0,ti)+r+t.slice(ti+w.length)});
 out.push({id:c.id,note:'Tình huống MÔ PHỎNG lỗi thường gặp của người học Việt Nam, không phải bài làm thật',student:{estimated_level:c.level,task:c.task,topic:c.topic,paragraph_purpose:c.purpose,target_categories:[...new Set(c.errors.map(e=>e[2]))]},original:c.text,errors:errs,corrected_paragraph:t,grammar_rules:[...new Set(c.errors.map(e=>e[3]))],correct_counterexamples:c.counter,false_positive_warning:'Các câu đối chứng ở trên có cấu trúc giống nhưng ĐÚNG; hệ thống không được báo lỗi.'});}
require('fs').writeFileSync(__dirname+'/'+(process.argv[3]||'batch1.json'),JSON.stringify(out,null,1));console.log(out.length,'cases',out.reduce((a,c)=>a+c.errors.length,0),'errors');
