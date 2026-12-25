/* đồng hồ ảo cho việc quay: __vt.on() bật, __vt.step(ms) đi tới một khung */
(()=>{const P=performance,rn=P.now.bind(P),D=Date.now.bind(Date),RAF=window.requestAnimationFrame.bind(window),ST=window.setTimeout.bind(window),CT=window.clearTimeout.bind(window),SI=window.setInterval.bind(window),CI=window.clearInterval.bind(window);
let on=false,T=0,d0=0,q=[],tq=[],id=5e6;P.now=()=>on?T:rn();Date.now=()=>on?d0+T:D();
window.requestAnimationFrame=f=>{if(on){q.push([++id,f]);return id}return RAF(t=>{on?q.push([++id,f]):f(t)})};const caf=window.cancelAnimationFrame.bind(window);window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i);try{caf(i)}catch(e){}};
window.setTimeout=(f,ms=0,...a)=>{if(on){tq.push({i:++id,at:T+Math.max(0,+ms||0),f,a});return id}return ST(f,ms,...a)};window.clearTimeout=i=>{tq=tq.filter(x=>x.i!==i);CT(i)};
window.setInterval=(f,ms=0,...a)=>{if(on){tq.push({i:++id,at:T+ms,f,a,r:Math.max(4,ms)});return id}return SI(f,ms,...a)};window.clearInterval=i=>{tq=tq.filter(x=>x.i!==i);CI(i)};
const roots=()=>{const o=[document];const go=n=>{for(const e of n.querySelectorAll('*'))if(e.shadowRoot){o.push(e.shadowRoot);go(e.shadowRoot)}};go(document);return o};let RT=null,rn1=0;
const anims=()=>{if(!RT||rn1++%30===0)RT=roots();const s=new Set();for(const r of RT)for(const a of r.getAnimations())s.add(a);return s};
window.__vt={on(){d0=D();T=rn();d0-=T;on=true},off(){on=false},get t(){return T},step(ms){T+=ms;for(let g=0;g<200;g++){const L=tq.filter(x=>x.at<=T).sort((a,b)=>a.at-b.at);if(!L.length)break;const x=L[0];if(x.r)x.at+=x.r;else tq=tq.filter(y=>y!==x);try{typeof x.f==='function'?x.f(...x.a):0}catch(e){console.error(e)}}
  const Q=q;q=[];for(const[,f]of Q)try{f(T)}catch(e){console.error(e)}
  for(const a of anims()){try{if(a.__s==null){a.__s=T;a.pause()}const e=a.effect&&a.effect.getComputedTiming().endTime,c=T-a.__s;if(e!=null&&isFinite(e)&&c>=e){a.currentTime=e;a.finish()}else a.currentTime=c}catch(e){}}}}})();
