import sys,json; sys.path.insert(0,'/tmp/gate'); from h import H
IN="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-track','ielts');for(const k of['hub','school','beacon','nine'])localStorage.setItem('i8-world-'+k,'1')}catch(e){}"
BOT="""async(tl)=>{const Z=ms=>new Promise(r=>setTimeout(r,ms)),D=I8_MG.dbg();let n=0;for(let g=0;g<400;g++){await Z(12);const o=document.querySelector('.mg-ov');if(!o)return['MẤT'];if(o.querySelector('.mg-het'))return[n,o.querySelector('.mg-het').innerText.replace(/\\n+/g,' | ')];const kq=o.querySelector('.mg-kq .mg-b');if(kq){kq.click();continue}const q=o.querySelector('.mg-q');if(!q)continue;const Q=window.__Q,re=/^Làm lại/.test(q.innerText);n++;const ok=re||n>tl;
 const xk=q.querySelector('.mg-xk'),ip=q.querySelector('input,textarea'),B=[...q.querySelectorAll('.mg-ob1')];
 if(xk){if(!ok)xk.children[0].click();else{const c=Q.find(z=>z.k==='xe'&&[...xk.children].map(b=>b.textContent).sort().join('|')===z.o.slice().sort().join('|'));if(!c)return['KẸT',q.innerText];for(const w of c.w){[...xk.children].find(b=>b.textContent===w).click()}}[...q.querySelectorAll('.mg-b')].pop().click()}
 else if(ip){const c=Q.find(z=>q.innerText.includes(z.q.replace(/&amp;/g,'&')));ip.value=ok?c.d:'zz';q.querySelector('form .mg-b').click()}
 else{const tx=B.map(b=>b.v);const c=Q.find(z=>z.o&&z.k==='mc'&&z.o.slice().sort().join('|')===tx.slice().sort().join('|')&&(new DOMParser().parseFromString(z.q,'text/html').body.textContent===q.querySelector('.mg-de').textContent));if(!c)return['KẸT',q.innerText];B.find(b=>(b.v===c.d)===ok).click()}
}return['LÂU']}"""
for n,(w,hh) in enumerate([(1200,800),(390,800)]):
    h=H(w,hh,init=IN,mock='/tmp/mock/mock3.js'); pg=h.pg; pg.wait_for_function("()=>window.I8_MG&&window.I8_KHO&&window.I8_LED&&I8_LED.ready()",timeout=60000); pg.wait_for_timeout(1500); sh=lambda t:pg.screenshot(path=f'/tmp/gate/lt_{n}_{t}.jpg',quality=80,type='jpeg')
    pg.evaluate("()=>I8_MG.tai()"); pg.wait_for_timeout(300)
    X=pg.evaluate("()=>I8_KHO.ex.filter(e=>e.y[0]==='x').map(e=>[e.id,e.n,e.y,e.tr])"); print(len(X),X[0],X[-1]); cv=pg.evaluate("""()=>{const D=I8_MG.dbg().D,s={};D.i.forEach(q=>s[q[0]+q[1]]=(s[q[0]+q[1]]||0)+1);const t={};I8_KHO.ex.filter(e=>e.y[0]==='x').forEach(e=>t[e.y.slice(1)+e.tr]=(t[e.y.slice(1)+e.tr]||0)+e.n);return[Object.values(s).reduce((a,b)=>a+b),Object.keys(s).filter(k=>s[k]!==t[k])]}"""); print('khớp số câu',cv)
    for k in 'RLws': pg.evaluate("k=>I8_KHO.list(k)",k); pg.wait_for_timeout(250); sh('l'+k); print(k,'tràn',pg.evaluate("()=>document.querySelector('.kho-ov').scrollWidth>innerWidth||document.querySelector('.kh-main').scrollWidth>innerWidth"))
    pg.evaluate("()=>{const d=I8_MG.dbg();window.__K=I8_MG.bai}")
    t=pg.evaluate("()=>{const r=Date.now;window.__sk=0;Date.now=()=>r()+__sk;return 1}")
    bad=[];done=0
    for i,(id,c,y,tr) in enumerate(X[::9]):
        pg.evaluate("id=>I8_KHO.open(id)",id); pg.wait_for_selector('.mg-q',timeout=8000)
        ten=pg.evaluate("""id=>{const e=I8_KHO.ex.find(z=>z.id===id),d=I8_MG.dbg(),L=I8_KHO.ex.filter(z=>z.y===e.y&&z.tr===e.tr),p=L.indexOf(e);window.__Q=d.cauX({y:e.y.slice(1),lv:e.tr,p:p,np:L.length}).map(q=>d.cauI(q,Math.random));return [document.querySelector('.mg-ht').innerText,__Q.length,document.querySelector('.mg-ov').scrollWidth>innerWidth,I8_MG.doing()]}""",id)
        if ten[1]!=c or ten[2]: bad.append([id,ten])
        if i%6==0: sh('b'+id)
        pg.evaluate("()=>{__sk+=30000}"); r=pg.evaluate(BOT,3 if i==1 else 0)
        pg.wait_for_timeout(60); r2=pg.evaluate("()=>[document.querySelector('.mg-nho')&&document.querySelector('.mg-nho').textContent,(document.querySelector('.mg-het .mg-b')||{}).textContent]")
        if i<3 or i==len(X)-1: print(id,ten,r,r2); sh('k'+id)
        if r[0] in('KẸT','LÂU','MẤT') or (i!=1 and 'XP' not in str(r2[0])): bad.append([id,r,r2])
    print('hỏng',bad[:5]); print(pg.evaluate("()=>JSON.stringify([I8_KHO.count(),I8_LED.rows().filter(r=>/^kx?_[wsRL]\\d/.test(r.code)).length,I8_LED.rows().filter(r=>/^kd_t/.test(r.code)).map(r=>r.code),I8_KHO.done('w01'),I8_KHOQ.state()&&I8_KHOQ.state().sets.filter(q=>/^s[RL]$/.test(q.id)).map(q=>[q.id,q.max])])"))
    pg.evaluate("()=>[...document.querySelectorAll('.mg-het button')].find(b=>/danh sách/.test(b.textContent)).click()"); pg.wait_for_timeout(300); print('về',pg.evaluate("()=>[I8_KHO.isOpen(),!!document.querySelector('.mg-ov'),document.querySelector('.kh-tab.on').textContent]")); sh('ve')
    pg.evaluate("()=>{I8_KHO.close();I8_MG.open('i')}"); pg.wait_for_timeout(300); print('mở i cũ:',pg.evaluate("()=>document.querySelector('.mg-ov').innerText.slice(0,40)")); pg.evaluate("()=>I8_MG.close()")
    print('còn chữ',pg.evaluate("()=>/Chớp nhoáng|Quick drills/.test(document.documentElement.innerText)"),h.errs()); h.close()
