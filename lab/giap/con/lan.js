/* Đầu lân múa Tết: mắt to chớp, miệng há có râu bông, sừng, gương trán, lông trắng viền; xương ham để há miệng */
globalThis.CON=globalThis.CON||{};
CON.lan=N=>{const{Nan,V,cat,rng,pack}=N,m=new Nan({cell:.034}),R='#e0222f',R2='#ff4a2e',Y='#ffc53d',W='#fffaf0',S=Math.sin,C=Math.cos;m.bone('ham',[0,-.18,-.1]);m.bone('taiP',[.72,.38,-.2]);m.bone('taiT',[-.72,.38,-.2]);
m.ball([0,.2,-.15],[.82,.66,.74],{c:R,k:.12,m:'vai'});m.ball([0,.48,.3],[.62,.36,.4],{c:R2,k:.16,m:'vai'});m.ball([0,.02,.62],[.56,.26,.36],{c:Y,k:.12,kc:.03,m:'vai'});m.ball([0,.16,.92],[.2,.15,.13],{c:'#ff7a3a',k:.05,kc:.02,m:'vai'});m.ball([.12,.12,1.0],[.07,.06,.05],{c:R,k:.04,m:'vai',sym:1});
m.ball([0,-.22,.5],[.5,.14,.48],{op:'s',c:'#5a0c12',k:.03});m.ball([0,-.34,.3],[.55,.13,.5],{c:Y,k:.05,kc:.02,m:'vai',b:'ham'});m.ball([0,-.24,.42],[.36,.07,.36],{c:'#ff6a7a',k:.02,kc:.01,m:'da',b:'ham'});
for(let i=0;i<7;i++){const x=(i-3)*.135;m.cone([x,-.12,.86-Math.abs(i-3)*.045],[x,-.28,.88-Math.abs(i-3)*.045],.05,.015,{c:W,k:.01,m:'sung'})}
/* sừng và gương trán */m.tube([[0,.78,.12],[0,1.14,.02],[0,1.36,.12]],[.17,.12,.05],{c:Y,k:.08,kc:.02,m:'vai'});
for(const k of[-1,1]){m.ball([k*.36,.44,.62],[.24,.24,.2],{c:W,k:.03,kc:.01,m:'vai'})}
m.eye([.37,.45,.68],[.18,.04,1],.215,{sym:1,i:'#ffb02e',i1:'#ff6a1e',rp:.46,ri:.72,w:'#ffffff',seg:26});
/* mi mắt lông trắng dựng, chân mày */for(const k of[-1,1]){for(let i=0;i<13;i++){const a=(i-6)*.27;m.leaf([k*.37+S(a)*.23,.45+C(a)*.24,.66-Math.abs(a)*.05],[S(a)*.8,C(a),.25],[0,0,1],.27,.06,{c:W,c1:i%2?'#ffd257':'#ffffff',curl:-.2})}
 for(let i=0;i<9;i++){const u=i/8;m.leaf([k*(.12+u*.55),.72+S(u*3)*.1,.5-u*.25],[k*(.2+u*.6),1,.1],[0,0,1],.34,.08,{c:Y,c1:'#fff0a0',curl:.2})}
 /* tai */m.grp({b:k>0?'taiP':'taiT'},()=>{m.leaf([k*.7,.38,-.2],[k*1,.5,.1],[0,.1,1],.72,.3,{c:R2,c1:Y,m:'vai',curl:-.2,mw:.5});for(let i=0;i<9;i++)m.leaf([k*(.72+i*.055),.4+i*.03,-.16],[k*.8,(i%2?1:-1)*.9,.2],[0,0,1],.26,.05,{c:W,c1:'#fff'})})}
/* lông trắng quanh mặt và râu bông ngũ sắc */
const vien=(n,r,y,z,c,l,w,b)=>{for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*3.5;m.leaf([S(a)*r,y+C(a)*r*.12,z-Math.abs(S(a))*.28],[S(a)*.9,-.55,.45],[0,.4,1],l,w,{c:c[i%c.length],c1:'#ffffff',curl:.25,b})}};vien(25,.6,-.08,.72,[W,'#ffe9a0'],.26,.06);vien(23,.55,-.4,.6,[W,'#ffd0d8',Y],.44,.07,'ham');
for(let i=0;i<30;i++){const a=i/30*6.283;m.leaf([S(a)*.76,.22+C(a)*.62,-.5],[S(a),C(a),-.35],[0,0,1],.36,.085,{c:i%3?W:Y,c1:'#fff',curl:.15})}
for(const[x,y,z,c]of[[0,1.42,.14,'#ff5a7a'],[.5,.86,.1,'#4be3a0'],[-.5,.86,.1,'#4be3a0'],[.62,.1,.62,'#5bb8ea'],[-.62,.1,.62,'#5bb8ea'],[0,.36,.93,'#ff5a7a']])m.ball([x,y,z],[.095,.095,.095],{c,k:.01,m:'long'});
/* gương tròn và hoa văn vàng */m.ball([0,.72,.5],[.15,.15,.06],{c:'#dff4ff',k:.01,m:'ngoc'});m.rope([...Array(17)].map((_,i)=>{const a=i/16*6.283;return[S(a)*.17,.72+C(a)*.17,.535]}),Array(17).fill(.03),{c:Y,m:'vang',seg:6,n:28});for(const k of[-1,1]){m.swirl([k*.55,.12,.45],.15,2,.022,{hand:k});m.swirl([k*.66,.55,-.05],.17,2,.022,{hand:-k})}
const M=m.build(8200);return{out:pack(M,m.bones),info:m.info}};
