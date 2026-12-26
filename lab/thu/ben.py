import sys,os,json; os.environ['WEB']=sys.argv[1]; MB=len(sys.argv)>2
src=open('/tmp/gate/tai3.py').read().split("print('trống'")[0]
if MB: sys.argv[2]='mb'
exec(src)
moi='ej-gop' in sys.argv[1]
# 10 bạn vào cùng lúc, đi đúng đường tin thật
r=h.ev("""async T=>{const w=t=>new Promise(r=>setTimeout(r,t)),now=Date.now();const mk=n=>({peers:T.map((s,i)=>({peer:'q'+i,by:'u'+i,updatedAt:now+n,presence:{v:1,n:'Bạn '+i,u:'u'+i,t:0,z:0,o:0,g:0,r:5,p:[-6+i%5*3,3+(i/5|0)*2.5,0],l:[s,i%8,i%5,i%8,i%6,1+i%6,i%12,i%8],e:{n:0}}}))});
 const P=__ev('peers'),o=[];const R0=mk(0);const b=performance.now();__ev('onPeers')(R0);o.push(['một lượt ms',Math.round(performance.now()-b),'có mặt',P.size]);let mx=0,L=0;const t0=performance.now();while(performance.now()-t0<9000){Z.step(1);await w(10);const c=[...P.values()].filter(a=>a.cp).length;if(P.size===10&&!c&&!L)L=Math.round(performance.now()-t0)}
 o.push(['đủ 10 bạn sau ms',L,P.size,'còn chờ',[...P.values()].filter(a=>a.cp).length,'tầng vẽ',[...P.values()].map(a=>a.c.root.layers.mask).join()]);return o}""",[13,23,11,64,54,59,17,8,10,16]); print('VÀO CÙNG LÚC',r)
h.ev("()=>[...__ev('peers').values()].forEach((a,i)=>a.k=i)"); print('10 bạn:',h.ev("async()=>{for(let i=0;i<200&&__ev('peers').size<10;i++)await new Promise(r=>setTimeout(r,100));[...__ev('peers').values()].forEach((a,i)=>a.k=i);return __ev('peers').size}")); h.shot('/tmp/qs/b_vao.jpg')
# bấm chiêu liên tục lâu, chỉ tính không vẽ, rồi đếm rác
print('CHƠI LÂU',h.ev("""()=>{const R=__ev('R'),S=__ev('S'),KO=__ev('KO'),A=[...__ev('peers').values()];const m=()=>[S.children.length,R.info.memory.geometries,R.info.memory.textures,R.info.programs.length,Math.round((performance.memory||{}).usedJSHeapSize/1048576)];const o=[m()];for(let v=0;v<4;v++){const r=Z.off(()=>Z.run(900,1,i=>{if(i%90===0){A.forEach((a,k)=>{KO.sk.free();KO.hear(a,{k:'sk',c:(k+i/90)%12|0,to:A[(k+1+v)%10].peer},false)})}if(i%200===50)A.forEach(a=>__ev('doShine')(a))}));Z.run(2,1);o.push([...m(),'giữa '+r.ms+' cao nhất '+r.msMax])}return o}"""))
if moi:
    print('MÁY YẾU',h.ev("""()=>{const L=__ev('LOD'),o=[];const A=[...__ev('peers').values()];const q=()=>{A.forEach(a=>__ev('doShine')(a));const r=Z.run(26,1);return [L.lv,L.n,+__ev('qual').toFixed(2),__ev('pr'),r.lenh,r.tg+'k',r.tgMax+'k']};o.push(q());for(let k=0;k<6;k++){for(let i=0;i<(k?60:0);i++)__ev('fpsK')(.06);o.push(q())}return o}""")); h.shot('/tmp/qs/b_yeu.jpg')
print([e for e in h.errs() if 'parallel' not in e][:5]); h.close()
