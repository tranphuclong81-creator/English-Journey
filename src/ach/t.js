var OX=224,OY=88;function PX(tx,ty){return OX+(tx-ty)*16;}function PY(tx,ty,z){return OY+(tx+ty)*8-(z||0);}
function rgb(h){return parseInt(h.slice(1),16)|0xff000000;}function mul(c){return c;}
var PF={E:['111','100','110','100','111'],K:['101','101','110','101','101'],Y:['101','101','010','010','010'],I:['111','010','010','010','111'],M:['10001','11011','10101','10001','10001'],' ':['00','00','00','00','00']};
function pfWidth(s){var w=0;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];w+=g[0].length+(i<s.length-1?1:0);}return w;}
function pfDraw(put,u,v,s,c){var x=u;for(var i=0;i<s.length;i++){var g=PF[s[i]]||PF[' '];for(var r=0;r<5;r++)for(var q=0;q<g[r].length;q++)if(g[r][q]==='1')put(x+q,v+r,c);x+=g[0].length+1;}}
var STG={},LIGHTS=[],objs=[];function mkObj(id,a,b,c,d,z,fn){var px={s:function(){},rect:function(){}};fn(px);objs.push(id);}
var calls=0;function box(b,x0,y0,x1,y1,z0,z1,cT,cL,cR,pat){if(pat&&pat.r){for(var ty=y0;ty<y1;ty+=.05)for(var z=z0;z<z1;z++){pat.r(ty,z);}}if(pat&&pat.l)pat.l(x0,z0);calls++;}
function cyl(){}function blob(){}function fpos(Y,x0,u,z){return[PX(x0+u/16,Y),PY(x0+u/16,Y,z)-1];}
