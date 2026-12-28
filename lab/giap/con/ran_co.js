/* bệ của rắn: tảng đá rêu, măng và lá tre */
CON.ran_co=N=>{const{Nan,V,rng,n3,ss,mix,pack}=N,m=new Nan({cell:.045}),r=rng(5);
for(const[x,z,s]of[[-1.6,.3,.34],[1.7,-.4,.4],[-1.3,-1.3,.45],[1.0,.75,.26],[-.4,.95,.22],[.4,-1.7,.5]])m.ball([x,.06,z],[s*1.2,s*.8,s],{c:'#8a92a2',k:.08,m:'da2'});m.ball([0,-.1,-.4],[1.9,.2,1.7],{c:'#6fb04a',k:.06,m:'da2'});
m.paint(v=>{if(v.p[1]>.12)v.c=v.n[1]>.55&&n3(v.p[0]*4,v.p[1]*4,v.p[2]*4)>.35?[.4,.64,.32]:[.55,.58,.65]});
for(const[x,z,h]of[[-1.75,-.7,2.9],[-1.45,-1.0,3.4],[1.75,-1.0,3.1],[1.45,-1.35,2.6],[-1.95,-.3,2.2]]){const n=Math.round(h/.42);for(let i=0;i<n;i++){m.rope([[x,i*.42,z],[x,i*.42+.4,z]],[.075-.004*i,.072-.004*i],{c:'#5fae3a',c1:'#8fd45a',m:'lv',seg:8,n:1});m.rope([[x,i*.42+.39,z],[x,i*.42+.43,z]],[.088-.004*i,.088-.004*i],{c:'#d8e88a',m:'lv',seg:8,n:1})}for(let i=0;i<11;i++){const a=i*2.4,y=h*(.45+.05*i);m.leaf([x,y,z],[Math.cos(a),.15-.5*(i%3)/3,Math.sin(a)],[0,1,0],.5,.07,{c:'#3f9a3a',c1:'#b8e86a',m:'lv',curl:-.45})}}
for(let i=0;i<20;i++){const a=i*2.4,q=1.35+r()*.5;m.leaf([Math.cos(a)*q,.03,-.4+Math.sin(a)*q*.9],[Math.cos(a)*.4,1,Math.sin(a)*.4],[Math.cos(a),0,Math.sin(a)],.32+r()*.22,.05,{c:'#3f8a3a',c1:'#b8e86a',m:'lv',curl:.2})}
const M=m.build(1300);return{out:pack(M,m.bones),info:m.info}};
