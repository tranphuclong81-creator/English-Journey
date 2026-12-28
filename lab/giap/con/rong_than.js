/* Thìn · Rồng, phần thân: nằm thẳng, vảy đỏ viền vàng, bụng đốt vàng, vây lưng hình lửa */
CON.rong_than=N=>{const{Nan,V,cat,rng,n3,ss,mix,pack}=N,L=12,m=new Nan({cell:.05});
const R=z=>.40*Math.pow(ss(-.5,2.4,z)*.45+.55,1)*(1-ss(6,12,z)*.86);
const P=[],Q=[];for(let i=0;i<=30;i++){const z=i/30*L;P.push([0,0,z]);Q.push(R(z))}m.tube(P,Q,{c:'#c4161f',k:.02,n:44,m:'vay'});
m.paint(v=>{const r=Math.abs(Math.atan2(v.p[0],-v.p[1]));if(r<1.02){const q=v.p[2]*Math.PI*2/.42;v.c=V.mix([1,.7,.22],[1,.9,.52],.5-.5*Math.sin(q));v.c2=[.62,.2,.06];v.f=Math.max(-1,Math.min(1,(Math.cos(q)-.72)*3))}});
m.cover({seed:3,gap:.135,on:v=>{const r=Math.abs(Math.atan2(v.p[0],-v.p[1]));return r>1.0&&v.p[2]<11.4?1:0},dir:v=>[0,0,1],len:v=>.1+.6*R(v.p[2]),wid:v=>.03+.3*R(v.p[2]),c:v=>v.r<.5?'#d81f28':'#b81220',c1:v=>v.r<.18?'#ffb63a':'#f0402a',m:'vay',lift:.16,curl:-.06,rg:.16,mw:.62});
for(let i=0;i<52;i++){const z=.35+i*.222,r=R(z),h=(.36+.16*(i%2))*(.45+r*1.45);m.leaf([0,r*.86,z],[0,1,.85],[0,-.2,1],h,.085*(.5+r*1.3),{c:'#d81f28',c1:i%2?'#ffd257':'#ff9a2e',m:'lv',curl:.35,mw:.42});m.leaf([0,r*.86,z+.1],[0,.8,1.1],[0,-.2,1],h*.72,.075*(.5+r*1.3),{c:'#ff8a2e',c1:'#ffe88a',m:'lv',curl:.3,mw:.42})}
/* chóp đuôi: chùm lửa */
for(let i=0;i<13;i++){const a=(i-6)*.2;m.leaf([0,0,11.75],[Math.sin(a)*1.0,Math.sin(a*1.3+.4)*.35,1],[0,1,0],1.05-.1*Math.abs(i-6),.13,{c:'#d81f28',c1:i%2?'#ffd257':'#ff8a2e',m:'lv',curl:.18})}
const M=m.ong(L,116,18);return{out:pack(M,m.bones),info:m.info}};
