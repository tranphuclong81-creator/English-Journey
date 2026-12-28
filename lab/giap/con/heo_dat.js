/* Heo đất bỏ ống khổng lồ của chiêu Hợi: đỏ bóng, hoa mai vàng, khe bỏ tiền trên lưng */
globalThis.CON.heo_dat=N=>{const{Nan,pack,V,ss}=N,m=new Nan({cell:.04}),C='#e0242e',Y='#ffc53d';
m.ball([0,1.05,0],[.98,.9,1.12],{c:C,k:.1,m:'vay'});m.ball([0,1.12,.98],[.4,.34,.3],{c:C,k:.14,m:'vay'});m.ball([0,1.12,1.3],[.3,.24,.1],{c:'#ff6a5a',k:.05,m:'vay'});
for(const k of[-1,1])m.ball([k*.11,1.13,1.39],[.05,.08,.04],{c:'#7a0c16',k:.02,m:'da'});
for(const[x,z]of[[.5,.55],[-.5,.55],[.5,-.6],[-.5,-.6]])m.tube([[x,.5,z],[x,.1,z]],[.26,.22],{c:C,k:.08,m:'vay',n:1});
for(const k of[-1,1]){m.eye([k*.42,1.42,.78],[k*.5,.25,1],.13,{i:'#3a1a12',i1:'#1c0c08',rp:.6});m.tam?0:0;m.leaf([k*.5,1.72,.42],[k*.7,.75,.35],[0,.2,1],.52,.24,{c:C,c1:'#ff7a6a',m:'vay',curl:.7,mw:.35});}
m.rope([[0,1.25,-1.08],[.1,1.42,-1.22],[.02,1.52,-1.34],[-.08,1.4,-1.36],[.02,1.3,-1.42]],[.06,.055,.045,.04,.02],{c:C,m:'vay',seg:9});
m.box?m.box([0,1.94,0],[.05,.05,.3],.02,{c:Y,k:.01,m:'vang'}):0;
const hoa=(p,n,s)=>{const u=V.norm(V.cross(Math.abs(n[1])<.9?[0,1,0]:[1,0,0],n)),v=V.cross(n,u);for(let i=0;i<5;i++){const a=i/5*6.283,d=V.norm(V.add(V.add([n[0]*.12,n[1]*.12,n[2]*.12],u,Math.cos(a)),v,Math.sin(a)));m.leaf(V.add(p,n,.02),d,n,.2*s,.095*s,{c:Y,c1:'#fff0a0',m:'vang',curl:-.25,mw:.65})}};
for(const[a,b]of[[.0,.15],[.75,.55],[.75,-.35],[1.6,.1],[2.4,.55],[2.4,-.35],[1.55,.95],[1.6,-.75]])for(const k of[-1,1]){const n=V.norm([k*Math.sin(a+.35)*Math.cos(b),Math.sin(b),Math.cos(a+.35)*Math.cos(b)]),r=1/Math.hypot(n[0]/.98,n[1]/.9,n[2]/1.12);if(n[2]>.8)continue;hoa([n[0]*r,1.05+n[1]*r,n[2]*r],n,1.15)}
const M=m.build(5200);return{out:pack(M,m.bones),info:m.info}};
