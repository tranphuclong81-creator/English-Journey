#!/usr/bin/env python3
"""Skin 61 bám được mọi tường, mọi trần. Vá js/class3d.js, chạy lại nhiều lần không sao."""
import re,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
P='js/class3d.js'; s=open(P,encoding='utf8').read(); K=open('lab/skin11/bam.js',encoding='utf8').read().rstrip()+'/* hết VX */\n'
i=s.find('/* ---------- chỗ bám của skin 61 ----------')
if i>=0:
    j=s.index('/* hết VX */\n',i)+len('/* hết VX */\n'); s=s[:i]+K+s[j:]
else:
    m='/* ---------------- cách di chuyển ----------------'; assert s.count(m)==1; s=s.replace(m,K+m)
def r(a,b,new=None):
    global s
    if b in s: return
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# đồ đạc: skin 61 leo tới đúng nóc rồi đứng được trên nóc
r("if(!(a.fh>1.05&&SIG.HR.on(a)))for(const[x0,x1,z0,z1]of rm&&FD?FD.solid:solid){const cx=","const v6=a.look&&a.look.skin===61?SIG.HR.vx():null;if(v6||!(a.fh>1.05&&SIG.HR.on(a)))for(const q6 of rm&&FD?FD.solid:solid){const[x0,x1,z0,z1]=q6;if(v6){const h6=v6.top(q6)-(a.g||0);if(h6>.3&&(a.y||0)>=h6-.12){if(a.x>x0-.1&&a.x<x1+.1&&a.z>z0-.1&&a.z<z1+.1)a.flo=Math.max(a.flo||0,h6);continue}}const cx=")
r("  for(const p of rm?actors.filter(a=>a.rm===rm&&a!==me&&!a.peer):[tea,santa,...pals])","  if(!(v6&&a.y>1.05))for(const p of rm?actors.filter(a=>a.rm===rm&&a!==me&&!a.peer):[tea,santa,...pals])")
r(" hold:()=>key.Space||HR.bt,"," hold:()=>key.Space||HR.bt,vx:()=>VX.get()?VX:null,VX,")
# trần thật
r("cap=Math.max(HR.cap(m),lo),il=","cap=Math.max(s===61&&VX.get()?HR.cap6(m):HR.cap(m),lo),il=")
a=s.index(" /* tường có ở ngay trước mặt không"); b=s.index(" peer(a,dt){a.vy=0",a)
s=s[:a]+r''' /* độ cao trần của skin 61 tại chỗ đang đứng, đo từ sàn. m.c6: có trần thật để treo ngược hay không */
 cap6(m){const g=m.g||0,o=VX.get();/* ngoài trời không có trần, chỉ leo tường và lên mái */if(!o.in){m.c6=0;return HR.cap(m)+(rm===12?1.2:0)}const c=VX.up(m.x,m.z,g+m.y);m.c6=c-VX.HB-g>.45?c:0;return m.c6?c-VX.HB-g:o.typ?Math.max(m.y,o.typ-VX.HB-g):HR.cap(m)},
 /* tường có ở ngay trước mặt không: thử nhích một bước vào rồi xem có bị đẩy ra */
 wall(m,x,z){const V=VX.get(),d={x:m.x+x*.1,z:m.z+z*.1,y:m.y,fh:m.y,g:m.g,look:m.look};const a=d.x,b=d.z;/* skin 61: walkable tự biết mỗi món đồ cao tới đâu. Chưa đọc xong hình phòng thì theo cách cũ: trên 1,05 chỉ còn tường và thân cây */if(V||!(m.y>1.05))walkable(d);else if(rm&&FD&&FD.bound)FD.bound(d,.27);else{d.x=clamp(d.x,-X+.35,X-.35);d.z=clamp(d.z,ZF+.45,ZB-.4)}const px=d.x-a,pz=d.z-b,l=Math.hypot(px,pz);if(l<.03||rm===5&&Math.hypot(m.x,m.z)>22.2)return null;const n=[px/l,pz/l];
  /* mép đường đi mà không có vật gì đứng đó thì không bám vào không khí */if(V){n[2]=VX.wall(m.x,m.z,n[0],n[1])-(m.g||0);if(n[2]<.5)return null}return n},
 /* đang treo trên trần: theo đúng mặt trần, gặp dầm hay cửa vòm thì bò xuống, qua rồi bò lên */
 roof(m,dt){const V=VX.get();if(!V)return false;const g=m.g||0,h=g+m.y+VX.HB,w=V.in?12:2;let c=VX.at(m.x,m.z,h,w);if(!c&&m.r6){const[x,z]=m.r6,a=m.x,b=m.z;if(c=VX.at(a,z,h,w))m.z=z;else if(c=VX.at(x,b,h,w))m.x=x;else{m.x=x;m.z=z;c=VX.at(x,z,h,w)}}if(!c)return false;m.r6=[m.x,m.z];const y=c-VX.HB-g;if(y<.3)return false;m.y+=clamp(y-m.y,-7*dt,7*dt);return true},
 gecko(m,dt,il,lo,cap){const x=il?m.ix/il:0,z=il?m.iz/il:0,V=VX.get(),hang=()=>{m.cei=1;m.wl=m.sw=m.kick=null;m.vy=0;m.r6=[m.x,m.z];m.y=cap;m.fh=cap;return true},can=V?V.in&&!!m.c6:rm!==5;
  if(m.sw){const w=m.sw;w.t+=dt/.95;const u=Math.min(1,w.t);HR.step(m,w.x*7.6*dt,w.z*7.6*dt);const y=w.y-SI(u*PI)*Math.min(1,w.y*.65)+u*u*1.1;m.y=clamp(y,lo+.05,Math.max(cap,lo+.05));m.fh=m.y;if(can&&y>=cap&&u>.4)return hang();const n=HR.wall(m,w.x,w.z);if(n){m.sw=null;m.wl=n;m.vy=0}else if(u>=1){m.sw=null;m.vy=3.4}return true}
  if(m.cei){m.vy=0;if(V){if(!HR.roof(m,dt)){m.cei=0;m.cd11=.2;return false}}else m.y=cap;m.fh=m.y;return true}
  /* đang bám mặt này mà đẩy vào mặt khác (góc tường, tường sau kệ) thì chuyển sang mặt đó */if(V&&m.wl&&il>1e-4){const n=m.wl,k=-(x*n[0]+z*n[1]);if(k<.6){const q=HR.wall(m,x,z);if(q&&-(x*q[0]+z*q[1])>k+.25)m.wl=q}}
  if(m.wl){const n=m.wl,k=-(x*n[0]+z*n[1]),st=Math.min(1,il/Math.max(dt,.001)/3.6);if(il&&k<0){m.x-=n[0]*-k*il;m.z-=n[1]*-k*il;walkable(m)}const c=HR.wall(m,-n[0],-n[1]);if(!c){m.wl=null;m.vy=k>0?2.6:0;if(k>0&&m.y>(V?.3:.9))m.kick=[-n[0]*2.2,-n[1]*2.2,.28];return false}m.wl=c;m.vy=0;let y=m.y+k*2.9*st*dt;
   /* cột, thân cây: leo tới ngọn thì dừng, không leo vào khoảng không */if(V&&y>m.y&&c[2]<cap+1.2&&y>c[2]-.25&&!HR.over(m,c))y=Math.max(Math.min(m.y,y),Math.min(y,c[2]-.25));m.y=y;const a=Math.atan2(-c[0],-c[1])-m.ry;m.ry+=Math.atan2(SI(a),CO(a))*Math.min(1,dt*12);
   if(m.y>=cap){if(can&&k>.3)return hang();m.y=cap}if(m.y<=lo){m.y=lo;if(k<0||!il)m.wl=null}m.fh=m.y;return true}
  if(can&&m.vy>0&&m.y+m.vy*dt>=cap&&m.y>lo+.2)return hang();
  if(il>1e-4&&!m.cd11){const n=HR.wall(m,x,z);if(n&&-(x*n[0]+z*n[1])>.55){m.wl=n;m.vy=0;m.y=Math.max(m.y,lo+.02);m.fh=m.y;return true}}
  return false},
 /* vật này leo hết là bước lên nóc được (nhà ngoài đảo, kệ tủ) */
 over(m,c){const d={x:m.x-c[0]*.1,z:m.z-c[1]*.1,y:60,fh:60,g:m.g,look:m.look},a=d.x,b=d.z;walkable(d);return Math.hypot(d.x-a,d.z-b)<.03},
'''+s[b:]
r("if(rm!==5&&a.y>=HR.cap(a)-.06)return'tran';","if(VX.get()){const h=(a.g||0)+a.y+VX.HB,c=VX.at(a.x,a.z,h,2);if(c&&Math.abs(c-h)<.16&&a.y>.4)return'tran'}else if(rm!==5&&a.y>=HR.cap(a)-.06)return'tran';")
r("if(a.shine>0||a.ko)return;\n  if(a.fl11","if(s===61)VX.tick(a===me?3:1.5);if(a.shine>0||a.ko)return;\n  if(a.fl11")
open(P,'w',encoding='utf8').write(s); print('xong')
