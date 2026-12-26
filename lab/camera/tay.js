/* Nhìn bàn tay qua camera (MediaPipe Hands, Apache 2.0, chạy ngay trên máy, không gửi hình đi đâu).
   TAY.bat(video, {diem(x,y,trang thái), gom(x,y), bung(x,y), quet(huong), chum(x,y,bat dau), nha()}) — x, y là điểm trên màn hình */
{
let H=null,song=false,V=null,F={},ban=false,tt={},vet=[];
const GOC='tay/',DOI={};
/* tệp nhận dạng gói trong mau.js, ban-tay.js, so-do.js; mở ra thành địa chỉ tạm */
const mo=()=>{for(const n in window.TAYB){const b=atob(TAYB[n]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);DOI[n]=URL.createObjectURL(new Blob([u]));delete TAYB[n]}};
const nap=s=>new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.append(e)});
const xa=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y));
/* từ tọa độ hình camera sang tọa độ màn hình: video phủ kín và lật gương */
const ra=p=>{const W=innerWidth,Hh=innerHeight,w=V.videoWidth||16,h=V.videoHeight||9,s=Math.max(W/w,Hh/h);return{x:W-((p.x*w*s)-(w*s-W)/2),y:p.y*h*s-(h*s-Hh)/2}};
/* xét một khung hình: trả về số ngón duỗi, độ chụm và tâm bàn tay */
function xem(L){
  const tl=(V.videoWidth||16)/(V.videoHeight||9),P=L.map(p=>({x:p.x*tl,y:p.y})),co=xa(P[0],P[9])||.01;
  const duoi=[[8,6],[12,10],[16,14],[20,18]].map(([a,b])=>xa(P[a],P[0])>xa(P[b],P[0])*1.12);
  const tam=ra({x:(L[0].x+L[5].x+L[17].x)/3,y:(L[0].y+L[5].y+L[17].y)/3}),dau=ra({x:(L[4].x+L[8].x)/2,y:(L[4].y+L[8].y)/2});
  return{n:duoi.filter(Boolean).length,chum:xa(P[4],P[8])/co,ba:duoi.slice(1).filter(Boolean).length,co,tam,dau}
}
/* máy trạng thái của ba chiêu */
function xet(q,t){
  if(!q){if(tt.chum){tt.chum=0;F.nha?.()}if(tt.mat==null)tt.mat=t;if(t-tt.mat>500){tt={mat:tt.mat};vet=[]}F.diem?.(null);return}
  tt.mat=null;const{x,y}=q.tam;vet.push({x,y,t});while(vet.length&&t-vet[0].t>420)vet.shift();
  const kin=q.n===0,mo=q.n===4&&q.chum>.55,chum=q.chum<.3&&q.ba>=2;
  if(tt.chum){if(q.chum>.5||kin){tt.chum=0;F.nha?.()}else F.chum?.(q.dau.x,q.dau.y,false)}
  else if(chum){tt.dc=(tt.dc||0)+1;if(tt.dc>=2){tt.chum=1;tt.dc=0;F.chum?.(q.dau.x,q.dau.y,true)}}else tt.dc=0;
  if(kin){if(!tt.nam)tt.nam=t;if(t-tt.nam>160)F.gom?.(x,y,Math.min(1,(t-tt.nam)/900));tt.buong=0}
  else if(mo&&tt.nam){if(t-tt.nam>220&&t-(tt.xong||0)>800){tt.xong=t;F.bung?.(x,y)}tt.nam=0}
  else if(tt.nam){tt.buong=tt.buong||t;if(t-tt.buong>700)tt.nam=0}
  if(mo&&vet.length>3&&t-(tt.xong||0)>1100){const a=vet[0],d=x-a.x;if(Math.abs(d)>innerWidth*.38&&Math.abs(d)>3*Math.abs(y-a.y)){tt.xong=t;vet=[];F.quet?.(Math.sign(d))}}
  F.diem?.(x,y,kin?'nam':tt.chum?'chum':mo?'mo':'')
}
async function vong(){
  if(!song)return;
  if(!ban&&V.readyState>=2&&!document.hidden){ban=true;try{await H.send({image:V})}catch(e){song=false;F.hong?.(e);return}ban=false}
  setTimeout(vong,45)
}
window.TAY={xem:L=>xem(L),xet,dat(v,f){V=v;F=f;tt={};vet=[]},
  async bat(v,f){V=v;F=f;tt={};vet=[];if(!H){await Promise.all(['hands','mau','ban-tay','so-do'].map(n=>nap(GOC+n+'.js')));mo();H=new Hands({locateFile:n=>DOI[n]||GOC+n});H.setOptions({maxNumHands:1,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.55,selfieMode:false});H.onResults(r=>{const L=r.multiHandLandmarks?.[0];xet(L&&V?xem(L):null,performance.now())});await H.initialize()}if(!song){song=true;vong()}},
  tat(){song=false;F.diem?.(null)}}
}
