var OX=224,OY=88;function PX(tx,ty){return OX+(tx-ty)*16;}function PY(tx,ty,z){return OY+(tx+ty)*8-(z||0);}
function rgb(h){return parseInt(h.slice(1),16)|0xff000000;}function mul(c){return c;}
var PF={E:['111','100','110','100','111'],K:['101','101','110','101','101'],Y:['101','101','010','010','010'],I:['111','010','010','010','111'],M:['10001','11011','10101','10001','10001'],' ':['00','00','00','00','00']};
function pfWidth(s){var w=0;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];w+=g[0].length+(i<s.length-1?1:0);}return w;}
function pfDraw(put,u,v,s,c){var x=u;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];for(var r=0;r<5;r++)for(var q=0;q<g[r].length;q++)if(g[r][q]==='1')put(x+q,v+r,c);x+=g[0].length+1;}}
var STG={},LIGHTS=[],objs=[];function mkObj(id,a,b,c,d,z,fn){var px={s:function(){},rect:function(){}};fn(px);objs.push(id);}
var calls=0;function box(b,x0,y0,x1,y1,z0,z1,cT,cL,cR,pat){if(pat&&pat.r){for(var ty=y0;ty<y1;ty+=.05)for(var z=z0;z<z1;z++){pat.r(ty,z);}}if(pat&&pat.l)pat.l(x0,z0);calls++;}
function cyl(){}function blob(){}function fpos(Y,x0,u,z){return[PX(x0+u/16,Y),PY(x0+u/16,Y,z)-1];}
STG.R=-1;
/* ===== TỦ THÀNH TÍCH TUẦN: đặt vuông góc với tường phải (y=0), màn hình quay về phía +x; bấm vào để xem thành tích tuần ===== */
PF.W=['10001','10001','10101','11011','10001'];PF.L=['100','100','100','100','111'];PF.T=['111','010','010','010','010'];PF.X=['101','101','010','101','101'];PF.P=['110','101','110','100','100'];
var ACB={x0:7.6,x1:8.45,y0:0,y1:3.6,zt:54,s0:.3,s1:3.3,sz0:14,sz1:48};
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
mkObj('achCab',ACB.x0,ACB.y0,ACB.x1,ACB.y1,ACB.zt+16,function(b){drawAchCab(b);},{kind:'deco',pad:6});
console.log(objs,calls,ACS.W,ACS.H,ACS.a.filter(Boolean).length, STG.R); var s="";for(var v=0;v<ACS.H;v++){var l="";for(var u=0;u<ACS.W;u++){var c=ACS.a[v*ACS.W+u];l+=c==(0xfff0c84a|0)||c==rgb("#f0c84a")?"#":c==rgb("#fff1c4")?"o":c==rgb("#3b5ba8")?".":c?" ":"?";}s+=l+"\n";}console.log(s)
