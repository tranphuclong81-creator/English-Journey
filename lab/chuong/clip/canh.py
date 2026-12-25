# Các cảnh 3D của clip, quay ngay trong phòng 17. python3 canh.py <thư mục ra> <cao> [cảnh,cảnh] [bước khung]
#   ra: <cảnh>/0000.jpg … và <cảnh>.json (chỗ đứng của từng đầu trên màn hình để dán tên, điểm)
import sys,os,json,time,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import quay; from quay import *
IN="try{sessionStorage.setItem('i8-gate','1');localStorage.setItem('i8-track','ielts');for(const k of['hub','school','beacon'])localStorage.setItem('i8-world-'+k,'1')}catch(e){};window.I8_CHUONG_THU=1;"
quay.VT=VT+IN
JS=r'''
(()=>{const E=__ev,B=q=>__bell(q);
/* ép chất lượng cao, bỏ mọi thứ tự giảm */
window.__q=pr=>{__ev('slow=0;qual=1;if(pr!=='+pr+'){pr='+pr+';R.setPixelRatio('+pr+');W=0}')};
window.__CAMF=null;window.__heads=()=>B(`CUR.map((c,i)=>{const p=PD[i],a=c.a;if(!a||!p)return null;vp.set(p.x,p.h+(a.y||0)+(a.c.top||1.9)+.14,p.z).project(K.cam3);const X=(vp.x+1)/2,Y=(1-vp.y)/2,on=vp.z<1&&a.c.root.visible&&p.h>-1.2;return[c.n,+X.toFixed(4),+Y.toFixed(4),on?1:0,+Math.hypot(p.x-K.cam3.position.x,p.z-K.cam3.position.z).toFixed(2)]})`);
window.__fr=(ms,pr)=>{__q(pr);__vt.step(ms);const c=__ev('cv');return[c.toDataURL('image/jpeg',.94).slice(23),__heads()]};
window.__run=(ms,n)=>{for(let i=0;i<n;i++){__ev('slow=0');__vt.step(ms)}};
/* đi nhanh không vẽ hình */
window.__skip=(ms,n)=>{const R=__ev('R'),r=R.render;R.render=()=>{};try{for(let i=0;i<n;i++){__ev('slow=0');__vt.step(ms)}}finally{R.render=r}};
})()
'''
# Khoai là nhân vật chính (đứng bét), Mít dẫn đầu
KHOAI=[2,3,0,7,1,0,10,0]
class C(Quay):
    def __init__(s,W,H,pr): super().__init__(W,H,1); s.pr=pr
    def mo(s):
        s.vao(); s.ev(JS); s.ev("()=>{const st=document.createElement('style');st.textContent='body>*:not(#c3dHost):not(script){display:none!important}';document.head.append(st);__vt.on()}")
        s.ev("l=>{__ev('me').name='Khoai';__ev('Object.assign(look,{skin:'+l[0]+',hood:'+l[1]+',tone:'+l[2]+',hair:'+l[3]+',hc:'+l[4]+',pet:0,face:'+l[6]+',eye:'+l[7]+'});dress(me)');window.__HOLD=1}",KHOAI)
        s.ev("()=>{__bell('enter1()');__skip(33.333,20)}")
        s.ev("""()=>{__bell(`window.__k=n=>[...K.peers.values()].filter(p=>p.name===n).map(keyOf)[0]||meK()`);__bell(`(()=>{const id='clip1';G=mkG(id,pickAll(),lobby().L.map(p=>[p.k,p.n,0]),lobby().L[0].k,1);begin();go(0)})()`)}""")
    def cx(s,q): return s.ev("q=>__bell(q)",q)
    def skip(s,n): s.ev("n=>__skip(33.333,n)",n)
    def rec(s,ten,n,out,buoc=1,truoc=None):
        d=f'{out}/{ten}'; os.makedirs(d,exist_ok=True); T=[]; t0=time.time()
        for i in range(n):
            if truoc and i in truoc: s.cx(truoc[i])
            if i%buoc: s.skip(1); T.append(None); continue
            j,h=s.ev("p=>__fr(33.3333,p)",s.pr); open(f'{d}/{i:04d}.jpg','wb').write(base64.b64decode(j)); T.append(h)
        json.dump(T,open(f'{out}/{ten}.json','w'),ensure_ascii=False); print(ten,n,'khung',round(time.time()-t0),'giây',flush=True)
# câu trả lời của chín câu đầu: Mít đúng nhanh, Khoai gần như sai hết
def tra_loi(s,n):
    s.cx("""(()=>{const P=G.P.map(p=>p[0]),N=Object.fromEntries(G.P.map(p=>[p[1],p[0]])),SK1={'Mít':[1,1,1,1,1,1,1,1,1],'Dừa':[1,1,1,0,1,1,1,1,0],'Na':[1,0,1,1,1,0,1,1,1],'Bắp':[1,1,0,1,0,1,1,0,1],'Cam':[0,1,1,1,1,0,0,1,1],'Sen':[1,0,1,0,1,1,0,1,0],'Ổi':[0,1,0,1,0,1,1,0,0],'Mận':[1,0,0,1,1,0,0,0,1],'Bơ':[0,1,0,0,1,0,0,1,0],'Khoai':[0,0,1,0,0,0,1,0,0]},SPD={'Mít':1.3,'Dừa':2.2,'Na':2.4,'Bắp':3,'Cam':2.7,'Sen':3.4,'Ổi':4,'Mận':3.8,'Bơ':4.4,'Khoai':5};
    for(const n in N){const A1=[];for(let i=0;i<%d;i++){const ok=okI(G.q[i]),m=canon(G.q[i]).length;A1.push([SK1[n][i]?ok:(ok+1)%%m,Math.min(SPD[n]+(i*7%%5)*.4,lim(G,i)-.5)])}G.A[N[n]]=A1}G.v++;const I={};for(const k of P)I[k]={t:'cong',v:''};window.__DEAL={3:I,6:I};const J={},it=window.__I={'Mít':'cong','Na':'khien','Dừa':'cong','Bắp':'x2','Cam':'bo','Sen':'x2','Mận':'x3','Ổi':'bo2','Bơ':'x3'};for(const n in it)J[N[n]]={t:it[n],v:''};J[N['Khoai']]={t:'dam',v:N['Mít']};window.__DEAL[9]=J;window.__N=N})()"""%n)
def so_lieu(s,out):
    nm="Object.fromEntries(G.P.map(p=>[p[0],p[1]]))"; M={}
    tra_loi(s,1); M['p1']=s.cx("Object.fromEntries(G.P.map(p=>[p[1],points(G,p[0],1).last]))"); tra_loi(s,9); M['r0']=s.cx("ranks(G,9).map(r=>[%s[r.k],r.s])"%nm)
    # ba câu cuối: Khoai đúng cả ba và liều ×5, Mít sai hai câu cuối
    s.cx("""(()=>{const D={'Mít':[1,0,0],'Dừa':[1,1,0],'Na':[0,1,1],'Bắp':[1,0,1],'Cam':[1,1,0],'Sen':[0,1,1],'Ổi':[1,0,0],'Mận':[0,1,0],'Bơ':[1,0,1],'Khoai':[1,1,1]};for(const n in __N){const A1=G.A[__N[n]];D[n].forEach((d,j)=>{const i=9+j,ok=okI(G.q[i]),m=canon(G.q[i]).length;A1.push([d?ok:(ok+1)%m,n==='Khoai'?1.6:3.4+j*.5])})}G.U={[__N['Khoai']]:1};G.v++})()"""); M['r1']=s.cx("ranks(G,12).map(r=>[%s[r.k],r.s])"%nm); s.cx("G.U={};G.v++"); print(M,flush=True); json.dump(M,open(out+'/meta.json','w'),ensure_ascii=False)
def canh(out,H,chon,buoc):
    W=H*16//9; s=C(960,540,H/540); s.mo(); print(s.errs()[:4])
    w=lambda t:not chon or t in chon
    if w('so'): so_lieu(s,out); s.cx("G.A={};G.v++")
    if w('mo'): s.rec('mo',int(9.2*30),out,buoc,{0:"music(0)",150:"__CAMF=t=>[1.6-t*.42,3.9+t*.03,3.3-t*.12,.25-t*.06,2.45,-7];cam1('clip');SC.joy=.9;CUR.forEach((c,i)=>later(gt0()+i*.09,()=>{act(c.a,['wave','hand','dance'][i%3],2.4);mood(c.a,'hao',5);hopA(c.a,1.4,.3)}))"})
    if w('diem'):
        tra_loi(s,1); s.cx("G.s=1;G.t0=now();heights(0);cam1('ask',1);hideUI();for(const c of CUR)mood(c.a,'nghi',99);SCO={}"); s.skip(20)
        s.cx("go(2);__CAMF=t=>[-1.5+t*.36,4.1,3.2-t*.05,-.2+t*.05,2.6,-7];cam1('clip',1)"); s.rec('diem',int(6.4*30),out,buoc,{100:"TL=TL.filter(q=>q[0]<6)"})
    if w('hop') or w('dam') or w('giau') or w('cuoi'):
        tra_loi(s,9); s.cx("G.s=17;G.t0=now();PD.forEach(p=>{p.bt=0});heights(9);TL=[];cam1('ask',1);for(const c of CUR)mood(c.a,'vui',99)"); s.cx("(()=>{const R=ranks(G,9),top=R[0].s;R.forEach(r=>HT0[r.k]=.4+3.0*r.s/top)})()"); s.skip(70); print('hạng',s.cx("ranks(G,9).map(r=>[(G.P.find(p=>p[0]===r.k)||[])[1],r.s])"))
    if w('hop'): s.cx("__CAMF=t=>[1.7-t*.4,4.5,3.6-t*.1,.2-t*.04,2.9,-7];cam1('clip',1)"); s.skip(4); s.rec('hop',int(6.2*30),out,buoc,{12:"dropBox()",75:"CUR.forEach((c,i)=>{const t=__I[c.n]||'dam';later(gt0()+(t==='dam'?.05:.25+i*.12),()=>boxPop(c.k,t,9))})"})
    if w('dam'):
        s.cx("cam1('ask',1)"); s.skip(8); s.rec('dam',int(4.4*30),out,buoc,{8:"hitEv({a:__N['Khoai'],b:__N['Mít'],d:1500,w:'ok'},9)"})
    if w('giau'):
        s.cx("TL=[];__CAMF=t=>[-1.3+t*.4,4.2,3.4+t*.12,-.1,2.5,-7];cam1('clip',1);G.s=19;G.P.forEach(p=>HT0[p[0]]=1.5);for(const c of CUR)mood(c.a,'ngac',99)"); s.rec('giau',int(4.6*30),out,buoc)
    if w('cuoi'):
        s.cx("TL=[];cam1('ask',1);dimT=.62;for(const c of CUR)mood(c.a,'nghi',99)"); s.skip(50); s.rec('cuoi',int(3.0*30),out,buoc)
    if w('nhat') or w('thuong'):
        if not chon or 'cuoi' not in chon and 'giau' not in chon: tra_loi(s,9)
        s.cx("TL=[];hideUI();G.s=FIN;G.t0=now();G.f=['Khoai','Na','Mít','Bắp','Dừa','Cam','Sen','Bơ','Ổi','Mận'].map(n=>__N[n]);CER={o:G.f.slice(),up:{}};PD.forEach(p=>{p.h=-5.6;p.bt=0});dimT=.9;dim=.9;lit();__CAMF=t=>[.55-t*.14,3.75+t*.03,1.0+t*.08,0,3.62,-6];cam1('clip',1);for(const c of CUR)mood(c.a,'hao',99)"); s.skip(6)
        if w('nhat'): s.rec('nhat',int(9.6*30),out,buoc,{18:"CER.up[0]=1",42:"dimT=.12;SC.joy=1;U.w.value=-3;boom();bulb(1,0);(()=>{const a=CUR.find(c=>c.k===G.f[0]).a;act(a,'dance',4);hopA(a,3,.4)})()",122:"__CAMF=t=>[.9-t*.16,4.3,2.6+t*.16,0,5.95,-9];cam1('clip',1);dimT=0",150:"strike();act(CUR.find(c=>c.k===G.f[0]).a,'shine',1.2)",172:"boom();U.w.value=-3;SC.joy=1;CUR.forEach(c=>hopA(c.a,2.2,.3))"})
        else: s.cx("CER.up[0]=1;dimT=0"); s.skip(60)
        if w('thuong'):
            s.cx("TL=[];dimT=0;for(let j=1;j<10;j++)CER.up[j]=1;__CAMF=t=>[1.0-t*.3,4.3,3.2-t*.06,0,2.75,-6];cam1('clip',1);CUR.forEach((c,i)=>{act(c.a,'clap',9);mood(c.a,'vui',99)})"); s.skip(70); s.rec('thuong',int(6.4*30),out,buoc,{0:"SC.joy=.8;CUR.forEach((c,i)=>{act(c.a,['wave','hand','clap'][i%3],9)})",60:"boom();SC.joy=1"})
    print('lỗi',s.errs()[:6]); s.close()
if __name__=='__main__':
    out=sys.argv[1]; H=int(sys.argv[2]); ch=[x for x in sys.argv[3].split(',') if x] if len(sys.argv)>3 else []; bu=int(sys.argv[4]) if len(sys.argv)>4 else 1; os.makedirs(out,exist_ok=True); canh(out,H,ch,bu)
