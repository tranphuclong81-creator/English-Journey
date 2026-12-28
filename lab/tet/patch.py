#!/usr/bin/env python3
# Gắn js/class3d-tet.js vào js/class3d-world.js (chạy lại bao nhiêu lần cũng được)
import os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/../..')
p='js/class3d-world.js';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    if b in s: return
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
r("const SN=!GZ&&(d=>","/* ĐẢO TẾT: js/class3d-tet.js lo phần nhìn. Tự bật tới hết 21/2/2027 (sau Rằm tháng Giêng) rồi đảo thường trở lại. Tắt sớm: window.C3D_TET_ON=false hoặc ?tet=0. Không tải được tệp đó thì đảo thường hiện ra */\nconst TE=!location.search.includes('tet=0')&&(location.search.includes('tet=1')||window.C3D_TET_ON!==false&&Date.now()<Date.UTC(2027,1,21,17));let TT=null;\nconst tetLoad=()=>window.C3D_TET?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=K.base+'class3d-tet.js';s.onload=ok;s.onerror=()=>{s.remove();no(Error('tet'))};document.head.append(s)});\nconst SN=!TE&&!GZ&&(d=>")
r("const R0=1.72,H=7.2,n=6;for(let i=0;i<n;i++){","const R0=1.72,H=7.2,n=6;if(TT)TT.tower(b,l,R0,H);else{for(let i=0;i<n;i++){")
r("b.add(sph(.17,12,9),'#ffd34a',x,H+2.82,z);","b.add(sph(.17,12,9),'#ffd34a',x,H+2.82,z)}")
r("b.add(cyl(3.3,4.2,1.1,22),sc('#a79b93','#c3cfe2'),x,-.5,z);for(let i=0;i<15;i++){const a=i/15*TAU;if(CO(a)<-.86)continue;","if(!TT)b.add(cyl(3.3,4.2,1.1,22),sc('#a79b93','#c3cfe2'),x,-.5,z);for(let i=0;i<15&&!TT;i++){const a=i/15*TAU;if(CO(a)<-.86)continue;")
r("for(let i=0;i<=NF;i++)V.push(mp(i/NF*TAU,Math.min(MH-.001,j/NH*MH)));","for(let i=0;i<=NF;i++)V.push(TT?j===NH?[0,TT.dinh+.12,MZ]:mp(i/NF*TAU,j/(NH-1)*TT.dinh):mp(i/NF*TAU,Math.min(MH-.001,j/NH*MH)));")
r("n=SI(a[0]*2.7+a[2]*1.9)*.8;c.set(SN?","n=SI(a[0]*2.7+a[2]*1.9)*.8;c.set(TT?TT.nui(a,q,e):SN?")
r("async function build(prog){ui();const b=new Build(),l=new Build();land(b,l);prog(.3);await tick();air(b);","async function build(prog){ui();if(TE)try{await tetLoad();TT=window.C3D_TET({K,G0,PL,BY,LH,LHO,GT,BG,FM,DQ,circ,LP,ST,near2,veil,lump,signTex,hits,GZ,MZ,mp})}catch(e){console.error(e);TT=null}const b=new Build(),l=new Build();(TT||{land}).land(b,l);prog(.3);await tick();air(b);if(TT)TT.air({sky,sea,clouds,boat,ball,gulls});")
r("for(const p of PL)if(H[p.id]){house(p,H[p.id]);await tick()}prog(.85);","for(const p of PL){const f=TT&&TT.H[p.id]||H[p.id];if(f){house(p,f);await tick()}}if(TT){TT.them(b,l);TT.dan();TT.lon()}prog(.85);")
r("function on(v){if(SN){const h=","function on(v){if(SN||TT){const h=")
r("if(v){sun.color.set('#fff0e0');","if(v&&TT)TT.light(v,h);else if(v){sun.color.set('#fff0e0');")
r(" flags.forEach((m,i)=>{m.rotation.y="," if(TT)TT.step(dt,t);flags.forEach((m,i)=>{m.rotation.y=")
r('const E=port?[0,6.2,20.5,0,2.2,-10]:[0,5.3,21.4,0,3.2,-7];','const E=TT?port?[0,6.4,21.6,0,4.6,-10]:innerHeight<480?[0,4.4,22.2,0,7.1,-7]:[0,5.0,21.8,0,4.5,-7]:port?[0,6.2,20.5,0,2.2,-10]:[0,5.3,21.4,0,3.2,-7];')
r("/* hàng chọn bài, dùng chung cho đường leo núi và khu tự luyện */","/* đảo Tết: dòng nhắc nằm dưới, không che số năm và bảng đếm ngược */@media(min-width:901px) and (min-height:481px){#wrap.isl.tt #note{top:auto;bottom:98px}}@media(max-height:480px){#wrap.isl.tt #note{top:auto;bottom:66px}}\n/* hàng chọn bài, dùng chung cho đường leo núi và khu tự luyện */")
r("function paintDock(n){if(!dock||dead)return;","function paintDock(n){if(!dock||dead)return;wrap.classList.toggle('tt',!!TT&&n===5);")
r('dbg:{PL,BY,LH,FM,circ,','dbg:{get TT(){return TT},hits,PL,BY,LH,FM,circ,')
open(p,'w',encoding='utf8').write(s);print('đã gắn')
