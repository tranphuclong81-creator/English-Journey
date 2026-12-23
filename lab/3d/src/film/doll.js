/* ================= Rãnh diễn xuất: trạng thái nhân vật là hàm của thời gian ================= */
const CH={x:mixN,y:mixN,z:mixN,ry:mixA,aL:mixV,aR:mixV,hy:mixN,hx:mixN,hz:mixN,lean:mixN,tw:mixN,jump:mixN,sway:mixN,bt:mixN,s:mixN,op:mixN},D0={x:.8,y:.4,z:.8,ry:.4,aL:.28,aR:.28,hy:.35,hx:.35,hz:.35,lean:.35,tw:.35,jump:.3,sway:.3,bt:.4,s:.4,op:.4};
const D1={ry:0,aL:G1.idle[0],aR:G1.idle[1],hy:0,hx:0,hz:0,lean:0,tw:0,jump:0,sway:0,bt:-.12,s:1,op:1};
class Doll{constructor(){this.k={}}
  /* set(t,{...},dur): từ thời điểm t chuyển sang trạng thái mới */
  set(t,o,d){o={...o};if(o.g){const g=G1[o.g];o.aL=g[0];o.aR=g[1];o.ge=o.g;delete o.g}for(const n in o){let c=this.k[n];if(!c){c=this.k[n]=new Track();if(t>.02)c.add(-1,n in D1?D1[n]:n==='x'||n==='y'||n==='z'?o[n]:null,0)}c.add(t,o[n],CH[n]?(c.k.length?d==null?D0[n]:d:0):0)}return this}
  at(t){const s={aL:G1.idle[0],aR:G1.idle[1],x:0,y:0,z:0,ry:0,hy:0,hx:0,hz:0,walk:0,mood:'ok'};for(const n in this.k){const v=this.k[n].at(t,CH[n]);if(v!=null)s[n]=v}
    /* đang đổi chỗ thì bước chân */
    for(const n of['x','z']){const q=this.k[n]&&this.k[n].last(t);if(q&&q[2]>0&&t<q[0]+q[2]&&!s.still){const i=this.k[n].k.indexOf(q),p=i>0?this.k[n].k[i-1][1]:q[1];if(Math.abs(p-q[1])>.05){s.walk=Math.max(s.walk,Math.min(1,(t-q[0])*5,(q[0]+q[2]-t)*5));s.ph=(t-q[0])*(s.run?1.35:1)}}}return s}}
