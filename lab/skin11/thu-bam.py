# chạy thử skin 61 leo mọi tường, đi mọi trần (cần máy chủ thử và the.py như trong ghi chú)
import sys; sys.path.insert(0,'/tmp/n'); from the import *
tr=int(sys.argv[1]); rs=eval(sys.argv[2])
JS="""()=>{const E=__ev,me=E('me'),HR=E('SIG').HR,VX=HR.VX,F=E('FD'),rm=E('rm'),key=E('key'),mv=E('move'),T=window.T||THREE,PI=Math.PI;
 E('(talking&&endTalk(),seat&&stand(),$("pan").hidden||closePan(),yaw=0)');me.look.skin=61;
 let ms=0,n=0,mx=0;for(;n<20000;n++){const a=performance.now();VX.tick(3);const d=performance.now()-a;ms+=d;mx=Math.max(mx,d);const v=VX.dbg();if(v&&v.ok)break}const V=VX.dbg();
 const L=[];(F?[F.group]:E('RM0')).forEach(o=>o.traverseVisible(q=>{if(q.isMesh&&!q.isSkinnedMesh&&!(q.material&&(q.material.transparent||q.material.blending>1))){q.geometry.computeBoundingSphere();L.push(q)}}));const ray=new T.Raycaster();
 const real=(x,z,y)=>{ray.set(new T.Vector3(x,y,z),new T.Vector3(0,1,0));const h=ray.intersectObjects(L,false)[0];return h?h.distance+y:0};
 const W=E('walkable'),s0=[me.x,me.z],K=['KeyW','KeyD','KeyS','KeyA'],step=(k,t)=>{K.forEach((c,i)=>key[c]=k===c?1:0);for(let i=0;i<t*30;i++)mv(1/30);K.forEach(c=>key[c]=0)};
 let run=0,tran=0,leo=0,err=0,ne=0,big=[],xuyen=0,cov=new Set(),no=[],roi=0,noc=0;const R=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
 for(let q=0;q<QN;q++){me.x=s0[0];me.z=s0[1];me.y=0;me.vy=0;me.wl=me.cei=me.sw=me.kick=null;me.cd11=0;
  for(let i=0;i<3;i++){step(K[R()*4|0],R()*2.5);if(me.wl||me.cei){me.wl=null;me.cei=0;me.y=0;me.vy=0}}
  me.y=0;me.vy=0;me.wl=me.cei=me.sw=me.kick=null;me.cd11=0;const k=K[q%4];run++;let c0=0;for(let i=0;i<14*30&&!me.cei;i++){key[k]=1;mv(1/30);if(me.wl)c0=Math.max(c0,me.y)}key[k]=0;if(c0)leo++;if(!me.cei&&me.y>1&&!me.wl)noc++;
  if(!me.cei){if(no.length<6)no.push([k,+me.x.toFixed(1),+me.z.toFixed(1),+me.y.toFixed(2),+c0.toFixed(1),me.wl?'bám '+[me.wl.map(v=>v.toFixed(2)),'cap',HR.cap6(me).toFixed(2),'lo',me.lo11,'no',HR.no(),'ix',me.ix.toFixed(3),me.iz.toFixed(3),'cd',me.cd11.toFixed(2),'kick',!!me.kick,'seat',!!E('seat'),'ko',!!me.ko,'over',HR.over(me,me.wl)]:''].join(' '));continue}tran++;
  for(let j=0;j<7;j++){const kk=K[R()*4|0];for(let i=0;i<30*(1+R()*2.5);i++){key[kk]=1;mv(1/30);if(!me.cei){roi++;break}
    if(i%10===0){const f=(me.g||0)+me.y+2.62,c=real(me.x,me.z,f-.75);cov.add((me.x/2|0)+','+(me.z/2|0));if(c){const d=Math.abs(c-f);ne++;err+=d;if(d>.3&&big.length<5)big.push([+me.x.toFixed(1),+me.z.toFixed(1),+f.toFixed(2),+c.toFixed(2)].join(' '))}else xuyen++}}key[kk]=0;if(!me.cei)break}}
 return JSON.stringify({doc:Math.round(ms)+'ms/'+n+' khung, max '+mx.toFixed(0),trong:V.in,typ:V.typ&&+V.typ.toFixed(2),o:[V.nx,V.nz],run,leo,tran,noc,roi,lech:ne?+(err/ne).toFixed(3):0,sai:big,hutTran:xuyen+'/'+(ne+xuyen),phu:cov.size,no})}"""
with sync_playwright() as p:
    b,g=mo(p,tr,W=640,H=400); g.evaluate("cancelAnimationFrame(__ev('raf'))")
    for n in rs:
        try: r=vao(g,n); print(n,'→',r,g.evaluate(JS.replace('QN',sys.argv[3] if len(sys.argv)>3 else '40')),flush=True)
        except Exception as e: print(n,'lỗi',str(e)[:400],flush=True)
    print(g.er[:5]); b.close()
