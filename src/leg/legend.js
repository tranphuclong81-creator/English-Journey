/* ===== LEGENDARY IELTS CHAMPION: sprite sư tử trắng có cánh + kỵ sĩ (cache theo hướng/tư thế/khung) ===== */
var LEGP={W:'#fffdf6',C:'#efe3c8',C2:'#c9b68c',G:'#f0c84a',G2:'#b8892a',GL:'#fff1c4',R:'#c8323a',R2:'#7a1620',RH:'#e0555c',K:'#15121c',J:'#e5434d',B:'#3d8bff',E:'#2fd27a',PK:'#e0868a'};
var LEGTITLE=null;
function legTitle(){if(LEGTITLE)return LEGTITLE;var W=76,H=12,c=document.createElement('canvas');c.width=W;c.height=H;var q=c.getContext('2d');
 var t=document.createElement('canvas');t.width=W;t.height=H;var tq=t.getContext('2d');tq.font='bold 8px Tahoma,Arial,sans-serif';tq.textBaseline='middle';tq.textAlign='center';tq.fillStyle='#fff';tq.fillText('Ch\u00faa T\u1ec3 Tri Th\u1ee9c',W/2,H/2+.5);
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
 /* khung 96x80, lật theo hướng, viền pixel 1px ở độ phân giải gốc, bảng tên danh hiệu phía trên */
 var FW=96,FH=80,fc=document.createElement('canvas');fc.width=FW;fc.height=FH;var q=fc.getContext('2d');q.imageSmoothingEnabled=false;
 var west=(dir==='sw'||dir==='nw');q.save();if(west){q.translate(FW,0);q.scale(-1,1);}q.drawImage(oc,0,-10);q.restore();
 var id=q.getImageData(0,0,FW,FH),d=id.data,out=q.createImageData(FW,FH),o=out.data;o.set(d);
 for(var y=0;y<FH;y++)for(var x=0;x<FW;x++){var p=(y*FW+x)*4;if(d[p+3]>0)continue;var nb=(x>0&&d[p-4+3]>0)||(x<FW-1&&d[p+4+3]>0)||(y>0&&d[p-FW*4+3]>0)||(y<FH-1&&d[p+FW*4+3]>0);if(nb){o[p]=36;o[p+1]=20;o[p+2]=12;o[p+3]=255;}}
 q.putImageData(out,0,0);
 q.drawImage(legTitle(),10,0);
 return {cv:fc,ax:west?FW-42:42,ay:76};}
/* hiệu ứng động (vẽ phía sau sprite, rẻ: vài ellipse + hạt) */
var LEGPAT={};
function legendFx(o,sx,sy){
 var t=tick,west=(o.dir==='sw'||o.dir==='nw'),hx=west?-1:1,walking=o.v>.01&&o.sitT===0,cel=o.cel>0?o.cel:0,gl=(.55+.2*Math.sin(t/12));
 g.globalCompositeOperation='lighter';g.globalAlpha=.55*gl+.2;g.drawImage(glowSpr(40,'255,200,70'),sx-44,sy-14,88,26);
 g.globalAlpha=.28+(cel?.35*Math.sin(cel/90*Math.PI):0);g.drawImage(glowSpr(30,'255,225,150'),sx-30+hx*8,sy-80,60,60);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 /* vòng ma thuật vàng dưới chân mount */
 for(var rr=0;rr<2;rr++){var rx=36-rr*8,ry=10-rr*2.4;g.save();g.setLineDash([5-rr,3]);g.lineDashOffset=-(t/(2+rr))*(rr?-1:1);g.strokeStyle=rr?'#ffe27a':'#f0c84a';g.lineWidth=1;g.globalAlpha=.9;g.beginPath();g.ellipse(sx,sy+1,rx,ry,0,0,7);g.stroke();g.restore();}
 g.globalAlpha=1;
 /* hào quang xoay trên đầu (nằm sau vương miện) */
 var hxp=sx+hx*2,hyp=sy-62+(walking?(Math.floor(o.fr/4)%2):0);g.save();g.strokeStyle='#ffe27a';g.lineWidth=1;g.setLineDash([4,3]);g.lineDashOffset=-t/3;g.beginPath();g.ellipse(hxp,hyp,10,3,0,0,7);g.stroke();g.setLineDash([]);g.strokeStyle='rgba(255,241,196,.8)';g.beginPath();g.ellipse(hxp,hyp,7,2,0,t/20,t/20+4);g.stroke();g.restore();
 /* hạt lấp lánh quanh nhân vật */
 for(var k=0;k<7;k++){if((Math.floor(t/7)+k)%3===0)continue;var a=t/34+k*.9,X=Math.round(sx+Math.cos(a)*(30+(k%3)*4)),Y=Math.round(sy-34+Math.sin(a)*(22+(k%2)*5));g.fillStyle='#fff';g.fillRect(X,Y,1,1);g.fillStyle=k%2?'#ffd24a':'#fff1c4';g.fillRect(X-1,Y,1,1);g.fillRect(X+1,Y,1,1);g.fillRect(X,Y-1,1,1);g.fillRect(X,Y+1,1,1);}
 /* vệt sáng + hạt khi di chuyển */
 if(walking){for(var q=0;q<8;q++){var ph=(t*1.5+q*5)%34,xx=sx-hx*(8+ph*.55),yy=sy-8+(q%4)*2-ph*.1;g.globalAlpha=Math.max(0,1-ph/34);g.fillStyle=q%2?'#fff1c4':'#f0c84a';g.fillRect(Math.round(xx),Math.round(yy),Math.max(2,6-ph/8)|0,1);g.fillStyle='#fff';g.fillRect(Math.round(xx)-2,Math.round(yy)-2+((q*3)%3),1,1);}g.globalAlpha=1;}
 /* nhận XP / đạt thành tích (khi o.cel > 0): tia sáng, chữ XP+, vòng nguyệt quế */
 if(cel){var pr=1-cel/90,fade=Math.min(1,cel/30);g.globalAlpha=Math.max(0,1-pr)*fade;
  for(var i=0;i<14;i++){var an=i*.449+.1,len=6+pr*18,s0=8+pr*6;for(var s=s0;s<s0+len*.6;s++){g.fillStyle=i%2?'#f0c84a':'#fff1c4';g.fillRect(Math.round(sx+hx*8+Math.cos(an)*s*1.2),Math.round(sy-34+Math.sin(an)*s*.9),1,1);}}
  g.globalAlpha=fade;var ty=Math.round(sy-58-pr*8),GX={X:['10001','01010','00100','01010','10001'],P:['1110','1001','1110','1000','1000'],'+':['00100','00100','11111','00100','00100']},cx2=sx+(west?-40:30),str='XP+';
  for(var c=0;c<3;c++){var gl2=GX[str[c]];for(var j=0;j<5;j++)for(var kk=0;kk<gl2[j].length;kk++)if(gl2[j][kk]==='1'){g.fillStyle='#8a5a10';g.fillRect(cx2+kk+1,ty+j+1,1,1);g.fillStyle='#fff1c4';g.fillRect(cx2+kk,ty+j,1,1);}cx2+=gl2[0].length+1;}
  var gp=Math.min(1,pr*2.2);for(var sd=0;sd<2;sd++)for(var jj=0;jj<20;jj++){if(jj/20>gp)break;var an2=1.75+jj*.14,xl=sd?sx-Math.cos(an2)*34:sx+Math.cos(an2)*34,yl=sy-30+Math.sin(an2)*26;g.fillStyle=((jj+Math.floor(t/5))%4===0)?'#fff1c4':(jj%2?'#f0c84a':'#b8892a');g.fillRect(Math.round(xl),Math.round(yl)-2,3,2);g.fillRect(Math.round(xl)+(sd?-1:1),Math.round(yl),2,2);}
  g.globalAlpha=1;}
}
