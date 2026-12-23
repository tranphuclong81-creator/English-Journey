/* liệt kê mọi câu tiếng Anh cần thu giọng: [vai, chữ, nhóm tệp, kiểu] */
const fs=require('fs'),d=new Function(fs.readFileSync('/tmp/p3d/fooddata.js','utf8')+';return{IT,VB,RC,CL,SP,P2}')(),js=fs.readFileSync('/home/claude/english-journey/js/class3d.js','utf8');
const rows=s=>s.trim().split('\n').map(l=>l.split('|')),L=[],seen={},add=(r,t,p,k)=>{const q=r+'|'+t;if(seen[q])return;seen[q]=1;L.push([r,t,p,k])},R3=['n','m','h'];
let i=0;const items=[];for(const c in d.IT)rows(d.IT[c]).forEach(r=>{items.push(r[1]);add('n',r[1],'w','word');add(R3[(i+1)%3],r[6],'f-'+c,'line');add('c',['Could you pass me the @, please?','Can you find me the @, please?','I need the @, please.','Would you mind getting me the @, please?'][i%4].replace('@',r[1]),'f-'+c,'line');i++});
rows(d.VB).forEach((r,j)=>{add('n',r[1],'w','word');add(R3[(j+2)%3],r[5],'v','line')});
d.RC.forEach((r,j)=>{r.s.forEach((s,q)=>add(R3[(j+1)%3],s[1],'v','line'));add('c',"Great choice! Let's make "+r.n+'.','v','line');Object.keys(r.x).forEach(k=>add('n',k,'c','word'));add(j%2?'h':'m',r.a,'p-'+r.d,'long')});
for(const t of["Welcome to the food market! What would you like to do?","What shall we cook today?","Delicious! Now tell me how you made it.","Well done! You know your food!","That's the one! Thank you!","Perfect! Just what I need.","Yes! You're quick!"])add('c',t,'v','line');
let q=0;for(const g in d.CL)rows(d.CL[g]).forEach(r=>{add('n',r[0],'c','word');add(R3[(q+1)%3],r[2],'c','line');q++});
for(const p of[1,3])rows(d.SP[p]).forEach((r,j)=>{add(p===1?'n':'m',r[0],'s','line');add(p===1?(j%2?'h':'m'):(j%2?'n':'h'),r[3],'s','long')});
d.P2.forEach((r,j)=>add(j%2?'m':'h',r.a,'p-q'+j,'long'));
/* lớp học */
const ev=(a,b)=>new Function(js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a))+b.length)+';return '+a.replace(/^const |=.*$/g,''))();
const LES=ev('const LES=','}];'),SQ=ev('const SQ=',"pretty paper.']];");const me=t=>{add('mg',t,'k','line');add('mb',t,'k','line')},T=t=>add('t',t,'k','line');
T('Hello! How are you today?');[["I'm great, thank you. And you?","I'm good, thanks! Please take a seat."],["A bit tired, but I'm OK.","I see. Let's have some fun then. Please take a seat."],["I'm so excited for class!",'Wonderful! Please take a seat.']].forEach(([a,b])=>{me(a);T(b)});T('Good morning! Are you ready?');T('Great job today! See you at the cinema.');T('Merry Christmas! Come in, please.');
LES.forEach(l=>{T(l.en);T(l.ok);l.o.filter(o=>o[1]).forEach(o=>me(o[0]))});SQ.forEach(s=>{add('s','Ho ho ho! '+s[0],'k','line');add('s',s[4],'k','line');me(s[2][s[3]])});
const re=/pal\(\d,'([^']+)',\{[^}]*hair:(\d)[^}]*\},(\[.*\])\);/g;let m;while((m=re.exec(js))){const A=new Function('return '+m[3])(),r=+m[2]>0?'g':'b';add(r,A[0],'k','line');A[2].forEach(([a,b])=>{me(a);add(r,b,'k','line')})}
/* cửa hàng thú cưng: tên, cụm từ, câu mẫu */
fs.readFileSync('/tmp/p3d/petdata.txt','utf8').trim().split('\n').map(l=>l.split('|')).forEach((r,j)=>{add('n',r[5],'z','word');add('n',r[7],'z','word');add(R3[j%3],r[9],'z','line')});
fs.writeFileSync('/tmp/vx/lines.json',JSON.stringify(L,null,0));const by={};L.forEach(l=>{by[l[2]]=by[l[2]]||[0,0];by[l[2]][0]++;by[l[2]][1]+=l[1].length});console.log(L.length,by,L.reduce((a,l)=>a+l[1].length,0));
