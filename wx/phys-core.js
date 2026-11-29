/* Bộ công cụ "tương tác vật lý" cho 3 bài Writing Task 1 (thời tiết, sa mạc bóng mưa, vải tre).
   Cung cấp: vẽ SVG, tween/vòng lặp, kéo-thả (pointer), thanh trượt, giữ nút. Dùng bởi phys-weather.js, phys-rain.js, phys-bamboo.js. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg',INK='#2b2118';
function E(tag,a,p,txt){var e=document.createElementNS(NS,tag);if(a)for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);if(txt!=null)e.textContent=txt;return e;}
function G(p,a){return E('g',a,p);}
function R(p,x,y,w,h,f,r,sw){return E('rect',{x:x,y:y,width:w,height:h,fill:f,stroke:INK,'stroke-width':sw==null?2:sw,rx:r||0,'stroke-linejoin':'round'},p);}
function C(p,x,y,r,f,sw){return E('circle',{cx:x,cy:y,r:r,fill:f,stroke:sw===0?'none':INK,'stroke-width':sw==null?2:sw},p);}
function EL(p,x,y,rx,ry,f,sw){return E('ellipse',{cx:x,cy:y,rx:rx,ry:ry,fill:f,stroke:sw===0?'none':INK,'stroke-width':sw==null?2:sw},p);}
function P(p,pts,f,sw){return E('polygon',{points:pts,fill:f,stroke:sw===0?'none':INK,'stroke-width':sw==null?2:sw,'stroke-linejoin':'round'},p);}
function PA(p,d,f,sw,st){return E('path',{d:d,fill:f||'none',stroke:st||(sw===0?'none':INK),'stroke-width':sw==null?2:sw,'stroke-linejoin':'round','stroke-linecap':'round'},p);}
function L(p,x1,y1,x2,y2,c,w){return E('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:c||INK,'stroke-width':w||2,'stroke-linecap':'round'},p);}
function T(p,x,y,t,sz,anchor,cls){var e=E('text',{x:x,y:y,'class':cls||'pl','text-anchor':anchor||'middle'},p,t);if(sz)e.style.fontSize=sz+'px';return e;}
function pill(p,x,w,t,y){var g=G(p);R(g,x,y==null?4:y,w,15,INK,7.5,0);T(g,x+w/2,(y==null?4:y)+11,t,8,'middle','pp');return g;}
function lerp(a,b,k){return a+(b-a)*k;}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function ease(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;}
function easeOut(k){return 1-Math.pow(1-k,3);}
function bounce(k){var n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984375;}
function mixc(c1,c2,k){function h(c){return[1,3,5].map(function(i){return parseInt(c.substr(i,2),16);});}var a=h(c1),b=h(c2);return'rgb('+a.map(function(v,i){return Math.round(lerp(v,b[i],k));}).join(',')+')';}
function tween(ms,fn,end,ez){var t0=null,stop=false,raf;function f(now){if(stop)return;if(t0===null)t0=now;var k=Math.min(1,(now-t0)/ms);fn((ez||ease)(k),k);if(k<1)raf=requestAnimationFrame(f);else if(end)end();}raf=requestAnimationFrame(f);return function(){stop=true;cancelAnimationFrame(raf);};}
function loop(fn){var last=null,stop=false,raf;function f(now){if(stop)return;if(last===null)last=now;var dt=Math.min(.05,(now-last)/1000);last=now;fn(dt,now/1000);raf=requestAnimationFrame(f);}raf=requestAnimationFrame(f);return function(){stop=true;cancelAnimationFrame(raf);};}
function later(ms,fn){var id=setTimeout(fn,ms);return function(){clearTimeout(id);};}
function rnd(seed){var s=seed||1;return function(){s=(s*16807)%2147483647;return(s-1)/2147483646;};}

/* toạ độ con trỏ -> toạ độ SVG */
function pt(svg,ev){var p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;var m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0};}

/* kéo-thả: o.start(x,y), o.move(x,y,dx,dy), o.end(x,y). Trả về {off()} để tắt */
function drag(svg,el,o){o=o||{};el.style.cursor='grab';el.style.touchAction='none';var on=false,ox=0,oy=0,live=true,sx=0,sy=0;
 function down(ev){if(!live||(o.enabled&&!o.enabled()))return;ev.preventDefault();on=true;var p=pt(svg,ev);ox=sx=p.x;oy=sy=p.y;try{el.setPointerCapture(ev.pointerId);}catch(e){}el.style.cursor='grabbing';if(o.start)o.start(p.x,p.y);}
 function move(ev){if(!on)return;var p=pt(svg,ev);var dx=p.x-ox,dy=p.y-oy;ox=p.x;oy=p.y;if(o.move)o.move(p.x,p.y,dx,dy,p.x-sx,p.y-sy);}
 function up(ev){if(!on)return;on=false;el.style.cursor='grab';var p=pt(svg,ev);if(o.end)o.end(p.x,p.y);}
 el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 return {off:function(){live=false;el.style.cursor='default';}};}

/* giữ nút (HTML): on() lặp mỗi frame khi đang giữ; trả về cancel */
function hold(btn,onDown,onUp){var d=false;function dn(ev){ev.preventDefault();if(btn.disabled)return;d=true;btn.classList.add('held');if(onDown)onDown();}function upf(){if(!d)return;d=false;btn.classList.remove('held');if(onUp)onUp();}
 btn.addEventListener('pointerdown',dn);window.addEventListener('pointerup',upf);btn.addEventListener('pointerleave',upf);btn.addEventListener('pointercancel',upf);
 btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!d){dn(e);}});btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')upf();});
 return function(){window.removeEventListener('pointerup',upf);};}

/* điều khiển HTML */
function slider(ctl,o){var w=document.createElement('div');w.className='psl';var lab=document.createElement('div');lab.className='plab';var s=document.createElement('input');s.type='range';s.min=o.min;s.max=o.max;s.step=o.step||1;s.value=o.val==null?o.min:o.val;
 function up(){lab.innerHTML=(o.label||'')+' <b>'+(o.fmt?o.fmt(+s.value):s.value)+'</b>';}
 s.oninput=function(){up();if(o.input)o.input(+s.value);};if(o.change)s.onchange=function(){o.change(+s.value);};up();w.appendChild(lab);w.appendChild(s);ctl.appendChild(w);
 return {el:s,set:function(v){s.value=v;up();},get:function(){return +s.value;},lock:function(b){s.disabled=!!b;}};}
function button(ctl,label,cls,fn){var b=document.createElement('button');b.type='button';b.className='btn '+(cls||'go');b.textContent=label;if(fn)b.onclick=fn;b.style.marginRight='8px';b.style.marginBottom='6px';ctl.appendChild(b);return b;}
function note(ctl,html){var d=document.createElement('div');d.className='pnote';d.innerHTML=html;ctl.appendChild(d);return d;}
function meter(ctl,label){var w=document.createElement('div');w.className='pmet';w.innerHTML='<span class="pml">'+label+'</span><span class="pmb"><b></b></span><span class="pmv"></span>';ctl.appendChild(w);var f=w.querySelector('b'),v=w.querySelector('.pmv');return {set:function(k,txt){f.style.width=(clamp(k,0,1)*100)+'%';v.textContent=txt||'';}};}

/* chữ lớn ở góc trên trái / đếm */
function hud(svg,text,x,y,anchor){var t=T(svg,x==null?10:x,y==null?36:y,text,15,anchor||'start','phud');return {set:function(s){t.textContent=s;}};}

/* hạt (chấm) đơn giản, mỗi hạt có toạ độ/vận tốc; trả về hệ thống */
function sprites(parent){var list=[];return {add:function(el,o){o.el=el;list.push(o);return o;},list:list,clear:function(){list.forEach(function(s){if(s.el.parentNode)s.el.parentNode.removeChild(s.el);});list.length=0;},
 step:function(dt,fn){for(var i=list.length-1;i>=0;i--){var s=list[i];if(fn(s,dt)===false){if(s.el.parentNode)s.el.parentNode.removeChild(s.el);list.splice(i,1);}}}};}

/* dải chữ thưa trên scene (dải hướng dẫn nhỏ ở dưới) */
function caption(svg,text){var g=G(svg);R(g,0,218,360,22,'rgba(43,33,24,.82)',0,0);T(g,180,233,text,11.5,'middle','pcap');return g;}

function css(){if(document.getElementById('wx-phys-css'))return;var st=document.createElement('style');st.id='wx-phys-css';st.textContent=
'.wxg svg.stage.act{background:#eaf4ff;touch-action:manipulation;user-select:none;-webkit-user-select:none}'+
'.wxg .pl{font:800 11px system-ui,-apple-system,"Segoe UI",sans-serif;fill:#2b2118;paint-order:stroke;stroke:#fff;stroke-width:3.4px;stroke-linejoin:round;pointer-events:none}'+
'.wxg .pp{font:800 8px system-ui,sans-serif;fill:#fff;pointer-events:none}'+
'.wxg .pcap{font:800 11.5px system-ui,sans-serif;fill:#fff;pointer-events:none}'+
'.wxg .phud{font:900 15px system-ui,sans-serif;fill:#2b2118;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round;pointer-events:none}'+
'.wxg .psl{margin:4px 0 8px}.wxg .plab{font-weight:800;font-size:15px;margin-bottom:2px}.wxg .plab b{color:#c2410c}'+
'.wxg .psl input[type=range]{width:100%;height:30px;accent-color:#e8590c;margin:0}'+
'.wxg .pnote{font-size:14px;color:#6b5a3f;margin:2px 0 6px;line-height:1.45}'+
'.wxg .pmet{display:flex;align-items:center;gap:8px;margin:6px 0;font-weight:800;font-size:14px}.wxg .pmet .pml{white-space:nowrap}'+
'.wxg .pmb{flex:1;height:14px;border:3px solid #2b2118;border-radius:99px;background:#fff;overflow:hidden}.wxg .pmb b{display:block;height:100%;width:0;background:#2f9e5b}'+
'.wxg .pmv{min-width:44px;text-align:right}'+
'.wxg .btn.held{transform:translateY(2px);box-shadow:0 1px 0 #2b2118}'+
'.wxg .pdrag{filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}'+
'@keyframes wxpulse{0%,100%{opacity:.35}50%{opacity:1}}.wxg .ppulse{animation:wxpulse 1.1s ease-in-out infinite}'+
'@keyframes wxbobp{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}.wxg .pbob{animation:wxbobp 1.6s ease-in-out infinite}'+
'@media (prefers-reduced-motion:reduce){.wxg .ppulse,.wxg .pbob{animation:none}}';
 document.head.appendChild(st);}

window.PHYS={E:E,G:G,R:R,C:C,EL:EL,P:P,PA:PA,L:L,T:T,pill:pill,lerp:lerp,clamp:clamp,ease:ease,easeOut:easeOut,bounce:bounce,mixc:mixc,tween:tween,loop:loop,later:later,rnd:rnd,pt:pt,drag:drag,hold:hold,slider:slider,button:button,note:note,meter:meter,hud:hud,sprites:sprites,caption:caption,css:css,INK:INK};
})();
