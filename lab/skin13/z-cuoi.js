/* bấm Q lúc đang là nhà cây hay đồ vật thì trở lại thành người */
const q13=()=>{const m=K.me;if(m.k13)return true;if(m.hr&&(m.hr.k==='nha'||m.hr.k==='do')){boHr();keu('nuoc',m);return true}return false};
return{sk:ACT,SIG:SIH,SKL:SKH,SHN:SHH,TRL:TRH,dilai,step,move,nen,near,hear,sync,ky,traLai,q:q13,tap:r=>QC.tap(r),
 st:()=>({hr:K.me.hr||null}),cao:()=>{const m=K.me;return!m.sit&&!!(m.k13||m.hr&&m.hr.k==='vai'||m.lo13)},dbg:{QC,W3,VTT,phat,trung,RK,QF,KBR,datHr,boHr,VAT,tatCa,get muon(){return muon},/* người mẫu để thử chiêu, chỉ trang xem thử gọi */mau(n,l,x,z,ry=0){const a=K.actor({name:n,x,z,ry,look:{hood:0,tone:0,hair:0,hc:0,pet:0,face:0,eye:0,...l}});a.peer='mau'+x+z;a.mau=1;a.rm=K.rm;a.tp=[x,z,ry];a.src={};a.by=a.uid=a.peer;K.peers().set(a.peer,a);return a}}}};
