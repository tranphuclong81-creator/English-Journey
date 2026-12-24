/* ================= Máy quay lúc thi đấu: tự tính để bảng và hai bạn luôn nằm gọn phía trên ô trả lời ================= */
function fightCam(W,Hh,ph,o={}){const H1=Math.max(120,Hh-ph),as=W/H1,yc=2.3,D=as<1.1?10.2:9.2,a1=Math.atan2(-yc-.1,D-.6),a2=Math.atan2(BP[1]+BH/2+.55-yc,D-BP[2]);let p=(a1+a2)/2,TT=Math.tan((a2-a1)/2)/.94;const hw=(BW/2+.62)/(D-BP[2])/.98,hk=3.25/(D-.6)/.98,need=Math.max(hw,hk)/as;if(need>TT){/* khung hẹp: chừa phía trên cho thanh máu */const sp=Math.atan(need)-Math.atan(TT);TT=need;p+=sp*.32}
  /* điện thoại dựng đứng: mép trên của bảng luôn nằm dưới thanh máu, kể cả máy ngắn. Hai bạn vẫn đứng trọn trong khung */
  if(Hh>W){const k=Math.max(.3,1-180/H1),aT=Math.atan2(BP[1]+BH/2+.2-yc,D-BP[2]);while(Math.atan(TT*k)+Math.atan(TT)<aT-a1&&TT<2)TT+=.01;p=Math.max(p,aT-Math.atan(TT*k))}
  const z=o.zoom||1,tx=o.x||0,ty=o.y||0;fcam.position.set((o.sx||0)+tx*.55,yc+(o.sy||0)+ty*.4,D-(o.dz||0));fcam.fov=2*Math.atan(TT/z)*180/PI;fcam.aspect=as;fcam.rotation.set(p+(o.rx||0)+ty*.05,-tx*.05+(o.ry||0),(o.rz||0));fcam.setViewOffset(W,H1,0,0,W,Hh);fcam.updateProjectionMatrix();return H1}
const camFree=()=>{if(fcam.view){fcam.clearViewOffset()}};
