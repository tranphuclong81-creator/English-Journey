# ---------- Bạn đồng hành, việc đang làm của nhau, cửa ra sảnh ----------
# Chạy sau world_patch.py:   python3 lab/3d/src/pals_patch.py js/class3d.js   (chạy nhiều lần cũng không sao)
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'C3D_PALS' in s:
    print('đã vá từ trước, không đổi gì'); sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:90])
    s = s.replace(a, b)


# 1. mỗi em gửi kèm việc đang làm (d) và cử chỉ đang diễn (a), nên bạn khác thấy cả lúc em đang mở bài tập
R("function state(){const f=FC.state();return{v:1,", """/* việc đang làm: chỉ gửi mã, chữ hiện ra lấy ở đây */
const DO={st:'đang tự học',wk:'đang làm bài tuần',rd:'đang làm Reading',ls:'đang làm Listening',wr:'đang viết bài',sp:'đang luyện Speaking',voc:'đang ôn từ',word:'đang thêm từ mới',game:'đang chơi trò từ vựng',doc:'đang xem tài liệu',kho:'đang làm bài luyện',mine:'đang xem tiến độ',look:'đang thay đồ',chat:'đang nhắn tin',cook:'đang nấu ăn',shop:'đang xem đồ',film:'đang lồng tiếng',shower:'đang viết ở vòi sen',web:'đang xem bài'};
function doing(){const w=A.world;if(!w)return'';const d=w.doing&&w.doing();if(d)return d;if(!$('ward').hidden)return'look';if(!$('chat').hidden&&host.shadowRoot.activeElement===$('ci'))return'chat';if(rm&&FD&&(FD.focus||FD.own))return{1:'cook',2:'shop',3:'film',4:'shower'}[rm]||'';if(panK==='voc'||panK==='book')return'voc';return''}
function state(){const f=FC.state();return{v:1,d:doing(),a:me.actT>0&&/^(clap|five|hand|wave|dance)$/.test(me.act)?me.act:'',""")
R("a.fend=num(s.f,0,1e11);", "a.fend=num(s.f,0,1e11);a.do=typeof s.d==='string'&&Object.hasOwn(DO,s.d)?s.d:'';if((s.a==='clap'||s.a==='five')&&a.act!==s.a&&!gone(a)){a.act=s.a;a.actT=1.8;a.joyT=1.8}")
R("left>0?'Tự học · còn '+Math.ceil(left/60)+' phút':a.bg", "a.do?DO[a.do]:left>0?'Tự học · còn '+Math.ceil(left/60)+' phút':a.bg")
# đứng làm bài: tay cầm sách, đầu cúi
R("const wr=a.sit&&a.peer&&(a.bg||a.fend>Date.now()/1000);if(wr){", "const wr=a.sit&&a.peer&&(a.bg||a.do||a.fend>Date.now()/1000),rd=!a.sit&&a.peer&&a.do&&a.walk<.1;if(rd){lx=-1.12+Math.sin(t*1.7+a.x)*.04;rx=-1.12+Math.sin(t*6+a.z)*.05;lz=-.16;rz=.16}if(wr){")
R(":wr?.2:a.sit?-.1:0;", ":wr||rd?.2:a.sit?-.1:0;")
# mở một trang bài tập thì em vẫn đứng nguyên chỗ cũ trong mắt các bạn
R("return{lite,show(){", "return{lite,here:()=>ready&&me?{...state(),w:0}:null,show(){")

# 2. bạn đồng hành (js/class3d-pals.js)
R("function crowd(){if(tea)quest()}", """function crowd(){if(tea)quest()}
const takenReal=i=>[...peers.values()].some(p=>p.seat===i&&!p.bg);
const PAL=A.world&&window.C3D_PALS?C3D_PALS({A,DO,SE,SK,mob,peers,actor,kill:a=>kill(a),say,talk:d=>talk(d),endTalk:()=>endTalk(),event:(k,t)=>event(k,t),fiveFx,shine:a=>doShine(a),taken:takenReal,walk:a=>walkable(a),ground:(a,dt)=>{if(rm&&FD&&FD.gy)return FD.gy(a.x,a.z);const g=!rm&&a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;return(a.g||0)+(g-(a.g||0))*Math.min(1,dt*14)},get rm(){return rm},get me(){return me},get seat(){return seat},get ready(){return ready&&!moving}}):null;
if(PAL)A.world.pals=PAL;""")
R("const taken=i=>[...peers.values()].some(p=>p.seat===i&&!p.bg);", "const taken=i=>takenReal(i)||!!PAL&&PAL.seat(i);")
R("function event(k,to){ev={n:ev.n+1,k,to:to||''};push(1)}", "function event(k,to){ev={n:ev.n+1,k,to:to||''};if(PAL)PAL.heard(k,me,to);push(1)}")
R("react(a,e.k,e.to===myPeer&&myPeer)", "react(a,e.k,e.to===myPeer&&myPeer),PAL&&!gone(a)&&PAL.heard(e.k,a,e.to)")
R("if(okAct[e.k]&&(!gone(a)||e.k==='invite'))react(a,e.k,e.to===myPeer&&myPeer),PAL&&!gone(a)&&PAL.heard(e.k,a,e.to)", "if(okAct[e.k]&&(!gone(a)||e.k==='invite')){react(a,e.k,e.to===myPeer&&myPeer);if(PAL&&!gone(a))PAL.heard(e.k,a,e.to)}")
R("for(const p of peers.values())peerStep(p,dt);for(const a of actors){const h=gone(a);", "for(const p of peers.values())peerStep(p,dt);if(PAL)PAL.step(dt);for(const a of actors){const h=gone(a);")
R("if(p.rm===rm)t(p.x,p.z,1.9,'Tương tác với '+p.name,()=>meet(p));", "if(p.rm===rm)t(p.x,p.z,1.9,'Tương tác với '+p.name,()=>meet(p));if(PAL&&!FD.focus)PAL.near(t);")
R("if(!p.rm)t(p.x,p.z,1.6,'Tương tác với '+p.name,()=>meet(p));", "if(!p.rm)t(p.x,p.z,1.6,'Tương tác với '+p.name,()=>meet(p));if(PAL)PAL.near(t);")
R("const from=rm;rm=n;me.rm=n;", "const from=rm;if(PAL)PAL.clear();rm=n;me.rm=n;")
R("$('on').textContent=A.room?(n+' người trong phòng'):'Chưa nối được phòng chung'", "$('on').textContent=!A.room?'Chưa nối được phòng chung':A.world?([...peers.values()].filter(p=>(p.rm|0)===rm).length+1+(PAL?PAL.size:0))+' bạn ở đây':n+' người trong phòng'")
R("function endTalk(){talking=null;", "function endTalk(){talking=null;if(PAL)PAL.shut();")
R("function openChat(foc){", "function openChat(foc){count();")

# 3. bảng vinh danh có thêm tên các bạn đồng hành (chỉ lúc hiện bảng)
R(".filter(r=>r.v>0).sort((a,b)=>b.v-a.v)}\nconst val=", ".filter(r=>r.v>0).sort((a,b)=>b.v-a.v)}\nconst rank=(k,n)=>{const r=rank0(k,n);if(!A.world||!window.I8_PALS)return r;const e=wkS(n);e.setDate(e.getDate()+6);return I8_PALS.mix(r,dk(wkS(n)),dk(e),k==='x')};\nconst val=")
R("function rank(k,n){return(A.players()||[])", "function rank0(k,n){return(A.players()||[])")
R("l.append(q)});b.append(l);", "l.append(q)});b.append(l);if(r.some(x=>x.p.pal))b.append(el('p','sm','Bảng có cả các bạn đồng hành trong game.'));")

# 4. phòng học có cửa ra sảnh: khung cửa mở nhìn thấy đảo, bảng tên phát sáng, và nút "Ra sảnh" ở mọi phòng
R("function buildRoom(){\n", "const WLD=!!A.world;\nfunction buildRoom(){\n")
R("wreath(-X+.18,1.95,5.4,.36,PI/2);", """if(!WLD)wreath(-X+.18,1.95,5.4,.36,PI/2);else{
    plane(canvasTex(300,510,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#58bdf0');g.addColorStop(.62,'#d8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const[x,y,r]of[[70,96,26],[104,84,34],[140,98,24],[214,168,20],[240,160,26]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillStyle='#7ccf6a';c.beginPath();c.ellipse(w/2,h+30,w*.95,210,0,0,7);c.fill();c.fillStyle='#ffe3a8';c.beginPath();c.moveTo(w*.3,h);c.lineTo(w*.46,h-170);c.lineTo(w*.56,h-170);c.lineTo(w*.74,h);c.fill();for(const[x,y,q,r]of[[62,330,'#ff9d4d','#e8505a'],[236,322,'#a98bf0','#5b43ab']]){c.fillStyle=q;c.fillRect(x-34,y-38,68,60);c.fillStyle=r;c.beginPath();c.moveTo(x-44,y-38);c.lineTo(x,y-78);c.lineTo(x+44,y-38);c.fill();c.fillStyle='#fff3d0';c.fillRect(x-10,y-14,20,36)}}),1.42,2.44,-X+.155,1.27,5.4,PI/2);
    D.add(rb(.16,.62,2.1,.07),'#ffc53d',-X+.14,3.16,5.4);plane(canvasTex(640,176,(c,w,h)=>{c.fillStyle='#ffc53d';c.fillRect(0,0,w,h);c.fillStyle='#2b2440';c.textAlign='center';c.font='800 118px "Baloo 2"';c.fillText('Ra sảnh',w/2+46,128);c.lineWidth=20;c.lineCap=c.lineJoin='round';c.strokeStyle='#2b2440';c.beginPath();c.moveTo(118,88);c.lineTo(42,88);c.moveTo(74,54);c.lineTo(40,88);c.lineTo(74,122);c.stroke()}),1.96,.54,-X+.235,3.16,5.4,PI/2)}""")
R("t(-X+1.1,5.4,1.6,'Ra khu trung tâm',()=>goRoom(5))", "t(-X+1.1,5.4,1.9,'Ra sảnh',()=>goRoom(5))")
R("n='Ra khu trung tâm'", "n='Ra sảnh'")
R("""<b id="gt"></b></button><ul id="ql" hidden></ul></div>""", """<b id="gt"></b></button><ul id="ql" hidden></ul><button id="bHub" type="button" hidden><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg><span>Ra sảnh</span></button></div>""")
R("#btns>button span{white-space:nowrap}", ".lf{position:relative}#bHub{position:absolute;left:0;top:calc(100% + 8px);display:flex;align-items:center;gap:4px;min-height:44px;padding:4px 16px 4px 8px;border-radius:99px;background:var(--paper);color:inherit;font-size:15px;font-weight:800;box-shadow:0 4px 0 #2b244026}#bHub span{white-space:nowrap}#bHub[hidden]{display:none}@media(max-width:700px){#bHub{top:calc(100% + 72px)}}#ql:not([hidden])~#bHub{display:none}#btns>button span{white-space:nowrap}")
R("$('bShop').onclick=()=>rm===2?shop():goRoom(2);", "$('bShop').onclick=()=>rm===2?shop():goRoom(2);$('bHub').onclick=()=>goRoom(5);")
R("quest();push(1);\n    if(f&&f.enter)", "quest();push(1);$('bHub').hidden=!A.world||n===5;\n    if(f&&f.enter)")

open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
