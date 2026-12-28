/* Hợi · Heo: heo mẹ tranh Đông Hồ, hai xoáy âm dương trên mình, đàn heo con, lá dáy */
CON.heo=N=>{const{Nan,V,cat,rng,n3,ss,mix,pack}=N,m=new Nan({cell:.035});
const C='#ff9d8a',C2='#ffc4b0',D='#e86a6a';
m.bone('than',[0,1.5,-.7]);m.bone('dau',[0,2.0,.2],'than');m.bone('taiP',[.42,2.65,.35],'dau');m.bone('taiT',[-.42,2.65,.35],'dau');m.bone('ham',[0,1.85,.7],'dau');m.bone('duoi',[-.7,1.75,-1.75],'than');m.bone('con1',[1.35,.3,.35]);m.bone('con2',[-1.4,.3,.5]);
m.grp({b:'than'},()=>{m.ball([-.2,1.55,-.75],[.98,.92,1.12],{c:C,k:.1,rot:[0,18,0]});m.ball([0,1.65,-.05],[.78,.78,.6],{c:C,k:.2});m.ball([-.15,1.05,-.6],[.72,.5,.9],{c:C2,k:.2,kc:.14,rot:[0,18,0]});
 for(const[x,z]of[[.48,.1],[-.5,.14],[-.85,-1.25],[.25,-1.4]]){m.tube([[x,1.05,z],[x*1.03,.62,z+.04],[x*1.03,.3,z+.05]],[.34,.24,.2],{c:C,k:.12});m.tube([[x*1.03,.27,z+.05],[x*1.03,.1,z+.1]],[.2,.23],{c:'#7a4a3a',k:.03,kc:.02,m:'sung'})}});
/* đuôi xoắn */
m.rope([...Array(16)].map((_,i)=>{const k=i/15,a=k*11;return[-.72-k*.42,1.8+Math.sin(a)*.13+k*.3,-1.78+Math.cos(a)*.13-k*.1]}),[...Array(16)].map((_,i)=>.075*(1-i/22)),{c:C,c1:D,m:'da',seg:8,n:42,b:'duoi'});
m.grp({at:[0,2.12,.38],rot:[4,0,0],b:'dau'},()=>{m.ball([0,.05,0],[.68,.62,.55],{c:C,k:.16});m.ball([.36,-.2,.16],[.34,.32,.32],{c:C2,k:.14,sym:1,kc:.1});
 m.tube([[0,-.05,.4],[0,-.08,.68],[0,-.08,.8]],[.33,.29,.3],{c:C,k:.08,kc:.05});m.ball([0,-.08,.86],[.31,.25,.1],{c:'#ff7f86',k:.03,m:'da'});m.ball([.12,-.07,.96],[.06,.09,.07],{op:'s',c:'#a8323c',k:.02,sym:1});
 m.ball([0,-.38,.56],[.27,.15,.28],{c:C2,k:.07,b:'ham'});m.ball([0,-.335,.76],[.27,.03,.26],{op:'s',c:'#a8323c',k:.025,m:'da'});
 m.rope([[.2,-.36,.74],[.29,-.27,.84],[.31,-.1,.86]],[.05,.042,.006],{c:'#fffbe8',m:'sung',seg:8,n:7,sym:1,b:'ham'});
 m.ball([.27,.2,.42],[.17,.06,.12],{c:C,k:.06,sym:1,rot:[0,0,12]});m.eye([.27,.1,.45],[.32,.05,1],.145,{sym:1,i:'#5a3018',i1:'#2a1408',rp:.5,ri:.9,w:'#fff'});
 for(const k of[-1,1]){const b=k>0?'taiP':'taiT';m.tube([[k*.42,.46,.0],[k*.62,.62,.12],[k*.76,.46,.34],[k*.78,.22,.44]],[.18,.2,.15,.03],{c:C,k:.06,b});m.tube([[k*.5,.5,.12],[k*.64,.55,.24],[k*.73,.4,.42]],[.09,.11,.05],{op:'p',c:D,kc:.06,b})}
 /* hoa đào cài tai */
 for(let q=0;q<2;q++)for(let i=0;i<5;i++){const a=i/5*6.283+q*.6;m.leaf([-.42,.6,.3],[Math.cos(a)*(q?.6:1),Math.sin(a)*(q?.6:1),.6],[0,0,1],.24-q*.06,.1,{c:'#ff5f94',c1:'#ffd0de',m:'lv',curl:.3,mw:.65})}m.leaf([-.42,.6,.33],[0,0,1],[0,1,0],.12,.05,{c:'#ffd257',m:'vang'})});
/* xoáy âm dương: nửa đỏ sẫm nửa vàng, viền đen, chấm lông quanh như nét khắc gỗ */
const YY=[[[.86,1.72,-.25],.42],[[-1.12,1.65,-.55],.46],[[-.62,1.85,-1.72],.4]];
const cs=YY.map(([p,r])=>({p,r,n:null}));
m.paint(v=>{if(v.m||v.W[7]+v.W[8]>.3)return;let best=null,bd=9;for(const c of cs){const d=Math.hypot(v.p[0]-c.p[0],v.p[1]-c.p[1],v.p[2]-c.p[2]);if(d<bd){bd=d;best=c}}v.c2=[.35,.08,.1];if(bd>best.r+.1)return void(v.f=-1);if(!best.n){const q=m.snap(best.p,6),n=m.n(...q);best.q=q;best.n=n;best.u=V.norm(V.cross([0,1,0],n));best.v=V.cross(n,best.u)}const e=V.sub(v.p,best.q),x=V.dot(e,best.u)/best.r,y=V.dot(e,best.v)/best.r,R=Math.hypot(x,y);if(R>1){v.f=Math.max(-1,(1.13-R)*9);return}const a=Math.atan2(y,x)+R*2.6,s=Math.sin(a);v.c=s>0?[1,.83,.32]:[.86,.2,.2];v.f=Math.max(-1,Math.min(1,Math.max(.1-Math.abs(s)*R,.06-(1-R))*8))});
m.cover({seed:3,gap:.1,on:v=>v.b[0]===1&&v.n[1]>.55&&v.p[1]>2.05&&v.p[2]<0?.8:0,dir:()=>[0,.5,-1],len:.17,wid:.03,c:'#c94a4a',c1:'#ffb0a0',lift:.6});
/* vòng cổ hoa */
m.grp({at:[0,1.85,.12],rot:[62,0,0],b:'than'},()=>{m.rope([...Array(21)].map((_,i)=>{const a=i/20*6.2832;return[Math.sin(a)*.74,0,Math.cos(a)*.72]}),Array(21).fill(.08),{c:'#2f9a4a',m:'vai',seg:8,n:40});for(let i=0;i<13;i++){const a=(i-6)*.3,x=Math.sin(a)*.8,z=Math.cos(a)*.78;for(let j=0;j<6;j++){const b=j/6*6.283;m.leaf([x,.02,z],[Math.sin(a)*.9+Math.cos(a)*Math.cos(b),Math.sin(b),Math.cos(a)*.9-Math.sin(a)*Math.cos(b)],[Math.sin(a),0,Math.cos(a)],.15,.055,{c:i%2?'#ffc53d':'#ff5f94',c1:i%2?'#ffe88a':'#ffd0de',m:'lv',curl:.2,mw:.65})}}});
/* heo con: hai chú */
for(const[b,x,z,ry,c]of[['con1',1.42,.35,-28,'#ffb0a0'],['con2',-1.45,.5,30,'#ffa48f']])m.grp({at:[x,.0,z],rot:[0,ry,0],s:.92,b},()=>{m.ball([0,.42,-.12],[.27,.25,.36],{c,k:.04});m.ball([0,.52,.22],[.22,.21,.2],{c,k:.08});m.ball([0,.49,.42],[.1,.08,.05],{c:'#ff7f86',k:.02,m:'da'});for(const[X,Z]of[[.13,.08],[-.13,.08],[.13,-.32],[-.13,-.32]])m.tube([[X,.26,Z],[X,.07,Z]],[.085,.075],{c,k:.04,n:1});m.leaf([.14,.68,.2],[.5,.4,.5],[0,.3,1],.18,.07,{c,c1:D,m:'da',sym:1,curl:-.5});m.eye([.1,.56,.38],[.3,.1,1],.042,{sym:1,i:'#3a2014',i1:'#1a0c08',rp:.6,ri:.92});m.ball([.038,.49,.472],[.014,.022,.02],{op:'s',c:'#a8323c',k:.008,sym:1})});
/* cỏ và lá dáy */
m.grp({b:'goc'},()=>m.ball([0,-.12,-.4],[1.75,.2,1.5],{c:'#7cc25a',k:.03,m:'da2'}));const r=rng(6);for(let i=0;i<26;i++){const a=i*2.4,q=1.15+r()*.45;m.leaf([Math.cos(a)*q,.02,-.4+Math.sin(a)*q*.86],[Math.cos(a)*.35,1,Math.sin(a)*.35],[Math.cos(a),0,Math.sin(a)],.3+r()*.2,.05,{c:'#3f8a3a',c1:'#a8dc6a',m:'lv',curl:.2,b:'goc'})}
const M=m.build(7800);return{out:pack(M,m.bones),info:m.info}};
