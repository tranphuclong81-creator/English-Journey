/* Tỵ · Rắn, phần thân: lục bảo, bành mang xòe, hoa văn hổ mang, bụng vàng chanh có đốt */
CON.ran_than=N=>{const{Nan,V,cat,rng,n3,ss,mix,pack}=N,L=11,m=new Nan({cell:.05});
const R=z=>mix(.24,.40,ss(.6,3.2,z))*(1-ss(6.2,11,z)*.93);
const P=[],Q=[];for(let i=0;i<=30;i++){const z=i/30*L;P.push([0,0,z]);Q.push(R(z))}m.tube(P,Q,{c:'#1f9a4a',k:.02,n:44,m:'vay'});
/* bành mang */
m.ball([0,.02,1.0],[.86,.17,.92],{c:'#1f9a4a',k:.16,m:'vay'});
const bl=v=>v.p[1]<-.02&&(v.n[1]<-.45);
m.paint(v=>{const[x,y,z]=v.p,ax=Math.abs(x);if(v.n[1]<-.42){const w=z<2.2?.3:9;if(ax<w+.02){const q=z*Math.PI*2/.4;v.c=V.mix([.9,.88,.34],[1,1,.66],.5-.5*Math.sin(q));v.c2=[.4,.62,.18];v.f=Math.max(-1,Math.min(1,(Math.cos(q)-.74)*3))}else v.c=V.mix([.75,.93,.4],[.2,.68,.34],ss(.3,.75,ax))}
 else{const k=n3(x*3,y*3,z*3);v.c=V.mix([.05,.5,.26],[.24,.78,.36],k);if(z>2){/* khoang vàng */const s=Math.sin(z*5.2+Math.cos(Math.atan2(x,y))*1.4);v.c2=[.95,.83,.25];v.f=Math.max(-1,Math.min(1,(s-.72)*3.4))}}});
/* hai đốm mắt vàng trên bành, cả mặt trước lẫn mặt sau */
for(const y of[-1,1])m.grp({at:[0,0,0]},()=>{m.swirl([.52,y*.2,.95],.2,1.9,.026,{sym:1,c:y>0?'#ffd257':'#e8a51e'})});
m.cover({seed:3,gap:.125,on:v=>v.n[1]>-.38&&v.p[2]>.2&&v.p[2]<10.6?1:0,dir:()=>[0,0,1],len:v=>.09+.42*R(v.p[2]),wid:v=>.032+.2*R(v.p[2]),c:v=>v.f>0?'#e8c02e':v.r<.5?'#1f9a4a':'#157a3c',c1:v=>v.f>0?'#fff0a0':'#8ff07a',m:'vay',lift:.13,curl:-.05,rg:.15,mw:.62});
/* gai lưng nhỏ */
for(let i=0;i<34;i++){const z=2.2+i*.24,r=R(z);m.leaf([0,r*.9,z],[0,.8,1],[0,-.2,1],.16+r*.32,.05,{c:'#0f7a3a',c1:'#c8ff7a',m:'lv',curl:.3})}
const M=m.ong(L,110,20,{wx:z=>1+2.4*Math.exp(-Math.pow((z-1)/.62,2))});return{out:pack(M,m.bones),info:m.info}};
