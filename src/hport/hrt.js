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
return{back:back,body:body,layers:LAY};
})();
