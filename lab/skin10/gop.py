# Gộp nguồn 10 skin (lab/skin10) thành một gói cho web: lab/3d/src/skin10.js.   python3 lab/skin10/gop.py
import os,re
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(D)); rd=lambda f:open(D+'/'+f,encoding='utf8').read()
a=rd('skin10.js'); i=a.index('/* bảng tên hai dòng trên đầu */'); j=a.index('const ring9=',i); a=a[:i]+a[j:]; i=a.index('const NM9='); j=a.index('\n',i); a=a[:i]+a[j+1:]; a=re.sub(r"lk:\{[^}]*\},?",'',a); a=a.replace(',}','}')
z=rd('fx-9.js'); z=z[:z.index('/* s: màu trời trên')]
fx='\n'.join(rd(f'fx-{k}.js').rstrip() for k in(1,2,3))
b='''/* ================= Bộ sưu tập Ánh Sáng Việt: 10 skin 50..59 (25/12/2026) =================
   Nguồn ở lab/skin10, gộp bằng lab/skin10/gop.py (đừng sửa tay tệp này). Gói riêng để tên biến không đụng phần khác.
   Mỗi bộ một công trình lớn sau lưng, tự thu nhỏ khi vào phòng hoặc khi ngồi vào bàn. */
(()=>{
/* đất liền trên quả địa cầu: 7600 điểm xoắn ốc, mỗi điểm một bit */
const LAND9=(()=>{const s=atob("'''+rd('dat.txt')+'''"),o=[];for(let i=0;i<7600;i++)if(s.charCodeAt(i>>3)>>(i&7)&1)o.push(Math.asin(1-2*(i+.5)/7600)*180/PI,i*137.50776405%360-180);return o})();
'''+a.strip()+'\n'+fx+'\n'+z.strip()+'''
for(const id in S9)SK.push(S9[id]);Object.assign(SKL,SKL10);Object.assign(SHN,SHN10);Object.assign(TRL,TRL10);
/* cỡ công trình: ngoài trời để nguyên, trong phòng nhỏ một nửa cho thấy bảng và cửa (ra chiêu mới lớn lên), ngồi bàn thì nhỏ hơn nữa để không che bạn khác,
   đang đi thì thu lại một nửa cho khỏi che đường, đứng yên lại lớn lên. Người đứng xa thì vẽ thưa nhịp cho nhẹ máy */
/* cả lớp cùng mặc thì chỉ dựng công trình của vài bạn đứng gần nhất (máy tính 5, điện thoại 2, chế độ nhẹ 1), bạn nào ra chiêu thì luôn hiện */
const L9=[];
const OUT9={5:1,7:1,11:1,12:1,17:1};
for(const id in SIG10)SIG[id]=F=>{let q=0,w=0;const p0=F.p;F.p=(i,c,x,y,z,vx,vy,vz,l,s)=>p0(i,c,x*q,y*q,z*q,vx*q,vy*q,vz*q,l,s);const run=SIG10[id](F),a=F.a,E={F,a,d:0};for(let i=L9.length;i--;)if(L9[i].a.fx!==L9[i].F)L9.splice(i,1);L9.push(E);return(t,dt,k)=>{E.d=Math.hypot(a.x-cam.position.x,a.z-cam.position.z);if(a!==me&&!(a.shine>0)){let n=0;for(const e of L9)if(e!==E&&e.a.fx===e.F&&e.d<E.d)n++;if(n>=(qual<.5?1:mob?2:5)){F.g.visible=false;return}}const h=a.shine>0,g=a.sit?.42:a.stat?.55:(OUT9[rm]?1:h?.85:.5)*(a.walk>.3&&!h?.54:1);q=q?q+(g-q)*Math.min(1,dt*(g<q?8:3)):g;F.g.scale.setScalar(q);w+=dt;if(F.far&&!(a.shine>0)&&w<.09)return;U9.value=performance.now()/1000%3600;run(t,w,k);w=0}};
})();
'''
open(R+'/lab/3d/src/skin10.js','w',encoding='utf8').write(b); print(len(b.encode())//1024,'KB')
