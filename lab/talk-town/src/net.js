/* Nối bạn bè. Ba đường chạy song song, đường nào thông thì dùng: (1) máy tới máy bằng WebRTC, có cả tiếng nói; (2) PeerJS qua máy của người tạo phòng; (3) trạm trung chuyển MQTT công cộng, tin đã mã hoá bằng mã phòng. */
import{Peer}from'peerjs';
const CFG=()=>window.TT_NET||{mqtt:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'],peer:null,ice:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},{urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}]};
const TE=new TextEncoder,TD=new TextDecoder;
class Mqtt{constructor(url,topic,on,up){this.url=url;this.topic=topic;this.on=on;this.up=up;this.dead=false;this.wait=1500;this.go()}
 go(){if(this.dead)return;let w;try{w=this.w=new WebSocket(this.url,'mqtt')}catch(e){return}w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
  w.onopen=()=>{const id=TE.encode('tt'+Math.random().toString(36).slice(2,12));this.raw(0x10,[0,4,77,81,84,84,4,2,0,50,0,id.length,...id])};
  w.onmessage=e=>{const n=new Uint8Array(this.buf.length+e.data.byteLength);n.set(this.buf);n.set(new Uint8Array(e.data),this.buf.length);this.buf=n;this.parse()};
  w.onclose=()=>{this.ok=false;this.up();clearInterval(this.pg);if(!this.dead)setTimeout(()=>this.go(),this.wait=Math.min(20000,this.wait*1.7))};w.onerror=()=>{}}
 raw(h,b){const L=[];let n=b.length;do{let d=n%128;n=n/128|0;L.push(n?d|128:d)}while(n);const o=new Uint8Array(1+L.length+b.length);o[0]=h;o.set(L,1);o.set(b,1+L.length);if(this.w.readyState===1)this.w.send(o)}
 parse(){for(;;){const b=this.buf;if(b.length<2)return;let n=0,m=1,i=1,d;do{if(i>=b.length)return;d=b[i++];n+=(d&127)*m;m*=128}while(d&128);if(b.length<i+n)return;const p=b.slice(i,i+n),t=b[0]>>4;this.buf=b.slice(i+n);
   if(t===2){if(p[1]){this.dead=true;return}const q=TE.encode(this.topic);this.raw(0x82,[0,1,0,q.length,...q,0]);this.pg=setInterval(()=>this.raw(0xc0,[]),25000)}
   if(t===9){this.ok=true;this.wait=1500;this.up()}if(t===3){const l=p[0]*256+p[1];this.on(p.slice(2+l))}}}
 send(u8){if(!this.ok)return false;const q=TE.encode(this.topic),b=new Uint8Array(2+q.length+u8.length);b[1]=q.length;b.set(q,2);b.set(u8,2+q.length);this.raw(0x30,b);return true}
 end(){this.dead=true;clearInterval(this.pg);try{this.w.close()}catch(e){}}}

export class Net{
 constructor(me,cb){this.me=me;this.cb=cb;this.peers={};this.code=null;this.seen=new Set;this.stream=null;this.n=0}
 get on(){return!!this.code}
 async open(code,host){this.close();this.code=code;this.host=host;const sub=globalThis.crypto&&crypto.subtle,tok=this.tok={};
  if(sub){const k=await sub.importKey('raw',TE.encode('talktown:'+code),'PBKDF2',false,['deriveBits','deriveKey']),salt=TE.encode('tt-v1');const bits=new Uint8Array(await sub.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:TE.encode('tt-topic'),iterations:20000},k,96));this.aes=await sub.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:20000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);if(tok!==this.tok)return;
   const topic='talktown/'+[...bits].map(x=>x.toString(16).padStart(2,'0')).join('');this.mq=(CFG().mqtt||[]).map(u=>new Mqtt(u,topic,async d=>{try{const p=await sub.decrypt({name:'AES-GCM',iv:d.slice(0,12)},this.aes,d.slice(12));this.got(JSON.parse(TD.decode(p)))}catch(e){}},()=>this.up()))}
  this.conns=[];this.pj();this.tick=setInterval(()=>this.beat(),2000);this.beat()}
 pj(){const c=CFG();if(c.peer===false)return;const id='talktown-'+this.code.toLowerCase(),o={...(c.peer||{}),debug:0,config:{iceServers:c.ice||[]}},tok=this.tok;let P;try{P=this.P=this.host?new Peer(id,o):new Peer(o)}catch(e){return}
  const add=k=>{k.on('open',()=>{this.conns.push(k);this.up();this.beat()});k.on('data',d=>{let m;try{m=JSON.parse(d)}catch(e){return}if(this.host)for(const x of this.conns)if(x!==k&&x.open)x.send(d);this.got(m)});const off=()=>{this.conns=this.conns.filter(x=>x!==k);this.up();if(!this.host&&tok===this.tok)setTimeout(join,3000)};k.on('close',off);k.on('error',()=>{})},join=()=>{if(tok!==this.tok||this.host||P.destroyed||this.conns.length)return;if(P.disconnected){try{P.reconnect()}catch(e){}return}add(P.connect(id,{reliable:true}))};
  P.on('open',()=>{this.pjok=true;this.up();join()});P.on('connection',add);P.on('disconnected',()=>{this.pjok=false;this.up();setTimeout(()=>{if(tok===this.tok&&!P.destroyed)try{P.reconnect()}catch(e){}},4000)});P.on('error',e=>{if(tok!==this.tok)return;if(e.type==='peer-unavailable')setTimeout(join,3500)})}
 close(){if(this.code)this.send({k:'bye'});clearInterval(this.tick);this.tok=null;(this.mq||[]).forEach(m=>setTimeout(()=>m.end(),300));this.mq=[];const P=this.P;if(P)setTimeout(()=>P.destroy(),300);this.P=null;this.conns=[];for(const i in this.peers)this.drop(i);this.code=null}
 /* gói tin: f người gửi, i số thứ tự, to người nhận (trống là tất cả) */
 pack(m){return{...m,f:this.me.id,_:this.n++}}
 bus(m){const s=JSON.stringify(m);let ok=false;for(const c of this.conns||[])if(c.open){c.send(s);ok=true}const L=(this.mq||[]).filter(x=>x.ok);if(L.length&&this.aes){ok=true;const iv=crypto.getRandomValues(new Uint8Array(12));crypto.subtle.encrypt({name:'AES-GCM',iv},this.aes,TE.encode(s)).then(b=>{const u=new Uint8Array(12+b.byteLength);u.set(iv);u.set(new Uint8Array(b),12);L.forEach(x=>x.send(u))})}return ok}
 send(m,fast){if(!this.code)return;m=this.pack(m);const s=JSON.stringify(m);let rest=false;const T=m.to?[m.to]:Object.keys(this.peers);for(const id of T){const p=this.peers[id];if(p&&p.dc&&p.dc.readyState==='open')try{p.dc.send(s)}catch(e){rest=true}else rest=true}
  if(fast&&!rest)return;if(fast){const t=performance.now();if(t-(this.lf||0)<260)return;this.lf=t}if(rest||!T.length)this.bus(m)}
 beat(){const t=performance.now();this.send({k:'hi',me:this.me});if(Object.keys(this.peers).length)this.bus(this.pack({k:'hi',me:this.me}));for(const i in this.peers)if(t-this.peers[i].t>14000)this.drop(i)}
 got(m){if(!m||m.f===this.me.id||m.to&&m.to!==this.me.id)return;const k=m.f+':'+m._;if(this.seen.has(k))return;this.seen.add(k);if(this.seen.size>4000)this.seen=new Set([...this.seen].slice(-1500));
  let p=this.peers[m.f];const by=this.byed=this.byed||{};if(m.k==='bye'){by[m.f]=performance.now();if(p)this.drop(m.f);return}if(by[m.f]&&performance.now()-by[m.f]<4000)return;
  if(!p){if(m.k!=='hi'){this.send({k:'hi',me:this.me});return}if(Object.keys(this.peers).length>=5)return;p=this.peers[m.f]={id:m.f,me:m.me,t:0,cand:[]};this.send({k:'hi',me:this.me});this.cb.join(p);if(this.me.id<m.f)this.rtc(p,true)}
  p.t=performance.now();if(m.k==='hi'){const a=JSON.stringify(p.me)!==JSON.stringify(m.me);p.me=m.me;if(a)this.cb.look(p);if(!p.live&&this.me.id<m.f&&performance.now()-(p.rt||0)>15000)this.rtc(p,true);return}
  if(m.k==='rtc')return this.sig(p,m);this.cb.msg(p,m)}
 drop(i){const p=this.peers[i];if(!p)return;delete this.peers[i];try{p.pc&&p.pc.close()}catch(e){}if(p.au){p.au.srcObject=null}this.cb.leave(p)}
 /* ---- máy tới máy ---- */
 rtc(p,offer){if(!window.RTCPeerConnection)return;if(p.pc)try{p.pc.close()}catch(e){}p.live=false;p.rt=performance.now();p.cand=[];const c=p.pc=new RTCPeerConnection({iceServers:CFG().ice||[]});c.onicecandidate=e=>{if(e.candidate&&p.pc===c)this.send({k:'rtc',to:p.id,c:e.candidate.toJSON()})};
  c.ontrack=e=>{p.au=p.au||new Audio();p.au.autoplay=true;p.au.srcObject=e.streams[0]||new MediaStream([e.track]);p.au.play().catch(()=>{});this.cb.voice&&this.cb.voice(p)};c.onconnectionstatechange=()=>{if(p.pc!==c)return;const s=c.connectionState;p.live=s==='connected';if(s==='failed'){p.live=false;p.rt=performance.now()-9000}this.up()};
  const dc=d=>{p.dc=d;d.onmessage=e=>{try{this.got(JSON.parse(e.data))}catch(x){}};d.onopen=()=>this.up();d.onclose=()=>this.up()};
  const tr=this.stream&&this.stream.getAudioTracks()[0];p.tx=null;if(offer){dc(c.createDataChannel('g'));p.tx=c.addTransceiver(tr||'audio',{direction:'sendrecv',streams:this.stream?[this.stream]:[]});c.createOffer().then(o=>c.setLocalDescription(o)).then(()=>this.send({k:'rtc',to:p.id,d:c.localDescription})).catch(()=>{})}else c.ondatachannel=e=>dc(e.channel)}
 async sig(p,m){try{if(m.d&&m.d.type==='offer'){this.rtc(p,false);const c=p.pc,tr=this.stream&&this.stream.getAudioTracks()[0];await c.setRemoteDescription(m.d);p.tx=c.getTransceivers().find(t=>t.receiver.track.kind==='audio');if(p.tx){p.tx.direction='sendrecv';if(tr)await p.tx.sender.replaceTrack(tr)}await c.setLocalDescription(await c.createAnswer());this.send({k:'rtc',to:p.id,d:c.localDescription});this.flush(p)}
   else if(m.d){await p.pc.setRemoteDescription(m.d);this.flush(p)}else if(m.c&&p.pc){if(p.pc.remoteDescription)await p.pc.addIceCandidate(m.c);else p.cand.push(m.c)}}catch(e){}}
 flush(p){p.cand.splice(0).forEach(c=>p.pc.addIceCandidate(c).catch(()=>{}))}
 setStream(s){this.stream=s;const t=s&&s.getAudioTracks()[0];for(const i in this.peers){const x=this.peers[i].tx;if(x&&t)x.sender.replaceTrack(t).catch(()=>{})}}
 setMe(o){Object.assign(this.me,o);this.beat()}
 state(){const q=(this.mq||[]).filter(x=>x.ok).length,c=(this.conns||[]).length,L=Object.values(this.peers);return{ok:!!(q||c||this.pjok),relay:q,pj:c,live:L.filter(p=>p.live).length,n:L.length}}
 up(){this.cb.state&&this.cb.state(this.state())}}
export const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
