// chạy LINE thật với đồng hồ giả: so bản cũ và bản mới
const fs=require('fs'),vm=require('vm');
function mk(file,skew=0){let s=fs.readFileSync(file,'utf8');const i=s.indexOf("var LINE = window.I8_LINE"),j=s.indexOf("var inst = null, busy = false");s=s.slice(i,j);
 let now=1e12,tm=[],id=0,sub=null,wr=[],vis=[];const D=class extends Date{static now(){return now}};
 const doc={hidden:false,addEventListener:(k,f)=>vis.push(f)};
 const w={claude:{use:()=>Promise.resolve(null)}};w.CLS_AUTH={then:f=>f({myId:'me',db:{collection:()=>({onSnapshot:f=>{sub=f},doc:()=>({set:x=>{wr.push([now,x]);return Promise.resolve()}})})}})};
 const c={window:w,claude:w.claude,document:doc,Date:D,Math,JSON,Promise,Object,Array,String,isFinite,console,performance:{now:()=>now},setTimeout:(f,ms=0)=>{tm.push({t:now+ms,f,id:++id});return id},clearTimeout:x=>{tm=tm.filter(q=>q.id!==x)},setInterval:(f,ms)=>{tm.push({t:now+ms,f,ms,id:++id});return id}};
 vm.createContext(c);vm.runInContext(s,c);
 return{L:w.I8_LINE,wr,doc,vis,now:()=>now,async go(ms){const e=now+ms;for(;;){tm.sort((a,b)=>a.t-b.t);if(!tm.length||tm[0].t>e)break;const q=tm[0];now=Math.max(now,q.t);if(q.ms)q.t=now+q.ms;else tm.shift();q.f();await 0;await 0}now=e},jump(ms){now+=ms},snap:o=>sub({docs:Object.keys(o).map(k=>({id:k,data:()=>o[k]}))}),on:()=>w.I8_LINE.peers().filter(p=>!p.isMe&&p.presence.v===1&&!p.presence.aw).map(p=>p.by).sort().join()}}
const T=(t,x={})=>({v:1,pid:'p',tab:'z',nr:1,t,s:{v:1,n:'x',r:0,...x},tr:[]});
(async()=>{for(const f of process.argv.slice(2)){console.log('==',f);let p;
 p=mk(f);await p.go(500);const H=3600e3,o={};for(let i=0;i<8;i++)o['c'+i]=T(p.now()-9*H);p.snap(o);await p.go(1500);const o2={};for(let i=0;i<8;i++)o2['c'+i]=T(p.now()-(i+1)*20*6e4);o2.that=T(p.now()-800);p.snap(o2);await p.go(300);console.log('mở web sau một ngày, thật 1 em (that):',p.on());
 p.jump(3*H);const o3={...o2};for(let i=0;i<5;i++)o3['c'+i]=T(p.now()-6e5*(i+1));p.snap(o3);await p.go(300);console.log('máy Thầy ngủ 3 giờ rồi dậy, thật 0 em:',p.on()||'(không ai)');
 for(const k of[340e3,-231e3,-3600e3]){p=mk(f);await p.go(500);p.snap({});let first=0;const t0=p.now();for(let i=0;i<6;i++){p.snap({a:T(p.now()+k-500)});for(let j=0;j<12;j++){await p.go(1000);if(p.on()&&!first)first=p.now()-t0}}const on=p.on();let out=0;const t1=p.now()-12000;while(p.on()&&out<4e5){await p.go(1000);out=p.now()-t1}console.log('đồng hồ em lệch',k/1000,'s: hiện sau',first/1000,'s, còn thấy',!!on,', mất tích sau tin cuối',out/1000,'s')}
 p=mk(f);await p.go(500);p.snap({a:T(p.now()-500)});await p.go(5000);p.snap({a:T(p.now()-300,{aw:1})});await p.go(100);console.log('em rời tab: đếm còn',p.on()||'(không ai)');
 p=mk(f);p.L.presence({v:1,r:0,n:'em'});await p.go(60000);console.log('số lần ghi trong 60 giây đứng yên:',p.wr.length);const n=p.wr.length;p.doc.hidden=true;p.vis.forEach(f=>f());console.log('vừa khuất trang: ghi ngay',p.wr.length-n,'aw',p.wr.at(-1)[1].s&&p.wr.at(-1)[1].s.aw);await p.go(3000);p.doc.hidden=false;p.vis.forEach(f=>f());await p.go(1500);console.log('quay lại: aw',p.wr.at(-1)[1].s.aw)
}})();
