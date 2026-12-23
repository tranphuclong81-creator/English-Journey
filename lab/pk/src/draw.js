/* ================= Vẽ nội dung lên bảng ================= */
/* q: {ins: yêu cầu, main: câu hỏi (**đậm vàng**), sub: câu phụ}. st: 'ask' | 'show'. Vị trí tính theo tỉ lệ chiều cao bảng */
function drawQ(q,n,tot,st,ans){const c=BD.bg(),W=1560,H=VH(),z=TS(),Y=v=>v*H/700,top=(BH>4?62:52)*z,mh=v=>v*(H-top-60)/(700-112);c.textBaseline='alphabetic';
  c.font='700 '+Math.round(50*z)+'px '+F4;c.textAlign='center';c.fillStyle='#cfcaff';c.fillText(q.ins,W/2+(tot&&z>1?70:0),top+20*z);
  if(tot){c.font='800 '+Math.round(42*z)+'px '+F4;const t=n+'/'+tot,w=c.measureText(t).width+44*z;c.fillStyle='#ffffff1c';c.beginPath();c.roundRect(34,top-30*z,w,64*z,20);c.fill();c.fillStyle='#ffe9a8';c.textAlign='center';c.fillText(t,34+w/2,top+17*z)}
  if(st==='show'){para(c,ans.t.includes('**')?ans.t:'**'+ans.t+'**',W/2,Y(ans.vi?225:320),1420,mh(230),(q.long?74:108)*z,'#fff','#7ff0b4',800);if(ans.vi)para(c,ans.vi,W/2,Y(ans.en?402:q.long?465:438),1420,mh(q.long?300:ans.en?130:210),(ans.en?84:68)*z,'#ffffff','#ffd76a',700);if(ans.en)para(c,ans.en,W/2,Y(546),1420,mh(140),56*z,'#cfcaff','#ffd76a',600)}
  else if(q.sub){para(c,q.main,W/2,Y(q.long?285:262),1430,mh(q.long?330:270),(q.big?150:q.long?80:92)*z);para(c,q.sub,W/2,Y(q.long?556:500),1420,mh(q.long?150:200),(q.long?66:72)*z,'#d9d6fb','#ffd76a',700)}
  else para(c,q.main,W/2,Y(362),1430,mh(470),(q.big?176:q.long?74:104)*z);
  BD.t.needsUpdate=true}
/* đổi chiều màn hình: dựng lại bảng cho hợp */
function fitBoard(){const h=innerWidth<innerHeight?5.3:3.5;if(!BD||h===BH)return;BH=h;BP[1]=2.6+BH/2;const o=BD;F.remove(o.G);o.G.traverse(m=>{if(m.isMesh&&m.geometry)m.geometry.dispose()});o.t.dispose();o.pt.dispose();BD=board3();F.add(BD.G);if(D&&D.q){BD.plate(D.plq||'Từ vựng');drawQ(D.q,Math.min(D.n,D.tot),D.tot,D.st==='show'?'show':'ask',D.ans);BD.time(D.st==='ask'?1:-1)}else if(D){BD.plate('Từ vựng');BD.bg();BD.t.needsUpdate=true;BD.time(-1)}}
