# tải nặng: python3 tai.py <web> ; đo riêng từng skin rồi đo 10 bạn cùng chạy, cùng ra chiêu
import sys,os,json; os.environ['WEB']=sys.argv[1]; sys.path.insert(0,'/tmp/gate'); from h import H
mb=len(sys.argv)>2 and sys.argv[2]=='mb'
h=H(390 if mb else 1000,760 if mb else 600,init="try{sessionStorage.setItem('i8-gate','1')}catch(e){}"); h.world(); h.pg.wait_for_timeout(5000); h.pg.evaluate("()=>{document.querySelectorAll('[aria-label=\"Đóng\"]').forEach(b=>b.click())}"); h.pg.wait_for_timeout(500); print('che?',h.ev("()=>{const q=__ev('AQ');const r=q&&q.cover&&q.cover();if(q)q.cover=()=>false;return r}"))
h.pg.wait_for_timeout(int(os.environ.get('CHO','0')))
h.ev("""()=>{const RR=__ev('R'),r0=RR.render.bind(RR);window.TR={n:0,t:0,l:[]};RR.render=(s,c)=>{const a=RR.info.programs.length,b=performance.now();r0(s,c);const k=RR.info.programs.length-a;if(k>0){TR.n+=k;TR.l.push([k,Math.round(performance.now()-b),RR.info.programs.slice(a).map(p=>p.name+(p.cacheKey||'').slice(-46).replace(/\\n/g,' '))])}}}""")
h.ev("""()=>{const V=q=>__ev(q);cancelAnimationFrame(V('raf'));const mk=V('actor'),P=V('peers'),R=V('R'),fr=V('frame');let t=performance.now();
 window.Z={n:0,add(sk){const i=this.n++,a=mk({name:'Bạn '+i,x:-6+i%5*3,z:3+(i/5|0)*2.5,ry:0,look:{skin:sk,hood:i%8,tone:i%5,hair:i%8,hc:i%6,face:i%12,eye:i%8,pet:1+i%6}});a.rm=5;a.peer='z'+i;a.k=i;P.set(a.peer,a);a.tp=[a.x,a.z,0];return a},
 clear(){for(const[k,a]of[...P]){V('kill')(a);P.delete(k)}},
 step(mv){const b0=Date.now();for(const a of P.values()){const q=mv?Math.sin(t*.0012+(a.k|0))*2.5:0;a.tp=[-6+(a.k|0)%5*3+q,3+((a.k|0)/5|0)*2.5,mv?Math.PI/2:0]}cancelAnimationFrame(V('raf'));const p0=R.info.programs.length,b=performance.now();fr(t+=33);const d=performance.now()-b;return{ms:d,c:R.info.render.calls,tr:R.info.render.triangles,p:R.info.programs.length-p0}},
 run(n,mv,ev){const L=[];for(let i=0;i<n;i++){ev&&ev(i);L.push(this.step(mv))}const m=L.map(x=>x.ms).sort((a,b)=>a-b),mx=k=>Math.max(...L.map(x=>x[k])),av=k=>Math.round(L.reduce((s,x)=>s+x[k],0)/L.length);return{ms:+m[n>>1].toFixed(1),msMax:+m[n-1].toFixed(0),lenh:av('c'),lenhMax:mx('c'),tg:Math.round(av('tr')/1000),tgMax:Math.round(mx('tr')/1000),mauMoi:L.reduce((s,x)=>s+x.p,0)}},
 off(f){const r=R.render;R.render=()=>{};try{return f()}finally{R.render=r}}};V('(me.x=0,me.z=11,yaw=0,pitch=.3,dist=7,snap=true)');Z.run(8,0)}""")
print('trống',h.ev("()=>Z.run(12,0)"))
top=[13,23,11,64,54,59,17,8,10,16]
print(json.dumps(h.ev("""async T=>{const w=t=>new Promise(r=>setTimeout(r,t));const o={};TR.n=0;TR.l=[];T.forEach(i=>Z.add(i));o.dau=Z.run(3,0);await w(900);Z.run(20,0);await w(900);o.dung=Z.run(16,0);o.chay=Z.run(20,1);const A=[...__ev('peers').values()];A.forEach(a=>__ev('doShine')(a));o.chieu=Z.run(40,1);
 const KO=__ev('KO');o.chung=Z.run(40,1,i=>{if(i%8===0)A.forEach((a,k)=>{const b=A[(k+3)%10];try{KO.hear(a,{k:'sk',c:(k*5+i/8)%12|0,to:b.peer},false)}catch(e){o.loi=String(e)}});if(i===20)A.forEach(a=>__ev('doShine')(a))});
 o.tinh=Z.off(()=>Z.run(60,1,i=>{if(i%30===0)A.forEach(a=>__ev('doShine')(a))}));o.KO=Object.keys(KO).join();return o}""",top),ensure_ascii=False,indent=0)); h.shot('/tmp/qs/tai.jpg'); print('MẪU DỰNG LÚC ĐANG VẼ',h.ev('()=>[TR.n,TR.l.map(x=>x.slice(0,2)),TR.l.map(x=>x[2])]')); print([e for e in h.errs() if 'parallel' not in e][:4]); h.close()
