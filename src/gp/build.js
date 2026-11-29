const fs=require('fs');
const ve=[...require('./bank-ve.js'),...require('./bank-ve2.js')], ev=require('./bank-ev.js');
const items=[...ve].map(it=>{const o=JSON.parse(JSON.stringify(it,(k,v)=>v instanceof RegExp?v.source:v));delete o.w;delete o.ok;
 if(o.rc&&!o.rc.length)delete o.rc; if(o.acc&&!o.acc.length)delete o.acc; if(o.chk&&!o.chk.length)delete o.chk;
 if(o.chk)o.chk.forEach(c=>{Object.keys(c).forEach(k=>c[k]===undefined&&delete c[k]);});return o;});
fs.writeFileSync('../../js/gp-bank.js','/* Grammar Practice – ngân hàng câu hỏi ('+items.length+' câu). Mỗi câu: id, d (ve|ev), lv, tags, đề, đáp án mẫu, biến thể, nhóm ý và lỗi riêng. */\nwindow.GP_BANK='+JSON.stringify(items)+';\n');
console.log(items.length);
