"""Dựng js/solution.js từ lab/solution/{bai.html, phong.js, ti.json}: python3 lab/solution/build.py"""
import re,os,json
D=os.path.dirname(os.path.abspath(__file__));s=open(D+'/bai.html',encoding='utf-8').read();ph=open(D+'/phong.js',encoding='utf-8').read();ti=open(D+'/ti.json').read()
css=re.sub(r'@font-face\{[^}]*\}\n?','',''.join(re.findall(r'<style>(.*?)</style>',s,re.S)));body=re.sub(r'<style>.*?</style>\n?','',re.search(r'</head><body>(.*)<script>',s,re.S)[1],flags=re.S);js=re.search(r'<script>\{(.*)\}</script>',s,re.S)[1]
def r(a,b,n=1):
    global js
    assert js.count(a)>=1,a
    js=js.replace(a,b)
css=css.replace(':root{color-scheme:light;',':host{color-scheme:light;').replace('html{scroll-padding-top:70px}','').replace('body{margin:0;','.sv{margin:0;position:absolute;inset:0;overflow:auto;scroll-padding-top:0;-webkit-overflow-scrolling:touch;').replace('font:500 17px/1.5 Baloo,system-ui','font:500 17px/1.5 "Baloo 2",system-ui').replace('Baloo,sans-serif','"Baloo 2",sans-serif')
assert 'Baloo,' not in css
i=js.index('/* ---------- lưu tiến độ');phan1=js[js.index('/* từ, phiên âm'):i];js=js[i:]
r("const KEY='feel-v1';","const KEY=khoa(1);"); r("try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}","try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}")
r("win=i=>{P.lo[i]=1;save();los()}","win=(i,ok,n)=>{P.lo[i]=1;save();los();bao(1,i,ok,n)}")
a=js.index('/* giọng đọc: dùng');b=js.index('let ax=null');js=js[:a]+js[b:]
r("document.querySelector('nav')","$('snav')"); r("if(SY)SY.cancel();","im();")
r("A('nav button')","A('#snav button')")
r("say(W[b.dataset.s].w+'. '+W[b.dataset.s].col)","say(W[b.dataset.s].w,W[b.dataset.s].col)")
r("win(rd);","win(rd,ok1,16);"); r("win(2)","win(2,6,6)"); r("win(3);","win(3,16-H.bad.length,16);")
r("setInterval(()=>{if(!H","tg=setInterval(()=>{if(!H")
body=body.replace('<nav aria-label','<nav id="snav" aria-label').replace('<h1>How do they feel?</h1>','<h1>Unit 1: How do you feel?</h1>').replace('Learning outcomes: học','Learning outcomes: học')
phan1=phan1.replace('font-family="Baloo,sans-serif"','font-family="Baloo 2,sans-serif"')
out='''/* ---------- Solution Pre-Intermediate: bài theo sách, mỗi unit một bài (khu Communication) ----------
   Tệp này dựng từ lab/solution/ bằng build.py, đừng sửa bản trong js/. Chỉ tải khi có người mở (W.sol trong js/world-boot.js, hoặc phòng 21 trong js/class3d.js).
   I8_SOL.open(1) mở Unit 1. Lưu trên máy: localStorage 'i8-sol-<mã>-<unit>'. Làm xong một phần thì báo i8:his (mã SL:unit:phần) để Thầy xem được trong Lịch sử học sinh. */
(function(){
'use strict';
if(window.I8_SOL) return;
const BASE=(document.currentScript&&document.currentScript.src||'js/solution.js').replace(/js\\/solution\\.js.*$/,''),mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let me='x',own=false,tg=0,host=null;const vao=window.CLS_AUTH?Promise.race([window.CLS_AUTH.then(a=>{if(a){own=!!a.isOwner;me=a.myId||'x'}},()=>{}),new Promise(r=>setTimeout(r,2500))]):Promise.resolve();
const khoa=u=>'i8-sol-'+me+'-'+u,PT=[['Bài tập hình: chọn từ','v'],['Bài tập hình: gõ từ','v'],['Viết câu','w'],['Game Mood Hotel','s']],UNITS=[{n:1,t:'How do you feel?'}];
const lo=u=>{try{return(JSON.parse(localStorage.getItem(khoa(u))||'{}').lo||[]).map(Number)}catch(e){return[]}},parts=u=>PT.map((p,i)=>({k:'sl'+i,n:p[0],ok:!!lo(u)[i]})),done=u=>[parts(u).filter(p=>p.ok).length,PT.length];
/* làm xong một phần: ghi lịch sử, cộng XP một lần mỗi ngày cho mỗi phần */
function bao(u,i,ok,n){if(own)return;try{dispatchEvent(new CustomEvent('i8:his',{detail:{id:'SL:'+u+':'+i,ok:ok,n:n}}))}catch(e){}try{const d=new Date(),k=khoa(u)+'-xp'+i,v=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(localStorage.getItem(k)!==v&&window.I8_LED&&I8_LED.add&&I8_LED.add('sol',20,['p'+i],'Solution Unit '+u+': '+PT[i][0])!==false)localStorage.setItem(k,v)}catch(e){}}
/* ================= Tiếng: giọng thu sẵn, không tải được thì dùng giọng của máy ================= */
const TI='''+ti+''';let CL={},au=null,url=null,het=0,luot=0;
const tai=()=>url=url||fetch(BASE+'audio/kho/cam-xuc.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))).catch(e=>{url=null;throw e});
function im(){luot++;clearTimeout(het);try{if(au)au.pause()}catch(e){}try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function say(...L){im();const id=luot;if(!au){au=new Audio();au.preload='auto'}const may=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u)}catch(e){}};
 const chay=()=>{if(id!==luot||!L.length)return;const t=L.shift(),k=CL[t],q=TI[k];if(!q){may(t);return}const di=()=>{if(id!==luot)return;au.currentTime=q[0];const p=au.play();clearTimeout(het);const xem=()=>{if(id!==luot)return;const c=q[0]+q[1]-au.currentTime;if(c<=.02||au.ended){au.pause();het=setTimeout(chay,260)}else het=setTimeout(xem,Math.max(20,Math.min(200,c*900)))};if(p&&p.then)p.then(xem,()=>may(t));else xem()};tai().then(u=>{if(id!==luot)return;if(au.src!==u){au.src=u;au.addEventListener('loadedmetadata',di,{once:true});au.load()}else di()},()=>may(t))};chay()}
'''+phan1+'''
W.forEach(x=>{CL[x.w]=x.w+'.w';CL[x.col]=x.w+'.c';CL[x.say]=x.w+'.s';CL[x.m]=x.w+'.m'});CL['The people look frightened because they can hear a strange noise in the dark house.']='frightened.g';CL['The people look excited because their favourite band is coming on stage.']='excited.g';
const CSS='''+json.dumps(css,ensure_ascii=False)+''',BODY='''+json.dumps(body,ensure_ascii=False)+''';
/* ================= Khung mở bài: nằm riêng trong Shadow DOM, không đụng kiểu của web ================= */
function dong(){if(!host)return;im();clearInterval(tg);host.remove();host=null;Q.on=false;try{dispatchEvent(new Event('i8:sol-close'))}catch(e){}}
function open(u){if(host)return;host=document.createElement('div');host.id='i8sol';host.setAttribute('data-ugc','1');host.setAttribute('role','dialog');host.setAttribute('aria-modal','true');host.setAttribute('aria-label','Solution Pre-Intermediate, Unit '+(u||1));host.style.cssText='position:fixed;inset:0;z-index:2147482500;background:#fff;visibility:visible!important';host.tabIndex=-1;['keydown','keyup','keypress'].forEach(k=>host.addEventListener(k,e=>{e.stopPropagation();if(k==='keydown'&&e.key==='Escape')dong()}));
 const R=host.attachShadow({mode:'open'});R.innerHTML='<style>'+CSS+'.lui{background:#2b1640;color:#fff}.lui .in{display:flex;align-items:center;gap:12px;padding-top:6px;padding-bottom:6px;font-weight:700}.lui button{background:#ffffff24;color:#fff}.lui span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}</style><div class="sv"><div class="lui"><div class="in"><button id="lui">Quay lại</button><span>Solution Pre-Intermediate</span></div></div>'+BODY+'</div>';document.body.append(host);Q.on=true;R.getElementById('lui').onclick=dong;host.focus();vao.then(()=>{if(host&&host.shadowRoot===R)bai1(R)});tai().catch(()=>{})}
function bai1(R){const $=i=>R.getElementById(i),A=(s,r=R)=>[...r.querySelectorAll(s)];
'''+js.strip()+'''
}
const Q=window.I8_SOL={units:UNITS,words:W,pic:pic,open:open,close:dong,on:false,done:done,parts:parts,say:t=>say(t),hush:im};
})();
'''+ph
open(D+'/../../js/solution.js','w',encoding='utf-8').write(out);print(len(out.encode())//1024,'KB')
