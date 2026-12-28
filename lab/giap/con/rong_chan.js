/* chân rồng năm móng, có lông lửa ở khuỷu. Gắn vào thân ở (0,0,0), vươn sang +x */
CON.rong_chan=N=>{const{Nan,V,ss,mix,pack}=N,m=new Nan({cell:.028});const R='#c4161f',G='#ffc53d';
m.ball([.1,-.02,0],[.24,.27,.3],{c:R,k:.08,m:'vay'});m.tube([[.15,-.05,0],[.55,-.28,-.12],[.62,-.35,-.14]],[.21,.15,.14],{c:R,k:.08,m:'vay'});m.tube([[.6,-.34,-.14],[.72,-.62,.12],[.78,-.78,.24]],[.14,.1,.1],{c:R,k:.05,m:'vay'});m.ball([.8,-.86,.32],[.15,.1,.17],{c:G,k:.05,kc:.03,m:'vay'});
for(let i=0;i<5;i++){const a=i<4?(i-1.5)*.5:3.0,d=[Math.sin(a),0,Math.cos(a)],p=[.8+d[0]*.1,-.88,.33+d[2]*.12],q=[p[0]+d[0]*.17,-.82,p[2]+d[2]*.17],e=[p[0]+d[0]*.29,-.95,p[2]+d[2]*.29];m.tube([p,q,e],[.066,.062,.05],{c:G,k:.03,m:'vay',n:5});m.rope([e,[e[0]+d[0]*.07,e[1]-.07,e[2]+d[2]*.07],[e[0]+d[0]*.06,e[1]-.2,e[2]+d[2]*.06]],[.047,.038,.004],{c:'#fff3d0',c1:'#c98a2e',m:'sung',seg:7})}
for(let i=0;i<8;i++){const a=(i-3.5)*.26;m.leaf([.6,-.32,-.2],[-.15+Math.sin(a)*.5,.25+Math.sin(a)*.9,-1],[0,1,0],.55-.03*Math.abs(i-3.5),.075,{c:'#ff8a2e',c1:'#fff0a0',m:'lv',curl:.25})}
m.cover({seed:2,gap:.1,on:v=>v.c[1]<.25&&v.n[1]>-.5?1:0,dir:v=>v.p[0]<.6?[1,-.5,-.2]:[.3,-1,.7],len:.14,wid:.058,c:'#d81f28',c1:'#ffb63a',m:'vay',lift:.16,curl:-.05,rg:.15,mw:.6});
const M=m.build(1800);return{out:pack(M,m.bones),info:m.info}};
