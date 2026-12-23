/* ghép các câu đã thu thành vài tệp mp3 lớn + bảng tra: node packvox.js */
const fs=require('fs'),cr=require('crypto'),O='/tmp/vx/out/',D='/home/claude/english-journey/audio/c3d/';
const src=fs.readFileSync('/tmp/p3d/vox.js','utf8'),vkey=new Function(src.match(/const vkey=[^\n]+/)[0]+';return vkey')();
const L=JSON.parse(fs.readFileSync('/tmp/vx/lines.json')),sha=(r,t)=>cr.createHash('sha1').update(r+'|'+t).digest('hex').slice(0,10),P={},K={},miss=[];
for(const[r,t,p]of L){const f=O+sha(r,t);if(!fs.existsSync(f+'.json')){miss.push(r+'|'+t);continue}const j=JSON.parse(fs.readFileSync(f+'.json')),b=fs.readFileSync(f+'.mp3');(P[p]=P[p]||{n:0,b:[],k:[]});P[p].k.push([vkey(r+'|'+t),P[p].n,b.length,j.ms]);P[p].b.push(b);P[p].n+=b.length}
fs.mkdirSync(D,{recursive:true});for(const f of fs.readdirSync(D))fs.unlinkSync(D+f);const names=[];
for(const p of Object.keys(P)){const b=Buffer.concat(P[p].b),h=cr.createHash('sha1').update(b).digest('hex').slice(0,6),f=p+'.'+h+'.mp3';fs.writeFileSync(D+f,b);const i=names.push(f)-1;for(const[k,o,l,ms]of P[p].k){if(K[k])throw Error('trùng khóa '+k);K[k]=[i,o,l,ms]}}
fs.writeFileSync('/tmp/vx/vox.json',JSON.stringify({p:names,k:K}));let s=0,ms=0;for(const p in P){s+=P[p].n;ms+=P[p].k.reduce((a,k)=>a+k[3],0);console.log(p,P[p].k.length,(P[p].n/1024|0)+' KB')}
console.log(Object.keys(K).length+'/'+L.length+' câu',(s/1048576).toFixed(2)+' MB',(ms/60000).toFixed(1)+' phút','index',(fs.statSync('/tmp/vx/vox.json').size/1024|0)+' KB','thiếu',miss.length,miss.slice(0,4));
