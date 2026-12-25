import re
s=open('/home/claude/english-journey/lab/giao-tiep-3d.html',encoding='utf8').read()
css=s[s.index('<style>')+7:s.index('</style>')]
js=s[s.index("class Build{"):s.index("async function start(){")]
def rep(a,b,n=1):
    global js
    assert js.count(a)==n,(a[:70],js.count(a)); js=js.replace(a,b)
def cut(a,b,new):
    global js
    i=js.index(a); j=js.index(b,i); js=js[:i]+new+js[j:]
# ---------- skins ----------
rep(" {id:9,n:'Hổ vương',"," {id:7,n:'Vương miện cầu vồng',top:'#d81f33',pants:'#2b1a22',cape:['#c0162c','#ffd34a'],collar:'#fff',crown:'#ffc52e',gem:'#4ad0ff',halo:'#fff0a0',wings:['#ffd95a','#ff8ae0'],aura:'#ffe27a'},\n {id:8,n:'Thìn · Rồng lửa',top:'#e01f36',pants:'#6b0f1e',shoe:'#f2b92e',belly:'#ffcf5a',horn:'#fff1c8',fan:['#e01f36','#f2b92e'],tail:'cat',tc:'#e01f36',belt:'#f2c14e',aura:'#ff6a3a'},\n {id:9,n:'Hổ vương',")
rep(" {id:12,n:'Vũ hội"," {id:10,n:'Đại bàng vàng',top:'#7a4a22',pants:'#efe6d6',shoe:'#e0a92e',belly:'#fff6e6',fan:['#7a4a22','#fff6e6'],hairc:'#ffffff',beak:1,belt:'#f2c14e',aura:'#9fdcff'},\n {id:11,n:'Quý tộc hoàng gia',top:'#6a28b0',pants:'#efe6f7',cape:['#54208f','#f2c14e'],collar:'#fff',beret:'#2f1458',plume:'#fff',aura:'#b06aff'},\n {id:12,n:'Vũ hội")
rep(" {id:20,n:'Mão"," {id:19,n:'Sửu · Trâu',top:'#5b4a45',pants:'#41342f',belly:'#f3ece4',horn:'#efe2c4',ears:'side',ec:['#5b4a45','#ffb6c4'],snout:1,bell:1,tail:'thin',tc:'#41342f'},\n {id:20,n:'Mão")
rep(" {id:26,n:'Tuất"," {id:21,n:'Tỵ · Rắn',top:'#2fa34f',pants:'#1f7a3c',belly:'#ffe27a',hairc:'#2fa34f',tail:'cat',tc:'#2fa34f',tongue:1,aura:'#5fe07a'},\n {id:22,n:'Ngọ · Ngựa',top:'#a05a28',pants:'#6d3b1a',belt:'#e0222f',hairc:'#241812',mane:'#241812',ears:'cat',ec:['#a05a28','#ffcfa0'],tail:'cat',tc:'#241812'},\n {id:23,n:'Mùi · Dê',top:'#fbf6ea',pants:'#d9d0bd',ram:'#c8b48a',ears:'side',ec:['#fbf6ea','#ffb6c4'],goatee:1,wool:1,tail:'puff',tc:'#fff'},\n {id:24,n:'Thân · Khỉ',top:'#a8682e',pants:'#7a481d',belly:'#ffe0b0',ears:'round',ec:['#a8682e','#ffd9a8'],band:'#ffc52e',tail:'cat',tc:'#a8682e',scarf:'#d81f33'},\n {id:25,n:'Dậu · Gà trống',top:'#ff5a2e',pants:'#f2b92e',belly:'#ffe9b0',comb:1,beak:1,rtail:1},\n {id:26,n:'Tuất")
rep(" {id:34,n:'Thiên"," {id:31,n:'Hoàng đế',top:'#6a1fb0',pants:'#3a1166',cape:['#5a1a9c','#f2c14e'],collar:'#fff',crown:'#ffc52e',gem:'#4aa3ff',tall:1,belt:'#f2c14e',aura:'#b45aff'},\n {id:32,n:'Ngân hà',top:'#141a4a',pants:'#0c1033',cape:['#181f5c','#b48aff'],crown:'#b48aff',gem:'#35e0ff',stars:1,wings:['#7a5cff','#35c9ff'],aura:'#6a7aff'},\n {id:33,n:'Tím Chói Loá',top:'#b026ff',pants:'#4a1080',cape:['#8a14e0','#ffd34a'],crown:'#ffc52e',gem:'#ff6af0',aura:'#d05aff'},\n {id:34,n:'Thiên")
rep(" {id:37,n:'Đồ"," {id:35,n:'Kẻ Hủy Diệt Reading',top:'#b3182c',pants:'#1c1216',cape:['#a01226','#ffc52e'],collar:'#fff',crown:'#ffc52e',gem:'#ff3d3d',tall:1,book:1,aura:'#ff7a3a'},\n {id:36,n:'Chiến Thần Listening',top:'#1f3f9e',pants:'#101a44',cape:['#16b8d8','#8ff0ff'],phones:['#22e6ff','#16306e'],visor:['#7af2ff','#22c0ff'],aura:'#4ad8ff'},\n {id:37,n:'Đồ")
rep(" {id:43,n:'Học Bá'"," {id:38,n:'Bậc Thầy Speaking',top:'#d01f3a',pants:'#1c1216',cape:['#b81530','#ffd34a'],collar:'#fff',crown:'#ffd34a',gem:'#ff4a9a',phones:['#ffd34a','#a3182f'],eq:1,aura:'#ff9a4a'},\n {id:39,n:'IELTS Champion',top:'#c0162c',pants:'#fff6e0',cape:['#a8122a','#ffc52e'],collar:'#fff',crown:'#ffc52e',gem:'#4aa3ff',mount:1,aura:'#ffe9a0'},\n {id:40,n:'Heart of Serenity',top:'#ff9ac0',pants:'#ffe3ee',dress:1,belt:'#f2c14e',cape:['#ffd0e2','#f2c14e'],crown:'#ffd98a',gem:'#ff4a90',wings:['#ffc2dc','#ffffff'],halo:'#ffb0d4',aura:'#ff9ac8'},\n {id:41,n:'Trạng Nguyên Nhí',top:'#c98a3e',pants:'#6f8a5c',shoe:'#6b3f22',belt:'#3a6fd0',tn:1,kite:1,aura:'#ffd97a'},\n {id:42,n:'Áo đấu số 7',top:'#e0222f',pants:'#ffffff',shoe:'#1c1c24',num:7,band:'#ffffff',ball:1,aura:'#ff6a5a'},\n {id:43,n:'Học Bá'")
rep("pack:'#2f7de0',grad:1}\n];","pack:'#2f7de0',grad:1,aura:'#ffe27a'},\n {id:44,n:'Áo đấu số 9',top:'#7cc8f5',pants:'#ffffff',shoe:'#1c1c24',num:9,ball:1,aura:'#8fd8ff'}\n];")
# ---------- extra parts ----------
rep("  bodyG.add(B.mesh(matC));if(G.p","""  if(s.num){const w='#fff',bx=(a,b,c,d,r=0)=>{B.add(box(c,d,.02),w,a,b,.186,0,0,r);B.add(box(c,d,.02),w,-a,b,-.186,0,0,-r)};if(s.num===7){bx(0,.6,.17,.04);bx(.02,.49,.045,.23,-.35)}else{bx(0,.62,.15,.04);bx(0,.5,.15,.04);bx(-.06,.56,.04,.13);bx(.06,.49,.04,.27)}}
  if(s.wool)for(let i=0;i<14;i++)B.add(sph(.085,8,6),i%3?top:'#fff',Math.sin(i*2.4)*.21,.36+(i%5)*.08,Math.cos(i*2.4)*.16);
  if(s.rtail)['#1f9350','#ffc52e','#2f6fe0','#e0222f'].forEach((c,i)=>B.add(cap(.05,.3),c,(i-1.5)*.07,.56+(i%2)*.05,-.3,-.75,0,(i-1.5)*-.3));
  if(s.book){B.add(rb(.3,.36,.09,.03),'#ffc52e',.33,.5,.12,0,-.5);G.add(rb(.25,.31,.095,.02),'#fff3c0',.335,.5,.122,0,-.5)}
  if(s.tn){B.add(rb(.2,.24,.1,.03),'#7a4a26',-.3,.42,-.05);B.add(cap(.018,.42),'#5a3318',.0,.54,.18,0,0,.75)}
  if(s.eq)for(const k of[-1,1])for(let i=0;i<5;i++)G.add(rb(.055,.24+Math.abs(2-i)*-.05+.16,.03,.014),i%2?'#ffd34a':'#ff5a7a',k*(.36+i*.09),.66+i*.04,-.26);
  bodyG.add(B.mesh(matC));if(G.p""")
rep("  if(s.tail){const g","""  if(s.fan){P.wings=P.wings||[];for(const k of[-1,1]){const g=new T.Group(),W=new Build();for(let i=0;i<7;i++){const a=.95-i*.27,L=.86-i*.075;W.add(sph(.5,12,8),s.fan[i%2&&1],k*Math.cos(a)*L*.52,Math.sin(a)*L*.52,-.012*i,0,0,k*(a),L,.17,.09)}W.add(cap(.045,.72),s.fan[1],k*.25,.33,.03,0,0,-k*.62);g.position.set(k*.1,.6,-.2);g.add(W.mesh(matC));bodyG.add(g);P.wings.push(g)}}
  if(s.kite){const g=new T.Group(),K=new Build();K.add(box(.42,.42,.02),'#ff5a4a',0,0,0,0,0,PI/4);K.add(box(.2,.2,.025),'#ffd34a',0,0,0,0,0,PI/4);for(let i=0;i<4;i++)K.add(M('kt',()=>new T.ConeGeometry(.05,.1,3)),['#4a90d9','#ffd34a','#4fa876','#ff8a72'][i],0,-.38-i*.12,0);g.add(K.mesh(matC,false));bodyG.add(g);P.kite=g}
  if(s.ball){const g=new T.Group(),K=new Build();K.add(sph(.13),'#fff');for(const p of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])K.add(sph(.05,8,6),'#22222c',p[0]*.095,p[1]*.095,p[2]*.095);g.add(K.mesh(matS));root.add(g);P.ball=g}
  if(s.mount){const g=new T.Group(),K=new Build(),w='#fff6e4',go='#f2b92e';K.add(rb(.62,.56,1.15,.24),w,0,.62,0);K.add(rb(.66,.14,.6,.06),'#b3182c',0,.86,-.05);K.add(rb(.68,.05,.62,.02),go,0,.8,-.05);for(let i=0;i<14;i++){const a=i/14*PI*2;K.add(sph(.17,9,7),i%2?go:'#ffe6a0',Math.sin(a)*.3,.98+Math.cos(a)*.3,.6)}K.add(sph(.33),w,0,.98,.74);K.add(rb(.24,.18,.16,.07),'#fff',0,.88,1.04);K.add(sph(.05),'#e2607a',0,.95,1.12);for(const k of[-1,1]){K.add(sph(.045),'#2a1d2e',k*.13,1.04,1.02);K.add(sph(.09),go,k*.24,1.28,.66);for(let i=0;i<5;i++)K.add(sph(.15,10,8),i%2?'#ffe6a0':'#fff',k*(.36+i*.12),.95+i*.09,-.15-i*.05,0,0,k*(.7-i*.1),1.9-i*.2,.5,.3)}for(let i=0;i<6;i++)K.add(sph(.05+(i===5)*.07,8,6),i===5?go:w,0,.75+i*.08,-.6-i*.05);g.add(K.mesh(matC));P.ml=[];for(const k of[-1,1])for(const f of[-1,1]){const l=new T.Group(),b=new Build();b.add(cap(.1,.28),w,0,-.16,0);b.add(rb(.22,.12,.26,.05),go,0,-.36,.03);l.position.set(k*.2,.42,f*.38);l.add(b.mesh(matC));g.add(l);P.ml.push(l)}root.add(g);P.mount=g}
  if(s.tail){const g""")
rep("H.add(hairGeo(o.hair||0),hc,0,y","H.add(hairGeo(o.hair||0),s.hairc||hc,0,y")
rep("  const fz=.42;","""  const fz=.42;
  if(s.horn)for(const k of[-1,1])for(let i=0;i<6;i++)H.add(sph(.075-i*.009,10,8),s.horn,k*(.26+Math.sin(i*.42)*.15),y+.36+i*.075,-.02-i*.012);
  if(s.ram)for(const k of[-1,1]){H.add(tor(.14,.06,PI*1.6),s.ram,k*.43,y+.16,-.03,0,PI/2,0);H.add(tor(.055,.045,PI*1.5),s.ram,k*.48,y+.14,.02,0,PI/2,1)}
  if(s.goatee)H.add(M('gt',()=>new T.ConeGeometry(.07,.22,10)),'#fff',0,y-.42,.3,PI);
  if(s.beak)H.add(M('bk',()=>new T.ConeGeometry(.075,.17,10)),'#ffb02e',0,y-.08,fz+.05,PI/2);
  if(s.comb)for(let i=0;i<4;i++)H.add(sph(.1-Math.abs(i-1.2)*.012),'#e0222f',0,tp+.08+(i===1||i===2?.05:0),.16-i*.12,0,0,0,.6,1.25,1);
  if(s.tongue){H.add(rb(.035,.13,.02,.009),'#e0222f',0,y-.24,fz-.03,-.3)}
  if(s.mane)for(let i=0;i<7;i++)H.add(sph(.12,10,8),s.mane,0,y+.5-i*.13,-.12-Math.sin(i*.45)*.32,0,0,0,.7,1,1);
  if(s.band)H.add(tor(.432,.035),s.band,0,y+.17,0,PI/2,0,0,1.02,1,1.3);
  if(s.beret){H.add(cyl(.46,.42,.13,24),s.beret,0,tp-.02,0,-.12);H.add(tor(.43,.03),'#f2c14e',0,tp-.07,0,PI/2-.12)}
  if(s.plume)for(let i=0;i<5;i++)H.add(sph(.08-i*.008,10,8),i===4?'#5fd0ff':s.plume,.3+i*.035,tp+.1+i*.11,-.05,0,0,-.35,.6,1.2,.35);
  if(s.phones){H.add(tor(.47,.04,PI),s.phones[1],0,y+.02,0);for(const k of[-1,1]){H.add(cyl(.15,.15,.11,18),s.phones[1],k*.48,y-.02,0,0,0,PI/2);HG.add(tor(.11,.025),s.phones[0],k*.545,y-.02,0,0,PI/2)}}
  if(o.xm&&!s.crown&&!s.hat&&!s.ears&&!s.grad&&!s.beret&&!s.comb&&!s.horn&&!s.phones){H.add(tor(.375,.07),'#fff',0,y+.25,0,PI/2);for(let i=0;i<5;i++)H.add(sph(.37-i*.07,14,10),'#d81f33',i*i*.02,y+.3+i*.1-i*i*.012,-.02*i);H.add(sph(.08),'#fff',.37,y+.5,-.1)}""")
rep("return{root,bodyG,head,fm,P,girl,top:s.crown||s.hat||s.antler||s.grad?1.95:1.65}}","return{root,bodyG,head,fm,P,girl,s,top:(s.crown||s.hat||s.antler||s.grad||s.horn||s.plume||o.xm?1.95:1.65)+(s.mount?.62:0)}}")
# ---------- scene ----------
scene=open('/tmp/p3d/scene.js',encoding='utf8').read()+open('/tmp/p3d/skin5.js',encoding='utf8').read()+open('/tmp/p3d/skin10.js',encoding='utf8').read()
cut("/* ================= Cảnh ================= */","/* ================= Bảng ================= */",scene)
js=js.replace("const seats=[];for(const z of[-2.6,.1,2.8])for(const x of[-4.8,-1.6,1.6,4.8])seats.push([x,z]);","")
# ---------- actors ----------
rep("me:o.me,lines:o.lines};","me:o.me,lines:o.lines,shine:0,ev:0};")
rep("function dress(a){if(a.c){","function dress(a){fxOff(a);if(a.c){")
rep("a.c=chibi(a.look);a.fk='';S.add(a.c.root)}","a.c=chibi(a.look);a.fk='';S.add(a.c.root);fxOn(a)}\nfunction kill(a){fxOff(a);S.remove(a.c.root);a.c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()});a.tag.remove();a.bub.remove();const i=actors.indexOf(a);if(i>=0)actors.splice(i,1)}")
rep("const{P,bodyG,head,fm}=a.c,sw=","const{P,bodyG,head,fm}=a.c,mt=P.mount&&!a.sit,sw=")
rep("  bodyG.rotation.z=a.sit?0:","  if(P.mount){P.mount.visible=!a.sit;P.mount.position.y=a.y+Math.abs(Math.cos(a.ph*9))*.04*a.walk;P.ml.forEach((l,i)=>l.rotation.x=(i%3?1:-1)*sw*.7)}if(mt)bodyG.position.y+=.62;bodyG.position.z=mt?-.08:0;\n  bodyG.rotation.y=a.act==='dance'&&a.actT>0?Math.sin(t*6)*.5:a.shine>1.6?(a.shine-1.6)*7:0;\n  bodyG.rotation.z=a.sit||mt?0:")
rep("P.lL.rotation.x=a.sit?-1.45:sw*.85;P.lR.rotation.x=a.sit?-1.45:-sw*.85;","P.lL.rotation.x=a.sit?-1.45:mt?-.9:sw*.85;P.lR.rotation.x=a.sit?-1.45:mt?-.9:-sw*.85;P.lL.rotation.z=mt?.75:0;P.lR.rotation.z=mt?-.75:0;")
rep("if(a.act==='point')","if(a.act==='five'){rx=-2.2;rz=.05}if(a.act==='shine'){lx=rx=-2.75;lz=.45;rz=-.45}if(a.act==='dance'){lx=-1.6+Math.sin(t*12)*1.1;rx=-1.6-Math.sin(t*12)*1.1;lz=.5;rz=-.5;bodyG.position.y+=Math.abs(Math.sin(t*12))*.1}if(a.act==='point')")
rep("if(P.aura)P.aura.material.opacity=.5+br*.1;","if(P.kite)P.kite.position.set(.75+Math.sin(t*1.3)*.12,1.95+Math.sin(t*2)*.1,-.35);if(P.kite)P.kite.rotation.z=Math.sin(t*1.7)*.25;if(P.ball){const q=a.walk>.1?a.ph*9:t*1.5;P.ball.visible=!a.sit;P.ball.position.set(.12,.13+Math.abs(Math.sin(q))*(a.walk>.1?.06:.28),.5);P.ball.rotation.x=q*1.6}")
rep("  if(a.bubT>0&&(a.bubT-=dt)<=0)a.bub.hidden=true}","  if(a.bubT>0&&(a.bubT-=dt)<=0)a.bub.hidden=true;fxStep(a,dt,t)}")
rep("if(!$('ward').hidden){a.tag","if(!$('ward').hidden||!a.c.root.visible&&a!==me){a.tag")
rep("const ok=v3.z<1&&","const ok=v3.z<1&&a.tag.textContent&&")
# ---------- lessons ----------
rep("Q=[['hi','Đến chào thầy'],['sit','Ngồi vào bàn học'],['les','Trả lời 4 câu của thầy'],['pal','Nói chuyện với 1 bạn']]","Q=[['hi','Đến chào thầy'],['sit','Ngồi vào bàn học'],['les','Trả lời 4 câu của thầy'],['pal','Nói chuyện với 1 bạn'],['san','Trả lời ông già Noel']]")
js=js.replace("document.body.classList","wrap.classList")
rep("x.onclick=()=>seat?stand():endTalk();","x.onclick=()=>seat&&!d.keep?stand():endTalk();")
rep("const x=el('button','x',seat?'Đứng dậy':'Đóng')","const x=el('button','x',seat&&!d.keep?'Đứng dậy':'Đóng')")
cut("function sit(i){","function hello(){","""function sit(i){const q=SE[i];seat=Object.assign({i},q);walkIn=0;me.x=q.x;me.z=q.z;me.ry=q.ry;me.sit=true;me.walk=0;me.y=q.y||0;me.vy=0;endTalk();push(1);
  if(q.k==='desk'){say(tea,'Good morning! Are you ready?');talk({who:'Lớp học',en:'Good morning! Are you ready?',vi:'Em muốn làm gì ở bàn này?',o:[{t:'Học bài Movies trên bảng',go:1,f(){say(me,'Yes, I\\'m ready!',1);ask(0)}},{t:'Tự học ở đây',f(){endTalk();studyPanel()}},{t:'Chỉ ngồi chơi',f:endTalk}]})}
  if(q.k==='study'){yaw=q.ry+PI+.5;pitch=.42;studyPanel()}
  if(q.k==='sleigh'){yaw=PI*.78;say(me,'Ho ho ho! Let\\'s go!');burst(me.x,1.2,me.z,14,['#ffd34a','#fff'],24)}}
function stand(){if(!seat)return;const s=seat;seat=null;me.sit=false;me.y=0;step=-1;if(s.k==='desk'){me.x=s.x+(s.x>6?-1:1)*.98;yaw=PI;pitch=.34}else if(s.k==='study'){me.x-=Math.sin(s.ry)*.75;me.z-=Math.cos(s.ry)*.75}else me.x-=1.35;if(FC.state().running)FC.pause();endTalk();push(1)}
""")
js=js.replace("who:'Thầy Long',","who:'Lớp học',").replace("who:`Thầy Long hỏi ·","who:`Bài trên bảng ·")
js=js.replace("function hello(){","function lesson(){const i=[...Array(12).keys()].find(i=>!taken(i));if(i==null)return note('Hết chỗ ngồi rồi, em chờ một chút nhé.');sit(i);endTalk();ask(0)}\nfunction hello(){",1)
rep("pals.concat(me)","pals.filter(p=>!p.off).concat(me)")
rep("pals.forEach(p=>{p.act='clap'","pals.filter(p=>!p.off).forEach(p=>{p.act='clap'")
# ---------- controls ----------
cut("addEventListener('keydown',e=>{","function emo(a)","""const typing=e=>/INPUT|TEXTAREA|SELECT/.test((e.composedPath()[0]||{}).tagName||'');
const kd=e=>{if(!shown||e.ctrlKey||e.metaKey||e.altKey)return;if(typing(e)){if(e.key==='Escape')e.composedPath()[0].blur();return}const k=e.code;if(/^(Arrow|Space)/.test(k)&&!wrap.classList.contains('w'))e.preventDefault();e.stopPropagation();if(e.repeat)return;
  if(k==='Escape'){if(!$('pan').hidden)closePan();else if(!$('ward').hidden)$('wx').click();else seat?stand():endTalk();return}
  if(!$('pan').hidden||!$('ward').hidden)return;key[k]=1;
  if(talking&&/^Digit[1-4]$/.test(k)){const b=$('talk').querySelectorAll('.op button')[+k[5]-1];if(b&&!b.disabled)b.click();return}
  if(k==='KeyE')use();if(k==='Space')jump();if(k==='Digit1')emo('hand');if(k==='Digit2')emo('wave');if(k==='Digit3')emo('dance');if(k==='KeyQ')shine();if(k==='KeyT'||k==='Enter'&&!talking){e.preventDefault();openChat(1)}};
addEventListener('keydown',kd,true);addEventListener('keyup',e=>key[e.code]=0,true);addEventListener('blur',()=>{for(const k in key)key[k]=0});
""")
rep("function emo(a){me.act=a;me.actT=2.6;if(a==='wave')say(me,'Hello!')}","function emo(a){me.act=a;me.actT=a==='dance'?5:2.6;if(a==='wave')say(me,'Hello!',1);event(a)}\nfunction shine(){if(me.shine>0)return;doShine(me);event('shine')}")
rep("function jump(){if(!seat&&me.y===0)me.vy=4.3}\n","function jump(){if(!seat&&me.y===0){me.vy=4.3;event('jump')}}\n")
rep("$('aW').onclick=()=>emo('wave');","$('aW').onclick=()=>emo('wave');$('aD').onclick=()=>emo('dance');$('aQ').onclick=shine;")
rep("function use(){if(!near||talking||!$('ward').hidden)return;near.f()}","function use(){if(!near||talking||!$('ward').hidden||!$('pan').hidden)return;near.f()}")
cut("  if(!seat){t(tea.x","  if((best&&best.n)!==","""  if(!seat){t(-.9,ZF+1.9,2.4,'Học bài trên bảng',lesson);t(-6.1,5.7,1.6,'Câu đố Giáng sinh',santaTalk);pals.forEach(p=>p.off||t(p.x,p.z,1.45,'Nói chuyện với '+p.name,()=>chat(p)));
    for(const p of peers.values())t(p.x,p.z,1.6,'Tương tác với '+p.name,()=>meet(p));
    SE.forEach((s,i)=>{if(!taken(i))t(s.x,s.z,s.k==='sleigh'?1.5:1.25,s.k==='sleigh'?'Lên xe tuần lộc':s.k==='study'?'Ngồi tự học':'Ngồi vào bàn',()=>sit(i))});
    t(-8.2,-.2,2.3,'Xem bảng vinh danh',honorPanel);if(AQ)t(QB.x-.35,QB.z+.75,1.35,'Xem bảng nhiệm vụ',questOpen);GPR.forEach(g=>t(g.tx,g.tz,1.3,g.n,()=>A.play.go(g.k)));DOORS.forEach(d=>t(d.x,ZB-.5,1.4,'Vào '+d.n,()=>say(me,d.v+' is coming soon!')))}
""")
rep("a.z=clamp(a.z,-Z+.45,Z-.4);","a.z=clamp(a.z,ZF+.45,ZB-.4);")
rep("for(const p of[tea,...pals]){if(p.sit)continue;","for(const p of[tea,santa,...pals]){if(p.sit||p.off)continue;")
rep("if(!$('ward').hidden)l=0;if(l>.12&&seat&&!talking)stand();","if(!$('ward').hidden||!$('pan').hidden)l=0;if(l>.12&&seat&&!talking)stand();")
rep("const sp=" if "const sp=" in js else "sp=(key.ShiftLeft?5.2:3.5)*dt","sp=(key.ShiftLeft?5.4:3.6)*dt")
rep("if(me.vy||me.y>0){","if(!seat&&(me.vy||me.y>0)){")
rep("const g=me.z<-Z+2.6&&Math.abs(me.x)<6.05?.2:0;","const g=me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;")
rep("if(me.x>-3.3)walkIn=0","if(me.x>-4.6)walkIn=0")
rep("  if(seat){gp.set(","  if(seat&&seat.k==='desk'&&!FC.state().running){gp.set(")
rep("gp.z=Math.min(gp.z,Z-.35);","")
rep(",port?1.25:1.75,-Z)}",",port?1.25:1.75,ZF)}")
rep("[gt.z,d.z,-Z+.3,Z-.3]","[gt.z,d.z,ZF+.3,ZB-.3]")
rep("gt.set(me.x,(me.g||0)+1.12+me.y*.4,me.z)","gt.set(me.x,(me.g||0)+1.12+(me.c.P.mount&&!me.sit?.5:0)+me.y*.4,me.z)")
rep("if(a!==me)a.c.root.visible=","if(a!==me)a.c.root.visible=!a.off&&")
# ---------- wardrobe ----------
rep("let look={skin:2,hood:0,tone:0,hair:0,hc:0};try{Object.assign(look,JSON.parse(localStorage.getItem('gt3d-look')||'{}'))}catch(e){}","const LK='gt3d-look-'+(A.me.id||'x');let look={skin:A.worn==null?2:A.worn,hood:A.hood||0,tone:0,hair:0,hc:0};try{Object.assign(look,JSON.parse(localStorage.getItem(LK)||'{}'))}catch(e){}if(!SK.some(k=>k.id===look.skin)||!A.owned(look.skin))look.skin=A.worn==null?2:A.worn;")
rep("localStorage.setItem('gt3d-look',","localStorage.setItem(LK,")
rep("dress(me);me.joyT=1.2;ward(","dress(me);me.joyT=1.2;if('skin'in p){const q=SHN[look.skin];if(q)boom(me,q[0],q[1],q[2],24);skBtn()}push(1);ward(")
rep("w.querySelectorAll('.grid button').forEach((b,i)=>b.classList.toggle('on',SK[i].id===look.skin))","w.querySelectorAll('.grid button').forEach(b=>b.classList.toggle('on',+b.dataset.id===look.skin))")
rep("  SK.forEach(s=>{const b=el('button',s.id===look.skin?'on':''),c=el('canvas');","  const own=SK.filter(s=>A.owned(s.id));\n  own.forEach(s=>{const b=el('button',s.id===look.skin?'on':''),c=el('canvas');b.dataset.id=s.id;")
rep("hr,el('h3','',`Trang phục (${SK.length} bộ, dựng lại từ skin pixel)`),g);","el('span'),hr,el('h3','',`Trang phục của em (${own.length} bộ)`),g);if(A.shop)w.append(btn('Mua thêm ở cửa hàng',()=>{$('wx').click();shop()},'sh'));")
rep("thumb({...look,skin:id},c)","thumb({...look,skin:id,xm:0},c)")
rep("$('ward').hidden=false;ward(1);faceCam=1}","closePan();$('ward').hidden=false;wrap.classList.add('w');ward(1);faceCam=1}")
rep("$('ward').hidden=true;faceCam=0}","$('ward').hidden=true;wrap.classList.remove('w');faceCam=0}")
# ---------- loop ----------
cut("let last=0,tt=0;function frame(now)","window.__none" if 0 else "\n\n" if 0 else "R.render(S,cam)}","")
js=js.replace("R.render(S,cam)}","",1)
extra=open('/tmp/p3d/extra.js',encoding='utf8').read()
import glob as _g,os as _o
_pf={_o.path.basename(f).split('-')[0]:_o.path.basename(f)[:-3] for f in _g.glob('/home/claude/english-journey/img/pets/*.js')}
extra=extra.replace('/*PETGAME*/',open('/tmp/p3d/petgame.js',encoding='utf8').read().replace('/*PETF*/',','.join(f"{k}:'{_pf[k]}'" for k in sorted(_pf,key=int))))
css=css.replace("html,body{height:100%}\nbody{margin:0;","#wrap{position:fixed;inset:0;").replace(":root{color-scheme:light;",":host{color-scheme:light;").replace("body.t ","#wrap.t ")
css+=open('/tmp/p3d/extra.css',encoding='utf8').read()
html=open('/tmp/p3d/ui.html',encoding='utf8').read()

# ---------- giao diện gọn ----------
import re as _re
i0=js.index("const Q=[['hi'"); j0=js.index("let me,tea,step=-1",i0)
js=js[:i0]+"""const Q0=[['les','Học bài trên bảng'],['san','Câu đố Giáng sinh'],['food','Ghé phòng Food'],['shop','Ghé cửa hàng'],['pal','Chào một bạn']],qd={};let goalK='les';
function quest(k){if(k)qd[k]=1;if(AQ){if(k){AQ.did(k);if(goalK===k)goalK=''}const C=AQ.chip();if(C){$('gn').textContent=C.done+'/'+C.all;$('gn').style.setProperty('--p',C.done/C.all*100+'%');$('gt').replaceChildren(el('span',C.xp?'gq':'',C.t+' '),C.xp?'+'+C.xp+' XP':'');$('ql').hidden=true;return}}const Q=Q0.filter(q=>q[0]!=='pal'||qd.pal||[...peers.values()].some(p=>!p.rm)),n=Q.filter(q=>qd[q[0]]).length,g=Q.find(q=>!qd[q[0]]);goalK=g?g[0]:'';$('gn').textContent=n+'/'+Q.length;$('gn').style.setProperty('--p',n/Q.length*100+'%');$('gt').textContent=g?g[1]:'Tự học thôi';$('ql').replaceChildren(...Q.map(([i,t])=>{const l=document.createElement('li');l.textContent=t;if(qd[i])l.className='ok';return l}))}
"""+js[j0:]
js=js.replace("$('bSnd').textContent='Giọng đọc: '","$('bSnd').lastChild.textContent='Giọng đọc: '")
# ---------- thú cưng, cửa hàng, nối web ----------
js=js.replace("function setLook(p){Object.assign(look,p);","function setLook(p){Object.assign(look,p);if('skin'in p&&A.onSkin)A.onSkin(p.skin);if('hood'in p&&A.onHood)A.onHood(p.hood);")
js=js.replace("if(!shown||e.ctrlKey","if(!shown||A.busy&&A.busy()||e.ctrlKey")
assert "A.onSkin(p.skin)" in js and "A.busy()" in js
js=js.replace("function kill(a){fxOff(a);","function kill(a){fxOff(a);petOff(a);")
js=js.replace("look.skin=A.worn==null?2:A.worn;","look.skin=A.worn==null?2:A.worn;if(A.keep)Object.assign(look,{skin:A.worn,hood:A.hood||0,pet:A.pet||0});else if(look.pet==null)look.pet=A.pet||0;",1)
# ---------- nhân vật bản nâng cấp ----------
C1=open('/tmp/p3d/char.js',encoding='utf8').read();C2=open('/tmp/p3d/avatar5.js',encoding='utf8').read()+open('/tmp/p3d/char2.js',encoding='utf8').read()
i0=js.index("/* ================= Khuôn mặt");j0=js.index("/* ================= TỦ SKIN",i0);js=js[:i0]+C1+"\n"+js[j0:]
i0=js.index("/* ================= Dựng 1 nhân vật chibi");j0=js.index("/* ================= Cảnh",i0);js=js[:i0]+C2+js[j0:]
js=js.replace("const S=new T.Scene();S.background","envInit();const S=new T.Scene();S.background",1)
assert "envInit();const S" in js
js=js.replace("bodyG.position.y=a.y+(a.sit?.15:","bodyG.position.y=a.y+(a.sit?.075:").replace("if(mt)bodyG.position.y+=.62","if(mt)bodyG.position.y+=.55")
i0=js.index("let tr,ts,tc;function thumb");j0=js.index("function setLook(p)",i0)
js=js[:i0]+"""let ts,tc,trt,tpx;const LUT=new Uint8ClampedArray(256);for(let i=0;i<256;i++){const v=i/255;LUT[i]=255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)}
/* ảnh nhỏ vẽ bằng chính bộ vẽ của phòng để dùng chung ánh phản chiếu */
function snap3(o3,c2,k=2){const w=208*k,h=229*k;if(!ts){ts=new T.Scene();ts.add(new T.HemisphereLight('#fff','#ffe0c4',2.1));const l=new T.DirectionalLight('#fff6e8',2.1);l.position.set(2.2,3.4,4);ts.add(l);const l2=new T.DirectionalLight('#bcd4ff',1.5);l2.position.set(-3,2.5,-3);ts.add(l2);tc=new T.PerspectiveCamera(28,208/229,.1,20);tc.position.set(0,1.05,4.3);tc.lookAt(0,.9,0);trt=new T.WebGLRenderTarget(w,h,{samples:4,type:T.HalfFloatType});tpx=new Uint16Array(w*h*4)}
  ts.add(o3);const old=R.getRenderTarget(),sh=R.shadowMap.autoUpdate,cc=new T.Color(),ca=R.getClearAlpha();R.getClearColor(cc);R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(trt);R.clear();R.render(ts,tc);R.readRenderTargetPixels(trt,0,0,w,h,tpx);R.setRenderTarget(old);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=sh;ts.remove(o3);
  const im=new ImageData(w,h),d=im.data,F=T.DataUtils.fromHalfFloat;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=((h-1-y)*w+x)*4,j=(y*w+x)*4,a=Math.min(1,F(tpx[i+3]));if(a<=.004)continue;for(let q=0;q<3;q++)d[j+q]=LUT[Math.min(255,Math.max(0,F(tpx[i+q])/a*255|0))];d[j+3]=a*255}
  const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(im,0,0);c2.width=w;c2.height=h;c2.getContext('2d').drawImage(t,0,0)}
function thumb(o,c2){const c=chibi(o);c.root.rotation.y=.42;snap3(c.root,c2,1);c.root.traverse(m=>{if(m.isMesh&&m.geometry!==faceGeo)m.geometry.dispose()})}
"""+js[j0:]
js=js.replace("for(let i=0;i<3&&jobs.length;i++){const[id,c]=jobs.shift()","for(let i=0;i<1&&jobs.length;i++){const[id,c]=jobs.shift()")
# ---------- chỉnh sau khi xem ----------
rep("a.shine>1.6?(a.shine-1.6)*7:0","a.act==='shine'&&a.shine>2?(a.shine-2)*TAU:0")
rep("a.y+a.c.top+(a.sit?.15:0),a.z);const d=v3.distanceTo(cam.position)","a.y+a.c.top+(a.sit?.15:0),a.z);if(a.stat)v3.set(-8.25,.02,a.z);const d=v3.distanceTo(cam.position)")
rep("Math.abs(v3.y)<1.3&&d<17;","Math.abs(v3.y)<1.3&&d<(a.stat?8:17);")
rep("L=dist*(port?1.2:1);","L=dist*(port?1.2:1);{const hx=d.x,hz=d.z,ox=gt.x+7.7,oz=gt.z-7.2,A2=hx*hx+hz*hz,B2=ox*hx+oz*hz,C2=ox*ox+oz*oz-3.4,D2=B2*B2-A2*C2;if(D2>0&&B2<0&&C2>0)L=Math.min(L,(-B2-Math.sqrt(D2))/A2)}")
rep("a.bub.style.visibility=v3.z<1&&","a.bub.style.visibility=v3.z<1&&Math.abs(v3.x)<1.1&&")
rep("let walkIn=3;","let walkIn=0;")
exec(open('/tmp/p3d/food_patch.py',encoding='utf8').read())
out="""/* ---------- Giao tiếp 3D: phòng học chung thời gian thực (three.js) ----------
   C3D.open(adapter) dựng phòng trong Shadow DOM nên không đụng CSS/ID của trang.
   adapter: { me:{id,name,owner}, owned(id), worn, hood, players(), focus, db, room, cfg, demo } */
window.C3D=(()=>{const C3D_BASE=((document.currentScript||{}).src||"js/class3d.js").replace(/class3d\\.js.*$/,"");const CSS=`%s`;
const HTML=`%s`;
let inst=null;
function mount(A){
const host=document.createElement('div');host.id='c3dHost';host.style.cssText='position:fixed;inset:0;z-index:2147482000';document.body.append(host);
const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style>'+HTML;
const $=i=>root.getElementById(i),wrap=$('wrap');let shown=true,raf=0;
wrap.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))e.stopPropagation()});
const T=window.THREE,PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),clamp=T.MathUtils.clamp;
%s
%s
return{show(){shown=true;host.style.display='';last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);push(1)},hide(){shown=false;if(OV&&OV.left)OV.left();hush();host.style.display='none';cancelAnimationFrame(raf);if(FC.state().running&&!A.keep)FC.pause();leave()},sync,cheer,play,pkBusy:()=>PKI?PKI.busy():0,pkSay(q,was){if(PKI&&PKI.busy()===2)return false;if(was&&PQ&&PQ.id!==was.id)return false;PQ=q;sent='';return true},pkAccept,dbg}}
return{open(A){if(inst){inst.show();return inst}return inst=mount(A)},get inst(){return inst}}})();
"""%(css.replace('\\','\\\\').replace('`','\\`'),html,js,extra)
open('/home/claude/english-journey/js/class3d.js','w',encoding='utf8').write(out)
