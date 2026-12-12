
/* ---------- Phòng học isometric (hình ảnh): nhận danh sách người + trạng thái đồng hồ từ js_room.js, không tự tính giờ ---------- */
(function(){
  var inst = null, pending = null, hk = null;
  function boot(container, hooks){
/* ===== LÕI ISOMETRIC: chiếu toạ độ, bộ đệm pixel, rasterizer mặt phẳng ===== */
var N=20,M=13,OX=224,OY=88,WH=80,W=560,H=372;
function PX(tx,ty){return OX+(tx-ty)*16;}
function PY(tx,ty,z){return OY+(tx+ty)*8-(z||0);}
function toTile(sx,sy,z){var a=(sx-OX)/16,b=(sy+(z||0)-OY)/8;return[(a+b)/2,(b-a)/2];}
function rgb(h){var n=parseInt(h.slice(1),16);return((255<<24)|((n&255)<<16)|(((n>>8)&255)<<8)|((n>>16)&255))>>>0;}
function mul(c,f){if(!(c>>>24))return 0;var r=(c&255)*f,g=((c>>8)&255)*f,b=((c>>16)&255)*f;r=r>255?255:r|0;g=g>255?255:g|0;b=b>255?255:b|0;return((255<<24)|(b<<16)|(g<<8)|r)>>>0;}
function mix(a,b,t){var r=(a&255)*(1-t)+(b&255)*t,g=((a>>8)&255)*(1-t)+((b>>8)&255)*t,bl=((a>>16)&255)*(1-t)+((b>>16)&255)*t;return((255<<24)|((bl|0)<<16)|((g|0)<<8)|(r|0))>>>0;}
function hsh(a,b,c){var h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c||0,2147483647)|0;h=Math.imul(h^(h>>>13),1274126177);h=h^(h>>>16);return(h>>>0)/4294967296;}
function tri(x){x=x%2;if(x<0)x+=2;return x>1?2-x:x;}
function Buf(w,h,bx,by){this.w=w;this.h=h;this.bx=bx||0;this.by=by||0;this.d=new Uint32Array(w*h);}
Buf.prototype.s=function(x,y,c){x-=this.bx;y-=this.by;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;};
Buf.prototype.g=function(x,y){x-=this.bx;y-=this.by;if(x<0||y<0||x>=this.w||y>=this.h)return 0;return this.d[y*this.w+x];};
Buf.prototype.rect=function(x,y,w,h,c){for(var j=0;j<h;j++)for(var i=0;i<w;i++)this.s(x+i,y+j,c);};
Buf.prototype.canvas=function(){var cv=document.createElement('canvas');cv.width=this.w;cv.height=this.h;var c=cv.getContext('2d'),id=c.createImageData(this.w,this.h);new Uint32Array(id.data.buffer).set(this.d);c.putImageData(id,0,0);return cv;};
function outline(b,f){var w=b.w,h=b.h,d=b.d,o=new Uint32Array(d);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x;if(d[i])continue;var n=0;if(x>0&&d[i-1])n=d[i-1];else if(x<w-1&&d[i+1])n=d[i+1];else if(y>0&&d[i-w])n=d[i-w];else if(y<h-1&&d[i+w])n=d[i+w];if(n)o[i]=mul(n,f||0.36);}b.d=o;}
/* mặt phẳng nằm ngang z=const: fn(tx,ty) */
function topFace(b,x0,y0,x1,y1,z,fn){var sa=Math.floor(PX(x0,y1)),sb=Math.ceil(PX(x1,y0)),ya=Math.floor(PY(x0,y0,z)),yb=Math.ceil(PY(x1,y1,z));
 for(var sy=ya;sy<=yb;sy++)for(var sx=sa;sx<=sb;sx++){var a=(sx+.5-OX)/16,bb=(sy+.5+z-OY)/8,tx=(a+bb)/2,ty=(bb-a)/2;if(tx>=x0&&tx<x1&&ty>=y0&&ty<y1){var c=fn(tx,ty);if(c)b.s(sx,sy,c);}}}
/* mặt đứng tx=X (hướng +tx, bên phải màn hình): fn(ty,z) */
function rightFace(b,X,y0,y1,z0,z1,fn){var sa=Math.floor(PX(X,y1)),sb=Math.ceil(PX(X,y0)),ya=Math.floor(PY(X,y0,z1)),yb=Math.ceil(PY(X,y1,z0));
 for(var sy=ya;sy<=yb;sy++)for(var sx=sa;sx<=sb;sx++){var ty=X-(sx+.5-OX)/16;if(ty<y0||ty>=y1)continue;var z=OY+(X+ty)*8-(sy+.5);if(z>=z0&&z<z1){var c=fn(ty,z);if(c)b.s(sx,sy,c);}}}
/* mặt đứng ty=Y (hướng +ty, bên trái màn hình): fn(tx,z) */
function leftFace(b,Y,x0,x1,z0,z1,fn){var sa=Math.floor(PX(x0,Y)),sb=Math.ceil(PX(x1,Y)),ya=Math.floor(PY(x0,Y,z1)),yb=Math.ceil(PY(x1,Y,z0));
 for(var sy=ya;sy<=yb;sy++)for(var sx=sa;sx<=sb;sx++){var tx=(sx+.5-OX)/16+Y;if(tx<x0||tx>=x1)continue;var z=OY+(tx+Y)*8-(sy+.5);if(z>=z0&&z<z1){var c=fn(tx,z);if(c)b.s(sx,sy,c);}}}
function box(b,x0,y0,x1,y1,z0,z1,cT,cL,cR,pat){pat=pat||{};
 topFace(b,x0,y0,x1,y1,z1,function(tx,ty){var c=pat.t?pat.t(tx,ty):0;if(!c){c=cT;if(tx>x1-.075||ty>y1-.075)c=mul(c,1.16);}return c;});
 rightFace(b,x1,y0,y1,z0,z1,function(ty,z){var c=pat.r?pat.r(ty,z):0;if(!c){c=cR;if(z>z1-1.2)c=mul(c,1.18);else if(ty<y0+.07)c=mul(c,.86);}return c;});
 leftFace(b,y1,x0,x1,z0,z1,function(tx,z){var c=pat.l?pat.l(tx,z):0;if(!c){c=cL;if(z>z1-1.2)c=mul(c,1.15);else if(tx>x1-.07)c=mul(c,1.1);}return c;});}
function line(b,x0,y0,x1,y1,c){var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(;;){b.s(x0,y0,c);if(x0===x1&&y0===y1)break;var e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}}
function vline(b,tx,ty,z0,z1,c){var x=Math.round(PX(tx,ty));for(var z=z0;z<z1;z++)b.s(x,Math.round(PY(tx,ty,z))-1,c);}
function discTop(b,cx,cy,r,z,fn){topFace(b,cx-r,cy-r,cx+r,cy+r,z,function(tx,ty){var dx=tx-cx,dy=ty-cy;return dx*dx+dy*dy<=r*r?fn(tx,ty,Math.sqrt(dx*dx+dy*dy)/r):0;});}
function blob(b,x,y,r,c){for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*0.6)b.s(x+i,y+j,c);}

/* ===== BUỔI TRONG NGÀY + CẢNH NÚI TUYẾT NGOÀI CỬA SỔ + VỎ PHÒNG ===== */
var PHD={
 morning:{n:'Buổi sáng',top:'#f2b98f',mid:'#f8d9b2',hor:'#c9e0ea',sun:[.22,.30,'#fff3b8',4],snow:'#fff4ec',snowS:'#d9c2d6',far:'#a99db8',rock:'#7f7690',rock2:'#625f78',pine:'#2f5848',cloud:'#fff0e0',tint:'rgba(255,190,120,0.07)',lamp:0,shaft:['#ffd9a0',.13]},
 afternoon:{n:'Buổi chiều',top:'#6fb4ea',mid:'#9fd0f2',hor:'#d3eaf7',sun:[.70,.84,'#fffbd0',4],snow:'#ffffff',snowS:'#c7d9ee',far:'#9fb6d4',rock:'#6f869f',rock2:'#566f88',pine:'#2a5a3c',cloud:'#ffffff',tint:'',lamp:0,shaft:['#fff6c8',.12]},
 evening:{n:'Buổi tối',top:'#3b3a72',mid:'#b4507c',hor:'#f29a54',sun:[.78,.14,'#ffd27a',5],snow:'#ffc3b0',snowS:'#9a6a96',far:'#6f5686',rock:'#4a3b64',rock2:'#352c4c',pine:'#1f2b33',cloud:'#e88a78',tint:'rgba(255,110,50,0.14)',lamp:1,shaft:['#ff9a58',.10]},
 night:{n:'Ban đêm',top:'#080d2a',mid:'#121a42',hor:'#223263',sun:null,snow:'#b9c7ee',snowS:'#6a7bb0',far:'#2e3d66',rock:'#232f52',rock2:'#18223f',pine:'#0c1b20',cloud:'#2a3a6a',tint:'rgba(8,16,64,0.34)',lamp:2,moon:[.74,.78],stars:1,shaft:['#7a8cff',.05]}
};
var PHN=['morning','afternoon','evening','night'];
(function(){for(var k in PHD){var p=PHD[k];['top','mid','hor','snow','snowS','far','rock','rock2','pine','cloud'].forEach(function(f){p['_'+f]=rgb(p[f]);});if(p.sun)p._sun=rgb(p.sun[2]);if(p.shaft)p._sh=rgb(p.shaft[0]);}})();
function scene(p,u,v,off){u+=off;
 var c,t=v;
 c=t>33?p._top:t>19?p._mid:p._hor;
 if(Math.abs(t-33)<2&&((u+v)&1))c=t>33?p._mid:p._top;if(Math.abs(t-19)<2&&((u+v)&1))c=t>19?p._hor:p._mid;
 if(p.stars&&hsh(u,v,7)<.011&&v>12)c=rgb('#e8ecff');
 if(p.sun){var sx=p.sun[0]*64,sy=p.sun[1]*50,r=p.sun[3],d=Math.hypot(u%64-sx,v-sy);if(d<r)c=p._sun;else if(d<r+3&&((u+v)&1))c=mix(c,p._sun,.5);}
 if(p.moon){var mx=p.moon[0]*64,my=p.moon[1]*50,d2=Math.hypot(u%64-mx,v-my);if(d2<4.5&&Math.hypot(u%64-mx-2,v-my-1)>=3.6)c=rgb('#f3f0d6');}
 if(!p.stars){var cc=[[14,36,9],[46,41,7],[30,26,6]];for(var i=0;i<3;i++){var q=(((u%64)-cc[i][0])/cc[i][2]),w=((v-cc[i][1])/2.2);if(q*q+w*w<1)c=p._cloud;}}
 var hF=26+15*tri((u)/34+.2)+3*tri(u/7.3);
 if(v<hF){c=(v>hF-8-3*tri(u/3.3))?p._snow:p._far;if(v<hF-8&&((u>>1)+(v>>1))%5===0)c=mul(c,.94);if(v>hF-8&&tri((u+3)/6)>.6)c=p._snowS;}
 var hM=17+12*tri(u/23+.9)+2*tri(u/5.1);
 if(v<hM){c=(v>hM-6-2*tri(u/4))?p._snow:p._rock;if(v<hM-6){var sh=tri(u/23+.9)>.5;c=sh?p._rock2:p._rock;}else if(tri(u/9+.3)>.65)c=p._snowS;}
 var cu=Math.round((u-3)/6)*6+3,dd=Math.abs(u-cu),th=7+hsh(cu,3,1)*6;
 if(v<th-dd*1.7&&v<14){c=dd===0&&v<th-1?mul(p._pine,.7):p._pine;if(v>th-dd*1.7-2.2&&dd<3&&hsh(u,v,2)<.5)c=mix(c,p._snow,.6);}
 if(v<4)c=mul(p._pine,.8);
 if(v>6&&hsh(u,v,19)<.02)c=rgb('#ffffff');else if(v>6&&hsh(u,v,23)<.012)c=rgb('#dfeaff');
 return c;}
function winColor(p,u,v,w,h,off,curt){
 if(u<2||u>=w-2||v<2||v>=h-2)return rgb('#f4e8cf');
 if(u<3||u>=w-3||v<3||v>=h-3)return rgb('#b9a27a');
 if(Math.abs(u-w/2)<1.2||Math.abs(v-h*.58)<1)return rgb('#e9dcc0');
 if(curt&&(u<9||u>=w-9)&&v>6){var f=(Math.floor(u)%3);return f===0?rgb('#7e2f3a'):f===1?rgb('#a04450'):rgb('#8c3844');}
 if(v>=3&&v<4.6+hsh(Math.floor(u),0,3)*1.6)return rgb(hsh(Math.floor(u),1,3)<.5?'#f6f9ff':'#dbe6f6');
 var c=scene(p,u,v,off);if((u+v*.5)%46<2.2)c=mul(c,1.07);return c;}
var WINL=[[1,5],[6,10]],WINR=[[12,15]];
/* ===== sàn ===== */
var RUGS=[{x0:4.5,y0:3.6,x1:13.6,y1:11.6,a:'#7a1a24',b:'#e6cd8a',c:'#a8242e',m:'#f6e7b4'},{x0:1.2,y0:5.6,x1:4.2,y1:9.8,a:'#1f5a3a',b:'#e6cd8a',c:'#2f7a4e',m:'#f4efd8'},{x0:15.8,y0:1.9,x1:19.95,y1:7.0,a:'#8e1f26',b:'#e6cd8a',c:'#efe6d2',m:'#c8323a'}];
RUGS.forEach(function(r){r._a=rgb(r.a);r._b=rgb(r.b);r._c=rgb(r.c);r._m=rgb(r.m);});
var SHADOWS=[];/* [x0,y0,x1,y1,k] — đổ bóng sàn, điền khi tạo vật thể */
function floorColor(p,tx,ty){
 var pi=Math.floor(ty*2),off=hsh(pi,5)*3,seg=Math.floor((tx+off)/3),tone=hsh(pi,seg,9);
 var base=tone<.33?rgb('#c98a52'):tone<.66?rgb('#bf8049'):rgb('#d19558');
 var fy=ty*2-pi,sx=((tx+off)%3+3)%3;
 if(fy<.07)base=rgb('#8f5a32');else if(sx<.05)base=rgb('#a56b3b');
 else base=mul(base,.97+.06*hsh(Math.floor(tx*10),Math.floor(ty*5),3));
 if(hsh(Math.floor(tx*16),Math.floor(ty*16),77)<.03)base=rgb('#f4a9a9')&&rgb('#ffffff');
 for(var i=0;i<RUGS.length;i++){var r=RUGS[i];if(tx>=r.x0&&tx<r.x1&&ty>=r.y0&&ty<r.y1){
   var dx=Math.min(tx-r.x0,r.x1-tx),dy=Math.min(ty-r.y0,r.y1-ty),d=Math.min(dx,dy),c;
   if(d<.1)c=mul(r._b,.9);else if(d<.45)c=r._a;else if(d<.55)c=r._b;else{c=r._c;var gx=tx/1.5+(Math.floor(ty/1.5)&1)*.5,gy=ty/1.5,fx=(gx-Math.floor(gx)-.5)*1.5,fy=(gy-Math.floor(gy)-.5)*1.5,ax=Math.abs(fx),ay=Math.abs(fy),rr=Math.sqrt(fx*fx+fy*fy);if(rr<.5&&(ax<.05||ay<.05||Math.abs(ax-ay)<.06))c=r._m;else if(rr<.2)c=r._m;else if(rr>.52&&rr<.6&&hsh(Math.floor(tx*6),Math.floor(ty*6),2)<.4)c=mul(r._m,.85);else c=mul(c,1+.06*hsh(Math.floor(tx*10),Math.floor(ty*10),4));}
   if(dx<.08&&Math.floor(ty*8)%2===0&&(tx-r.x0<.1||r.x1-tx<.1))c=mul(r._b,.8);base=c;break;}}
 if(p.shaft){var u1=ty-.42*tx,k=0;for(var w=0;w<2;w++){if(u1>=WINL[w][0]&&u1<WINL[w][1]&&tx<8.5)k=1-tx/9;}
   var u2=tx-.3*ty;if(u2>=WINR[0][0]&&u2<WINR[0][1]&&ty<7)k=Math.max(k,1-ty/8);
   if(k>0&&(Math.abs(u1-3)>.07)&&(Math.abs(u1-8)>.07))base=mix(base,p._sh,p.shaft[1]*k*1.8);}
 for(var j=0;j<SHADOWS.length;j++){var s=SHADOWS[j];if(tx>=s[0]&&tx<s[2]&&ty>=s[1]&&ty<s[3]){base=mul(base,s[4]);}}
 var ao=1;if(tx<.8)ao*=.86+.14*tx/.8;if(ty<.8)ao*=.86+.14*ty/.8;return ao<1?mul(base,ao):base;}
/* ===== tường ===== */
function wallBase(u,z,sh){var c;
 if(z<3)return mul(rgb('#4a2c1a'),sh);
 if(z<22){var f=u-Math.floor(u);if(f<.05||f>.95||(z>18.5)||z<5)c=rgb('#b9cde2');else c=rgb('#eef5fb');return mul(c,sh);}
 if(z<24)return mul(rgb('#e7c35a'),sh);
 if(z<74){var px=Math.floor(u*16),rw=Math.floor((z-24)/24),qx=((px+(rw&1)*12)%24+24)%24,qz=Math.floor(z-24)%24,dx=qx-12,dz=qz-12,c2=((px>>1)+Math.floor(z/2))%2?rgb('#1f4c84'):rgb('#1c4679');
  if((dx===0&&Math.abs(dz)<=3)||(dz===0&&Math.abs(dx)<=3)||(Math.abs(dx)===Math.abs(dz)&&Math.abs(dx)<=2))c2=rgb('#f4f9ff');else if(dx===0&&dz===0)c2=rgb('#ffffff');else if(Math.abs(dx)===6&&Math.abs(dz)===6)c2=rgb('#e7c35a');
  return mul(c2,sh);}
 if(z<76)return mul(rgb('#a8763f'),sh);if(z<78)return mul(rgb('#c9a46c'),sh);return mul(rgb('#8a5a33'),sh);}
function paint(p,u,z,x0,x1,z0,z1,fn){return(u>=x0&&u<x1&&z>=z0&&z<z1)?fn((u-x0)*16,z-z0):0;}
function wallR(p,tx,z){var c;
 for(var i=0;i<WINR.length;i++){var a=WINR[i];if(tx>=a[0]&&tx<a[1]&&z>=22&&z<70){return winColor(p,(tx-a[0])*16,z-22,48,48,23,true);}}
 c=paint(p,tx,z,9.35,11.35,46,69,function(u,v){var f=u<2||u>=30||v<2||v>=21,m=u<3||u>=29||v<3||v>=20;if(f)return rgb('#c9a24f');if(m)return rgb('#f1e6cd');var s=v>11?p._top:p._mid;var c2=v>13?scene(p,u,v-4,40):rgb('#4f7a52');return v<7?mul(p._pine,1.3):c2;});if(c)return c;
 var dx=(tx-7.0)*16,dz=z-66,r=Math.hypot(dx,dz);
 if(r>=8&&r<12){var nn=hsh(Math.floor(dx),Math.floor(dz),4),gc=nn<.3?rgb('#1b5a2a'):nn<.65?rgb('#2f7d3c'):rgb('#4aa24f');if(nn>.94)gc=rgb('#d33a3a');if(hsh(Math.floor(dx/2),Math.floor(dz/2),9)>.93)gc=rgb('#f2d070');return gc;}
 if(dz<-8&&dz>-17&&Math.abs(dx)<7){var ax2=Math.abs(dx),kn=ax2<1.6&&dz>-12.5&&dz<-9.5,lp=ax2>1.6&&ax2<6.6&&dz>-14&&dz<-9.5-ax2*.15,tl=ax2<2.6&&ax2>.4&&dz<-12.5;if(kn)return rgb('#a82430');if(lp)return dz>-11?rgb('#e04650'):rgb('#c42f3a');if(tl)return rgb('#c42f3a');}
 if(r<8){if(r>6.4)return rgb('#c9a24f');if(r>5.6)return rgb('#8a6a2e');var tk=Math.abs(dx)<.6&&dz>4||Math.abs(dx)<.6&&dz<-4||Math.abs(dz)<.6&&Math.abs(dx)>4;return tk?rgb('#3a2a1a'):rgb('#f4ecd8');}
 return wallBase(tx,z,1);}
function wallL(p,ty,z){var c;
 for(var i=0;i<WINL.length;i++){var a=WINL[i];if(ty>=a[0]&&ty<a[1]&&z>=20&&z<70)return winColor(p,(ty-a[0])*16,z-20,64,50,i*30,true);}
 c=paint(p,ty,z,5.22,5.78,30,64,function(u,v){if(u<1||u>=8||v<1)return rgb('#3a2a1a');var tp=v>34;if(tp&&Math.abs(u-4)<(v-34)*.35)return rgb('#f4ecd8');return v>20?rgb('#7e2f3a'):rgb('#6a2430');});if(c)return c;
 /* cửa */
 if(ty>=10.7&&ty<12.5&&z<52){var u=(ty-10.7)*16,v=z;var arch=v>40?(Math.hypot(u-14.4,v-40)<14.4?1:0):1;if(arch){if(u<2||u>=26.8||v>49.5-Math.max(0,(Math.hypot(u-14.4,v-40)-12))||v>=50)return rgb('#e9dcc0');var pn=(u>4&&u<12.5||u>16.5&&u<24.5)&&(v>5&&v<22||v>26&&v<42);if(pn)return rgb('#7b4a2b');if(Math.abs(u-14.4)<.9)return rgb('#3a2418');if(Math.abs(u-20.5)<1&&Math.abs(v-24)<1)return rgb('#e7c35a');return rgb('#935d37');}}
 return wallBase(ty,z,.93);}
/* ===== dây thông + đèn + nơ đỏ treo dọc mép tường (Giáng sinh) ===== */
var GLC=['#ffd84a','#ff5a4a','#6ac8ff','#ffb04a','#9aff7a'],GLT=[];
function garZ(u){var q=u/2,f=q-Math.floor(q);return 72.6-5.2*Math.sin(Math.PI*f);}
function garland(u,z){
 var jq=Math.round(u/2),du=(u-jq*2)*16,dz=z-72.5;
 if(Math.abs(du)<=6.5&&dz>-6.5&&dz<4.5){var ax=Math.abs(du),kn=ax<1.5&&Math.abs(dz-.5)<1.8;if(kn)return rgb('#a82430');
  var lx=(ax-3.7)/3.2,lz=(dz-1.6)/2.6;if(lx*lx+lz*lz<1&&ax>1.2)return lx*lx+lz*lz<.32?rgb('#8e1c28'):dz>2.2?rgb('#f0646a'):rgb('#d63a44');
  if(dz<-.6&&dz>-6.5&&ax>.2&&ax<2.8&&(ax-.6)<(-dz)*.45+1.2)return dz>-2?rgb('#d63a44'):rgb('#b82a36');}
 var zc=garZ(u),dd=z-zc;
 if(Math.abs(dd)<2.3){var n=hsh(Math.floor(u*16),Math.floor(z),21),c=dd>.8?rgb('#1b5a2a'):dd<-1.2?rgb('#4aa24f'):rgb('#2f7d3c');if(n<.1)c=rgb('#d33a3a');else if(n>.9)c=rgb('#7cc87c');else if(n>.8)c=rgb('#1b5a2a');return c;}
 var k=Math.round(u*2),bu=k*.5,zb=garZ(bu)-3.4;
 if(Math.abs(jq*2-bu)>.5&&Math.abs((u-bu)*16)<1.1&&Math.abs(z-zb)<1.7)return rgb(GLC[((k%5)+5)%5]);
 return 0;}
(function(){for(var k=0;k<=40;k++){var bu=k*.5;if(Math.abs(Math.round(bu/2)*2-bu)<.5)continue;var zb=garZ(bu)-3.4,col=GLC[k%5];
 if(bu<=N)GLT.push({x:Math.round(PX(bu,0)),y:Math.round(PY(bu,0,zb)),c:col,k:k});
 if(bu<=M&&bu>0)GLT.push({x:Math.round(PX(0,bu)),y:Math.round(PY(0,bu,zb)),c:col,k:k+7});}})();
/* ===== Noel băng tuyết: đổi mọi mảng gỗ nâu sang trắng-xanh băng ===== */
function xmIce(b){var d=b.d,n=d.length,A=rgb('#6f8aa8'),B=rgb('#f6fbff');for(var i=0;i<n;i++){var px=d[i];if(!(px>>>24))continue;var r=px&255,g=(px>>8)&255,bl=(px>>16)&255,mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);if(mx<30)continue;var v=mx/255,sat=(mx-mn)/mx;if(sat<.28||sat>.72||mx!==r)continue;var h=60*((g-bl)/(mx-mn));if(h<14||h>38)continue;
  if(v<.26){d[i]=mul(rgb('#17233a'),Math.max(.5,v/.26));continue;}
  var t=(v-.26)/.62;t=t<0?0:t>1?1:t;d[i]=mix(A,B,t);}}
function makeBG(ph){var p=PHD[ph],b=new Buf(W,H,0,0);
 for(var y=0;y<H;y++){var t=y/H,cc=mix(rgb('#0a1a33'),rgb('#12305a'),t);for(var x=0;x<W;x++)b.d[y*W+x]=cc;}
 /* viền sàn dày */
 rightFace(b,N,0,M,-7,0,function(ty,z){return z>-1.2?rgb('#7a4a2a'):rgb('#4a2c1a');});
 leftFace(b,M,0,N,-7,0,function(tx,z){return z>-1.2?rgb('#9a6238'):rgb('#5a3820');});
 topFace(b,0,0,N,M,0,function(tx,ty){return floorColor(p,tx,ty);});
 leftFace(b,0,0,N,0,WH,function(tx,z){return (z>66&&z<77&&garland(tx,z))||wallR(p,tx,z);});
 rightFace(b,0,0,M,0,WH,function(ty,z){return (z>66&&z<77&&garland(ty,z))||wallL(p,ty,z);});
 /* mép tường */
 topFace(b,0,-.35,N,0,WH,function(tx,ty){return rgb('#d9b27a');});
 topFace(b,-.35,0,0,M,WH,function(tx,ty){return rgb('#c89c62');});
 topFace(b,-.35,-.35,0,0,WH,function(){return rgb('#d9b27a');});
 rightFace(b,N,-.35,0,0,WH,function(ty,z){return rgb('#7d5530');});
 leftFace(b,M,-.35,0,0,WH,function(tx,z){return rgb('#9a6a3a');});
 leftFace(b,0,-.35,0,0,WH,function(tx,z){return rgb('#a8763f');});
 rightFace(b,0,-.35,0,0,WH,function(ty,z){return rgb('#8a5a33');});
 (function(){var wins=[];WINR.forEach(function(a){wins.push([1,a[0]-.1,a[1]+.1,20.5,71.5]);});WINL.forEach(function(a){wins.push([0,a[0]-.1,a[1]+.1,18.5,71.5]);});
  function bulb(r,u,z,k){var x=Math.round(r?PX(u,0):PX(0,u)),y=Math.round(r?PY(u,0,z):PY(0,u,z)),c=rgb(GLC[k%5]);b.s(x,y,c);b.s(x-1,y,mul(c,.7));b.s(x+1,y,mul(c,.7));b.s(x,y-1,mul(c,.7));b.s(x,y+1,mul(c,.6));b.s(x,y,mix(c,rgb('#ffffff'),.5));}
  wins.forEach(function(w,wi){var k=wi;for(var u=w[1];u<=w[2]+.01;u+=.34){bulb(w[0],u,w[4],k++);bulb(w[0],u,w[3],k++);}for(var z=w[3]+6;z<w[4]-3;z+=7){bulb(w[0],w[1],z,k++);bulb(w[0],w[2],z,k++);}});})();
 xmIce(b);var cv=b.canvas();var g=cv.getContext('2d');
 /* ánh sáng cửa sổ ban ngày/đêm lên tường: viền tối ở góc */
 var vg=g.createRadialGradient(OX,OY+100,60,OX,OY+100,330);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 return cv;}
var BGC={};function bgFor(ph){return BGC[ph]||(BGC[ph]=makeBG(ph));}

/* ===== NỘI THẤT: mỗi vật là một sprite isometric dựng từ khối, kèm footprint dùng chung cho va chạm ===== */
var OBJS=[],SOLIDS=[],LIGHTS=[],SEATS=[],DESKS=[];
var BK=['#b5472f','#d98a36','#5b8c5a','#3f6fa8','#7d4f9e','#c9b45c','#9a3d57','#2f5f6a','#e4dccb','#c4623a'].map(rgb);
var C={wt:rgb('#c98a52'),wl:rgb('#a66a3c'),wr:rgb('#855330'),dk:rgb('#5c3a22'),cream:rgb('#f1e6cd'),brass:rgb('#e7c35a')};
var DROPO={plant1:1,plant2:1,plant3:1,plant4:1,plantL1:1,plantL2:1,globe:1,teddy:1,shelf1:1,shelf2:1,landing:1,step1:1,step2:1,step3:1,pouf1:1,pouf2:1,table:1,sofaN:1,sofaNb:1,sofaL:1,sofaLa:1,sofaR:1,sofaRb:1,sofaRa:1,coffee:1,stageBack:1,stageTreeL:1,stageTreeR:1,stage:1,stageBoard:1};
function mkObj(id,x0,y0,x1,y1,zmax,fn,o){o=o||{};if(DROPO[id])return{id:id,x0:x0,y0:y0,x1:x1,y1:y1,bx:0,by:0,cv:null,kind:o.kind||'deco'};var pad=o.pad||0;
 var bx=Math.floor(PX(x0,y1))-4-pad,by=Math.floor(PY(x0,y0,zmax))-6-pad,bw=Math.ceil(PX(x1,y0))+4+pad-bx,bh=Math.ceil(PY(x1,y1,0))+4-by;
 var b=new Buf(bw,bh,bx,by);fn(b);outline(b,.34);xmIce(b);
 var ob={id:id,x0:x0,y0:y0,x1:x1,y1:y1,bx:bx,by:by,cv:b.canvas(),kind:o.kind||'deco'};OBJS.push(ob);
 if(o.solid!==false)SOLIDS.push({x0:o.sx0!=null?o.sx0:x0,y0:o.sy0!=null?o.sy0:y0,x1:o.sx1!=null?o.sx1:x1,y1:o.sy1!=null?o.sy1:y1});
 var hh=zmax/60;SHADOWS.push([x0+.1,y0+.1,x1+.12+hh*.5,y1+.14+hh*.25,.9]);SHADOWS.push([x0+.1,y0+.1,x1+.05+hh*.3,y1+.07+hh*.12,.84]);
 return ob;}
function cyl(b,cx,cy,r,z0,z1,cTop,cSide){for(var z=z0;z<z1;z++)discTop(b,cx,cy,r,z,function(tx,ty,d){var l=((tx-cx)+(ty-cy))/r;return mul(cSide,1.12-.32*(l*.5+.5)*(d>.7?1:.6));});
 discTop(b,cx,cy,r,z1,function(tx,ty,d){return d>.86?mul(cTop,1.15):cTop;});}
function leaves(b,cx,cy,n,len,seed,cols){cols=cols||[rgb('#256b32'),rgb('#2f8a3f'),rgb('#3fa650'),rgb('#62c872')];
 for(var i=0;i<n;i++){var a=(hsh(i,seed,1)-.5)*2.6,L=len*(.55+.5*hsh(i,seed,2)),sa=Math.sin(a),ca=Math.cos(a);
  for(var t=0;t<=L;t+=.7){var k=t/L,wd=Math.max(1,Math.round(3.2*Math.sin(Math.PI*Math.min(1,k*1.05)))),x=cx+sa*t*1.05,y=cy-ca*t*.92+k*k*L*.16*Math.abs(sa)*2;
   for(var w=-wd;w<=wd;w++){var px=Math.round(x+w*ca*.9),py=Math.round(y+w*sa*.4);var c=w<0?cols[2]:w>0?cols[1]:cols[3];if(Math.abs(w)===wd&&wd>1)c=cols[0];b.s(px,py,c);}}}
 for(var j=0;j<4;j++)b.s(cx-2+j,cy,cols[0]);}
/* ---- kệ sách ---- */
function bookCols(seed,k){var arr=[],u=2;while(u<30){if(hsh(u,k,seed)<.1){u+=2;continue;}var w=2+Math.floor(hsh(u,k,seed+1)*2.7),h=7+Math.floor(hsh(u,k,seed+2)*5),c=BK[Math.floor(hsh(u,k,seed+3)*BK.length)];for(var q=0;q<w&&u<30;q++,u++)arr[u]={c:q===0?mul(c,1.15):q===w-1?mul(c,.72):c,h:h,top:q===1};}return arr;}
function drawShelf(b,x0,y0,seed,hgt){var x1=x0+2,y1=y0+1,Hh=hgt||62,rows=[];for(var k=0;k<4;k++)rows.push(bookCols(seed,k));
 box(b,x0,y0,x1,y1,0,Hh,rgb('#b9783f'),rgb('#a56a3c'),rgb('#6e4426'),{l:function(tx,z){var u=Math.floor((tx-x0)*16);if(u<2||u>=30)return mul(rgb('#a56a3c'),u<2?1.1:.85);if(z<3)return rgb('#5a3820');var q=z-3,k=Math.floor(q/14),zz=q-k*14;if(k>3||z>=Hh-3)return mul(rgb('#a56a3c'),1.1);if(zz<2)return mul(rgb('#b9783f'),zz<1?1.2:.9);var bk=rows[k][u];if(bk&&zz-2<bk.h)return(zz-2>=bk.h-1)?mul(bk.c,1.2):bk.c;return mul(rgb('#3a2416'),1+.1*zz/12);}});}
/* ---- bàn, ghế ---- */
function drawDesk(b,x0,y0,v){var x1=x0+3,y1=y0+1,top=rgb('#d2a064');
 box(b,x0+.1,y0+.06,x1-.1,y1-.06,0,16,mul(top,.9),rgb('#9a6a3e'),rgb('#7e5430'),{l:function(tx,z){var f=tx-Math.floor(tx),c=rgb('#9a6a3e');if(z<2)return rgb('#5c3a22');if(z>3&&z<14&&f>.1&&f<.9){if(f<.14||f>.86||z<4.5||z>12.5)return mul(c,1.12);if(Math.abs(f-.5)<.06&&Math.abs(z-8)<1.2)return C.brass;return mul(c,.9);}return c;}});
 box(b,x0,y0,x1,y1,16,20,top,rgb('#b57d48'),rgb('#966638'),{t:function(tx,ty){var fy=(ty-y0)*3;if(Math.abs(fy-1)<.06||Math.abs(fy-2)<.06)return mul(top,.9);if(tx<x0+.09||tx>x1-.09||ty<y0+.09||ty>y1-.09)return mul(top,1.07);return 0;}});
 [.5,2.5].forEach(function(o,i){var nx=x0+o-.24,ny=y0+.22;box(b,nx,ny,nx+.48,ny+.4,20,21,rgb('#f4eee0'),rgb('#d8cfba'),rgb('#bdb49c'),{t:function(tx,ty){var l=Math.floor((ty-ny)*16);if(Math.abs((tx-nx)-.24)<.02)return rgb('#c9bfa6');return l%3===1?rgb('#9db4d6'):0;}});});
 var bx=x0+1.05,by=y0+.55;if(v%2===0){box(b,bx,by,bx+.34,by+.28,20,23,BK[v%BK.length],mul(BK[v%BK.length],.8),mul(BK[v%BK.length],.62));box(b,bx+.02,by+.02,bx+.3,by+.26,23,25,BK[(v+3)%BK.length],mul(BK[(v+3)%BK.length],.8),mul(BK[(v+3)%BK.length],.62));}
 else{cyl(b,bx+.12,by+.12,.1,20,26,rgb('#e4dccb'),rgb('#c9bfa6'));for(var q=0;q<3;q++)line(b,Math.round(PX(bx+.12,by+.12))-1+q,Math.round(PY(bx+.12,by+.12,26))-1,Math.round(PX(bx+.12,by+.12))-3+q*3,Math.round(PY(bx+.12,by+.12,26))-6,[rgb('#d9534f'),rgb('#2f7de1'),rgb('#2d9c6a')][q]);}
 var mx=x0+2.1,my=y0+.6;cyl(b,mx,my,.1,20,24,rgb('#fff'),rgb('#e8e0d0'));discTop(b,mx,my,.07,24,function(){return rgb('#6b3e22');});}
function drawChair(b,x0,y0,x1,y1,v){var seat=[rgb('#c2493a'),rgb('#3d7a9a'),rgb('#4f8a5a'),rgb('#d49a3a')][v%4],w=rgb('#7a4a2a');
 [[x0+.08,y1-.08],[x1-.08,y1-.08],[x0+.08,y0+.08],[x1-.08,y0+.08]].forEach(function(p){vline(b,p[0],p[1],0,8,mul(w,.8));vline(b,p[0]+.04,p[1],0,8,w);});
 box(b,x0,y0,x1,y0+.14,9,22,rgb('#9a6238'),rgb('#8a5530'),rgb('#6e4426'),{l:function(tx,z){var f=Math.floor((tx-x0)*16);if(z<11)return mul(rgb('#8a5530'),.9);if(f%4===0)return mul(rgb('#8a5530'),.82);if(z>20)return rgb('#b5733c');return 0;}});
 box(b,x0,y0,x1,y1,7,9.5,seat,mul(seat,.85),mul(seat,.68),{t:function(tx,ty){var d=Math.min(tx-x0,x1-tx,ty-y0,y1-ty);return d<.06?mul(seat,.85):d<.12?mul(seat,1.08):0;}});}
/* ---- bàn đọc nhỏ, ghế đệm, đèn, quả địa cầu, cây ---- */
function drawPlant(b,x0,y0,seed,size){var cx=x0+.5,cy=y0+.5;cyl(b,cx,cy,.34,0,9,rgb('#c97a48'),rgb('#a85a30'));discTop(b,cx,cy,.3,9,function(tx,ty,d){return d>.8?rgb('#e08a58'):rgb('#4a2f1c');});
 var px=Math.round(PX(cx,cy)),py=Math.round(PY(cx,cy,9));leaves(b,px,py,size>1?15:9,size>1?30:20,seed);}
function drawFloorLamp(b,x0,y0){var cx=x0+.5,cy=y0+.5;cyl(b,cx,cy,.2,0,2,rgb('#3a3a40'),rgb('#26262c'));vline(b,cx,cy,2,42,rgb('#2c2c32'));vline(b,cx+.03,cy,2,42,rgb('#52525a'));
 box(b,cx-.24,cy-.24,cx+.24,cy+.24,40,52,rgb('#fff0a8'),rgb('#f0c868'),rgb('#d4a244'),{l:function(tx,z){return z<42?mul(rgb('#f0c868'),.8):z>49?mul(rgb('#fff0a8'),.95):0;}});LIGHTS.push({x:cx,y:cy,z:46,r:62});}
function drawGlobe(b,x0,y0){var cx=x0+.5,cy=y0+.5;cyl(b,cx,cy,.26,0,3,rgb('#8a5530'),rgb('#6e4426'));vline(b,cx,cy,3,17,rgb('#6e4426'));vline(b,cx+.03,cy,3,17,rgb('#a56a3c'));
 var gx=Math.round(PX(cx,cy)),gy=Math.round(PY(cx,cy,26));for(var j=-9;j<=9;j++)for(var i=-9;i<=9;i++){var d=i*i+j*j;if(d<=81){var land=hsh(Math.floor((i+20)/3),Math.floor((j+20)/3),5)<.42,l=(i+j)/16;var c=land?rgb('#5f9a5a'):rgb('#3f78b8');c=mul(c,1.12-.42*(l*.5+.5));if(d>64&&i+j>3)c=mul(c,.8);b.s(gx+i,gy+j,c);}}
 b.s(gx-4,gy-5,rgb('#ffffff'));b.s(gx-3,gy-5,rgb('#dfeaf5'));for(var q=-10;q<=10;q++){var y2=Math.round(Math.sqrt(Math.max(0,100-q*q))*.95);b.s(gx+q,gy-(y2>9?9:y2)+0,0);}
 for(var a=-8;a<=8;a++)b.s(gx+a,Math.round(gy+a*.5),C.brass);}
function drawTable(b,x0,y0){var cx=x0+.5,cy=y0+.5;cyl(b,cx,cy,.1,0,12,rgb('#7a4a2a'),rgb('#5c3a22'));cyl(b,cx,cy,.4,12,14,rgb('#d2a064'),rgb('#a66a3c'));
 var mx=cx-.12,my=cy+.04;cyl(b,mx,my,.08,14,18,rgb('#fff'),rgb('#e8e0d0'));discTop(b,mx,my,.055,18,function(){return rgb('#6b3e22');});b.s(Math.round(PX(mx,my))-1,Math.round(PY(mx,my,18))-4,rgb('#ffffffaa'.slice(0,7)));
 box(b,cx+.04,cy-.2,cx+.3,cy+.06,14,16,rgb('#5b8c5a'),rgb('#456c44'),rgb('#385a38'));}
function drawPouf(b,x0,y0,col){cyl(b,x0+.5,y0+.5,.36,0,11,mul(col,1.1),col);}
function drawBench(b,x0,y0,x1,y1,seed,plant){box(b,x0,y0,x1,y1,0,10,rgb('#c98a52'),rgb('#a66a3c'),rgb('#855330'),{l:function(tx,z){if(z<2)return rgb('#5c3a22');var f=tx-Math.floor(tx);return(f<.06||z>8)?mul(rgb('#a66a3c'),1.15):0;}});
 var cu=rgb('#2f7a4e');box(b,x0+.03,y0+.03,x1-.03,y1-.03,10,14,cu,mul(cu,.82),mul(cu,.64),{t:function(tx,ty){var s=Math.floor((tx+ty)*5)%2;var d=Math.min(tx-x0,x1-tx,ty-y0,y1-ty);return d<.08?mul(cu,.8):(s?mul(cu,1.1):0);}});
 var L=Math.max(x1-x0,y1-y0),nP=Math.floor(L/1.9),cols=[rgb('#c8323a'),rgb('#f4eee0'),rgb('#c8323a')];if(seed===0||seed===2)nP=0;
 for(var i=0;i<nP;i++){var px=x1-x0>y1-y0?x0+.6+i*1.8:x0+.18,py=x1-x0>y1-y0?y0+.18:y0+.6+i*1.8;var cc=cols[(i+seed)%3];box(b,px,py,px+.34,py+.34,14,19,cc,mul(cc,.82),mul(cc,.64),{t:function(tx,ty){return(Math.floor(tx*8)+Math.floor(ty*8))%2?mul(cc,1.06):0;}});}
 benchDecor(b,x0,y0,x1,y1,seed);
 if(plant){var cx=x1-.4,cy=y0+.5;cyl(b,cx,cy,.22,14,20,rgb('#d9a93e'),rgb('#b88a2a'));var ppx=Math.round(PX(cx,cy)),ppy=Math.round(PY(cx,cy,20));leaves(b,ppx,ppy,7,13,seed+4);leaves(b,ppx,ppy-3,8,12,seed+9,[rgb('#7e1620'),rgb('#b8242e'),rgb('#dd3b44'),rgb('#f26a70')]);b.s(ppx,ppy-5,rgb('#f2c14a'));}}
function stk(u,v,i){var red=i%2===0,c1=red?rgb('#c8323a'):rgb('#2f8a4a'),c2=red?rgb('#e4545a'):rgb('#5cb86d'),W=rgb('#f6f2e8');
 if(v>=14&&v<17&&u>=3&&u<8.2)return v>=15.6?W:mul(W,.86);
 if(u>=3.5&&u<7.6&&v>=8&&v<14)return u<4.6?c2:u>6.6?mul(c1,.78):c1;
 if(v>=4&&v<9.6&&u>=3.5&&u<10.2){if(u>9)return W;if(v<5.4)return mul(c1,.78);return(Math.floor(u)%3===0&&v>6&&v<8)?c2:c1;}
 return 0;}
function drawPoinsettia(b,x0,y0,seed){var cx=x0+.5,cy=y0+.5;cyl(b,cx,cy,.32,0,9,rgb('#d9a93e'),rgb('#b88a2a'));discTop(b,cx,cy,.28,9,function(tx,ty,d){return d>.8?rgb('#e8c050'):rgb('#4a2f1c');});
 var px=Math.round(PX(cx,cy)),py=Math.round(PY(cx,cy,9));leaves(b,px,py,10,22,seed);leaves(b,px,py-4,9,19,seed+9,[rgb('#7e1620'),rgb('#b8242e'),rgb('#dd3b44'),rgb('#f26a70')]);for(var q=-1;q<=1;q++)b.s(px+q*2,py-6+Math.abs(q),rgb('#f2c14a'));}
function drawHouse(b,x,y){var w=.5,d=.4;box(b,x,y,x+w,y+d,14,21,rgb('#b5753c'),rgb('#9a5b2e'),rgb('#7a4624'),{l:function(tx,z){var u=(tx-x)/w;if(u>.38&&u<.62&&z<19)return rgb('#4a2a14');if(u>.12&&u<.3&&z>16&&z<20)return rgb('#ffd84a');if(z>19.2)return rgb('#f6f2e8');if(Math.floor((tx-x)*32)%4===0&&z>14.5&&z<17.5)return rgb('#f6f2e8');return 0;}});
 box(b,x-.04,y-.04,x+w+.04,y+d+.04,21,23,rgb('#f6f2e8'),rgb('#dfe6f2'),rgb('#c4cfe2'));box(b,x+.08,y+.06,x+w-.08,y+d-.06,23,25,rgb('#ffffff'),rgb('#dfe6f2'),rgb('#c4cfe2'));
 var bx=Math.round(PX(x+w/2,y+d/2)),by=Math.round(PY(x+w/2,y+d/2,25));b.s(bx,by-1,rgb('#d33a3a'));b.s(bx+2,by+1,rgb('#2f8a4a'));b.s(bx-2,by+1,rgb('#d33a3a'));}
function drawCandle(b,cx,cy,h,col){cyl(b,cx,cy,.055,14,14+h,mul(col,1.12),col);var px=Math.round(PX(cx,cy)),py=Math.round(PY(cx,cy,14+h));b.s(px,py-1,rgb('#ffd84a'));b.s(px,py-2,rgb('#ff9a2a'));b.s(px,py-3,rgb('#ffd84a'));LIGHTS.push({x:cx,y:cy,z:14+h+3,r:20});}
function benchDecor(b,x0,y0,x1,y1,seed){
 function gift(x,y,w,h,c,r){var xc=x+w/2,yc=y+w/2;box(b,x,y,x+w,y+w,14,14+h,c,mul(c,.82),mul(c,.64),{t:function(tx,ty){return(Math.abs(tx-xc)<.04||Math.abs(ty-yc)<.04)?r:0;},l:function(tx,z){return Math.abs(tx-xc)<.04?r:0;},r:function(ty,z){return Math.abs(ty-yc)<.04?r:0;}});var bx=Math.round(PX(xc,yc)),by=Math.round(PY(xc,yc,14+h));blob(b,bx-2,by-1,1,r);blob(b,bx+2,by-1,1,r);b.s(bx,by,mul(r,.7));}
 if(seed===0){drawHouse(b,x0+.3,y0+.45);drawCandle(b,x0+.5,y0+1.9,9,rgb('#e8e0cc'));drawCandle(b,x0+.34,y0+2.2,6,rgb('#c8323a'));drawCandle(b,x0+.62,y0+2.15,12,rgb('#e8e0cc'));gift(x0+.3,y0+3.1,.4,7,rgb('#c8323a'),rgb('#f4e6b0'));}
 else if(seed===2){gift(x0+.2,y0+.5,.38,6,rgb('#3d6fb0'),rgb('#f4f0e6'));gift(x0+.48,y0+.95,.34,8,rgb('#c8323a'),rgb('#f2d06a'));drawHouse(b,x0+.3,y0+2.0);gift(x0+.3,y0+3.1,.36,5,rgb('#e8b64a'),rgb('#2f7d5a'));}
 else if(seed===1){gift(x0+1.6,y0+.3,.4,7,rgb('#c8323a'),rgb('#f4e6b0'));drawCandle(b,x0+.55,y0+.6,8,rgb('#e8e0cc'));drawCandle(b,x0+.8,y0+.7,5,rgb('#c8323a'));}}
/* ---- cầu thang + ban công ---- */
function drawStep(b,x0,zh){box(b,x0,0,x0+1,2,0,zh,rgb('#d09a5c'),rgb('#a06a3c'),rgb('#7e5430'),{t:function(tx,ty){var f=Math.floor(ty*4)%2;var d=Math.min(tx-x0,x0+1-tx);return d<.06?mul(rgb('#d09a5c'),1.1):(Math.abs(ty*4-Math.round(ty*4))<.08?mul(rgb('#d09a5c'),.9):0);},l:function(tx,z){return z<zh-3&&z>zh-5?mul(rgb('#a06a3c'),.85):0;}});
 vline(b,x0+.5,1.9,zh,zh+16,rgb('#5c3a22'));vline(b,x0+.54,1.9,zh,zh+16,rgb('#8a5530'));}
function drawStepRail(b){var pts=[[11.5,26],[10.5,36],[9.5,46],[8.5,56]];for(var i=0;i<pts.length-1;i++){var a=pts[i],c=pts[i+1];for(var d=0;d<2;d++)line(b,Math.round(PX(a[0],1.9)),Math.round(PY(a[0],1.9,a[1]))-1+d,Math.round(PX(c[0],1.9)),Math.round(PY(c[0],1.9,c[1]))-1+d,rgb('#a56a3c'));}}
function drawLanding(b){var x0=5,x1=9,y1=2;
 box(b,x0,0,x1,y1,0,40,rgb('#d09a5c'),rgb('#8a5530'),rgb('#6e4426'),{t:function(tx,ty){return Math.abs(ty*3-Math.round(ty*3))<.06?mul(rgb('#d09a5c'),.88):(tx>x1-.07||ty>y1-.07)?mul(rgb('#d09a5c'),1.12):0;},l:function(tx,z){var f=tx-Math.floor(tx);if(z>36)return rgb('#c9a46c');if(z<3)return rgb('#4a2c1a');if(z>6&&z<33&&f>.1&&f<.9){var inA=f>.16&&f<.84&&z>10&&z<29;if(inA){var sc=stk((f-.16)*16,z-10,Math.floor(tx-x0));if(sc)return sc;return Math.hypot((f-.5)*16,Math.max(0,z-20))<7.5?rgb('#2e1c12'):rgb('#7a4a2b');}return rgb('#a06a3c');}return rgb('#8a5530');}});
 for(var t=5.15;t<9;t+=.5){vline(b,t,1.9,40,56,rgb('#5c3a22'));vline(b,t+.04,1.9,40,56,rgb('#8a5530'));}
 for(var d=0;d<2;d++)line(b,Math.round(PX(5,1.9)),Math.round(PY(5,1.9,56))-1+d,Math.round(PX(9,1.9)),Math.round(PY(9,1.9,56))-1+d,rgb('#b5733c'));
 vline(b,5.1,1.9,40,60,rgb('#8a5530'));vline(b,5.14,1.9,40,60,rgb('#a56a3c'));
 var sx=5.25,sy=.05;box(b,sx,sy,sx+1.6,sy+.5,40,66,rgb('#b9783f'),rgb('#a56a3c'),rgb('#6e4426'),{l:function(tx,z){var u=Math.floor((tx-sx)*16);if(u<1||u>=25)return rgb('#a56a3c');var q=z-42,k=Math.floor(q/12),zz=q-k*12;if(z<42||k>1)return rgb('#b9783f');if(zz<2)return rgb('#c98a52');var bk=bookCols(21,k)[u+3];if(bk&&zz-2<bk.h-2)return bk.c;return rgb('#3a2416');}});
 cyl(b,8.2,.7,.2,40,43,rgb('#c97a48'),rgb('#a85a30'));leaves(b,Math.round(PX(8.2,.7)),Math.round(PY(8.2,.7,43)),7,14,31);}
/* ===== bố trí phòng ===== */

/* ===== ĐỒ TRANG TRÍ NOEL MỚI (thay đồ cũ) ===== */
function drawFloorLamp(b,x0,y0){var cx=x0+.5,cy=y0+.5,px=Math.round(PX(cx,cy)),W=rgb('#ffffff'),R=rgb('#d62839');
 cyl(b,cx,cy,.24,0,3,rgb('#ffffff'),rgb('#cfdceb'));
 for(var z=3;z<44;z++){var c=(Math.floor((z+1)/4)%2)?R:W;vline(b,cx,cy,z,z+1,c);vline(b,cx+.04,cy,z,z+1,mul(c,.82));}
 var top=Math.round(PY(cx,cy,44));
 for(var t=0;t<=16;t++){var a=Math.PI*(1-t/16)*1.15,hx=Math.round(px+4-Math.cos(a)*4.5),hy=Math.round(top-Math.sin(a)*5+(t>12?(t-12)*1.4:0)),c2=(Math.floor(t/3)%2)?R:W;b.s(hx,hy,c2);b.s(hx+1,hy,mul(c2,.82));}
 var ex=px+9,ey=top+6;sphere(b,ex,ey+3,4,rgb('#fff6c0'),rgb('#f0b64a'));b.s(ex,ey-2,rgb('#2f8a4a'));b.s(ex+1,ey-2,rgb('#2f8a4a'));b.s(ex-1,ey-1,rgb('#d62839'));b.s(ex+2,ey-1,rgb('#d62839'));
 LIGHTS.push({x:cx+.2,y:cy,z:44,r:62});}
function drawSnowman(b,x0,y0){var ax=Math.round(PX(x0+.5,y0+.5)),ay=Math.round(PY(x0+.5,y0+.5,0));
 var RD=rgb('#c8202f'),RD2=rgb('#8f1522'),GD=rgb('#ffd24a'),GD2=rgb('#c8921c'),BK2=rgb('#1c1c26'),WH=rgb('#f6f2e8'),WH2=rgb('#cfc8b8'),SK=rgb('#f6cfa6'),SK2=rgb('#d9a77c');
 function lr(x,y,w,h,c1,c2){b.rect(x,y,w,h,c1);b.rect(x+Math.ceil(w/2),y,Math.floor(w/2),h,c2);}
 lr(ax-7,ay-5,6,5,BK2,mul(BK2,.7));lr(ax+1,ay-5,6,5,BK2,mul(BK2,.7));
 lr(ax-6,ay-15,12,10,WH,WH2);b.rect(ax,ay-15,1,10,WH2);
 lr(ax-8,ay-34,16,19,RD,RD2);b.rect(ax-8,ay-19,16,3,BK2);b.rect(ax-2,ay-19,4,3,GD);
 for(var k=0;k<3;k++)b.rect(ax-1,ay-31+k*4,2,2,GD);
 lr(ax-12,ay-33,4,15,RD,RD2);lr(ax+8,ay-33,4,15,RD,RD2);b.rect(ax-12,ay-19,4,3,WH);b.rect(ax+8,ay-19,4,3,WH);
 b.rect(ax-10,ay-35,5,2,GD);b.rect(ax+5,ay-35,5,2,GD);
 lr(ax-6,ay-45,12,11,SK,SK2);b.s(ax-3,ay-41,rgb('#22222a'));b.s(ax+2,ay-41,rgb('#22222a'));b.rect(ax-1,ay-40,2,2,SK2);b.rect(ax-4,ay-39,3,1,rgb('#e9858a'));b.rect(ax+2,ay-39,3,1,rgb('#e9858a'));
 b.rect(ax-5,ay-38,10,3,WH);b.rect(ax-2,ay-35,4,2,rgb('#3a1a1a'));
 lr(ax-6,ay-62,12,17,BK2,mul(BK2,.7));b.rect(ax-6,ay-51,12,2,GD);b.rect(ax-1,ay-58,3,3,GD);b.rect(ax-6,ay-62,12,1,rgb('#3a3a4a'));b.rect(ax,ay-66,2,4,RD);b.rect(ax-1,ay-67,4,2,WH);}
function drawLantern(b,x0,y0){var cx=x0+.5,cy=y0+.5,GB=rgb('#a24b16'),GB2=rgb('#7c370f'),IC=rgb('#ffffff');
 box(b,cx-.34,cy-.28,cx+.34,cy+.28,0,2,rgb('#f2f8ff'),rgb('#d3e2f2'),rgb('#b7cde3'));
 box(b,cx-.28,cy-.22,cx+.28,cy+.22,2,15,GB,mul(GB,.86),GB2,{l:function(tx,z){var u=(tx-(cx-.28))/.56;if(u>.4&&u<.62&&z<11)return rgb('#fff1c9');if(u>.1&&u<.28&&z>6&&z<11)return rgb('#ffe27a');if(z>13)return IC;return(Math.floor(tx*16)%5===0&&z>3&&z<5)?IC:0;},r:function(ty,z){var u=(ty-(cy-.22))/.44;if(u>.3&&u<.62&&z>6&&z<11)return rgb('#ffe27a');if(z>13)return IC;return 0;}});
 box(b,cx-.34,cy-.27,cx+.34,cy+.27,15,17,IC,rgb('#dbe7f5'),rgb('#c0d2e6'));box(b,cx-.26,cy-.2,cx+.26,cy+.2,17,20,IC,rgb('#dbe7f5'),rgb('#c0d2e6'));box(b,cx-.16,cy-.12,cx+.16,cy+.12,20,22,IC,rgb('#dbe7f5'),rgb('#c0d2e6'));
 var px=Math.round(PX(cx,cy)),py=Math.round(PY(cx,cy,17));b.s(px-4,py+1,rgb('#d62839'));b.s(px+3,py+1,rgb('#2f8a4a'));b.s(px,py-2,rgb('#d62839'));b.s(px-7,py+3,rgb('#ffd24a'));b.s(px+7,py+3,rgb('#d62839'));
 LIGHTS.push({x:cx,y:cy,z:8,r:34});}
function drawBench(b,x0,y0,x1,y1,seed,plant){
 box(b,x0,y0,x1,y1,0,9,rgb('#f2f8ff'),rgb('#d3e2f2'),rgb('#b3c9e0'),{l:function(tx,z){if(z<2)return rgb('#2c4a7a');return(z>6.5)?((Math.floor(tx*8)%2)?rgb('#d62839'):rgb('#ffffff')):0;},r:function(ty,z){if(z<2)return rgb('#2c4a7a');return(z>6.5)?((Math.floor(ty*8)%2)?rgb('#d62839'):rgb('#ffffff')):0;}});
 var cu=rgb('#b81f33');box(b,x0+.03,y0+.03,x1-.03,y1-.03,9,14,cu,mul(cu,.8),mul(cu,.62),{t:function(tx,ty){var d=Math.min(tx-x0,x1-tx,ty-y0,y1-ty);if(d<.1)return rgb('#ffffff');var tf=(Math.floor(tx*4)+Math.floor(ty*4))%2;return tf?mul(cu,1.12):0;},l:function(tx,z){return z>12?rgb('#ffffff'):0;},r:function(ty,z){return z>12?rgb('#ffffff'):0;}});
 var L=Math.max(x1-x0,y1-y0),nP=Math.floor(L/1.9),cols=[rgb('#1f7a45'),rgb('#ffffff'),rgb('#e7c35a')];if(seed===0||seed===2)nP=0;
 for(var i=0;i<nP;i++){var px=x1-x0>y1-y0?x0+.6+i*1.8:x0+.18,py=x1-x0>y1-y0?y0+.18:y0+.6+i*1.8;var cc=cols[(i+seed)%3];box(b,px,py,px+.34,py+.34,14,19,cc,mul(cc,.82),mul(cc,.64),{t:function(tx,ty){return(Math.floor(tx*8)+Math.floor(ty*8))%2?mul(cc,1.06):0;}});}
 benchDecor(b,x0,y0,x1,y1,seed);
 if(plant){var cx=x1-.4,cy=y0+.5;cyl(b,cx,cy,.2,14,19,rgb('#d62839'),rgb('#a81f2f'));for(var k=0;k<4;k++){var r=.3-.06*k;cyl(b,cx,cy,r,19+k*5,24+k*5,rgb('#f2f8ff'),rgb('#1f6b3a'));}var ppx=Math.round(PX(cx,cy)),ppy=Math.round(PY(cx,cy,44));b.s(ppx,ppy-1,rgb('#ffd24a'));b.s(ppx-1,ppy,rgb('#ffd24a'));b.s(ppx+1,ppy,rgb('#ffd24a'));b.s(ppx,ppy+1,rgb('#ffd24a'));b.s(ppx,ppy-2,rgb('#ffd24a'));}}
function drawReindeer(b,x0,y0){var ax=Math.round(PX(x0+.5,y0+.5)),ay=Math.round(PY(x0+.5,y0+.5,0)),B1=rgb('#c97a2c'),B2=rgb('#8c4a12'),W=rgb('#fbf3e0'),AN=rgb('#f0dcb0'),AN2=rgb('#cfb68a');
 sphere(b,ax,ay-14,9,B1,B2);b.rect(ax-7,ay-12,3,12,B2);b.rect(ax+4,ay-12,3,12,B2);b.rect(ax-5,ay-10,3,10,B1);b.rect(ax+2,ay-10,3,10,B1);b.rect(ax-8,ay-1,5,2,rgb('#2a1a10'));b.rect(ax+3,ay-1,5,2,rgb('#2a1a10'));
 sphere(b,ax,ay-12,4,W,rgb('#e3d6b8'));b.rect(ax+3,ay-26,5,12,B1);sphere(b,ax+6,ay-30,5,B1,B2);
 b.s(ax+4,ay-32,rgb('#22222a'));b.s(ax+8,ay-32,rgb('#22222a'));sphere(b,ax+6,ay-27,2,rgb('#e8283b'),rgb('#a01526'));
 line(b,ax+3,ay-35,ax,ay-43,AN);line(b,ax,ay-43,ax-3,ay-44,AN);line(b,ax+1,ay-39,ax+4,ay-43,AN2);line(b,ax+9,ay-35,ax+12,ay-43,AN);line(b,ax+12,ay-43,ax+15,ay-44,AN);line(b,ax+11,ay-39,ax+8,ay-43,AN2);
 b.rect(ax+1,ay-24,9,3,rgb('#d62839'));b.rect(ax+3,ay-21,3,6,rgb('#d62839'));b.s(ax+4,ay-14,rgb('#ffd24a'));b.s(ax+5,ay-14,rgb('#ffd24a'));}
function drawSack(b){var ax=Math.round(PX(16.55,1.8)),ay=Math.round(PY(16.55,1.8,0)),SB=rgb('#a65a1c'),SB2=rgb('#7c3f0e');
 sphere(b,ax,ay-9,10,SB,SB2);b.rect(ax-6,ay-21,12,5,SB);b.rect(ax-6,ay-21,12,1,rgb('#c97a2c'));b.rect(ax-7,ay-17,14,2,rgb('#d62839'));b.rect(ax-2,ay-17,4,2,rgb('#ffd24a'));
 box(b,16.2,1.4,16.55,1.75,10,17,rgb('#2f7d5a'),rgb('#1f5a40'),rgb('#174630'),{t:function(tx,ty){return(Math.abs(tx-16.375)<.04||Math.abs(ty-1.575)<.04)?rgb('#ffd24a'):0;}});
 box(b,16.55,1.5,16.85,1.8,12,18,rgb('#3d6fb0'),rgb('#2f5a90'),rgb('#254876'),{t:function(tx,ty){return(Math.abs(tx-16.7)<.04||Math.abs(ty-1.65)<.04)?rgb('#ffffff'):0;}});
 box(b,16.3,1.7,16.6,2.0,8,13,rgb('#d62839'),rgb('#a81f2f'),rgb('#7a1722'),{t:function(tx,ty){return(Math.abs(tx-16.45)<.04||Math.abs(ty-1.85)<.04)?rgb('#f4f0e6'):0;}});}
mkObj('shelf1',1,0,3,1,62,function(b){drawShelf(b,1,0,11);},{kind:'shelf'});
mkObj('shelf2',3,0,5,1,62,function(b){drawShelf(b,3,0,23);},{kind:'shelf'});
mkObj('landing',5,0,9,2,70,function(b){drawLanding(b);},{kind:'stairs',pad:2});
mkObj('step3',9,0,10,2,46,function(b){drawStep(b,9,30);},{kind:'stairs'});
mkObj('step2',10,0,11,2,36,function(b){drawStep(b,10,20);},{kind:'stairs'});
mkObj('step1',11,0,12,2,26,function(b){drawStep(b,11,10);drawStepRail(b);},{kind:'stairs',pad:14});
mkObj('benchR',12,0,15,1,34,function(b){drawBench(b,12,0,15,1,1,true);},{kind:'bench'});
mkObj('plant1',15,0,16,1,42,function(b){drawPlant(b,15,0,5,2);},{kind:'plant',pad:14,sx0:15.15,sy0:.15,sx1:15.85,sy1:.85});
mkObj('benchL1',0,1,1,5,34,function(b){drawBench(b,0,1,1,5,0,false);},{kind:'bench'});
mkObj('benchL2',0,6,1,10,34,function(b){drawBench(b,0,6,1,10,2,true);},{kind:'bench'});
mkObj('lamp1',1,5,2,6,56,function(b){drawFloorLamp(b,1,5);},{kind:'lamp',sx0:1.3,sy0:5.3,sx1:1.7,sy1:5.7});
mkObj('lamp2',3,11,4,12,56,function(b){drawFloorLamp(b,3,11);},{kind:'lamp',sx0:3.3,sy0:11.3,sx1:3.7,sy1:11.7});
mkObj('plant2',1,12,2,13,42,function(b){drawPlant(b,1,12,8,2);},{kind:'plant',pad:14,sx0:1.15,sy0:12.15,sx1:1.85,sy1:12.85});
mkObj('plant3',14,3,15,4,42,function(b){drawPoinsettia(b,14,3,12);},{kind:'plant',pad:14,sx0:14.15,sy0:3.15,sx1:14.85,sy1:3.85});
mkObj('plant4',15,8,16,9,42,function(b){drawPoinsettia(b,15,8,17);},{kind:'plant',pad:14,sx0:15.15,sy0:8.15,sx1:15.85,sy1:8.85});
mkObj('globe',14,6,15,7,36,function(b){drawGlobe(b,14,6);},{kind:'globe',sx0:14.2,sy0:6.2,sx1:14.8,sy1:6.8,pad:4});
mkObj('table',2,7,3,8,22,function(b){drawTable(b,2,7);},{kind:'table',sx0:2.1,sy0:7.1,sx1:2.9,sy1:7.9});
mkObj('pouf1',3,6,4,7,16,function(b){drawPouf(b,3,6,rgb('#d9694f'));},{kind:'pouf',sx0:3.15,sy0:6.15,sx1:3.85,sy1:6.85});
mkObj('pouf2',3,8,4,9,16,function(b){drawPouf(b,3,8,rgb('#e8b64a'));},{kind:'pouf',sx0:3.15,sy0:8.15,sx1:3.85,sy1:8.85});
/* đã bỏ 4 bàn học: phòng để trống cho học sinh khoe skin */

/* ===== GIÁNG SINH: cây thông, quà, người tuyết, gấu tuần lộc, đèn lồng; đèn nhấp nháy dùng chung XTW ===== */
function drawPresent(b,x,y,w,d,h,col,rib){var xc=x+w/2,yc=y+d/2;
 box(b,x,y,x+w,y+d,0,h,col,mul(col,.82),mul(col,.64),{t:function(tx,ty){return(Math.abs(tx-xc)<.05||Math.abs(ty-yc)<.05)?rib:0;},l:function(tx,z){return Math.abs(tx-xc)<.05?rib:0;},r:function(ty,z){return Math.abs(ty-yc)<.05?rib:0;}});
 var bx=Math.round(PX(xc,yc)),by=Math.round(PY(xc,yc,h));blob(b,bx-2,by-1,1,rib);blob(b,bx+2,by-1,1,rib);b.s(bx,by,mul(rib,.7));b.s(bx,by-1,mul(rib,1.1));}
function trR(z){var best=0;for(var t=0;t<5;t++){var z0=7+t*13,z1=z0+27;if(z>=z0&&z<=z1){var r=(1.14-.19*t)*Math.pow(1-(z-z0)/(z1-z0),.85)+.06;if(r>best)best=r;}}return best;}
function drawTree(b,cx,cy){
 var G=[rgb('#16502b'),rgb('#23703b'),rgb('#37944f'),rgb('#5cb86d')];
 /* chân váy cây (vải đỏ viền trắng) */
 for(var z=0;z<5;z++)discTop(b,cx,cy,1.05-z*.02,z,function(tx,ty,d){var l=((tx-cx)+(ty-cy))/1.05;var c=rgb('#a8242c');if(d>.88&&z>=3)c=rgb('#f4f0e6');return mul(c,1.1-.3*(l*.5+.5));});
 discTop(b,cx,cy,1.0,5,function(tx,ty,d){return d>.8?rgb('#f4f0e6'):rgb('#7a1a22');});
 for(var t=0;t<5;t++){var z0=7+t*13,z1=z0+27,r0=1.14-.19*t;
  for(var z=z0;z<=z1;z++){(function(z){var k=(z-z0)/(z1-z0),rr=r0*Math.pow(1-k,.85)+.06;
   topFace(b,cx-rr*1.15,cy-rr*1.15,cx+rr*1.15,cy+rr*1.15,z,function(tx,ty){var dx=tx-cx,dy=ty-cy,d=Math.sqrt(dx*dx+dy*dy),ang=Math.atan2(dy,dx),lim=rr*(1+.1*Math.sin(ang*9+t*1.7)*(1-k*.5));if(d>lim)return 0;
    var l=(dx+dy)/Math.max(rr,.1),sh=.5+.5*Math.max(-1,Math.min(1,l)),ci=sh>.78?0:sh>.5?1:sh>.25?2:3,c=G[ci];
    var nz=hsh(Math.floor(tx*13),Math.floor(ty*13),z>>1);if(nz<.2)c=mul(c,.82);else if(nz>.9)c=mul(c,1.18);
    if(z-z0<2&&d>lim*.86&&hsh(Math.floor(tx*9),Math.floor(ty*9),t)<.35)c=rgb('#eef4fb');
    return c;});})(z);}}
 /* dây vàng + đèn quấn xoắn ốc, quả cầu, sao */
 var tw=[];
 for(var s=0;s<150;s++){var zz=13+s*.5,r=trR(zz);if(r<.1)continue;var a=s*.31,vis=Math.cos(a)+Math.sin(a);if(vis<-.5)continue;
  var x=cx+Math.cos(a)*r*1.0,y=cy+Math.sin(a)*r*1.0,sx=Math.round(PX(x,y)),sy=Math.round(PY(x,y,zz));
  b.s(sx,sy,rgb('#e8c65a'));if(s%2===0)b.s(sx+1,sy,rgb('#fff0a8'));}
 var LC=['#ffd84a','#ff5a4a','#6ac8ff','#ffb04a','#9aff7a'];
 for(var s2=0;s2<46;s2++){var z2=15+s2*1.4,r2=trR(z2);if(r2<.1)continue;var a2=s2*1.13+.7;if(Math.cos(a2)+Math.sin(a2)<-.3)continue;
  var x2=cx+Math.cos(a2)*r2,y2=cy+Math.sin(a2)*r2,px=Math.round(PX(x2,y2)),py=Math.round(PY(x2,y2,z2)),lc=rgb(LC[s2%5]);b.s(px,py,lc);b.s(px+1,py,mul(lc,.8));b.s(px,py-1,mul(lc,1.15));tw.push({x:px,y:py,c:LC[s2%5]});}
 var BC=[['#d23a3a','#ff8a80'],['#e8b64a','#fff0a8'],['#f4f0e6','#ffffff'],['#3d7ad0','#9cc4ff']];
 for(var q=0;q<22;q++){var zq=16+hsh(q,3,1)*52,rq=trR(zq);if(rq<.15)continue;var aq=hsh(q,5,2)*Math.PI*2;if(Math.cos(aq)+Math.sin(aq)<-.1)continue;
  var xq=cx+Math.cos(aq)*rq*.96,yq=cy+Math.sin(aq)*rq*.96,pq=Math.round(PX(xq,yq)),qq=Math.round(PY(xq,yq,zq)),bc=BC[q%4];
  b.s(pq,qq-1,rgb(bc[0]));b.s(pq+1,qq-1,rgb(bc[0]));b.s(pq-1,qq,rgb(bc[0]));b.s(pq,qq,rgb(bc[0]));b.s(pq+1,qq,mul(rgb(bc[0]),.8));b.s(pq,qq+1,mul(rgb(bc[0]),.7));b.s(pq+1,qq+1,mul(rgb(bc[0]),.6));b.s(pq-1,qq-1,rgb(bc[1]));b.s(pq,qq-2,rgb('#e8c65a'));}
 /* sao trên đỉnh */
 var sx0=Math.round(PX(cx,cy)),sy0=Math.round(PY(cx,cy,91)),SG=rgb('#ffd84a'),SL=rgb('#fff3a8'),SD=rgb('#d9a52a');
 for(var j=-4;j<=4;j++){var wd=Math.max(0,4-Math.abs(j)*1);for(var i=-wd;i<=wd;i++)b.s(sx0+i,sy0+j,i<0?SL:SG);}
 for(var k2=-5;k2<=5;k2++){b.s(sx0+k2,sy0-1,k2<0?SL:SG);}
 for(var j2=-6;j2<=-5;j2++)b.s(sx0,sy0+j2,SG);b.s(sx0-5,sy0+2,SD);b.s(sx0+5,sy0+2,SD);b.s(sx0-3,sy0+4,SD);b.s(sx0+3,sy0+4,SD);b.s(sx0,sy0+3,SD);
 return tw;}
var TREE_TW=[];
(function(){var cx=2.3,cy=2.5;
 var ob=mkObj('tree',1.3,1.7,3.3,3.6,95,function(b){
  drawPresent(b,1.35,2.95,.6,.5,7,rgb('#d23a3a'),rgb('#f4e6b0'));
  drawPresent(b,2.5,1.75,.5,.5,9,rgb('#2f7d5a'),rgb('#f2d06a'));
  drawTree(b,cx,cy).forEach(function(p){TREE_TW.push(p);});
  drawPresent(b,2.65,2.85,.7,.55,6,rgb('#3d6fb0'),rgb('#f4f0e6'));
  drawPresent(b,2.35,3.15,.45,.4,5,rgb('#e8b64a'),rgb('#c43b3b'));
  drawPresent(b,1.9,3.25,.4,.35,4,rgb('#c2493a'),rgb('#f4f0e6'));
 },{kind:'tree',pad:6,sx0:1.45,sy0:1.85,sx1:3.25,sy1:3.5});
 ob.twinkle=TREE_TW;LIGHTS.push({x:cx,y:cy,z:52,r:70});})();
/* ---- người tuyết ---- */
function sphere(b,cx,cy,r,c1,c2){for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){if(i*i+j*j>r*r+r*.5)continue;var l=-(i*.6+j*.8)/r,t=(l+1)/2;b.s(cx+i,cy+j,mix(c2,c1,Math.max(0,Math.min(1,t*1.15))));}}
function drawSnowmanOld(b,x0,y0){var ax=Math.round(PX(x0+.5,y0+.5)),ay=Math.round(PY(x0+.5,y0+.5,0)),W1=rgb('#f6f9ff'),W2=rgb('#a9bbd8');
 sphere(b,ax,ay-9,11,W1,W2);sphere(b,ax,ay-26,8,W1,W2);sphere(b,ax,ay-38,6,W1,W2);
 var br=rgb('#6b4426');line(b,ax-8,ay-28,ax-18,ay-35,br);line(b,ax-14,ay-32,ax-16,ay-37,br);line(b,ax+8,ay-28,ax+18,ay-35,br);line(b,ax+14,ay-32,ax+17,ay-37,br);
 b.s(ax-2,ay-39,rgb('#22222a'));b.s(ax+2,ay-39,rgb('#22222a'));b.s(ax,ay-37,rgb('#ee7a1c'));b.s(ax+1,ay-37,rgb('#ee7a1c'));b.s(ax+2,ay-36,rgb('#d65f10'));
 for(var k=0;k<4;k++)b.s(ax-3+k*2,ay-34+(k===0||k===3?-1:0),rgb('#22222a'));
 b.rect(ax-6,ay-32,13,3,rgb('#c8323a'));b.rect(ax-6,ay-32,13,1,rgb('#e4545a'));b.rect(ax+3,ay-30,3,8,rgb('#c8323a'));b.rect(ax+3,ay-30,1,8,rgb('#e4545a'));b.rect(ax+3,ay-23,3,1,rgb('#f4e6b0'));
 for(var m=0;m<3;m++){b.rect(ax-1,ay-26+m*6,2,2,rgb('#22222a'));}
 b.rect(ax-6,ay-48,13,3,rgb('#22222a'));b.rect(ax-4,ay-55,9,7,rgb('#2c2c34'));b.rect(ax-4,ay-50,9,2,rgb('#c8323a'));b.rect(ax-3,ay-55,1,5,rgb('#4a4a54'));}
/* ---- gấu tuần lộc ---- */
function drawTeddy(b,x0,y0){var ax=Math.round(PX(x0+.5,y0+.5)),ay=Math.round(PY(x0+.5,y0+.5,0)),B1=rgb('#d49a58'),B2=rgb('#8a5a2c'),F=rgb('#f0d2a0');
 sphere(b,ax,ay-6,8,B1,B2);sphere(b,ax-6,ay-1,3,B1,B2);sphere(b,ax+6,ay-1,3,B1,B2);sphere(b,ax,ay-4,4,F,mix(F,B2,.4));
 sphere(b,ax,ay-19,6,B1,B2);sphere(b,ax-5,ay-24,2,B1,B2);sphere(b,ax+5,ay-24,2,B1,B2);sphere(b,ax,ay-17,3,F,mix(F,B2,.4));
 b.s(ax-2,ay-20,rgb('#22222a'));b.s(ax+2,ay-20,rgb('#22222a'));b.s(ax,ay-18,rgb('#3a2418'));b.s(ax-1,ay-18,rgb('#3a2418'));
 var an=rgb('#6b4426'),an2=rgb('#8a5a2c');line(b,ax-4,ay-25,ax-7,ay-33,an);line(b,ax-7,ay-33,ax-10,ay-35,an);line(b,ax-6,ay-30,ax-4,ay-35,an);line(b,ax-5,ay-25,ax-8,ay-33,an2);
 line(b,ax+4,ay-25,ax+7,ay-33,an);line(b,ax+7,ay-33,ax+10,ay-35,an);line(b,ax+6,ay-30,ax+4,ay-35,an);line(b,ax+5,ay-25,ax+8,ay-33,an2);
 b.rect(ax-6,ay-14,13,2,rgb('#c8323a'));b.rect(ax-1,ay-13,3,3,rgb('#e4545a'));b.s(ax-4,ay-12,rgb('#f4e6b0'));b.s(ax+4,ay-12,rgb('#f4e6b0'));}
/* ---- đèn lồng ---- */
function drawLanternOld(b,x0,y0){var cx=x0+.5,cy=y0+.5;box(b,cx-.16,cy-.16,cx+.16,cy+.16,0,2,rgb('#2c2c34'),rgb('#202026'),rgb('#17171c'));
 box(b,cx-.13,cy-.13,cx+.13,cy+.13,2,14,rgb('#ffe9a0'),rgb('#ffcf6a'),rgb('#e0a040'),{l:function(tx,z){return(Math.abs(tx-cx)<.025||tx<cx-.11||tx>cx+.11)?rgb('#2c2c34'):0;},r:function(ty,z){return(Math.abs(ty-cy)<.025||ty<cy-.11||ty>cy+.11)?rgb('#2c2c34'):0;}});
 box(b,cx-.17,cy-.17,cx+.17,cy+.17,14,16,rgb('#2c2c34'),rgb('#202026'),rgb('#17171c'));
 var px=Math.round(PX(cx,cy)),py=Math.round(PY(cx,cy,16));b.s(px,py-3,rgb('#2c2c34'));b.s(px-1,py-2,rgb('#2c2c34'));b.s(px+1,py-2,rgb('#2c2c34'));b.s(px,py-2,rgb('#2c2c34'));
 LIGHTS.push({x:cx,y:cy,z:8,r:34});}
mkObj('snowman',1,10.3,2,11.3,66,function(b){drawSnowman(b,1,10.3);},{kind:'deco',pad:10,sx0:1.2,sy0:10.5,sx1:1.8,sy1:11.1});
mkObj('reindeer',14,9.4,15,10.4,46,function(b){drawReindeer(b,14,9.4);},{kind:'deco',pad:8,sx0:14.25,sy0:9.65,sx1:14.75,sy1:10.15});
mkObj('teddy',14,9.4,15,10.4,40,function(b){drawTeddy(b,14,9.4);},{kind:'deco',pad:10,sx0:14.2,sy0:9.6,sx1:14.8,sy1:10.2});
mkObj('lantern',6,3.2,7,4.2,24,function(b){drawLantern(b,6,3.2);},{kind:'deco',pad:6,sx0:6.3,sy0:3.5,sx1:6.7,sy1:3.9});

/* ===== KHU NGHỈ NGƠI (phần mở rộng bên phải): lò sưởi Giáng sinh, sofa, ghế bành, bàn trà ===== */
var FIREX=0,FIREY=0,TVX=0,TVY=0;
var TVHEX='020002020002020002020002020002020002020002020002020002020002020002231c18180f0d180f0d5a433957575a6a584d7e63537e6353180f0d5a43397e63536a584d7e6353d39f832f27227e63539f8d843d322a3d322a0200020200020200020200020200022f27223d322a57575a57575a57575a57575a8b73678b736757575ab59e8dc1b6b7d39f838b73677e6353231c185a43398b73676a584d8b7367d39f836a584d180f0dbd8e73bd8e735a4339020002020002180f0d180f0d0200029f8d84f5ebf3f5ebf3f5ebf3f5ebf3efdddae2d2d1efdddae2d2d1e2d2d1f5ebf3b59e8d6a584d7e6353180f0d3d322abd8e735a43396a584ddab3969f8d840200027e63536a584db87e5b020002020002020002180f0d02000257575af5ebf3efdddaf5ebf3efdddae2d2d1e2d2d1e2d2d1e2d2d1c1b6b7efdddab59e8d3d322a5a43395a43397e6353b87e5b5230237e6353bd8e73bd8e73180f0d180f0d180f0d5a43392f27225a43395a43393d322a2f27225a4339f5ebf3f5ebf3f5ebf3efdddae2d2d1e2d2d1c1b6b7e2d2d1c1b6b7e2d2d1b59e8d3d322a6a584defdddaefdddad39f8386503bdab396bd8e73b87e5b231c18231c182f2722180f0dd39f83e2d2d1dfc4b38b73679f8d845a4339c1b6b7f5ebf3f5ebf3f5ebf3efdddae2d2d1c1b6b7e2d2d1c1b6b7dfc4b3dab396bd8e738b7367dab396efdddae2d2d17e6353bd8e73dab396dab3966a584d180f0d231c185a4339bd8e73dab396dab3968b73676a584d5a4339b59e8df5ebf3f5ebf3efdddae2d2d1e2d2d1e2d2d1e2d2d1c1b6b7dab396bd8e73dab396dab396bd8e73b59e8de2d2d1efdddad39f83b87e5b8b7367a0644686503b86503b523023b87e5bd39f83d39f837e63536a584d86503b8b7367f5ebf3f5ebf3f5ebf3efdddae2d2d1e2d2d1e2d2d1e2d2d19f8d84a06446d39f839f8d849f8d84d39f83d39f83e2d2d1efdddabd8e73bd8e73b87e5ba064465230230200027e6353dab396d39f838b73676a584d7e63538b7367efdddac1b6b7b59e8dc1b6b7c1b6b7c1b6b79f8d849f8d848b7367b59e8d8b736757575a5a43399f8d84b59e8ddab396dfc4b3dfc4b3a0644686503bb87e5b231c18180f0d86503bd39f83d39f83dab396dab396dab3968b7367e2d2d1e2d2d1c1b6b7b59e8d57575a2f27223d322a3d322a57575a57575a8b73679f8d846a584d6a584d6a584d8b7367dfc4b3dfc4b3dfc4b3bd8e7386503b2f2722180f0d8b7367d39f83bd8e73bd8e73a0644686503b86503bb59e8dc1b6b757575a231c18231c1857575a8b73675a4339231c18231c182f27225a4339a06446a06446b87e5b5a43398b7367dfc4b38b7367dab396dfc4b37e6353180f0d9f8d847e635386503b86503ba06446a06446a064462f2722231c183d322a8b7367b59e8db59e8d9f8d846a584d3d322a231c18180f0d2f27223d322a5a4339a06446b87e5b5230235a4339b59e8dd39f83dfc4b3dfc4b37e635386503ba06446bd8e73a0644686503ba06446a064465a43396a584dc1b6b7c1b6b7b59e8db59e8db59e8d8b73673d322a2f27222f27223d322a3d322a231c183d322a86503b020002231c18d39f83dfc4b3b87e5bdab396dfc4b386503bdfc4b3f5ebf3efdddaa06446a06446a064465a4339180f0d8b7367c1b6b7c1b6b7c1b6b7b59e8d8b736757575a6a584d3d322a231c18231c18231c18523023a064465a4339523023d39f83dab396a06446b87e5bdab3965230237e6353dab3969f8d8486503b86503b86503b523023231c18180f0d2f2722b59e8dc1b6b7b59e8d9f8d846a584d5a43393d322a231c18180f0d5a4339a06446523023b87e5bb87e5bb87e5bdab396bd8e735a4339a06446523023231c182f272252302386503b86503b86503b523023180f0d0200020200020200028b7367dfc4b3b59e8d7e63535a43392f2722231c185a4339a064463d322a180f0d523023d39f83b87e5bb87e5bbd8e73bd8e73b87e5b',TVPIX=[];(function(){for(var i=0;i<480;i++)TVPIX.push(rgb('#'+TVHEX.substr(i*6,6)));})();
function brick(u,z,c1,c2){var row=Math.floor(z/4),uu=Math.floor(u)+(row%2)*4;return(z%4<1||uu%8===0)?c2:c1;}
function drawFireplace(b){var x0=16.7,x1=19.3,y0=0,y1=1.15,CB=rgb('#a0503e'),CM=rgb('#6a3226'),CR=rgb('#efe6d2'),W2=(x1-x0)*16,cu=W2/2;
 FIREX=Math.round(PX((x0+x1)/2,y1));FIREY=Math.round(PY((x0+x1)/2,y1,7));TVX=FIREX;TVY=Math.round(PY((x0+x1)/2,y1,51));
 box(b,x0,y0,x1,y1,0,68,CB,mul(CB,.85),mul(CB,.62),{
  l:function(tx,z){var u=(tx-x0)*16;
   if(z>=66)return mul(CR,.9);if(z>=64)return CR;
   var inO=u>=7&&u<W2-7&&z>=3&&z<26&&(z<=20||Math.abs(u-cu)<(W2/2-7)-(z-20)*2);
   if(inO){var fu=u-cu;
    if(z<7&&Math.abs(fu)<11&&z<6.5)return z<3.6?rgb('#4a2a16'):(Math.floor(u/6)%2?rgb('#7a4a26'):rgb('#5c3418'));
    var v=z-6,fh=15-Math.abs(fu)*1.15;if(v>=0&&v<fh*(.65+.35*hsh(Math.floor(u/2),1,5))){var t=v/Math.max(1,fh);return t<.3?rgb('#fff0a0'):t<.55?rgb('#ffc23a'):t<.8?rgb('#ff7a1a'):rgb('#e0341c');}
    return mix(rgb('#170b08'),rgb('#5a1e10'),Math.max(0,1-Math.abs(fu)/14)*.8);}
   if(z<3)return rgb('#cfc7b8');
   if(z>=21&&z<34){var sc=0;[[7,0],[cu-5,1],[W2-17,0]].forEach(function(q,i){if(!sc)sc=stk(u-q[0],z-16,i+q[1])||0;});if(sc)return sc;}
   if(z>=43&&z<62&&u>=cu-17&&u<cu+17){var tu=Math.floor(u-(cu-17)),tz=Math.floor(61.99-z)-1;
    if(tu<1||tu>=33||tz<1||tz>=17||false){return(tu===0||tz===0)?rgb('#3a3a42'):rgb('#16161c');}
    var ix=tu-2,iz=tz-1;if(ix>=0&&ix<30&&iz>=0&&iz<16){var c=TVPIX[iz*30+ix];if(ix===1&&iz>=0)c=c;return c;}return rgb('#16161c');}
   return brick(u,z,CB,CM);},
  r:function(ty,z){return mul(brick(ty*16,z,CB,CM),.72);}});
 box(b,x0-.12,y1-.4,x1+.12,y1+.12,34,37,CR,mul(CR,.88),mul(CR,.7));
 for(var s=0;s<=1;s+=.012){var tx=x0-.08+s*(x1-x0+.16),zz=37.6+2.2*Math.sin(s*Math.PI*3);for(var k=0;k<3;k++){var nn2=hsh(Math.floor(s*200),k,6);b.s(Math.round(PX(tx,y1+.08)),Math.round(PY(tx,y1+.08,zz))-k,nn2<.25?rgb('#1b5a2a'):nn2<.7?rgb('#2f7d3c'):rgb('#4aa24f'));}
  if(Math.floor(s*200)%12===0)b.s(Math.round(PX(tx,y1+.08)),Math.round(PY(tx,y1+.08,zz))+1,[rgb('#ffd84a'),rgb('#ff5a4a'),rgb('#6ac8ff')][Math.floor(s*200/12)%3]);}
 [x0+.1,x1-.1].forEach(function(cx,i){cyl(b,cx,y1-.15,.07,37,37+(i?10:7),rgb('#f4eee0'),rgb('#d8cfba'));var px=Math.round(PX(cx,y1-.15)),py=Math.round(PY(cx,y1-.15,37+(i?10:7)));b.s(px,py-1,rgb('#ffd84a'));b.s(px,py-2,rgb('#ff9a2a'));});}
mkObj('fireplace',16.7,0,19.3,1.15,72,function(b){drawFireplace(b);},{kind:'deco',pad:6});
LIGHTS.push({x:18,y:1.6,z:12,r:60});

/* ---- sofa nhung: 3 chỗ hướng lên TV (đối diện lò sưởi) + 2 sofa nhỏ 2 chỗ hai bên bàn trà ---- */
var LSEAT=[];
function velv(c){return[c,mul(c,.86),mul(c,.66)];}
/* sofa hướng Bắc (nhìn thấy lưng sofa): thân (đệm, tay vịn) vẽ trước nhân vật, lưng vẽ sau nhân vật */
function sofaN_body(b,x0,y0,x1,y1,n,col){var V=velv(col),aw=.35,G=rgb('#e7c35a');
 box(b,x0,y0,x1,y1,0,8,mul(col,.9),mul(col,.78),mul(col,.62),{l:function(tx,z){return z<2?G:0;}});
 var cw=(x1-x0-aw*2)/n;for(var i=0;i<n;i++){var xa=x0+aw+i*cw;box(b,xa+.01,y0,xa+cw-.01,y1,8,13,mul(col,1.1),mul(col,.92),mul(col,.72),{t:function(tx,ty){var d=Math.min(tx-xa,xa+cw-tx,ty-y0);return d<.06?mul(col,.86):0;}});}
 box(b,x0,y0,x0+aw,y1,8,22,V[0],V[1],V[2]);box(b,x1-aw,y0,x1,y1,8,22,V[0],V[1],V[2]);}
function sofaN_back(b,x0,y0,x1,y1,col){var V=velv(col),aw=.35,G=rgb('#e7c35a');
 box(b,x0,y0,x1,y1,0,8,mul(col,.9),mul(col,.78),mul(col,.62),{l:function(tx,z){return z<2?G:0;}});
 box(b,x0+aw,y0,x1-aw,y1,8,27,V[0],V[1],V[2],{l:function(tx,z){var u=Math.floor((tx-x0)*16);if(z>=13&&u%6===3&&z%6===3)return mul(col,.55);if(z>=26)return G;return 0;}});
 box(b,x0,y0,x0+aw,y1,8,22,V[0],V[1],V[2]);box(b,x1-aw,y0,x1,y1,8,22,V[0],V[1],V[2]);
 [[x0+aw+.1,rgb('#2f7d4e')],[x1-aw-.45,rgb('#f4eee0')]].forEach(function(q){box(b,q[0],y0+.02,q[0]+.34,y0+.2,13,24,q[1],mul(q[1],.82),mul(q[1],.64));});}
/* sofa nhỏ hướng Đông/Tây (nhìn thấy mặt bên / mặt đệm); dir 'E': lưng phía tây, 'W': lưng phía đông */
function sofaS_body(b,x0,y0,x1,y1,n,col,dir){var V=velv(col),aw=.3,bd=.3,G=rgb('#e7c35a'),sx0=dir==='E'?x0+bd:x0,sx1=dir==='E'?x1:x1-bd;
 box(b,x0,y0,x1,y1,0,8,mul(col,.9),mul(col,.78),mul(col,.62),{l:function(tx,z){return z<2?G:0;}});
 if(dir==='E')box(b,x0,y0,x0+bd,y1,8,26,V[0],V[1],V[2],{r:function(ty,z){return z>=25?G:0;}});
 var cl=(y1-y0-aw*2)/n;for(var i=0;i<n;i++){var ya=y0+aw+i*cl;box(b,sx0,ya+.01,sx1,ya+cl-.01,8,13,mul(col,1.1),mul(col,.92),mul(col,.72),{t:function(tx,ty){var d=Math.min(ty-ya,ya+cl-ty,dir==='E'?sx1-tx:tx-sx0);return d<.06?mul(col,.86):0;}});}
 box(b,x0,y0,x1,y0+aw,8,20,V[0],V[1],V[2]);
 if(dir==='E'){box(b,x0+bd,y0+aw+.02,x0+bd+.22,y0+aw+.3,13,22,rgb('#f4eee0'),rgb('#d8cfba'),rgb('#bdb49c'));}}
function sofaS_arm(b,x0,y0,x1,y1,col,dir){var V=velv(col),aw=.3;box(b,x0,y1-aw,x1,y1,8,20,V[0],V[1],V[2],{r:function(ty,z){return z>=19?rgb('#e7c35a'):0;}});}
function sofaW_back(b,x0,y0,x1,y1,col){var V=velv(col),G=rgb('#e7c35a');box(b,x0,y0,x1,y1,0,8,mul(col,.9),mul(col,.78),mul(col,.62),{r:function(ty,z){return z<2?G:0;}});
 box(b,x0,y0,x1,y1,8,26,V[0],V[1],V[2],{r:function(ty,z){var u=Math.floor((ty-y0)*16);if(z>=13&&u%5===2&&z%6===3)return mul(col,.55);if(z>=25)return G;return 0;}});}
function addLS(i,ax,ay,cx,cy,dir,zz,ob){LSEAT.push({cx:cx,cy:cy,ax:ax,ay:ay,dir:dir,zz:zz,ob:ob});}
var GREEN=rgb('#2f6b47'),REDV=rgb('#b02a35');
var oSN=mkObj('sofaN',16.6,4.9,19.4,5.5,30,function(b){sofaN_body(b,16.6,4.9,19.4,5.5,3,REDV);},{kind:'sofa',pad:4,sx0:16.6,sy0:4.9,sx1:19.4,sy1:5.9});
var oSNb=mkObj('sofaNb',16.6,5.5,19.4,5.9,34,function(b){sofaN_back(b,16.6,5.5,19.4,5.9,REDV);},{kind:'sofa',pad:4,solid:false});
[17.3,18.0,18.7].forEach(function(x){addLS(0,x,6.5,x,5.2,'ne',15,oSN);});
var oSL=mkObj('sofaL',16.0,2.3,16.85,4.2,32,function(b){sofaS_body(b,16.0,2.3,16.85,4.2,2,GREEN,'E');},{kind:'sofa',pad:4,sx0:16.0,sy0:2.3,sx1:16.85,sy1:4.2});
mkObj('sofaLa',16.0,3.9,16.85,4.2,24,function(b){sofaS_arm(b,16.0,3.9,16.85,4.2,GREEN,'E');},{kind:'sofa',pad:3,solid:false});
[2.925,3.575].forEach(function(y){addLS(1,17.22,y,16.58,y,'se',11,oSL);});
var oSR=mkObj('sofaR',19.15,2.3,19.7,4.2,24,function(b){sofaS_body(b,19.15,2.3,19.7,4.2,2,GREEN,'W');},{kind:'sofa',pad:4,sx0:19.15,sy0:2.3,sx1:20.0,sy1:4.2});
mkObj('sofaRb',19.7,2.3,20.0,4.2,34,function(b){sofaW_back(b,19.7,2.3,20.0,4.2,GREEN);},{kind:'sofa',pad:4,solid:false});
mkObj('sofaRa',19.15,3.9,19.7,4.2,24,function(b){sofaS_arm(b,19.15,3.9,19.7,4.2,GREEN,'W');},{kind:'sofa',pad:3,solid:false});
[2.925,3.575].forEach(function(y){addLS(2,18.78,y,19.43,y,'nw',11,oSR);});
LSEAT.length=0;LSEAT.forEach(function(q){SEATS.push({i:SEATS.length,cx:q.cx,cy:q.cy,ax:q.ax,ay:q.ay,desk:-1,dir:q.dir,zz:q.zz,chair:q.ob,who:null});});

function drawCoffee(b,x0,y0,x1,y1){var W3=rgb('#8a5a33');[[x0+.08,y1-.08],[x1-.08,y1-.08],[x0+.08,y0+.08],[x1-.08,y0+.08]].forEach(function(p){vline(b,p[0],p[1],0,9,mul(W3,.7));vline(b,p[0]+.04,p[1],0,9,W3);});
 box(b,x0,y0,x1,y1,9,12,rgb('#b57d48'),mul(W3,1.05),mul(W3,.8),{t:function(tx,ty){var d=Math.min(tx-x0,x1-tx,ty-y0,y1-ty);return d<.07?mul(rgb('#b57d48'),1.12):(Math.floor((tx-x0)*8)%2?mul(rgb('#b57d48'),.94):0);}});
 [[x0+.2,y0+.25],[x0+.4,y0+.5]].forEach(function(p){cyl(b,p[0],p[1],.07,12,16,rgb('#f4eee0'),rgb('#d8cfba'));discTop(b,p[0],p[1],.05,16,function(){return rgb('#6b3e22');});var px=Math.round(PX(p[0],p[1])),py=Math.round(PY(p[0],p[1],16));b.s(px-1,py+1,rgb('#c8323a'));b.s(px,py-2,rgb('#ffffff'));});
 var cx=x1-.22,cy=y0+.3;cyl(b,cx,cy,.15,12,13,rgb('#f4eee0'),rgb('#d8cfba'));[[0,0],[-2,1],[2,1],[1,-1]].forEach(function(q,i){var px=Math.round(PX(cx,cy))+q[0],py=Math.round(PY(cx,cy,13))+q[1];blob(b,px,py,1,i%2?rgb('#c9873c'):rgb('#a8662a'));b.s(px,py-1,rgb('#e8b060'));});
 var kx=x1-.2,ky=y1-.2;cyl(b,kx,ky,.06,12,18,rgb('#c8323a'),rgb('#a82430'));var qx=Math.round(PX(kx,ky)),qy=Math.round(PY(kx,ky,18));b.s(qx,qy-1,rgb('#ffd84a'));b.s(qx,qy-2,rgb('#ff9a2a'));LIGHTS.push({x:kx,y:ky,z:20,r:22});}
mkObj('coffee',17.6,2.8,18.4,3.6,22,function(b){drawCoffee(b,17.6,2.8,18.4,3.6);},{kind:'table',pad:4});
mkObj('lamp3',15.0,4.6,16.0,5.6,56,function(b){drawFloorLamp(b,15.0,4.6);},{kind:'lamp',sx0:15.3,sy0:4.9,sx1:15.7,sy1:5.3});
mkObj('plantL1',16,9,17,10,42,function(b){drawPoinsettia(b,16,9,21);},{kind:'plant',pad:14,sx0:16.15,sy0:9.15,sx1:16.85,sy1:9.85});
mkObj('plantL2',19,10,20,11,42,function(b){drawPlant(b,19,10,22,2);},{kind:'plant',pad:14,sx0:19.15,sy0:10.15,sx1:19.85,sy1:10.85});
mkObj('gifts2',16.1,1.35,17.0,2.2,24,function(b){drawSack(b);},{kind:'deco',pad:6,solid:false});

/* ===== SÀN DIỄN THỜI TRANG ĐỈNH NÚI: bục tròn thảm đỏ + phông nhung + bảng điểm danh (góc trước-phải khu nghỉ) ===== */
var STG={cx:16.65,cy:12.0,R:.85,top:8,bx0:17.85,bx1:19.0,by:12.5,bz0:5,bz1:37,hit:null,pod:null,bnr:null,board:null};
/* chữ pixel 3x5 (M, N rộng hơn): dùng cho biển hiệu vẽ tĩnh và bảng điểm danh vẽ động */
var PF={A:['010','101','111','101','101'],C:['011','100','100','100','011'],D:['110','101','101','101','110'],E:['111','100','110','100','111'],H:['101','101','111','101','101'],I:['111','010','010','010','111'],K:['101','101','110','101','101'],M:['10001','11011','10101','10001','10001'],N:['1001','1101','1011','1001','1001'],S:['011','100','010','001','110'],Y:['101','101','010','010','010'],'-':['000','000','111','000','000'],'/':['001','001','010','100','100'],
 '0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','001','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],' ':['00','00','00','00','00']};
function pfWidth(s){var w=0;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];w+=g[0].length+(i<s.length-1?1:0);}return w;}
/* put(u,v,c): u sang phải, v xuống dưới (v=0 là hàng trên cùng của chữ) */
function pfDraw(put,u,v,s,c){var x=u;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];for(var r=0;r<5;r++)for(var q=0;q<g[r].length;q++)if(g[r][q]==='1')put(x+q,v+r,c);x+=g[0].length+1;}}
/* đặt 1 điểm lên mặt đứng ty=Y (mặt nhìn thấy bên trái màn hình): u tính theo px từ x0, z độ cao */
function fpt(b,Y,x0,u,z,c){b.s(Math.round(PX(x0+u/16,Y)),Math.round(PY(x0+u/16,Y,z))-1,c);}
function fpos(Y,x0,u,z){return[Math.round(PX(x0+u/16,Y)),Math.round(PY(x0+u/16,Y,z))-1];}
var SG=rgb('#e7c35a'),SGD=rgb('#b8892a'),SGL=rgb('#fff0a8'),SR=rgb('#a8242c'),SRD=rgb('#6e1620'),SGR=rgb('#1f5a38'),SGRD=rgb('#143e27'),SW=rgb('#f4f0e6');

/* ---- phông nền sau sân khấu: nhung xanh, rèm đỏ hai bên, vòm vàng có ánh sáng ấm, biển "MY SKIN", bông tuyết ---- */
function drawStageBack(b){var x0=15.35,x1=18.95,y0=10.9,y1=11.12,W2=Math.round((x1-x0)*16),cu=W2/2;
 box(b,x0,y0,x1,y1,0,48,mul(SGR,1.1),SGR,mul(SGR,.6),{
  l:function(tx,z){var u=(tx-x0)*16,dx=u-cu;
   if(z<2)return SGD;if(z<3.4)return SG;
   if(z>=44)return(Math.floor(u)%4<2&&z<46)?SG:(z>=45?SG:SGD);               // diềm vàng trên cùng
   if(z>=42){var sc=(Math.floor(u/3)%2)?1.6:.4;return(z-42<sc+.6)?SR:SRD;}    // tua rua đỏ
   // rèm đỏ hai bên có nếp gấp
   if(u<8.5||u>W2-8.5){var e=u<8.5?u:W2-u,f=(Math.floor(u)%3===0);if(e<1.2)return SG;if(z>=17&&z<19&&e>1.2&&e<7.5)return SG;return f?SRD:(Math.floor(u)%3===1?mul(SR,1.15):SR);}
   // vòm sáng
   var ac=19,ar=12.5,ad=Math.sqrt(dx*dx+(z>=ac?(z-ac)*(z-ac):0));
   if(Math.abs(dx)<ar+2&&(z<ac||ad<=ar+2)){
    if(ad>ar+.2&&ad<=ar+2.1)return(Math.abs(Math.floor(ad*2))%2?SG:SGL);       // viền vòm vàng
    if(ad<=ar){var t=Math.min(1,ad/ar);var c=mix(rgb('#ffe9a8'),rgb('#e0a642'),t*.85);if(z<6)c=mul(c,.82+z*.03);return((Math.floor(u)+Math.floor(z))%2&&t>.4)?mul(c,.95):c;}}
   // nhung xanh có sọc nhẹ
   return(Math.floor(u)%4===0)?mul(SGR,.86):((Math.floor(u)+Math.floor(z/5))%7===0?mul(SGR,1.2):SGR);},
  r:function(ty,z){return z<3?SGD:(z>=44?SG:SGRD);}});
 // biển "MY SKIN"
 var pu=cu-20,pw=40,pz0=33,pz1=43,Y=y1;
 for(var q=0;q<pw;q++)for(var z=pz0;z<pz1;z++){var edge=(q<1||q>=pw-1||z===pz0||z===pz1-1);fpt(b,Y,x0,pu+q,z,edge?SG:(z===pz1-2||z===pz0+1?SRD:SR));}
 [pu+1,pu+pw-2].forEach(function(uu){fpt(b,Y,x0,uu,pz0+1,SGL);fpt(b,Y,x0,uu,pz1-2,SGL);});
 pfDraw(function(u,v,c){fpt(b,Y,x0,pu+Math.round((pw-pfWidth('MY SKIN'))/2)+u,pz1-3-v,c);fpt(b,Y,x0,pu+Math.round((pw-pfWidth('MY SKIN'))/2)+u,pz1-3-v-0,c);},0,0,'MY SKIN',SGL);
 // bông tuyết trên đỉnh vòm
 var sx=Math.round(PX(x0+cu/16,Y)),sy=Math.round(PY(x0+cu/16,Y,45))-1;
 [[0,0],[0,-1],[0,1],[0,-2],[0,2],[1,0],[-1,0],[2,0],[-2,0],[1,-1],[-1,-1],[1,1],[-1,1]].forEach(function(p){b.s(sx+p[0],sy-6+p[1],SW);});b.s(sx,sy-6,rgb('#bfe3ff'));
 b.s(sx-1,sy-9,SW);b.s(sx+1,sy-9,SW);b.s(sx,sy-9,rgb('#bfe3ff'));
 // dây đèn dọc viền vòm
 for(var a=0;a<=12;a++){var ang=Math.PI*a/12,ux=cu-Math.cos(ang)*(14.5),zz=19+Math.sin(ang)*14.5;fpt(b,Y,x0,Math.round(ux),Math.round(zz),a%3===0?rgb('#ff5a4a'):(a%3===1?rgb('#ffe66a'):rgb('#7ad0ff')));}
 // đèn ven chân phông
 LIGHTS.push({x:17.1,y:11.4,z:26,r:50});}

/* ---- cây thông mini có đèn, đặt hai bên phông ---- */
function drawMiniTree(b,cx,cy,H0,seed){
 cyl(b,cx,cy,.26,0,6,rgb('#d9a93e'),rgb('#a9742a'));discTop(b,cx,cy,.22,6,function(tx,ty,d){return d>.78?rgb('#f0cf72'):rgb('#5a3a22');});
 var G=[rgb('#16502b'),rgb('#23703b'),rgb('#37944f'),rgb('#5cb86d')],T=3;
 for(var t=0;t<T;t++){var z0=6+t*(H0-8)/T*.8,z1=z0+(H0-8)/T*1.55,r0=.62-.14*t;
  for(var z=Math.round(z0);z<=Math.round(z1);z++){(function(z){var k=(z-z0)/(z1-z0),rr=r0*Math.pow(1-k,.85)+.04;
   discTop(b,cx,cy,rr,z,function(tx,ty,d){var l=((tx-cx)+(ty-cy))/Math.max(.2,rr),n=hsh(Math.floor(tx*16),Math.floor(ty*16),z);var c=G[Math.max(0,Math.min(3,1+Math.floor((1-l)*1.2+n*1.2-.6)))];if(d>.78&&n>.55)c=G[3];return c;});})(z);}}
 var top=6+(T-1)*(H0-8)/T*.8+(H0-8)/T*1.55,tx0=Math.round(PX(cx,cy)),ty0=Math.round(PY(cx,cy,top));
 [[0,-1],[-1,-2],[1,-2],[0,-2],[0,-3]].forEach(function(p){b.s(tx0+p[0],ty0+p[1],rgb('#ffd84a'));});b.s(tx0,ty0-2,rgb('#fff6b0'));
 var OC=[rgb('#ff4a4a'),rgb('#ffd84a'),rgb('#5ac8ff'),rgb('#ff9ad0')];
 for(var i=0;i<9;i++){var an=i*2.4+seed,zz=9+i*((H0-16)/9)+hsh(i,seed,3)*3,rr=trMini(zz,H0)*.9;var qx=cx+Math.cos(an)*rr*.55,qy=cy+Math.sin(an)*rr*.55;if(Math.cos(an)+Math.sin(an)>-.2)b.s(Math.round(PX(qx+.12,qy+.12)),Math.round(PY(qx+.12,qy+.12,zz))-1,OC[i%4]);}}
function trMini(z,H0){var best=0,T=3;for(var t=0;t<T;t++){var z0=6+t*(H0-8)/T*.8,z1=z0+(H0-8)/T*1.55;if(z>=z0&&z<=z1){var r=(.62-.14*t)*Math.pow(1-(z-z0)/(z1-z0),.85)+.04;if(r>best)best=r;}}return best;}

/* ---- cột chắn mạ vàng + dây nhung đỏ ---- */
function drawStanchion(b,x,y){cyl(b,x,y,.12,0,2,SGD,SG);cyl(b,x,y,.045,2,19,SG,mul(SG,.95));cyl(b,x,y,.09,19,22,SGL,SG);var px=Math.round(PX(x,y)),py=Math.round(PY(x,y,22));b.s(px,py-1,SGL);b.s(px,py-2,SG);}
function drawRope(b,x0,y0,x1,y1,z,sag){var n=36;for(var i=0;i<=n;i++){var t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,zz=z-Math.sin(t*Math.PI)*sag;var px=Math.round(PX(x,y)),py=Math.round(PY(x,y,zz))-1;b.s(px,py,SR);b.s(px,py+1,SRD);b.s(px,py-1,mul(SR,1.2));}}

/* ---- bục tròn: thảm đỏ viền vàng, hai tầng, bóng đèn quanh chân ---- */
function drawStageMain(b){var x0=15.35,x1=18.95,y0=11.12,y1=12.95;
 box(b,x0,y0,x1,y1,0,1,SR,SRD,mul(SRD,.8),{t:function(tx,ty){var d=Math.min(tx-x0,x1-tx,ty-y0,y1-ty);
   if(d<.07)return SGD;if(d<.14)return SG;if(d<.2)return SRD;if(d<.27)return mul(SR,1.12);
   var u=Math.floor(tx*16),v=Math.floor(ty*16);return((u+v)%8===0&&hsh(u,v,9)>.35)?mul(SR,1.22):SR;},l:function(tx,z){return z<.6?SG:SGD;},r:function(ty,z){return z<.6?SG:SGD;}});
 // bục 2 tầng
 var cx=STG.cx,cy=STG.cy,R=STG.R;
 for(var z=1;z<4;z++)discTop(b,cx,cy,R+.1,z,function(tx,ty,d){var l=((tx-cx)+(ty-cy))/(R+.1);var c=(z===1||z===3)?SG:SRD;return mul(c,1.12-.3*(l*.5+.5));});
 for(var z2=4;z2<STG.top;z2++)discTop(b,cx,cy,R-.1,z2,function(tx,ty,d){var l=((tx-cx)+(ty-cy))/(R-.1);var c=(z2===4||z2===STG.top-1)?SGL:rgb('#c43a42');if(z2>4&&z2<STG.top-1&&Math.floor(Math.atan2(ty-cy,tx-cx)*7)%2===0)c=rgb('#a8242c');return mul(c,1.1-.32*(l*.5+.5));});
 discTop(b,cx,cy,R-.1,STG.top,function(tx,ty,d){if(d>.88)return SGL;if(d>.8)return SG;if(d>.72)return SRD;if(d>.64)return rgb('#d6454d');return mix(rgb('#b02a35'),rgb('#e2565c'),(1-d)*.7);});
 // bóng đèn viền tầng dưới
 for(var i=0;i<14;i++){var an=i*Math.PI*2/14,qx=cx+Math.cos(an)*(R+.1),qy=cy+Math.sin(an)*(R+.1);if(Math.cos(an)+Math.sin(an)<-.35)continue;var px=Math.round(PX(qx,qy)),py=Math.round(PY(qx,qy,2))-1;b.s(px,py,rgb('#fff4b0'));b.s(px,py+1,rgb('#ffc23a'));}
 // quà dưới chân bục + quà phía trước bên trái
 drawPresent(b,15.5,12.2,.5,.42,8,rgb('#c8323a'),rgb('#f4e6b0'));drawPresent(b,15.95,12.45,.4,.34,6,rgb('#2f7d5a'),rgb('#f2d06a'));drawPresent(b,15.55,12.62,.36,.3,5,rgb('#3d6fb0'),rgb('#f4f0e6'));
 drawPresent(b,17.95,11.35,.42,.38,7,rgb('#7d4f9e'),rgb('#ffe27a'));
 // cột chắn + dây
 drawStanchion(b,15.4,12.9);drawStanchion(b,17.4,12.9);drawStanchion(b,15.4,11.3);
 drawRope(b,15.4,12.9,17.4,12.9,18,3);drawRope(b,15.4,12.9,15.4,11.3,18,3);
 LIGHTS.push({x:STG.cx,y:STG.cy,z:10,r:42});}

/* ---- bảng điểm danh: 2 trụ gỗ, bảng xanh viền vàng, mái đỏ + sao; nội dung động vẽ ở site_main ---- */
function drawBoard(b){var x0=STG.bx0,x1=STG.bx1,y=STG.by,y1=y+.14,z0=STG.bz0,z1=STG.bz1;
 [x0+.08,x1-.18].forEach(function(px){box(b,px,y,px+.1,y1,0,z0+3,rgb('#8a5a33'),rgb('#6b4426'),rgb('#4f321c'));});
 box(b,x0,y,x1,y1,z0,z1,rgb('#c98a52'),rgb('#7a4a26'),rgb('#5c3418'),{l:function(tx,z){var u=(tx-x0)*16,W2=(x1-x0)*16;
  if(z>=z1-3){return(z>=z1-1)?SGL:SR;}                                                       // mũ đỏ
  if(u<1.3||u>W2-1.3||z<z0+1.3)return SG;                                                    // viền vàng
  if(z>=z1-3.6)return SGD;
  return mix(rgb('#1b5a36'),rgb('#2a7a4a'),((Math.floor(u)+Math.floor(z))%2)*.25);}});
 var sx=Math.round(PX((x0+x1)/2,y1)),sy=Math.round(PY((x0+x1)/2,y1,z1))-1;
 [[0,-1],[0,-2],[-1,-2],[1,-2],[0,-3],[0,-4]].forEach(function(p){b.s(sx+p[0],sy+p[1],SG);});b.s(sx,sy-2,SGL);
 // chữ "DAY" cố định ở đầu bảng
 var W3=Math.round((x1-x0)*16);}

mkObj('stageBack',15.35,10.9,18.95,11.4,56,function(b){drawStageBack(b);},{kind:'deco',pad:6,solid:false});
mkObj('stageTreeL',15.45,11.15,16.05,11.75,52,function(b){drawMiniTree(b,15.75,11.45,44,.4);},{kind:'deco',pad:6,solid:false});
mkObj('stageTreeR',18.3,11.0,18.9,11.6,52,function(b){drawMiniTree(b,18.6,11.3,44,2.1);},{kind:'deco',pad:6,solid:false});
mkObj('stage',15.35,11.75,18.95,12.95,26,function(b){drawStageMain(b);},{kind:'deco',pad:8,solid:false});
mkObj('stageBoard',STG.bx0,STG.by,STG.bx1,STG.by+.14,44,function(b){drawBoard(b);},{kind:'deco',pad:6,solid:false});
/* va chạm: phông, bục, bảng, hai cây — thảm phía trước vẫn đi được */
STG.R=-1;
/* ===== TỦ THÀNH TÍCH TUẦN: đặt vuông góc với tường phải (y=0), màn hình quay về phía +x; bấm vào để xem thành tích tuần ===== */
PF.W=['10001','10001','10101','11011','10001'];PF.L=['100','100','100','100','111'];PF.T=['111','010','010','010','010'];PF.X=['101','101','010','101','101'];PF.P=['110','101','110','100','100'];
var ACB={x0:3.4,x1:11.9,y0:0,y1:.9,zt:54,s0:3.6,s1:11.7,sz0:10,sz1:50};
var ACS=(function(){var W2=Math.round((ACB.s1-ACB.s0)*16),H2=ACB.sz1-ACB.sz0,a=new Array(W2*H2);function put(u,v,c){u=Math.round(u);v=Math.round(v);if(u>=0&&v>=0&&u<W2&&v<H2)a[v*W2+u]=c;}
 var NV=rgb('#1b2550'),NV2=rgb('#26346a'),GD=rgb('#f0c84a'),GL=rgb('#fff1c4'),GD2=rgb('#b8892a'),u,v;
 for(v=0;v<H2;v++)for(u=0;u<W2;u++)put(u,v,(u<1||u>=W2-1||v<1||v>=H2-1)?GD:((u+v)%7===0?NV2:NV));
 pfDraw(put,Math.round((W2-pfWidth('WEEKLY'))/2),3,'WEEKLY',GD);
 for(u=3;u<W2-3;u++)put(u,9,GD2);
 for(v=11;v<=H2-4;v++)for(u=3;u<=16;u++)put(u,v,(u===3||u===16||v===11||v===H2-4)?GD:rgb('#3b5ba8'));
 [[7,14,6,2,'#5a341c'],[6,15,1,4,'#5a341c'],[13,15,1,4,'#5a341c'],[7,16,6,4,'#f2c9a0'],[8,17,1,1,'#1b1b1b'],[11,17,1,1,'#1b1b1b'],[6,20,8,2,'#c8323a'],[5,22,10,7,'#e9e1d2'],[9,22,2,7,'#c8323a']].forEach(function(q){for(var j=0;j<q[3];j++)for(var i=0;i<q[2];i++)put(q[0]+i,q[1]+j,rgb(q[4]));});
 [[11,'TIME'],[21,'XP']].forEach(function(r){for(var vv=r[0];vv<r[0]+9;vv++)for(var uu=19;uu<W2-3;uu++)put(uu,vv,(uu===19||uu===W2-4||vv===r[0]||vv===r[0]+8)?GD2:NV2);pfDraw(put,21,r[0]+1,r[1],GL);for(var bx=21;bx<W2-6;bx++)put(bx,r[0]+7,GD);});
 return{W:W2,H:H2,a:a};})();
function drawAchCab(b){var B=ACB,x0=B.x0,x1=B.x1,y0=B.y0,y1=B.y1,zt=B.zt,WD=rgb('#7a4423'),WD2=rgb('#5e321a'),WT=rgb('#9a5a33'),GD=rgb('#e7c35a'),DK=rgb('#3e200e');
 box(b,x0,y0,x1,y1,0,zt,WT,WD2,WD,{
  r:function(ty,z){if(z>=B.sz0-2&&z<B.sz1+2&&ty>=B.s0-.12&&ty<B.s1+.12){if(z>=B.sz0&&z<B.sz1&&ty>=B.s0&&ty<B.s1){var u=Math.floor((B.s1-ty)*16),v=Math.floor(B.sz1-.001-z),c=ACS.a[v*ACS.W+u];if(c)return c;}return GD;}
   if(z<12){if(z<2)return DK;var f=(ty-y0)/(y1-y0)*3,fi=f-Math.floor(f);if(fi<.03||fi>.97)return DK;if(Math.abs(fi-.5)<.05&&Math.abs(z-7)<1)return GD;return mul(WD,.92);}
   if(z>zt-3)return GD;return 0;},
  l:function(tx,z){return(z>zt-3||z<2)?GD:0;}});
 [[42,GD],[30,rgb('#c9ced6')],[18,rgb('#d08a4a')]].forEach(function(q){var p=fpos(y1,x0,(x1-x0)*8,q[0]),px=p[0],py=p[1];b.s(px-1,py-4,rgb('#c8323a'));b.s(px+1,py-4,rgb('#c8323a'));b.s(px,py-3,rgb('#c8323a'));blob(b,px,py,2,q[1]);b.s(px,py,mul(q[1],.7));});
 var tx=(x0+x1)/2,ty1=y1-.45;
 cyl(b,tx,ty1,.16,zt,zt+3,rgb('#8a5a1e'),rgb('#6e4416'));cyl(b,tx,ty1,.05,zt+3,zt+7,GD,mul(GD,.85));cyl(b,tx,ty1,.14,zt+7,zt+14,rgb('#ffe27a'),GD);
 var cpx=Math.round(PX(tx,ty1)),cpy=Math.round(PY(tx,ty1,zt+12));b.s(cpx-4,cpy,GD);b.s(cpx-5,cpy-1,GD);b.s(cpx+4,cpy,GD);b.s(cpx+5,cpy-1,GD);b.s(cpx,cpy-3,rgb('#fff1c4'));
 [rgb('#3f8f4f'),rgb('#c8323a'),rgb('#2e6ba8'),rgb('#7b4ba8')].forEach(function(c,i){box(b,x0+.15,1.5+i*.13,x1-.15,1.5+i*.13+.11,zt,zt+7+(i%2)*2,c,mul(c,.82),mul(c,.64));});
 box(b,tx-.14,.45,tx+.14,.73,zt,zt+2,rgb('#3a2414'),rgb('#2a1a0e'),rgb('#1e120a'));box(b,tx-.12,.47,tx+.12,.71,zt+2,zt+10,rgb('#fff0a8'),rgb('#f0c868'),rgb('#d4a244'));
 LIGHTS.push({x:tx,y:.6,z:zt+6,r:26});LIGHTS.push({x:x1+.3,y:(B.s0+B.s1)/2,z:31,r:48});}
var ACS2=(function(){var W2=Math.round((ACB.s1-ACB.s0)*16),H2=ACB.sz1-ACB.sz0,a=new Array(W2*H2);function put(u,v,c){u=Math.round(u);v=Math.round(v);if(u>=0&&v>=0&&u<W2&&v<H2)a[v*W2+u]=c;}
 var NV=rgb('#1b2550'),NV2=rgb('#26346a'),GD=rgb('#f0c84a'),GL=rgb('#fff1c4'),GD2=rgb('#b8892a'),BL=rgb('#3b5ba8'),u,v;
 for(v=0;v<H2;v++)for(u=0;u<W2;u++)put(u,v,(u<1||u>=W2-1||v<1||v>=H2-1)?GD:((u+v)%7===0?NV2:NV));
 pfDraw(put,Math.round((W2-pfWidth('WEEKLY'))/2),2,'WEEKLY',GD);
 for(u=3;u<W2-3;u++)put(u,7,GD2);
 for(v=10;v<=H2-3;v++)for(u=3;u<=28;u++)put(u,v,(u===3||u===28||v===10||v===H2-3)?GD:BL);
 [[10,21],[24,H2-3]].forEach(function(r){for(var vv=r[0];vv<=r[1];vv++)for(var uu=31;uu<W2-3;uu++)put(uu,vv,(uu===31||uu===W2-4||vv===r[0]||vv===r[1])?GD2:NV2);});pfDraw(put,33,26,'TIME',GL);
 return{W:W2,H:H2,a:a};})();
function drawAchCab2(b){var B=ACB,x0=B.x0,x1=B.x1,y0=B.y0,y1=B.y1,zt=B.zt,WD=rgb('#7a4423'),WD2=rgb('#5e321a'),WT=rgb('#9a5a33'),GD=rgb('#e7c35a'),DK=rgb('#3e200e');
 box(b,x0,y0,x1,y1,0,zt,WT,WD2,WD,{
  l:function(tx,z){var u0=B.s0,u1=B.s1;
   if(z>=B.sz0-2&&z<B.sz1+2&&tx>=u0-.12&&tx<u1+.12){if(z>=B.sz0&&z<B.sz1&&tx>=u0&&tx<u1){var u=Math.floor((tx-u0)*16),v=Math.floor(B.sz1-.001-z),c=ACS2.a[v*ACS2.W+u];if(c)return c;}return GD;}
   if(z<8){if(z<2)return DK;var f=(tx-x0)/(x1-x0)*5,fi=f-Math.floor(f);if(fi<.03||fi>.97)return DK;if(Math.abs(fi-.5)<.05&&Math.abs(z-4)<1)return GD;return mul(WD,.92);}
   if(z>zt-3)return GD;return 0;},
  r:function(ty,z){return(z>zt-3||z<2)?GD:0;}});
 var cx=(x0+x1)/2,cy=.45;
 cyl(b,cx,cy,.16,zt,zt+3,rgb('#8a5a1e'),rgb('#6e4416'));cyl(b,cx,cy,.05,zt+3,zt+7,GD,mul(GD,.85));cyl(b,cx,cy,.14,zt+7,zt+14,rgb('#ffe27a'),GD);
 [[x0+.5,rgb('#3f8f4f'),6],[x0+.85,rgb('#c8323a'),8],[x0+1.2,rgb('#2e6ba8'),7]].forEach(function(q){box(b,q[0],.2,q[0]+.3,.62,zt,zt+q[2],q[1],mul(q[1],.82),mul(q[1],.64));});
 box(b,x1-.8,.3,x1-.5,.6,zt,zt+2,rgb('#3a2414'),rgb('#2a1a0e'),rgb('#1e120a'));box(b,x1-.78,.32,x1-.52,.58,zt+2,zt+10,rgb('#fff0a8'),rgb('#f0c868'),rgb('#d4a244'));
 LIGHTS.push({x:x1-.65,y:.45,z:zt+6,r:26});LIGHTS.push({x:cx,y:y1+.3,z:30,r:70});}
mkObj('achCab',ACB.x0,ACB.y0,ACB.x1,ACB.y1,ACB.zt+16,function(b){drawAchCab2(b);},{kind:'deco',pad:6});
/* toạ độ màn hình dùng cho vẽ động + vùng bấm */
STG.pod=[Math.round(PX(STG.cx,STG.cy)),Math.round(PY(STG.cx,STG.cy,STG.top))];
(function(){var p0=fpos(STG.by+.14,STG.bx0,0,STG.bz0),p1=fpos(STG.by+.14,STG.bx0,(STG.bx1-STG.bx0)*16,STG.bz1);STG.board={x0:p0[0],y0:p1[1]-2,x1:p1[0],y1:p0[1]+(STG.bx1-STG.bx0)*8+2,u0:0,W:Math.round((STG.bx1-STG.bx0)*16)};})();
STG.bnr=(function(){var cu=Math.round((18.95-15.35)*16/2),a=fpos(11.12,15.35,cu-20,33),b2=fpos(11.12,15.35,cu+20,43);return{x0:a[0],y0:b2[1]-1,x1:b2[0],y1:a[1]+1};})();

/* sắp xếp thứ tự vẽ tĩnh (topological theo quan hệ trước/sau trên AABB) */
(function(){var n=OBJS.length,adj=[],ind=[];for(var i=0;i<n;i++){adj[i]=[];ind[i]=0;}
 function before(a,b){return(a.y1<=b.y0+1e-6||a.x1<=b.x0+1e-6)&&!(b.y1<=a.y0+1e-6||b.x1<=a.x0+1e-6);}
 for(var i2=0;i2<n;i2++)for(var j=0;j<n;j++)if(i2!==j&&before(OBJS[i2],OBJS[j])){adj[i2].push(j);ind[j]++;}
 var q=[],out=[];for(var k=0;k<n;k++)if(!ind[k])q.push(k);q.sort(function(a,b){return(OBJS[a].x1+OBJS[a].y1)-(OBJS[b].x1+OBJS[b].y1);});
 while(q.length){var c=q.shift();out.push(OBJS[c]);adj[c].forEach(function(t){if(--ind[t]===0){q.push(t);q.sort(function(a,b){return(OBJS[a].x1+OBJS[a].y1)-(OBJS[b].x1+OBJS[b].y1);});}});}
 if(out.length<n){OBJS.forEach(function(o){if(out.indexOf(o)<0)out.push(o);});}
 OBJS=out;OBJS.forEach(function(o,i){o.idx=i;});})();

/* ===== NHÂN VẬT CHIBI ISOMETRIC: sprite sinh bằng code, cache theo ngoại hình/hướng/tư thế/khung ===== */
var HAIRC=['#1c1410','#3a2416','#6b3a1e','#a0622e','#d9b45a','#8a3a5a','#4a6fa5'],SKIN=['#f6d2b0','#e8b98d','#c58c5e','#8d5a3b'],SHIRT=['#e5634d','#f2a93b','#4fa876','#4a90d9','#7F77DD','#d4537E','#eae6da','#44606b'],PANTS=['#2e3a60','#3b3b3b','#5a4632','#4a5d3a','#6b2f3a'],ACC=['Không','Kính','Tai nghe','Mũ lưỡi trai','Khăn'],ACCC=['#d9534f','#2f7de1','#2d9c6a','#f0b429','#8e44ad'],STY=['Tóc ngắn','Tóc dài','Búi tóc','Tóc nhọn','Tóc xoăn'];
function hashStr(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
var OUT_C={scarf:rgb('#d94f4f'),c2:rgb('#2f5fa0'),c4:rgb('#a8233b'),c5:rgb('#1b2a5e'),c6:rgb('#fff1c4'),gold:rgb('#f0c84a'),jk:rgb('#5a7d3a'),bp:rgb('#8a5a2a'),silver:rgb('#dfe8f5'),leaf:rgb('#4fa876'),star:rgb('#fff3b0'),ruby:rgb('#e5434d'),c7:rgb('#c4122e'),sapph:rgb('#3d8bff'),emer:rgb('#2fd27a'),amet:rgb('#c07aff'),pearl:rgb('#fdfbf4')};
function idxLook(a){return{ou:0,hc:0,style:a[0],hairC:rgb(HAIRC[a[1]]),skin:rgb(SKIN[a[2]]),shirt:rgb(SHIRT[a[3]]),pants:rgb(PANTS[a[4]]),acc:a[5],accC:rgb(ACCC[a[6]]),raw:a.slice()};}
function lookFor(name){var h=hashStr(name);function pk(n,m){return(Math.imul(h^(n*2654435761),2246822519)>>>16)%m;}return idxLook([pk(1,5),pk(2,7),pk(3,4),pk(4,8),pk(5,5),pk(6,5),pk(7,5)]);}
var SPR={},EYE=rgb('#2b1d2e'),WHITE=rgb('#ffffff'),SHOE=rgb('#2a1c14');
function genChar(L,dir,pose,fr,arm){if(L.leg){try{return genLegend(L,dir,pose,fr);}catch(e){}}
 var big=(L.ou|0)===7,wide=(L.ou|0)>=8,b=new Buf(big?52:wide?46:36,big?70:50,0,0),AX=big?26:wide?23:18,AY=big?62:42,fl=(dir==='sw'||dir==='nw'),back=(dir==='ne'||dir==='nw');
 function P(x,y,c){var X=fl?(-x-1):x;b.s(AX+X,AY-y-1,c);}
 function R(x,y,w,h,c,sh){for(var j=0;j<h;j++)for(var i=0;i<w;i++){var xx=x+i,cc=c;if(sh){var X=fl?(-xx-1):xx;cc=X<=-3?mul(c,1.07):X>=1?mul(c,.82):c;}P(xx,y+j,cc);}}
 var sitting=pose==='sit'||pose==='rest'||pose==='lounge',bob=0,hdy=0,hdx=0;
 if(pose==='walk')bob=(fr%2===1)?1:0;else if(pose==='idle')bob=fr?1:0;else if(pose==='sit'||pose==='lounge')hdy=fr?-1:0;else if(pose==='rest'){hdy=-4;hdx=2;}
 var hc=L.hairC,sk=L.skin,sh=L.shirt,pn=L.pants,st=L.style,ac=L.acc,aC=L.accC,ou=L.ou|0,OC=OUT_C;
 if(ac!==1)ac=0;
 if(ou===0){sh=rgb('#8c7d68');pn=rgb('#54473a');}
 var HOODP=['#4a90d9','#e5634d','#4fa876','#f2a93b','#7F77DD','#d4537E','#44606b','#2f2f36'];
 if(ou===2||ou===3)sh=rgb(HOODP[(L.hc|0)%8]);if(ou===4){sh=rgb('#7a1f33');pn=rgb('#2a1a22');}if(ou===5){sh=rgb('#1e2b66');pn=rgb('#141a3a');}if(ou===6)sh=OC.gold;if(ou===7){sh=rgb('#b8102a');pn=rgb('#3a0c18');}
 var ty0=5+bob;
 var capeC=ou===3?OC.c2:ou===4?OC.c4:ou===5?OC.c5:ou===6?OC.c6:ou===7?OC.c7:ou===11?rgb('#3a0f66'):ou===17?rgb('#6fb8ee'):ou===31?rgb('#7a1fb0'):ou===32?rgb('#1b1a66'):ou===33?rgb('#6a1fd0'):ou===34?rgb('#eef2ff'):ou===35?rgb('#b01428'):ou===36?rgb('#1fb8d6'):ou===37?rgb('#f4efe6'):ou===38?rgb('#c8203a'):null,trim=(ou===5||ou===17||ou===32)?OC.silver:OC.gold;
 var SPC={8:['#d4162f','#4a0a12'],9:['#ff8a1c','#f2791a'],10:['#6a3d1c','#efe6d2'],11:['#5a1a8c','#ede4cc'],12:['#ff3d8b','#1c1038'],13:['#c8102e','#c8102e'],14:['#8a5a33','#6e4626'],15:['#f4f7fb','#dfe8f2'],16:['#1f8a4c','#c8323a'],17:['#9fd6ff','#d9f0ff'],18:['#9a9aa6','#6e6e7a'],19:['#3a2a22','#241a16'],20:['#f2b24a','#d9962e'],21:['#3f9a4a','#2d7338'],22:['#9a5a2a','#6e3e1a'],23:['#f1ece0','#d8d0be'],24:['#a8683a','#7a4a26'],25:['#e8442c','#f2b630'],26:['#d9a060','#a87a40'],27:['#ffa6b8','#e88aa0'],28:['#e8b422','#7a4c0c'],29:['#c9efff','#6fa8dc'],30:['#17102e','#0c0820'],31:['#6a1a9c','#2a0a48'],32:['#17164a','#0a0a2c']};
 SPC[33]=['#a23cff','#35106e'];SPC[34]=['#f6f8ff','#d3dcf4'];SPC[35]=['#7a0f1e','#17121a'];SPC[36]=['#22346e','#12183a'];SPC[37]=['#17121c','#0e0b12'];SPC[38]=['#b01428','#2a1218'];
 if(ou>=8&&SPC[ou]){sh=rgb(SPC[ou][0]);pn=rgb(SPC[ou][1]);}
 var K=ou>=8?{blk:rgb('#15121a'),wht:rgb('#fbf6ea'),gold:rgb('#f0c84a'),gl2:rgb('#ffe27a'),pk:rgb('#ffb3b8'),hn:rgb('#f4e9c8'),rb:['#ff3d6e','#ff8a1c','#ffe03a','#3de06a','#3ac8ff','#6a5bff','#d65bff'].map(rgb)}:null;
 function cape(){for(var y=ty0-5;y<=ty0+8;y++){var t=ty0+8-y,w=(ou===7?17:(ou===11)?15:(ou===35||ou===37||ou===38)?19:12)+Math.floor(t*.55),w2=Math.floor(w/2);R(-w2,y,w,1,mul(capeC,(y%3===0)?1.1:.98),1);R(-w2,y,1,1,trim);R(w2-1,y,1,1,mul(trim,.8));}
  R(-9,ty0-5,18,1,trim);R(-6,ty0+8,12,1,trim);
  if(ou===11){for(var ex11=-9;ex11<9;ex11++){P(ex11,ty0-5,K.wht);P(ex11,ty0-4,K.wht);if(ex11%3===0)P(ex11,ty0-4,K.blk);}}
  if(ou===7){for(var ey=ty0-5;ey<=ty0+8;ey++){if(ey%2===0)P(0,ey,OC.gold);}for(var ex=-10;ex<10;ex++){P(ex,ty0-5,OC.pearl);P(ex,ty0-4,mul(OC.pearl,.9));if(ex%3===0)P(ex,ty0-4,rgb('#2b2b30'));}}
  if(ou===38){var FW=rgb('#fffaf0'),GO=rgb('#ffc233'),GO2=rgb('#fff1c4'),RR=rgb('#e0102e');for(var e8=-10;e8<10;e8++){P(e8,ty0-6,(e8%2)?FW:mul(FW,.9));P(e8,ty0-5,FW);P(e8,ty0-4,mul(FW,.93));if(e8%3===0)P(e8,ty0-3,mul(FW,.8));}
   for(var y8=ty0-2;y8<=ty0+8;y8++){var c8=Math.floor((ty0+8-y8)*.55)+9;P(-c8,y8,GO);P(c8-1,y8,GO);P(-c8+1,y8,GO2);P(c8-2,y8,GO2);if(y8%3===0){P(-c8+3,y8,GO);P(c8-4,y8,GO);}}
   if(back){for(var q8=0;q8<5;q8++){P(-2+q8,ty0+3,GO);}P(0,ty0+2,GO2);P(0,ty0+4,GO2);P(-1,ty0+5,GO);P(1,ty0+5,GO);P(0,ty0+6,RR);}}
  if(ou===37){var RD=rgb('#0b6b50'),RD2=rgb('#22c79a'),WH=rgb('#fffaf0'),GG=rgb('#ffc233'),GG2=rgb('#f0a020'),BKK=rgb('#17121c');
   for(var ex7=-10;ex7<10;ex7++){P(ex7,ty0-6,(ex7%2)?WH:mul(WH,.92));P(ex7,ty0-5,WH);P(ex7,ty0-4,mul(WH,.93));if(ex7%3===0)P(ex7,ty0-3,mul(WH,.8));}
   for(var ty7=ty0-2;ty7<=ty0+8;ty7++){var cw7=Math.floor((ty0+8-ty7)*.55)+9;P(-cw7,ty7,GG);P(cw7-1,ty7,GG);P(-cw7+1,ty7,RD);P(cw7-2,ty7,RD);P(-cw7+2,ty7,RD2);P(cw7-3,ty7,RD2);if(ty7%3===0){P(-cw7+4,ty7,BKK);P(cw7-5,ty7,BKK);}}
   if(back){R(-3,ty0-2,6,9,BKK);R(-3,ty0-2,6,1,GG);R(-3,ty0+6,6,1,GG);P(0,ty0+6,GG);P(-1,ty0+6,GG);for(var q7=0;q7<6;q7++){P(-1+Math.floor(q7/2),ty0+q7,WH);P(0+Math.floor(q7/2),ty0+q7,mul(WH,.85));}P(-1,ty0-1,GG2);}}
  if(ou===35){var FUR=rgb('#fbf6ea'),GL=rgb('#ffc233'),GD=rgb('#f0a020');for(var ex35=-10;ex35<10;ex35++){P(ex35,ty0-6,(ex35%2)?FUR:mul(FUR,.9));P(ex35,ty0-5,FUR);P(ex35,ty0-4,mul(FUR,.93));P(ex35,ty0-3,(ex35%2)?mul(FUR,.82):FUR);if(ex35%3===0)P(ex35,ty0-2,mul(FUR,.75));}
   for(var ty=ty0-2;ty<=ty0+8;ty+=1){var cw=Math.floor((ty0+8-ty)*.55)+9;P(-cw,ty,GL);P(cw-1,ty,GL);P(-cw+1,ty,GD);P(cw-2,ty,GD);if(ty%3===0){P(-cw+3,ty,GL);P(cw-4,ty,GL);}}
   if(back){var my=ty0-1;[[-3,0],[-2,1],[-1,2],[0,1],[1,2],[2,1],[3,0]].forEach(function(q){P(q[0],my+q[1],GL);P(q[0],my+q[1]-1,GD);});[[-3,-1],[3,-1]].forEach(function(q){P(q[0],my+q[1],GL);});for(var gx=-8;gx<=7;gx+=3){P(gx,ty0+6,GD);P(gx,ty0+5,GL);}}}
  if(ou>=5){var ss=[[-7,ty0+1],[6,ty0-1],[-4,ty0-3],[3,ty0-4],[-8,ty0-4],[7,ty0+4],[-6,ty0+5],[5,ty0-3]];for(var q=0;q<ss.length;q++)if((fr+q)%3!==0)P(ss[q][0],ss[q][1],OC.star);}}
 function wings(){var ws=[3,5,7,8,9,9,8,7,6,5,4,2];for(var j=0;j<12;j++){var y=ty0+12-j,w=ws[j],c=j%2?mul(OC.gold,1.1):OC.gold;R(-6-w,y,w,1,c,0);R(6,y,w,1,c,0);R(-6-w,y,1,1,OC.star);R(5+w,y,1,1,OC.star);}}
 function wings7(){var ws=[5,8,11,13,15,16,16,15,14,12,10,8,6,4,2],RB=['#ff5a82','#ffc846','#6effaa','#5ab4ff','#c878ff'];for(var j=0;j<15;j++){var y=ty0+17-j,w=ws[j],c=j%2?mul(OC.gold,1.15):OC.gold;R(-6-w,y,w,1,c,0);R(6,y,w,1,c,0);R(-6-w,y,2,1,rgb(RB[j%5]));R(4+w,y,2,1,rgb(RB[(j+2)%5]));R(-5-Math.floor(w*.5),y,Math.max(1,Math.floor(w*.3)),1,j%2?OC.pearl:mul(OC.pearl,.9));R(5+Math.floor(w*.2),y,Math.max(1,Math.floor(w*.3)),1,j%2?mul(OC.pearl,.9):OC.pearl);}}
 
 var W_=rgb('#fbf6ea'),BK_=rgb('#15121a'),RD_=rgb('#d4242c'),GD_=rgb('#f0c84a'),PK_=rgb('#ff9ab0');
 function tailN(pts,c,tip){pts.forEach(function(q,i){var wg=(ou===26&&i>2&&(fr%2))?1:0,cc=(tip&&i>=pts.length-2)?tip:c;P(q[0],ty0+q[1]+wg,cc);P(q[0],ty0+q[1]+wg+1,mul(cc,.85));});}

 var VG=rgb('#ffd84a'),VG2=rgb('#fff2a0'),VG3=rgb('#b8860b'),VW=rgb('#ffffff'),VI=rgb('#bfeaff'),VC=rgb('#46f0ff'),VM=rgb('#ff2fd0'),VP=rgb('#b45cff'),VR=rgb('#ff3a4a'),VB=rgb('#3a8dff');
 function extraV(){
  if(ou===28){R(-8,ty0+5,4,3,VG,1);R(-8,ty0+7,4,1,VG2);R(4,ty0+5,4,3,VG,1);R(4,ty0+7,4,1,VG2);R(-8,ty0+5,4,1,VG3);R(4,ty0+5,4,1,VG3);}
  else if(ou===29){[[-9,5,5],[-11,3,3],[8,5,5],[10,3,3]].forEach(function(q){for(var j=0;j<q[2];j++){P(q[0],ty0+q[1]+j,j%2?VW:VI);P(q[0]+1,ty0+q[1]+j,VI);}P(q[0],ty0+q[1]+q[2],VW);});}
  else if(ou===30){R(-8,ty0+6,3,1,VM);R(5,ty0+6,3,1,VC);R(-8,ty0+4,1,2,VC);R(7,ty0+4,1,2,VM);}
  else if(ou===31){R(-8,ty0+5,4,3,VW,1);R(4,ty0+5,4,3,VW,1);[-7,-5,5,7].forEach(function(x){P(x,ty0+6,rgb('#15121a'));});R(-8,ty0+4,4,1,VG);R(4,ty0+4,4,1,VG);}
  else if(ou===38){var MG=rgb('#ffc233'),MG2=rgb('#fff1c4'),MD=rgb('#8a5a10'),MK=rgb('#2a1a10');
   if(!back){R(5,ty0-1,6,1,MD);R(6,ty0,4,1,MG);R(8,ty0+1,1,10,MG);P(7,ty0+1,MG2);R(6,ty0+11,5,6,MG);R(6,ty0+11,5,1,MG2);R(7,ty0+12,3,4,MK);for(var gy=ty0+12;gy<=ty0+15;gy+=1){P(7,gy,(gy%2)?MG:MD);P(9,gy,(gy%2)?MD:MG);}R(6,ty0+17,5,1,MG);P(8,ty0+18,MG2);R(5,ty0+2,2,2,sk);}
   else{R(6,ty0,2,8,MG);}}
  else if(ou===37){var QW=rgb('#ffffff'),QS=rgb('#d8d4e0'),QG=rgb('#ffc233'),QB=rgb('#17121c');
   if(!back){var EM=rgb('#22c79a'),EM2=rgb('#0b6b50');for(var qy=0;qy<30;qy++){var qx=4+Math.floor(qy*.28),w=qy<5?0:(qy<12?3+Math.floor((qy-5)/2):(qy<24?6-Math.floor((qy-12)/5):2));P(qx,ty0+1+qy,QG);if(w){for(var wi=1;wi<=w;wi++){var cc=wi===w?EM:(wi===w-1&&qy%2?QS:QW);P(qx+wi,ty0+1+qy,cc);}P(qx+w+1,ty0+1+qy,EM2);P(qx-1,ty0+1+qy,qy>8?QS:QW);if(qy>8&&qy<26)P(qx-2,ty0+1+qy,qy%3?QS:QW);}}
     R(2,ty0+2,4,2,QG);P(1,ty0+3,QG);P(2,ty0+1,QG);P(4,ty0,QB);P(3,ty0-1,QG);P(2,ty0-1,EM);if(fr%2){P(2,ty0-2,QW);P(1,ty0-1,EM);}
     [[-9,12],[9,16],[-7,18]].forEach(function(q,i){if((fr+i)%2===0){P(q[0],ty0+q[1],QW);P(q[0]-1,ty0+q[1],QG);P(q[0]+1,ty0+q[1],QG);P(q[0],ty0+q[1]-1,QG);P(q[0],ty0+q[1]+1,QG);}});}
   else{R(6,ty0+2,2,9,QW);R(7,ty0+3,1,7,QS);P(6,ty0+1,QG);}}
  else if(ou===36){var PK1=rgb('#2b3f7a'),PK2=rgb('#4a63b0'),PKD=rgb('#141c40'),LGT=rgb('#7df9ff'),PAP=rgb('#dff3ff'),BR=rgb('#8fa6d8');
   if(back){R(-6,ty0-1,12,11,PK1,1);R(-6,ty0-1,12,1,PK2);R(-5,ty0+3,10,3,PKD);R(-1,ty0+4,2,2,LGT);R(-7,ty0+8,2,3,LGT);P(-7,ty0+11,rgb('#fff1c4'));R(-6,ty0+10,12,1,PKD);R(-5,ty0+11,10,2,PK2);[-3,0,3].forEach(function(x){P(x,ty0+12,PKD);});}
   else{R(-8,ty0+6,3,5,BR,1);R(-8,ty0+8,3,1,PKD);R(5,ty0+6,3,5,BR,1);R(5,ty0+8,3,1,PKD);R(-8,ty0+4,1,6,PK1);
     R(3,ty0+2,6,5,PAP,1);R(3,ty0+2,6,1,BR);P(5,ty0+4,PKD);P(6,ty0+3,PKD);P(7,ty0+4,PKD);P(6,ty0+5,rgb('#7df9ff'));
     R(-9,ty0+3,2,3,PKD);R(-9,ty0+1,2,2,LGT);P(-9,ty0+6,LGT);if(fr%2)P(-10,ty0+2,rgb('#fff1c4'));}}
  else if(ou===35){var BKC=rgb('#2a1218'),PGC=rgb('#fff1c4'),GL5=rgb('#ffc233');R(-8,ty0+5,4,3,GL5,1);R(4,ty0+5,4,3,GL5,1);R(-8,ty0+7,4,1,rgb('#b8760a'));R(4,ty0+7,4,1,rgb('#b8760a'));P(-6,ty0+6,rgb('#e0102e'));P(5,ty0+6,rgb('#e0102e'));P(-7,ty0+5,rgb('#fff1c4'));P(6,ty0+5,rgb('#fff1c4'));R(-9,ty0+4,2,1,GL5);R(7,ty0+4,2,1,GL5);if(!back){R(3,ty0+2,6,4,BKC,1);R(4,ty0+3,2,2,PGC);R(6,ty0+3,2,2,PGC);P(6,ty0+2,GL5);P(6,ty0+5,GL5);R(3,ty0+6,6,1,GL5);
     [[5,8],[7,10],[4,11],[8,7]].forEach(function(q,i){if((fr+i)%2===0){P(q[0],ty0+q[1],i%2?GL5:rgb('#ff6a2a'));P(q[0],ty0+q[1]+1,rgb('#ffe27a'));}});}else{R(-8,ty0+4,3,3,BKC);}}
  else if(ou===34){var WW=rgb('#ffffff'),WB=rgb('#d6e4ff'),WL=rgb('#a9c6ff'),WD=rgb('#7fa6f0'),WG=rgb('#ffe27a'),fa=fr%2?4:0,sy0=ty0+9;
   for(var dx=0;dx<=17;dx++)for(var dy=-12;dy<=22;dy++){var rr=Math.sqrt(dx*dx+dy*dy);if(rr<1)continue;var an=Math.atan2(dy,dx)*180/Math.PI-fa*(dy>0?.5:0)*0;if(an<-42||an>92)continue;
     var u=(an+42)/134,Rm=11+15*Math.sin(Math.min(1,u*1.15)*Math.PI*.95)+u*4,band=Math.floor((an+42)/12),fr1=((an+42)%12)/12,edge=Rm-(fr1<.5?fr1:1-fr1)*0-fr1*5;
     edge=Math.min(edge,19+(dx>0?3:0));if(rr>edge)continue;var f=rr/edge,cc=f>.9?WG:f>.8?WD:f>.62?WL:f>.4?WB:WW;if(f>.4&&f<=.62&&((band+Math.floor(rr))%2===0))cc=WW;if(fr1<.08&&f>.3)cc=mul(cc,.9);
     P(5+dx+0,sy0+dy+fa*(dy>6?0:1)*0,cc);P(-6-dx,sy0+dy,cc);}
   [[-15,22],[14,22],[-19,12],[18,12],[-12,28],[11,28]].forEach(function(q,i){if((fr+i)%2===0){P(q[0],ty0+q[1]-6,WW);P(q[0]-1,ty0+q[1]-6,WG);P(q[0]+1,ty0+q[1]-6,WG);P(q[0],ty0+q[1]-5,WG);P(q[0],ty0+q[1]-7,WG);}});}
  else if(ou===33){var UV=rgb('#c04dff'),UG=rgb('#ffe27a'),UD=rgb('#4b0f9e');R(-8,ty0+5,4,3,UV,1);R(4,ty0+5,4,3,UV,1);R(-8,ty0+4,4,1,UG);R(4,ty0+4,4,1,UG);R(-8,ty0+7,4,1,UD);R(4,ty0+7,4,1,UD);P(-6,ty0+6,VW);P(5,ty0+6,VW);
   [[-11,8],[10,8],[-10,1],[9,1],[-12,4],[11,4]].forEach(function(q,i){if((fr+i)%2===0){P(q[0],ty0+q[1],VW);P(q[0]-1,ty0+q[1],i%2?VC:VM);P(q[0]+1,ty0+q[1],i%2?VC:VM);P(q[0],ty0+q[1]-1,UG);P(q[0],ty0+q[1]+1,UG);}});}
  else if(ou===32){[[-9,6],[8,6],[-10,2],[9,3],[-8,9],[7,9]].forEach(function(q,i){P(q[0],ty0+q[1],i%2?VW:VC);P(q[0]-1,ty0+q[1],mul(VP,1.1));P(q[0]+1,ty0+q[1],mul(VP,1.1));P(q[0],ty0+q[1]+1,mul(VP,1.1));});}}
 function torsoV(){
  if(ou===28){R(-4,ty0,8,1,VG2);R(-4,ty0+2,8,1,VG3);R(-4,ty0+4,8,1,VG2);R(-4,ty0+6,8,1,VG3);if(!back){R(-1,ty0+1,2,6,VG);P(0,ty0+4,VR);P(0,ty0+3,VG2);}R(-4,ty0+7,8,1,VG3);}
  if(ou===29){for(var y=ty0;y<=ty0+7;y++)for(var x=-4;x<=3;x++){var m=(x+y)&3;if(m===0)P(x,y,VW);else if(m===2)P(x,y,rgb('#8fd4ff'));}if(!back){P(0,ty0+4,VW);P(-1,ty0+3,VW);P(1,ty0+3,VW);P(0,ty0+2,VW);P(0,ty0+5,VW);}R(-4,ty0+7,8,1,VW);}
  if(ou===30){R(-4,ty0+1,8,1,VM);R(-4,ty0+4,8,1,VC);R(-4,ty0+7,8,1,VM);if(!back){R(-1,ty0+1,1,7,VC);P(1,ty0+5,VM);P(1,ty0+6,VM);}else{R(0,ty0+1,1,7,VC);}if(fr%2)P(-3,ty0+2,VW);}
  if(ou===31){R(-5,ty0+6,10,2,VW,1);for(var q=-5;q<5;q+=2)P(q,ty0+6,rgb('#15121a'));R(-4,ty0,8,1,VG);if(!back){for(var j=1;j<6;j++)P(0,ty0+j,j%2?VG:VG2);P(-2,ty0+3,VR);P(2,ty0+3,VB);}R(-4,ty0+5,8,1,VG3);}
  if(ou===38){var A1=rgb('#ffc233'),A2=rgb('#fff1c4'),A3=rgb('#701020'),A4=rgb('#e0102e');R(-4,ty0,8,1,A1);R(-4,ty0+7,8,1,A1);for(var y8b=1;y8b<7;y8b++){R(-4,ty0+y8b,1,1,A1);R(3,ty0+y8b,1,1,A1);}if(!back){R(-1,ty0+1,2,6,A3);P(0,ty0+4,A1);P(0,ty0+3,A2);P(-1,ty0+4,A2);P(1,ty0+4,A2);P(0,ty0+5,A1);P(-2,ty0+2,A1);P(1,ty0+2,A1);R(-4,ty0+6,8,1,A4);}if(fr%2)P(0,ty0+4,rgb('#ffffff'));}
  if(ou===37){var T1=rgb('#ffc233'),T2=rgb('#f0a020'),R1=rgb('#22c79a'),R0=rgb('#07382c'),K0=rgb('#17121c'),W0=rgb('#fffaf0');R(-4,ty0,8,1,R1);R(-4,ty0+7,8,1,T1);for(var y9=1;y9<7;y9++){R(-4,ty0+y9,1,1,T2);R(3,ty0+y9,1,1,T2);}R(-5,ty0+6,1,2,W0);R(4,ty0+6,1,2,W0);if(!back){R(-1,ty0+1,2,6,mul(K0,1.6));P(0,ty0+2,T1);P(-2,ty0+2,T1);P(1,ty0+3,T1);P(-1,ty0+4,T1);P(0,ty0+5,T2);R(-4,ty0+5,8,1,T2);P(0,ty0+5,R1);P(-3,ty0+1,R0);P(2,ty0+1,R0);}else{R(-4,ty0+1,8,1,R0);}}
  if(ou===36){var JF=rgb('#f4f8ff'),JB=rgb('#0e1436'),JG=rgb('#7df9ff'),JR=rgb('#4a63b0');R(-4,ty0,8,1,JB);R(-1,ty0,2,1,JG);R(-4,ty0+7,8,1,JF);R(-4,ty0+6,8,1,mul(JF,.9));if(!back){R(-3,ty0+3,2,2,JB);R(1,ty0+3,2,2,JB);P(-3,ty0+3,JG);P(2,ty0+3,JG);R(-1,ty0+1,2,5,mul(sh,1.15));P(0,ty0+2,JG);P(0,ty0+4,JG);R(-4,ty0+5,8,1,JR);P(0,ty0+5,JG);}else{R(-3,ty0+1,6,1,JB);}}
  if(ou===35){var G1=rgb('#ffc233'),G2=rgb('#f0a020'),RD2=rgb('#d4162f'),BK2=rgb('#1c141a'),FU2=rgb('#fbf6ea');R(-4,ty0,8,1,G2);R(-4,ty0+7,8,1,G1);for(var y5=1;y5<7;y5++){R(-4,ty0+y5,1,1,G2);R(3,ty0+y5,1,1,G2);}if(!back){R(-1,ty0+1,2,6,BK2);P(-2,ty0+2,G1);P(1,ty0+2,G1);P(-2,ty0+4,G1);P(1,ty0+4,G1);P(0,ty0+3,RD2);P(-1,ty0+5,G2);P(0,ty0+5,G1);R(-4,ty0+6,8,1,G2);}R(-4,ty0+7,2,1,mul(G1,.9));R(2,ty0+7,2,1,G1);R(-5,ty0+5,1,2,G2);R(4,ty0+5,1,2,G2);R(-5,ty0+7,10,1,FU2);if(fr%2)P(-3,ty0+3,G1);}
  if(ou===34){var TG=rgb('#f0c84a'),TG2=rgb('#ffe27a'),TB=rgb('#5aa0ff'),TS=rgb('#dfe6fa');R(-4,ty0,8,1,TG);R(-4,ty0+7,8,1,TG);for(var y4=1;y4<7;y4++){R(-4,y4+ty0,1,1,TG);R(3,y4+ty0,1,1,TG);}if(!back){R(-1,ty0+1,2,6,TS);R(-1,ty0+1,2,1,TG2);P(0,ty0+3,TB);P(-1,ty0+4,TG);P(0,ty0+5,TG2);P(-2,ty0+2,TG);P(1,ty0+2,TG);}else{R(-1,ty0+1,2,6,TS);}for(var q4=-3;q4<3;q4+=2)P(q4,ty0+(fr%2?3:6),VW);}
  if(ou===33){var UP=rgb('#e8c8ff'),UG2=rgb('#ffe27a'),UG3=rgb('#f0c84a');R(-4,ty0,8,1,UG3);R(-4,ty0+7,8,1,UG3);for(var yy=1;yy<7;yy++){R(-4,ty0+yy,1,1,UG3);R(3,ty0+yy,1,1,UG3);}if(!back){R(-2,ty0+1,4,5,UP);R(-1,ty0+2,2,3,rgb('#ff4fd8'));P(0,ty0+3,VW);P(-1,ty0+5,VC);P(0,ty0+5,UG2);P(-2,ty0+1,UG2);P(1,ty0+1,UG2);}else{R(-2,ty0+1,4,5,mul(UP,.85));P(0,ty0+3,UG2);P(-1,ty0+3,UG2);}for(var q3=-3;q3<3;q3+=2)P(q3,ty0+(fr%2?2:5),VW);}
  if(ou===32){for(var y2=ty0;y2<=ty0+7;y2++)for(var x2=-4;x2<=3;x2++){var h=((x2+9)*7+(y2+3)*13+(x2*y2))&15;if(h===0)P(x2,y2,VW);else if(h===5)P(x2,y2,VC);else if(h===9)P(x2,y2,rgb('#ff8ae8'));}R(-4,ty0+7,8,1,VP);R(-4,ty0,8,1,mul(VP,.8));}}
 function headV(dk,fc){
  if(ou===28){H(-5,top,10,2,VG,1);H(-5,top,10,1,VG2);[-4,-1,2].forEach(function(x,i){H(x,top+2,2,2,VG);H(x,top+4,1,1,VG2);});H(-1,top+1,2,1,VR);}
  if(ou===29){H(-5,top,10,1,VI,1);H(-4,top+1,8,1,VW);H(-1,top+1,2,4,VW);H(-2,top+2,4,2,VI);P(0+hx,top+5,VW);H(-4,top+1,1,2,VI);H(3,top+1,1,2,VI);if(fr%2)P(0+hx,top+6,VW);}
  if(ou===30){if(fc){H(-5,hy+3,11,3,rgb('#0a0818'));H(-5,hy+4,11,1,VC);H(-4,hy+4,3,1,VW);H(2,hy+4,3,1,VM);}H(-6,top,12,1,rgb('#2a1e5a'));H(-6,top+1,1,4,VM);H(5,top+1,1,4,VC);}
  if(ou===31){H(-6,top,12,2,VG,1);H(-6,top,12,1,VG2);[-6,-3,0,3,5].forEach(function(x,i){H(x,top+2,1,3+(i===2?2:0),VG);P(x+hx,top+5+(i===2?2:0),i%2?VR:VB);});H(-1,top+1,2,1,VR);}
  if(ou===38){var PD=rgb('#e0102e'),PD2=rgb('#8a0a1c'),PG=rgb('#ffc233'),PW=rgb('#ffffff');H(-6,top-1,12,1,PG);H(-6,top,1,5,PG);H(5,top,1,5,PG);H(-5,top,10,1,PD2);H(-8,hy+4,3,6,PG,1);H(5,hy+4,3,6,PG,1);H(-7,hy+5,2,4,PD,1);H(5,hy+5,2,4,PD,1);P(-6+hx,hy+6,PW);P(-6+hx,hy+7,PW);P(-6+hx,hy+8,PW);P(5+hx,hy+6,PW);P(5+hx,hy+7,PW);P(5+hx,hy+8,PW);if(fr%2){P(-5+hx,hy+7,PW);P(6+hx,hy+7,PW);}}
  if(ou===37){var H1=rgb('#ffe27a'),H2=rgb('#ffc233'),HW2=rgb('#ffffff'),HR=rgb('#22c79a');var hl2=top+6;for(var hx2=-5;hx2<=4;hx2++){var hh2=(hx2<-3||hx2>2)?0:((hx2===-3||hx2===2)?1:2);H(hx2,hl2+hh2,1,1,(hx2%2)?H1:H2);}H(-6,hl2,1,1,H2);H(5,hl2,1,1,H2);H(-5,hl2-1,1,1,H1);H(4,hl2-1,1,1,H1);H(-4,hl2-2,1,1,H2);H(3,hl2-2,1,1,H2);H(-2,hl2-3,4,1,H1);P(-1+hx,top+11,H1);P(0+hx,top+11,H1);if(fr%2){P(0+hx,top+13,HW2);P(0+hx,top+12,H1);P(-1+hx,top+12,HW2);P(1+hx,top+12,HW2);}H(-6,top-1,2,1,HR);H(4,top-1,2,1,HR);H(-6,top,1,1,H2);H(5,top,1,1,H2);}
  if(ou===36){var HB1=rgb('#1e2d66'),HB2=rgb('#3a52a0'),HB3=rgb('#10163a'),GL6=rgb('#d8e4ff'),LN=rgb('#2ad0e8'),LN2=rgb('#ffffff'),HP=rgb('#e8f0ff'),HPD=rgb('#8fa6d8');
   H(-8,top,16,1,HB3,1);H(-7,top+1,14,1,HB1);H(-6,top+2,12,1,HB2);H(-5,top+3,10,3,HB1,1);H(-4,top+6,8,1,HB2);H(-5,top+3,10,1,HB3);P(0+hx,top+4,GL6);P(-1+hx,top+5,GL6);P(1+hx,top+5,GL6);
   H(-4,top+3,3,2,GL6);H(1,top+3,3,2,GL6);P(-3+hx,top+3,LN);P(-2+hx,top+4,LN);P(2+hx,top+3,LN);P(3+hx,top+4,LN);P(-3+hx,top+4,LN2);P(2+hx,top+4,LN2);
   H(-7,hy+4,2,5,HP,1);H(5,hy+4,2,5,HP,1);H(-7,hy+4,2,1,HPD);H(5,hy+4,2,1,HPD);P(-6+hx,hy+6,rgb('#ffffff'));P(5+hx,hy+6,rgb('#ffffff'));P(-6+hx,hy+7,LN);P(5+hx,hy+7,LN);H(-7,hy+9,1,3,HPD);H(6,hy+9,1,3,HPD);}
  if(ou===35){var C1=rgb('#ffc233'),C2=rgb('#ffe27a'),CR=rgb('#e0102e'),CD=rgb('#8a5a10');H(-6,top,12,2,C1,1);H(-6,top,12,1,C2);H(-6,top+1,12,1,CD);[-6,-3,0,3,5].forEach(function(x,i){H(x,top+2,1,2+(i===2?3:(i%2?1:0)),C1);});P(-6+hx,top+4,C2);P(5+hx,top+4,C2);H(-1,top+2,2,3,C1);H(-1,top+3,2,1,CR);P(0+hx,top+5,C2);H(-3,top,1,1,CR);H(2,top,1,1,CR);H(-6,top-1,1,2,C1);H(5,top-1,1,2,C1);H(-1,top,2,1,C2);H(0,top-1,1,3,C1);P(0+hx,top-2,C2);P(0+hx,top-3,rgb('#fff1c4'));H(-3,top-1,1,2,C1);H(2,top-1,1,2,C1);P(-3+hx,top-2,C2);P(2+hx,top-2,C2);P(-6+hx,top-2,C2);P(5+hx,top-2,C2);if(fr%2){P(0+hx,top-4,rgb('#ffffff'));}}
  if(ou===34){var HW=rgb('#ffffff'),HS=rgb('#cfd8f0'),HG=rgb('#f0c84a'),HG2=rgb('#ffe27a'),HB=rgb('#4a9cff');H(-6,top-1,12,3,HW,1);H(-6,hy+3,2,top-hy-3,HW);H(4,hy+3,2,top-hy-3,HW);H(-6,hy+3,1,top-hy-3,HS);H(5,hy+3,1,top-hy-3,HS);H(-5,top+2,10,1,HS);H(-5,top+1,10,1,HG);H(-5,top+1,10,1,HG2);[-4,-1,2].forEach(function(x){H(x,top+2,1,2,HG);});H(-1,top+2,2,2,HB);P(0+hx,top+4,VW);H(-2,top+3,1,1,HG2);H(1,top+3,1,1,HG2);
   var hl=top+7;for(var hxn=-4;hxn<=3;hxn++){if(hxn===-4||hxn===3)H(hxn,hl-1,1,1,HG2);else H(hxn,hl,1,1,(hxn%2)?HG:HG2);}H(-3,hl-1,1,1,HG);H(2,hl-1,1,1,HG);H(-2,hl+1,4,1,HG);}
  if(ou===33){var UG4=rgb('#ffe27a'),UG5=rgb('#f0c84a');H(-6,top,12,2,UG5,1);H(-6,top+1,12,1,UG4);H(-6,top,12,1,UG4);[-6,-3,0,3,5].forEach(function(x,i){H(x,top+2,1,3+(i===2?3:0),UG5);P(x+hx,top+5+(i===2?3:0),i%2?rgb('#ff4fd8'):VC);});H(-1,top+1,2,1,rgb('#ff4fd8'));P(0+hx,top,VW);if(fr%2){P(-6+hx,top+3,VW);P(5+hx,top+4,VW);}}
  if(ou===32){H(-5,top,10,1,rgb('#2a2a8a'),1);H(-1,top+1,2,5,VW);H(-2,top+3,4,1,VW);H(-3,top+2,1,2,VC);H(2,top+2,1,2,VC);H(-5,top+1,1,3,VP);H(4,top+1,1,3,VP);P(0+hx,top+6,VC);}}
 function extraN(){extraV();
  if(ou===13){var SK=rgb('#9b6b3c');R(-13,ty0-1,8,10,SK,1);R(-13,ty0+9,8,1,mul(SK,.75));R(-11,ty0+10,4,1,mul(SK,.75));R(-12,ty0+3,6,1,mul(SK,.78));P(-10,ty0+6,RD_);P(-9,ty0+6,GD_);P(-11,ty0+7,GD_);}
  else if(ou===14){R(6,ty0+1,3,3,rgb('#f3e3c3'));}
  else if(ou===15){var BR=rgb('#6a4326');for(var i=0;i<7;i++){P(-5-i,ty0+5+Math.floor(i/3),BR);P(4+i,ty0+5+Math.floor(i/3),BR);}P(-11,ty0+8,BR);P(-12,ty0+7,BR);P(10,ty0+8,BR);P(11,ty0+7,BR);}
  else if(ou===18)tailN([[6,1],[7,0],[8,0],[9,1],[10,2],[11,3],[12,3]],rgb('#e8a0b0'));
  else if(ou===19){tailN([[6,2],[7,2],[7,3],[7,4],[7,5],[7,6]],sh);R(6,ty0+7,3,2,BK_);}
  else if(ou===20)tailN([[6,1],[7,1],[8,2],[9,3],[10,4],[10,5],[10,6],[10,7],[9,8],[9,9]],rgb('#f2b24a'),rgb('#a8661a'));
  else if(ou===21)tailN([[6,0],[7,0],[8,0],[9,0],[9,1],[9,2],[8,2],[7,2],[7,3]],sh,rgb('#f2e07a'));
  else if(ou===22){R(6,ty0-1,3,9,rgb('#2a1a10'),1);R(7,ty0-2,2,2,rgb('#2a1a10'));}
  else if(ou===23){R(5,ty0+1,2,2,W_);}
  else if(ou===24)tailN([[6,1],[7,1],[8,2],[9,3],[10,4],[10,5],[9,6],[8,6],[8,5]],sh);
  else if(ou===25){R(5,ty0+2,2,7,RD_,1);R(7,ty0+3,2,9,rgb('#f2b630'),1);R(9,ty0+4,2,8,rgb('#2fa86a'),1);R(7,ty0+11,2,1,W_);}
  else if(ou===26)tailN([[6,1],[7,2],[8,3],[9,4],[9,5]],sh);
  else if(ou===27)tailN([[6,2],[7,2],[8,3],[7,4],[6,4],[6,5]],rgb('#ff8aa8'));}
 function torsoN(){var dk=mul(sh,.72),lt=mul(sh,1.25),cr=rgb('#f3e3c3'),CB=rgb('#cfe8ff'),y,x;torsoV();
  if(ou===13){R(-4,ty0,8,2,W_);R(-4,ty0+7,8,1,W_);if(!back)R(-1,ty0+2,2,5,W_);R(-4,ty0+3,8,2,BK_);if(!back)R(-1,ty0+3,2,2,GD_);}
  if(ou===14){if(!back)R(-2,ty0+1,4,5,cr);R(-4,ty0+6,8,1,RD_);if(!back)P(0,ty0+5,GD_);}
  if(ou===15){if(!back){P(0,ty0+2,BK_);P(0,ty0+4,BK_);}R(-5,ty0+5,10,2,RD_,1);R(-5,ty0+6,10,1,mul(RD_,1.2));if(!back)R(2,ty0-1,2,6,mul(RD_,.85));}
  if(ou===16){for(y=ty0;y<=ty0+7;y++)if(y%2)R(-4,y,8,1,rgb('#c8323a'));R(-4,ty0+7,8,1,W_);R(-4,ty0+3,8,1,BK_);if(!back)P(0,ty0+3,GD_);P(-4,ty0+6,GD_);P(3,ty0+6,GD_);}
  if(ou===17){R(-4,ty0+7,8,1,W_);R(-4,ty0+3,8,1,CB);R(-4,ty0,8,1,rgb('#e8f6ff'));if(!back){P(0,ty0+5,W_);P(-1,ty0+5,CB);P(1,ty0+5,CB);P(0,ty0+6,CB);P(0,ty0+4,CB);}}
  if(ou===18&&!back)R(-2,ty0+1,4,5,rgb('#e8e0e4'));
  if(ou===19){R(-3,ty0+2,2,2,W_);R(1,ty0+4,2,2,W_);R(-4,ty0+6,8,1,RD_);if(!back)P(0,ty0+5,GD_);}
  if(ou===20){[1,3,5].forEach(function(yy){R(-4,ty0+yy,2,1,rgb('#b8721a'));R(2,ty0+yy,2,1,rgb('#b8721a'));});if(!back)R(-2,ty0+1,4,5,rgb('#fff4e0'));R(-4,ty0+6,8,1,RD_);if(!back)P(0,ty0+5,GD_);}
  if(ou===21){for(y=ty0;y<=ty0+7;y++)for(x=-4;x<=3;x++){if(((x+y)&1)===0)P(x,y,lt);else if(y%2===0)P(x,y,dk);}if(!back)R(-1,ty0,2,8,rgb('#f2e07a'));}
  if(ou===22){R(-3,ty0+2,6,3,RD_);R(-3,ty0+2,6,1,GD_);R(-3,ty0+4,6,1,GD_);}
  if(ou===23){for(y=ty0;y<=ty0+7;y++)for(x=-4;x<=3;x++){if(((x*3+y*5)&3)===0)P(x,y,W_);else if(((x+y*2)&7)===1)P(x,y,mul(sh,.82));}}
  if(ou===24){if(!back)R(-2,ty0+1,4,5,rgb('#e8c08a'));R(-4,ty0+6,8,1,GD_);}
  if(ou===25){R(-6,ty0+2,2,4,rgb('#f2b630'),1);R(4,ty0+2,2,4,rgb('#f2b630'),1);for(y=ty0;y<=ty0+7;y+=2)R(-4,y,8,1,lt);}
  if(ou===26){if(!back)R(-2,ty0+2,4,5,W_);R(-4,ty0+6,8,1,RD_);if(!back)P(0,ty0+5,GD_);}
  if(ou===27&&!back)R(-2,ty0+1,4,5,rgb('#ffc9d6'));}
 function headN(){var dk=mul(sh,.7),fc=(!back&&pose!=='rest');headV(dk,fc);
  if(ou===13){H(-6,top-1,12,2,RD_,1);H(-5,top+1,10,1,RD_,1);H(-4,top+2,8,1,RD_,1);H(-3,top+3,6,1,RD_,1);H(2,top+4,3,2,RD_);H(3,top+6,3,2,RD_);H(4,top+8,2,1,RD_);H(-7,top-1,14,2,W_,1);H(3,top+8,3,2,W_);H(4,top+9,2,1,W_);
   if(fc){H(-4,hy-1,8,4,W_,1);H(-5,hy+1,1,3,W_);H(4,hy+1,1,3,W_);H(-3,hy+3,6,1,W_);}}
  if(ou===14){var BR=rgb('#6a4326');H(-6,top,1,4,BR);H(-7,top+3,1,3,BR);H(-5,top+4,1,2,BR);H(-8,top+5,1,2,BR);H(5,top,1,4,BR);H(6,top+3,1,3,BR);H(4,top+4,1,2,BR);H(7,top+5,1,2,BR);H(-7,top-2,2,2,sh);H(5,top-2,2,2,sh);
   if(fc){H(0,hy+2,3,2,rgb('#ff2a3a'));P(1+hx,hy+3,rgb('#ff8a8a'));}}
  if(ou===15){H(-5,top-1,10,1,BK_);H(-3,top,6,5,BK_);H(-3,top+1,6,1,RD_);H(-4,top-1,1,1,BK_);H(3,top-1,1,1,BK_);P(-2+hx,top+3,mul(BK_,1.6));
   if(fc){H(0,hy+3,4,1,rgb('#ff8a1c'));H(1,hy+2,2,1,rgb('#e86a10'));}}
  if(ou===16){var GR=rgb('#1f8a4c');H(-6,top-1,12,2,GR,1);H(-5,top+1,10,1,GR,1);H(-4,top+2,8,1,RD_);H(-3,top+3,6,1,GR);H(-6,top-1,12,1,W_);H(-3,top+4,3,1,RD_);H(-5,top+5,3,1,GR);H(-7,top+6,3,1,RD_);P(-8+hx,top+6,GD_);P(-8+hx,top+5,GD_);H(-8,hy+4,2,2,sk);H(6,hy+4,2,2,sk);}
  if(ou===17){var IC=rgb('#cfe8ff'),CY=rgb('#7fd6ff');H(-5,top-1,10,2,IC,1);[-4,-2,0,2,4].forEach(function(x,i){var hh=[3,5,7,5,3][i];H(x,top+1,1,hh,i%2?W_:IC);P(x+hx,top+1+hh,CY);});H(-1,top,2,1,CY);if(fr%2)P(0+hx,top+9,W_);}
  if(ou===18){var PN=rgb('#ffb3c6');H(-8,top-1,4,4,sh,1);H(-7,top,2,2,PN);H(4,top-1,4,4,sh,1);H(5,top,2,2,PN);if(fc){H(0,hy+3,2,1,PN);H(-6,hy+3,2,1,W_);H(4,hy+3,2,1,W_);}}
  if(ou===19){var CM=rgb('#efe6d2');H(-8,top-2,2,2,dk);H(6,top-2,2,2,dk);H(-7,top,1,3,CM);H(-8,top+2,1,3,CM);H(-7,top+4,1,1,CM);H(6,top,1,3,CM);H(7,top+2,1,3,CM);H(6,top+4,1,1,CM);
   if(fc){H(-1,hy+1,4,3,rgb('#d9b8a0'));P(0+hx,hy+2,BK_);P(2+hx,hy+2,BK_);P(1+hx,hy+1,GD_);}}
  if(ou===20){var PI=rgb('#ffb3c6');H(-6,top,3,1,sh,1);H(-5,top+1,2,1,sh);H(-5,top+2,1,1,sh);P(-4+hx,top+1,PI);H(4,top,3,1,sh,1);H(4,top+1,2,1,sh);H(5,top+2,1,1,sh);P(4+hx,top+1,PI);
   if(fc){H(0,hy+3,2,1,PI);H(-7,hy+3,2,1,W_);H(5,hy+3,2,1,W_);H(-7,hy+4,2,1,W_);H(5,hy+4,2,1,W_);}}
  if(ou===21){var YE=rgb('#f2e07a');H(-6,top-1,12,2,sh,1);H(-5,top+1,10,2,sh,1);H(-7,top-1,1,5,mul(sh,.8));H(6,top-1,1,5,mul(sh,.8));H(-3,top+1,1,1,YE);H(2,top+1,1,1,YE);P(-3+hx,top+2,BK_);P(2+hx,top+2,BK_);H(-2,top+3,4,1,mul(sh,1.25));
   if(fc){H(0,hy+1,1,2,RD_);P(-1+hx,hy,RD_);P(1+hx,hy,RD_);}}
  if(ou===22){var MN=rgb('#2a1a10');H(-6,top,2,3,sh);H(4,top,2,3,sh);H(-5,top+3,1,1,sh);H(4,top+3,1,1,sh);H(-1,top-1,2,7,MN);H(-2,top+2,1,4,MN);H(1,top+2,1,4,MN);}
  if(ou===23){var HG=rgb('#cfc6b0');H(-7,top,1,3,HG);H(-8,top+2,1,2,HG);H(-7,top+4,2,1,HG);H(6,top,1,3,HG);H(7,top+2,1,2,HG);H(5,top+4,2,1,HG);H(-8,hy+5,2,3,sh,1);H(6,hy+5,2,3,sh,1);if(fc)H(0,hy-1,2,3,W_);}
  if(ou===24){var TN=rgb('#e8c08a');H(-9,hy+4,3,3,sh,1);H(-8,hy+5,1,1,TN);H(6,hy+4,3,3,sh,1);H(7,hy+5,1,1,TN);H(-6,top-1,12,1,GD_);if(!back){H(-4,top,1,9,RD_);P(-4+hx,top+9,GD_);H(3,top,1,9,RD_);P(3+hx,top+9,GD_);}if(fc)H(-3,hy,6,3,TN);}
  if(ou===25){H(-2,top-1,2,3,RD_);H(0,top-1,2,4,RD_);H(2,top-1,2,3,RD_);H(-1,top+2,1,1,mul(RD_,1.2));if(fc){H(0,hy+2,3,2,GD_);H(0,hy,2,2,RD_);}}
  if(ou===26){var EC=rgb('#6a4326');H(-8,hy+3,2,7,EC,1);H(6,hy+3,2,7,EC,1);H(-8,hy+9,2,1,mul(EC,.8));H(6,hy+9,2,1,mul(EC,.8));if(fc){H(0,hy+3,2,2,BK_);H(1,hy+1,2,2,PK_);}}
  if(ou===27){var PG=rgb('#ff8aa8');H(-7,top,3,3,sh,1);H(-6,top+1,1,1,PG);H(5,top,3,3,sh,1);H(6,top+1,1,1,PG);if(fc){H(-1,hy+1,4,3,PG);P(0+hx,hy+2,rgb('#a8405a'));P(2+hx,hy+2,rgb('#a8405a'));}}}
function extra(){var d,y,c,yT,yB;
  if(ou===8){for(d=7;d<=17;d++){yT=Math.min(ty0+18,ty0+8+(d-7));yB=ty0+3+Math.floor((d-7)*.75)-((d%3===0)?1:0);
    for(y=yB;y<=yT;y++){c=mul(sh,.7+.4*((y-yB)/Math.max(1,yT-yB)));if(((d*7+y*3)%11)===0)c=mul(sh,1.35);P(-d,y,c);P(d-1,y,c);}
    P(-d,yT,K.gold);P(d-1,yT,K.gold);if(d%3===1){for(y=yB;y<yT;y++){P(-d,y,mul(K.gold,.8));P(d-1,y,mul(K.gold,.8));}}
    P(-d,yB,mul(sh,.55));P(d-1,yB,mul(sh,.55));}}
  else if(ou===10){for(d=7;d<=17;d++){yT=ty0+9+Math.floor((d-7)*.9);yB=ty0+2+((d%2)?0:2)+Math.floor((d-7)*.2);
    for(y=yB;y<=yT;y++){c=(d%2)?mul(sh,.85):mul(sh,1.2);if(y<yB+2)c=K.wht;else if(y===yB+2)c=mul(sh,.55);P(-d,y,c);P(d-1,y,c);}
    P(-d,yT,K.gl2);P(d-1,yT,K.gl2);}}
  else if(ou===9){var tp=[[6,1],[7,1],[8,2],[9,3],[10,4],[10,5],[10,6],[10,7],[9,8],[8,9],[8,10],[9,11]];tp.forEach(function(q,i2){var cc=(i2%3===2)?K.blk:sh;P(q[0],ty0+q[1],cc);P(q[0],ty0+q[1]+1,mul(cc,.85));});P(9,ty0+12,K.wht);P(10,ty0+12,K.wht);}
  else if(ou===12){var cy=ty0+7;for(var rr=11;rr<=17;rr++)for(var an=8;an<=172;an+=3){P(Math.round(rr*Math.cos(an*Math.PI/180)),Math.round(cy+rr*Math.sin(an*Math.PI/180)*.95),K.rb[(rr-11+fr)%7]);}
   [[-16,cy+3],[15,cy+3],[-12,cy+14],[11,cy+14],[0,cy+17]].forEach(function(q,i5){if((fr+i5)%2===0){P(q[0],q[1],K.wht);P(q[0]-1,q[1],K.gl2);P(q[0]+1,q[1],K.gl2);P(q[0],q[1]-1,K.gl2);P(q[0],q[1]+1,K.gl2);}});}}
 if(ou===6&&!back)wings();if(ou===7&&!back)wings7();if(ou>=8&&ou!==11&&!back)extra();if(ou>=13&&!back)extraN();
 if(capeC&&!back)cape();
 /* chân */
 if(!sitting||pose==='lounge'){var lh=pose==='lounge'?3:5,lf=0,rf=0,ll=0,rl=0;if(pose==='walk'){if(fr===1){lf=1;rf=-1;rl=1;}else if(fr===3){lf=-1;rf=1;ll=1;}}
  R(-3+lf,ll,3,lh-ll,pn,1);R(-3+lf,ll,3,1,SHOE);P(-3+lf+(lf>=0?3:-1),ll,SHOE);
  R(1+rf,rl,3,lh-rl,mul(pn,.85),1);R(1+rf,rl,3,1,SHOE);P(1+rf+3,rl,SHOE);}
 if(ou>=8&&!sitting){
  if(ou===9){R(-3+lf,2,3,1,K.blk);R(1+rf,2,3,1,K.blk);}
  if(ou===10){R(-3+lf,ll,3,1,K.gold);R(1+rf,rl,3,1,K.gold);P(-3+lf+(lf>=0?3:-1),ll,K.gold);P(1+rf+3,rl,K.gold);}
  if(ou===8){R(-3+lf,ll,3,2,K.gold);R(1+rf,rl,3,2,mul(K.gold,.85));}
  if(ou===11){R(-3+lf,3,3,1,K.gold);R(1+rf,3,3,1,K.gold);}
  if(ou===12){R(-3+lf,1,3,1,K.rb[fr%7]);R(1+rf,1,3,1,K.rb[(fr+3)%7]);R(-3+lf,3,3,1,K.rb[(fr+1)%7]);R(1+rf,3,3,1,K.rb[(fr+4)%7]);}}
 if(ou===0&&!sitting){R(-3+lf,ll,3,2,mul(sk,.92));R(1+rf,rl,3,2,mul(sk,.82));for(var gx=0;gx<3;gx++){if(gx%2===0){P(-3+lf+gx,ll+2,sk);P(1+rf+gx,rl+3,sk);}else{P(-3+lf+gx,ll+3,pn);P(1+rf+gx,rl+2,mul(pn,.85));}}}
 var ty0=5+bob;
 /* thân */
 R(-4,ty0,8,8,sh,1);R(-4,ty0,8,1,mul(pn,.9));if(!back){R(-1,ty0+7,3,1,mul(sh,1.25));P(0,ty0+6,mul(sh,1.15));}
 if(ou===0){R(-4,ty0+1,2,1,mul(sh,.82));R(0,ty0+3,3,3,rgb('#6f8794'));P(1,ty0+4,rgb('#cfc8b4'));R(-3,ty0+1,2,2,rgb('#a58a5a'));P(-2,ty0+5,sk);P(-1,ty0+5,mul(sk,.9));P(-1,ty0+6,mul(sk,.9));P(3,ty0+2,sk);P(3,ty0+1,mul(sk,.9));[-4,-2,1,3].forEach(function(tx){P(tx,ty0,0);});P(-3,ty0+1,mul(sh,.7));R(-2,ty0+7,4,1,mul(sh,.78));}
 if(ou===2||ou===3){var HD=mul(sh,.86),WH=rgb('#f4efe4');
  if(back){R(-4,ty0+2,8,6,HD,1);R(-3,ty0+3,6,1,mul(sh,.7));}
  else{R(-5,ty0+6,10,2,HD,1);R(-5,ty0+7,10,1,mul(sh,.72));R(-3,ty0+5,6,1,mul(sh,.7));P(-2,ty0+4,WH);P(2,ty0+4,WH);R(-2,ty0+1,1,3,WH);R(2,ty0+1,1,3,WH);P(-2,ty0,WH);P(2,ty0,WH);R(-3,ty0+1,6,2,mul(sh,.78));P(0,ty0+1,mul(sh,.65));P(0,ty0+2,mul(sh,.65));}
  R(-4,ty0,8,1,mul(sh,.74));}
 if(ou===1){R(-5,ty0+5,10,2,OC.scarf,1);R(-5,ty0+6,10,1,mul(OC.scarf,1.15));if(!back)R(2,ty0-1,2,6,mul(OC.scarf,.82));}
 if(ou===4){var GD=OC.gold,ER=rgb('#f7f2ea'),EK=rgb('#2b2b30');R(-4,ty0,8,1,GD);R(-4,ty0+1,8,1,mul(GD,.8));R(-4,ty0+2,1,5,GD);R(3,ty0+2,1,5,mul(GD,.85));if(!back){for(var bi=0;bi<3;bi++)P(0,ty0+2+bi*2,GD);R(-1,ty0+1,3,1,mul(sh,1.35));}
  R(-6,ty0+6,12,2,ER,1);R(-6,ty0+7,12,1,mul(ER,.88));[-5,-3,-1,1,3,5].forEach(function(xx,ii){P(xx,ty0+6+(ii%2),EK);});R(-6,ty0+1,2,5,mul(sh,1.08));R(-6,ty0,2,1,GD);R(4,ty0,2,1,GD);}
 if(ou===5){var SV=OC.silver;R(-4,ty0,8,1,SV);R(-4,ty0+1,8,1,mul(SV,.75));R(-4,ty0+2,1,5,SV);R(3,ty0+2,1,5,mul(SV,.8));R(-5,ty0+6,10,2,mul(SV,1.02),1);R(-5,ty0+7,10,1,mul(SV,.8));
  if(!back){P(0,ty0+5,rgb('#6fb3ff'));P(-1,ty0+5,SV);P(1,ty0+5,SV);P(0,ty0+4,SV);}
  [[-3,ty0+2],[2,ty0+3],[-2,ty0+4],[1,ty0+2],[3,ty0+5],[-3,ty0+5]].forEach(function(q,ii){if((fr+ii)%3)P(q[0],q[1],OC.star);});}
 if(ou===7){var GD7=OC.gold,ER7=OC.pearl;R(-4,ty0,8,1,GD7);R(-4,ty0+1,8,1,mul(GD7,.8));R(-4,ty0+2,1,5,GD7);R(3,ty0+2,1,5,mul(GD7,.85));R(-3,ty0+1,6,1,mul(GD7,1.05));P(0,ty0+1,OC.ruby);
  if(!back){for(var bi7=0;bi7<3;bi7++)P(0,ty0+2+bi7*2,GD7);P(-1,ty0+4,OC.sapph);P(1,ty0+4,OC.emer);P(0,ty0+5,OC.amet);}
  R(-7,ty0+6,14,3,ER7,1);R(-7,ty0+8,14,1,mul(ER7,.86));[-6,-4,-2,0,2,4,6].forEach(function(xx,ii){P(xx,ty0+6+(ii%2),rgb('#2b2b30'));});R(-8,ty0+5,3,4,GD7,1);R(5,ty0+5,3,4,mul(GD7,.85),1);P(-7,ty0+8,OC.ruby);P(6,ty0+8,OC.sapph);R(-8,ty0+9,3,1,OC.star);R(5,ty0+9,3,1,OC.star);}
 if(ou>=4&&ou<7){var ep=ou===5?OC.silver:OC.gold;R(-6,ty0+6,3,2,ep,1);R(3,ty0+6,3,2,mul(ep,.85));}
 if(ou===6){R(-4,ty0+7,8,1,OC.star);R(-4,ty0,8,1,OC.star);P(0,ty0+4,OC.ruby);}
 if(ou>=13)torsoN();
 if(ou===8){for(var y8=ty0+1;y8<=ty0+7;y8++)for(var x8=-4;x8<=3;x8++){if(((x8+y8)&1)===0)P(x8,y8,mul(sh,1.3));else if(y8%2===0)P(x8,y8,mul(sh,.78));}
  R(-4,ty0+1,8,1,K.gold);R(-4,ty0+7,8,1,mul(K.gold,.8));if(!back){P(0,ty0+1,OC.ruby);P(-1,ty0+1,K.gl2);P(1,ty0+1,K.gl2);}
  R(-7,ty0+6,3,2,K.gold,1);R(4,ty0+6,3,2,mul(K.gold,.85),1);P(-7,ty0+8,K.gold);P(-6,ty0+8,K.gold);P(-8,ty0+7,K.gold);P(5,ty0+8,K.gold);P(6,ty0+8,K.gold);P(7,ty0+7,K.gold);}
 if(ou===9){R(-4,ty0+1,2,1,K.blk);R(-4,ty0+4,3,1,K.blk);R(-4,ty0+6,2,1,K.blk);R(2,ty0+1,2,1,K.blk);R(1,ty0+4,3,1,K.blk);R(2,ty0+6,2,1,K.blk);
  if(!back){R(-1,ty0+1,3,5,K.wht);R(-1,ty0+3,3,1,mul(K.wht,.8));}else{R(-1,ty0+2,2,1,K.blk);R(0,ty0+5,2,1,K.blk);}
  R(-4,ty0+7,8,1,K.blk);}
 if(ou===10){if(!back){R(-2,ty0+1,4,6,K.wht);for(var e10=0;e10<4;e10++){P(-2+e10,ty0+1+((e10%2)?1:0),mul(K.wht,.78));P(-2+e10,ty0+3+((e10%2)?1:0),mul(K.wht,.78));P(-2+e10,ty0+5+((e10%2)?1:0),mul(K.wht,.78));}}
  else{for(var e11=0;e11<8;e11++)R(-4+e11,ty0+1+(e11%2)*2,1,2,mul(sh,(e11%2)?.8:1.25));}
  R(-4,ty0+7,8,1,K.gold);R(-4,ty0,8,1,K.gold);}
 if(ou===11){var GN=K.gold;R(-4,ty0,8,1,GN);R(-4,ty0+2,1,5,GN);R(3,ty0+2,1,5,mul(GN,.85));
  if(!back){R(-3,ty0+6,6,2,K.wht,1);R(-2,ty0+4,4,2,K.wht,1);R(-1,ty0+3,2,1,K.wht,1);P(-2,ty0+6,mul(K.wht,.8));P(1,ty0+6,mul(K.wht,.8));P(-1,ty0+4,mul(K.wht,.8));P(0,ty0+5,OC.sapph);P(0,ty0+2,GN);P(0,ty0+1,GN);}
  else{R(-1,ty0+1,2,6,mul(sh,.7));}
  R(-6,ty0+6,3,2,GN,1);R(3,ty0+6,3,2,mul(GN,.85),1);P(-6,ty0+5,GN);P(-4,ty0+5,GN);P(3,ty0+5,GN);P(5,ty0+5,GN);}
 if(ou===12){for(var y12=ty0;y12<=ty0+7;y12++)for(var x12=-4;x12<=3;x12++){P(x12,y12,K.rb[(((x12+y12)>>1)+fr+140)%7]);}
  [[-3,ty0+6],[1,ty0+4],[-1,ty0+2],[2,ty0+6],[-3,ty0+2]].forEach(function(q,i3){if((fr+i3)%2)P(q[0],q[1],K.wht);});R(-4,ty0+7,8,1,K.wht);}
 if(ac===4){R(-4,ty0+6,8,2,aC,1);R(2,ty0+1,2,6,mul(aC,.85));}
 /* tay */
 var aL=0,aR=0;if(pose==='walk'){if(fr===1){aL=1;aR=-1;}else if(fr===3){aL=-1;aR=1;}}
 if(sitting){R(-6,ty0+1,2,6,sh,1);R(4,ty0+1,2,6,mul(sh,.82));}
 else{R(-6,ty0+1+aL,2,6,mul(sh,1.05));R(-6,ty0-1+aL,2,2,sk);
  if(pose==='wave'||arm){var wv=fr?1:0;R(4+wv,ty0+7,2,6,mul(sh,.82));R(4+wv,ty0+13,2,2,sk);}else{R(4,ty0+1+aR,2,6,mul(sh,.82));R(4,ty0-1+aR,2,2,mul(sk,.9));}}
 if(sitting&&arm){var wv2=fr?1:0;R(4+wv2,ty0+7,2,7,mul(sh,.82));R(4+wv2,ty0+14,2,2,sk);}
 if(ou===6&&back)wings();if(ou===7&&back)wings7();if(ou>=8&&ou!==11&&back)extra();if(ou>=13&&back)extraN();
 if(capeC&&back)cape();
 /* đầu */
 var hy=13+bob+hdy,hx=hdx;
 function H(x,y,w,h,c,s2){R(x+hx,y,w,h,c,s2);}
 H(-4,hy,8,1,sk,1);for(var r=1;r<=9;r++)H(-6,hy+r,12,1,sk,1);H(-5,hy+10,10,1,sk,1);H(-4,hy+11,8,1,sk,1);
 H(-4,hy,8,1,mul(sk,.88));
 if(!back){
  if(pose==='rest'){H(0,hy+4,2,1,EYE);H(3,hy+4,2,1,EYE);H(0,hy+3,1,1,EYE);H(4,hy+3,1,1,EYE);P(2+hx,hy+2,rgb('#b24a44'));P(3+hx,hy+2,rgb('#b24a44'));}
  else{H(0,hy+3,2,3,EYE);H(3,hy+3,2,3,EYE);P(0+hx,hy+5,WHITE);P(3+hx,hy+5,WHITE);H(0,hy+2,1,1,rgb('#f09a9a'));H(4,hy+2,1,1,rgb('#f09a9a'));P(2+hx,hy+1,rgb('#b24a44'));P(3+hx,hy+1,rgb('#b24a44'));P(5+hx,hy+2,mul(sk,.85));}
 }
 /* tóc */
 var top=hy+11;
 if(!back){
  H(-5,top,10,1,hc,1);H(-6,top-1,12,1,hc,1);H(-6,top-2,12,1,hc,1);H(-6,top-3,11,1,hc,1);
  H(-6,hy+3,2,6,hc,1);H(-5,hy+9,3,1,hc,1);H(4,top-4,2,2,hc,1);P(5+hx,top-5,hc);
  H(-3,top-4,4,1,hc,1);H(-5,top-5,3,1,mul(hc,.9));
  if(st===1){H(-8,hy-4,3,13,hc,1);H(-6,hy-4,1,8,mul(hc,.8));H(5,hy+1,1,8,hc);}
  if(st===2){blob(b,AX+(fl?1:-2)+hx*(fl?-1:1),AY-(top+3)-1,3,hc);blob(b,AX+(fl?1:-2)+hx*(fl?-1:1),AY-(top+3)-1,1,mul(hc,1.2));}
  if(st===3){for(var sx=-5;sx<=3;sx+=3){H(sx,top+1,1,2,hc);H(sx,top+3,1,1,hc);}H(-4,top,8,1,hc);}
  if(st===4){H(-8,hy+3,2,9,hc,1);H(-7,top,13,1,hc,1);H(-8,top-2,14,2,hc,1);H(-7,top+1,11,1,hc,1);for(var q=-6;q<5;q+=2)H(q,top+2,2,1,mul(hc,1.15));}
 }else{
  H(-6,hy+1,12,10,hc,1);H(-5,hy+10,10,1,hc,1);H(-4,top,8,1,hc,1);H(-5,top-3,10,1,mul(hc,1.15));H(-3,top-6,3,1,mul(hc,1.25));
  H(-6,hy,12,1,mul(hc,.85));
  if(st===1){H(-7,hy-6,14,8,hc,1);H(-6,hy-7,12,1,mul(hc,.8));}
  if(st===2){blob(b,AX+hx*(fl?-1:1)+(fl?0:-1),AY-(top+3)-1,3,hc);blob(b,AX+hx*(fl?-1:1)+(fl?0:-1),AY-(top+3)-1,1,mul(hc,1.2));}
  if(st===3){for(var sx2=-5;sx2<=3;sx2+=3){H(sx2,top+1,1,2,hc);H(sx2,top+3,1,1,hc);}}
  if(st===4){H(-8,hy,2,11,hc,1);H(-8,top-2,14,2,hc,1);H(-7,top,13,1,hc,1);}
 }
 /* phụ kiện */
 var DK=rgb('#2a2a30');
 if(ac===1&&!back&&pose!=='rest'){H(-1,hy+6,7,1,DK);H(-1,hy+2,1,4,DK);H(5,hy+2,1,4,DK);H(-1,hy+2,3,1,DK);H(3,hy+2,3,1,DK);}
 if(ac===2){H(-7,top-4,14,1,DK);H(-7,hy+3,2,6,aC,1);H(5,hy+3,2,6,mul(aC,.82));H(-7,top-3,1,4,DK);H(6,top-3,1,4,DK);H(-5,top+1,10,1,DK);}
 if(ac===3){H(-6,top-3,12,3,aC,1);H(-5,top,10,2,aC,1);H(-4,top+2,8,1,aC,1);if(!back){H(4,top-3,5,1,mul(aC,.8));H(5,top-4,4,1,mul(aC,.75));}}
 if(ou===7){var HL=OC.star;H(-4,top+16,8,2,HL);H(-6,top+15,2,2,HL);H(4,top+15,2,2,HL);H(-8,top+12,2,3,HL);H(6,top+12,2,3,HL);H(-6,top+11,2,1,HL);H(4,top+11,2,1,HL);
  var CG=OC.gold;H(-5,top-1,10,3,CG,1);H(-5,top+1,10,1,mul(CG,.8));H(-5,top+2,1,3,CG);H(-3,top+2,1,5,CG);H(-1,top+2,2,8,CG);H(2,top+2,1,5,CG);H(4,top+2,1,3,CG);
  H(-3,top,1,1,OC.sapph);H(-1,top,2,1,OC.ruby);H(2,top,1,1,OC.emer);P(0+hx,top+10,OC.pearl);P(1+hx,top+10,OC.pearl);P(1+hx,top+11,OC.star);P(-3+hx,top+7,OC.pearl);P(2+hx,top+7,OC.pearl);P(-5+hx,top+5,OC.pearl);P(4+hx,top+5,OC.pearl);H(-1,top+5,2,2,OC.ruby);
  H(5,top+3,2,7,OC.c7,1);H(6,top+9,1,2,OC.ruby);}
 else if(ou>=4&&ou<7){var cg=ou===5?OC.silver:OC.gold;H(-5,top-1,10,2,cg,1);H(-5,top+1,1,2,cg);H(-2,top+1,1,3,cg);H(1,top+1,1,3,cg);H(4,top+1,1,2,cg);
  if(ou===4){P(-2+hx,top+3,OC.leaf);P(1+hx,top+3,OC.leaf);P(-3+hx,top+2,OC.leaf);P(4+hx,top+2,OC.leaf);}
  else{P(-2+hx,top+4,OC.ruby);P(1+hx,top+4,OC.ruby);P(-2+hx,top,OC.ruby);}}
 if(ou===8){var CR=mul(sh,1.15);H(-6,top+1,2,2,K.hn);H(-7,top+3,2,2,K.hn);H(-8,top+5,1,3,K.hn);H(4,top+1,2,2,K.hn);H(5,top+3,2,2,K.hn);H(7,top+5,1,3,K.hn);
  H(-6,top-1,12,1,K.gold);H(-1,top+1,2,5,CR);H(-1,top+6,2,1,K.gold);P(0+hx,top+7,rgb('#ff9a1c'));P(0+hx,top+8,rgb('#ffe03a'));P(-3+hx,top-1,OC.ruby);P(2+hx,top-1,OC.ruby);}
 if(ou===9){H(-6,top-1,12,2,sh,1);H(-3,top-1,1,2,K.blk);H(0,top-1,1,2,K.blk);H(3,top-1,1,2,K.blk);
  H(-6,top+1,3,2,sh);H(-5,top+3,2,1,sh);H(-5,top+4,1,1,K.blk);H(-5,top+2,1,1,K.pk);H(3,top+1,3,2,sh);H(3,top+3,2,1,sh);H(4,top+4,1,1,K.blk);H(4,top+2,1,1,K.pk);}
 if(ou===10){H(-6,top-1,12,1,K.gold);H(-5,top,10,1,K.wht,1);H(-5,top+1,10,2,K.wht,1);H(-4,top+3,2,2,K.wht);H(-1,top+3,2,4,K.wht);H(2,top+3,2,2,K.wht);H(-6,top+1,1,2,mul(K.wht,.85));H(5,top+1,1,2,mul(K.wht,.85));
  H(-1,top-2,3,1,K.gold);H(0,top-3,2,1,K.gold);P(1+hx,top-4,mul(K.gold,.8));P(0+hx,top+7,K.gl2);}
 if(ou===11){var HT=rgb('#2a1048');H(-7,top-1,14,2,HT,1);H(-6,top+1,12,1,HT,1);H(-5,top+2,10,1,HT,1);H(-3,top+3,6,1,HT,1);
  H(-7,top-1,14,1,K.gold);H(-8,top,1,1,HT);H(7,top,1,1,HT);H(-8,top+1,1,2,HT);H(7,top+1,1,2,HT);
  P(-6+hx,top+1,K.gold);P(5+hx,top+1,K.gold);P(-1+hx,top+1,OC.ruby);P(0+hx,top+1,OC.ruby);
  H(3,top+3,2,2,K.wht);H(4,top+5,2,2,K.wht);H(5,top+7,2,2,K.wht);H(6,top+9,1,2,K.wht);P(5+hx,top+6,rgb('#3ac8ff'));P(6+hx,top+8,rgb('#3de06a'));}
 if(ou===12){for(var x13=-6;x13<6;x13++)H(x13,top-1,1,1,K.rb[(x13+6+fr)%7]);
  [-4,3].forEach(function(sx0,i4){H(sx0,top+1,1,4,K.wht);var stc=K.rb[(fr+i4*3)%7];H(sx0-1,top+5,3,1,stc);H(sx0,top+4,1,3,stc);P(sx0+hx,top+5,K.wht);});
  if(!back&&pose!=='rest'){H(-1,hy+2,3,4,K.rb[0]);H(3,hy+2,3,4,K.rb[4]);H(-1,hy+6,7,1,K.blk);H(-1,hy+1,3,1,K.blk);H(3,hy+1,3,1,K.blk);P(-1+hx,hy+5,K.wht);P(3+hx,hy+5,K.wht);}}
 if(ou>=13)headN();
 if(ou===6){for(var hxx=-4;hxx<=3;hxx++)H(hxx,top+6,1,1,OC.star);H(-5,top+5,1,1,OC.star);H(4,top+5,1,1,OC.star);}
 outline(b,.38);
 return {cv:b.canvas(),ax:AX,ay:AY};}
/* ===== LEGENDARY IELTS CHAMPION: sprite sư tử trắng có cánh + kỵ sĩ (cache theo hướng/tư thế/khung). Chỉ hiện với người được thầy cấp (LEG_NAMES) và tài khoản thầy ===== */
var LEG_NAMES=['thầy long','thay long','thầy long ielts','teacher long'];/* tên học sinh được cấp skin, viết thường, ví dụ ['an','minh anh'] */
function legendOK(p){try{if(p.mine&&window.CLS_AUTH&&window.CLS_AUTH.isOwner)return true;var n=String(p.name||'').trim().toLowerCase();return LEG_NAMES.indexOf(n)>=0;}catch(e){return false;}}
var LEGP={W:'#fffdf6',C:'#efe3c8',C2:'#c9b68c',G:'#f0c84a',G2:'#b8892a',GL:'#fff1c4',R:'#c8323a',R2:'#7a1620',RH:'#e0555c',K:'#15121c',J:'#e5434d',B:'#3d8bff',E:'#2fd27a',PK:'#e0868a'};
var LEGTITLE=null;
function legTitle(){if(LEGTITLE)return LEGTITLE;var W=76,H=12,c=document.createElement('canvas');c.width=W;c.height=H;var q=c.getContext('2d');
 var t=document.createElement('canvas');t.width=W;t.height=H;var tq=t.getContext('2d');tq.font='bold 8px Tahoma,Arial,sans-serif';tq.textBaseline='middle';tq.textAlign='center';tq.fillStyle='#fff';tq.fillText('Chúa Tể Tri Thức',W/2,H/2+.5);
 var d=tq.getImageData(0,0,W,H).data;q.fillStyle='#2a0610';q.fillRect(0,1,W,H-2);q.fillStyle='#ffd24a';q.fillRect(0,0,W,1);q.fillRect(0,H-1,W,1);q.fillRect(0,1,1,H-2);q.fillRect(W-1,1,1,H-2);
 q.fillStyle='#8a5a10';q.fillRect(1,H-2,W-2,1);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>110){q.fillStyle=y<H/2?'#fff1c4':'#ffd24a';q.fillRect(x,y,1,1);}
 LEGTITLE=c;return c;}
function genLegend(L,dir,pose,fr){
 var OW=96,OH=100,oc=document.createElement('canvas');oc.width=OW;oc.height=OH;var g=oc.getContext('2d');
 function r(x,y,w,h,col){g.fillStyle=LEGP[col]||col;g.fillRect(Math.round(x),Math.round(y),w,h);}
 function px(x,y,col){r(x,y,1,1,col);}
 function ell(cx,cy,rx,ry,c0,c1,c2){for(var y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(var x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){var dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,d=dx*dx+dy*dy;if(d>1)continue;var n=-(dx*.55+dy*.8);px(x,y,n>.35?c0:(n<-.3?c2:c1));}}
 function inPoly(x,y,p){var ins=false;for(var i=0,j=p.length-1;i<p.length;j=i++){var xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins;}return ins;}
 function poly(p,fn){var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;p.forEach(function(q){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);});for(var y=Math.floor(y0);y<=Math.ceil(y1);y++)for(var x=Math.floor(x0);x<=Math.ceil(x1);x++){if(!inPoly(x+.5,y+.5,p))continue;var e=!inPoly(x+1.5,y+.5,p)||!inPoly(x-.5,y+.5,p)||!inPoly(x+.5,y+1.5,p)||!inPoly(x+.5,y-.5,p);px(x,y,fn(x,y,e));}}
 var walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,br=(!walk&&(fr|0)%2)?1:0,fl=walk?[3,0,-3,0][f]:((fr|0)%2?2.4:-2.4),tw=walk?(f%2):((fr|0)%2);
 function leg(x,p,far){var dx=[2,0,-2,0][p],lift=(p===1)?3:0,c0=far?'#c9b68c':'#fffdf6',c1=far?'#b9a57e':'#ece0c4';r(x+dx,62-lift,5,9,c1);r(x+dx,62-lift,2,9,c0);r(x+dx-1,64-lift,1,3,c1);r(x+dx,66-lift,5,2,far?'G2':'G');r(x+dx-1,69-lift,7,3,far?'#b9a57e':'#e3d4ae');px(x+dx,71-lift,'C2');px(x+dx+2,71-lift,'C2');px(x+dx+4,71-lift,'C2');}
 function wingF(bx,by2,fl2,far){var a0=far?'#d2c29c':'#fffdf6',a1=far?'#b9a57e':'#efe3c8';ell(bx,by2,6,5,a0,a1,far?'#9a8a66':'#c9b68c');
  for(var pass=0;pass<2;pass++)for(var i=0;i<9;i++){var a=-3.0+i*.2+fl2*.07+(pass?.08:0),Ln=(pass?15:30)-i*(pass?.6:1.8);for(var s=3;s<=Ln;s++){var w=s<Ln*.55?3:(s<Ln*.85?2:1),x=bx+Math.cos(a)*s,y=by2+Math.sin(a)*s,tip=(s>Ln-2.2)&&!pass;r(x,y,w,w,tip?(far?'G2':'G'):(((i+pass)%2)?a1:a0));}}}
 g.save();g.translate(0,16);
 wingF(47,46+by,fl,true);
 for(var i=0;i<12;i++){var x=19-i*.9,y=53+by-Math.sin(i/12*2.6)*11-(i>7?tw:0);r(x,y,3,3,i%3?'C':'W');}
 ell(8,40+by-tw,3.5,4.5,'#ffe27a','#f0c84a','#b8892a');
 leg(29,(f+2)%4,true);leg(44,f,true);
 ell(38,58+by-br*.5,19,10+br*.5,'#fffdf6','#efe3c8','#c9b68c');ell(26,59+by,10,11,'#fffdf6','#efe3c8','#c9b68c');ell(52,56+by,10,11,'#fffdf6','#efe3c8','#c9b68c');ell(57,50+by,8,9,'#fffdf6','#efe3c8','#c9b68c');
 leg(20,f,false);leg(49,(f+2)%4,false);
 r(30,50+by,22,10,'R2');r(30,50+by,22,1,'RH');r(30,59+by,22,1,'G');for(var sx=30;sx<52;sx+=3)r(sx,60+by,2,1,'G');px(34,54+by,'G');px(40,54+by,'G');px(46,54+by,'G');px(37,56+by,'G');px(43,56+by,'G');
 var fw=walk?[2,0,-2,0][f]:0;
 poly([[38,31+by],[50,31+by],[53,40+by],[51,50+by],[41,55+by],[27,53+by],[13,47+fw+by],[24,43+by],[33,38+by]],function(x,y,e){if(e)return 'G';var k=((x*1.0+y*0.9)|0)%8;if(k<2)return 'R2';if(((x+y)|0)%11===0)return 'RH';return 'R';});
 wingF(43,47+by,fl,false);
 ell(60,45+by,11,13,'#f6e7bd','#e3cc94','#b99a58');
 for(var k=0;k<14;k++){var a=1.6+k*.3,x0=60+Math.cos(a)*11,y0=45+by+Math.sin(a)*13;for(var s=0;s<5;s++)r(x0+Math.cos(a)*s,y0+Math.sin(a)*s,2,2,s>2?'G':(k%2?'#f6e7bd':'#e3cc94'));}
 ell(66,47+by,7,7,'#fffdf6','#f1e6cc','#cdb98f');ell(71,50+by,4.5,3.5,'#fbf3df','#f1e6cc','#cdb98f');
 r(74,47+by,3,2,'#d9777c');px(75,47+by,'#8a3a40');r(69,53+by,6,1,'#8a4a40');px(70,54+by,'W');
 r(66,43+by,3,3,'#e8a52a');r(67,44+by,2,2,'K');px(66,43+by,'W');r(65,41+by,5,1,'#9a8a66');
 ell(57,34+by,3,3,'#e3cc94','#e3cc94','#b99a58');px(57,34+by,'PK');
 r(66,37+by,2,6,'G');px(67,40+by,'B');ell(63,50+by,3,4,'#ffe27a','#f0c84a','#b8892a');px(63,50+by,'J');
 r(53,57+by,8,2,'G');ell(57,63+by,4,5,'#ffe27a','#f0c84a','#b8892a');px(57,62+by,'J');px(57,66+by,'E');
 var rb=by;
 r(39,31+rb,12,13,'R');r(39,31+rb,3,13,'RH');r(49,31+rb,2,13,'R2');r(44,33+rb,2,11,'G');r(39,40+rb,12,2,'G');px(44,40+rb,'J');px(45,41+rb,'B');
 r(38,30+rb,14,3,'W');px(41,31+rb,'K');px(44,32+rb,'K');px(47,31+rb,'K');px(50,32+rb,'K');
 r(42,43+rb,8,4,'R2');r(46,46+rb,4,5,'K');r(46,46+rb,4,1,'G');
 ell(44,24+rb,6,6.5,'#fde6c8','#f6d2b0','#d8a67c');
 ell(44,20+rb,7,4.5,'#3a2a22','#1c1410','#0e0a08');r(38,20+rb,13,2,'#1c1410');r(38,21+rb,2,6,'#1c1410');r(49,21+rb,2,5,'#1c1410');
 r(41,25+rb,2,3,'K');px(41,25+rb,'W');r(46,25+rb,2,3,'K');px(46,25+rb,'W');r(40,28+rb,2,1,'#f0a0a0');r(48,28+rb,2,1,'#f0a0a0');r(43,29+rb,3,1,'#b0524a');
 r(38,14+rb,13,3,'G');r(38,16+rb,13,1,'G2');r(38,10+rb,2,4,'G');r(43,8+rb,3,6,'G');r(49,10+rb,2,4,'G');r(44,9+rb,1,4,'GL');px(44,15+rb,'J');px(40,15+rb,'B');px(48,15+rb,'E');px(44,7+rb,'W');px(39,9+rb,'W');px(50,9+rb,'W');
 r(46,36+rb,4,4,'R');px(47,40+rb,'#fde6c8');
 r(48,39+rb,9,7,'R2');r(48,39+rb,9,1,'G');r(48,45+rb,9,1,'G');r(48,39+rb,1,7,'G');r(56,40+rb,1,5,'GL');r(50,41+rb,4,1,'GL');r(50,43+rb,3,1,'GL');px(55,42+rb,'J');
 r(46,38+rb,3,3,'R');px(47,41+rb,'#fde6c8');
 g.restore();
 var FW=96,FH=80,fc=document.createElement('canvas');fc.width=FW;fc.height=FH;var q=fc.getContext('2d');q.imageSmoothingEnabled=false;
 var west=(dir==='sw'||dir==='nw');q.save();if(west){q.translate(FW,0);q.scale(-1,1);}q.drawImage(oc,0,-10);q.restore();
 var id=q.getImageData(0,0,FW,FH),d=id.data,out=q.createImageData(FW,FH),o=out.data;o.set(d);
 for(var y=0;y<FH;y++)for(var x=0;x<FW;x++){var p=(y*FW+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<FW-1&&d[p+4+3]>0)||(y>0&&d[p-FW*4+3]>0)||(y<FH-1&&d[p+FW*4+3]>0);if(nb){o[p]=36;o[p+1]=20;o[p+2]=12;o[p+3]=255;}}
 q.putImageData(out,0,0);
 
 return {cv:fc,ax:west?FW-42:42,ay:76};}
/* hiệu ứng động phía sau sprite (rẻ: vài ellipse + hạt): hào quang xoay, vòng ma thuật, lấp lánh, vệt sáng khi đi, XP/nguyệt quế khi o.cel>0 */
function legendFx(o,sx,sy){
 var t=tick,west=(o.dir==='sw'||o.dir==='nw'),hx=west?-1:1,walking=o.v>.01&&o.sitT===0,cel=o.cel>0?o.cel:0,gl=(.55+.2*Math.sin(t/12));
 g.globalCompositeOperation='lighter';g.globalAlpha=.55*gl+.2;g.drawImage(glowSpr(40,'255,200,70'),sx-44,sy-14,88,26);
 g.globalAlpha=.28+(cel?.35*Math.sin(cel/90*Math.PI):0);g.drawImage(glowSpr(30,'255,225,150'),sx-30+hx*8,sy-80,60,60);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(var rr=0;rr<2;rr++){var rx=36-rr*8,ry=10-rr*2.4;g.save();g.setLineDash([5-rr,3]);g.lineDashOffset=-(t/(2+rr))*(rr?-1:1);g.strokeStyle=rr?'#ffe27a':'#f0c84a';g.lineWidth=1;g.globalAlpha=.9;g.beginPath();g.ellipse(sx,sy+1,rx,ry,0,0,7);g.stroke();g.restore();}
 g.globalAlpha=1;
 var hxp=sx+hx*2,hyp=sy-62+(walking?(Math.floor(o.fr/4)%2):0);g.save();g.strokeStyle='#ffe27a';g.lineWidth=1;g.setLineDash([4,3]);g.lineDashOffset=-t/3;g.beginPath();g.ellipse(hxp,hyp,10,3,0,0,7);g.stroke();g.setLineDash([]);g.strokeStyle='rgba(255,241,196,.8)';g.beginPath();g.ellipse(hxp,hyp,7,2,0,t/20,t/20+4);g.stroke();g.restore();
 for(var k=0;k<7;k++){if((Math.floor(t/7)+k)%3===0)continue;var a=t/34+k*.9,X=Math.round(sx+Math.cos(a)*(30+(k%3)*4)),Y=Math.round(sy-34+Math.sin(a)*(22+(k%2)*5));g.fillStyle='#fff';g.fillRect(X,Y,1,1);g.fillStyle=k%2?'#ffd24a':'#fff1c4';g.fillRect(X-1,Y,1,1);g.fillRect(X+1,Y,1,1);g.fillRect(X,Y-1,1,1);g.fillRect(X,Y+1,1,1);}
 if(walking){for(var q=0;q<8;q++){var ph=(t*1.5+q*5)%34,xx=sx-hx*(8+ph*.55),yy=sy-8+(q%4)*2-ph*.1;g.globalAlpha=Math.max(0,1-ph/34);g.fillStyle=q%2?'#fff1c4':'#f0c84a';g.fillRect(Math.round(xx),Math.round(yy),Math.max(2,6-ph/8)|0,1);g.fillStyle='#fff';g.fillRect(Math.round(xx)-2,Math.round(yy)-2+((q*3)%3),1,1);}g.globalAlpha=1;}
 if(cel){var pr=1-cel/90,fade=Math.min(1,cel/30);g.globalAlpha=Math.max(0,1-pr)*fade;
  for(var i=0;i<14;i++){var an=i*.449+.1,len=6+pr*18,s0=8+pr*6;for(var s=s0;s<s0+len*.6;s++){g.fillStyle=i%2?'#f0c84a':'#fff1c4';g.fillRect(Math.round(sx+hx*8+Math.cos(an)*s*1.2),Math.round(sy-34+Math.sin(an)*s*.9),1,1);}}
  g.globalAlpha=fade;var ty=Math.round(sy-58-pr*8),GX={X:['10001','01010','00100','01010','10001'],P:['1110','1001','1110','1000','1000'],'+':['00100','00100','11111','00100','00100']},cx2=sx+(west?-40:30),str='XP+';
  for(var c=0;c<3;c++){var gl2=GX[str[c]];for(var j=0;j<5;j++)for(var kk=0;kk<gl2[j].length;kk++)if(gl2[j][kk]==='1'){g.fillStyle='#8a5a10';g.fillRect(cx2+kk+1,ty+j+1,1,1);g.fillStyle='#fff1c4';g.fillRect(cx2+kk,ty+j,1,1);}cx2+=gl2[0].length+1;}
  var gp=Math.min(1,pr*2.2);for(var sd=0;sd<2;sd++)for(var jj=0;jj<20;jj++){if(jj/20>gp)break;var an2=1.75+jj*.14,xl=sd?sx-Math.cos(an2)*34:sx+Math.cos(an2)*34,yl=sy-30+Math.sin(an2)*26;g.fillStyle=((jj+Math.floor(t/5))%4===0)?'#fff1c4':(jj%2?'#f0c84a':'#b8892a');g.fillRect(Math.round(xl),Math.round(yl)-2,3,2);g.fillRect(Math.round(xl)+(sd?-1:1),Math.round(yl),2,2);}
  g.globalAlpha=1;}
}

/* ===== TRẠNG NGUYÊN NHÍ (skin 41, 3000 XP): sprite chibi 4 hướng + diều chữ + chữ vàng ghép thành từ vựng; bấm Q thả diều ===== */
var TNFB=[['resilient','kiên cường'],['persevere','kiên trì'],['diligent','siêng năng'],['curious','tò mò, ham học'],['focus','tập trung'],['brave','dũng cảm'],['patient','kiên nhẫn'],['improve','tiến bộ'],['effort','nỗ lực'],['ambitious','có hoài bão']];
var TNC={};
function tnTxt(s,col,ol,sz){var k=s+'|'+col+'|'+ol+'|'+(sz||8),c=TNC[k];if(c)return c;var t=document.createElement('canvas'),tq=t.getContext('2d'),f='bold '+(sz||8)+'px Tahoma,Arial,sans-serif';tq.font=f;var W=Math.ceil(tq.measureText(s).width)+4,H=(sz||8)+4;t.width=W;t.height=H;tq.font=f;tq.textBaseline='middle';tq.fillStyle='#fff';tq.fillText(s,2,H/2+.5);var d=tq.getImageData(0,0,W,H).data;c=document.createElement('canvas');c.width=W+1;c.height=H+1;var q=c.getContext('2d');
 for(var p=0;p<2;p++){q.fillStyle=p?col:ol;for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>110)q.fillRect(x+(p?0:1),y+(p?0:1),1,1);}
 TNC[k]=c;return c;}
function tnPick(o){var w=null;
 if(o.mine&&window.I8_WORDS&&window.I8_WORDS.length){var pool=window.I8_WORDS.filter(function(d){return d&&/^[A-Za-z][A-Za-z' -]{2,11}$/.test(String(d.word||'').trim())&&(d.lit||d.fig);});
  if(pool.length){var d=pool[Math.floor(Math.random()*pool.length)],m=String(d.lit||d.fig||'').split(/[;,·\/]/)[0].trim();if(m.length>26)m=m.slice(0,25)+'…';w=[String(d.word).trim().toLowerCase(),m];}}
 if(!w){var T=o._tn||{},i=((T.i||0)+1+(o.name?o.name.length:0))%TNFB.length;w=TNFB[i];}
 return w;}
function tnState(o){var T=o._tn;if(!T){T=o._tn={i:Math.floor(Math.random()*TNFB.length),t0:tick,cd:-9999,burst:-9999,w:null};T.w=tnPick(o);}
 if(tick-T.t0>=330){T.i=(T.i+1)%TNFB.length;T.w=tnPick(o);T.t0=tick;}return T;}
function tnSkill(o){var T=tnState(o);if(tick-T.cd<450)return false;T.cd=tick;T.burst=tick;T.w=tnPick(o);T.t0=tick;if(window.I8_SND){try{I8_SND.sfx('unlock');}catch(e){}}return true;}
function genTN(L,dir,pose,fr){
 var W=22,H=36,OX=2,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d');
 var back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw'),walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,sit=(pose==='sit'||pose==='lounge'||pose==='rest');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 function B(x,y,w,h,c){R(x,y-by,w,h,c);}
 var HR='#1b1420',SK='#f6d2b0',SK0='#e0a67e',T='#b88a55',T2='#d7ab72',T0='#8a6038',BR='#6b3f22',BL='#3b6fb5',GD='#f0c84a',PT='#6b7a5a';
 var ll=(walk&&f===1)?1:0,rl=(walk&&f===3)?1:0;
 if(sit){R(4,22,3,3,PT);R(9,22,3,3,PT);R(3,25,4,2,BR);R(9,25,4,2,BR);}
 else{R(4,22-ll,3,5,PT);R(9,22-rl,3,5,PT);R(4,27-ll,3,1,SK);R(9,27-rl,3,1,SK);R(3,28-ll,4,2,BR);R(9,28-rl,4,2,BR);}
 if(back){B(4,4,8,10,HR);B(2,6,2,7,HR);B(12,6,2,7,HR);B(3,3,3,3,HR);B(10,3,3,3,HR);B(6,2,4,2,HR);B(6,14,4,1,SK0);}
 else{B(3,3,3,3,HR);B(10,3,3,3,HR);B(4,4,8,3,HR);B(2,6,2,6,HR);B(12,6,2,6,HR);B(6,2,4,2,HR);B(4,7,8,6,SK);B(5,9,2,2,HR);B(9,9,2,2,HR);B(5,9,1,1,'#ffffff');B(9,9,1,1,'#ffffff');B(4,11,1,1,'#f0a090');B(11,11,1,1,'#f0a090');B(7,12,2,1,'#b4504a');}
 B(4,13,8,9,T);if(!back){B(4,13,8,1,T0);B(7,14,2,7,T0);B(7,19,2,2,GD);}B(4,19,8,2,BL);
 B(2,14,2,7,T);B(12,14,2,5,T);B(2,14,1,7,T2);B(2,21,2,2,SK);B(12,19,2,2,SK);
 if(!back){B(0,18,4,5,BR);B(0,18,4,1,'#9a5f36');B(0,19,1,3,'#f4ead0');B(1,18,1,5,'#3d2412');B(3,19,1,1,GD);}
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d=id.data,out=g2.createImageData(W,H),o=out.data;o.set(d);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<W-1&&d[p+4+3]>0)||(y>0&&d[p-W*4+3]>0)||(y<H-1&&d[p+W*4+3]>0);if(nb){o[p]=20;o[p+1]=13;o[p+2]=28;o[p+3]=255;}}
 g2.putImageData(out,0,0);
 return {cv:fc,ax:west?W-10:10,ay:32};}
/* ===== TRI ÂN SỐ 7 (skin 42, 3000 XP): tiền đạo áo đỏ số 7, bóng vàng theo mốc bàn thắng học tập; bấm Q hoặc bấm vào mình để SIUUU ===== */
var SRC={},SRAUD=null,HKCTX=null;
function srGoals(){var s=window.I8_STATS||{};if(!(s.reads|0)&&!(s.listens|0)&&!(s.essays|0)&&!(s.reviews|0)){try{s=I8_ACH.mine().stats||s;}catch(e){}}return Math.min(1000,((s.reads|0)+(s.listens|0)+(s.essays|0)+(s.reviews|0)));}
function srTier(n){return n>=1000?3:n>=300?2:n>=100?1:0;}
function srState(o){var S=o._sr;if(!S)S=o._sr={t0:-9999,cd:-9999};return S;}
function srCel(o){var S=o._sr;return !!S&&tick-S.t0>=36&&tick-S.t0<110;}
function srPlay(o){var S=srState(o);S.t0=tick;
 try{if(!SRAUD){SRAUD=new Audio('audio/siuu.mp3');SRAUD.preload='auto';}SRAUD.currentTime=0;var pr=(window.I8_SND&&I8_SND.prefs&&I8_SND.prefs().sfx===false)?null:SRAUD.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
function srSkill(o){var S=srState(o);if(tick-S.cd<150)return false;S.cd=tick;srPlay(o);
 try{if(o.mine&&hooks&&hooks.onEmote)hooks.onEmote(o.id,'⚽ SIUUU',0);}catch(e){}
 return true;}
function genSR(L,dir,pose,fr,arm){
 var W=26,H=36,OX=4,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d');
 var back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw'),walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,sit=(pose==='sit'||pose==='lounge'||pose==='rest');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 function B(x,y,w,h,c){R(x,y-by,w,h,c);}
 var HR='#1b1420',SK='#f6d2b0',SK0='#e0a67e',JR='#d62839',JR0='#8f1626',WH='#f6f2ea',GD='#f0c84a',SH='#f6f2ea',BT='#222222';
 var ll=(walk&&f===1)?1:0,rl=(walk&&f===3)?1:0;
 if(sit){R(4,22,3,3,SH);R(9,22,3,3,SH);R(3,25,4,2,BT);R(9,25,4,2,BT);}
 else{R(4,22-ll,3,3,SH);R(9,22-rl,3,3,SH);R(4,25-ll,3,2,SK);R(9,25-rl,3,2,SK);R(4,25-ll,3,1,WH);R(9,25-rl,3,1,WH);R(3,27-ll,4,3,BT);R(9,27-rl,4,3,BT);}
 if(back){B(4,4,8,10,HR);B(2,6,2,7,HR);B(12,6,2,7,HR);B(3,3,3,3,HR);B(10,3,3,3,HR);B(6,2,4,2,HR);B(6,14,4,1,SK0);B(3,6,10,2,WH);}
 else{B(3,3,3,3,HR);B(10,3,3,3,HR);B(4,4,8,3,HR);B(2,6,2,5,HR);B(12,6,2,5,HR);B(6,2,4,2,HR);B(4,7,8,6,SK);B(3,6,10,2,WH);B(5,9,2,2,HR);B(9,9,2,2,HR);B(5,9,1,1,'#ffffff');B(9,9,1,1,'#ffffff');B(7,12,2,1,'#b4504a');}
 B(4,13,8,9,JR);B(4,13,8,1,JR0);B(4,21,8,1,JR0);
 /* số 7 trắng */
 if(back){[[6,15],[7,15],[8,15],[9,15],[9,16],[8,17],[8,18],[7,19],[7,20]].forEach(function(p){B(p[0],p[1],1,1,WH);});}
 else{[[6,15],[7,15],[8,15],[8,16],[7,17],[7,18],[7,19]].forEach(function(p){B(p[0],p[1],1,1,WH);});}
 if(arm){B(-2,13,6,2,JR);B(12,13,6,2,JR);B(-4,13,3,2,SK);B(17,13,3,2,SK);B(2,14,2,3,JR);B(12,14,2,3,JR);}
 else{B(2,14,2,7,JR);B(12,14,2,7,JR);B(2,14,1,7,'#e8505e');B(2,21,2,2,SK);B(12,21,2,2,SK);}
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d=id.data,out=g2.createImageData(W,H),o=out.data;o.set(d);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<W-1&&d[p+4+3]>0)||(y>0&&d[p-W*4+3]>0)||(y<H-1&&d[p+W*4+3]>0);if(nb){o[p]=20;o[p+1]=13;o[p+2]=28;o[p+3]=255;}}
 g2.putImageData(out,0,0);
 return {cv:fc,ax:west?W-14:14,ay:32};}
function srTxt(s,col,ol){var k=s+col+ol,c=SRC[k];if(c)return c;return SRC[k]=tnTxt(s,col,ol,11);}
function srBall(x,y,tier){var A=['#f6f2ea','#d98a4a','#cfd6df','#f0c84a'][tier],D=['#444','#7a4318','#6b7686','#b07814'][tier];
 g.fillStyle='#140d1c';g.fillRect(x-3,y-2,6,5);g.fillRect(x-2,y-3,4,7);g.fillStyle=A;g.fillRect(x-2,y-2,4,5);g.fillRect(x-1,y-3,2,7);g.fillStyle=D;g.fillRect(x-1,y-1,2,2);g.fillStyle='#fff';g.fillRect(x-2,y-2,1,1);}
function srJump(o){var S=o._sr;if(!S)return 0;var u=tick-S.t0;if(u<0||u>=36)return 0;if(u<6)return -u*.6;var v=(u-6)/30;return Math.sin(v*Math.PI)*18;}
function srDir(o,d){var S=o._sr;if(!S)return d;var u=tick-S.t0;if(u<8||u>=36)return d;return ['se','sw','nw','ne'][Math.floor((u-8)/7)%4];}
function srBack(o,sx,sy,seated){var N=srGoals(),T=srTier(N),st=(window.I8_STATS&&+window.I8_STATS.cur)||((window.I8_ACH&&I8_ACH.mine&&I8_ACH.mine().stats.cur)|0)||0,br=Math.min(1,.4+st/14),t=tick,S=o._sr,u=S?tick-S.t0:999,cel=u>=0&&u<110;
 g.globalCompositeOperation='lighter';
 for(var b=0;b<2;b++){g.globalAlpha=(.16+.14*br)*(cel?1.8:1);g.drawImage(glowSpr(24,'255,240,190'),sx+(b?10:-34),sy-84,24,84);}
 g.globalAlpha=.5*br+.2;g.drawImage(glowSpr(34,'255,200,90'),sx-34,sy-12,68,22);
 if(T>=2){g.globalAlpha=.3+.15*Math.sin(t/9);g.drawImage(glowSpr(30,T===3?'255,215,80':'210,225,255'),sx-30,sy-62,60,60);}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(cel&&u>=36){var pr=Math.min(1,(u-36)/30);g.globalAlpha=1-pr;g.strokeStyle='#ffe9a0';g.beginPath();g.ellipse(sx,sy,pr*46,pr*16,0,0,7);g.stroke();g.globalAlpha=1;}}
function srFront(o,sx,sy,seated){var N=srGoals(),T=srTier(N),t=tick,S=o._sr,u=S?tick-S.t0:999,west=(o.dir==='sw'||o.dir==='nw'),hx=west?-1:1,jh=srJump(o);
 if(!seated){var bx=sx+hx*11,by=sy-3-Math.abs(Math.sin(t/9))*7+jh;if(u>=36&&u<110)by=sy-3+Math.sin(t/6);srBall(Math.round(bx),Math.round(by),T);}
 if(u>=0&&u<130){
  /* chữ SIUUU */
  var L='SIUUU',n=5,st=Math.max(0,u-36);if(u>=36){var fade=u>100?Math.max(0,(130-u)/30):1,pop=Math.min(1,st/6),sc=1+(1-pop)*1.2,w0=0,ads=[];
   for(var i=0;i<n;i++){var gw=(srTxt(L[i],'#fff','#000').width-1)*2;ads.push(w0);w0+=gw;}
   for(var j=0;j<n;j++){var ls=j*4;if(st<ls)continue;var lp=Math.min(1,(st-ls)/6),gl=srTxt(L[j],'#ffe27a','#3a0710'),lw=gl.width*2*(1+(1-lp)*.6),lh=gl.height*2*(1+(1-lp)*.6),lx=sx-w0/2+ads[j]-1,ly=sy-82-(1-lp)*6+(u>60?Math.round(Math.sin(t/4+j)):0);
    g.globalAlpha=fade*lp;g.drawImage(gl,Math.round(lx+gl.width-lw/2),Math.round(ly+gl.height-lh/2),Math.round(lw),Math.round(lh));}
   g.globalAlpha=1;}
  /* pháo giấy: sáng hơn khi có chuỗi ngày học */
  if(u>=36){var cp=(u-36)/70,cnt=24;if(cp<1)for(var k=0;k<cnt;k++){var an=k*.2618+(k%2)*.12,r=cp*(14+(k%4)*9),X=Math.round(sx+Math.cos(an)*r),Y=Math.round(sy-36+Math.sin(an)*r*.8+cp*cp*26);g.globalAlpha=1-cp;g.fillStyle=['#d62839','#f0c84a','#ffffff','#7fd0ff'][k%4];g.fillRect(X,Y,2,2);}g.globalAlpha=1;}
 }
 /* tăng cấp bóng: tia sáng quanh bóng */
 if(!seated&&T===3){g.globalCompositeOperation='lighter';g.globalAlpha=.4+.2*Math.sin(t/7);g.drawImage(glowSpr(14,'255,220,90'),sx+hx*11-14,sy-12-14+jh,28,28);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 /* huy hiệu đếm bàn thắng */
 var K=tnTxt('1000','#ffd24a','#8f1626',11),G=tnTxt('GOALS','#ff6b6b','#140d1c',8),bw=K.width+G.width+10,px0=Math.round(sx-bw/2),py0=sy+4;
 g.globalAlpha=.96;g.fillStyle='#140d1c';g.fillRect(px0,py0,bw,16);g.fillStyle='#f0c84a';g.fillRect(px0,py0,bw,1);g.fillRect(px0,py0+15,bw,1);
 if(T===3||Math.floor(t/10)%2===0){g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.drawImage(glowSpr(16,'255,210,70'),px0-2,py0-6,K.width+8,28);g.globalCompositeOperation='source-over';g.globalAlpha=.96;}
 g.drawImage(K,px0+3,py0+1);g.drawImage(G,px0+5+K.width,py0+4);g.globalAlpha=1;}

/* ===== HỌC BÁ PHÁ HỌC ĐƯỜNG (skin 43, 3000 XP): học sinh áo trắng khăn quàng đỏ, sách và sao bay quanh người theo mốc học tập; bấm Q hoặc bấm vào mình để "10 ĐIỂM!" ===== */
var HKM=['10 ĐIỂM!','HỌC BÁ!','PHÁ ĐẢO!','ĐỈNH CỦA CHÓP!'],HKCTX=null;
function hkRGB(i){var h=((i%12)+12)%12/12*6,x=1-Math.abs(h%2-1),r=0,g1=0,b=0;if(h<1){r=1;g1=x;}else if(h<2){r=x;g1=1;}else if(h<3){g1=1;b=x;}else if(h<4){g1=x;b=1;}else if(h<5){r=x;b=1;}else{r=1;b=x;}return Math.round(60+r*195)+','+Math.round(60+g1*195)+','+Math.round(60+b*195);}
var HKC=['#ff4f4f','#ffb02e','#ffe94a','#39ff88','#27e0ff','#7b6bff','#ff4fd8'];
function hkWrap(fn,o,sx,sy,seated){g.save();g.translate(sx,sy);g.scale(1.3,1.3);g.translate(-sx,-sy);try{fn(o,sx,sy,seated);}finally{g.restore();}}
function hkState(o){var S=o._hk;if(!S)S=o._hk={t0:-9999,cd:-9999,q:0};return S;}
function hkAct(o){var S=o._hk;return !!S&&tick-S.t0>=0&&tick-S.t0<150;}
function hkSound(){try{var ps=(window.I8_SND&&I8_SND.prefs)?I8_SND.prefs():null;if(ps&&ps.sfx===false)return;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!HKCTX)HKCTX=new AC();var c=HKCTX;if(c.state==='suspended')c.resume();var t0=c.currentTime+.02;
 [523.25,659.25,783.99,1046.5,1318.5,1568].forEach(function(fq,i){var os=c.createOscillator(),gn=c.createGain(),t=t0+i*.075;os.type=i>3?'sine':'triangle';os.frequency.value=fq;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.16,t+.015);gn.gain.exponentialRampToValueAtTime(.001,t+(i>3?.5:.18));os.connect(gn);gn.connect(c.destination);os.start(t);os.stop(t+.55);});}catch(e){}}
function hkPlay(o,q){var S=hkState(o);S.t0=tick;S.q=(q|0)%4;hkSound();}
function hkSkill(o){var S=hkState(o);if(tick-S.cd<150)return false;S.cd=tick;var q=Math.floor(Math.random()*4);hkPlay(o,q);
 try{if(o.mine&&hooks&&hooks.onEmote)hooks.onEmote(o.id,'🌟 HOC BA '+q,0);}catch(e){}
 return true;}
function hkDir(o,d){var S=o._hk;if(!S)return d;var u=tick-S.t0;if(u<8||u>=36)return d;return ['se','sw','nw','ne'][Math.floor((u-8)/7)%4];}
function hkLift(o){var S=o._hk;if(!S)return 0;var u=tick-S.t0;if(u<6||u>=36)return 0;return Math.round(Math.sin((u-6)/30*Math.PI)*18);}
function genHK(L,dir,pose,fr,arm){
 var W=26,H=36,OX=4,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d');
 var back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw'),walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,sit=(pose==='sit'||pose==='lounge'||pose==='rest');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 function B(x,y,w,h,c){R(x,y-by,w,h,c);}
 var HR='#17121f',SK='#f6d2b0',SK0='#e0a67e',WH='#ffffff',WH2='#dde4f5',RS='#e8192c',RS2='#a30f1e',PT='#7b3cff',PT2='#5a22d6',SH='#39ff88',GD='#ffd34a',BG='#ff3ea5',BG2='#c21d7c',FR='#1b1b24',LN='#c8ecff';
 var ll=(walk&&f===1)?1:0,rl=(walk&&f===3)?1:0;
 if(sit){R(4,22,3,3,PT);R(9,22,3,3,PT);R(3,25,4,2,SH);R(9,25,4,2,SH);}
 else{R(4,22-ll,3,5,PT);R(9,22-rl,3,5,PT);R(4,22-ll,1,5,PT2);R(9,22-rl,1,5,PT2);R(3,27-ll,4,3,SH);R(9,27-rl,4,3,SH);R(3,29-ll,4,1,RS);R(9,29-rl,4,1,RS);}
 if(back){B(3,13,10,10,BG);B(3,13,10,1,BG2);B(3,22,10,1,BG2);B(5,15,6,1,'#27e0ff');B(7,17,2,2,GD);B(5,19,6,1,'#39ff88');B(3,13,1,8,BG2);B(12,13,1,8,BG2);B(2,14,2,6,WH);B(12,14,2,6,WH);B(4,12,8,2,RS);}
 else{B(4,13,8,9,WH);B(4,13,8,1,WH2);B(4,21,1,1,'#ff4f4f');B(5,21,1,1,'#ffb02e');B(6,21,1,1,'#ffe94a');B(7,21,1,1,'#39ff88');B(8,21,1,1,'#27e0ff');B(9,21,1,1,'#7b6bff');B(10,21,1,1,'#ff4fd8');B(11,21,1,1,'#ff4f4f');B(4,13,8,2,RS);B(6,15,4,1,RS);B(7,16,2,2,RS);B(7,18,2,1,RS2);B(10,18,1,1,GD);B(5,19,1,1,'#27e0ff');B(10,19,1,1,'#ff4fd8');B(5,17,1,1,'#ffe94a');}
 if(back){B(4,4,8,9,HR);B(2,6,2,7,HR);B(12,6,2,7,HR);B(3,3,3,3,HR);B(10,3,3,3,HR);B(6,2,4,2,HR);B(5,11,6,1,'#2a2236');B(5,4,2,6,'#ff4fd8');B(9,4,2,6,'#27e0ff');}
 else{B(3,3,3,3,HR);B(10,3,3,3,HR);B(4,4,8,3,HR);B(2,6,2,5,HR);B(12,6,2,5,HR);B(6,2,4,2,HR);B(4,7,8,6,SK);B(4,6,8,2,HR);B(4,4,2,3,'#ff4fd8');B(10,4,2,3,'#27e0ff');B(7,3,2,1,'#ffe94a');B(5,9,1,1,FR);B(5,10,1,1,LN);B(9,9,1,1,FR);B(10,10,1,1,LN);B(4,8,3,1,FR);B(9,8,3,1,FR);B(7,8,2,1,FR);B(6,9,1,2,FR);B(11,9,1,2,FR);B(4,9,1,2,FR);B(5,10,1,1,'#fff');B(10,10,1,1,'#fff');B(4,12,1,1,'#ff9ab0');B(11,12,1,1,'#ff9ab0');B(7,12,2,1,'#c5453f');}
 if(!back){if(arm){B(-2,13,6,2,WH);B(12,13,6,2,WH);B(-4,13,3,2,SK);B(17,13,3,2,SK);B(2,14,2,3,WH);B(12,14,2,3,WH);}
  else{B(2,14,2,7,WH);B(12,14,2,7,WH);B(2,14,1,7,WH2);B(2,21,2,2,SK);B(12,21,2,2,SK);}}
 else if(arm){B(-2,13,6,2,WH);B(12,13,6,2,WH);B(-4,13,3,2,SK);B(17,13,3,2,SK);}
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d2=id.data,out=g2.createImageData(W,H),o2=out.data;o2.set(d2);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d2[p+3]>0)continue;var nb=(x>0&&d2[p-4+3]>0)||(x<W-1&&d2[p+4+3]>0)||(y>0&&d2[p-W*4+3]>0)||(y<H-1&&d2[p+W*4+3]>0);if(nb){o2[p]=24;o2[p+1]=12;o2[p+2]=30;o2[p+3]=255;}}
 g2.putImageData(out,0,0);
 var SW=Math.round(W*1.8),SHH=Math.round(H*1.8),sc2=document.createElement('canvas');sc2.width=SW;sc2.height=SHH;var s2=sc2.getContext('2d');s2.imageSmoothingEnabled=false;s2.drawImage(fc,0,0,SW,SHH);
 return {cv:sc2,ax:Math.round((west?W-14:14)*1.8),ay:Math.round(32*1.8)};}
function hkItem(x,y,k,sp){var BC=['#e8192c','#2f7be8','#ffd34a','#2fb866'];
 if(k%2===0){var c=BC[(k>>1)%4];g.fillStyle='#17101f';g.fillRect(x-4,y-3,8,7);g.fillStyle=c;g.fillRect(x-3,y-2,6,5);g.fillStyle='#fff';g.fillRect(x-2,y-1,4,1);g.fillRect(x-2,y+1,4,1);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-3,y-2,1,5);}
 else{g.fillStyle=sp?'#fff6b8':'#ffd34a';g.fillRect(x,y,1,1);g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);if(sp){g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5);}}}
function hkOrbit(o,sx,sy,front,seated){var T=srTier(srGoals()),n=3+T*2,act=hkAct(o),t=tick;
 for(var i=0;i<n;i++){var a=t/(act?14:44)+i*6.2832/n,fy=Math.sin(a);if((fy>0)!==front)continue;var x=Math.round(sx+Math.cos(a)*(act?46:34)),y=Math.round(sy-(seated?44:40)+fy*(act?16:12));
  g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(glowSpr(9,hkRGB(i*2+Math.floor(t/7))),x-10,y-10,20,20);g.globalCompositeOperation='source-over';g.globalAlpha=1;hkItem(x,y,i,T>=2);}}
function hkBack(o,sx,sy,seated){var T=srTier(srGoals()),t=tick,act=hkAct(o),u=act?t-o._hk.t0:999,pl=.5+.5*Math.sin(t/10);
 g.globalCompositeOperation='lighter';
 g.globalAlpha=(.22+.12*pl)*(act?1.7:1);g.drawImage(glowSpr(28,hkRGB(Math.floor(t/6))),sx-34,sy-150,68,150);
 g.globalAlpha=(.3+.12*pl)*(act?1.5:1);g.drawImage(glowSpr(40,hkRGB(Math.floor(t/6)+6)),sx-58,sy-108,116,116);
 g.globalAlpha=.4+.2*pl;g.drawImage(glowSpr(34,hkRGB(Math.floor(t/5)+3)),sx-48,sy-16,96,32);
 if(T>=2){g.globalAlpha=.25+.15*Math.sin(t/8);g.drawImage(glowSpr(38,hkRGB(Math.floor(t/4)+9)),sx-52,sy-106,104,104);}
 if(act&&u<110){var ra=Math.min(1,u/12)*(u>80?(110-u)/30:1)*.65;g.globalAlpha=ra;for(var k=0;k<18;k++){g.fillStyle=HKC[k%7];var an=k*.3491+t/40,len=48+((k*7)%3)*18+Math.sin(t/6+k)*5,wd=.1;g.beginPath();g.moveTo(sx,sy-46);g.lineTo(sx+Math.cos(an-wd)*len*1.5,sy-46+Math.sin(an-wd)*len);g.lineTo(sx+Math.cos(an+wd)*len*1.5,sy-46+Math.sin(an+wd)*len);g.closePath();g.fill();}}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.save();g.setLineDash([5,3]);g.lineDashOffset=-t/2;g.lineWidth=1;g.strokeStyle='#ffd34a';g.globalAlpha=.85;g.beginPath();g.ellipse(sx,sy+1,32+pl*2,11+pl,0,0,7);g.stroke();g.setLineDash([]);for(var rr=0;rr<5;rr++){g.strokeStyle=HKC[(rr+Math.floor(t/6))%7];g.globalAlpha=.75;g.beginPath();g.ellipse(sx,sy+1,26-rr*3-pl,9-rr*1.1,0,0,7);g.stroke();}g.restore();g.globalAlpha=1;
 var ns=act?34:24;for(var i=0;i<ns;i++){var ph=(t*.9+i*13)%64,x=Math.round(sx+Math.sin(i*1.9+ph/14)*(14+(i%5)*5)),y=Math.round(sy-2-ph*1.9);g.globalAlpha=Math.max(0,1-ph/64);g.fillStyle=i%5===4?'#ffffff':HKC[i%7];g.fillRect(x,y,i%3?2:3,i%3?2:3);if(i%4===0){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);}}
 g.globalAlpha=1;hkOrbit(o,sx,sy,false,seated);}
function hkFront(o,sx,sy,seated){var T=srTier(srGoals()),t=tick,act=hkAct(o),S=o._hk,u=act?t-S.t0:999,west=(o.dir==='sw'||o.dir==='nw'),hx=west?1:-1,lift=hkLift(o),cy=sy-24-lift;
 hkOrbit(o,sx,sy,true,seated);
 /* đuôi khăn quàng đỏ bay phấp phới */
 for(var i=0;i<9;i++){var x=Math.round(sx+hx*(4+i*2.4)),y=Math.round(cy+Math.sin(t/4+i*.8)*(1.6+i*.3)+i*.5);g.fillStyle='#17101f';g.fillRect(x-1,y-1,6,6);}
 for(var j=0;j<9;j++){var x2=Math.round(sx+hx*(4+j*2.4)),y2=Math.round(cy+Math.sin(t/4+j*.8)*(1.6+j*.3)+j*.5);g.fillStyle=j%2?'#a30f1e':'#e8192c';g.fillRect(x2,y2,4,4);}
 /* mũ tốt nghiệp khi đủ 300 bài */
 if(T>=2){var hy=sy-55-lift+Math.round(Math.sin(t/12)*1),hx0=Math.round(sx);g.fillStyle='#17101f';g.fillRect(hx0-11,hy,22,4);g.fillRect(hx0-7,hy+4,14,4);g.fillStyle=HKC[Math.floor(t/6)%7];g.fillRect(hx0-10,hy+1,20,1);g.fillStyle='#ffd34a';g.fillRect(hx0+9,hy+1,2,8+Math.round(Math.sin(t/7)));g.fillRect(hx0+8,hy+9+Math.round(Math.sin(t/7)),4,3);}
 if(act&&u>=4){var m=HKM[S.q],pop=Math.min(1,(u-4)/8),sc=1+(1-pop)*1.4,fade=u>110?Math.max(0,(150-u)/40):1,gls=m.split('').map(function(ch,ci){return tnTxt(ch,HKC[(ci+Math.floor(t/4))%7],'#2a0a2e',13);}),tw=0;gls.forEach(function(c){tw+=(c.width-2)*2;});var w=Math.round(tw*sc),h=Math.round(gls[0].height*2*sc),yy=sy-112-lift-(u>40?Math.round(Math.sin(t/5)*2):0);
  g.globalCompositeOperation='lighter';g.globalAlpha=fade*.6;g.drawImage(glowSpr(30,hkRGB(Math.floor(t/3))),Math.round(sx-w/2-18),yy-18,w+36,h+36);g.globalCompositeOperation='source-over';
  g.globalAlpha=fade;var cxx=sx-w/2;gls.forEach(function(c,ci){var cw=Math.round((c.width-2)*2*sc),ch2=Math.round(c.height*2*sc);g.drawImage(c,Math.round(cxx),yy+Math.round(Math.sin(t/4+ci)*(u>20?2:0)),Math.round(c.width*2*sc),ch2);cxx+=cw;});g.globalAlpha=1;
  /* pháo hoa + giấy rải */
  [[0,-72,6],[-44,-50,16],[44,-56,26],[-22,-90,34]].forEach(function(b){var bu=u-b[2];if(bu<0||bu>46)return;var pr=bu/46;for(var k=0;k<22;k++){var an=k*.2856,r=pr*(16+(k%3)*9),X=Math.round(sx+b[0]+Math.cos(an)*r),Y=Math.round(sy+b[1]+Math.sin(an)*r+pr*pr*12);g.globalAlpha=1-pr;g.fillStyle=HKC[(k+bu)%7];g.fillRect(X,Y,3,3);}g.globalAlpha=1;});
  if(u<100){var cp=u/100;for(var k2=0;k2<60;k2++){var an2=k2*.1428+(k2%3)*.3,r2=cp*(22+(k2%6)*9),X2=Math.round(sx+Math.cos(an2)*r2*1.2),Y2=Math.round(sy-50-Math.sin(an2)*r2*.7+cp*cp*70);g.globalAlpha=1-cp;g.fillStyle=HKC[k2%7];g.fillRect(X2,Y2,3,k2%2?4:3);}g.globalAlpha=1;}
  g.strokeStyle='#fff2a8';g.globalAlpha=.7*(1-Math.min(1,u/46));g.beginPath();g.ellipse(sx,sy-42,u*1.9,u*.7,0,0,7);g.stroke();g.globalAlpha=1;}
 var K2=tnTxt('HỌC BÁ','#ffe27a','#a30f1e',11),bw=K2.width+22,px0=Math.round(sx-bw/2),py0=sy+4;
 g.globalAlpha=.96;g.fillStyle='#3a0a14';g.fillRect(px0,py0,bw,16);g.fillStyle='#ffd34a';g.fillRect(px0,py0,bw,1);g.fillRect(px0,py0+15,bw,1);
 g.globalCompositeOperation='lighter';g.globalAlpha=T===3?.45:.25+.15*Math.sin(t/8);g.drawImage(glowSpr(16,'255,190,70'),px0-2,py0-6,bw+4,28);g.globalCompositeOperation='source-over';g.globalAlpha=.96;
 g.drawImage(K2,px0+11,py0+1);[px0+4,px0+bw-8].forEach(function(x){g.fillStyle='#ffd34a';g.fillRect(x+1,py0+7,1,1);g.fillRect(x,py0+8,3,1);g.fillRect(x+1,py0+9,1,1);g.fillRect(x+1,py0+5,1,1);g.fillRect(x-1,py0+8,1,1);g.fillRect(x+3,py0+8,1,1);});g.globalAlpha=1;}

function tnLine(x0,y0,x1,y1,col){var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;g.fillStyle=col;for(var i=0;i<=n;i++){var u=n?i/n:0;g.fillRect(Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*2),1,1);}}
function tnBack(o,sx,sy,seated){var T=tnState(o),t=tick,pl=.5+.5*Math.sin(t/9),W=T.w[0];
 g.globalCompositeOperation='lighter';g.globalAlpha=.45+.2*pl;g.drawImage(glowSpr(34,'255,205,100'),sx-34,sy-56,68,60);g.globalAlpha=.5;g.drawImage(glowSpr(30,'255,214,120'),sx-30,sy-10,60,20);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(seated)return;
 var rx=26+pl*2,ry=8+pl;g.save();g.setLineDash([4,3]);g.lineDashOffset=-t/3;g.strokeStyle='#f0c84a';g.lineWidth=1;g.globalAlpha=.85;g.beginPath();g.ellipse(sx,sy+1,rx,ry,0,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=.4;g.beginPath();g.ellipse(sx,sy+1,rx-4,ry-2,0,0,7);g.stroke();g.restore();g.globalAlpha=1;
 var n=W.length;for(var i=0;i<n;i++){var a=t/50+i/n*6.283,x=sx+Math.cos(a)*(rx-1),y=sy+1+Math.sin(a)*(ry-1),gl=tnTxt(W.charAt(i).toUpperCase(),Math.sin(a)>0?'#ffe27a':'#b89a4a','#3a2210',7);g.drawImage(gl,Math.round(x-gl.width/2),Math.round(y-gl.height/2));}}
function tnFront(o,sx,sy,seated){var T=tnState(o),t=tick,west=(o.dir==='sw'||o.dir==='nw'),hx=west?-1:1,tt=t-T.t0,bt=t-T.burst,W=T.w[0],M=T.w[1],n=W.length,CY=330;
 var boost=bt<60?-Math.sin(bt/60*Math.PI)*12:0,kx=sx+hx*30+Math.sin(t/38)*4,ky=sy-52+Math.cos(t/19)*2+boost,hx0=sx+hx*5,hy0=sy-14;
 /* dây diều + diều */
 tnLine(hx0,hy0,kx,ky+9,'#efe3c4');
 for(var k=0;k<8;k++){g.fillStyle=k%2?'#e5434d':'#f0c84a';g.fillRect(Math.round(kx+Math.sin(t/8+k)*2),ky+9+k*2,1,2);}
 for(var dy=-9;dy<=9;dy++){var hw=Math.round(6*(1-Math.abs(dy)/9.5));g.fillStyle='#140d1c';g.fillRect(kx-hw-1,ky+dy,hw*2+3,1);}
 for(var dy2=-8;dy2<=8;dy2++){var hw2=Math.round(6*(1-Math.abs(dy2)/9.5));g.fillStyle=dy2<0?'#e5434d':'#c8283a';g.fillRect(kx-hw2,ky+dy2,hw2*2+1,1);}
 g.fillStyle='#f0c84a';g.fillRect(kx,ky-8,1,17);g.fillRect(kx-5,ky,11,1);
 g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(glowSpr(16,'255,220,120'),kx-16,ky-16,32,32);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(var s=0;s<8;s++){if((Math.floor(t/5)+s)%3===0)continue;var u=(t*1.2+s*9)%40,xx=kx-hx*u*.5+Math.sin(s*2+t/9)*3,yy=ky+10+u*.55;g.globalAlpha=Math.max(0,1-u/40);g.fillStyle=s%3?'#ffe27a':'#ffffff';g.fillRect(Math.round(xx),Math.round(yy),1,1);if(s%2)g.fillRect(Math.round(xx)-1,Math.round(yy),3,1);}
 g.globalAlpha=1;
 /* chữ vàng bay từ quyển sách lên ghép thành từ */
 var bx=sx-hx*9,by=sy-14,sy0=sy-70,fade=tt>CY-30?Math.max(0,(CY-tt)/30):1,done=n*6+26,adv=[],w0=0;
 for(var ai=0;ai<n;ai++){var gw=tnTxt(W.charAt(ai),'#fff','#000',10).width-3;adv.push(w0);w0+=gw;}
 for(var i=0;i<n;i++){var st=i*6;if(tt<st)continue;var u2=Math.min(1,(tt-st)/26),e=1-Math.pow(1-u2,3),gx=sx-w0/2+adv[i]+3,gy=sy0,x=bx+(gx-bx)*e+Math.sin(u2*6+i)*3*(1-e),y=by+(gy-by)*e;if(u2>=1)y+=Math.round(Math.sin(t/8+i)*1);
  var gl=tnTxt(W.charAt(i),tt>=done?'#fff6c0':'#ffe27a','#3a2210',10);g.globalAlpha=fade;g.drawImage(gl,Math.round(x-gl.width/2),Math.round(y-gl.height/2));}
 if(tt>=done&&tt<done+8){g.globalCompositeOperation='lighter';g.globalAlpha=(1-(tt-done)/8)*.6;g.drawImage(glowSpr(24,'255,240,170'),sx-w0/2-10,sy0-14,w0+20,28);g.globalCompositeOperation='source-over';}
 if(tt>=done){var ml=tnTxt(M,'#5a2e18','#fff3d0',8),bw=ml.width+8,bh=12,bx2=Math.round(sx-bw/2),by2=sy0+8;g.globalAlpha=fade*.95;g.fillStyle='#fff3d0';g.fillRect(bx2,by2,bw,bh);g.fillStyle='#f0c84a';g.fillRect(bx2,by2,bw,1);g.fillRect(bx2,by2+bh-1,bw,1);g.fillRect(bx2,by2,1,bh);g.fillRect(bx2+bw-1,by2,1,bh);g.drawImage(ml,bx2+3,by2+1);}
 g.globalAlpha=1;
 /* pháo hoa khi thả diều (Q) */
 if(bt<50){var pr=bt/50;for(var j=0;j<24;j++){var an=j*.2618+(j%2)*.1,r=pr*(14+(j%3)*8),px2=Math.round(kx+Math.cos(an)*r),py2=Math.round(ky+Math.sin(an)*r+pr*pr*10);g.globalAlpha=1-pr;g.fillStyle=['#e5434d','#ffe27a','#ffffff','#7fd0ff'][j%4];g.fillRect(px2,py2,2,2);}
  g.strokeStyle='#ffe9a0';g.globalAlpha=.7*(1-pr);g.beginPath();g.ellipse(kx,ky,pr*26,pr*26,0,0,7);g.stroke();g.globalAlpha=1;}
}
/* ===== CHIẾN BINH VIKING SỐ 9 (skin 44, 3000 XP): thân hình to con, áo xanh da trời số 9, tóc vàng vuốt ngược, vằn sơn chiến binh; bấm Q hoặc bấm vào mình để ăn mừng và phát nhạc ===== */
var VKAUD=null,VKC={};
function vkState(o){var S=o._vk;if(!S)S=o._vk={t0:-9999,cd:-9999};return S;}
function vkCel(o){var S=o._vk;return !!S&&tick-S.t0>=40&&tick-S.t0<100;}
function vkHx(o){return (o.dir==='sw'||o.dir==='nw')?-1:1;}
function vkPlay(o){var S=vkState(o);S.t0=tick;
 try{if(!VKAUD){VKAUD=new Audio('audio/viking9-theme.mp3');VKAUD.preload='auto';}VKAUD.currentTime=0;var pr=(window.I8_SND&&I8_SND.prefs&&I8_SND.prefs().sfx===false)?null:VKAUD.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
function vkSkill(o){var S=vkState(o);if(tick-S.cd<150)return false;S.cd=tick;vkPlay(o);
 try{if(o.mine&&hooks&&hooks.onEmote)hooks.onEmote(o.id,'⚔ VIKING 9',0);}catch(e){}
 return true;}
function vkJump(o){var S=o._vk;if(!S)return 0;var u=tick-S.t0;if(u<44||u>=86)return 0;return Math.sin(((u-44)/42)*Math.PI)*12;}
function vkDash(o){var S=o._vk;if(!S)return 0;var u=tick-S.t0,hx=vkHx(o),v;if(u<0||u>=100)return 0;if(u<12)v=-4*(u/12);else if(u<26){var e=(u-12)/14;v=-4+34*e*e;}else if(u<56)v=30;else v=30*(1-(u-56)/44);return Math.round(v*hx);}
function vkDir(o,d){var S=o._vk;if(!S)return d;var u=tick-S.t0;if(u<46||u>=78)return d;return ['se','sw','nw','ne'][Math.floor((u-46)/8)%4];}
function genVK(L,dir,pose,fr,arm){
 var W=26,H=36,OX=4,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d');
 var back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw'),walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,sit=(pose==='sit'||pose==='lounge'||pose==='rest');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 function B(x,y,w,h,c){R(x,y-by,w,h,c);}
 var HR='#f1cd5c',HR0='#c79d34',HRL='#f8e08a',SK='#f6d2b0',EY='#2b4f93',JR='#6CABDD',JR0='#3F86C6',JRL='#9fcbee',WH='#ffffff',GD='#e3b04b',NV='#1C2C5B',BT='#222222',BR='#6b4a12';
 var ll=(walk&&f===1)?1:0,rl=(walk&&f===3)?1:0;
 if(sit){R(4,22,4,3,NV);R(9,22,4,3,NV);R(3,25,4,2,BT);R(9,25,4,2,BT);}
 else{R(4,22-ll,3,3,NV);R(9,22-rl,3,3,NV);R(4,25-ll,3,2,SK);R(9,25-rl,3,2,SK);R(4,25-ll,3,1,JR);R(9,25-rl,3,1,JR);R(3,27-ll,4,3,BT);R(9,27-rl,4,3,BT);}
 if(back){B(4,4,8,11,HR);B(2,6,2,9,HR);B(12,6,2,9,HR);B(3,3,3,3,HR);B(10,3,3,3,HR);B(6,2,4,2,HR);B(3,6,10,1,HR0);B(4,5,8,1,HRL);B(4,9,8,1,HR0);B(2,14,2,2,HR0);B(12,14,2,2,HR0);B(7,10,1,5,HR0);}
 else{B(3,3,3,3,HR);B(10,3,3,3,HR);B(4,4,8,3,HR);B(2,6,2,8,HR);B(12,6,2,8,HR);B(6,2,4,2,HR);B(4,7,8,6,SK);B(3,6,10,1,HR0);B(4,5,8,1,HRL);
  B(5,9,2,2,EY);B(9,9,2,2,EY);B(5,9,1,1,WH);B(9,9,1,1,WH);B(5,8,2,1,BR);B(7,9,1,1,BR);B(9,8,2,1,BR);B(8,9,1,1,BR);B(5,11,2,1,JR0);B(9,11,2,1,JR0);B(6,12,4,1,'#8a3a36');B(2,13,2,2,HR0);B(12,13,2,2,HR0);}
 B(2,13,12,9,JR);B(2,13,12,1,JR0);B(2,21,12,1,NV);B(2,20,12,1,GD);B(1,12,14,2,JR0);
 [[6,15],[7,15],[8,15],[6,16],[8,16],[6,17],[7,17],[8,17],[8,18],[6,19],[7,19],[8,19]].forEach(function(p){B(p[0],p[1],1,1,WH);});
 if(arm){B(-1,11,4,3,JR);B(13,11,4,3,JR);B(-4,10,3,3,SK);B(17,10,3,3,SK);B(0,13,3,3,JR);B(13,13,3,3,JR);}
 else{B(-1,14,3,7,JR);B(14,14,3,7,JR);B(-1,14,1,7,JRL);B(-1,21,3,3,SK);B(14,21,3,3,SK);B(-1,19,3,1,GD);B(14,19,3,1,GD);}
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d=id.data,out=g2.createImageData(W,H),o=out.data;o.set(d);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<W-1&&d[p+4+3]>0)||(y>0&&d[p-W*4+3]>0)||(y<H-1&&d[p+W*4+3]>0);if(nb){o[p]=20;o[p+1]=13;o[p+2]=28;o[p+3]=255;}}
 g2.putImageData(out,0,0);
 return {cv:fc,ax:west?W-14:14,ay:32};}
function genDF(dir){var k='DF'+dir;if(VKC[k])return VKC[k];
 var W=26,H=36,OX=4,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d'),back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 var HR='#5a3a22',SK='#e9c29c',RD='#6fc4ee',RD0='#3f9fd0',WH='#ffffff',BT='#222222',NV='#1C2C5B';
 R(4,22,3,3,WH);R(9,22,3,3,WH);R(4,25,3,2,SK);R(9,25,3,2,SK);R(4,25,3,1,RD);R(9,25,3,1,RD);R(4,24,3,1,WH);R(9,24,3,1,WH);R(3,27,4,3,BT);R(9,27,4,3,BT);
 if(back){R(4,4,8,10,HR);R(2,6,2,7,HR);R(12,6,2,7,HR);R(3,3,3,3,HR);R(10,3,3,3,HR);R(6,2,4,2,HR);}
 else{R(3,3,3,3,HR);R(10,3,3,3,HR);R(4,4,8,3,HR);R(2,6,2,5,HR);R(12,6,2,5,HR);R(6,2,4,2,HR);R(4,7,8,6,SK);R(5,8,2,3,WH);R(9,8,2,3,WH);R(6,9,1,2,'#222');R(9,9,1,2,'#222');R(6,12,4,1,'#222');R(7,12,2,1,'#8a3a36');}
 R(4,13,8,9,WH);R(4,13,2,9,RD);R(8,13,2,9,RD);R(4,13,8,1,RD0);R(4,21,8,1,WH);
 [[5,15],[5,16],[5,17],[5,18],[5,19],[7,15],[8,15],[9,15],[7,16],[9,16],[7,17],[9,17],[7,18],[9,18],[7,19],[8,19],[9,19]].forEach(function(p){R(p[0],p[1],1,1,NV);});
 R(0,12,4,3,WH);R(12,12,4,3,WH);R(1,12,1,3,NV);R(-1,9,3,3,SK);R(14,9,3,3,SK);
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d=id.data,out=g2.createImageData(W,H),o=out.data;o.set(d);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<W-1&&d[p+4+3]>0)||(y>0&&d[p-W*4+3]>0)||(y<H-1&&d[p+W*4+3]>0);if(nb){o[p]=20;o[p+1]=13;o[p+2]=28;o[p+3]=255;}}
 g2.putImageData(out,0,0);
 return VKC[k]={cv:fc,ax:west?W-14:14,ay:32};}
function vkDefender(o,sx,sy,u,hx){
 var fade=u>110?Math.max(0,(140-u)/30):1,t=u-24,x,y=0,ang=0;
 if(t<0){x=46;}else{var m=Math.min(t,34);x=46+m*1.1;y=-Math.sin(Math.min(1,t/34)*Math.PI)*30;ang=Math.min(1,t/34)*1.5*hx;}
 var sp=genDF(hx<0?'se':'sw'),px=sx+x*hx,py=sy+y;
 g.globalAlpha=fade*Math.min(1,u/8);g.save();g.translate(Math.round(px),Math.round(py-14));g.rotate(ang);g.drawImage(sp.cv,-sp.ax,14-sp.ay);g.restore();g.globalAlpha=1;
 if(t<0&&u>=4){var T=VKC.ex||(VKC.ex=tnTxt('!','#ffe27a','#8f1626',11));g.drawImage(T,Math.round(px-T.width),Math.round(py-52-Math.sin(tick/3)*2),T.width*2,T.height*2);}
 if(t>=0&&t<14){var K=VKC.bm||(VKC.bm=tnTxt('BỐP!','#ffffff','#0F2247',11)),pr=t/14,kx=sx+34*hx;g.globalAlpha=1-pr;g.strokeStyle='#ffe27a';g.lineWidth=2;for(var r=0;r<8;r++){var an=r*.785,r0=5+pr*8,r1=12+pr*18;g.beginPath();g.moveTo(kx+Math.cos(an)*r0,sy-18+Math.sin(an)*r0);g.lineTo(kx+Math.cos(an)*r1,sy-18+Math.sin(an)*r1);g.stroke();}g.drawImage(K,Math.round(kx-K.width),Math.round(sy-46-pr*8),K.width*2,K.height*2);g.globalAlpha=1;}}
function vkBack(o,sx,sy,seated){var t=tick,S=o._vk,u=S?tick-S.t0:999,cel=u>=0&&u<100;
 g.globalCompositeOperation='lighter';
 g.globalAlpha=.45+(cel?.25:0);g.drawImage(glowSpr(34,'108,171,221'),sx-34,sy-12,68,22);
 if(cel){g.globalAlpha=.3+.15*Math.sin(t/6);g.drawImage(glowSpr(34,'255,215,90'),sx-34,sy-66,68,60);}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function vkFront(o,sx,sy,seated){var t=tick,S=o._vk,u=S?tick-S.t0:999;
 if(u>=0&&u<140){
  if(!seated&&u<140)vkDefender(o,sx,sy,u,vkHx(o));
  if(u>=34){var fade=u>100?Math.max(0,(130-u)/30):1,pop=Math.min(1,(u-34)/8),k='VIKING 9',T=VKC[k]||(VKC[k]=tnTxt(k,'#ffe27a','#0F2247',11)),sc=1+(1-pop)*.8,w=Math.round(T.width*2*sc),h=Math.round(T.height*2*sc);
   g.globalAlpha=fade*pop;g.drawImage(T,Math.round(sx-w/2),Math.round(sy-88-(u>60?Math.sin(t/4):0)-h/2),w,h);g.globalAlpha=1;}
  if(u>=26){var cp=(u-26)/80,cnt=26;if(cp<1)for(var k2=0;k2<cnt;k2++){var an=k2*.2417+(k2%2)*.12,r=cp*(14+(k2%4)*9),X=Math.round(sx+Math.cos(an)*r),Y=Math.round(sy-36+Math.sin(an)*r*.8+cp*cp*26);g.globalAlpha=1-cp;g.fillStyle=['#6CABDD','#e3b04b','#ffffff','#1C2C5B'][k2%4];g.fillRect(X,Y,2,2);}g.globalAlpha=1;}
 }}
/* ===== NHẠC SĨ LO-FI ĐÊM KHUYA (skin 45 Thánh Chill Band 9, 3000 XP): hoodie tím chàm, tai nghe hổ phách; bấm Q hoặc bấm vào mình để mở bàn DJ lo-fi 5 giây (ánh trăng, nốt nhạc, nhạc nền êm).
   Cảnh chỉ là hình vẽ phủ trên nhân vật: không chặn đường, không đổi vị trí ai, bấm xuyên qua được, tự tắt sau 5 giây, mỗi người chờ 30 giây mới bấm lại. ===== */
var LFC={},LFAC=null;
function lfState(o){var S=o._lf;if(!S)S=o._lf={t0:-9999,cd:-9999};return S;}
function lfAge(o){var S=o._lf;return S?tick-S.t0:9999;}
function lfOn(o){var u=lfAge(o);return u>=0&&u<150;}
function lfFxAllowed(o){if(o.mine)return true;try{return localStorage.getItem('i8-skinfx')!=='0';}catch(e){return true;}}
function lfBusyOthers(o){var n=0;for(var i=0;i<all.length;i++){var c=all[i];if(c!==o&&c._lf&&lfOn(c))n++;}return n;}
function lfSound(){try{var ps=(window.I8_SND&&I8_SND.prefs)?I8_SND.prefs():null;if(ps&&ps.sfx===false)return;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!LFAC)LFAC=new AC();var c=LFAC;if(c.state==='suspended')c.resume();var t0=c.currentTime+.05,mg=c.createGain();mg.gain.setValueAtTime(0,t0);mg.gain.linearRampToValueAtTime(.55,t0+.4);mg.gain.setValueAtTime(.55,t0+4.2);mg.gain.linearRampToValueAtTime(0,t0+5);mg.connect(c.destination);
 var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;lp.connect(mg);
 var CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]];
 CH.forEach(function(ch,i){var ts=t0+i*1.2;ch.forEach(function(m,j){var f=440*Math.pow(2,(m-69)/12),os=c.createOscillator(),gn=c.createGain();os.type=j%2?'triangle':'sine';os.frequency.value=f;gn.gain.setValueAtTime(0,ts);gn.gain.linearRampToValueAtTime(.09,ts+.06);gn.gain.exponentialRampToValueAtTime(.001,ts+1.15);os.connect(gn);gn.connect(lp);os.start(ts);os.stop(ts+1.2);});
  var bo=c.createOscillator(),bg=c.createGain();bo.type='sine';bo.frequency.value=440*Math.pow(2,(ch[0]-12-69)/12);bg.gain.setValueAtTime(0,ts);bg.gain.linearRampToValueAtTime(.16,ts+.04);bg.gain.exponentialRampToValueAtTime(.001,ts+1);bo.connect(bg);bg.connect(lp);bo.start(ts);bo.stop(ts+1.1);
  [0,.6].forEach(function(dd){var kb=c.createOscillator(),kg=c.createGain();kb.type='sine';kb.frequency.setValueAtTime(120,ts+dd);kb.frequency.exponentialRampToValueAtTime(45,ts+dd+.12);kg.gain.setValueAtTime(.22,ts+dd);kg.gain.exponentialRampToValueAtTime(.001,ts+dd+.16);kb.connect(kg);kg.connect(mg);kb.start(ts+dd);kb.stop(ts+dd+.2);});});
 var nb=c.createBuffer(1,c.sampleRate*5,c.sampleRate),nd=nb.getChannelData(0);for(var q=0;q<nd.length;q++)nd[q]=(Math.random()<.002?(Math.random()*2-1):0)+(Math.random()*2-1)*.01;var ns=c.createBufferSource();ns.buffer=nb;var hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;var ng=c.createGain();ng.gain.value=.5;ns.connect(hp);hp.connect(ng);ng.connect(mg);ns.start(t0);}catch(e){}}
function lfPlay(o){var S=lfState(o);S.t0=tick;S.small=(lfBusyOthers(o)>=2)||!lfFxAllowed(o);if(o.mine||lfFxAllowed(o))lfSound();}
function lfSkill(o){var S=lfState(o);if(tick-S.cd<900)return false;S.cd=tick;lfPlay(o);
 try{if(o.mine&&hooks&&hooks.onEmote)hooks.onEmote(o.id,'🎧 LOFI',0);}catch(e){}
 return true;}
function genLF(L,dir,pose,fr,arm){
 var W=26,H=36,OX=4,OY=2,oc=document.createElement('canvas');oc.width=W;oc.height=H;var q=oc.getContext('2d');
 var back=(dir==='ne'||dir==='nw'),west=(dir==='sw'||dir==='nw'),walk=pose==='walk',f=walk?(fr|0)%4:0,by=walk?(f%2):0,sit=(pose==='sit'||pose==='lounge'||pose==='rest');
 function R(x,y,w,h,c){q.fillStyle=c;q.fillRect(x+OX,y+OY,w,h);}
 function B(x,y,w,h,c){R(x,y-by,w,h,c);}
 var HR='#2a1a55',HR0='#1b1038',SK='#f6d2b0',EY='#1d1a2b',HD='#6a4cff',HD0='#4a34c8',HDL='#8f78ff',WH='#ffffff',NV='#140d38',AM='#ffb347',AM0='#c9822a',AML='#ffd89a',BT='#2a1a55';
 var ll=(walk&&f===1)?1:0,rl=(walk&&f===3)?1:0;
 if(sit){R(4,22,4,3,NV);R(9,22,4,3,NV);R(3,25,4,2,AM);R(9,25,4,2,AM);}
 else{R(4,22-ll,3,3,NV);R(9,22-rl,3,3,NV);R(4,25-ll,3,2,NV);R(9,25-rl,3,2,NV);R(3,27-ll,4,3,AM);R(9,27-rl,4,3,AM);R(3,27-ll,4,1,AML);R(9,27-rl,4,1,AML);}
 if(back){B(4,4,8,10,HR);B(2,6,2,6,HR);B(12,6,2,6,HR);B(3,3,3,3,HR);B(10,3,3,3,HR);B(6,2,4,2,HR);B(4,9,8,1,HR0);}
 else{B(3,3,3,3,HR);B(10,3,3,3,HR);B(4,4,8,3,HR);B(2,6,2,5,HR);B(12,6,2,5,HR);B(6,2,4,2,HR);B(4,7,8,6,SK);B(4,6,8,2,HR);B(5,9,2,2,EY);B(9,9,2,2,EY);B(5,9,1,1,WH);B(9,9,1,1,WH);B(4,11,1,1,'#f1a199');B(11,11,1,1,'#f1a199');B(7,12,2,1,'#b4504a');}
 /* tai nghe hổ phách */
 B(2,2,12,1,AM);B(2,3,1,4,AM);B(13,3,1,4,AM);B(3,2,10,1,AML);
 B(0,6,3,5,AM);B(13,6,3,5,AM);B(0,6,3,1,AML);B(13,6,3,1,AML);B(0,10,3,1,AM0);B(13,10,3,1,AM0);B(1,8,1,1,WH);B(14,8,1,1,WH);
 /* hoodie tím chàm */
 B(2,13,12,9,HD);B(2,13,12,1,HD0);B(2,21,12,1,HD0);B(1,12,14,2,HD0);B(3,14,2,1,HDL);
 if(back){B(3,12,10,3,HD0);B(5,12,6,1,HD);[[7,15],[8,15],[6,16],[6,17],[6,18],[7,19],[8,19]].forEach(function(p){B(p[0],p[1],1,1,AM);});B(9,17,1,1,AML);}
 else{B(6,14,1,5,AM);B(9,14,1,5,AM);B(6,19,1,1,AML);B(9,19,1,1,AML);B(4,19,8,2,HD0);B(4,19,8,1,'#5a40d8');}
 if(arm){B(-1,11,4,3,HD);B(13,11,4,3,HD);B(-4,10,3,3,SK);B(17,10,3,3,SK);B(0,13,3,3,HD);B(13,13,3,3,HD);}
 else{B(-1,14,3,7,HD);B(14,14,3,7,HD);B(-1,14,1,7,HDL);B(-1,19,3,1,AM);B(14,19,3,1,AM);B(-1,21,3,3,SK);B(14,21,3,3,SK);}
 var fc=document.createElement('canvas');fc.width=W;fc.height=H;var g2=fc.getContext('2d');g2.imageSmoothingEnabled=false;
 if(west){g2.translate(W,0);g2.scale(-1,1);}g2.drawImage(oc,0,0);g2.setTransform(1,0,0,1,0,0);
 var id=g2.getImageData(0,0,W,H),d=id.data,out=g2.createImageData(W,H),o=out.data;o.set(d);
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){var p=(y*W+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<W-1&&d[p+4+3]>0)||(y>0&&d[p-W*4+3]>0)||(y<H-1&&d[p+W*4+3]>0);if(nb){o[p]=20;o[p+1]=13;o[p+2]=40;o[p+3]=255;}}
 g2.putImageData(out,0,0);
 return {cv:fc,ax:west?W-14:14,ay:32};}
function lfLift(o){var u=lfAge(o);if(u<0||u>=150)return 0;if(!o.mine&&!lfFxAllowed(o))return 0;if(o.sitT>.5||(o.v&&o.v>.05))return 0;var e=Math.min(1,u/16),x=Math.min(1,(150-u)/22);e=e*e*(3-2*e);x=x*x*(3-2*x);return (10+2.5*Math.sin(tick/7))*e*x;}
function lfStar(x,y,r,col,al){x=Math.round(x);y=Math.round(y);g.globalAlpha=al;g.fillStyle=col;g.fillRect(x-r,y,r*2+1,1);g.fillRect(x,y-r,1,r*2+1);var d=Math.max(1,Math.round(r*.55));for(var i=1;i<=d;i++){g.fillRect(x-i,y-i,1,1);g.fillRect(x+i,y-i,1,1);g.fillRect(x-i,y+i,1,1);g.fillRect(x+i,y+i,1,1);}g.fillStyle='#ffffff';g.fillRect(x,y,1,1);}
function lfRh(cx,cy,hw,hh,col){g.fillStyle=col;for(var y=-hh;y<=hh;y++){var w=Math.round(hw*(1-Math.abs(y)/hh));if(w>0)g.fillRect(cx-w,cy+y,w*2,1);}}
function lfCres(cx,cy,r,col){g.save();g.beginPath();g.arc(cx,cy,r,0,6.2832);g.clip();g.fillStyle=col;g.beginPath();g.rect(cx-r-2,cy-r-2,r*2+4,r*2+4);g.arc(cx+r*.5,cy-r*.15,r*.86,0,6.2832,true);g.fill('evenodd');g.restore();}
function lfBack(o,sx,sy,seated){var u=lfAge(o),on=u>=0&&u<150&&(o.mine||lfFxAllowed(o));
 if(on){var lf0=lfLift(o),ga=Math.min(1,u/14)*Math.min(1,(150-u)/22);
  g.globalAlpha=.32*ga*(1-lf0/40);g.fillStyle='#0a0620';g.fillRect(sx-9,sy-1,18,3);g.fillRect(sx-6,sy-2,12,1);g.fillRect(sx-6,sy+2,12,1);g.globalAlpha=1;
  g.globalCompositeOperation='lighter';var cy0=sy-20-lf0,ang0=tick/70;
  for(var rk=0;rk<12;rk++){var a1=ang0+rk*.5236,a2=a1+.16,L=54+(rk%3)*10;g.globalAlpha=.16*ga;g.fillStyle=rk%2?'#ffb347':'#8f78ff';g.beginPath();g.moveTo(sx,cy0);g.lineTo(sx+Math.cos(a1)*L,cy0+Math.sin(a1)*L*.8);g.lineTo(sx+Math.cos(a2)*L,cy0+Math.sin(a2)*L*.8);g.closePath();g.fill();}
  g.globalAlpha=(.55+.15*Math.sin(tick/9))*ga;g.drawImage(glowSpr(46,'255,200,110'),sx-46,cy0-46,92,92);
  g.globalAlpha=1;g.globalCompositeOperation='source-over';}g.globalCompositeOperation='lighter';g.globalAlpha=.28+(on?.2:0);g.drawImage(glowSpr(34,'255,179,71'),sx-34,sy-12,68,22);if(on){var a=Math.min(1,u/14)*Math.min(1,(150-u)/20);g.globalAlpha=.45*a;g.drawImage(glowSpr(40,'106,76,255'),sx-40,sy-56,80,70);}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function lfFront(o,sx,sy,seated){var S=o._lf,u=lfAge(o);if(!S||u<0||u>=150)return;if(!o.mine&&!lfFxAllowed(o))return;
 var fi=Math.min(1,u/14),fo=Math.min(1,(150-u)/20),a=fi*fo,small=S.small||seated||(o.v&&o.v>.05),t=tick;
 g.globalAlpha=a;
 /* trăng khuyết + vầng sáng nhỏ phía sau đầu */
 g.globalCompositeOperation='lighter';g.globalAlpha=.55*a;g.drawImage(glowSpr(24,'255,179,71'),sx+10,sy-60,48,48);g.globalCompositeOperation='source-over';g.globalAlpha=a;lfCres(sx+34,sy-36,9,'#ffd89a');
 if(!small){
  var bx=sx,by=sy-4;
  lfRh(bx,by,17,8,'#6a4cff');
  g.fillStyle='#8f78ff';g.fillRect(bx-12,by-1,24,1);
  g.fillStyle='#4a34c8';for(var x1=0;x1<17;x1++){g.fillRect(bx-17+x1,by+Math.round(8*(x1/17)),1,8);}
  g.fillStyle='#34258f';for(var x2=0;x2<17;x2++){g.fillRect(bx+17-x2-1,by+Math.round(8*(x2/17)),1,8);}
  g.fillStyle='#ffb347';g.fillRect(bx-17,by+0,1,1);
  /* hai đĩa than */
  [-8,8].forEach(function(dx){var cx=bx+dx,cy=by-1;g.fillStyle='#140d38';g.fillRect(cx-4,cy-1,9,3);g.fillRect(cx-3,cy-2,7,1);g.fillRect(cx-3,cy+2,7,1);var an=t/5+dx,px=Math.round(Math.cos(an)*3),py=Math.round(Math.sin(an)*1.2);g.fillStyle='#ffd89a';g.fillRect(cx+px,cy+py,1,1);g.fillStyle='#ffb347';g.fillRect(cx,cy,1,1);});
  /* thanh equalizer trên mặt bên phải */
  for(var e=0;e<5;e++){var hh=2+Math.round(4*Math.abs(Math.sin(t/4+e*1.3)));g.fillStyle='#ffb347';g.fillRect(bx+3+e*2,by+8+6-hh-e,1,hh);}
 }
 /* nốt nhạc bay lên */
 var N=small?3:6;for(var k=0;k<N;k++){var ph=((u/60)+k/N)%1,nx=(k%2?sx-30:sx+22)+Math.round(Math.sin(ph*7+k)*4)-(k>>1)*6*(k%2?1:-1),ny=sy-24-Math.round(ph*((k===1||k===4)?46:30)),WD=['vocab','fluent','band 7','chill','focus','IELTS'],isW=(k===1||k===4),T=isW?tnTxt(WD[(k*2+Math.floor(u/50))%WD.length],'#fff4d0','#140d38',8):tnTxt(k%2?'♪':'♫','#ffd89a','#140d38',9);g.globalAlpha=a*Math.min(1,(1-ph)*1.6);g.drawImage(T,isW?(sx-30-T.width*2+Math.round(Math.sin(ph*5+k)*3)):nx-T.width,ny,T.width*2,T.height*2);}
 /* chói loá: tia lấp lánh hình sao 4 cánh quanh nhân vật + một nháy sáng êm lúc bắt đầu */
 var lf1=lfLift(o),cy1=sy-22-lf1;g.globalCompositeOperation='lighter';
 var SP=[[-12,-8,3],[12,-9,3],[-22,-30,2],[26,-20,4],[0,-44,3],[-30,-14,2],[18,-36,2]];
 for(var si=0;si<SP.length;si++){var pz=.5+.5*Math.sin(tick/8+si*1.9);lfStar(sx+SP[si][0],cy1+SP[si][1]+Math.round(Math.sin(tick/11+si)*2),Math.max(1,Math.round(SP[si][2]*pz)),si%2?'#ffd89a':'#cdbfff',a*(.45+.55*pz));}
 if(u<18){g.globalAlpha=(1-u/18)*.7;g.drawImage(glowSpr(46,'255,235,190'),sx-46,cy1-46,92,92);}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.globalAlpha=1;}
function sprFor(L,dir,pose,fr,arm){if((L.ou|0)===39){L=Object.assign({},L,{ou:0,leg:1});}var k=L.raw.join('')+'o'+(L.ou|0)+'h'+(L.hc|0)+(L.leg?'G':'')+dir+pose+fr+(arm?1:0),s=SPR[k];if(!s)s=SPR[k]=((L.ou|0)===41?genTN:(L.ou|0)===42?genSR:(L.ou|0)===45?genLF:(L.ou|0)===44?genVK:(L.ou|0)===43?genHK:genChar)(L,dir,pose,fr,arm);return s;}

/* ===== THÚ CƯNG: sprite pixel-art theo kích thước thật của loài (chuột bé xíu → rồng khổng lồ) ===== */
var PETS=[
 {id:1,n:'Chuột nhắt',xp:60,r:.16,sp:.115,d:'Bé xíu, nhanh nhẹn, râu run run'},
 {id:2,n:'Thỏ trắng',xp:150,r:.2,sp:.1,d:'Tai dài, đuôi bông'},
 {id:3,n:'Mèo',xp:300,r:.22,sp:.105,d:'Mèo vằn, đuôi dựng cao'},
 {id:4,n:'Chó',xp:500,r:.26,sp:.115,d:'Trung thành, vẫy đuôi'},
 {id:5,n:'Cáo lửa',xp:800,r:.27,sp:.115,d:'Lông cam, đuôi xù đầu trắng'},
 {id:6,n:'Hổ',xp:1500,r:.36,sp:.1,d:'Vằn đen, to bằng người'},
 {id:7,n:'Ngựa',xp:2200,r:.42,sp:.12,d:'Bờm đen, cao hơn cả em'},
 {id:8,n:'Voi ma mút',xp:3200,r:.58,sp:.07,d:'Ngà cong, lông nâu dày'},
 {id:9,n:'Khủng long T-rex',xp:4500,r:.58,sp:.09,d:'Hàm răng khổng lồ, tay bé tí'},
 {id:10,n:'Rồng lửa',xp:6500,r:.64,sp:.1,d:'Cánh lớn, phun lửa, to nhất'}];
var PSPR={};
function genPet(id,dir,fr){var back=(dir==='ne'||dir==='nw'),fl=(dir==='sw'||dir==='nw'),W=92,H=84,AX=46,AY=76,b=new Buf(W,H,0,0),k=0;
 function P(x,y,c){b.s(AX+(fl?-x-1:x),AY-y-1,c);}
 function R(x,y,w,h,c){for(var j=0;j<h;j++)for(var i=0;i<w;i++)P(x+i,y+j,c);}
 function S(x,y,w,h,c){for(var j=0;j<h;j++){var f=(j===h-1)?1.14:(j===0&&h>2?.8:1);for(var i=0;i<w;i++)P(x+i,y+j,mul(c,f));}}
 var K=rgb('#15121a'),WH=rgb('#fbf6ea'),PK=rgb('#ffb3c6'),walk=fr%2,bob=fr%2?0:0;
 /* khung bốn chân tổng quát */
 function quad(p){var bl=p.bl,bh=p.bh,lh=p.lh,hs=p.hs,x0=-Math.floor(bl/2),c=p.c,c2=p.c2||mul(c,1.18),dk=mul(c,.72),lw=p.lw||2,up=walk?0:1;
  var hx=x0+bl-(p.hov!=null?p.hov:2),hy=lh+bh-hs+(p.hup!=null?p.hup:3)+(p.neck||0);
  /* đuôi (vẽ trước nếu nhìn mặt, sau nếu nhìn lưng) */
  function tail(){var t=p.tail,tc=p.tc||c,ty=lh+bh-2;
   if(t==='thin'){for(var i=0;i<p.tl;i++)P(x0-1-i,ty-Math.floor(i*.3)+(i>p.tl-3?1:0)-1,p.tcc||mul(c,1.2));}
   else if(t==='fluff'){S(x0-p.tl,ty-1,p.tl,4,tc);if(p.tip)R(x0-p.tl,ty-1,2,4,p.tip);}
   else if(t==='up'){for(var j=0;j<p.tl;j++){P(x0-1-(j>p.tl-4?1:0),ty+j,tc);P(x0-2-(j>p.tl-4?1:0),ty+j,mul(tc,.85));}}
   else if(t==='stub'){S(x0-2,ty,2,2,tc);}
   else if(t==='long'){for(var q=0;q<p.tl;q++){P(x0-1-q%3,ty-q,tc);P(x0-2-q%3,ty-q,mul(tc,.85));}}
   else if(t==='tiger'){for(var m=0;m<p.tl;m++){P(x0-1-m,ty+(m>p.tl-4?m-p.tl+4:0)-Math.floor(m*.2),m%3===2?K:tc);P(x0-1-m,ty-Math.floor(m*.2)-1+(m>p.tl-4?m-p.tl+4:0),mul(m%3===2?K:tc,.85));}}}
  /* chân xa */
  R(x0+3,0+(walk?1:0),lw,lh-(walk?1:0),dk);R(x0+bl-lw-3,0+(walk?0:1),lw,lh-(walk?0:1),dk);
  if(back){/* đầu sau thân */S(hx,hy+1,hs,hs,mul(c,.9));if(p.ear==='long'){R(hx+1,hy+hs+1,2,p.el,mul(p.ec||c,.9));R(hx+hs-3,hy+hs+1,2,p.el,mul(p.ec||c,.9));}}
  /* thân */
  S(x0,lh,bl,bh,c);if(p.belly)R(x0+2,lh,bl-4,2,c2);
  if(p.pat==='spots'){for(var s=0;s<p.sc;s++){var sx=x0+2+Math.floor(hsh(s,id,1)*(bl-4)),sy=lh+1+Math.floor(hsh(s,id,2)*(bh-2));P(sx,sy,p.pc);P(sx+1,sy,p.pc);}}
  if(p.pat==='stripes'){for(var st=x0+2;st<x0+bl-2;st+=3){R(st,lh+1,1,bh-1,p.pc);P(st,lh+bh-1,mul(p.pc,1));}}
  if(p.pat==='saddle'){R(x0+bl/2-3,lh+bh-1,7,2,p.pc);}
  if(p.mane){R(x0+bl-4,lh+bh-1,3,3,p.mane);R(hx,hy+hs-4,2,6+(p.neck||0),p.mane);}
  if(back)tail();else if(p.tailBehind!==false)tail();
  /* chân gần */
  R(x0+1,0+(walk?0:1),lw,lh-(walk?0:1),c);R(x0+bl-lw-1,0+(walk?1:0),lw,lh-(walk?1:0),c);
  if(p.hoof){R(x0+1,0+(walk?0:1),lw,1,p.hoof);R(x0+bl-lw-1,0+(walk?1:0),lw,1,p.hoof);R(x0+3,0+(walk?1:0),lw,1,p.hoof);R(x0+bl-lw-3,0+(walk?0:1),lw,1,p.hoof);}
  else{R(x0+1,0+(walk?0:1),lw,1,c2);R(x0+bl-lw-1,0+(walk?1:0),lw,1,c2);}
  if(!back){
   if(p.neck)R(hx-1,lh+bh-3,hs-1,p.neck+3,c);
   S(hx,hy,hs,hs,c);
   if(p.sn){S(hx+hs-1,hy+1,p.sn,Math.max(2,hs-3),p.snc||c2);P(hx+hs-1+p.sn-1,hy+Math.max(2,hs-3)-1+1,p.nose||K);}
   if(p.ear==='tri'){R(hx+1,hy+hs,2,2,p.ec||c);P(hx+1,hy+hs+2,p.ec||c);R(hx+hs-3,hy+hs,2,2,p.ec||c);P(hx+hs-2,hy+hs+2,p.ec||c);if(p.inner){P(hx+2,hy+hs,p.inner);}}
   if(p.ear==='round'){R(hx,hy+hs,3,2,p.ec||c);R(hx+hs-3,hy+hs,3,2,p.ec||c);if(p.inner){P(hx+1,hy+hs,p.inner);P(hx+hs-2,hy+hs,p.inner);}}
   if(p.ear==='long'){R(hx+1,hy+hs,2,p.el,p.ec||c);R(hx+hs-3,hy+hs,2,p.el,p.ec||c);if(p.inner){R(hx+1,hy+hs+1,1,p.el-2,p.inner);}}
   if(p.ear==='floppy'){R(hx-1,hy+hs-4,2,5,p.ec||dk);}
   P(hx+hs-2,hy+hs-3,K);if(hs>5)P(hx+hs-3,hy+hs-3,mul(K,1));P(hx+hs-2,hy+hs-2,WH);
   if(p.whisk){P(hx+hs-1+(p.sn||0),hy+2,WH);P(hx+hs-1+(p.sn||0),hy+3,WH);}
   if(p.horn){R(hx+2,hy+hs,1,3,p.horn);R(hx+hs-3,hy+hs,1,3,p.horn);}}
  else{if(p.ear==='tri'||p.ear==='round'){R(hx+1,hy+hs+1,2,2,p.ec||c);R(hx+hs-3,hy+hs+1,2,2,p.ec||c);}}
  if(back&&!p.tailBehind)tail();
 }
 var A=quad;
 if(id===1)A({bl:7,bh:4,lh:1,hs:3,c:rgb('#9a9aa6'),c2:rgb('#d8d0d4'),sn:2,snc:rgb('#d8d0d4'),nose:rgb('#ff8aa8'),ear:'round',ec:rgb('#b8b8c4'),inner:rgb('#ffb3c6'),tail:'thin',tl:6,tcc:rgb('#e8a0b0'),lw:1,hup:0,hov:1,belly:1});
 if(id===2)A({bl:9,bh:6,lh:2,hs:5,c:rgb('#f4f1ec'),c2:rgb('#ffffff'),sn:1,nose:rgb('#ff8aa8'),ear:'long',el:6,ec:rgb('#f4f1ec'),inner:rgb('#ffb3c6'),tail:'fluff',tl:2,tc:rgb('#ffffff'),lw:2,belly:1,hup:1});
 if(id===3)A({bl:11,bh:6,lh:3,hs:6,c:rgb('#e8a24a'),c2:rgb('#fff1d8'),sn:1,nose:rgb('#ff8aa8'),ear:'tri',ec:rgb('#e8a24a'),inner:rgb('#ffb3c6'),tail:'up',tl:10,tc:rgb('#e8a24a'),pat:'stripes',pc:rgb('#b8721a'),lw:2,belly:1,whisk:1,hup:2});
 if(id===4)A({bl:14,bh:8,lh:5,hs:8,c:rgb('#c8905a'),c2:rgb('#f0d8b0'),sn:3,snc:rgb('#f0d8b0'),nose:K,ear:'floppy',ec:rgb('#7a4a26'),tail:'up',tl:7,tc:rgb('#c8905a'),pat:'saddle',pc:rgb('#7a4a26'),lw:2,belly:1,hup:3});
 if(id===5)A({bl:14,bh:7,lh:5,hs:7,c:rgb('#ee7a22'),c2:rgb('#fff1e0'),sn:3,snc:rgb('#fff1e0'),nose:K,ear:'tri',ec:rgb('#ee7a22'),inner:rgb('#3a2418'),tail:'fluff',tl:8,tc:rgb('#ee7a22'),tip:rgb('#ffffff'),lw:2,belly:1,hup:2,hoof:rgb('#3a2418')});
 if(id===6)A({bl:24,bh:12,lh:8,hs:11,c:rgb('#ee8a22'),c2:rgb('#fff0d0'),sn:3,snc:rgb('#fff0d0'),nose:rgb('#ff8aa8'),ear:'round',ec:rgb('#ee8a22'),inner:rgb('#3a2418'),tail:'tiger',tl:12,tc:rgb('#ee8a22'),pat:'stripes',pc:rgb('#2a1a10'),lw:3,belly:1,hup:3});
 if(id===7)A({bl:28,bh:14,lh:16,hs:9,c:rgb('#9a5a2a'),c2:rgb('#b8743a'),sn:4,snc:rgb('#b8743a'),nose:K,ear:'tri',ec:rgb('#9a5a2a'),tail:'long',tl:14,tc:rgb('#2a1a10'),mane:rgb('#2a1a10'),neck:6,lw:3,hoof:rgb('#2a1a10'),hup:0,belly:0});
 if(id===8){/* voi ma mút */
  var c=rgb('#6a4326'),c2=rgb('#8a5a33'),dk=mul(c,.7);
  R(-14,0+(walk?1:0),5,16-(walk?1:0),dk);R(3,0+(walk?0:1),5,16-(walk?0:1),dk);
  if(back){S(6,12,14,14,mul(c,.9));}
  S(-17,14,34,22,c);R(-15,14,30,3,c2);for(var u=-14;u<14;u+=3)R(u,16,1,8+((u+14)%2)*2,mul(c,.82));
  R(-12,0+(walk?0:1),5,16-(walk?0:1),c);R(8,0+(walk?1:0),5,16-(walk?1:0),c);R(-12,0,5,2,mul(c,.55));R(8,0,5,2,mul(c,.55));R(-14,0,5,2,mul(dk,.6));R(3,0,5,2,mul(dk,.6));
  if(!back){S(13,12,15,17,c);S(15,28,10,3,c2);/* ngà */R(25,13,2,2,WH);P(27,12,WH);P(28,13,WH);P(28,14,WH);P(28,15,WH);P(27,15,WH);R(25,9,2,4,rgb('#f2ecd8'));
   /* vòi */R(26,5,4,24,c);R(26,5,2,24,mul(c,.85));R(28,3,3,3,c);P(30,4,c);P(31,5,c);for(var rr=8;rr<26;rr+=3)R(26,rr,4,1,mul(c,.7));
   R(15,22,4,6,mul(c,.8));R(14,29,1,2,K);P(22,26,K);P(22,25,WH);P(23,26,K);}
  else{R(17,18,6,6,mul(c,.75));}
  R(-17,32,3,5,c);R(-18,28,2,6,mul(c,.8));if(back)S(-16,30,4,4,c);}
 if(id===9){/* khủng long T-rex */
  var g=rgb('#4a8a3a'),g2=rgb('#a8c860'),gd=mul(g,.7);
  /* đuôi dày */
  for(var i2=0;i2<20;i2++){var th=Math.max(2,9-Math.floor(i2*.4));R(-12-i2,22-Math.floor(i2*.35)-(th>4?0:0),1,th,i2%3===0?mul(g,1.1):g);}
  R(-13,23,2,2,mul(g,1.2));
  /* chân xa */
  R(-6,0+(walk?2:0),6,20-(walk?2:0),gd);
  S(-12,16,26,17,g);R(-10,16,22,5,g2);for(var s2=-9;s2<12;s2+=4){R(s2,24,2,2,mul(g,.7));R(s2+1,28,2,2,mul(g,.7));}
  /* chân gần */
  R(4,0+(walk?0:2),7,20-(walk?0:2),g);R(3,0+(walk?0:2),9,3,mul(g,.8));R(4,0+(walk?0:2),7,1,K);R(-6,0+(walk?2:0),6,1,K);
  P(10,0+(walk?0:2),WH);P(12,0+(walk?0:2),WH);
  if(!back){/* đầu to */S(10,26,18,13,g);S(18,28,13,6,g);R(20,29,11,1,K);for(var t=0;t<5;t++){R(19+t*2,30,1,2,WH);}for(var t2=0;t2<4;t2++)R(21+t2*2,28,1,1,WH);R(18,34,10,2,g2);P(24,37,rgb('#f0e060'));P(25,37,K);P(25,36,K);P(14,37,K);P(14,36,rgb('#f0c030'));P(30,36,K);
   /* tay bé */R(13,22,4,2,g);P(17,21,K);P(17,23,K);R(13,20,3,2,g);}
  else{S(10,28,10,10,mul(g,.85));}
  P(-9,34,mul(g,.7));P(-6,33,mul(g,.7));P(-2,32,mul(g,.7));}
 if(id===10){/* rồng lửa */
  var d=rgb('#c8242c'),d2=rgb('#ffc24a'),dd=mul(d,.72),GD=rgb('#f0c84a');
  /* cánh sau */
  for(var wy=0;wy<22;wy++){var ww=Math.max(2,Math.floor(wy*1.0+3)),wx=-4-wy*.25;R(Math.floor(wx-ww/2),24+wy,Math.floor(ww*.7),1,wy%4===0?GD:mul(d,.8+((wy%2)*.2)));}
  /* đuôi */
  for(var i3=0;i3<22;i3++){var th2=Math.max(2,8-Math.floor(i3*.35));R(-14-i3,14+Math.floor(Math.sin(i3*.35)*3)-(i3>14?(i3-14)*.5|0:0),1,th2,i3%4===0?GD:d);}
  R(-36,18,3,5,GD);R(-37,19,1,3,GD);
  R(-9,0+(walk?2:0),6,16-(walk?2:0),dd);R(5,0+(walk?0:2),6,16-(walk?0:2),dd);
  S(-16,14,32,15,d);R(-14,14,28,4,d2);for(var s3=-12;s3<14;s3+=3)R(s3,15,1,3,mul(d2,.8));for(var s4=-14;s4<14;s4+=4){P(s4,29,GD);P(s4,30,GD);P(s4+1,29,GD);}
  R(-11,0+(walk?0:2),6,16-(walk?0:2),d);R(3,0+(walk?2:0),6,16-(walk?2:0),d);R(-11,0+(walk?0:2),6,2,GD);R(3,0+(walk?2:0),6,2,GD);
  /* cánh trước */
  for(var wy2=0;wy2<26;wy2++){var ww2=Math.max(3,Math.floor(wy2*1.2+4)),wx2=-2-wy2*.3;R(Math.floor(wx2-ww2/2)-2,26+wy2,Math.floor(ww2*.8),1,wy2%4===0?GD:mul(d,.9+((wy2%2)*.25)));}
  if(!back){/* cổ + đầu */R(12,22,6,14,d);R(14,32,5,6,d);S(14,34,16,11,d);S(24,36,9,6,d2);R(30,37,4,3,mul(d,1.1));P(32,40,K);P(33,38,K);P(26,43,K);P(26,44,rgb('#ffe03a'));
   R(18,45,2,5,GD);R(14,45,2,6,GD);R(22,44,2,3,GD);R(34,34,3,1,rgb('#ff8a1c'));
   if(fr%2){R(34,35,5,3,rgb('#ff8a1c'));R(36,36,6,2,rgb('#ffd84a'));R(40,36,3,1,rgb('#fff6c8'));}
   for(var t3=0;t3<4;t3++)R(25+t3*2,36,1,1,WH);}
  else{R(12,22,6,14,mul(d,.85));S(14,34,12,11,mul(d,.85));R(16,45,2,4,GD);R(21,45,2,4,GD);}}
 outline(b,.38);
 return {cv:b.canvas(),ax:AX,ay:AY};}
function sprPet(id,dir,fr){var k=id+dir+fr,s=PSPR[k];if(!s)s=PSPR[k]=genPet(id,dir,fr);return s;}

/* ===== ĐẠI SẢNH THÀNH TÍCH (bản đồ thứ 2 của Thế giới núi): chỉ là lớp hiển thị, dữ liệu lấy từ hệ thống sẵn có ===== */
var HG='#e7c35a';
var HALL={id:'hall',door:{v0:10.7,v1:12.5},spawn:[1.9,11.6],solids:[],items:[],bg:{},ready:false,period:'week',data:null,dataT:0};
var HPAN=[{id:'me',side:'L',a:.9,b:5.4,z0:26,z1:64,o:.8},{id:'wall',side:'L',a:5.8,b:10.2,z0:26,z1:64,o:.8},{id:'cab',side:'R',a:1.8,b:6.4,z0:26,z1:66,o:.8},{id:'board',side:'R',a:10.6,b:18.9,z0:26,z1:70,o:.8},{id:'brand',side:'R',a:6.7,b:9.4,z0:22,z1:72,o:0}];
var HWIN={a:7.2,b:10.2};
/* chuyển toạ độ tấm bảng (px, 16px = 1 ô) sang màn hình và ngược lại */
function hpScr(P,x,y){var o=P.o||0;if(P.side==='R')return[PX(P.a,o)+x,PY(P.a,o,P.z1)+x*.5+y];return[PX(o,P.b)+x,PY(o,P.b,P.z1)-x*.5+y];}
function hpInv(P,lx,ly){var o=P.o||0,w=(P.b-P.a)*16,h=P.z1-P.z0,x,y;if(P.side==='R'){var u=(lx-OX)/16+o;x=(u-P.a)*16;y=ly-(OY+(u+o)*8-P.z1);}else{var v=(OX-lx)/16+o;x=(P.b-v)*16;y=ly-(OY+(v+o)*8-P.z1);}
 return(x>=0&&x<=w&&y>=0&&y<=h)?[x,y,w,h]:null;}
function hallPick(lx,ly){for(var i=0;i<HPAN.length;i++){var r=hpInv(HPAN[i],lx,ly);if(r)return{id:HPAN[i].id,x:r[0],y:r[1],w:r[2],h:r[3]};}
 var tx=PX(HT.cx,HT.cy),ty=PY(HT.cx,HT.cy,6);if(Math.abs(lx-tx)<=16&&ly>=ty-48&&ly<=ty+16)return{id:'trophy'};
 for(var ci=0;ci<HCABS.length;ci++){var q=HCABS[ci];if(lx>=PX(q[0],q[3])&&lx<=PX(q[2],q[1])&&ly>=PY(q[0],q[1],47)&&ly<=PY(q[2],q[3],0))return{id:'cab'};}
 var dv=(OX-lx)/16,dz=OY+dv*8-ly;if(dv>=HALL.door.v0&&dv<=HALL.door.v1&&dz>=0&&dz<=52)return{id:'door'};return null;}
var HT={cx:10,cy:7.3};
var HCABS=[[4.2,11.7,5.6,12.9],[14.4,11.7,15.8,12.9]];
var HGL=[[19.45,0,42],[0,5.6,42],[7.6,3.8,35],[12.4,3.8,35],[6.4,10.6,35],[13.6,10.6,35]];
/* ---- nền: sàn gỗ, thảm đỏ viền vàng, tường ---- */
function hallFloor(p,tx,ty){
 var pi=Math.floor(ty*2),off=hsh(pi,5)*3,seg=Math.floor((tx+off)/3),tone=hsh(pi,seg,9),base=tone<.33?rgb('#9b5a30'):tone<.66?rgb('#925229'):rgb('#a5653a'),fy=ty*2-pi,sx=((tx+off)%3+3)%3;
 if(fy<.07)base=rgb('#5e3419');else if(sx<.05)base=rgb('#764423');else base=mul(base,.97+.06*hsh(Math.floor(tx*10),Math.floor(ty*5),3));
 var inR=function(x0,y0,x1,y1){return tx>=x0&&tx<x1&&ty>=y0&&ty<y1;},c=0;
 var rugs=[[3.2,2.2,16.8,12.2],[.3,10.55,3.4,12.65]];
 for(var i=0;i<rugs.length;i++){var r=rugs[i];if(inR(r[0],r[1],r[2],r[3])){var dx=Math.min(tx-r[0],r[2]-tx),dy=Math.min(ty-r[1],r[3]-ty),d=Math.min(dx,dy);
   if(d<.1)c=mul(rgb('#e6cd8a'),.9);else if(d<.3)c=rgb('#7a1a24');else if(d<.4)c=rgb('#e6cd8a');else if(d<.52)c=rgb('#8e1f2b');else{c=rgb('#a8242e');var gx=tx*1.4,gy=ty*1.4,fx=(gx-Math.floor(gx)-.5),fy2=(gy-Math.floor(gy)-.5);if(Math.abs(fx)+Math.abs(fy2)<.2)c=rgb('#c8363f');if(Math.abs(fx)+Math.abs(fy2)<.07)c=rgb('#f0d890');}
   base=c;}}
 var dd=Math.hypot(tx-HT.cx,ty-HT.cy);if(dd<2.9&&dd>2.35)base=(dd<2.5||dd>2.75)?rgb('#e6cd8a'):rgb('#7a1a24');else if(dd<2.35&&dd>=1.98)base=mix(base,rgb('#e6cd8a'),.5);
 var sh=Math.hypot((tx-HT.cx)*.8,ty-HT.cy-.2);if(sh<2.3)base=mul(base,.9);
 var ao=1;if(tx<.8)ao*=.86+.14*tx/.8;if(ty<.8)ao*=.86+.14*ty/.8;return ao<1?mul(base,ao):base;}
function hallFrame(u,z,P,fill){var w=(P.b-P.a)*16,h=P.z1-P.z0;if(u<0||u>=w||z<0||z>=h)return 0;var e=Math.min(u,w-1-u,z,h-1-z);
 if(e<1.2)return rgb('#f0d27a');if(e<2.4)return rgb('#a8763f');if(e<3.2)return rgb('#6a4326');return fill(u,z,w,h);}
function sconce(u,u0,z){var du=Math.abs((u-u0)*16);if(z<32||z>48)return 0;if(z<35)return du<1.1?rgb('#c8921c'):0;if(z<37)return du<2.2?rgb('#f0d27a'):0;var hw=1.2+(z-37)*.15;if(z<47&&du<hw)return du>hw-.8?rgb('#c8921c'):(z>42?rgb('#fff3b0'):rgb('#ffe27a'));if(z>=47&&du<1.1)return rgb('#fff3b0');return 0;}
function hallWall(u,z,sh){var c,px=Math.floor(u*16),zz=Math.floor(z);
 if(z<3)return mul(rgb('#2a160c'),sh);
 if(z<21){var f=u-Math.floor(u),pan=f<.04||f>.96||z<5||z>18;c=pan?rgb('#5a3418'):(((px+zz)&1)?rgb('#6e4222'):rgb('#734626'));if(z>9&&z<14&&!pan&&Math.abs(f-.5)<.38)c=mul(c,1.07);return mul(c,sh);}
 if(z<22)return mul(rgb('#e7c35a'),sh);if(z<23)return mul(rgb('#f0d27a'),sh);if(z<24)return mul(rgb('#a8763f'),sh);
 if(z<74){var dx=(((px%16)+16)%16)-8,dz=(((zz-24)%16)+16)%16-8,d=Math.abs(dx)+Math.abs(dz);c=((px+zz)&1)?rgb('#8e1626'):rgb('#941a2a');if(px%16===0)c=rgb('#6e0e1a');if(d<2.2)c=rgb('#d9ae48');else if(d<3.3)c=rgb('#a8242e');else if(Math.abs(dx)<1&&Math.abs(dz)>5)c=rgb('#c8363f');return mul(c,sh);}
 if(z<76)return mul(rgb('#f0d27a'),sh);if(z<78)return mul(rgb('#a8763f'),sh);return mul(rgb('#4a2c1a'),sh);}
function hpFill(P){return P.id==='me'?function(u,zz){return(u+zz)&1?rgb('#1d3a2c'):rgb('#20402f');}:P.id==='cab'?function(u,zz,w,h){var sy=(zz/h);return(sy>.31&&sy<.34||sy>.64&&sy<.67||zz<2)?rgb('#c9a24f'):((u+zz)&1?rgb('#4a362a'):rgb('#43302a'));}:function(u,zz){return(u+zz)&1?rgb('#2b1a12'):rgb('#2f1d14');};}
function wallHR(p,tx,z){var c,Pb=HPAN[4];
 if(tx>=Pb.a&&tx<Pb.b&&z>=Pb.z0&&z<Pb.z1){var BW=(Pb.b-Pb.a)*16,hh=BW/2,u=(tx-Pb.a)*16,zl=z-Pb.z0,hw=zl>=47?hh:(zl<22?hh*zl/22:hh),dx=Math.abs(u-hh);if(dx<=hw){if(zl>=47)return rgb('#d9a52a');if(dx>hw-1.5||zl<1.5)return rgb('#f0d27a');return mix(rgb('#5a0c18'),rgb('#9a1c2a'),zl/50);}}
 var sc=sconce(tx,19.45,z);if(sc)return sc;
 return hallWall(tx,z,1);}
function wallHL(p,ty,z){
 if(ty>=HALL.door.v0&&ty<HALL.door.v1&&z<52){var u=(ty-HALL.door.v0)*16,v=z,arch=v>40?(Math.hypot(u-14.4,v-40)<14.4?1:0):1;if(arch){if(u<2||u>=26.8||v>49.5-Math.max(0,(Math.hypot(u-14.4,v-40)-12))||v>=50)return rgb('#f0d27a');var pl=Math.floor(u/6.5);return(Math.abs(u-14.4)<.7||v<2)?rgb('#4a2c1a'):(((pl+Math.floor(v/10))&1)?rgb('#8a5a33'):rgb('#7a4c2a'));}}
 var sc=sconce(ty,5.6,z);if(sc)return sc;
 return hallWall(ty,z,.9);}
function makeHallBG(ph){var p=PHD[ph],b=new Buf(W,H,0,0);
 for(var y=0;y<H;y++){var t=y/H,cc=mix(rgb('#0a1a33'),rgb('#12305a'),t);for(var x=0;x<W;x++)b.d[y*W+x]=cc;}
 rightFace(b,N,0,M,-7,0,function(ty,z){return z>-1.2?rgb('#7a4a2a'):rgb('#4a2c1a');});
 leftFace(b,M,0,N,-7,0,function(tx,z){return z>-1.2?rgb('#9a6238'):rgb('#5a3820');});
 topFace(b,0,0,N,M,0,function(tx,ty){return hallFloor(p,tx,ty);});
 leftFace(b,0,0,N,0,WH,function(tx,z){return(z>66&&z<77&&garland(tx,z))||wallHR(p,tx,z);});
 rightFace(b,0,0,M,0,WH,function(ty,z){return(z>66&&z<77&&garland(ty,z))||wallHL(p,ty,z);});
 topFace(b,0,-.35,N,0,WH,function(){return rgb('#d9b27a');});topFace(b,-.35,0,0,M,WH,function(){return rgb('#c89c62');});topFace(b,-.35,-.35,0,0,WH,function(){return rgb('#d9b27a');});
 rightFace(b,N,-.35,0,0,WH,function(ty,z){return rgb('#7d5530');});leftFace(b,M,-.35,0,0,WH,function(tx,z){return rgb('#9a6a3a');});leftFace(b,0,-.35,0,0,WH,function(tx,z){return rgb('#a8763f');});rightFace(b,0,-.35,0,0,WH,function(ty,z){return rgb('#8a5a33');});
 var cv=b.canvas(),g2=cv.getContext('2d'),vg=g2.createRadialGradient(OX,OY+100,60,OX,OY+100,330);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.28)');g2.fillStyle=vg;g2.fillRect(0,0,W,H);return cv;}
function hallBG(ph){return HALL.bg[ph]||(HALL.bg[ph]=makeHallBG(ph));}
/* ---- vật thể: bục tròn + cúp vàng, cây thông, chậu cây ---- */
function hObj(x0,y0,x1,y1,zmax,fn,key){var bx=Math.floor(PX(x0,y1))-6,by=Math.floor(PY(x0,y0,zmax))-8,bw=Math.ceil(PX(x1,y0))+6-bx,bh=Math.ceil(PY(x1,y1,0))+6-by,b=new Buf(bw,bh,bx,by);fn(b);outline(b,.34);return{cv:b.canvas(),bx:bx,by:by,key:key==null?(x0+x1+y0+y1)/2:key};}
function drawHTrophy(b,cx,cy,z0){var ax=Math.round(PX(cx,cy)),ay=Math.round(PY(cx,cy,z0)),k=1.7,G1=rgb('#ffd84a'),G2=rgb('#fff3a8'),G3=rgb('#c8921c'),G4=rgb('#8a5a10'),RR=rgb('#a8242c'),WW=rgb('#ffffff');
 function R(x,y,w,h,c){var X0=Math.round(x*k),X1=Math.round((x+w)*k),Y0=Math.round(y*k),Y1=Math.round((y+h)*k);for(var j=Y0;j<Y1;j++)for(var i=X0;i<X1;i++)b.s(ax+i,ay-j-1,c);}
 function S(x,y,w,h,c){R(x,y,w,h,c);R(x,y,Math.max(.5,w*.18),h,G2);R(x+w-Math.max(.5,w*.2),y,Math.max(.5,w*.2),h,G3);}
 S(-8,0,16,1.6,G1);S(-6.5,1.6,13,1.4,G1);S(-2,3,4,5,G1);S(-4,8,8,1.4,G1);
 var bowl=[[11,10],[14,10.8],[17,11.6],[19.5,12.6],[20.5,13.8],[21,15],[21,16.4],[20.5,17.8],[19.5,19.2],[18,20.6],[16,22]];
 for(var i=0;i<bowl.length;i++)S(-bowl[i][0]/2,9.4+i*1.15,bowl[i][0],1.2,G1);
 S(-12.5,22,25,1.6,G1);R(-12.5,23.2,25,.5,G2);
 /* quai cúp */
 for(var j=0;j<8;j++){var xo=11+Math.sin(j/7*Math.PI)*4;R(-xo-1.4,14+j*1.1,1.4,1.2,G3);R(xo,14+j*1.1,1.4,1.2,G3);}
 /* logo núi Mountain IELTS */
 R(-6,12.5,12,8,G4);R(-5.4,13,10.8,7,rgb('#fff3d0'));
 for(var m=0;m<5;m++)R(-4.5+m*.9,13.4+m*1.05,9-m*1.8,1.05,RR);R(-1,17.7,2,1,WW);R(-.5,18.7,1,.6,WW);R(0,19.2,.5,1.4,G4);R(.5,19.9,1.6,.9,rgb('#d33a3a'));
 /* ngôi sao trên cúp */
 R(-1,24,2,3.4,G1);R(-2.4,25,4.8,1.1,G1);R(-1,27.4,2,.8,G2);}
var GO={t:'#f6d052',l:'#a8801f',r:'#cda22e'};
function cabFace(u,z,w,h){var e=Math.min(u,w-1-u,z,h-1-z);if(e<1.4)return rgb('#f6d052');if(e<2.4)return rgb('#b8861c');var sh=Math.floor(z/13.5),zl=z-sh*13.5;if(zl<1.2&&z>3)return rgb('#e7c35a');
 var base=mix(rgb('#1c2c36'),rgb('#2e4a58'),z/h),sy=(((u-z*.6)%14)+14)%14;if(sy<2)base=mix(base,rgb('#9fd0e0'),.35);
 var i=Math.floor(u/8),dx=Math.abs(u-(i*8+4)),kd=hsh(i,sh,7);zl-=1.2;
 if(zl>=0&&zl<11&&z>3){if(kd<.5){if(zl<1.5&&dx<2.4)return rgb('#c8921c');if(zl<4&&dx<.9)return rgb('#e7c35a');if(zl>=4&&zl<9.5&&dx<1.6+(zl-4)*.32)return dx>1.5+(zl-4)*.2?rgb('#c8921c'):rgb('#ffe27a');}
  else{var dd=Math.hypot(dx,zl-5.5);if(dd<3.2)return dd<1.9?(kd<.75?rgb('#d33a3a'):rgb('#3d6fb0')):rgb('#f0c84a');if(zl>8.5&&dx<1.1)return rgb('#d33a3a');}}
 return base;}
function drawGlassCab(b,x0,y0,x1,y1){box(b,x0,y0,x1,y1,0,44,rgb(GO.t),rgb(GO.l),rgb(GO.r),{r:function(ty,z){return cabFace((ty-y0)*16,z,(y1-y0)*16,44);},l:function(tx,z){return cabFace((tx-x0)*16,z,(x1-x0)*16,44);}});
 box(b,x0+.08,y0+.08,x1-.08,y1-.08,44,47,rgb(GO.t),rgb('#c8921c'),rgb('#e7c35a'));}
function drawSofa(b,x0,y0,x1,y1){var G=rgb(GO.t),GL=rgb(GO.l),GR=rgb(GO.r),R=rgb('#b42532'),RL=rgb('#8e1a26'),RR=rgb('#a02030');
 box(b,x0,y0,x1,y1,0,7,G,GL,GR);box(b,x0+.25,y0+.1,x1-.25,y1-.45,7,13,R,RL,RR,{t:function(tx,ty){var k=(tx-x0-.25)/(x1-x0-.5)*3,f=k-Math.floor(k);return(f<.05||f>.95)?rgb('#7a1420'):0;}});
 box(b,x0,y1-.45,x1,y1,7,27,R,RL,RR);box(b,x0,y1-.5,x1,y1-.4,26,28,G,GL,GR);box(b,x0,y0,x0+.3,y1,7,19,G,GL,GR);box(b,x1-.3,y0,x1,y1,7,19,G,GL,GR);}
function drawUrn(b,cx,cy){var G=rgb('#e7b83a');cyl(b,cx,cy,.3,0,3,G,rgb('#b8861c'));for(var z=3;z<22;z++){var r=.16+.2*Math.sin((z-3)/19*Math.PI);cyl(b,cx,cy,r,z,z+1,rgb('#f6d052'),mix(rgb('#b8861c'),rgb('#ffe27a'),(z%7)/9));}cyl(b,cx,cy,.17,22,25,G,rgb('#c8921c'));cyl(b,cx,cy,.07,25,29,rgb('#fff3a8'),rgb('#f6d052'));}
function drawCandel(b,cx,cy){var G=rgb('#e7b83a');cyl(b,cx,cy,.24,0,2,G,rgb('#b8861c'));cyl(b,cx,cy,.1,2,5,G,rgb('#c8921c'));cyl(b,cx,cy,.05,5,25,rgb('#f6d052'),rgb('#c8921c'));
 box(b,cx-.5,cy-.03,cx+.5,cy+.03,24,25.4,G,rgb('#b8861c'),rgb('#cda22e'));box(b,cx-.03,cy-.5,cx+.03,cy+.5,24,25.4,G,rgb('#b8861c'),rgb('#cda22e'));
 [[-.5,0],[.5,0],[0,-.5],[0,.5],[0,0]].forEach(function(q){var X=cx+q[0],Y=cy+q[1];cyl(b,X,Y,.05,25,31,rgb('#fff3d0'),rgb('#e8d8a8'));var sx=Math.round(PX(X,Y)),sy=Math.round(PY(X,Y,31));b.s(sx,sy-1,rgb('#fff3a8'));b.s(sx,sy-2,rgb('#ffd84a'));b.s(sx,sy-3,rgb('#ff9a2a'));});}
function baseFace(u,z,w){var n=Math.max(2,Math.floor(w/24)),dw=w/n,k=Math.floor(u/dw),lu=u-k*dw,e=Math.min(lu,dw-1-lu,z,24-z);
 if(z>=23)return rgb('#f0d27a');if(z<3)return rgb('#3a2010');if(e<1.2)return rgb('#e7c35a');
 var cx=Math.abs(lu-dw/2);if(z>11&&z<14&&cx<1.5)return rgb('#ffe27a');
 if(z>14&&z<20&&cx<3.4&&z-14<3.4-cx*1.0&&z>15)return rgb('#e7c35a');
 return((Math.floor(u)+Math.floor(z))&1)?rgb('#7a4a28'):rgb('#80502c');}
function drawUnit(b,P){var o=P.o,w=(P.b-P.a)*16,WD=rgb('#8a5a33'),WL=rgb('#5a3418'),WR=rgb('#6e4222'),G=rgb('#f0d27a'),GL=rgb('#a8801f'),GR=rgb('#cda22e'),fl=hpFill(P);
 if(P.side==='R'){var y0=.1,yb=1.3;
  box(b,P.a-.1,y0,P.b+.1,yb,0,P.z0,rgb('#9a6538'),WL,WR,{l:function(tx,z){return baseFace((tx-P.a+.1)*16,z,w+3.2);}});
  box(b,P.a,y0,P.b,o,P.z0,P.z1,WD,WL,WR,{l:function(tx,z){return hallFrame((tx-P.a)*16,z-P.z0,P,fl);}});
  box(b,P.a-.12,y0,P.b+.12,o+.1,P.z1,P.z1+3,G,GL,GR);}
 else{var x0=.1,xb=1.3;
  box(b,x0,P.a-.1,xb,P.b+.1,0,P.z0,rgb('#9a6538'),WL,WR,{r:function(ty,z){return baseFace((ty-P.a+.1)*16,z,w+3.2);}});
  box(b,x0,P.a,o,P.b,P.z0,P.z1,WD,WL,WR,{r:function(ty,z){return hallFrame((P.b-ty)*16,z-P.z0,P,fl);}});
  box(b,x0,P.a-.12,o+.1,P.b+.12,P.z1,P.z1+3,G,GL,GR);}}
function buildHall(){HALL.items=[];HALL.solids=[];
 /* bục tròn */
 HALL.items.push(hObj(HT.cx-2.2,HT.cy-2.2,HT.cx+2.2,HT.cy+2.2,60,function(b){
  for(var z=0;z<3;z++)discTop(b,HT.cx,HT.cy,2.05-z*.02,z,function(tx,ty,d){var l=((tx-HT.cx)+(ty-HT.cy))/2.05,c=d>.9?rgb('#f0d27a'):rgb('#6a3a22');return mul(c,1.12-.3*(l*.5+.5));});
  for(var z2=3;z2<7;z2++)discTop(b,HT.cx,HT.cy,1.62-(z2-3)*.01,z2,function(tx,ty,d){var l=((tx-HT.cx)+(ty-HT.cy))/1.62,c=d>.9?rgb('#f0d27a'):rgb('#a8242e');return mul(c,1.12-.3*(l*.5+.5));});
  discTop(b,HT.cx,HT.cy,1.55,7,function(tx,ty,d){return d>.88?rgb('#fff3a8'):((d>.7&&d<.76)?rgb('#c8921c'):rgb('#7a1a24'));});
  drawHTrophy(b,HT.cx,HT.cy,7);},HT.cx+HT.cy+.4));
 HALL.solids.push({x0:HT.cx-1.9,y0:HT.cy-1.9,x1:HT.cx+1.9,y1:HT.cy+1.9});
 /* cây thông Giáng sinh + chậu cây */
 [[19.0,1.6],[19.0,11.7]].forEach(function(q,i){HALL.items.push(hObj(q[0]-1.2,q[1]-1.2,q[0]+1.2,q[1]+1.2,96,function(b){drawTree(b,q[0],q[1]);},q[0]+q[1]));HALL.solids.push({x0:q[0]-.9,y0:q[1]-.9,x1:q[0]+.9,y1:q[1]+.9});});
 [[16.5,12.0,2],[.9,8.2,3]].forEach(function(q){HALL.items.push(hObj(q[0],q[1],q[0]+1,q[1]+1,40,function(b){drawPlant(b,q[0],q[1],q[2],1);},q[0]+q[1]+1));HALL.solids.push({x0:q[0]+.1,y0:q[1]+.1,x1:q[0]+.9,y1:q[1]+.9});});
 /* tủ kính trưng bày, sofa nhung đỏ viền vàng, chân nến, bình vàng */
 HCABS.forEach(function(q){HALL.items.push(hObj(q[0],q[1],q[2],q[3],50,function(b){drawGlassCab(b,q[0],q[1],q[2],q[3]);},q[2]+q[3]));HALL.solids.push({x0:q[0],y0:q[1],x1:q[2],y1:q[3]});});
 [[6.3,11.9,9.3,12.9],[10.7,11.9,13.7,12.9]].forEach(function(q){HALL.items.push(hObj(q[0],q[1],q[2],q[3],30,function(b){drawSofa(b,q[0],q[1],q[2],q[3]);},q[2]+q[3]));HALL.solids.push({x0:q[0],y0:q[1],x1:q[2],y1:q[3]});});
 [[7.6,3.8],[12.4,3.8],[6.4,10.6],[13.6,10.6]].forEach(function(q){HALL.items.push(hObj(q[0]-.7,q[1]-.7,q[0]+.7,q[1]+.7,40,function(b){drawCandel(b,q[0],q[1]);},q[0]+q[1]));HALL.solids.push({x0:q[0]-.25,y0:q[1]-.25,x1:q[0]+.25,y1:q[1]+.25});});
 [[6.4,1.3],[10.7,1.3]].forEach(function(q){HALL.items.push(hObj(q[0]-.5,q[1]-.5,q[0]+.5,q[1]+.5,34,function(b){drawUrn(b,q[0],q[1]);},q[0]+q[1]));});
 /* hộp quà quanh bục */
 [[7.3,9.1,.6,.5,7,'#d23a3a','#f4e6b0'],[12.2,9.2,.5,.5,9,'#2f7d5a','#f2d06a'],[12.7,4.6,.6,.5,6,'#3d6fb0','#f4f0e6']].forEach(function(q){HALL.items.push(hObj(q[0],q[1],q[0]+q[2],q[1]+q[3],q[4]+6,function(b){drawPresent(b,q[0],q[1],q[2],q[3],q[4],rgb(q[5]),rgb(q[6]));},q[0]+q[1]+q[2]+q[3]));HALL.solids.push({x0:q[0],y0:q[1],x1:q[0]+q[2],y1:q[1]+q[3]});});
 /* 4 bảng thành tủ đứng có chân tủ + khung gỗ */
 HPAN.forEach(function(P){if(P.id==='brand')return;var R=P.side==='R',x0=R?P.a-.1:.1,x1=R?P.b+.1:1.3,y0=R?.1:P.a-.1,y1=R?1.3:P.b+.1;HALL.items.push(hObj(x0,y0,x1,y1,P.z1+4,function(b){drawUnit(b,P);},x0+y0));HALL.solids.push({x0:x0,y0:y0,x1:x1+.5,y1:y1+.5});});
 /* dải gần tường (bảng treo) không đi vào được, chừa lối cửa */
 HALL.solids.push({x0:0,y0:0,x1:20,y1:.9});HALL.solids.push({x0:0,y0:0,x1:.9,y1:10.4});HALL.solids.push({x0:0,y0:12.8,x1:.9,y1:13});
 HALL.ready=true;}
/* ---- dữ liệu bảng: dùng lại doc room của cả lớp ---- */
function vnDayStr(){try{return new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Saigon'});}catch(e){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}}
function vnWk(t){var a=t.split('-'),d=new Date(Date.UTC(+a[0],+a[1]-1,+a[2])),w=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-w);return d.toISOString().slice(0,10);}
function hallValue(p,per){var dm=p.dm||{},t=vnDayStr(),wn=vnWk(t),pw=vnWkShift(wn,-7),v=0,k;for(k in dm){var x=+dm[k]||0;if(per==='all')v+=x;else if(per==='month'){if(k.slice(0,7)===t.slice(0,7)&&k<=t)v+=x;}else if(per==='last'){if(k>=pw&&k<wn)v+=x;}else if(k>=wn&&k<=t)v+=x;}return per==='all'&&!v?(p.hr||0):v;}
function hTime(sec){sec=Math.round(sec||0);if(sec<3600)return Math.round(sec/60)+'p';var h=sec/3600;return(h>=10?Math.round(h):Math.round(h*10)/10)+'h';}
function vnWkShift(t,n){var a=t.split('-'),d=new Date(Date.UTC(+a[0],+a[1]-1,+a[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function hallLastLabel(){var pw=vnWkShift(vnWk(vnDayStr()),-7),n=Math.round((Date.parse(pw)-Date.parse('2026-11-16'))/604800000)+1,e=vnWkShift(pw,6),f=function(x){var a=x.split('-');return +a[2]+'/'+ +a[1];};return(n>=1?'TUẦN '+n+' · ':'')+f(pw)+' - '+f(e);}
function hallRank(per){var ps=(window.I8_HALL_DATA&&I8_HALL_DATA.players())||[],rows=ps.map(function(p){return{p:p,v:hallValue(p,per)};});
 rows.sort(function(a,b){return b.v-a.v||(a.p.name>b.p.name?1:-1);});var rk=0,pv=-1;rows.forEach(function(r,i){if(r.v!==pv){rk=i+1;pv=r.v;}r.rank=rk;});return rows;}
function hallRefresh(){var n=Date.now();if(HALL.data&&n-HALL.dataT<700)return HALL.data;HALL.dataT=n;var st=(window.I8_XPSTAT&&I8_XPSTAT.get())||{a:0,w:0,m:0,lv:0,name:'',base:0,next:0},ac=(window.I8_ACH&&I8_ACH.mine())||{ach:{},stats:{}},bs=(window.I8_ACH&&I8_ACH.badges())||[],ps=(window.I8_HALL_DATA&&I8_HALL_DATA.players())||[],me=null;
 ps.forEach(function(p){if(p.mine)me=p;});HALL.data={st:st,ac:ac,bs:bs,rows:hallRank(HALL.period),me:me,t:window.I8_ROOMSTAT?I8_ROOMSTAT():null};return HALL.data;}
/* ---- vẽ nội dung các bảng lên tường (trên lớp overlay nét cao) ---- */
function hallPlane(P,fn){var s=hpScr(P,0,0),sg=P.side==='R'?.5:-.5;o2.save();o2.setTransform(OS,sg*OS,0,OS,s[0]*OS,s[1]*OS);fn(o2,(P.b-P.a)*16,P.z1-P.z0);o2.restore();}
function hF(sz,w){return(w||'bold')+' '+sz+'px Tahoma,"Segoe UI",sans-serif';}
function hCut(c,s,w){s=String(s);if(c.measureText(s).width<=w)return s;while(s.length>1&&c.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…';}
var HMED=['#ffd84a','#d8dde6','#d9955a'];
function hallChamp(){var r=hallRank('last')[0];return r&&r.v>0?r:null;}
function hallPlaque(){var r=hallChamp(),x=PX(3.2,6.4)*OS,y=PY(3.2,6.4,0)*OS,w=118*OS,h=(r?36:14)*OS,L=x-w/2;
 o2.save();o2.fillStyle='rgba(60,18,20,.94)';o2.strokeStyle='#e7c35a';o2.lineWidth=OS;o2.fillRect(L,y,w,h);o2.strokeRect(L,y,w,h);o2.textAlign='center';
 o2.fillStyle='#ffe27a';o2.font=hF(5*OS);o2.fillText('👑 QUÁN QUÂN '+hallLastLabel(),x,y+6.4*OS);
 if(r){var p=r.p,c=null;try{c=thumbLook(p.lk,p.ou|0,p.hc|0,OS);}catch(e){}if(c){o2.fillStyle='rgba(231,195,90,.25)';o2.fillRect(L+3*OS,y+9*OS,24*OS,25*OS);o2.drawImage(c,L+2*OS,y+9*OS,23*OS*46/46,25*OS);}
  o2.textAlign='left';o2.fillStyle='#fff6d8';o2.font=hF(6.6*OS);o2.fillText(hCut(o2,p.name,86*OS),L+29*OS,y+17*OS);o2.fillStyle='#ffe27a';o2.font=hF(5.4*OS);o2.fillText(hTime(r.v)+' học trong tuần',L+29*OS,y+24*OS);o2.fillStyle='#cfe8d8';o2.fillText('Đã học '+(p.nw||0)+' tuần',L+29*OS,y+31*OS);}
 else{o2.fillStyle='#fff6d8';o2.font=hF(5.6*OS);o2.fillText('Chưa có dữ liệu tuần này',x,y+11*OS);}
 o2.restore();}
function hallBrand(){hallPlane(HPAN[4],function(c,w,h){var cx=w/2;c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#f0d27a';c.beginPath();c.arc(cx,15,11.5,0,6.3);c.fill();c.fillStyle='#7a1020';c.beginPath();c.arc(cx,15,9.6,0,6.3);c.fill();
  c.fillStyle='#e04040';c.beginPath();c.arc(cx+5,9.5,2.2,0,6.3);c.fill();
  c.fillStyle='#d8c8a0';c.beginPath();c.moveTo(cx-9,22);c.lineTo(cx-3,12);c.lineTo(cx+3,22);c.fill();c.fillStyle='#fff3d0';c.beginPath();c.moveTo(cx-9,22);c.lineTo(cx-3,12);c.lineTo(cx-.8,15.8);c.lineTo(cx-3,22);c.fill();
  c.fillStyle='#e8dcc0';c.beginPath();c.moveTo(cx-1.5,22);c.lineTo(cx+4,11);c.lineTo(cx+9.4,22);c.fill();c.fillStyle='#ffffff';c.beginPath();c.moveTo(cx+1,16.6);c.lineTo(cx+4,11);c.lineTo(cx+6.6,16);c.lineTo(cx+4,15);c.fill();
  c.fillStyle='#ffe27a';c.font=hF(5.2);c.fillText('MOUNTAIN IELTS',cx,31.5);c.fillStyle='#fff0cc';c.font=hF(3.4,'');c.fillText('ACHIEVEMENT HALL',cx,37.4);c.fillStyle='#e7c35a';c.font=hF(3.2);c.fillText('✦ HALL OF FAME ✦',cx,42);});}
function hallPanels(){var d=hallRefresh(),i;hallPlaque();hallBrand();
 /* A. bảng cá nhân */
 hallPlane(HPAN[0],function(c,w,h){c.textBaseline='middle';c.fillStyle='#f0d27a';c.font=hF(4.6);c.textAlign='center';c.fillText('THÀNH TÍCH CỦA EM',w/2,6.3);
  var me=d.me,nm=me?me.name:'Em',st=d.st,got=Object.keys(d.ac.ach||{}).length,tot=d.bs.length;
  try{if(window.I8_ISO&&I8_ISO.ready()&&me){var th=I8_ISO.thumb(me.ou|0,2,me.hc|0);if(th)c.drawImage(th,3,9,19,21);}}catch(e){}
  c.textAlign='left';c.fillStyle='#fff3c8';c.font=hF(5.4);c.fillText(hCut(c,nm,w-27),25,12);c.font=hF(4.6,'');c.fillStyle='#bfe8c8';c.fillText('Cấp '+(st.lv+1)+' · '+hCut(c,st.name||'',w-48),25,17.6);
  c.fillStyle='#ffe27a';c.font=hF(5);c.fillText('XP '+st.a,25,23);c.fillStyle='#e8e0cc';c.font=hF(4.4,'');var hr=me?Math.round(me.hr/360)/10:0;c.fillText('🔥'+(me?me.st:0)+' ngày · ⏱'+hr+'h · 🏅'+got+'/'+tot,25,28.4);
  var pr=st.next?Math.max(0,Math.min(1,(st.a-st.base)/(st.next-st.base))):1;c.fillStyle='#0c1f16';c.fillRect(4,31,w-8,3.6);c.fillStyle='#ffd84a';c.fillRect(4.4,31.4,(w-8.8)*pr,2.8);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(4.4,31.4,(w-8.8)*pr,1);});
 /* B. tường thành tựu: mỗi huy hiệu là 1 ô, sáng khi đã mở */
 hallPlane(HPAN[1],function(c,w,h){c.textBaseline='middle';c.textAlign='center';c.fillStyle='#f0d27a';c.font=hF(4.6);var got=Object.keys(d.ac.ach||{}).length;c.fillText('TƯỜNG THÀNH TỰU '+got+'/'+d.bs.length,w/2,6.3);
  var gs=[];d.bs.forEach(function(b){if(gs.indexOf(b.g)<0)gs.push(b.g);});var rh=Math.min(4.9,(h-10)/Math.max(1,gs.length));
  gs.forEach(function(g,gi){var y=10+gi*rh,x=3;c.textAlign='left';c.font=hF(3.4,'');c.fillStyle='#e8c8a0';c.fillText(g.slice(0,9),x,y+1.6);var bx=x+25,sw=2.7;
   d.bs.filter(function(b){return b.g===g;}).forEach(function(b,i){var on=!!d.ac.ach[b.id],xx=bx+i*(sw+.5);if(xx+sw>w-2)return;if(on){c.fillStyle='#ffd84a';c.fillRect(xx,y,sw,sw);c.fillStyle='#fff6c0';c.fillRect(xx,y,sw,1);}else{c.fillStyle='#2a0c12';c.fillRect(xx,y,sw,sw);c.fillStyle='#4a1a22';c.fillRect(xx,y,sw,.8);}});});});
 /* C. tủ trưng bày: huy hiệu đã đạt */
 hallPlane(HPAN[2],function(c,w,h){c.textBaseline='middle';c.textAlign='center';c.fillStyle='#f0d27a';c.font=hF(4.6);c.fillText('TỦ HUY HIỆU',w/2,6.3);
  var have=d.bs.filter(function(b){return d.ac.ach[b.id];}),shown=have.slice(-24);
  if(!shown.length){c.fillStyle='#d8c8a8';c.font=hF(4.4,'');c.fillText('Chưa có huy hiệu nào',w/2,h/2);c.fillText('Hãy học để mở huy hiệu đầu tiên!',w/2,h/2+6);return;}
  for(var r=0;r<3;r++)for(var q=0;q<8;q++){var b=shown[r*8+q];if(!b)continue;var x=5+q*8.1,y=11+r*12.5;c.fillStyle='#e7c35a';c.beginPath();c.arc(x+3,y+3.4,3.2,0,6.3);c.fill();c.fillStyle='#fff3a8';c.beginPath();c.arc(x+2.4,y+2.6,1.4,0,6.3);c.fill();c.fillStyle='#8a5a10';c.font=hF(2.8);c.textAlign='center';c.fillText(String(b.mark).slice(0,3),x+3,y+3.6);c.fillStyle='#c8363f';c.fillRect(x+1.4,y+6.4,1.2,2.2);c.fillRect(x+3.4,y+6.4,1.2,2.2);}});
 /* D. bảng vàng thời gian học */
 hallPlane(HPAN[3],function(c,w,h){c.textBaseline='middle';c.textAlign='left';c.fillStyle='#f0d27a';c.font=hF(5.2);c.fillText('🏆 BẢNG VÀNG GIỜ HỌC',4,6);
  var tabs=[['week','Tuần'],['month','Tháng'],['all','Tổng']];tabs.forEach(function(t,i){var x=w-62+i*20,on=HALL.period===t[0];c.fillStyle=on?'#ffd84a':'#4a2c1a';c.fillRect(x,2.6,18.4,6.8);c.fillStyle=on?'#3a2208':'#e8d2a0';c.textAlign='center';c.font=hF(4.6);c.fillText(t[1],x+9.2,6.1);});
  var rows=d.rows,top=rows.slice(0,10);if(!top.length||!top[0].v&&rows.length<1){}
  c.textAlign='left';
  top.forEach(function(r,i){var col=i<5?0:1,ri=i%5,x=4+col*(w/2-1),y=14+ri*5.7;var mc=r.rank<=3&&r.v?HMED[r.rank-1]:null;
   c.fillStyle=r.p.mine?'rgba(255,216,74,.22)':'rgba(255,255,255,.05)';c.fillRect(x-1,y-2.5,w/2-5,5.2);
   if(mc){c.fillStyle=mc;c.beginPath();c.arc(x+2,y,2.3,0,6.3);c.fill();c.fillStyle='#3a2208';c.font=hF(3.6);c.textAlign='center';c.fillText(r.rank,x+2,y+.2);}else{c.fillStyle='#bba88a';c.font=hF(3.8);c.textAlign='center';c.fillText(r.rank,x+2,y+.2);}
   c.textAlign='left';c.fillStyle=mc||'#fff0cc';c.font=hF(4.4);c.fillText(hCut(c,r.p.name.split(/\s+/).slice(-2).join(' '),w/2-34),x+6,y+.2);c.textAlign='right';c.fillStyle=mc||'#ffe27a';c.fillText(hTime(r.v),x+w/2-7,y+.2);});
  var mine=rows.filter(function(r){return r.p.mine;})[0];c.textAlign='left';c.fillStyle='#bfe8c8';c.font=hF(4.2,'');
  if(!rows.length)c.fillText('Chưa có dữ liệu giờ học của lớp',4,42.4);else if(mine&&mine.rank>10)c.fillText('Em đang ở hạng #'+mine.rank+' · '+hTime(mine.v),4,42.4);else c.fillText('Bấm bảng để xem top 10 và hồ sơ từng bạn',4,42.4);});
}
/* ---- khung vẽ cả Đại sảnh ---- */
function hallDraw(){if(!HALL.ready)buildHall();var p=PHD[cur];g.drawImage(hallBG(cur),0,0);
 var list=[],i;HALL.items.forEach(function(it){list.push({k:it.key,it:it});});
 for(i=0;i<all.length;i++){var o=all[i];if((o.mp||'lounge')!==curMap)continue;list.push({k:px(o)+py(o),ch:o});}
 for(i=0;i<pets.length;i++){var pt=pets[i];if((pt.ow.mp||'lounge')!==curMap)continue;list.push({k:pt.x+pt.y,ch:pt});}
 list.sort(function(a,b){return a.k-b.k;});
 /* ánh sáng vàng dưới bục */
 g.globalCompositeOperation='lighter';var tx=Math.round(PX(HT.cx,HT.cy)),ty=Math.round(PY(HT.cx,HT.cy,0)),pu=anim?(.7+.3*Math.sin(tick/14)):.8;g.globalAlpha=.55*pu;g.drawImage(glowSpr(46,'255,200,70'),tx-46,ty-14,92,30);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(i=0;i<list.length;i++){var e=list[i];if(e.it){g.drawImage(e.it.cv,e.it.bx,e.it.by);}else drawChar(e.ch);}
 /* hào quang cúp + lấp lánh */
 var cy2=Math.round(PY(HT.cx,HT.cy,34));g.globalCompositeOperation='lighter';g.globalAlpha=.65*pu;g.drawImage(glowSpr(36,'255,216,90'),tx-36,cy2-36);g.globalAlpha=.4*pu;g.drawImage(glowSpr(54,'255,200,80'),tx-54,cy2-52);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(anim){for(var s=0;s<10;s++){var ph=Math.floor(tick/20)+s*5,hx=hsh(s,ph,3),hy=hsh(s,ph,5),life=(tick%20)/20,sz=Math.sin(life*Math.PI),X=tx+Math.round((hx-.5)*48),Y=cy2-8-Math.round(hy*40),r=sz>.6?2:1;if(sz<.15)continue;g.fillStyle=s%3?'#fff3a8':'#ffffff';g.fillRect(X-r,Y,r*2+1,1);g.fillRect(X,Y-r,1,r*2+1);}}
 g.globalCompositeOperation='lighter';g.globalAlpha=.38*pu;HGL.forEach(function(q){g.drawImage(glowSpr(15,'255,205,110'),Math.round(PX(q[0],q[1]))-15,Math.round(PY(q[0],q[1],q[2]))-15);});g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(p.tint){g.fillStyle=p.tint;g.fillRect(0,0,W,H);}
 if(p.lamp){g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(glowSpr(60,'255,196,100'),tx-60,cy2-30);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 dg.drawImage(low,0,0,W*OS,H*OS);}


/* ===== THẾ GIỚI (bản trang web): va chạm theo footprint, BFS, di chuyển, ngồi/đứng ===== */
var RAD=.22,CS=.5,GW=N*2,GH=M*2,grid=[];
function isFree(x,y,r){r=r==null?RAD:r;if(x<.3||y<.3||x>N-.3||y>M-.3)return false;for(var i=0;i<SOLIDS.length;i++){var s=SOLIDS[i];if(x>s.x0-r&&x<s.x1+r&&y>s.y0-r&&y<s.y1+r)return false;}return true;}
function rebuildGrid(){for(var gy=0;gy<GH;gy++){grid[gy]=[];for(var gx=0;gx<GW;gx++)grid[gy][gx]=!isFree((gx+.5)*CS,(gy+.5)*CS);}}rebuildGrid();
function cellBlocked(gx,gy){return gx<0||gy<0||gx>=GW||gy>=GH||grid[gy][gx];}
function nearestFreeCell(x,y){var cx=Math.floor(x/CS),cy=Math.floor(y/CS);if(!cellBlocked(cx,cy))return[cx,cy];for(var r=1;r<6;r++)for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&!cellBlocked(cx+dx,cy+dy))return[cx+dx,cy+dy];return null;}
function clearLine(x1,y1,x2,y2){var n=Math.ceil(Math.hypot(x2-x1,y2-y1)/.08);for(var i=1;i<=n;i++){if(!isFree(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n))return false;}return true;}
function findPath(o,tx,ty){var st=nearestFreeCell(o.x,o.y),goal=[Math.floor(tx/CS),Math.floor(ty/CS)],exact=true;if(!st)return null;
 if(cellBlocked(goal[0],goal[1])){if(!isFree(tx,ty))return null;var ng=nearestFreeCell(tx,ty);if(!ng)return null;goal=ng;exact=false;}
 var sx=st[0],sy=st[1],gx2=goal[0],gy2=goal[1],prev={},q=[[sx,sy]],seen={};seen[sx+','+sy]=1;var found=false;
 for(var qi=0;qi<q.length;qi++){var c=q[qi];if(c[0]===gx2&&c[1]===gy2){found=true;break;}
  var ds=[[1,0],[-1,0],[0,1],[0,-1]];for(var k=0;k<4;k++){var nx=c[0]+ds[k][0],ny=c[1]+ds[k][1],key=nx+','+ny;if(!seen[key]&&!cellBlocked(nx,ny)){seen[key]=1;prev[key]=c;q.push([nx,ny]);}}}
 if(!found)return null;var p=[],c2=[gx2,gy2];while(c2[0]!==sx||c2[1]!==sy){p.unshift([(c2[0]+.5)*CS,(c2[1]+.5)*CS]);c2=prev[c2[0]+','+c2[1]];}
 if(exact)p.push([tx,ty]);else{var lw=p.length?p[p.length-1]:[o.x,o.y];if(clearLine(lw[0],lw[1],tx,ty))p.push([tx,ty]);}
 var out=[],cx0=o.x,cy0=o.y,i2=0;while(i2<p.length){var j=p.length-1;while(j>i2&&!clearLine(cx0,cy0,p[j][0],p[j][1]))j--;out.push(p[j]);cx0=p[j][0];cy0=p[j][1];i2=j+1;}return out;}
function nearestFreePoint(x,y){if(isFree(x,y))return[x,y];for(var r=.25;r<2.5;r+=.25)for(var a=0;a<12;a++){var px=x+Math.cos(a*.5236)*r,py=y+Math.sin(a*.5236)*r;if(isFree(px,py))return[px,py];}return null;}
function dirFrom(dx,dy,prev){var vx=dx-dy,vy=dx+dy;if(Math.abs(vx)<1e-3&&Math.abs(vy)<1e-3)return prev;var right=vx>.001?true:vx<-.001?false:(prev==='se'||prev==='ne'),down=vy>.001?true:vy<-.001?false:(prev==='se'||prev==='sw');return down?(right?'se':'sw'):(right?'ne':'nw');}
var WPS=[[8.5,8.2],[3.2,3.5],[2.6,11],[9,12.2],[12.5,8.4],[14,11.8],[14,5.2],[10,3],[6.5,8.4],[3,12.2],[12,12.3],[7.6,3.8],[2.6,5],[14.5,9.6]].filter(function(p){return isFree(p[0],p[1]);});
var DOORS=[[1.4,11.3],[1.5,10.3],[2.5,10.9],[2.6,11.9],[3.9,10.7],[2.4,9.6]].filter(function(p){return isFree(p[0],p[1]);});
if(!DOORS.length)DOORS=WPS.slice(0,3);
var all=[],chars={},tick=0,meId=null;
function mkc(id,name,look,x,y){return{id:id,name:name,look:look,x:x,y:y,dir:'se',wp:[],v:0,fr:0,sitT:0,sitting:false,seat:null,cur:null,status:'off',rem:0,paused:false,mine:false,wave:0,say:'',sayT:0,lastEmote:0,keyMove:false,manual:false,idle:30,retry:0,emSeen:0,lkKey:'',mp:'lounge'};}
function sendTo(o,x,y,seat){var p=findPath(o,x,y);if(!p)return false;if(o.seat&&o.seat!==seat){if(o.seat.who===o)o.seat.who=null;o.seat=null;}o.sitting=false;o.wp=p;if(seat){o.seat=seat;seat.who=o;}return true;}
function standUp(o){o.sitting=false;if(o.seat){if(o.seat.who===o)o.seat.who=null;o.seat=null;}o.wp=[];}
function px(o){return o.cur?o.x+(o.cur.cx-o.cur.ax)*o.sitT:o.x;}
function py(o){return o.cur?o.y+(o.cur.cy-o.cur.ay)*o.sitT:o.y;}
function step(o){
 var target=o.sitting?1:0;if(o.sitT<target)o.sitT=Math.min(1,o.sitT+.1);else if(o.sitT>target)o.sitT=Math.max(0,o.sitT-.1);
 if(!o.sitting&&o.sitT===0)o.cur=null;
 if(o.wave>0)o.wave--;if(o.sayT>0)o.sayT--;
 if(o.sitting||o.sitT>0){o.v=0;return;}
 if(!o.wp.length){o.v=0;return;}
 var t=o.wp[0],dx=t[0]-o.x,dy=t[1]-o.y,d=Math.hypot(dx,dy),last=o.wp.length===1,sp=last?Math.min(.1,.025+d*.12):.1;o.v+=(sp-o.v)*.35;o.fr++;
 if(d<=o.v+.005){o.x=t[0];o.y=t[1];o.wp.shift();if(!o.wp.length){o.v=0;if(o.seat){o.sitting=true;o.cur=o.seat;o.dir='sw';}}return;}
 o.dir=dirFrom(dx,dy,o.dir);o.x+=dx/d*o.v;o.y+=dy/d*o.v;}
function face(o,t){if(o.sitting||o.wp.length)return;o.dir=dirFrom(px(t)-o.x,py(t)-o.y,o.dir);}
var keys={};
function keyStep(o){var vx=0,vy=0;if(keys.up){vx-=1;vy-=1;}if(keys.down){vx+=1;vy+=1;}if(keys.left){vx-=1;vy+=1;}if(keys.right){vx+=1;vy-=1;}
 if(!vx&&!vy){if(o.keyMove){o.keyMove=false;o.v=0;}return false;}
 o.manual=true;if(o.sitting){standUp(o);return true;}if(o.sitT>0)return true;
 o.wp=[];o.keyMove=true;var l=Math.hypot(vx,vy),sp=.09;vx=vx/l*sp;vy=vy/l*sp;
 var nx=o.x+vx,ny=o.y+vy;if(isFree(nx,ny)){o.x=nx;o.y=ny;}else if(isFree(nx,o.y)){o.x=nx;vy=0;}else if(isFree(o.x,ny)){o.y=ny;vx=0;}else{vx=vy=0;}
 if(vx||vy){o.dir=dirFrom(vx,vy,o.dir);o.v=sp;o.fr++;}else o.v=0;return true;}
function nearestSeat(o,maxd){var best=null,bd=maxd;SEATS.forEach(function(s){if(s.who&&s.who!==o)return;var d=Math.hypot(s.ax-o.x,s.ay-o.y);if(d<bd){bd=d;best=s;}});return best;}
function spawnSpot(o,det){var best=null,h=hashStr(String(o.id));for(var t=0;t<16;t++){var w=det?WPS[(h+t*7)%WPS.length]:WPS[Math.floor(Math.random()*WPS.length)],jx=det?(((h>>>(t%9))&63)/63-.5)*1.4:(Math.random()-.5)*1.4,jy=det?(((h>>>((t+3)%9))&63)/63-.5)*1.4:(Math.random()-.5)*1.4,p=nearestFreePoint(w[0]+jx,w[1]+jy);if(!p)continue;var ok=true;for(var i=0;i<all.length;i++){var c=all[i];if(c!==o&&c.mp===o.mp&&Math.hypot(c.x-p[0],c.y-p[1])<1.1){ok=false;break;}}if(ok)return p;if(!best)best=p;}return best||WPS[0]||[2.6,11.5];}
function rndWp(){return WPS[Math.floor(Math.random()*WPS.length)];}
function doorSpot(o){var h=0;for(var i=0;i<o.id.length;i++)h=(h*31+o.id.charCodeAt(i))>>>0;return DOORS[h%DOORS.length];}
function freeSeat(){for(var i=0;i<SEATS.length;i++)if(!SEATS[i].who&&SEATS[i].desk>=0)return SEATS[i];return null;}
/* điều khiển tự động theo trạng thái đồng hồ: Focus = ngồi học, Break = đi lại thư giãn, Not studying = đứng gần cửa */
function control(o){
 if(o.manual)return;if(o.sitT>0&&!o.sitting)return;
 if(o.status!=='focus'&&(o.seat||o.sitting))standUp(o);}
function idleWalk(o){if(o.wp.length||o.sitT>0)return;if(--o.idle>0)return;o.idle=70+Math.floor(Math.random()*150);if(Math.random()<.3){o.wave=50;return;}var w=rndWp();sendTo(o,w[0]+(Math.random()-.5)*.6,w[1]+(Math.random()-.5)*.6);}

/* ===== VẼ + ĐIỀU KHIỂN + GIAO DIỆN (bản trang web) ===== */
var hooks=hooks||{};
container.innerHTML='<div class="rmi-bar" data-k="ph"></div><div class="rmi-stage" tabindex="0" aria-label="Phòng học isometric. Bấm vào phòng rồi dùng mũi tên hoặc WASD để đi, phím E để ngồi hoặc đứng dậy."><canvas class="rmi-cv"></canvas><canvas class="rmi-ov"></canvas><div class="rmi-menu"></div><button type="button" class="rmi-sit">Take a seat</button></div><div class="rmi-bar" data-k="cb"><span class="rmi-lbl">Nhân vật của em:</span></div><p class="rmi-hint">Bấm vào phòng rồi dùng mũi tên hoặc WASD để đi, phím E để ngồi hoặc đứng dậy. Bấm ghế để ngồi, bấm một bạn để vẫy tay hoặc gửi lời động viên. Đồng hồ vẫn chạy theo cách cũ: em mở trang là tự chạy, rời trang hoặc không thao tác thì tự dừng.</p>';
var stage=container.querySelector('.rmi-stage'),dc=container.querySelector('.rmi-cv'),ov=container.querySelector('.rmi-ov'),menu=container.querySelector('.rmi-menu'),sitBtn=container.querySelector('.rmi-sit');
/* nút bật/tắt hiệu ứng cảnh của skin (chỉ ảnh hưởng máy của em, mặc định bật) */
(function(){var fb=document.createElement('button');fb.type='button';fb.className='rmi-fx';function fxOn(){try{return localStorage.getItem('i8-skinfx')!=='0';}catch(e){return true;}}function paint(){fb.textContent=fxOn()?'✨ Hiệu ứng skin: Bật':'✨ Hiệu ứng skin: Tắt';}fb.style.cssText='position:absolute;right:6px;top:6px;z-index:5;font:600 11px Tahoma,sans-serif;padding:3px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(20,13,56,.72);color:#ffd89a;cursor:pointer';['mousedown','pointerdown','touchstart','keydown'].forEach(function(n){fb.addEventListener(n,function(ev){ev.stopPropagation();});});fb.addEventListener('click',function(ev){ev.stopPropagation();try{localStorage.setItem('i8-skinfx',fxOn()?'0':'1');}catch(e){}paint();});paint();if(getComputedStyle(stage).position==='static')stage.style.position='relative';stage.appendChild(fb);})();
var low=document.createElement('canvas');low.width=W;low.height=H;var g=low.getContext('2d');g.imageSmoothingEnabled=false;
var dg=dc.getContext('2d'),o2=ov.getContext('2d'),OS=2;
var FXMAX=14,FXB=14,QCAP=(window.devicePixelRatio||1)>=1.5?2:3,_qs=0,_qn=0;function qAdapt(dt){if(dt>200||dt<=0)return;_qs+=dt;if(++_qn>=45){var av=_qs/_qn;_qs=0;_qn=0;if(av>42){if(FXMAX>2)FXMAX=Math.max(2,FXMAX-3);else if(QCAP>1)QCAP--;}else if(av<26&&FXMAX<14)FXMAX++;}}
function sizeCanvases(){var w=stage.clientWidth||W,dpr=window.devicePixelRatio||1,k=Math.max(1,Math.min(QCAP,Math.ceil(w*dpr/W)));if(k!==OS||dc.width!==W*k){OS=k;dc.width=ov.width=W*k;dc.height=ov.height=H*k;dg.imageSmoothingEnabled=false;}}
function R2(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
function cssC(c){return'rgb('+(c&255)+','+((c>>8)&255)+','+((c>>16)&255)+')';}
function p2(n){return('0'+n).slice(-2);}function mmss(s){s=Math.max(0,Math.ceil(s||0));return p2(Math.floor(s/60))+':'+p2(s%60);}
var mode='auto',cur='afternoon';
function autoPhase(){var h=new Date().getHours();return h>=5&&h<11?'morning':h>=11&&h<17?'afternoon':h>=17&&h<20?'evening':'night';}
var GLOW={};function glowSpr(r,col){var k=r+col,c=GLOW[k];if(c)return c;c=GLOW[k]=document.createElement('canvas');c.width=c.height=r*2;var x=c.getContext('2d'),gr=x.createRadialGradient(r,r,1,r,r,r);gr.addColorStop(0,'rgba('+col+',0.55)');gr.addColorStop(.45,'rgba('+col+',0.16)');gr.addColorStop(1,'rgba('+col+',0)');x.fillStyle=gr;x.fillRect(0,0,r*2,r*2);return c;}
var RB38=['#ff3d6e','#ff8a1c','#ffe03a','#3de06a','#3ac8ff','#d65bff'];
function age38(o){if(o._s38==null)o._s38=tick;return tick-o._s38;}
function bub38(x,y,k,kind,al){g.save();g.translate(Math.round(x),Math.round(y));g.scale(k,k);g.globalAlpha=al*.95;g.fillStyle='rgba(60,20,10,.55)';g.strokeStyle='#ffd24a';g.lineWidth=2;g.beginPath();g.moveTo(-9,-6);g.quadraticCurveTo(-9,-10,-5,-10);g.lineTo(5,-10);g.quadraticCurveTo(9,-10,9,-6);g.lineTo(9,2);g.quadraticCurveTo(9,6,5,6);g.lineTo(0,6);g.lineTo(-5,11);g.lineTo(-4,6);g.lineTo(-5,6);g.quadraticCurveTo(-9,6,-9,2);g.closePath();g.fill();g.stroke();g.fillStyle='#fff1c4';
 if(kind===0){g.fillRect(-5,-2,2,2);g.fillRect(-1,-2,2,2);g.fillRect(3,-2,2,2);}else if(kind===1){g.fillRect(-5,-5,3,3);g.fillRect(-5,-2,1,3);g.fillRect(1,-5,3,3);g.fillRect(1,-2,1,3);}else{g.fillRect(-5,-5,10,1);g.fillRect(-5,-2,10,1);g.fillRect(-5,1,6,1);}g.restore();}
function drawAura38(sx,sy,age){var t=tick,cx=sx,cy=sy-22,ap=Math.min(1,Math.max(0,(age-40)/60)),RH=30;
 g.globalCompositeOperation='lighter';g.globalAlpha=(.45+.1*Math.sin(t/12))*ap;g.drawImage(glowSpr(50,'255,170,60'),cx-50,cy-50);g.globalAlpha=.8*ap;g.drawImage(glowSpr(40,'255,190,80'),sx-40,sy-11,80,22);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(age<100){for(var w=0;w<3;w++){var a0=age-w*10;if(a0<0)continue;var rr,al;if(a0<50){rr=4+a0*1.4;al=1-a0/50;}else{var u=Math.min(1,(a0-50)/50),e=u*u*(3-2*u);rr=74-(74-RH)*e;al=.35+.65*e;}g.strokeStyle=w===1?'#fff1c4':'#ffc233';g.lineWidth=2.2-w*.4;g.globalAlpha=Math.max(0,Math.min(1,al));g.beginPath();g.arc(cx,cy,rr,0,7);g.stroke();g.beginPath();g.ellipse(sx,sy+1,rr*1.1,rr*.35,0,0,7);g.stroke();}g.globalAlpha=1;}
 var hal=age<100?Math.max(0,(age-50)/50):1;
 g.globalAlpha=hal;g.strokeStyle='#ffc233';g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,RH,0,7);g.stroke();g.strokeStyle='#fff1c4';g.lineWidth=1;g.beginPath();g.arc(cx,cy,RH+3,0,7);g.stroke();
 for(var i=0;i<48;i++){var an=t/140+i*Math.PI/24,l=(i%4===0)?7:(i%2?3:5);g.strokeStyle=i%4===0?'#fff1c4':'#ffc233';g.lineWidth=1.2;g.beginPath();g.moveTo(cx+Math.cos(an)*(RH+4),cy+Math.sin(an)*(RH+4));g.lineTo(cx+Math.cos(an)*(RH+4+l),cy+Math.sin(an)*(RH+4+l));g.stroke();}
 g.globalAlpha=ap;
 for(var sd=-1;sd<=1;sd+=2){for(var b=0;b<10;b++){var x=cx+sd*(9+b*3.3),hh=Math.max(3,(26-b*2.2)*(.7+.3*Math.sin(t/6+b*.8+(sd>0?1.5:0)))),yb=cy+8-b*.5;for(var k=0;k<hh;k+=2){g.fillStyle=RB38[Math.min(5,Math.floor(k/hh*6))];g.fillRect(Math.round(x),Math.round(yb-k-2),2,2);}g.fillStyle='rgba(255,255,255,.5)';g.fillRect(Math.round(x),Math.round(yb-hh-2),2,1);}}
 g.globalAlpha=1;
 var cr=[[-7,0],[-4,-4],[0,-1],[4,-4],[7,0]];g.globalAlpha=ap;var cyc=cy-45+Math.round(Math.sin(t/14)*2);g.fillStyle='#ffc233';g.fillRect(cx-8,cyc,16,4);cr.forEach(function(q,i){g.fillRect(cx+q[0]-1,cyc-4+q[1]-(i%2?0:2),3,6);});g.fillStyle='#fff1c4';g.fillRect(cx-8,cyc,16,1);g.fillStyle='#ff4a6a';g.fillRect(cx-1,cyc+1,2,2);g.fillStyle='#7df9ff';g.fillRect(cx-6,cyc+1,2,2);g.fillRect(cx+4,cyc+1,2,2);g.globalCompositeOperation='lighter';g.globalAlpha=ap*.6;g.drawImage(glowSpr(14,'255,210,90'),cx-14,cyc-10);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 g.globalAlpha=ap;for(var r=0;r<4;r++){var rx=36-r*6,ry=11-r*1.7;g.save();g.setLineDash([6-r,4]);g.lineDashOffset=-(t/(2+r))*(r%2?-1:1);g.strokeStyle=['#ffc233','#ff9ad0','#fff1c4','#ffc233'][r];g.lineWidth=r===0?2:1.6;g.beginPath();g.ellipse(sx,sy+1,rx,ry,0,0,7);g.stroke();g.restore();}g.globalAlpha=1;
}
function drawFront38(sx,sy,age){var t=tick,cx=sx,cy=sy-22,ap=Math.min(1,Math.max(0,(age-40)/60));g.globalAlpha=ap;
 for(var r=0;r<2;r++){g.save();g.translate(cx,cy+4);g.rotate((r?.5:-.5));g.strokeStyle=r?'#ffe27a':'#ffc233';g.lineWidth=3.2;var a0=t/50*(r?-1:1);g.beginPath();g.ellipse(0,0,38,12,0,a0,a0+Math.PI*1.4);g.stroke();g.strokeStyle='#fff1c4';g.lineWidth=1;g.beginPath();g.ellipse(0,0,38,12,0,a0+.1,a0+Math.PI*1.3);g.stroke();g.restore();}
 var B=[[-36,-34,1,0],[37,-40,1.25,1],[39,-18,.95,2]];B.forEach(function(q,i){bub38(cx+q[0]+Math.round(Math.sin(t/20+i)*2),cy+q[1]+Math.round(Math.sin(t/16+i*2)*3),q[2],q[3],ap);});
 for(var s2=0;s2<8;s2++){var a3=t/30+s2*.8,x3=Math.round(cx+Math.cos(a3)*(28+s2*2)),y3=Math.round(cy+Math.sin(a3)*(24+s2));if((Math.floor(t/7)+s2)%2){g.fillStyle='#fff';g.fillRect(x3,y3,1,1);g.fillStyle='#ffd24a';g.fillRect(x3-1,y3,1,1);g.fillRect(x3+1,y3,1,1);g.fillRect(x3,y3-1,1,1);g.fillRect(x3,y3+1,1,1);}}
 g.globalAlpha=1;}

function pen37a(x,y){var G='#ffc233',G2='#fff1c4',D='#8a5a10',E='#22c79a',K='#17121c';
 g.fillStyle='#0a0a0e';g.fillRect(x-4,y-33,8,34);g.fillStyle=K;g.fillRect(x-3,y-32,6,24);g.fillStyle='#2a3a36';g.fillRect(x-3,y-32,2,24);
 g.fillStyle=G;g.fillRect(x-3,y-34,6,3);g.fillStyle=G2;g.fillRect(x-3,y-34,6,1);g.fillStyle=G;g.fillRect(x-3,y-14,6,2);g.fillRect(x-3,y-26,6,1);g.fillStyle=E;g.fillRect(x-3,y-12,6,2);
 g.fillStyle=G;g.fillRect(x-2,y-10,4,3);g.fillRect(x-1,y-7,2,3);g.fillStyle=G2;g.fillRect(x-1,y-6,1,3);g.fillStyle=D;g.fillRect(x,y-4,1,3);
 g.fillStyle=E;g.fillRect(x-1,y-2,2,2);g.globalCompositeOperation='lighter';g.globalAlpha=.5+.2*Math.sin(tick/8);g.drawImage(glowSpr(8,'60,230,170'),x-8,y-8);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function pen37b(x,y){var W='#ffffff',S='#d8d4e0',G='#ffc233',E='#22c79a',K='#17121c',I='#101820';
 g.fillStyle='#0a0a0e';g.fillRect(x-5,y-5,10,7);g.fillStyle=I;g.fillRect(x-4,y-4,8,5);g.fillStyle=G;g.fillRect(x-5,y-6,10,2);g.fillStyle=E;g.fillRect(x-3,y-3,6,1);
 for(var i=0;i<30;i++){var px=x-1+Math.round(i*.18),py=y-6-i;g.fillStyle=G;g.fillRect(px,py,1,1);var w=i<4?0:(i<10?3:(i<24?4-Math.floor((i-10)/6):1));for(var k=1;k<=w;k++){g.fillStyle=k===w?'#101820':(i%2?W:S);g.fillRect(px+k,py,1,1);}if(i>6){g.fillStyle=i%3?S:W;g.fillRect(px-1,py,1,1);g.fillRect(px-2,py,1,1);}}
 g.fillStyle=E;g.fillRect(x-1,y-37,2,2);g.fillStyle='#ffc233';g.fillRect(x-1,y-38,1,1);}
function orbit37(sx,sy,front){var t=tick,cx=sx,cy=sy-22;for(var i=0;i<2;i++){var a=t/45+i*Math.PI,sn=Math.sin(a),isF=sn>0;if(isF!==!!front)continue;var x=cx+Math.cos(a)*32,y=cy+sn*9+19,tilt=Math.cos(a)*.35,sc=isF?1:.85;g.save();g.translate(Math.round(x),Math.round(y));g.rotate(tilt);g.scale(sc,sc);if(!isF)g.globalAlpha=.75;if(i)pen37b(0,0);else pen37a(0,0);g.restore();}}
function drawFront37(sx,sy){orbit37(sx,sy,1);}
function drawAura37(sx,sy){var t=tick,cx=sx,cy=sy-22;var vg=g.createRadialGradient(cx,cy,4,cx,cy,44);vg.addColorStop(0,'rgba(4,22,18,.88)');vg.addColorStop(.65,'rgba(4,22,18,.6)');vg.addColorStop(1,'rgba(4,22,18,0)');g.fillStyle=vg;g.fillRect(cx-46,cy-46,92,92);
 g.globalCompositeOperation='lighter';g.globalAlpha=.4+.12*Math.sin(t/12);g.drawImage(glowSpr(46,'60,230,170'),cx-46,cy-46);g.globalAlpha=.85;g.drawImage(glowSpr(36,'70,235,180'),sx-36,sy-10,72,20);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(var r=0;r<3;r++){g.save();g.translate(cx,cy+2);g.rotate(-.5+r*.45);g.strokeStyle=r===1?'#d8fff0':'#3de0a8';g.globalAlpha=.85-r*.12;g.lineWidth=r===1?1:1.6;var a0=t/(60+r*20)+r*2;g.beginPath();g.ellipse(0,0,36-r*3,11+r*2,0,a0,a0+3.9);g.stroke();g.restore();}
 g.globalAlpha=1;
 g.strokeStyle='#ffe27a';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy-24,15,4.5,0,0,7);g.stroke();g.strokeStyle='#ffc233';g.beginPath();g.ellipse(cx,cy-24,19,6,0,0,7);g.stroke();
 g.fillStyle='#fff1c4';g.fillRect(cx-1,cy-40,2,10);g.fillRect(cx-5,cy-36,10,2);g.fillStyle='#ffc233';g.fillRect(cx-1,cy-44,2,3);
 g.strokeStyle='#3de0a8';g.lineWidth=1.6;g.globalAlpha=.9;g.beginPath();g.ellipse(sx,sy+1,30,9,0,0,7);g.stroke();g.strokeStyle='#fff1c4';g.lineWidth=1;g.beginPath();g.ellipse(sx,sy+1,24,7,0,0,7);g.stroke();g.globalAlpha=1;
 orbit37(sx,sy,0);
 for(var k=0;k<7;k++){var a=t/55+k*.9,rr=30+(k%3)*5,px2=Math.round(cx+Math.cos(a)*rr*1.05),py2=Math.round(cy+Math.sin(a)*rr*.75)+Math.round(Math.sin(t/9+k)*2);g.fillStyle='#fbf1d6';g.fillRect(px2-3,py2-4,6,8);g.fillStyle='#ffc233';g.fillRect(px2-3,py2-4,6,1);g.fillStyle='#8a6a3a';g.fillRect(px2-2,py2-2,4,1);g.fillRect(px2-2,py2,3,1);g.fillRect(px2-2,py2+2,4,1);}
 for(var e=0;e<12;e++){var ex=Math.round(cx-28+((e*17+t/3)%56)),ey=Math.round(sy-((e*13+t/2)%56));g.fillStyle=e%2?'#ffd24a':'#fff1c4';g.fillRect(ex,ey,1,1);}
 for(var q=0;q<5;q++){var a3=t/30+q*1.3,x3=Math.round(cx+Math.cos(a3)*(24+q*3)),y3=Math.round(cy+Math.sin(a3)*(20+q*2));if((Math.floor(t/7)+q)%2){g.fillStyle='#fff';g.fillRect(x3,y3,1,1);g.fillStyle='#ffd24a';g.fillRect(x3-1,y3,1,1);g.fillRect(x3+1,y3,1,1);g.fillRect(x3,y3-1,1,1);g.fillRect(x3,y3+1,1,1);}}
}

function earPath(q,cx,cy,k){q.beginPath();q.moveTo(cx-8*k,cy+30*k);q.bezierCurveTo(cx+10*k,cy+36*k,cx+20*k,cy+20*k,cx+22*k,cy+8*k);q.bezierCurveTo(cx+26*k,cy-12*k,cx+22*k,cy-30*k,cx+2*k,cy-32*k);q.bezierCurveTo(cx-18*k,cy-34*k,cx-26*k,cy-16*k,cx-20*k,cy-2*k);q.bezierCurveTo(cx-16*k,cy+10*k,cx-14*k,cy+18*k,cx-8*k,cy+30*k);q.closePath();}
function drawAura36(sx,sy){var t=tick,cx=sx+1,cy=sy-26;
 g.globalCompositeOperation='lighter';g.globalAlpha=.45+.12*Math.sin(t/12);g.drawImage(glowSpr(46,'40,200,255'),cx-46,cy-40);g.globalAlpha=.8;g.drawImage(glowSpr(34,'60,210,255'),sx-34,sy-10,68,18);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 var gr=g.createLinearGradient(cx,cy-32,cx,cy+34);gr.addColorStop(0,'rgba(30,70,150,.75)');gr.addColorStop(1,'rgba(8,16,50,.85)');
 earPath(g,cx,cy,1.05);g.fillStyle=gr;g.fill();
 g.save();g.shadowColor='#2ad0e8';g.shadowBlur=6;g.lineWidth=2.4;g.strokeStyle='#7df9ff';earPath(g,cx,cy,1.05);g.stroke();g.restore();
 g.lineWidth=1.6;g.strokeStyle='#bfefff';g.beginPath();g.moveTo(cx-6,cy+16);g.bezierCurveTo(cx-15,cy-2,cx-8,cy-23,cx+6,cy-21);g.bezierCurveTo(cx+17,cy-19,cx+15,cy-4,cx+6,cy+3);g.stroke();
 g.strokeStyle='#7df9ff';g.beginPath();g.arc(cx-1,cy+6,4,-1.2,2.2);g.stroke();g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.8)';earPath(g,cx,cy,.93);g.stroke();
 for(var k=0;k<3;k++){var ph=((t/16+k)%3)/3,r=6+ph*18;g.globalAlpha=(1-ph)*.9;g.strokeStyle='#bfefff';g.lineWidth=1.5;g.beginPath();g.arc(cx-30,cy+4,r,-.8,.8);g.stroke();g.beginPath();g.arc(cx+34,cy+4,r,Math.PI-.8,Math.PI+.8);g.stroke();}g.globalAlpha=1;
 for(var side=0;side<2;side++){for(var b=0;b<5;b++){var hh=2+Math.round(Math.abs(Math.sin(t/7+b*1.3+side*2))*5),bx=side?sx+30+b*3:sx-41+b*3;g.fillStyle=b%2?'#ffffff':'#2ad0e8';g.fillRect(bx,cy+22-hh,2,hh*2);}}
 g.strokeStyle='#7df9ff';g.lineWidth=1.8;g.globalAlpha=.9;g.beginPath();g.ellipse(sx,sy+1,28,9,0,0,7);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.ellipse(sx,sy+1,22,6.5,0,0,7);g.stroke();g.globalAlpha=1;
 g.fillStyle='#10163a';g.fillRect(sx-42,sy-20,2,24);g.fillStyle='#22346e';g.fillRect(sx-48,sy-24,14,8);g.fillStyle='#7df9ff';g.fillRect(sx-48,sy-24,14,1);g.fillRect(sx-45,sy-22,4,4);
 g.fillStyle='#10163a';g.fillRect(sx+26,sy-4,6,8);g.fillStyle='#7df9ff';g.fillRect(sx+27,sy-2,4,4);g.globalCompositeOperation='lighter';g.globalAlpha=.6+.2*Math.sin(t/6);g.drawImage(glowSpr(12,'60,210,255'),sx+29-12,sy-12);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(var q=0;q<5;q++){var a3=t/30+q*1.3,x3=Math.round(cx+Math.cos(a3)*(26+q*3)),y3=Math.round(cy+Math.sin(a3)*(22+q*2));if((Math.floor(t/7)+q)%2){g.fillStyle='#fff';g.fillRect(x3,y3,1,1);g.fillStyle='#7df9ff';g.fillRect(x3-1,y3,1,1);g.fillRect(x3+1,y3,1,1);g.fillRect(x3,y3-1,1,1);g.fillRect(x3,y3+1,1,1);}}
}

function drawAura34(sx,sy){var t=tick,cx=sx,cy=sy-24;
 g.globalCompositeOperation='lighter';
 g.globalAlpha=.9;g.drawImage(glowSpr(48,'255,244,200'),cx-48,cy-48);g.globalAlpha=.75+.2*Math.sin(t/10);g.drawImage(glowSpr(36,'255,255,255'),cx-36,cy-36);g.drawImage(glowSpr(24,'255,236,150'),cx-24,cy-24);
 for(var i=0;i<14;i++){var an=t/90+i*Math.PI/7,L=(i%2?34:46)+Math.round(Math.sin(t/14+i)*3),w=.11;g.globalAlpha=(i%2?.35:.55);g.fillStyle=i%2?'#fff3b0':'#ffffff';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(an-w)*L,cy+Math.sin(an-w)*L);g.lineTo(cx+Math.cos(an+w)*L,cy+Math.sin(an+w)*L);g.closePath();g.fill();}
 g.globalAlpha=.6;g.drawImage(glowSpr(30,'255,230,140'),sx-30,sy-8,60,16);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.strokeStyle='#ffe27a';g.lineWidth=1;g.globalAlpha=.9;g.beginPath();g.arc(cx,cy,31,0,7);g.stroke();g.strokeStyle='#fff';g.globalAlpha=.7;g.beginPath();g.arc(cx,cy,33,0,7);g.stroke();g.globalAlpha=1;
 for(var k=0;k<10;k++){var a2=t/40+k*.63,r2=30+(k%3)*6,x2=Math.round(cx+Math.cos(a2)*r2),y2=Math.round(cy+Math.sin(a2)*r2*.9);if((Math.floor(t/8)+k)%3){g.fillStyle='#fff';g.fillRect(x2,y2,1,1);g.fillStyle='#ffe27a';g.fillRect(x2-1,y2,1,1);g.fillRect(x2+1,y2,1,1);g.fillRect(x2,y2-1,1,1);g.fillRect(x2,y2+1,1,1);}}
 }
function stack35(x,y,n,seed){var C=['#7a1620','#c8323a','#3a5a8a','#e0a030','#4a7a52'];for(var i=0;i<n;i++){var w=10-((i*seed)%3),xo=((i*seed)%3)-1,c=C[(i+seed)%5];g.fillStyle='#1a0a10';g.fillRect(x+xo-1,y-i*3-3,w+2,4);g.fillStyle=c;g.fillRect(x+xo,y-i*3-2,w,2);g.fillStyle='#fff1c4';g.fillRect(x+xo+w-3,y-i*3-2,3,2);g.fillStyle='rgba(255,230,140,.7)';g.fillRect(x+xo,y-i*3-2,w,1);}}
function drawAura35(sx,sy){var t=tick,cx=sx,cy=sy-24;
 var gr=g.createRadialGradient(cx,cy,2,cx,cy,34);gr.addColorStop(0,'rgba(120,10,24,.95)');gr.addColorStop(.6,'rgba(48,4,14,.9)');gr.addColorStop(1,'rgba(20,2,8,.85)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,33,0,7);g.fill();
 g.globalCompositeOperation='lighter';g.globalAlpha=.55+.15*Math.sin(t/12);g.drawImage(glowSpr(50,'255,60,50'),cx-50,cy-50);g.globalAlpha=.5;g.drawImage(glowSpr(30,'255,190,70'),cx-30,cy-30);
 g.globalAlpha=.9;g.drawImage(glowSpr(36,'255,70,60'),sx-36,sy-10,72,20);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(var i=0;i<24;i++){var an=t/160+i*Math.PI/12,r1=33,r2=i%2?37:40;g.strokeStyle=i%2?'#ff4a4a':'#ffd24a';g.lineWidth=1.5;g.beginPath();g.moveTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);g.lineTo(cx+Math.cos(an)*r2,cy+Math.sin(an)*r2);g.stroke();}
 g.lineWidth=2;g.strokeStyle='#ffd24a';g.beginPath();g.arc(cx,cy,33,0,7);g.stroke();g.lineWidth=1;g.strokeStyle='#fff1c4';g.beginPath();g.arc(cx,cy,35,0,7);g.stroke();g.strokeStyle='#ff4a4a';g.beginPath();g.arc(cx,cy,29,0,7);g.stroke();
 g.strokeStyle='#ffd24a';g.lineWidth=2;g.beginPath();g.moveTo(cx-9,cy-14);g.lineTo(cx-4,cy-24);g.lineTo(cx,cy-17);g.lineTo(cx+4,cy-24);g.lineTo(cx+9,cy-14);g.stroke();
 g.lineWidth=1.8;g.strokeStyle='#ff4a4a';g.beginPath();g.ellipse(sx,sy+1,28,9,0,0,7);g.stroke();g.strokeStyle='#ffd24a';g.beginPath();g.ellipse(sx,sy+1,23,7,0,0,7);g.stroke();g.strokeStyle='#fff1c4';g.lineWidth=1;g.beginPath();g.ellipse(sx,sy+1,19,5.5,0,0,7);g.stroke();
 stack35(sx-32,sy+4,5,2);stack35(sx+23,sy+4,6,1);
 for(var k=0;k<6;k++){var a=t/50+k*1.05,r=36+(k%2)*5,px2=Math.round(cx+Math.cos(a)*r),py2=Math.round(cy+Math.sin(a)*r*.8)+Math.round(Math.sin(t/9+k)*2);g.fillStyle='#fff1c4';g.fillRect(px2-2,py2-3,5,6);g.fillStyle='#c89a40';g.fillRect(px2-1,py2-2,3,1);g.fillRect(px2-1,py2,3,1);g.fillStyle='#ffd24a';g.fillRect(px2-2,py2-3,5,1);}
 for(var e=0;e<12;e++){var ex=Math.round(cx-26+((e*17+t/3)%52)),ey=Math.round(sy-((e*13+t/2)%52));g.fillStyle=e%2?'#ffd24a':'#ff7a3a';g.fillRect(ex,ey,1,1);}
 for(var q=0;q<5;q++){var a3=t/30+q*1.3,x3=Math.round(cx+Math.cos(a3)*(22+q*3)),y3=Math.round(cy+Math.sin(a3)*(18+q*2));if((Math.floor(t/7)+q)%2){g.fillStyle='#fff';g.fillRect(x3,y3,1,1);g.fillStyle='#ffd24a';g.fillRect(x3-1,y3,1,1);g.fillRect(x3+1,y3,1,1);g.fillRect(x3,y3-1,1,1);g.fillRect(x3,y3+1,1,1);}}
}

var AURA33=null;
function auraSpr(){if(AURA33)return AURA33;var R0=27,W=R0*2+8,c=document.createElement('canvas');c.width=W;c.height=W;var q=c.getContext('2d'),cx=W/2,cy=W/2,B=['#2a0a66','#4b0f9e','#6a1fd0','#8a2be2','#a23cff','#c04dff','#dca0ff'];
 for(var y=0;y<W;y++)for(var x=0;x<W;x++){var d=Math.sqrt((x-cx+.5)*(x-cx+.5)+(y-cy+.5)*(y-cy+.5));if(d>R0)continue;var k=Math.min(6,Math.floor((1-d/R0)*7.5));q.fillStyle=B[6-k>6?6:6-k];q.fillRect(x,y,1,1);}
 for(var y=0;y<W;y++)for(var x=0;x<W;x++){var d=Math.sqrt((x-cx+.5)*(x-cx+.5)+(y-cy+.5)*(y-cy+.5));if(d>R0-1.6&&d<=R0){q.fillStyle='#ffe27a';q.fillRect(x,y,1,1);}else if(d>R0-3.2&&d<=R0-1.6&&((x+y)&1)){q.fillStyle='#f0c84a';q.fillRect(x,y,1,1);}}
 for(var a=0;a<16;a++){var an=a*Math.PI/8;for(var r=R0+1;r<=R0+3;r++){var x=Math.round(cx+r*Math.cos(an)),y=Math.round(cy+r*Math.sin(an));if(x>=0&&y>=0&&x<W&&y<W){q.fillStyle=a%2?'#ffffff':'#ffe27a';q.fillRect(x,y,1,1);}}}
 AURA33=c;return c;}
function drawAura(sx,sy,anim){var c=auraSpr(),pul=anim?(.9+.1*Math.sin(tick/10)):.95;g.globalAlpha=pul;g.drawImage(c,sx-c.width/2,sy-c.height/2-26);g.globalAlpha=1;
 g.globalCompositeOperation='lighter';g.globalAlpha=anim?(.35+.15*Math.sin(tick/12)):.4;g.drawImage(glowSpr(34,'190,90,255'),sx-34,sy-34-24);g.globalAlpha=1;g.globalCompositeOperation='source-over';}

var NO=OBJS.length,slots=[];for(var si=0;si<=NO;si++)slots.push([]);
function slotOf(o){var cx=px(o),cy=py(o),lo=-1;
 for(var i=0;i<NO;i++){var ob=OBJS[i],behind=(cy<ob.y0||cx<ob.x0);
  if(o.cur&&o.sitT>0&&ob===o.cur.chair)behind=false;if(o.cur&&o.sitT>0&&o.cur.desk>=0&&ob===DESKS[o.cur.desk].ob)behind=true;
  if(!behind&&i>lo)lo=i;}
 return Math.min(lo+1,NO);}
function charPose(o){var seated=o.sitT>.5;
 if(seated){if(o.status==='break')return{p:'rest',f:0};if(o.cur&&o.cur.desk<0)return{p:'lounge',f:o.paused?0:Math.floor(tick/30)%2};return{p:'sit',f:o.paused?0:Math.floor(tick/30)%2};}
 if(o.wave>0&&o.v<.01)return{p:'wave',f:Math.floor(tick/6)%2};
 if(o.v>.01&&o.sitT===0)return{p:'walk',f:Math.floor(o.fr/4)%4};return{p:'idle',f:Math.floor(tick/22)%2};}
function podZ(o){if(o.sitT>0)return 0;var d=Math.hypot(o.x-STG.cx,o.y-STG.cy),Rr=STG.R-.05;return d>=Rr+.12?0:(d<=Rr?STG.top:Math.round(STG.top*(Rr+.12-d)/.12));}
var POD_MAX=300000;
function podOther(){var me=chars[meId];for(var i=0;i<all.length;i++){var c=all[i];if(c!==me&&onPod(c))return c;}return null;}
function stepDown(m,msg){m.manual=true;standUp(m);m.say=msg;m.sayT=130;var f=nearestFreePoint(15.9,12.65);if(f)sendTo(m,f[0],f[1]);m._podAt=0;}
function onPod(o){return !!o&&o.sitT===0&&Math.hypot(o.x-STG.cx,o.y-STG.cy)<STG.R-.1;}

/* ===== hiệu ứng riêng cho từng bộ (13..27): pre=true vẽ phía sau nhân vật, pre=false vẽ phía trước ===== */
function heartPx(x,y,col){g.fillStyle=col;x=Math.round(x);y=Math.round(y);g.fillRect(x,y,1,1);g.fillRect(x+2,y,1,1);g.fillRect(x,y+1,3,1);g.fillRect(x+1,y+2,1,1);}
function fxN(ou,sx,sy,pre){var i,ag,a,x,y,P=function(n,per,fn){for(i=0;i<n;i++){ag=(tick*.7+i*per/n*1.7)%per;a=Math.max(0,1-ag/per);g.globalAlpha=a;fn(i,ag,a);}g.globalAlpha=1;},D=function(x0,y0,col,w,h){g.fillStyle=col;g.fillRect(Math.round(x0),Math.round(y0),w||1,h||w||1);};
 if(pre){
  if(ou===17){g.globalCompositeOperation='lighter';g.globalAlpha=.55+.1*Math.sin(tick/12);g.drawImage(glowSpr(30,'180,225,255'),sx-34,sy-9,68,18);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  if(ou===24){var by=sy-2+Math.round(Math.sin(tick/10)*1);g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(glowSpr(24,'255,210,90'),sx-26,by-6,52,14);g.globalAlpha=1;g.globalCompositeOperation='source-over';
   [[-14,1,5],[-8,-1,6],[-1,0,7],[6,-1,6],[13,1,5]].forEach(function(q,k){var r=q[2]+((Math.floor(tick/20)+k)%2);g.fillStyle='#fffaf0';g.fillRect(sx+q[0]-r+1,by+q[1]-1,r*2-2,3);g.fillRect(sx+q[0]-r+2,by+q[1]-2,r*2-4,1);g.fillStyle='#ffe9a8';g.fillRect(sx+q[0]-r+1,by+q[1]+1,r*2-2,1);});}
  if(ou===25){g.globalCompositeOperation='lighter';g.globalAlpha=.5+.12*Math.sin(tick/11);g.drawImage(glowSpr(34,'255,210,70'),sx-34,sy-64);g.globalAlpha=.28;g.strokeStyle='#ffe27a';g.lineWidth=1;for(var r5=0;r5<10;r5++){var an5=tick/60+r5*.628;g.beginPath();g.moveTo(sx,sy-30);g.lineTo(sx+Math.cos(an5)*34,sy-30+Math.sin(an5)*34);g.stroke();}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  if(ou===22){P(6,22,function(k,ag2){D(sx-10-ag2-k*4%7,sy-6-k*5,'#ffffff',3+k%3,1);});}
  return;}
 switch(ou){
  case 13:P(9,54,function(k,ag2){var cc=['#ff4a4a','#3ac06a','#ffd84a'][k%3];x=sx+Math.sin(k*2.7+ag2*.1)*15;y=sy-8-ag2*.8;D(x,y,cc,3);D(x+1,y,'#fff6c8',1,3);D(x,y+1,'#fff6c8',3,1);});break;
  case 14:var pu=.55+.35*Math.sin(tick/8);g.globalCompositeOperation='lighter';g.globalAlpha=pu;g.drawImage(glowSpr(8,'255,60,60'),sx+1,sy-30);g.globalAlpha=1;g.globalCompositeOperation='source-over';
   P(10,46,function(k,ag2){D(sx+Math.sin(k*3.3+ag2*.12)*9,sy-34+ag2*.5,k%2?'#ffe27a':'#fff6c8',k%3?1:2);});break;
  case 15:for(i=0;i<9;i++){var an15=tick/24+i*.698;D(sx+Math.cos(an15)*18,sy-12+Math.sin(an15)*8,'#ffffff',(Math.sin(an15)>0)?2:1);}break;
  case 16:for(i=0;i<8;i++){var an16=-tick/20+i*.785,col16=['#ff5a5a','#5ae07a','#ffd84a','#ffffff'][i%4];x=sx+Math.cos(an16)*17;y=sy-26+Math.sin(an16)*9;D(x-1,y,col16);D(x+1,y,col16);D(x,y-1,col16,1,3);}break;
  case 17:for(i=0;i<7;i++){var an17=tick/28+i*.898,cx17=sx+Math.cos(an17)*17,cy17=sy-26+Math.sin(an17)*9,cc17=i%2?'#bfeaff':'#ffffff';D(cx17-1,cy17,cc17,3,1);D(cx17,cy17-1,cc17,1,3);D(cx17,cy17,'#7fd6ff');}break;
  case 18:P(8,48,function(k,ag2){x=sx+Math.sin(k*2.3+ag2*.1)*12;y=sy-6-ag2*.8;D(x,y,'#ffd23a',3,3);D(x+1,y+1,'#b88a10',1);D(x,y,'#fff6b0');});break;
  case 19:P(8,24,function(k,ag2){var s2=(k%2?1:-1);D(sx+s2*(5+ag2*.5),sy-1-ag2*.15,'#b89a76',2+Math.floor(ag2/10),2+Math.floor(ag2/10));});break;
  case 20:for(i=0;i<6;i++){var ph=(tick/9+i*1.7)%4;if(ph<1){x=sx+Math.cos(i*2.1)*15;y=sy-30+Math.sin(i*1.3)*12;var cc20=i%2?'#ffd1e0':'#fff3b0';D(x-1,y,cc20,3,1);D(x,y-1,cc20,1,3);}}break;
  case 21:P(7,56,function(k,ag2){x=sx+Math.sin(k*2.9+ag2*.15)*11;y=sy-6-ag2*.75;g.strokeStyle='#8af09a';g.lineWidth=1;g.strokeRect(Math.round(x)+.5,Math.round(y)+.5,2,2);D(x,y,'#d8ffd8');});break;
  case 22:P(6,26,function(k,ag2){D(sx+(k%2?7:-8)+(k%2?ag2*.4:-ag2*.4),sy-1-ag2*.1,'#c9a678',2,2);});break;
  case 23:P(9,64,function(k,ag2){x=sx+Math.sin(k*1.9+ag2*.07)*16;y=sy-8-ag2*.7;D(x,y,'#ffffff',3,2);D(x+1,y-1,'#ffffff',2,1);});break;
  case 24:P(9,50,function(k,ag2){x=sx+Math.sin(k*2.4+ag2*.1)*15;y=sy-8-ag2*.8;D(x,y,k%2?'#ffe27a':'#ff9ab0',k%3?1:2);});break;
  case 25:P(8,60,function(k,ag2){x=sx+Math.sin(k*2.1+ag2*.09)*14;y=sy-50+ag2*.85;D(x,y,['#e8442c','#f2b630','#2fa86a'][k%3],2,1);D(x+(k%2?2:-1),y+1,['#e8442c','#f2b630','#2fa86a'][k%3],1);});break;
  case 26:P(5,54,function(k,ag2){heartPx(sx+Math.sin(k*2.7+ag2*.1)*13,sy-8-ag2*.8,k%2?'#ff5a7a':'#ff9ab0');});break;
  case 27:P(8,56,function(k,ag2){x=sx+Math.sin(k*2.5+ag2*.12)*12;y=sy-6-ag2*.75;g.strokeStyle='#ffb3c6';g.lineWidth=1;g.strokeRect(Math.round(x)+.5,Math.round(y)+.5,2,2);D(x,y,'#fff0f4');if(k===3)heartPx(x+4,y-4,'#ff8aa8');});break;}
 g.globalAlpha=1;}
/* ===== THÚ CƯNG: đi theo chủ, kích thước sprite theo đúng độ lớn của loài ===== */
var pets=[];
function petMeta(id){return PETS[id-1];}
function petSync(){for(var i=pets.length-1;i>=0;i--){var p=pets[i];if(chars[p.ow.id]!==p.ow||(p.ow.pt|0)!==p.pid)pets.splice(i,1);}
 for(var j=0;j<all.length;j++){var o=all[j],id=o.pt|0;if(id<1||id>PETS.length)continue;var has=false;for(var k=0;k<pets.length;k++)if(pets[k].ow===o)has=true;if(has)continue;
  var f=nearestFreePoint(px(o)-.6,py(o)+.4)||[px(o),py(o)];pets.push({isPet:true,ow:o,pid:id,id:'pet'+o.id,x:f[0],y:f[1],dir:o.dir||'se',wp:[],v:0,fr:0,t:0,off:(hsh(id,o.id.length,o.id.charCodeAt(0))-.5)*.6});}}
function petTick(p){var m=petMeta(p.pid),o=p.ow,ox=px(o),oy=py(o),d=Math.hypot(ox-p.x,oy-p.y),gap=.55+m.r*1.7;
 if(d>7){var f=nearestFreePoint(ox-.5,oy+.3);if(f){p.x=f[0];p.y=f[1];p.wp=[];}}
 if(--p.t<=0){p.t=14;if(d>gap+.25){var bx=ox-(.55+m.r)+p.off,by=oy+.25-p.off*.5,f2=nearestFreePoint(bx,by);if(f2){var path=findPath(p,f2[0],f2[1]);if(path)p.wp=path;}}}
 if(!p.wp.length){p.v=0;if(d<gap*2.5&&o.v<.01){var dd=dirFrom(ox-p.x,oy-p.y,p.dir);p.dir=dd;}return;}
 var t=p.wp[0],dx=t[0]-p.x,dy=t[1]-p.y,dl=Math.hypot(dx,dy),sp=m.sp*(d>2.4?1.7:1),last=p.wp.length===1;if(last)sp=Math.min(sp,.02+dl*.12);p.v+=(sp-p.v)*.35;p.fr++;
 if(dl<=p.v+.005){p.x=t[0];p.y=t[1];p.wp.shift();if(!p.wp.length)p.v=0;return;}
 p.dir=dirFrom(dx,dy,p.dir);p.x+=dx/dl*p.v;p.y+=dy/dl*p.v;}
function drawPet(p){var m=petMeta(p.pid),z=podZ(p),sx=Math.round(PX(p.x,p.y)),sy=Math.round(PY(p.x,p.y,z)),w=Math.max(3,Math.round(m.r*34)),moving=p.v>.01,fr=moving?Math.floor(p.fr/5)%2:(p.pid===10?Math.floor(tick/18)%2:0);
 g.fillStyle='rgba(0,0,0,.26)';g.fillRect(sx-w,sy-1,w*2+1,1);g.fillRect(sx-w-1,sy,w*2+3,1);g.fillRect(sx-w,sy+1,w*2+1,1);
 if(p.pid===10&&anim){g.globalCompositeOperation='lighter';g.globalAlpha=.35+.1*Math.sin(tick/7);g.drawImage(glowSpr(26,'255,120,40'),sx-26,sy-52);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 var sp=sprPet(p.pid,p.dir,fr);g.drawImage(sp.cv,sx-sp.ax,sy-sp.ay);}
var SHC=document.createElement('canvas');
var PFC={28:['255,200,40','#fff2a8','#ffd84a'],29:['150,230,255','#ffffff','#bfeaff'],30:['255,50,210','#46f0ff','#ff2fd0'],31:['190,90,255','#ffe27a','#ffd84a'],32:['110,120,255','#ffffff','#46f0ff']};
function shineFx(sp,sx,sy,ou){var w=sp.cv.width,h=sp.cv.height;SHC.width=w;SHC.height=h;var x=SHC.getContext('2d');x.drawImage(sp.cv,0,0);x.globalCompositeOperation='source-atop';
 var per=70,t=(tick%per)/per,pos=-12+t*(w+h*.5+24);x.save();x.translate(pos,0);x.transform(1,0,-.5,1,0,0);var gr=x.createLinearGradient(-9,0,9,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(-9,0,18,h);x.restore();
 var pos2=-12+((tick+35)%per)/per*(w+h*.5+24);x.save();x.translate(pos2,0);x.transform(1,0,-.5,1,0,0);x.globalAlpha=.4;x.fillStyle=gr;x.fillRect(-9,0,18,h);x.restore();
 g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.drawImage(sp.cv,sx-sp.ax,sy-sp.ay+1);g.globalAlpha=1;g.drawImage(SHC,sx-sp.ax,sy-sp.ay+1);g.globalCompositeOperation='source-over';}
function pfx(ou,sx,sy,pre){var c=PFC[ou];if(!c)return;
 if(pre){g.globalCompositeOperation='lighter';var pu=anim?(.75+.25*Math.sin(tick/9)):.8;g.globalAlpha=pu;g.drawImage(glowSpr(44,c[0]),sx-44,sy-62);g.globalAlpha=pu*.9;g.drawImage(glowSpr(38,c[0]),sx-38,sy-58,76,76);g.globalAlpha=.85;g.drawImage(glowSpr(34,c[0]),sx-40,sy-9,80,20);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(ou===32&&anim){for(var i=0;i<14;i++){var a=tick/38+i*.449,rr=18+(i%3)*4;g.globalAlpha=.9;g.fillStyle=i%3?'#ffffff':'#46f0ff';g.fillRect(sx+Math.round(Math.cos(a)*rr),sy-22+Math.round(Math.sin(a)*rr*.45),i%4?1:2,1);}g.globalAlpha=1;}
  return;}
 if(!anim)return;
 for(var k=0;k<9;k++){var ph=Math.floor(tick/22)+k*7,hx=hsh(k,ph,3),hy=hsh(k,ph,5),life=(tick%22)/22,sz=Math.sin(life*Math.PI),X=sx+Math.round((hx-.5)*40),Y=sy-6-Math.round(hy*46),r=sz>.66?3:sz>.33?2:1;if(sz<.12)continue;
  g.fillStyle=k%3?c[1]:c[2];g.fillRect(X-r,Y,r*2+1,1);g.fillRect(X,Y-r,1,r*2+1);g.fillStyle='#ffffff';g.fillRect(X,Y,1,1);}
 if(ou===28){for(var j=0;j<6;j++){var ag=(tick*.8+j*9)%40;g.globalAlpha=Math.max(0,1-ag/40);g.fillStyle=j%2?'#ffe27a':'#fff7c8';g.fillRect(sx+Math.round(Math.sin(j*2.1+ag*.1)*13),sy-8-Math.round(ag),1,2);}g.globalAlpha=1;}
 if(ou===29){for(var j2=0;j2<5;j2++){var ag2=(tick*.7+j2*11)%44;g.globalAlpha=Math.max(0,1-ag2/44);g.fillStyle=j2%2?'#ffffff':'#9be8ff';var xx=sx+Math.round(Math.cos(j2*2.4)*14),yy=sy-8-Math.round(ag2);g.fillRect(xx,yy,1,1);g.fillRect(xx-1,yy+1,3,1);g.fillRect(xx,yy+2,1,1);}g.globalAlpha=1;}
 if(ou===30){var gy=sy-4-((tick*.9)%48);g.globalCompositeOperation='lighter';g.globalAlpha=.45;g.fillStyle='#46f0ff';g.fillRect(sx-13,Math.round(gy),26,1);g.globalAlpha=.25;g.fillStyle='#ff2fd0';g.fillRect(sx-13,Math.round(gy)+1,26,1);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 if(ou===31){for(var j3=0;j3<4;j3++){var ag3=(tick*.6+j3*14)%50;g.globalAlpha=Math.max(0,1-ag3/50);g.fillStyle='#ffd84a';g.fillRect(sx+Math.round(Math.cos(j3*1.9)*15),sy-12-Math.round(ag3),2,1);g.fillRect(sx+Math.round(Math.cos(j3*1.9)*15)+1,sy-13-Math.round(ag3),1,3);}g.globalAlpha=1;}}
/* ===== QUẢN LÝ BẢN ĐỒ: Sảnh chính (lounge) <-> Đại sảnh thành tích (hall) ===== */
var curMap='lounge',LSOL=SOLIDS.slice(),DOORP=[1.9,11.6],ptEl=null;
function visList(){return all.filter(function(o){return(o.mp||'lounge')===curMap;});}
function vis(o){return(o.mp||'lounge')===curMap;}
function setSolids(id){SOLIDS.length=0;(id==='hall'?HALL.solids:LSOL).forEach(function(q){SOLIDS.push(q);});rebuildGrid();}
function switchMap(id){var m=chars[meId];if(!m||id===curMap)return;if(id==='hall'&&!HALL.ready)buildHall();
 standUp(m);m.manual=true;m.wp=[];m.v=0;m.keyMove=false;m.goDoor=0;m.mp=id;curMap=id;pets.length=0;setSolids(id);
 var sp=nearestFreePoint(id==='hall'?HALL.spawn[0]:DOORP[0]+.6,id==='hall'?HALL.spawn[1]:DOORP[1])||[2.5,11.5];m.x=sp[0];m.y=sp[1];m.dir='se';m.cur=null;m.sitT=0;m.sitting=false;if(id==='lounge')m.manual=false;
 lastPosSig='';sendPos();menu.style.display='none';updPrompt();}
function nearDoor(m){return !!m&&Math.hypot(m.x-DOORP[0],m.y-DOORP[1])<2.3;}
function updPrompt(){if(!ptEl){ptEl=document.createElement('button');ptEl.type='button';ptEl.className='rmi-prompt';ptEl.style.display='none';ptEl.onclick=function(ev){ev.stopPropagation();useDoor();};stage.appendChild(ptEl);}
 var m=chars[meId],show=!!m&&nearDoor(m)&&m.sitT===0&&!m.sitting;if(show)ptEl.textContent=curMap==='hall'?'🚪 Về Sảnh chính (E)':'🏆 Vào Đại sảnh thành tích (E)';ptEl.style.display=show?'block':'none';}
function useDoor(){var m=chars[meId];if(!m||!nearDoor(m))return;if(window.I8_SND)try{I8_SND.sfx('click');}catch(e){}switchMap(curMap==='hall'?'lounge':'hall');}
function loungeSign(){var P={side:'L',a:10.5,b:12.7,z0:54,z1:64};hallPlane(P,function(c,w,h){c.fillStyle='#3a1d12';c.fillRect(0,0,w,h);c.fillStyle='#e7c35a';c.fillRect(0,0,w,.8);c.fillRect(0,h-.8,w,.8);c.textAlign='center';c.textBaseline='middle';c.font=hF(4.6);c.fillStyle='#ffe27a';c.fillText('🏆 ĐẠI SẢNH',w/2,3.6);c.font=hF(3.6);c.fillText('THÀNH TỰU',w/2,7.3);});}
/* ===== HEART OF SERENITY: skin riêng cho avatar của thầy (chỉ hình ảnh, không đụng va chạm/di chuyển) ===== */
var HRT=(function(){
var W=128,H=128,SX=48,SY=52,TZ='Asia/Ho_Chi_Minh';
function mk(){var c=document.createElement('canvas');c.width=W;c.height=H;return c;}
var CB=mk(),CM=mk(),CF=mk(),XB=CB.getContext('2d'),XM=CM.getContext('2d'),XF=CF.getContext('2d'),g=XB;
var _dc={t:0,v:false};
function anniv(){if(window.__heartAnn===true)return true;var n=Date.now();if(n-_dc.t>30000){_dc.t=n;try{var d=0;new Intl.DateTimeFormat('en-GB',{timeZone:TZ,day:'numeric'}).formatToParts(new Date()).forEach(function(x){if(x.type==='day')d=+x.value;});_dc.v=d===29;}catch(e){_dc.v=new Date().getDate()===29;}}return _dc.v;}
var P={skin:'#f7d6bd',skinS:'#e9b99b',hair:'#a86f66',hairD:'#7d4a49',hairL:'#cf927f',gold:'#f4c64d',goldD:'#b8862a',goldL:'#fff2b8',gem:'#ff4a86',gemL:'#ffc2d8',dress:'#ee5c86',dressL:'#f98aa9',dressD:'#c23a66',white:'#fff7f9',whiteS:'#ecd7df',cape:'#fbe0e8',capeD:'#f2b9ca',book:'#4d2a60',bookL:'#7d4b96',bookD:'#321a42',page:'#fff0e0',eye:'#2b1a2c',blush:'#ff9aa9',mouth:'#c2455f'};
function sprite(dir,f,GA){
 var oy=[0,-1,-1,0][f],fl=[0,1,0,-1][f];
 g.save();g.globalAlpha=GA;
 if(dir==='left'){g.translate(2*(SX+16),0);g.scale(-1,1);dir='right';}
 function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(SX+x,SY+oy+y,w,h);}
 function Q(x,y,c){R(x,y,1,1,c);}
 function crown(){R(10,4,12,2,P.gold);R(10,2,2,2,P.gold);R(20,2,2,2,P.gold);R(14,0,4,4,P.gold);R(15,1,2,3,P.gem);Q(15,1,P.gemL);R(10,5,12,1,P.goldD);Q(11,4,P.gemL);Q(20,4,P.gemL);Q(13,2,P.goldL);Q(18,2,P.goldL);}
 function cape(x,w){R(x,20,w,22,P.cape);R(x,20,1,22,P.capeD);for(var i=0;i<w;i++){R(x+i,40+((i%4<2)?fl:0),1,2,P.cape);}R(x,41+fl,w,1,P.gold);}
 function skirt(){R(10,31,12,3,P.dress);R(9,34,14,3,P.dressL);R(8,37,16,3,P.dress);for(var i=0;i<16;i++)R(8+i,40,1,1+(i%2),P.dressD);R(8,40,16,1,P.white);R(8,41,16,1,P.gold);Q(11,35,P.white);Q(16,36,P.white);Q(20,35,P.white);}
 if(dir==='front'){
  cape(5,22);
  R(7,6,18,19,P.hair);R(6,12,4,16,P.hair);R(22,12,4,16,P.hair);R(6,26,4,2,P.hairD);R(22,26,4,2,P.hairD);
  skirt();
  R(11,22,10,9,P.dress);R(10,20,12,3,P.white);R(10,23,2,8,P.white);R(20,23,2,8,P.white);R(15,22,2,2,P.gem);Q(15,22,P.gemL);R(11,30,10,1,P.gold);
  R(8,23,3,8,P.white);R(21,23,3,8,P.white);R(8,23,3,1,P.whiteS);R(21,23,3,1,P.whiteS);
  R(11,27,10,7,P.book);R(11,27,10,1,P.bookL);R(15,27,2,7,P.bookD);R(12,34,8,1,P.page);Q(12+(f*2),28,P.goldL);Q(19-(f*2),33,P.gemL);R(11,30,2,2,P.skin);R(19,30,2,2,P.skin);
  R(10,8,12,11,P.skin);R(11,19,10,1,P.skin);R(14,19,4,1,P.skinS);
  R(8,5,16,3,P.hair);R(9,8,14,2,P.hair);R(9,10,2,8,P.hair);R(21,10,2,8,P.hair);Q(15,8,P.hairD);Q(16,9,P.hairD);R(11,8,3,1,P.hairL);R(18,8,3,1,P.hairL);R(10,9,2,1,P.hairL);
  R(12,13,2,3,P.eye);R(18,13,2,3,P.eye);Q(12,13,'#fff');Q(18,13,'#fff');Q(13,15,'#8a5578');Q(19,15,'#8a5578');
  R(11,16,2,1,P.blush);R(19,16,2,1,P.blush);R(15,17,2,1,P.mouth);Q(14,16,P.mouth);Q(17,16,P.mouth);
  R(7,13,2,3,P.white);R(23,13,2,3,P.white);Q(6,14,P.gemL);Q(25,14,P.gemL);Q(7,16,P.gemL);Q(24,16,P.gemL);
  Q(12,36,P.skin);R(10,40,4,2,P.white);R(18,40,4,2,P.white);
  crown();
 }else if(dir==='back'){
  cape(5,22);
  R(7,5,18,27,P.hair);R(7,28,18,4,P.hairD);for(var i=0;i<8;i++)R(9+i*2,12+(i%3)*4,1,10,P.hairL);R(15,8,2,22,P.hairD);
  R(6,20,20,2,P.white);R(8,38,16,2,P.dress);R(8,40,16,1,P.white);R(8,41,16,1,P.gold);R(10,40,4,2,P.white);R(18,40,4,2,P.white);
  R(7,13,2,3,P.white);R(23,13,2,3,P.white);
  crown();
 }else{
  R(6,20,13,22,P.cape);R(6,20,1,22,P.capeD);for(var j=0;j<13;j++)R(6+j,40+((j%4<2)?fl:0),1,2,P.cape);R(6,41+fl,13,1,P.gold);
  R(6,6,14,22,P.hair);R(6,24,14,4,P.hairD);R(7,10,2,14,P.hairL);
  R(11,31,13,3,P.dress);R(10,34,15,3,P.dressL);R(9,37,16,3,P.dress);R(9,40,16,1,P.white);R(9,41,16,1,P.gold);
  R(12,22,10,9,P.dress);R(11,20,12,3,P.white);R(21,24,1,6,P.white);R(19,24,2,2,P.gem);R(12,30,10,1,P.gold);
  R(15,8,9,11,P.skin);R(16,19,6,1,P.skinS);Q(24,15,P.skinS);
  R(9,5,15,3,P.hair);R(12,8,11,2,P.hair);R(12,10,3,8,P.hair);R(18,8,3,1,P.hairL);
  R(20,13,2,3,P.eye);Q(20,13,'#fff');R(18,16,2,1,P.blush);R(22,17,2,1,P.mouth);
  R(10,13,2,3,P.white);Q(9,14,P.gemL);
  R(19,26,7,7,P.book);R(19,26,7,1,P.bookL);R(19,33,7,1,P.page);R(15,25,5,6,P.white);R(23,30,2,2,P.skin);
  R(14,40,4,2,P.white);R(19,40,4,2,P.white);
  crown();
 }
 g.restore();
}
function lotusLayer(front){
 var c=document.createElement('canvas');c.width=W;c.height=H;var q=c.getContext('2d');var cx0=64,cy0=97,sq=.36,n=14;
 var petals=[];for(var i=0;i<n;i++){petals.push(i/n*Math.PI*2+.1);}
 for(var y=82;y<=112;y++)for(var x=26;x<=102;x++){
  var best=null;
  for(var i2=0;i2<n;i2++){var ph=petals[i2],isF=Math.sin(ph)>0;if(isF!==front)continue;
   var dx=x+.5-cx0,dy=(y+.5-cy0)/sq,co=Math.cos(ph),si=Math.sin(ph),u=dx*co+dy*si-17,v=-dx*si+dy*co,a=15,b=5.2;var d=(u/a)*(u/a)+(v/b)*(v/b);
   if(d<=1){if(!best||u>best.u)best={u:u,d:d};}}
  if(best){var t=(best.u+15)/30;var col;if(best.d>.86)col='#ffd27a';else if(t<.35)col=front?'#ffe6ef':'#ffd0e0';else if(t<.7)col=front?'#ff9fc2':'#f784ad';else col=front?'#ff5f9a':'#e04583';q.fillStyle=col;q.fillRect(x,y,1,1);}
 }
 if(front){for(var y2=92;y2<=102;y2++)for(var x2=52;x2<=76;x2++){var ex=(x2+.5-64)/12,ey=(y2+.5-97)/4.2;if(ex*ex+ey*ey<=1){q.clearRect(x2,y2,1,1);}}}
 return c;}
var LOT_B=lotusLayer(false),LOT_F=lotusLayer(true);
function dot(x,y,c,a){g.globalAlpha=a==null?1:a;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),1,1);g.globalAlpha=1;}
function glow(x,y,r,c0,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c0);gr.addColorStop(1,'rgba(255,120,160,0)');g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1;}
function heart(cx0,cy0,s,col,a,th,n){g.globalAlpha=a;g.fillStyle=col;for(var i=0;i<n;i++){var t=i/n*Math.PI*2;var x=cx0+s*16*Math.pow(Math.sin(t),3),y=cy0-s*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));g.fillRect(Math.round(x),Math.round(y),th,th);}g.globalAlpha=1;}
var DIG={'2':['01110','10001','00001','00110','01000','10000','11111'],'9':['01110','10001','10001','01111','00001','10001','01110']};
function num29(x0,y0,a){['2','9'].forEach(function(ch,k){var m=DIG[ch];for(var r=0;r<7;r++)for(var c=0;c<5;c++)if(m[r][c]==='1'){g.globalAlpha=a;g.fillStyle='#ff5f98';g.fillRect(x0+k*6+c+1,y0+r+1,1,1);g.fillStyle='#fff6fb';g.fillRect(x0+k*6+c,y0+r,1,1);}});g.globalAlpha=1;}
var BF=[['0110110','0111110','0001000','0111110','0110110'],['0000000','0110110','0011100','0110110','0000000']];
function butterfly(x,y,fr,a){var m=BF[fr];for(var r=0;r<5;r++)for(var c=0;c<7;c++)if(m[r][c]==='1'){dot(x+c-3,y+r-2,(c===3)?'#ffd9ec':((c+r)%3?'#ff9ccf':'#ffd0e6'),a);}dot(x,y,'#fff',a);}
var SPK=[],spkN=0;function initSpk(n){SPK=[];for(var i=0;i<n;i++){SPK.push({x:22+((i*37)%84),y:20+((i*53)%84),p:i*1.7,s:.6+((i*7)%14)/10,c:['#ffe28a','#fff','#ffb3d1'][i%3]});}}
function sparkle(x,y,sz,c,a){dot(x,y,c,a);if(sz>1){dot(x-1,y,c,a*.8);dot(x+1,y,c,a*.8);dot(x,y-1,c,a*.8);dot(x,y+1,c,a*.8);}if(sz>2){dot(x-2,y,c,a*.5);dot(x+2,y,c,a*.5);dot(x,y-2,c,a*.5);dot(x,y+2,c,a*.5);}}
function cl(v){return Math.max(0,Math.min(1,v));}
function entState(e){if(e>2.6)return{col:0,lot:1,av:1,aur:1,num:1};return{col:e<1.3?Math.sin(cl(e/1.3)*Math.PI):0,lot:cl((e-.2)/.6),av:cl((e-.7)/.5),aur:cl((e-1.1)/.6),num:cl((e-1.5)/.6)};}
var LAY={aura:true,num:true,halo:true,rib:true,bf:true,lotus:true,spark:true};
function ctxState(o,anim){var now=performance.now();if(!o._hent)o._hent=now;var t=anim?now/1000:0;return{t:t,A:anniv()?1:0,E:entState((now-o._hent)/1000),fr:anim?Math.floor(t*5)%4:0,pulse:.5+.5*Math.sin(t*2.4)};}
function back(G,o,sx,sy,anim,seated){var S=ctxState(o,anim),t=S.t,A=S.A,E=S.E,pulse=S.pulse;g=XB;g.clearRect(0,0,W,H);
 var wantSpk=14+A*10;if(spkN!==wantSpk){initSpk(wantSpk);spkN=wantSpk;}
 if(LAY.aura){var aa=E.aur*(.55+.2*pulse+A*(.25+.2*pulse));
  glow(64,70,50,'rgba(255,190,110,.9)',aa*.35);
  heart(64,66,2.3*(1+.03*pulse),'#ff9a6a',aa*.5,3,420);heart(64,66,2.3*(1+.03*pulse),'#ffe0a8',aa,1,300);}
 if(!seated){
 if(LAY.halo){var ra=E.aur*(.6+A*.3);for(var k=0;k<2;k++){var rx=30+k*11,ry=27+k*10,n=70+k*30;for(var i=0;i<n;i++){var a=i/n*6.283+t*(k?-.25:.2);if(((i+Math.floor(t*3))%3)===0)continue;dot(64+Math.cos(a)*rx,76+Math.sin(a)*ry,k?'#ffd27a':'#ffe9b0',ra*(k?.6:.9));}}}
 if(LAY.rib){var rb=E.aur;for(var sd=-1;sd<=1;sd+=2){var pts=[],N=90;
   for(var i2=0;i2<=N;i2++){var u=i2/N,x,y;
    if(u<.68){var q=u/.68;x=10+40*q;y=88-4*Math.sin(q*3.14)-16*q*q+Math.sin(q*6.5-t*2.4)*2.6*q;}
    else{var ex=50,ey=88-16+Math.sin(6.5-t*2.4)*2.6,v=(u-.68)/.32,an=1.35+v*5.0,rr=10*(1-v*.62);x=ex+Math.cos(an)*rr-rr*.1;y=ey-8+Math.sin(an)*rr;}
    pts.push([64+sd*x,y,u]);}
   for(var i3=0;i3<pts.length;i3++){var p=pts[i3],u2=p[2],w=Math.max(1,Math.round(3.4*(1-u2*.7)));var fl=(Math.sin(u2*9-t*5)+1)/2;
    g.globalAlpha=rb*.35;g.fillStyle='#ff7ab0';g.fillRect(Math.round(p[0])-1,Math.round(p[1])-1,w+2,w+2);
    g.globalAlpha=rb*(.95-.35*u2);g.fillStyle=fl>.7?'#ffffff':(u2<.55?'#ffd3e6':'#ff9cc6');g.fillRect(Math.round(p[0]),Math.round(p[1]),w,w);
    if(w>1){g.fillStyle='#ff5f9a';g.fillRect(Math.round(p[0]),Math.round(p[1])+w-1,w,1);}}
   g.globalAlpha=1;}}
 if(LAY.lotus){g.globalAlpha=E.lot;g.drawImage(LOT_B,0,0);g.globalAlpha=1;glow(64,97,34,'rgba(255,200,130,.95)',E.lot*(.28+.12*pulse+A*.3));
  if(A){var ph=(t%1.8)/1.8;g.globalAlpha=(1-ph)*.8;g.strokeStyle='#ffe28a';g.lineWidth=1;g.beginPath();g.ellipse(64,98,16+ph*34,6+ph*13,0,0,6.28);g.stroke();g.globalAlpha=1;}}
 }
 G.drawImage(CB,sx-64,sy-94);}
var DM={se:'front',sw:'left',ne:'right',nw:'back'};
function body(G,o,sx,sy,dir,seated,anim){var S=ctxState(o,anim),t=S.t,A=S.A,E=S.E,pulse=S.pulse;
 g=XM;g.clearRect(0,0,W,H);if(E.av>0)sprite(DM[dir]||'front',S.fr,E.av);G.drawImage(CM,sx-64,sy-94);
 g=XF;g.clearRect(0,0,W,H);
 if(LAY.lotus&&!seated){g.globalAlpha=E.lot;g.drawImage(LOT_F,0,0);g.globalAlpha=1;}
 if(LAY.bf){var nb=6+A*3,ba=E.aur;for(var i=0;i<nb;i++){var a=i/nb*6.283+t*.35,rx=36+(i%3)*7,ry=14+(i%2)*10;butterfly(64+Math.cos(a)*rx,70+Math.sin(a)*ry+Math.sin(t*3+i)*2,(Math.floor(t*6+i)%2),ba);}}
 if(LAY.spark){var sa=E.aur;SPK.forEach(function(p,i){var tw=.5+.5*Math.sin(t*p.s*2.2+p.p);if(tw<.25)return;sparkle(p.x,p.y-((t*3+i*5)%6),tw>.8?3:tw>.55?2:1,p.c,sa*tw);});}
 if(LAY.num){var na=E.num;glow(64,38,16,'rgba(255,130,170,1)',na*(.5+.3*pulse+A*.3));heart(64,38,.66,'#ff7aa8',na*.9,2,200);heart(64,38,.66,'#ffe6ef',na,1,160);num29(58,34,na);}
 if(E.col>0){var gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,'rgba(255,230,160,0)');gr.addColorStop(.6,'rgba(255,200,150,.8)');gr.addColorStop(1,'rgba(255,255,255,.95)');g.globalCompositeOperation='lighter';g.globalAlpha=E.col;g.fillStyle=gr;g.fillRect(54,0,20,100);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 G.drawImage(CF,sx-64,sy-94);}
function thumb(k){var s=Math.max(1,Math.round(k*.6)),c=document.createElement('canvas');c.width=36*s;c.height=44*s;var q=c.getContext('2d');q.imageSmoothingEnabled=false;g=XM;g.clearRect(0,0,W,H);sprite('front',0,1);q.drawImage(CM,SX-2,SY-1,36,44,0,0,36*s,44*s);return c;}
window.I8_HEARTSKIN={thumb:thumb};
return{back:back,body:body,layers:LAY};
})();
function drawChar(o){if(o.isPet)return drawPet(o);var L0=o.look;if(o.mine&&stgPrev>=0&&onPod(o)){var pl=podLook();if(pl)o.look=pl;}try{drawChar0(o);}finally{o.look=L0;}}
function drawChar0(o){var x=px(o),y=py(o),pp=charPose(o),seated=o.sitT>.5,z=Math.round(Math.min(1,o.sitT*2)*((o.cur&&o.cur.zz)||8))+podZ(o);
 var sx=Math.round(PX(x,y)),sy=Math.round(PY(x,y,z));
 if(o.sitT<.4){g.fillStyle='rgba(0,0,0,.26)';g.fillRect(sx-4,sy-1,9,1);g.fillRect(sx-5,sy,11,1);g.fillRect(sx-4,sy+1,9,1);}
 if(ou===3){g.globalCompositeOperation='lighter';g.globalAlpha=anim?(.5+.2*Math.sin(tick/12)):.55;g.drawImage(glowSpr(19,'150,200,255'),sx-19,sy-31);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 if(o.look.heart){try{HRT.back(g,o,sx,sy,anim,seated);}catch(e){}}else if(o.look.leg){try{legendFx(o,sx,sy);}catch(e){}}else if((o.look.ou|0)===41){try{tnBack(o,sx,sy,seated);}catch(e){}}else if((o.look.ou|0)===42){try{srBack(o,sx,sy,seated);}catch(e){}}else if((o.look.ou|0)===43){try{hkWrap(hkBack,o,sx,sy,seated);}catch(e){}}else if((o.look.ou|0)===44){try{vkBack(o,sx,sy,seated);}catch(e){}}else if((o.look.ou|0)===45){try{lfBack(o,sx,sy,seated);}catch(e){}}var ou=o.look.ou|0;if(ou!==38)o._s38=null;
 if(ou===7){var hu=Math.floor(tick/12)%5,HC=['255,90,130','255,200,70','110,255,170','90,180,255','200,120,255'],HS=['#ff5a82','#ffc846','#6effaa','#5ab4ff','#c878ff'];
  g.globalCompositeOperation='lighter';
  g.globalAlpha=.9;g.drawImage(glowSpr(34,'255,215,100'),sx-34,sy-8,68,18);g.drawImage(glowSpr(34,HC[hu]),sx-34,sy-9,68,18);
  g.globalAlpha=anim?(.3+.1*Math.sin(tick/10)):.32;g.drawImage(glowSpr(24,'255,236,170'),sx-12,sy-86,24,86);g.drawImage(glowSpr(24,'255,236,170'),sx-8,sy-86,16,86);
  if(anim){g.globalAlpha=.35;g.strokeStyle='#ffe9a0';g.lineWidth=1;for(var ry=0;ry<14;ry++){var ra=tick/50+ry*.449;g.beginPath();g.moveTo(sx,sy-26);g.lineTo(sx+Math.cos(ra)*56,sy-26+Math.sin(ra)*56);g.stroke();}}
  g.globalAlpha=anim?(.9+.1*Math.sin(tick/9)):.9;g.drawImage(glowSpr(54,HC[hu]),sx-54,sy-80);g.drawImage(glowSpr(40,'255,225,140'),sx-40,sy-66);g.drawImage(glowSpr(40,'255,225,140'),sx-40,sy-66);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(var mc=0;mc<36;mc++){var ma=(anim?tick/26:0)+mc*.1745;g.fillStyle=mc%2?'#fff3b0':HS[(mc+hu)%5];g.fillRect(sx+Math.round(Math.cos(ma)*30),sy+Math.round(Math.sin(ma)*15),2,1);}
  for(var m2=0;m2<20;m2++){var mb=-(anim?tick/20:0)+m2*.314;g.fillStyle=HS[(m2+hu+2)%5];g.fillRect(sx+Math.round(Math.cos(mb)*20),sy+Math.round(Math.sin(mb)*10),2,1);}
  for(var m3=0;m3<6;m3++){var mg=(anim?tick/40:0)+m3*1.047;g.fillStyle='#fff3b0';g.fillRect(sx+Math.round(Math.cos(mg)*10),sy+Math.round(Math.sin(mg)*5),1,1);}}
 var fxOK=ou<33||o.mine||FXB-->0;o._fx=fxOK;
 if(!fxOK){}else if(ou===33)drawAura(sx,sy,anim);else if(ou===34)drawAura34(sx,sy);else if(ou===35)drawAura35(sx,sy);else if(ou===36)drawAura36(sx,sy);else if(ou===37)drawAura37(sx,sy);else if(ou===38)drawAura38(sx,sy,age38(o));
 if(ou>=5&&ou<7){var gc=ou===5?'140,190,255':'255,214,102',rr=ou===5?24:30;g.globalCompositeOperation='lighter';g.globalAlpha=anim?(.85+.15*Math.sin(tick/14)):.9;g.drawImage(glowSpr(rr,gc),sx-rr,sy-rr-12);g.drawImage(glowSpr(rr,gc),sx-rr,sy-rr-12);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 if(ou>=13&&ou<42&&anim)fxN(ou,sx,sy,true);
 if(ou>=8&&ou<42){var AUC=ou===12?['255,60,140','255,200,60','80,240,150','70,190,255','200,110,255'][Math.floor(tick/12)%5]:({8:'255,90,30',9:'255,170,40',10:'150,215,255',11:'190,110,255',13:'255,60,60',14:'200,140,80',15:'200,230,255',16:'60,220,120',17:'150,220,255',18:'200,200,225',19:'170,110,80',20:'255,190,80',21:'90,230,110',22:'210,130,70',23:'245,240,225',24:'235,170,90',25:'255,90,60',26:'230,170,100',27:'255,150,185',28:'255,200,40',29:'150,230,255',30:'255,50,210',31:'190,90,255',32:'110,120,255',33:'190,90,255',34:'255,240,190',35:'255,70,60',36:'60,210,255',37:'60,230,170',38:'255,170,60'})[ou];
  g.globalCompositeOperation='lighter';g.globalAlpha=anim?(.8+.2*Math.sin(tick/12)):.85;g.drawImage(glowSpr(30,AUC),sx-30,sy-46);g.drawImage(glowSpr(24,AUC),sx-24,sy-38);g.globalAlpha=.7;g.drawImage(glowSpr(34,AUC),sx-34,sy-8,68,18);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 if(ou>=28)pfx(ou,sx,sy,true);
 if(o.status==='off'&&!o.mine)g.globalAlpha=.72;
 try{xmFx(o,sx,sy,ou,seated,1);}catch(e){}
 var sp;if(o.look.heart){try{HRT.body(g,o,sx,sy,seated?((o.cur&&o.cur.dir)||'sw'):o.dir,seated,anim);}catch(e){}}else{var sXo=0,sD=seated?((o.cur&&o.cur.dir)||'sw'):o.dir,sJ=0,sA=((o.wave>0||o.cel>0)&&seated)?1:0;if(ou===42){sD=srDir(o,sD);sJ=Math.round(srJump(o));if(srCel(o))sA=1;}if(ou===43){sD=hkDir(o,sD);sJ=-hkLift(o);}if(ou===44){sD=vkDir(o,sD);sJ=Math.round(vkJump(o));if(vkCel(o))sA=1;if(!seated)sXo=vkDash(o);}if(ou===45){sJ=-Math.round(lfLift(o));}sp=sprFor(o.look,sD,pp.p,pp.f,sA);g.drawImage(sp.cv,sx-sp.ax+sXo,sy-sp.ay+1+sJ);try{xmHat(o,sp,sx,sy,sXo,sJ,ou);}catch(e){if(!window.__xhe){window.__xhe=1;console.error("XMHAT",e.message);}}}g.globalAlpha=1;if(ou===41){try{tnFront(o,sx,sy,seated);}catch(e){}}if(ou===43){try{hkWrap(hkFront,o,sx,sy,seated);}catch(e){}}if(ou===44){try{vkFront(o,sx,sy,seated);}catch(e){}}if(ou===45){try{lfFront(o,sx,sy,seated);}catch(e){}}if(ou===42){try{srFront(o,sx,sy,seated);}catch(e){if(!window.__sre){window.__sre=1;console.error("SRF",e.message);}}}if(o._fx&&ou===37)drawFront37(sx,sy);if(o._fx&&ou===38)drawFront38(sx,sy,age38(o));if(ou>=28&&ou<42&&o._fx){shineFx(sp,sx,sy,ou);pfx(ou,sx,sy,false);}
 try{xmFx(o,sx,sy,ou,seated,0);}catch(e){if(!window.__xfe){window.__xfe=1;console.error('XMFX',e.message);}}
 if(ou===3&&anim){for(var ff=0;ff<3;ff++){var fa=tick/30+ff*2.09;g.fillStyle=(Math.floor(tick/8)+ff)%3?'#d8efff':'#8fc6ff';g.fillRect(sx+Math.round(Math.cos(fa)*12),sy-20+Math.round(Math.sin(fa)*6)-ff,1,2);}}
 if(ou===6&&anim){for(var q=0;q<8;q++){var an=tick/16+q*.785;g.fillStyle=q%2?'#fff3b0':'#ffd166';g.fillRect(sx+Math.round(Math.cos(an)*13),sy-18+Math.round(Math.sin(an)*14),1,1);}}
 if(ou===7&&anim){var HS2=['#ff5a82','#ffc846','#6effaa','#5ab4ff','#c878ff'];
  for(var q7=0;q7<24;q7++){var a7=tick/13*(q7%2?1:-.8)+q7*.2618,rx=(q7%2?26:20),ry7=(q7%2?13:9),px7=sx+Math.round(Math.cos(a7)*rx),py7=sy-28+Math.round(Math.sin(a7)*ry7);g.fillStyle=q7%3?'#fff8c8':HS2[(q7+Math.floor(tick/9))%5];
   if(q7%4===0){g.fillRect(px7-1,py7,3,1);g.fillRect(px7,py7-1,1,3);}else g.fillRect(px7,py7,q7%3?1:2,q7%3?1:2);}
  for(var d7=0;d7<22;d7++){var age=(tick*.8+d7*9)%70;g.globalAlpha=Math.max(0,1-age/70);g.fillStyle=d7%2?'#fff3b0':HS2[d7%5];g.fillRect(sx+Math.round(Math.sin(d7*4.1+age*.09)*22),Math.round(sy-age-4),d7%5===0?2:1,d7%5===0?2:1);}g.globalAlpha=1;}
 if(ou>=8&&ou<42&&anim){var pi,ag,pcx,pcy;
  if(ou>=13&&ou<42)fxN(ou,sx,sy,false);
  if(ou>=13&&ou<=17){for(pi=0;pi<14;pi++){ag=(tick*.6+pi*5)%58;g.globalAlpha=Math.min(1,(58-ag)/16);g.fillStyle=pi%3?'#ffffff':'#cfe8ff';g.fillRect(sx+Math.round(Math.sin(pi*3.1+ag*.08)*16),Math.round(sy-52+ag),pi%4===0?2:1,pi%4===0?2:1);}g.globalAlpha=1;}
  if(ou===8){for(pi=0;pi<16;pi++){ag=(tick*.9+pi*5)%46;g.globalAlpha=Math.max(0,1-ag/46);g.fillStyle=pi%3?'#ffb347':(pi%2?'#ff5a1f':'#ffe27a');g.fillRect(sx+Math.round(Math.sin(pi*3.7+ag*.12)*(10+ag*.15)),Math.round(sy-4-ag),pi%4===0?2:1,pi%4===0?2:1);}g.globalAlpha=1;}
  if(ou===9){for(pi=0;pi<12;pi++){ag=(tick*.7+pi*6)%40;g.globalAlpha=Math.max(0,1-ag/40);g.fillStyle=pi%2?'#ffd166':'#ff8a1c';g.fillRect(sx+Math.round(Math.cos(pi*2.1)*(8+ag*.35)),Math.round(sy-6-ag*.9),pi%3===0?2:1,pi%3===0?2:1);}g.globalAlpha=1;}
  if(ou===10){for(pi=0;pi<10;pi++){ag=(tick*.5+pi*7)%60;g.globalAlpha=Math.min(1,(60-ag)/20);pcx=sx+Math.round(Math.sin(pi*2.3+ag*.07)*18);pcy=Math.round(sy-50+ag*.9);g.fillStyle='#fbf6ea';g.fillRect(pcx,pcy,2,1);g.fillStyle='#cfe6ff';g.fillRect(pcx+1,pcy+1,1,1);}g.globalAlpha=1;}
  if(ou===11){for(pi=0;pi<8;pi++){var tw=(Math.floor(tick/9)+pi)%4;if(tw>1)continue;var qa=pi*.785+tick/70;pcx=sx+Math.round(Math.cos(qa)*(16+(pi%3)*3));pcy=sy-26+Math.round(Math.sin(qa)*20);g.fillStyle=pi%2?'#e8c4ff':'#ffe27a';g.fillRect(pcx-1,pcy,3,1);g.fillRect(pcx,pcy-1,1,3);}}
  if(ou===12){var CFC=['#ff3d6e','#ff8a1c','#ffe03a','#3de06a','#3ac8ff','#6a5bff','#d65bff'];for(pi=0;pi<26;pi++){ag=(tick*.8+pi*6)%64;g.fillStyle=CFC[(pi+Math.floor(tick/10))%7];g.fillRect(sx+Math.round(Math.sin(pi*5.1)*20+Math.sin(ag*.1+pi)*3),Math.round(sy-56+ag),pi%3===0?2:1,2);}
   for(pi=0;pi<5;pi++){if((Math.floor(tick/8)+pi)%3)continue;pcx=sx+Math.round(Math.cos(pi*1.3+tick/40)*20);pcy=sy-28+Math.round(Math.sin(pi*1.3+tick/40)*18);g.fillStyle='#fff';g.fillRect(pcx-1,pcy,3,1);g.fillRect(pcx,pcy-1,1,3);}}
 }
}
function drawArms(o){var s=o.cur,x=s.cx,y=DESKS[s.desk].y+.3,sx=Math.round(PX(x,y)),sy=Math.round(PY(x,y,20)),L=o.look;
 if(o.status==='break'){g.fillStyle=cssC(mul(L.shirt,.85));g.fillRect(sx-8,sy-2,16,3);g.fillStyle=cssC(mul(L.shirt,1.15));g.fillRect(sx-8,sy-2,16,1);return;}
 if(o.act==='read'){var pg=Math.floor(tick/90)%2;g.fillStyle='#f4ecd8';g.fillRect(sx-5,sy-5,5,4);g.fillRect(sx,sy-5,5,4);g.fillStyle='#8a5a3a';g.fillRect(sx-6,sy-1,12,1);g.fillStyle='#b9a98a';g.fillRect(sx-4+pg,sy-4,3,1);g.fillRect(sx+1+pg,sy-4,3,1);g.fillStyle=cssC(L.shirt);g.fillRect(sx-8,sy-2,3,2);g.fillRect(sx+5,sy-2,3,2);g.fillStyle=cssC(L.skin);g.fillRect(sx-6,sy-3,2,2);g.fillRect(sx+4,sy-3,2,2);return;}
 var wr=o.paused?0:Math.floor(tick/7)%2;g.fillStyle=cssC(L.shirt);g.fillRect(sx-8,sy-3,5,3);g.fillRect(sx+2,sy-3,5,3);g.fillStyle=cssC(mul(L.shirt,.78));g.fillRect(sx-8,sy-1,5,1);g.fillRect(sx+2,sy-1,5,1);
 g.fillStyle=cssC(L.skin);g.fillRect(sx-4,sy-3,2,2);g.fillRect(sx+6+wr,sy-3,2,2);if(!o.paused){g.fillStyle='#e8b84a';g.fillRect(sx+8+wr,sy-4,1,3);}}

/* ===== SÀN DIỄN THỜI TRANG: người trình diễn trên bục, đèn nhấp nháy, bảng điểm danh động ===== */
var BOARDOB=OBJS.filter(function(o){return o.id==='stageBoard';})[0];
var podO={x:STG.cx-STG.top/16,y:STG.cy-STG.top/16,v:0,sitT:0,fr:0,dir:'se',wave:0,cel:0,status:'focus',mine:true,paused:false,cur:null,look:null,say:'',sayT:0,_k:''},stgPrev=-1,stgSpk=0;
function podLook(){var me=chars[meId];if(!me||!me.look)return null;var ou=stgPrev>=0?stgPrev:(me.look.ou|0),hc=me.look.hc|0,k=me.look.raw.join('')+'|'+ou+'|'+hc;if(podO._k===k&&podO.look)return podO.look;var L=idxLook(me.look.raw);L.ou=ou;L.hc=hc;podO.look=L;podO._k=k;return L;}
function setPrev(ou){var n=(ou==null||ou<0)?-1:(ou|0);if(n===stgPrev)return;stgPrev=n;podO.wave=50;stgSpk=45;if(window.I8_SND){try{I8_SND.sfx('unlock');}catch(e){}}}
function ciState(){try{return(window.I8_CHECKIN&&I8_CHECKIN.state())||null;}catch(e){return null;}}
function stageDyn(){var L=podLook(),cx=STG.pod[0],cy=STG.pod[1];
 /* bóng đèn quanh chân bục nhấp nháy lần lượt */
 g.globalCompositeOperation='lighter';
 for(var i=0;i<14;i++){var an=i*Math.PI*2/14,qx=STG.cx+Math.cos(an)*(STG.R+.1),qy=STG.cy+Math.sin(an)*(STG.R+.1);if(Math.cos(an)+Math.sin(an)<-.35)continue;
  var on=anim?(((Math.floor(tick/9)+i)%3)!==0):true,sx=Math.round(PX(qx,qy)),sy=Math.round(PY(qx,qy,2))-1;g.globalAlpha=on?.8:.25;g.drawImage(glowSpr(6,'255,205,90'),sx-6,sy-6);}
 g.globalAlpha=anim?(.26+.06*Math.sin(tick/14)):.28;g.drawImage(glowSpr(30,'255,200,110'),cx-26,cy-4,52,18);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 var meP=chars[meId],onP=onPod(meP);
 if(meP&&onP!==meP._onP){meP._onP=onP;if(onP){var oc0=podOther();if(oc0){stepDown(meP,'Bục đang có '+oc0.name+' đứng rồi!');onP=false;}else{meP.wave=60;stgSpk=45;meP._podAt=performance.now();meP._warn=0;}}else meP._podAt=0;}
 if(onP&&meP.v<.01&&!meP.wp.length)meP.dir='se';
 if(onP&&meP._podAt){var el=performance.now()-meP._podAt;if(el>=POD_MAX){stepDown(meP,'Hết 5 phút rồi, mời bạn xuống bục nhé!');}else if(el>=POD_MAX-30000&&!meP._warn){meP._warn=1;meP.say='Còn 30 giây trên bục';meP.sayT=120;}}
 if(L&&stgPrev>=0&&!onP){if(podO.wave>0)podO.wave--;podO.look=L;drawChar(podO);}else if(anim){g.globalCompositeOperation='lighter';g.globalAlpha=.16+.06*Math.sin(tick/12);g.drawImage(glowSpr(24,'255,230,150'),cx-12,cy-52,24,52);g.globalAlpha=1;g.globalCompositeOperation='source-over';for(var sk=0;sk<5;sk++){var ag2=(tick*.6+sk*9)%45;g.globalAlpha=Math.max(0,1-ag2/45);g.fillStyle=sk%2?'#fff3b0':'#ffd166';g.fillRect(cx+Math.round(Math.sin(sk*2.7+ag2*.1)*9),cy-Math.round(ag2*.8),1,1);}g.globalAlpha=1;}
 if(stgSpk>0&&anim){stgSpk--;for(var k=0;k<14;k++){var ag=(45-stgSpk)*1.1+k*3,a2=k*.449+tick/20;g.globalAlpha=Math.max(0,1-ag/50);g.fillStyle=k%2?'#fff3b0':'#ffd166';var qx2=cx+Math.round(Math.cos(a2)*(10+ag*.4)),qy2=cy-22+Math.round(Math.sin(a2)*(6+ag*.15))-Math.round(ag*.4);g.fillRect(qx2,qy2,k%3===0?2:1,k%3===0?2:1);}g.globalAlpha=1;}}
function boardDyn(){var st=ciState(),Y=STG.by+.14,x0=STG.bx0,z1=STG.bz1;if(!st)return;
 function put(u,v,c,zt){var p=fpos(Y,x0,u,zt-v);R2(p[0],p[1],1,1,c);}
 var day=String(st.day),filled=st.filled;
 var w1=pfWidth('DAY'),W2=STG.board.W;pfDraw(function(u,v,c){put(u,v,c,31);},Math.round((W2-w1)/2),0,'DAY','#fff0a8');
 var w2=pfWidth(day);pfDraw(function(u,v,c){put(u+1,v,'#7a4a10',24);put(u,v,c,24);},Math.round((W2-w2)/2),0,day,'#ffd84a');
 for(var i=0;i<5;i++){var u=2+i*3,col;if(i<filled)col='#6be36b';else if(i===filled&&!st.done)col=(anim&&Math.floor(tick/10)%2)?'#ffe66a':'#e7c35a';else col='#143e27';
  for(var a=0;a<2;a++)for(var b2=0;b2<2;b2++){var p=fpos(Y,x0,u+a,17-b2);R2(p[0],p[1],1,1,(i<filled&&a===0&&b2===0)?'#d8ffd8':col);}}
 /* hộp quà ở cuối bảng: nhấp nháy khi sắp được nhận */
 var near=(!st.done&&filled===4),got=(st.done&&filled===5),bob=(near&&anim)?(Math.floor(tick/8)%2):0,gu=Math.round((W2-5)/2);
 var GC=got?'#8be08b':'#d8343c',RB='#ffe27a';
 for(var gv=0;gv<5;gv++)for(var gx=0;gx<5;gx++){var c2=(gx===2||gv===2)?RB:GC;if(gv===0&&(gx===0||gx===4))continue;var p2=fpos(Y,x0,gu+gx,12-gv+bob);R2(p2[0],p2[1],1,1,c2);}
 if(!st.done){var cp=fpos(Y,x0,Math.round(W2/2),z1+6),bb=anim?Math.round(Math.abs(Math.sin(tick/9))*3):0;R2(cp[0],cp[1]-bb,1,4,'#fff0a8');R2(cp[0],cp[1]+5-bb,1,1,'#fff0a8');g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(glowSpr(10,'255,220,100'),cp[0]-10,cp[1]-5-bb);g.globalAlpha=1;g.globalCompositeOperation='source-over';}}
function overStage(lx,ly){if(!BOARDOB)return null;var B=STG.board,N2=STG.bnr;
 if(B&&lx>=B.x0-2&&lx<=B.x1+2&&ly>=B.y0-10&&ly<=B.y1)return'board';
 if(Math.abs(lx-STG.pod[0])<=20&&ly>=STG.pod[1]-50&&ly<=STG.pod[1]+14)return'pod';
 if(N2&&lx>=N2.x0&&lx<=N2.x1&&ly>=N2.y0&&ly<=N2.y1)return'bnr';return null;}
function openStage(z){if(window.I8_SND)try{I8_SND.sfx('click');}catch(e){}try{window.dispatchEvent(new CustomEvent('i8:stage',{detail:{zone:z}}));}catch(e){}}

/* ===== Noel: tuyết rơi ngoài cửa sổ + nón ông già Noel ===== */
var XMF=[];(function(){var wins=[];WINR.forEach(function(a){wins.push({r:1,a:a[0]+.2,b:a[1]-.2,z0:24,z1:68});});WINL.forEach(function(a){wins.push({r:0,a:a[0]+.2,b:a[1]-.2,z0:22,z1:68});});
 wins.forEach(function(w,wi){for(var i=0;i<18;i++)XMF.push({w:w,u:hsh(i,wi,31),ph:hsh(i,wi,32),sp:.4+.7*hsh(i,wi,33),sw:hsh(i,wi,34)*6.28,big:hsh(i,wi,35)>.72});});})();
function xmSnowWin(){if(!anim)return;g.fillStyle='#ffffff';for(var i=0;i<XMF.length;i++){var f=XMF[i],h=f.w.z1-f.w.z0,t=(tick*f.sp*.32+f.ph*h*3)%h,z=f.w.z1-t,u=f.w.a+(f.w.b-f.w.a)*f.u+Math.sin(tick/22+f.sw)*.07,x=Math.round(f.w.r?PX(u,0):PX(0,u)),y=Math.round(f.w.r?PY(u,0,z):PY(0,u,z));g.globalAlpha=f.big?.95:.75;g.fillRect(x,y,f.big?2:1,f.big?2:1);}g.globalAlpha=1;}
function xmHat(o,sp,sx,sy,sXo,sJ,ou){if(ou!==0||o.look.heart||o.look.leg)return;var cx=sx+sXo,top=sy-sp.ay+1+sJ+HATY,R='#d92d3f',R2c='#a81f2f',Wt='#ffffff';
 R2(cx-1,top+1,4,1,R);R2(cx-2,top+2,5,1,R);R2(cx-3,top+3,6,1,R);R2(cx-4,top+4,8,1,R);R2(cx-4,top+5,8,1,Wt);R2(cx-4,top+6,8,1,'#e8e2d6');R2(cx-3,top+3,1,1,R2c);R2(cx-4,top+4,1,1,R2c);R2(cx+3,top-1,2,2,Wt);R2(cx+2,top,1,1,R);}
var HATY=16;

/* ===== HIỆU ỨNG NOEL RIÊNG CHO TỪNG SKIN (mỗi skin một kiểu khác nhau) ===== */
var XMS={
 1:['lights',['#ff4d5e','#ffffff','#ffd24a']],2:['snow',['#ffffff','#cfe9ff','#9ad0ff']],3:['star',['#ffe27a','#ffffff','#9ad0ff']],4:['ribbon',['#d62839','#ffd24a','#ffffff']],5:['firework',['#ffffff','#bcd9ff','#ffe27a']],6:['aurora',['#ffd24a','#fff0a8','#ff9a3a']],7:['bell',['#ffd24a','#fff0a8','#ffffff']],
 8:['firework',['#ff4a2a','#ffb02a','#ffe27a']],9:['paw',['#ffb04a','#ffffff','#e8782a']],10:['snow',['#ffe27a','#ffffff','#ffd24a']],11:['bell',['#b46cff','#ffe27a','#ffffff']],12:['aurora',['#ff5a82','#5ad8ff','#8aff8a']],
 13:['sleigh',['#d62839','#ffd24a','#ffffff']],14:['hoof',['#c97a2c','#ffffff','#e8283b']],15:['ball',['#ffffff','#bcd4ee','#e8283b']],16:['gift',['#2f8a4a','#d62839','#ffd24a']],17:['frost',['#bfe8ff','#ffffff','#7ac8ff']],
 18:['ginger',['#d9a05a','#ffffff','#e8283b']],19:['bell',['#ffffff','#d9a05a','#ffd24a']],20:['paw',['#ff8ab8','#ffffff','#ffd2e6']],21:['pine',['#4fd16a','#2f8a4a','#e8283b']],22:['shoe',['#ffd24a','#ffffff','#c8921c']],23:['pine',['#6fe08a','#e8283b','#ffffff']],
 24:['gift',['#ffd24a','#8a5a2c','#d62839']],25:['firework',['#ffd24a','#e8283b','#ffffff']],26:['ball',['#ffffff','#ffd24a','#c8921c']],27:['cocoa',['#ffb0c8','#ffffff','#a0522d']],
 28:['orn',['#ffd24a','#fff0a8','#c8921c']],29:['star',['#ffffff','#9ae8ff','#e0f6ff']],30:['lights',['#ff3df0','#3dfaff','#a8ff3d']],31:['ribbon',['#8a3dd6','#ffd24a','#ffffff']],32:['aurora',['#7a5aff','#c05aff','#5ad8ff']],33:['firework',['#c05aff','#ff8aff','#ffffff']],
 34:['orn',['#d62839','#2f8a4a','#ffd24a']],35:['gift',['#d62839','#ffffff','#ffd24a']],36:['bell',['#5ad8ff','#ffffff','#bff4ff']],37:['snow',['#d6ffe0','#ffffff','#7af0a0']],38:['candy',['#d62839','#ffffff','#ff8aa0']],39:['sleigh',['#ffd24a','#ffffff','#ff9a3a']],
 40:['heart',['#ff8ab8','#ffd2e6','#4fd16a']],41:['lights',['#ffd24a','#ff4d5e','#ffffff']],42:['firework',['#ff3a3a','#ffffff','#2f8a4a']],43:['star',['#ff4d5e','#ffd24a','#ffffff']],44:['frost',['#9ad8ff','#ffffff','#e8f6ff']]};
var XOx=0,XOy=0,XS=1.7;
function xmX(x,y,w,h,c,a){g.globalAlpha=a==null?1:Math.min(1,a*1.25);g.fillStyle=c;g.fillRect(Math.round(XOx+(x-XOx)*XS),Math.round(XOy+(y-XOy)*XS),Math.max(1,Math.round(w*XS)),Math.max(1,Math.round(h*XS)));}
function xmStar4(x,y,r,c){xmX(x-r,y,r*2+1,1,c);xmX(x,y-r,1,r*2+1,c);xmX(x,y,1,1,'#ffffff');}
function xmFx(o,sx,sy,ou,seated,back){var e=XMS[ou];if(!e||!anim)return;var T=e[0],P=e[1],t=tick,i,a,k,x,y,ph;
 var isBack=T==='aurora';if(!!back!==isBack)return;XOx=sx;XOy=sy;
 var hs=0,nm=String(o.name||'x');for(i=0;i<nm.length;i++)hs=(hs*31+nm.charCodeAt(i))&1023;
 var gc0=g.globalCompositeOperation;
 if(T==='snow'){for(i=0;i<14;i++){ph=(t*.55+i*11)%52;a=t/34+i*.9;x=sx+Math.cos(a)*(8+(i%4)*3.5);y=sy-ph;var al=ph<6?ph/6:ph>44?(52-ph)/8:1;xmX(x,y,1,1,P[i%3],al);if(i%4===0){xmX(x-1,y,3,1,P[1],al*.8);xmX(x,y-1,1,3,P[1],al*.8);}}}
 else if(T==='gift'){for(i=0;i<4;i++){var L=(t*.9+i*25+hs)%100,cy2=Math.floor((t*.9+i*25+hs)/100);x=sx+(hsh(i,cy2,2)-.5)*34;y=sy-72+L*.64;var al2=L>88?(100-L)/12:1,c=P[(i+cy2)%3],c2=P[(i+cy2+1)%3];xmX(x-2,y-2,5,5,c,al2);xmX(x,y-2,1,5,c2,al2);xmX(x-2,y,5,1,c2,al2);xmX(x-1,y-3,1,1,c2,al2);xmX(x+1,y-3,1,1,c2,al2);}}
 else if(T==='candy'){for(i=0;i<3;i++){a=t/26+i*2.094;x=sx+Math.cos(a)*14;y=sy-22+Math.sin(a)*5;for(k=0;k<6;k++)xmX(x,y-k,1,1,k%2?P[1]:P[0]);xmX(x+1,y-6,1,1,P[0]);xmX(x+2,y-5,1,1,P[1]);}}
 else if(T==='orn'){for(i=0;i<4;i++){a=t/30+i*1.571;x=sx+Math.cos(a)*15;y=sy-24+Math.sin(a)*5+Math.sin(t/14+i)*2;var c3=P[i%3];xmX(x-1,y-1,3,3,c3);xmX(x,y-2,1,1,'#c8921c');xmX(x-1,y-1,1,1,'#ffffff',.9);}}
 else if(T==='bell'){var pr=(t+hs)%50;if(pr<34){var r=pr*.55+3;g.globalAlpha=1-pr/34;g.strokeStyle=P[0];g.lineWidth=1;g.lineWidth=2;g.beginPath();g.ellipse(sx,sy,r*2.2,r*.8,0,0,6.283);g.stroke();}for(i=0;i<2;i++){a=t/28+i*3.14;x=sx+Math.cos(a)*13;y=sy-30+Math.sin(a)*3+Math.sin(t/6+i)*1;xmX(x-1,y-2,3,1,P[0]);xmX(x-2,y-1,5,2,P[0]);xmX(x-2,y+1,5,1,mul2(P[0]));xmX(x,y+2,1,1,P[2]);xmX(x-1,y-1,1,1,'#ffffff',.9);}}
 else if(T==='pine'){for(i=0;i<11;i++){ph=(t*.6+i*7)%46;a=t/22+i*.57;x=sx+Math.cos(a)*(9+ph*.12);y=sy-4-ph;var al4=ph<5?ph/5:ph>38?(46-ph)/8:1;if(i%4===0){xmX(x,y,2,2,P[2],al4);}else{xmX(x,y,2,1,P[i%2],al4);xmX(x+1,y+1,1,1,P[(i+1)%2],al4);}}}
 else if(T==='star'){for(i=0;i<6;i++){ph=(t*.8+i*17+hs)%34;var sz=Math.sin(ph/34*Math.PI),r2=sz>.66?3:sz>.3?2:1;if(sz<.12)continue;var sd=Math.floor((t*.8+i*17+hs)/34);x=sx+(hsh(i,sd,3)-.5)*34;y=sy-38+(hsh(i,sd,5)-.5)*30;xmStar4(x,y,r2,P[i%3]);}}
 else if(T==='hoof'||T==='paw'||T==='shoe'){var tr=o._xt||(o._xt=[]),wx=px(o),wy=py(o),lt=tr[tr.length-1];if(!lt||Math.hypot(lt.x-wx,lt.y-wy)>.42){tr.push({x:wx,y:wy,t:t,s:(tr.length%2)});if(tr.length>9)tr.shift();}
  for(i=0;i<tr.length;i++){var q=tr[i],age=(t-q.t)/110;if(age>1)continue;var qx=Math.round(PX(q.x,q.y))+(q.s?2:-2),qy=Math.round(PY(q.x,q.y,0));var al5=(1-age)*.9;if(T==='paw'){xmX(qx,qy,2,2,P[0],al5);xmX(qx-2,qy-2,1,1,P[0],al5);xmX(qx,qy-3,1,1,P[0],al5);xmX(qx+2,qy-2,1,1,P[0],al5);}else if(T==='shoe'){xmX(qx-2,qy-2,1,3,P[0],al5);xmX(qx+2,qy-2,1,3,P[0],al5);xmX(qx-1,qy+1,3,1,P[0],al5);}else{xmX(qx-1,qy-2,1,3,P[0],al5);xmX(qx+1,qy-2,1,3,P[0],al5);xmX(qx-2,qy-2,1,1,P[1],al5);}}}
 else if(T==='frost'){var pr2=(t+hs)%60;g.globalAlpha=.5*(1-pr2/60);g.strokeStyle=P[0];g.lineWidth=1;g.lineWidth=2;g.beginPath();g.ellipse(sx,sy,(pr2*.5+4)*1.8,(pr2*.5+4)*.7,0,0,6.283);g.stroke();for(i=0;i<8;i++){a=t/70+i*.785;x=sx+Math.cos(a)*17;y=sy-1+Math.sin(a)*6.5;xmX(x-1,y,3,1,P[i%2?1:0]);xmX(x,y-1,1,3,P[i%2?1:0]);if(i%2){xmX(x-1,y-1,1,1,P[2]);xmX(x+1,y+1,1,1,P[2]);}}}
 else if(T==='aurora'){g.globalCompositeOperation='lighter';for(k=0;k<3;k++){for(x=-17;x<=17;x+=2){y=sy-56+k*4+Math.sin(x/6+t/18+k*1.7)*5;g.globalAlpha=(.6-k*.08)*(1-Math.abs(x)/26);g.fillStyle=P[k];g.fillRect(Math.round(sx+x*1.7),Math.round(sy-56+(y-sy+56)*1.4-10),3,10-k*2);}}g.globalCompositeOperation=gc0;}
 else if(T==='heart'){for(i=0;i<4;i++){ph=(t*.55+i*13)%50;x=sx+Math.sin(t/20+i*1.9)*11;y=sy-8-ph;var al6=ph<6?ph/6:ph>40?(50-ph)/10:1;var hc=P[i%2];xmX(x-2,y-1,2,2,hc,al6);xmX(x+1,y-1,2,2,hc,al6);xmX(x-2,y+1,5,1,hc,al6);xmX(x-1,y+2,3,1,hc,al6);xmX(x,y+3,1,1,hc,al6);if(i===0){xmX(x+3,y-3,2,1,P[2],al6);}}}
 else if(T==='ball'){for(i=0;i<3;i++){a=t/24+i*2.094;x=sx+Math.cos(a)*14;y=sy-20+Math.sin(a)*5;xmX(x-1,y-1,3,3,P[0]);xmX(x-1,y+1,3,1,P[1]);xmX(x-1,y-1,1,1,'#ffffff');if(i===0)xmX(x,y+2,1,1,P[2]);}}
 else if(T==='sleigh'){var cyc=(t+hs*3)%360;if(cyc<150){var pp=cyc/150;x=sx-80+pp*160;y=sy-78-Math.sin(pp*Math.PI)*8;var al7=Math.min(1,pp*8,(1-pp)*8);for(k=1;k<=10;k++)xmX(x-k*3-10,y+3+Math.sin(k+t/4),1,1,k%2?P[1]:P[1],al7*(1-k/11)*.9);
   for(i=0;i<3;i++){var rx=x+18+i*8,ry=y+1-i;xmX(rx,ry,5,2,'#8c4a12',al7);xmX(rx+4,ry-1,2,2,'#8c4a12',al7);xmX(rx,ry+2,1,2,'#5a2e0a',al7);xmX(rx+3,ry+2,1,2,'#5a2e0a',al7);if(i===2)xmX(rx+6,ry-1,1,1,'#e8283b',al7);xmX(rx-2,ry+1,3,1,P[1],al7*.7);}
   xmX(x,y,12,4,P[0],al7);xmX(x,y-2,3,3,P[0],al7);xmX(x+4,y-4,3,3,'#f6d2b0',al7);xmX(x+3,y-5,5,1,P[0],al7);xmX(x-1,y+4,14,1,P[1],al7);xmX(x-1,y+3,1,1,P[1],al7);xmX(x+13,y+3,1,2,P[1],al7);}}
 else if(T==='firework'){var cyc2=(t+hs*2)%70;if(cyc2<14){xmX(sx+((hs%9)-4),sy-30-cyc2*2,1,2,P[2],.9);}else if(cyc2<50){var br=(cyc2-14)/36,R=br*16,bx=sx+((hs%9)-4),by=sy-60;for(i=0;i<12;i++){a=i*.5236;x=bx+Math.cos(a)*R;y=by+Math.sin(a)*R+br*br*6;xmX(x,y,1,1,P[i%3],1-br);if(R>5)xmX(bx+Math.cos(a)*R*.6,by+Math.sin(a)*R*.6+br*br*3,1,1,P[(i+1)%3],(1-br)*.8);}}}
 else if(T==='ginger'){for(i=0;i<3;i++){var L2=(t*.7+i*33+hs)%100,cy3=Math.floor((t*.7+i*33+hs)/100);x=sx+(hsh(i,cy3,4)-.5)*30;y=sy-66+L2*.6;var al8=L2>85?(100-L2)/15:1;xmX(x-1,y-4,3,3,P[0],al8);xmX(x-3,y-3,2,1,P[0],al8);xmX(x+2,y-3,2,1,P[0],al8);xmX(x-1,y-1,3,2,P[0],al8);xmX(x-1,y+1,1,2,P[0],al8);xmX(x+1,y+1,1,2,P[0],al8);xmX(x,y-3,1,1,P[1],al8);xmX(x,y-1,1,1,P[2],al8);}}
 else if(T==='ribbon'){for(k=0;k<26;k++){a=k*.5+t/20;y=sy-3-k*1.2;x=sx+Math.cos(a)*8.5;var fr=Math.sin(a)>0;if(!fr&&k%2)continue;xmX(x,y,2,1,fr?P[0]:mul2(P[0]));}xmX(sx-3,sy-20,2,2,P[0]);xmX(sx+2,sy-20,2,2,P[0]);xmX(sx,sy-20,2,2,P[1]);for(i=0;i<3;i++){ph=(t+i*14)%42;xmX(sx+Math.cos(i*2.1+t/15)*10,sy-ph,1,1,P[1],1-ph/42);}}
 else if(T==='cocoa'){for(i=0;i<3;i++){for(k=0;k<9;k++){x=sx+(i-1)*8+Math.sin(k*.7+t/12+i)*2.5;y=sy-44-k*2-((t*.3+i*5)%6);xmX(x,y,1,1,P[1],(1-k/9)*.55);}}for(i=0;i<3;i++){ph=(t*.5+i*17)%40;x=sx+Math.cos(t/24+i*2.1)*12;y=sy-12-ph;xmX(x,y,2,2,P[1],ph>32?(40-ph)/8:1);xmX(x,y+2,2,1,P[2],.6);}}
 else if(T==='lights'){for(i=0;i<16;i++){var u=i/16,a2=u*6.283+t/80,xx=sx+Math.cos(a2)*11,yy=sy-6-u*30+Math.sin(a2*2)*1;var front=Math.sin(a2)>-.2;var tw=.5+.5*Math.sin(t/7+i*1.7);if(!front&&i%2)continue;xmX(xx,yy,1,1,'#2f6a3a',.8);xmX(xx-1,yy,3,1,P[i%3],.4+.6*tw);xmX(xx,yy-1,1,3,P[i%3],.4+.6*tw);xmX(xx,yy,1,1,'#ffffff',tw);}}
 g.globalAlpha=1;}
function mul2(c){var n=parseInt(c.slice(1),16),r=(n>>16&255)*.7|0,gg=(n>>8&255)*.7|0,b=(n&255)*.7|0;return 'rgb('+r+','+gg+','+b+')';}
var accum=0,lastT=performance.now(),running=true;
function visible(){return stage.offsetParent!==null&&stage.clientWidth>0;}
var XTWL=GLT.concat(TREE_TW.map(function(q,i){return{x:q.x,y:q.y,c:q.c,k:i*3+1};}));
function frame(now){if(!running)return;requestAnimationFrame(frame);
 var dt=now-lastT;lastT=now;if(!visible()){accum=0;return;}qAdapt(dt);accum+=Math.min(dt,100);var steps=0;
 while(accum>=33&&steps<3){accum-=33;steps++;tick++;var me=chars[meId];if(me)keyStep(me);for(var i=0;i<all.length;i++){if(!(all[i].rp&&remoteDrive(all[i])))control(all[i]);step(all[i]);if(all[i].cel>0)all[i].cel--;}
  if(tick%10===0)sendPos();var gm=chars[meId];if(gm&&gm.goDoor&&!gm.wp.length){gm.goDoor=0;if(nearDoor(gm))useDoor();}petSync();for(var pi=0;pi<pets.length;pi++)petTick(pets[pi]);
  var sm=chars[meId];if(sm&&window.I8_SND){if(sm.v>.01&&sm.sitT===0&&tick%12===0)I8_SND.step();if(sm.sitting!==sm._ps){if(sm._ps!==undefined)I8_SND.sfx(sm.sitting?'sit':'stand');sm._ps=sm.sitting;}}}
 if(!steps)return;sizeCanvases();updPrompt();if(curMap==='hall'){hallDraw();drawOverlay();return;}
 var p=PHD[cur];g.drawImage(bgFor(cur),0,0);xmSnowWin();
 var d0=new Date(),hrA=((d0.getHours()%12)+d0.getMinutes()/60)/12*Math.PI*2,mnA=d0.getMinutes()/60*Math.PI*2,cx0=Math.round(PX(7,0)),cy0=Math.round(PY(7,0,66));
 for(var k=1;k<=3;k++)R2(cx0+Math.round(Math.sin(hrA)*k),cy0-Math.round(Math.cos(hrA)*k),1,1,'#3a2a1a');for(var k2=1;k2<=5;k2++)R2(cx0+Math.round(Math.sin(mnA)*k2),cy0-Math.round(Math.cos(mnA)*k2),1,1,'#5a4630');
 FXB=FXMAX; for(var s2=0;s2<=NO;s2++)slots[s2].length=0;
 for(var e=0;e<all.length;e++)if(vis(all[e]))slots[slotOf(all[e])].push(all[e]);for(var e2=0;e2<pets.length;e2++)if(vis(pets[e2].ow))slots[slotOf(pets[e2])].push(pets[e2]);
 for(var s3=0;s3<=NO;s3++){var sl=slots[s3];if(sl.length>1)sl.sort(function(a,b){return(px(a)+py(a))-(px(b)+py(b));});
  for(var c=0;c<sl.length;c++)drawChar(sl[c]);
  if(s3<NO){var ob=OBJS[s3];if(ob.cv&&ob.id!=='stageBoard')g.drawImage(ob.cv,ob.bx,ob.by);if(ob.id==='achCab'&&ob.cv)achDyn();if(ob.id==='stage'&&ob.cv){stageDyn();var bo=BOARDOB;g.drawImage(bo.cv,bo.bx,bo.by);boardDyn();}if(ob.kind==='desk'){var dsk=-1;for(var q=0;q<DESKS.length;q++)if(DESKS[q].ob===ob)dsk=q;for(var a2=0;a2<all.length;a2++){var ch=all[a2];if(ch.cur&&ch.cur.desk===dsk&&ch.sitT>.9)drawArms(ch);}}}}
 if(TVX){var ts=anim?((tick%180)/180):.3,pa=anim?(.62+.28*Math.sin(tick/10)):.8;g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.drawImage(glowSpr(34,'120,170,255'),TVX-34,TVY-34);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  g.fillStyle='rgba(0,0,0,.42)';g.fillRect(TVX-5,TVY-5,10,10);g.globalAlpha=pa;for(var tr=-3;tr<=3;tr++){R2(TVX-2,TVY+tr,Math.max(1,4-Math.abs(tr)),1,'#ffffff');}g.globalAlpha=1;
  var sw=Math.round(ts*46-8);if(sw>=0&&sw<30){g.globalAlpha=.16;R2(TVX-15+sw,TVY-8,3,16,'#ffffff');g.globalAlpha=1;}}
 if(FIREX){var fa=anim?(.45+.12*Math.sin(tick/4)+.08*Math.sin(tick/2.3)):.5;g.globalCompositeOperation='lighter';g.globalAlpha=fa;g.drawImage(glowSpr(46,'255,140,50'),FIREX-46,FIREY-46);g.globalAlpha=fa*.7;g.drawImage(glowSpr(40,'255,150,60'),FIREX-50,FIREY+4,100,36);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(anim){for(var fi=0;fi<7;fi++){var ph=(tick*.6+fi*5)%14,fx=FIREX+Math.round(Math.sin(tick/6+fi*1.9)*(8-ph*.45)),fy=FIREY+2-Math.round(ph);R2(fx,fy,1,1,ph<5?'#fff0a0':ph<9?'#ffb030':'#ff6a1a');}}}
 for(var xi=0;xi<XTWL.length;xi++){var L2=XTWL[xi],ph=anim?Math.sin(tick/9+L2.k*2.3):.6,a2=.3+.5*ph;if(a2<.1)continue;g.globalAlpha=Math.min(1,a2);R2(L2.x,L2.y,1,1,'#ffffff');g.globalAlpha=Math.min(.85,a2*.8);R2(L2.x-1,L2.y,3,1,L2.c);R2(L2.x,L2.y-1,1,3,L2.c);}g.globalAlpha=1;
 if(p.tint){g.fillStyle=p.tint;g.fillRect(0,0,W,H);}
 if(p.lamp){g.globalCompositeOperation='lighter';g.globalAlpha=p.lamp===2?1:.6;for(var l=0;l<LIGHTS.length;l++){var L=LIGHTS[l],gs=glowSpr(L.r,'255,196,100');g.drawImage(gs,Math.round(PX(L.x,L.y))-L.r,Math.round(PY(L.x,L.y,L.z))-L.r);}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
 dg.drawImage(low,0,0,W*OS,H*OS);drawOverlay();}
/* nhãn tên: vẽ sau cùng, tự né nhau, mờ khi đè lên bạn khác */
function labelOf(o){var ic=o.status==='break'?'☕ ':o.status==='focus'?(o.paused?'⏸ ':'📖 '):'';if(o.look&&o.look.ou===7)ic='👑 '+ic;else if(o.look&&o.look.ou>=8)ic=({8:'🐉 ',9:'🐯 ',10:'🦅 ',11:'🎩 ',12:'🌈 ',13:'🎅 ',14:'🦌 ',15:'⛄ ',16:'🧝 ',17:'❄️ ',18:'🐭 ',19:'🐮 ',20:'🐱 ',21:'🐍 ',22:'🐴 ',23:'🐐 ',24:'🐵 ',25:'🐔 ',26:'🐶 ',27:'🐷 ',28:'💰 ',29:'💎 ',30:'🤖 ',31:'🤴 ',32:'🌌 ',33:'🟣 ',34:'📚 ',35:'📖 ',36:'🎧 ',37:'📝 ',38:'👑 ',41:'🪁 ',42:'⚽ ',43:'🌟 ',44:'⚔️ ',45:'🌙 '})[o.look.ou]+ic;var s=o.name+(o.status==='off'?'':' '+mmss(o.rem));return ic+s;}
function drawOverlay(){o2.clearRect(0,0,W*OS,H*OS);if(curMap==='hall')hallPanels();else loungeSign();var VL=visList();var fs=Math.round(5.6*OS);o2.font='bold '+fs+'px Tahoma,"Segoe UI",sans-serif';o2.textAlign='center';o2.textBaseline='middle';
 var items=[],i;for(i=0;i<VL.length;i++){var o=VL[i],x=px(o),y=py(o),seated=o.sitT>.5;items.push({o:o,lab:labelOf(o),sx:PX(x,y),top:PY(x,y,seated?((o.cur&&o.cur.zz)||8):0)-(seated?31:29)-(o.look&&o.look.ou===7?10:0)-(o.look&&o.look.ou===43?27:0)-(o.look&&o.look.leg?38:0),sy:PY(x,y,0)});}
 items.sort(function(a,b){return a.sy-b.sy;});var placed=[],h=11;
 for(i=0;i<items.length;i++){var it=items[i],w=o2.measureText(it.lab).width/OS+8,lx=it.sx,ly=it.top-7,tries=0;
  while(tries<4){var hit=false;for(var j=0;j<placed.length;j++){var q=placed[j];if(Math.abs(lx-q.x)<(w+q.w)/2&&Math.abs(ly-q.y)<h){hit=true;break;}}if(!hit)break;ly-=h+1;tries++;}
  placed.push({x:lx,y:ly,w:w});var alpha=it.o.status==='off'&&!it.o.mine?.6:1;
  for(var k=0;k<VL.length;k++){var b=VL[k];if(b===it.o)continue;var bx=PX(px(b),py(b)),by=PY(px(b),py(b),0);if(Math.abs(bx-lx)<w/2+6&&by-34<ly+h/2&&by>ly-h/2&&by>it.sy)alpha=Math.min(alpha,.45);}
  o2.globalAlpha=alpha;var mine=it.o.mine;o2.fillStyle=mine?'rgba(232,169,79,.95)':'rgba(20,14,10,.72)';o2.fillRect(Math.round((lx-w/2)*OS),Math.round((ly-h/2)*OS),Math.round(w*OS),h*OS);o2.fillStyle=mine?'#2a1a0c':'#fff';o2.fillText(it.lab,lx*OS,ly*OS+1);o2.globalAlpha=1;
  var tou=it.o.look&&(it.o.look.heart?40:it.o.look.leg?39:it.o.look.ou);if(tou>=34&&tou<=45){var tt=tou===45?'Thánh Chill Band 9':tou===44?'Erling Haaland':tou===43?'Học Bá Phá Học Đường':tou===42?'Cristiano Ronaldo':tou===41?'Trạng Nguyên Nhí':tou===40?'♡ Heart of Serenity ♡':tou===39?'Chúa Tể Tri Thức':tou===38?'Bậc Thầy Speaking':tou===37?'Đồ Tể Writing':tou===36?'Chiến Thần Listening':tou===35?'Kẻ Hủy Diệt Reading':'Trùm Vocab',tw2=o2.measureText(tt).width+(tou===40?24:10)*OS,ty=(ly-h-1)*OS;o2.globalAlpha=alpha;o2.fillStyle='#1b1a3a';if(tou===35)o2.fillStyle='#2a0610';if(tou===36)o2.fillStyle='#0a1236';if(tou===37)o2.fillStyle='#04160f';if(tou===38||tou===39)o2.fillStyle='#2a0610';if(tou===40)o2.fillStyle='#4a0f26';o2.fillRect(Math.round(lx*OS-tw2/2),Math.round(ty-h*OS/2),Math.round(tw2),h*OS);o2.strokeStyle=tou===38?'#ffd24a':tou===37?'#3de0a8':tou===36?'#7df9ff':tou===35?'#ffd24a':'#ffe27a';o2.lineWidth=1.5;o2.strokeRect(Math.round(lx*OS-tw2/2)+1,Math.round(ty-h*OS/2)+1,Math.round(tw2)-2,h*OS-2);o2.fillStyle=tou===38?'#ffe27a':tou===37?'#d8fff0':tou===36?'#bfefff':tou===35?'#ffd24a':'#ffe27a';if(tou===40)o2.fillStyle='#ffd9a0';o2.fillText(tt,lx*OS,ty+1);if(tou===40){o2.fillStyle='#ffd27a';for(var sdl=-1;sdl<=1;sdl+=2){var blx=lx*OS+sdl*(tw2/2-5*OS);for(var lf=0;lf<3;lf++){o2.fillRect(Math.round(blx+sdl*lf*1.4*OS-OS/2),Math.round(ty-(lf-1)*1.5*OS-OS/2),Math.round(OS*1.3),Math.round(OS));}}}o2.globalAlpha=1;}
  var o=it.o;if(o.sayT>0){o2.font='bold '+Math.round(6*OS)+'px Tahoma,"Segoe UI",sans-serif';var tw=o2.measureText(o.say).width+8*OS,by2=(ly-15)*OS;o2.fillStyle='#fffbe8';o2.fillRect(Math.round(lx*OS-tw/2),Math.round(by2-5.5*OS),Math.round(tw),11*OS);o2.fillRect(Math.round(lx*OS-2*OS),Math.round(by2+5.5*OS),4*OS,3*OS);o2.fillStyle='#2a1a0c';o2.fillText(o.say,lx*OS,by2);o2.font='bold '+fs+'px Tahoma,"Segoe UI",sans-serif';}
  if(o.cel>0&&anim){var ph=tick/4;for(var sp=0;sp<4;sp++){var ang=ph+sp*1.57;o2.fillStyle=(sp%2?'#ffd166':'#fff3b0');o2.fillRect(Math.round((lx+Math.cos(ang)*(w/2+4))*OS),Math.round((ly-3+Math.sin(ang)*5)*OS),2*OS,2*OS);}}
  if(o.sitting&&o.status==='break'&&o.sitT>.9){o2.fillStyle='#9ec7ff';o2.fillText('z',(lx+w/2+3)*OS,(ly-4)*OS);o2.fillText('Z',(lx+w/2+7)*OS,(ly-9)*OS);}}}
/* tương tác: bấm sàn, bấm ghế, bấm bạn → menu lời chào */
var ACTS=[['Vẫy tay','',1],['Chào hỏi','Chào bạn!',1],['Cố lên nhé!','Cố lên nhé!',1],['Giỏi lắm!','Giỏi lắm!',1],['Cùng học nhé!','Cùng học nhé!',1],['Mời học cùng','Cùng học nhé!',1,'invite']];
var ALLOW=['','Chào bạn!','Cố lên nhé!','Giỏi lắm!','Cùng học nhé!','🎉 Xong rồi!'];
function openMenu(o,x0,y0){menu.innerHTML='<b></b>';menu.firstChild.textContent=o.name;ACTS.forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.onclick=function(ev){ev.stopPropagation();sendEmote(o,a[1],a[2]);if(a[3]==='invite'&&hooks.onInvite)hooks.onInvite(o.id);menu.style.display='none';};menu.appendChild(b);});
 var r=stage.getBoundingClientRect();menu.style.display='block';menu.style.left=Math.max(4,Math.min(x0,r.width-150))+'px';menu.style.top=Math.max(4,Math.min(y0,r.height-menu.offsetHeight-4))+'px';}
function sendEmote(o,text,wave){var me=chars[meId];if(!me||performance.now()-me.lastEmote<1500)return;me.lastEmote=performance.now();face(me,o);if(wave)me.wave=70;me.say=text||'';me.sayT=100;if(window.I8_SND)I8_SND.sfx('wave');if(hooks.onEmote)hooks.onEmote(o.id,text||'',wave?1:0);}
function toLogical(e){var r=dc.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,r];}
function pickChar(lx,ly){var best=null,bz=-1e9;for(var i=0;i<all.length;i++){var o=all[i];if(o.mine||!vis(o))continue;var x=px(o),y=py(o),sx=PX(x,y),sy=PY(x,y,0);if(Math.abs(lx-sx)<=9&&ly>=sy-34&&ly<=sy+3&&sy>bz){bz=sy;best=o;}}return best;}
var TVSRC='video/lop-hoc.mp4',tvOv=null;
function openTV(){if(window.I8_SND){I8_SND.sfx('click');I8_SND.duck(true);}
 if(!tvOv){tvOv=document.createElement('div');tvOv.className='tv-ov';tvOv.hidden=true;tvOv.innerHTML='<div class="tv-box" role="dialog" aria-label="Video lớp học"><div class="tv-bar"><span>📺 Video lớp học</span><button type="button" class="tv-x" aria-label="Đóng">✕</button></div><video class="tv-v" controls playsinline preload="metadata"></video><div class="tv-note">Bấm ▶ để xem. Đóng cửa sổ này thì video tự dừng.</div></div>';document.body.appendChild(tvOv);
  var v=tvOv.querySelector('video'),nt=tvOv.querySelector('.tv-note');v.src=TVSRC;v.addEventListener('error',function(){nt.textContent='Không tải được video. Em thử tải lại trang nhé.';});
  var close=function(){try{v.pause();}catch(_){}tvOv.hidden=true;if(window.I8_SND)I8_SND.duck(false);try{stage.focus({preventScroll:true});}catch(_){}};
  tvOv.addEventListener('click',function(e){if(e.target===tvOv)close();});tvOv.querySelector('.tv-x').onclick=close;
  document.addEventListener('keydown',function(e){if(!tvOv.hidden&&e.key==='Escape')close();});}
 try{stage.blur();}catch(_){}tvOv.hidden=false;var v2=tvOv.querySelector('video');try{var pr=v2.play();if(pr&&pr.catch)pr.catch(function(){});}catch(_){}try{tvOv.querySelector('.tv-x').focus();}catch(_){}}
function overCab(lx,ly){var Y=ACB.y1,tx=(lx-OX)/16+Y,z=OY+(tx+Y)*8-ly;return tx>=ACB.x0&&tx<=ACB.x1&&z>=0&&z<=ACB.zt+14;}
function prevRange(){return weekRange(dispWeek());}
function prevRangeOld(){var d=new Date(),k=(d.getDay()+6)%7,a=new Date(d.getFullYear(),d.getMonth(),d.getDate()-k-7),e=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6);function f(x){return p2(x.getDate())+'/'+p2(x.getMonth()+1);}return f(a)+' – '+f(e);}
function isTch(n){n=String(n||'').trim().toLowerCase();return !!n&&(LEG_NAMES.indexOf(n)>=0||/^th[ầa]y(\s|$)/.test(n));}var WK0=new Date(2026,10,16).getTime(),WKDOCS={},WKMINE=null,WKLOAD=0,WKBEST=null,WKSUB=0;
function clsWeek(d){d=d||new Date();var m=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)).getTime();return Math.floor(Math.round((m-WK0)/864e5)/7)+1;}
function dispWeek(){var n=clsWeek();return n<=3?Math.max(1,Math.min(n,2)):n-1;}
function weekRange(n){var a=new Date(2026,10,16+(n-1)*7),e=new Date(2026,10,16+(n-1)*7+6);function f(x){return p2(x.getDate())+'/'+p2(x.getMonth()+1);}return f(a)+' – '+f(e);}
function wkDb(){return window.CLS_AUTH&&CLS_AUTH.db||null;}
function wkRef(id){var db=wkDb();if(!db)return null;try{return db.doc?db.doc('wk/'+id):db.collection('wk').doc(id);}catch(e){return null;}}
function wkBest(){try{var k='w'+dispWeek(),best=null;Object.keys(WKDOCS).forEach(function(id){var d=WKDOCS[id],v=d&&d[k];if(!v||!d.look||!(v.sec>0)||isTch(d.name))return;var xp=v.xp||0;if(!best||v.sec>best.sec||(v.sec===best.sec&&xp>best.xp))best={id:id,name:d.name,sec:v.sec,xp:xp,lv:d.lv||0,rw:d.look};});
 if(best){var L=idxLook(best.rw.raw);L.ou=best.rw.ou|0;L.hc=best.rw.hc|0;best.look=L;}WKBEST=best;}catch(e){WKBEST=null;}}
function wkSelf(){try{var m=chars[meId],RL=window.I8_ROOMLIST?I8_ROOMLIST():[],sec=0,xp=0,lv=0,xs=window.I8_XPSTAT&&I8_XPSTAT.get();(RL||[]).forEach(function(r){if(r.mine)sec=+r.w||0;});if(xs&&xs.loaded){xp=xs.w|0;lv=xs.lv|0;}return{m:m,sec:sec,xp:xp,lv:lv,ok:!!(xs&&xs.loaded)};}catch(e){return null;}}
function wkPush(){var id=window.CLS_AUTH&&CLS_AUTH.myId,ref=id&&wkRef(id),s=wkSelf();if(!ref||!s||!s.ok||!s.m||!s.m.look||!s.m.look.raw)return;
 if(WKMINE===null){if(WKLOAD)return;WKLOAD=1;try{ref.get().then(function(sn){var ex=typeof sn.exists==='function'?sn.exists():sn.exists;WKMINE=(ex&&sn.data())||{};}).catch(function(){WKLOAD=0;});}catch(e){WKLOAD=0;}return;}
 var k='w'+clsWeek(),cur=WKMINE,old=cur[k]||{sec:0,xp:0},sec=Math.max(old.sec||0,s.sec),xp=Math.max(old.xp||0,s.xp);if(old.sec===sec&&old.xp===xp&&cur.name===s.m.name&&cur.look&&cur.look.raw.join()===s.m.look.raw.join()&&(cur.look.ou|0)===(s.m.look.ou|0))return;
 var d={};for(var q in cur)d[q]=cur[q];d.name=s.m.name;d.look={raw:s.m.look.raw.slice(),ou:s.m.look.ou|0,hc:s.m.look.hc|0};d.lv=s.lv||cur.lv||0;d[k]={sec:sec,xp:xp};WKMINE=d;
 try{var r=ref.set(d);if(r&&r.catch)r.catch(function(){});}catch(e){}}
function wkSub(){if(WKSUB)return;var db=wkDb();if(!db)return;WKSUB=1;try{db.collection('wk').onSnapshot(function(qs){var o={},arr=qs.docs||[];if(!qs.docs&&qs.forEach)qs.forEach(function(d){arr.push(d);});arr.forEach(function(d){o[d.id]=d.data();});WKDOCS=o;wkBest();},function(){WKSUB=0;});}catch(e){WKSUB=0;}}
var WKL={t:0,v:null},WKS={k:'',v:null};
function wkLive(){try{var RL=window.I8_ROOMLIST?I8_ROOMLIST():[],best=null;(RL||[]).forEach(function(r){var s=+r.w||0;if(s<=0)return;var o=chars[r.id]||null,L=(o&&o.look)||r.look;if(!L||!L.raw)return;if(r.own||isTch(r.name||(o&&o.name)))return;if(!best||s>best.sec)best={id:r.id,name:r.name||(o&&o.name)||'',sec:s,xp:0,lv:0,look:L};});return best;}catch(e){return null;}}
function wkTick(){if(document.hidden)return;var b=wkLive();if(!b)return;try{var k='i8wkbest'+clsWeek(),o=JSON.parse(localStorage.getItem(k)||'null');if(!o||b.sec>=o.sec||o.id===b.id)localStorage.setItem(k,JSON.stringify({id:b.id,name:b.name,sec:b.sec,look:{raw:b.look.raw,ou:b.look.ou|0,hc:b.look.hc|0}}));}catch(e){}}
setInterval(wkTick,45000);setTimeout(wkTick,6000);
function achData(){try{var n=clsWeek(),d=dispWeek(),t=Date.now();if(Date.now()-(window.__wkSubT||0)>60000){window.__wkSubT=Date.now();try{wkSub();}catch(e){}}if(d===n){if(t-WKL.t>1500){WKL.t=t;WKL.v=wkLive();}var lv0=WKL.v,db0=WKBEST;if(lv0&&(!db0||lv0.sec>=db0.sec))return lv0;if(db0)return db0;}else if(WKBEST)return WKBEST;
 var raw=localStorage.getItem('i8wkbest'+d);if(!raw)return null;if(WKS.k===raw)return WKS.v;var o=JSON.parse(raw);if(!o||!o.look||!o.look.raw)return null;var L=idxLook(o.look.raw);L.ou=o.look.ou|0;L.hc=o.look.hc|0;WKS.k=raw;WKS.v={id:o.id,name:o.name,sec:o.sec,xp:0,lv:0,look:L};return WKS.v;}catch(e){return null;}}
function achDyn(){var B=ACB,p0=fpos(B.y1,B.s0,0,B.sz1),W7=achData();g.save();g.translate(p0[0],p0[1]);g.transform(1,.5,0,1,0,0);g.imageSmoothingEnabled=false;g.textBaseline='alphabetic';
 if(W7&&W7.look){try{var sp=sprFor(W7.look,'se','idle',0,0);g.drawImage(sp.cv,6,11,18,25);}catch(e){}}
 var nm=W7?String(W7.name||''):'Chưa có dữ liệu',mx=ACS2.W-3-31-6,fs=9;g.font='bold '+fs+'px Tahoma,sans-serif';while(fs>5&&g.measureText(nm).width>mx){fs-=.5;g.font='bold '+fs+'px Tahoma,sans-serif';}g.textAlign='center';g.fillStyle='#fff1c4';g.fillText(nm,(31+ACS2.W-3)/2,19);g.fillStyle='#f3cf6b';
 g.textAlign='center';g.font='bold 10px monospace';g.fillText(W7?(Math.round((+W7.sec||0)/360)/10)+' h':'--',(52+ACS2.W-4)/2,35);
 g.restore();}
function wkRange(){var d=new Date(),k=(d.getDay()+6)%7,a=new Date(d.getFullYear(),d.getMonth(),d.getDate()-k),e=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6);function f(x){return p2(x.getDate())+'/'+p2(x.getMonth()+1);}return f(a)+' – '+f(e);}
var achOv=null;
function openAch(){if(window.I8_SND)try{I8_SND.sfx('click');}catch(e){}
 if(!achOv){var cs=document.createElement('style');cs.textContent='.ach-box{max-width:440px}.ach-in{padding:14px 16px 18px;background:#1b2550;color:#fff;border:3px solid #e7c35a;border-radius:6px;margin:10px}.ach-h{text-align:center;color:#f3cf6b;font-size:18px;font-weight:700;letter-spacing:.5px}.ach-d{text-align:center;color:#c9d2f0;font-size:13px;margin:2px 0 12px}.ach-g{display:flex;gap:14px;align-items:stretch}.ach-me{flex:0 0 108px;display:flex;flex-direction:column;align-items:center;gap:4px}.ach-av{width:100px;height:112px;background:#3b5ba8;border:2px solid #e7c35a;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.ach-av canvas{width:76px;height:auto;image-rendering:pixelated;margin-bottom:4px}.ach-nm{font-size:16px;text-align:center}.ach-lv{color:#f3cf6b;font-size:12px}.ach-st{flex:1;display:flex;flex-direction:column;gap:10px}.ach-k{flex:1;background:#26346a;border:1.5px solid #e7c35a;border-radius:4px;padding:8px 12px;display:flex;flex-direction:column;justify-content:center;gap:2px}.ach-k span{color:#c9d2f0;font-size:12px}.ach-k b{color:#f3cf6b;font-size:24px;font-family:ui-monospace,Menlo,monospace}';document.head.appendChild(cs);
  achOv=document.createElement('div');achOv.className='tv-ov';achOv.hidden=true;achOv.innerHTML='<div class="tv-box ach-box" role="dialog" aria-label="Weekly achievement"><div class="tv-bar"><span>🏆 Weekly Achievement</span><button type="button" class="tv-x" aria-label="Đóng">✕</button></div><div class="ach-in"><div class="ach-h">WEEKLY ACHIEVEMENT</div><div class="ach-d"></div><div class="ach-g"><div class="ach-me"><div class="ach-av"></div><b class="ach-nm" data-ugc="1"></b><span class="ach-lv"></span></div><div class="ach-st"><div class="ach-k"><span>⏱ Study time</span><b class="ach-t"></b></div><div class="ach-k"><span>⚡ Total XP</span><b class="ach-x"></b></div></div></div></div></div>';document.body.appendChild(achOv);
  var close=function(){achOv.hidden=true;try{stage.focus({preventScroll:true});}catch(_){}};achOv.addEventListener('click',function(e){if(e.target===achOv)close();});achOv.querySelector('.tv-x').onclick=close;document.addEventListener('keydown',function(e){if(!achOv.hidden&&e.key==='Escape')close();});}
 var me=chars[meId],q=function(s){return achOv.querySelector(s);};
 var W7=achData();q('.ach-d').textContent='Vinh danh tuần '+prevRange()+(W7?'':' · chưa có dữ liệu');
 var av=q('.ach-av');av.textContent='';if(W7&&W7.look){try{var sp=sprFor(W7.look,'se','idle',0,0),c=document.createElement('canvas');c.width=sp.cv.width;c.height=sp.cv.height;c.getContext('2d').drawImage(sp.cv,0,0);av.appendChild(c);}catch(_){}}
 q('.ach-nm').textContent=W7?String(W7.name||''):'—';
 var w=0,xp=0,lv=0;try{var RL=window.I8_ROOMLIST?I8_ROOMLIST():[];(RL||[]).forEach(function(r){if(r.mine)w=+r.w||0;});}catch(_){}
 try{var XS=window.I8_XPSTAT&&I8_XPSTAT.get();if(XS&&XS.loaded){xp=XS.w|0;lv=XS.lv|0;}}catch(_){}
 q('.ach-t').textContent=W7?(Math.round((+W7.sec||0)/360)/10)+' h':'--';var kx=q('.ach-x').parentNode;if(kx)kx.style.display='none';q('.ach-lv').textContent=W7&&W7.lv?'Level '+W7.lv:'';
 try{stage.blur();}catch(_){}achOv.hidden=false;try{q('.tv-x').focus();}catch(_){}}
function overTV(lx,ly){return TVX&&lx>=TVX-17&&lx<=TVX+17&&ly>=TVY-10&&ly<=TVY+10;}
stage.addEventListener('pointermove',function(e){var L=toLogical(e),o=overTV(L[0],L[1]),sz=overStage(L[0],L[1]),cb2=curMap!=='hall'&&overCab(L[0],L[1]);stage.style.cursor=(o||sz||cb2)?'pointer':'';stage.title=cb2?'🏆 Bấm để xem vinh danh tuần trước':o?'📺 Bấm để xem video':(sz==='board'?'📅 Bấm để điểm danh':(sz==='pod'?(onPod(chars[meId])?'👗 Bấm để thử trang phục':'⭐ Bấm để bước lên bục'):'👗 Bấm để thử trang phục'));});
stage.addEventListener('pointerdown',function(e){if(e.target.closest('.rmi-menu')||e.target===sitBtn)return;try{stage.focus({preventScroll:true});}catch(_){}menu.style.display='none';
 var L=toLogical(e),lx=L[0],ly=L[1],r=L[2],me=chars[meId];if(curMap==='hall'){hallClick(lx,ly,me);return;}if(me&&hitLoungeDoor(lx,ly)){if(nearDoor(me))useDoor();else{me.manual=true;standUp(me);sendTo(me,DOORP[0]+.4,DOORP[1]);me.goDoor=1;}return;}if(overTV(lx,ly)){openTV();return;}if(overCab(lx,ly)){openAch();return;}var sz0=overStage(lx,ly);if(sz0){if(sz0==='pod'){if(me&&!onPod(me)){var oc=podOther();if(oc){me.say='Bục đang có '+oc.name+' đứng, chờ chút nhé!';me.sayT=110;return;}me.manual=true;standUp(me);sendTo(me,STG.cx,STG.cy);}else openStage('pod');}else openStage(sz0==='bnr'?'pod':sz0);return;}var o=pickChar(lx,ly);
 if(!o&&me&&(me.look.ou|0)===43){var hx1=px(me),hy1=py(me),hsx=PX(hx1,hy1),hsy=PY(hx1,hy1,0);if(Math.abs(lx-hsx)<=22&&ly>=hsy-66&&ly<=hsy+3){hkSkill(me);return;}}if(!o&&me&&(me.look.ou|0)===45){var lx0=px(me),ly0=py(me),lsx=PX(lx0,ly0),lsy=PY(lx0,ly0,0);if(Math.abs(lx-lsx)<=12&&ly>=lsy-38&&ly<=lsy+3){lfSkill(me);return;}}if(!o&&me&&(me.look.ou|0)===44){var vx=px(me),vy=py(me),vsx=PX(vx,vy),vsy=PY(vx,vy,0);if(Math.abs(lx-vsx)<=12&&ly>=vsy-38&&ly<=vsy+3){vkSkill(me);return;}}if(!o&&me&&(me.look.ou|0)===42){var mx=px(me),my=py(me),msx=PX(mx,my),msy=PY(mx,my,0);if(Math.abs(lx-msx)<=10&&ly>=msy-36&&ly<=msy+3){srSkill(me);return;}}
 if(o){openMenu(o,((PX(px(o),py(o))+10)/W)*r.width,((PY(px(o),py(o),0)-30)/H)*r.height);return;}
 if(!me)return;
 var best=null,bd=15;SEATS.forEach(function(s){var d=Math.hypot(PX(s.cx,s.cy)-lx,PY(s.cx,s.cy,10)-ly);if((!s.who||s.who===me)&&d<bd){bd=d;best=s;}});
 if(best){if(best.who===me)return;me.manual=true;standUp(me);sendTo(me,best.ax,best.ay,best);return;}
 var t=toTile(lx,ly,0),f=nearestFreePoint(t[0],t[1]);if(f&&t[0]>0&&t[1]>0&&t[0]<N&&t[1]<M){me.manual=true;standUp(me);sendTo(me,f[0],f[1]);}});
var KM={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right',W:'up',S:'down',A:'left',D:'right'};
stage.addEventListener('keydown',function(e){if((e.key==='q'||e.key==='Q')&&!e.ctrlKey&&!e.metaKey&&!e.altKey){var qm=chars[meId];if(qm&&(qm.look.ou|0)===41){e.preventDefault();tnSkill(qm);return;}if(qm&&(qm.look.ou|0)===43){e.preventDefault();hkSkill(qm);return;}if(qm&&(qm.look.ou|0)===42){e.preventDefault();srSkill(qm);return;}if(qm&&(qm.look.ou|0)===44){e.preventDefault();vkSkill(qm);return;}if(qm&&(qm.look.ou|0)===45){e.preventDefault();lfSkill(qm);return;}}var k=KM[e.key];if(k){keys[k]=true;menu.style.display='none';e.preventDefault();return;}
 if(e.key==='e'||e.key==='E'||e.key===' '){e.preventDefault();var me=chars[meId];if(!me)return;if(nearDoor(me)&&!me.sitting&&me.sitT===0){useDoor();return;}if(curMap==='hall')return;me.manual=true;if(me.sitting||me.sitT>0&&me.cur){standUp(me);}else{var s=nearestSeat(me,2.6);if(s)sendTo(me,s.ax,s.ay,s);}}});
stage.addEventListener('keyup',function(e){var k=KM[e.key];if(k)keys[k]=false;});
stage.addEventListener('blur',function(){keys.up=keys.down=keys.left=keys.right=false;});
sitBtn.addEventListener('click',function(){if(hooks.onSit)hooks.onSit();});
/* buổi trong ngày */
var phb=container.querySelector('[data-k=ph]');phb.innerHTML='<span class="rmi-lbl">Thời gian:</span>';
[['auto','Tự động'],['morning','Sáng'],['afternoon','Chiều'],['evening','Tối'],['night','Đêm']].forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a[1];b.setAttribute('data-p',a[0]);b.onclick=function(){mode=a[0];refreshPh();};phb.appendChild(b);});
function refreshPh(){cur=mode==='auto'?autoPhase():mode;Array.prototype.forEach.call(phb.querySelectorAll('button'),function(b){b.className=b.getAttribute('data-p')===mode?'on':'';});}
setInterval(function(){if(mode==='auto'){var n=autoPhase();if(n!==cur)refreshPh();}},30000);refreshPh();
/* tuỳ biến nhân vật */
var LOOKKEY='i8-rm3-look',savedLook=null;try{var sl0=JSON.parse(localStorage.getItem(LOOKKEY));if(sl0&&sl0.length===7)savedLook=idxLook(sl0);}catch(e){}
var cb=container.querySelector('[data-k=cb]'),OPTS=[['Kiểu tóc',0,5],['Màu tóc',1,7],['Màu da',2,4]];
function applyLook(l){savedLook=l;try{localStorage.setItem(LOOKKEY,JSON.stringify(l.raw));}catch(e){}var me=chars[meId];if(me){me.look=l;me.lkKey=l.raw.join('');}if(hooks.onLook)hooks.onLook(l.raw.slice());}
OPTS.forEach(function(op){var b=document.createElement('button');b.type='button';b.textContent=op[0];b.onclick=function(){var me=chars[meId],base=(me&&me.look)||savedLook||lookFor('x'),r=base.raw.slice();r[op[1]]=(r[op[1]]+1)%op[2];applyLook(idxLook(r));};cb.appendChild(b);});
var rb=document.createElement('button');rb.type='button';rb.textContent='Ngẫu nhiên';rb.onclick=function(){var me=chars[meId],base=(me&&me.look)||savedLook||lookFor('x'),r=base.raw.slice();OPTS.forEach(function(op){r[op[1]]=Math.floor(Math.random()*op[2]);});applyLook(idxLook(r));};cb.appendChild(rb);
/* đồng bộ danh sách người trong phòng (do đồng hồ/cơ sở dữ liệu của trang quyết định) */
var hasMine=false;
var anim=true;try{anim=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)&&localStorage.getItem('i8-quest-noanim')!=='1';}catch(_){}
var cnt=document.createElement('span');cnt.className='rmi-cnt';var barEl=container.querySelector('.rmi-bar')||container;
var sbtn=document.createElement('button'),mbtn=document.createElement('button');[sbtn,mbtn].forEach(function(b){b.type='button';barEl.appendChild(b);});
var vwrap=document.createElement('label'),vr=document.createElement('input');vwrap.className='rmi-vol';vwrap.appendChild(document.createTextNode('Âm lượng nhạc '));vr.type='range';vr.min='0';vr.max='100';vr.step='5';vr.setAttribute('aria-label','Âm lượng nhạc nền');vwrap.appendChild(vr);barEl.appendChild(vwrap);
var tvb=document.createElement('button');tvb.type='button';tvb.textContent='📺 Xem TV';tvb.title='Mở video của lớp';tvb.onclick=openTV;barEl.appendChild(tvb);var ptb=document.createElement('button');ptb.type='button';ptb.textContent='🐾 Thú cưng';ptb.title='Chọn thú cưng đi theo em';ptb.onclick=function(){openStage('pet');};barEl.appendChild(ptb);
vr.oninput=function(){if(window.I8_SND)I8_SND.set('vol',vr.value/100);};
function sndUi(){var p=window.I8_SND?I8_SND.prefs():{sfx:0,music:0};sbtn.textContent=p.sfx?'🔊 Âm thanh':'🔇 Âm thanh';sbtn.classList.toggle('on',!!p.sfx);sbtn.setAttribute('aria-pressed',String(!!p.sfx));sbtn.title='Bật/tắt tiếng bước chân và hiệu ứng';mbtn.textContent=p.music?'🎵 Nhạc nền':'🎵 Nhạc nền (tắt)';mbtn.classList.toggle('on',!!p.music);mbtn.setAttribute('aria-pressed',String(!!p.music));mbtn.title='Bật/tắt nhạc nền';if(p.vol!==undefined&&document.activeElement!==vr)vr.value=Math.round(p.vol*100);vwrap.style.opacity=p.music?1:.45;}
sbtn.onclick=function(){if(window.I8_SND){I8_SND.set('sfx',!I8_SND.prefs().sfx);if(I8_SND.prefs().sfx)I8_SND.sfx('click');}};mbtn.onclick=function(){if(window.I8_SND)I8_SND.set('music',!I8_SND.prefs().music);};
window.addEventListener('i8:sound',sndUi);sndUi();barEl.appendChild(cnt);
function remoteDrive(o){var rp=o.rp;if(!rp)return false;
 if(rp.sx>=0&&SEATS[rp.sx]){var st=SEATS[rp.sx];if(o.seat!==st&&!o.sitting||o.seat!==st){if(!st.who||st.who===o){standUp(o);sendTo(o,st.ax,st.ay,st);}else if(!o.wp.length&&Math.hypot(rp.x-o.x,rp.y-o.y)>.3){standUp(o);sendTo(o,rp.x,rp.y);}}return true;}
 if(o.seat||o.sitting)standUp(o);
 var dd=Math.hypot(rp.x-o.x,rp.y-o.y);
 if(dd>4){o.x=rp.x;o.y=rp.y;o.wp=[];o.sitT=0;o.cur=null;}
 else if(dd>.12){var le=o.wp.length?o.wp[o.wp.length-1]:null;if(!le||Math.hypot(le[0]-rp.x,le[1]-rp.y)>.15){var pa=findPath(o,rp.x,rp.y);o.wp=pa||[[rp.x,rp.y]];}}
 else if(!o.wp.length&&o.v<.01)o.dir=rp.d;
 return true;}
var lastPosSig='';
function sendPos(){var m=chars[meId];if(!m||!hooks.onPos)return;var sx=(m.sitting||m.sitT>0)&&(m.cur||m.seat)?SEATS.indexOf(m.cur||m.seat):-1,x=Math.round(m.x*100)/100,y=Math.round(m.y*100)/100,sg=sx+'|'+x+'|'+y+'|'+m.dir+'|'+curMap;if(sg===lastPosSig)return;lastPosSig=sg;hooks.onPos({x:x,y:y,d:m.dir,sx:sx,mp:curMap});}
function hitLoungeDoor(lx,ly){var v=(OX-lx)/16,z=OY+v*8-ly;return v>=10.6&&v<=12.7&&z>=0&&z<=66;}
function hallClick(lx,ly,me){var h=hallPick(lx,ly),o=pickChar(lx,ly);
 if(o){if(window.I8_HALL)I8_HALL.open('profile',o.id);return;}
 if(h){if(h.id==='door'){if(me&&nearDoor(me))useDoor();else if(me){me.manual=true;standUp(me);sendTo(me,HALL.spawn[0]+.3,HALL.spawn[1]);me.goDoor=1;}return;}
  if(h.id==='board'&&h.y>=2.4&&h.y<=9.8){var ti=Math.floor((h.x-(h.w-62))/20);if(ti>=0&&ti<3){HALL.period=['week','month','all'][ti];HALL.dataT=0;return;}}
  if(window.I8_HALL){I8_HALL.open(h.id==='cab'?'cabinet':h.id==='me'?'me':h.id==='wall'?'wall':h.id==='board'?'board':'trophy',h.id==='board'?HALL.period:null);}return;}
 if(!me)return;var t=toTile(lx,ly,0),f=nearestFreePoint(t[0],t[1]);if(f&&t[0]>0&&t[1]>0&&t[0]<N&&t[1]<M){me.manual=true;me.goDoor=0;standUp(me);sendTo(me,f[0],f[1]);}}
function syncList(arr){var seen={};hasMine=false;arr=arr.filter(function(p){return p.mine||p.status!=='off';});
 arr.forEach(function(p){seen[p.id]=1;var o=chars[p.id],isNew=!o;
  if(isNew){var lk=(p.lk&&p.lk.length===7)?idxLook(p.lk):lookFor(String(p.name||p.id));if(p.mine&&savedLook)lk=savedLook;o=chars[p.id]=mkc(p.id,p.name||'Bạn học',lk,2.6,12.2);o.isNew=true;all.push(o);}
  else if(!p.mine&&p.lk&&p.lk.length===7){var key=p.lk.join('');if(key!==o.lkKey)o.look=idxLook(p.lk);}
  if(p.lk&&p.lk.length===7)o.lkKey=p.lk.join('');
  o.act=p.act||'';o.look.ou=Math.max(0,Math.min(45,p.ou|0));o.look.heart=(o.look.ou===40&&((p.mine&&window.CLS_AUTH&&window.CLS_AUTH.isOwner)||/^th[ầa]y\s+long/i.test(String(p.name||o.name||''))))?1:0;o.look.leg=(o.look.ou===39||o.look.heart)?1:0;if(o.look.leg||o.look.ou===40)o.look.ou=0;o.look.hc=Math.max(0,Math.min(7,p.hc|0));o.pt=Math.max(0,Math.min(PETS.length,p.pt|0));if(!p.mine&&p.pos&&p.pos.t){if(!o.rp||o.rp.t!==p.pos.t)o.rp={x:p.pos.x,y:p.pos.y,d:p.pos.d,sx:p.pos.sx,t:p.pos.t};}if(!p.mine&&p.pos)o.mp=p.pos.mp==='hall'?'hall':'lounge';else if(!p.mine)o.rp=null;o.name=p.name||o.name;o.rem=p.rem;o.paused=!!p.paused;o.mine=!!p.mine;if(p.mine){meId=p.id;hasMine=true;}
  var prev=o.status;o.status=p.status;if(!isNew&&prev!==o.status)o.manual=false;
  var em=p.em;if(em&&em.t>o.emSeen){var first=!o.emSeen&&isNew;o.emSeen=em.t;if(!p.mine&&em.tx==='🎧 LOFI'){if(Date.now()-em.t<6000&&(o.look.ou|0)===45&&!first){var S5=lfState(o);if(tick-S5.cd>=150){S5.cd=tick;lfPlay(o);}}}else if(!p.mine&&em.tx==='⚔ VIKING 9'){if(Date.now()-em.t<6000&&(o.look.ou|0)===44&&!first){var S4=vkState(o);if(tick-S4.cd>=150){S4.cd=tick;vkPlay(o);}}}else if(!p.mine&&em.tx==='⚽ SIUUU'){if(Date.now()-em.t<6000&&(o.look.ou|0)===42&&!first){var S2=srState(o);if(tick-S2.cd>=150){S2.cd=tick;srPlay(o);}}}else if(!p.mine&&/^🌟 HOC BA/.test(em.tx||'')){if(Date.now()-em.t<8000&&(o.look.ou|0)===43&&!first){var S3=hkState(o);if(tick-S3.cd>=150){S3.cd=tick;hkPlay(o,parseInt((em.tx||'').slice(-1),10)||0);}}}else if(!p.mine&&Date.now()-em.t<20000){var tx0=ALLOW.indexOf(em.tx||'')<0?'':(em.tx||'');o.say=tx0;if(tx0==='🎉 Xong rồi!')o.cel=90;if(window.I8_SND&&em.to===meId&&tx0)I8_SND.sfx('ping');o.sayT=100;if(em.w)o.wave=70;var tg=chars[em.to];if(tg)face(o,tg);}}});
 for(var id in chars)if(!seen[id]){var gone=chars[id];if(gone.seat&&gone.seat.who===gone)gone.seat.who=null;all.splice(all.indexOf(gone),1);delete chars[id];if(meId===id)meId=null;}
 arr.forEach(function(p){var o=chars[p.id];
  if(o.status==='focus'){if(o.seat&&o.seat.desk<0&&!o.manual)standUp(o);if(!o.seat&&!o.manual){var s=freeSeat();if(s){o.seat=s;s.who=o;}}}
  else if(o.seat&&!o.manual){standUp(o);}
  if(o.isNew){o.isNew=false;o.idle=30+Math.floor(Math.random()*100);
   if(o.mine){var sp0=spawnSpot(o,false);o.x=sp0[0];o.y=sp0[1];o.dir=['se','sw','ne','nw'][Math.floor(Math.random()*4)];}
   else if(o.seat){o.x=o.seat.ax;o.y=o.seat.ay;o.sitting=true;o.cur=o.seat;o.sitT=1;o.dir='sw';}
   else if(o.rp){o.x=o.rp.x;o.y=o.rp.y;o.dir=o.rp.d||'se';}
   else{var sp=spawnSpot(o,true);o.x=sp[0];o.y=sp[1];}}});
 sitBtn.style.display=hasMine?'none':'block';
 var nf=0,nb=0;all.forEach(function(c){if(c.status==='focus')nf++;else if(c.status==='break')nb++;});cnt.textContent='📖 '+nf+' đang học · ☕ '+nb+' nghỉ';}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(sizeCanvases).observe(stage);
sizeCanvases();requestAnimationFrame(frame);
function thumb(ou,k,hc){var m=chars[meId],L0=(m&&m.look)||lookFor('thumb'),L=idxLook(L0.raw);L.ou=ou;L.hc=hc|0;var sp=sprFor(L,'se','idle',0,0),c=document.createElement('canvas');k=k||3;c.width=46*k;c.height=50*k;var x=c.getContext('2d');x.imageSmoothingEnabled=false;var ox=Math.round((46-sp.cv.width)/2)*k;
 var GCOL={5:'140,190,255',6:'255,214,102',8:'255,90,30',9:'255,170,40',10:'150,215,255',11:'190,110,255',12:'255,90,200',13:'255,60,60',14:'200,140,80',15:'200,230,255',16:'60,220,120',17:'150,220,255',18:'200,200,225',19:'170,110,80',20:'255,190,80',21:'90,230,110',22:'210,130,70',23:'245,240,225',24:'235,170,90',25:'255,90,60',26:'230,170,100',27:'255,150,185',28:'255,200,40',29:'150,230,255',30:'255,50,210',31:'190,90,255',32:'110,120,255'};
 if(GCOL[ou]){var gs=glowSpr(18,GCOL[ou]),gw=ou>=8?44:36;x.globalCompositeOperation='lighter';x.drawImage(gs,Math.round((46-gw)/2)*k,(ou>=8?4:8)*k,gw*k,gw*k);x.drawImage(gs,Math.round((46-gw)/2)*k,(ou>=8?4:8)*k,gw*k,gw*k);x.globalCompositeOperation='source-over';}
 if(ou===3){x.globalCompositeOperation='lighter';x.globalAlpha=.6;x.drawImage(glowSpr(19,'150,200,255'),(23-19)*k,(26-19)*k,38*k,38*k);x.globalAlpha=1;x.globalCompositeOperation='source-over';}
 var sw0=sp.cv.width,sh0=sp.cv.height,sc0=Math.min(46/sw0,50/sh0);x.drawImage(sp.cv,Math.round((46-sw0*sc0)/2*k),Math.round((50-sh0*sc0)*k),Math.round(sw0*sc0*k),Math.round(sh0*sc0*k));return c;}
function thumbLook(raw,ou,hc,k){var L=idxLook(raw&&raw.length===7?raw:lookFor('x').raw);L.ou=ou|0;L.hc=hc|0;var sp=sprFor(L,'se','idle',0,0),c=document.createElement('canvas');k=k||2;c.width=46*k;c.height=50*k;var x=c.getContext('2d');x.imageSmoothingEnabled=false;var sc=Math.min(46/sp.cv.width,50/sp.cv.height);x.drawImage(sp.cv,Math.round((46-sp.cv.width*sc)/2*k),Math.round((50-sp.cv.height*sc)*k),Math.round(sp.cv.width*sc*k),Math.round(sp.cv.height*sc*k));return c;}
function petThumb(id,k){var sp=sprPet(id,'se',0),c=document.createElement('canvas');k=k||2;c.width=96*k;c.height=84*k;var x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(sp.cv,(48-sp.ax)*k,(80-sp.ay)*k,sp.cv.width*k,sp.cv.height*k);return c;}
function celebrate(){var m=chars[meId];if(!m)return;if(window.I8_SND)I8_SND.sfx('cheer');m.cel=90;m.say='🎉 Xong rồi!';m.sayT=100;if(hooks.onEmote)hooks.onEmote('','🎉 Xong rồi!',1);}
function sitNear(id){var m=chars[meId],f=chars[id];if(!m||!f)return false;var fd=(f.seat||f.cur||{}).desk;var c=SEATS.filter(function(s){return !s.who||s.who===m;});var pk=c.filter(function(s){return s.desk===fd;})[0]||c[0];if(!pk)return false;if(m.seat&&m.seat.who===m)m.seat.who=null;m.seat=pk;pk.who=m;m.manual=false;return true;}
return{update:syncList,hallRank:function(per){return hallRank(per);},curMap:function(){return curMap;},thumbLook:thumbLook,hasMine:function(){return !!chars[meId];},thumb:thumb,petThumb:petThumb,setPreview:setPrev,celebrate:celebrate,sitNear:sitNear,look:function(){var me=chars[meId];return (me&&me.look.raw.slice())||(savedLook&&savedLook.raw.slice())||null;},destroy:function(){running=false;},
 _t:{sprPet:sprPet,PETS:PETS,chars:chars,all:all,SEATS:SEATS,isFree:isFree,PX:PX,PY:PY,toTile:toTile,keys:keys,tick:function(){return tick;},me:function(){return chars[meId];}}};

  }
  window.I8_ISO = {
    mount: function(container, hooks){ if(inst) return inst; hk = hooks || {}; inst = boot(container, hk); if(pending) inst.update(pending); return inst; },
    update: function(arr){ pending = arr; if(inst) inst.update(arr); },
    look: function(){ return inst ? inst.look() : null; },
    thumbLook: function(raw, ou, hc, k){ return inst && inst.thumbLook ? inst.thumbLook(raw, ou, hc, k) : null; },
    hallRank: function(per){ return inst && inst.hallRank ? inst.hallRank(per) : []; },
    curMap: function(){ return inst && inst.curMap ? inst.curMap() : 'lounge'; },
    hasMine: function(){ return inst && inst.hasMine ? inst.hasMine() : false; },
    petThumb: function(id, k){ return inst && inst.petThumb ? inst.petThumb(id, k) : null; },
    thumb: function(ou, k, hc){ return inst && inst.thumb ? inst.thumb(ou, k, hc) : null; },
    celebrate: function(){ if(inst && inst.celebrate) inst.celebrate(); },
    sitNear: function(id){ return !!(inst && inst.sitNear && inst.sitNear(id)); },
    ready: function(){ return !!inst; },
    _t: function(){ return inst && inst._t; }
  };
})();
