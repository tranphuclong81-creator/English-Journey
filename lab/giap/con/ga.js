/* Dậu · Gà trống: gà Đại Cát tranh Đông Hồ, xòe hai cánh, đuôi quạt năm màu, chân Đông Tảo */
CON.ga=N=>{const{Nan,V,cat,rng,n3,ss,mix,pack}=N,m=new Nan({cell:.033}),r=rng(7);
const D='#0f5a4a',O='#f08a24',Y='#ffc53d',R='#d8202e',L='#f2b03a';
m.bone('than',[0,1.35,-.4]);m.bone('co',[0,2.0,-.05],'than');m.bone('dau',[0,2.95,.18],'co');m.bone('canhP',[.5,1.95,-.3],'than');m.bone('canhT',[-.5,1.95,-.3],'than');m.bone('duoi',[0,1.75,-.95],'than');m.bone('ham',[0,2.95,.4],'dau');
m.grp({b:'than'},()=>{m.ball([0,1.6,-.42],[.56,.56,.66],{c:D,k:.1,rot:[-20,0,0],m:'lv'});m.ball([0,1.72,.02],[.44,.5,.36],{c:'#b3202c',k:.16,m:'lv',kc:.08});m.ball([.3,1.22,-.3],[.24,.36,.27],{c:'#1b7a5c',k:.12,sym:1,m:'lv'});
 /* chân Đông Tảo to sần, một chân co */
 m.tube([[.3,1.0,-.28],[.34,.5,-.26],[.34,.12,-.2]],[.17,.135,.145],{c:L,k:.05,kc:.02,m:'vay'});for(const[a,l]of[[-.6,.38],[0,.44],[.6,.38],[3.14,.24]])m.tube([[.34,.11,-.18],[.34+Math.sin(a)*l*.6,.13,-.18+Math.cos(a)*l*.6],[.34+Math.sin(a)*l,.05,-.18+Math.cos(a)*l]],[.12,.09,.05],{c:L,k:.05,m:'vay'});
 m.tube([[-.3,1.05,-.25],[-.36,.86,.12],[-.36,.52,.3]],[.17,.13,.13],{c:L,k:.05,kc:.02,m:'vay'});for(const[a,l]of[[-.5,.34],[0,.38],[.5,.34],[3.14,.2]])m.tube([[-.36,.48,.32],[-.36+Math.sin(a)*l*.7,.42,.34+Math.cos(a)*l*.6],[-.36+Math.sin(a)*l,.24,.34+Math.cos(a)*l*.75]],[.11,.08,.045],{c:L,k:.05,m:'vay'})});
m.tube([[0,1.95,-.02],[0,2.4,.02],[0,2.85,.12]],[.42,.31,.235],{c:O,k:.18,b:'co',m:'lv'});
m.grp({at:[0,3.02,.2],b:'dau'},()=>{m.ball([0,0,0],[.24,.25,.25],{c:'#e04030',k:.08,m:'da'});
 m.tube([[0,.0,.18],[0,-.02,.38],[0,-.1,.52]],[.13,.09,.015],{c:Y,k:.03,kc:.015,m:'sung'});m.tube([[0,-.1,.16],[0,-.13,.34],[0,-.16,.42]],[.085,.055,.012],{c:'#e89a1e',k:.02,kc:.015,m:'sung',b:'ham'});
 /* mào */for(const[z,h,q]of[[.2,.2,.1],[.09,.34,.13],[-.04,.42,.14],[-.17,.38,.13],[-.28,.26,.11]])m.tube([[0,.14,z*.8],[0,.18+h*.5,z],[0,.2+h,z-.07]],[q*.62,q*.6,.03],{c:R,k:.05,m:'da'});
 /* tích */m.tube([[.07,-.16,.2],[.09,-.32,.24],[.085,-.42,.22]],[.06,.085,.05],{c:R,k:.03,m:'da',sym:1,b:'ham'});m.ball([.19,-.04,-.02],[.05,.09,.07],{c:'#fff3e0',k:.02,sym:1,m:'da'});
 m.eye([.175,.06,.1],[.8,.1,.6],.078,{sym:1,i:'#ffd23a',i1:'#e86a10',rp:.42,ri:.86,w:'#fff'});m.ball([.17,.14,.12],[.09,.03,.09],{c:'#b3202c',k:.025,sym:1,rot:[0,30,-14],m:'da'})});
/* lông cổ óng vàng phủ nhiều lớp */
m.cover({seed:4,gap:.082,on:v=>v.b[0]===2||v.b[0]===3&&v.p[1]<2.95&&v.p[2]<.3&&v.m===6?1:0,dir:v=>[v.p[0]*.9,-1,(v.p[2]-.05)*.8],len:v=>.3+.22*ss(2.8,2.0,v.p[1]),wid:.05,c:v=>v.r<.5?'#f08a24':'#ffb52e',c1:v=>v.r<.35?'#c4401c':'#ffe07a',m:'lv',lift:.2,curl:-.05});
m.cover({seed:14,gap:.105,on:v=>v.b[0]===1&&v.m===6&&v.p[1]>.95?1:0,dir:v=>v.p[2]>.1?[v.p[0]*.5,-1,.2]:[v.p[0]*.5,-.55,-1],len:.25,wid:.07,c:v=>v.p[2]>-.02&&Math.abs(v.p[0])<.42?'#8f1424':v.r<.5?'#0f5a4a':'#1b7a5c',c1:v=>v.p[2]>-.02&&Math.abs(v.p[0])<.42?'#e0402e':'#38c08a',m:'lv',lift:.16,curl:-.05});
/* hai cánh giang rộng: ba tầng lông */
for(const k of[-1,1]){const b=k>0?'canhP':'canhT';m.tube([[k*.45,1.95,-.3],[k*.95,2.35,-.34],[k*1.45,2.62,-.38]],[.17,.13,.07],{c:'#b3202c',k:.1,b,m:'lv'});
 for(let i=0;i<13;i++){const u=i/12,p=[k*mix(.55,1.5,u),mix(1.98,2.66,u),-.36],a=mix(-1.35,.42,u*u*.6+u*.4);m.leaf(p,[k*Math.cos(a),Math.sin(a),-.12],[0,.1,1],mix(.7,1.22,Math.pow(u,.7)),.115,{c:['#0f5a4a','#13465e','#0f5a4a'][i%3],c1:i%2?'#38c0a0':'#2f86d0',m:'lv',curl:-.1,mw:.7,b})}
 for(let i=0;i<11;i++){const u=i/10,p=[k*mix(.52,1.42,u),mix(2.02,2.68,u),-.3],a=mix(-1.3,.36,u*u*.6+u*.4);m.leaf(p,[k*Math.cos(a),Math.sin(a),-.02],[0,.1,1],mix(.48,.74,u),.1,{c:'#c4401c',c1:'#ffc53d',m:'lv',curl:-.1,mw:.7,b})}
 for(let i=0;i<9;i++){const u=i/8,p=[k*mix(.5,1.36,u),mix(2.04,2.68,u),-.24],a=mix(-1.2,.3,u);m.leaf(p,[k*Math.cos(a),Math.sin(a),.05],[0,.1,1],mix(.3,.42,u),.085,{c:'#8f1424',c1:'#ff6a3a',m:'lv',curl:-.1,mw:.65,b})}}
/* đuôi: lông lưỡi liềm lớn xòe quạt */
const TC=[['#0b4a58','#2fb4a0'],['#b3202c','#ff7a3a'],['#123a7a','#4a9af0'],['#0f5a4a','#5fd08a'],['#e8901e','#ffe07a']];
for(let i=0;i<17;i++){const u=i/8-1,c=TC[i%5],a=u*1.12,h=1.75-.45*Math.abs(u)+(i%2)*.18;const p0=[u*.12,1.8,-1.0],P=[p0,[Math.sin(a)*h*.45+u*.12,1.85+Math.cos(a)*h*.72,-1.22],[Math.sin(a)*h*.95,2.0+Math.cos(a)*h*1.02,-1.5+(i%2)*.1],[Math.sin(a)*h*1.32+u*.1,1.86+Math.cos(a)*h*.86,-1.72+(i%2)*.1]];m.rope(P,[.05,.115,.13,.012],{c:c[0],c1:c[1],m:'lv',seg:6,n:14,dep:.2,up:[Math.cos(a),-Math.sin(a),0],b:'duoi'})}
m.grp({b:'than'},()=>{m.swirl([.55,1.3,-.2],.19,2,.02);m.swirl([-.55,1.3,-.2],.19,2,.02,{hand:-1})});
for(const[x,y,z]of[[.34,.05,.28],[.09,.05,.14],[.59,.05,.14]])m.rope([[x,y+.03,z-.03],[x*1.0,y+.02,z+.05],[x,y-.05,z+.1]],[.035,.028,.004],{c:'#fff3d0',m:'sung',seg:6,b:'than'});
/* bệ: mặt trời mọc và rơm vàng */
m.grp({b:'goc'},()=>{m.tube([[.3,-.02,-.2],[.3,.01,-.2]],[.6,.55],{c:'#c98a3a',k:.05,n:1,m:'da2'})});m.paint(v=>{if(v.m===9)v.c=V.mix([.66,.44,.2],[.92,.72,.34],n3(v.p[0]*9,v.p[1]*9,v.p[2]*9))});
for(let i=0;i<36;i++){const a=i*2.4,q=.35+r()*.45;m.leaf([.3+Math.cos(a)*q,.36-q*.32,-.2+Math.sin(a)*q],[Math.cos(a+1.2),-.12+r()*.3,Math.sin(a+1.2)],[0,1,0],.4,.03,{c:'#d9a23a',c1:'#ffe08a',m:'long',curl:-.2,b:'goc'})}
const M=m.build(5600);return{out:pack(M,m.bones),info:m.info}};
