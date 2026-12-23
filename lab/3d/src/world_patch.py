# ---------- Nối "Thế giới 3D" (js/class3d-world.js, js/class3d-vocab.js, js/world-boot.js) vào lõi ----------
# Chạy sau gen.py và writing_patch.py:   python3 lab/3d/src/world_patch.py js/class3d.js
# Chạy nhiều lần cũng không sao. Mọi thay đổi chỉ có tác dụng khi trang bật thế giới 3D (A.world); lớp 3D cũ giữ nguyên.
import sys

path = sys.argv[1] if len(sys.argv) > 1 else 'js/class3d.js'
s = open(path, encoding='utf8').read()
if 'C3D_WORLD' in s:
    print('đã vá từ trước, không đổi gì'); sys.exit(0)


def R(a, b, n=1):
    global s
    assert s.count(a) == n, ('không khớp', s.count(a), a[:90])
    s = s.replace(a, b)


# 1. nơi ngoài trời tự lo ranh giới đi lại và chỗ máy quay được đứng
R("a.x=clamp(a.x,-X+.35,X-.35);a.z=clamp(a.z,ZF+.45,ZB-.4);", "if(rm&&FD&&FD.bound)FD.bound(a,r);else{a.x=clamp(a.x,-X+.35,X-.35);a.z=clamp(a.z,ZF+.45,ZB-.4)}")
R("for(const[o,v,lo,hi]of[[gt.x,d.x,", "for(const[o,v,lo,hi]of rm&&FD&&FD.lim?FD.lim(gt,d,L):[[gt.x,d.x,")

# 2. bạn cùng lớp: thêm các nơi mới, khu trung tâm rộng hơn phòng
R("const tx=num(q[0],-X,X),tz=num(q[1],ZF,ZB),", "const wd=s.r===5?34:s.r===7?70:0,tx=num(q[0],-X-wd,X+wd),tz=num(q[1],ZF-wd,ZB+wd),")
R("num(s.r,0,4)|0", "(r=>r===10?99:r)(num(s.r,0,10)|0)")

# 3. các nơi mới. Phòng 10 là phòng riêng: bạn đang ở phòng riêng của bạn thì không hiện ở phòng của em (đổi thành 99 ở dòng trên)
R("q:'write',v:[],at:[.2,5.6]}},RMOD=", "q:'write',v:[],at:[.2,5.6]},5:{f:'class3d-world.js',g:'C3D_WORLD',n:'Khu trung tâm',t:'Đang ra khu trung tâm…',bg:'#bfe8ff',sun:'#fff0cf',q:'hub',v:[],at:[0,12.5]},6:{f:'class3d-vocab.js',g:'C3D_VOCAB',n:'Phòng từ vựng',t:'Đang mở sổ từ…',bg:'#d8efe9',sun:'#fff1da',q:'voc',v:[],at:[0,6.2]},7:{f:'class3d-climb.js',g:'C3D_CLIMB',n:'Đường leo núi',t:'Đang lên núi…',bg:'#bfe8ff',sun:'#fff0cf',q:'climb',v:[],at:[0,6]},8:{f:'class3d-practice.js',g:'C3D_PRAC',n:'Khu tự luyện',t:'Đang mở khu tự luyện…',bg:'#ffe9c9',sun:'#fff1da',q:'prac',v:[],at:[0,6.2]},9:{f:'class3d-library.js',g:'C3D_LIB',n:'Thư viện',t:'Đang mở thư viện…',bg:'#e9dcc6',sun:'#fff1da',q:'lib',v:[],at:[0,6.2]},10:{f:'class3d-home.js',g:'C3D_HOME',n:'Phòng của em',t:'Đang về phòng của em…',bg:'#ffe1d6',sun:'#fff1da',q:'home',v:[],at:[0,6.2]}},RMOD=")
R("snap=true;if(me.pt){me.pt.x=me.x-.8;me.pt.z=me.z}", "snap=true;{const q=f&&f.spawn&&f.spawn(from,me);if(q)[yaw,pitch,dist]=q}if(me.pt){me.pt.x=me.x-.8;me.pt.z=me.z}")

# 4. trong thế giới 3D, ra khỏi phòng nào cũng về khu trung tâm
R("clamp,goRoom,event,", "clamp,goRoom:(n,tx)=>goRoom(!n&&A.world?(rm===4?8:5):n,tx),go:goRoom,peers,get rm(){return rm},event,")
R("const t=(x,z,r,n,f)=>{const d=", "const t=(x,z,r,n,f)=>{if(A.world&&rm&&n==='Về phòng học')n='Ra khu trung tâm';const d=")
R("t(-8.2,-.2,2.3,'Xem bảng vinh danh',honorPanel);", "t(-8.2,-.2,2.3,'Xem bảng vinh danh',honorPanel);if(A.world)t(-X+1.1,5.4,1.6,'Ra khu trung tâm',()=>goRoom(5));")
R("const G=[0,4,3,2,1].map(", "const G=(A.world?[5]:[0,4,3,2,1]).map(")

# 4b. nơi có đồi dốc: mặt đất cao thấp theo FD.gy(x,z); ngoài trời thì thú cưng và động tác nhào lộn không bị kéo về giữa phòng
R("const g=!rm&&me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;me.g=", "if(rm&&FD&&FD.gy){me.g=FD.gy(me.x,me.z);return}const g=!rm&&me.z<ZF+2.6&&Math.abs(me.x)<6.05?.2:0;me.g=")
R("const g=!a.rm&&a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;a.g=", "const g=a.rm&&a.rm===rm&&FD&&FD.gy?a.g=FD.gy(a.x,a.z):!a.rm&&a.z<ZF+2.6&&Math.abs(a.x)<6.05?.2:0;a.g=")
R("c.root.position.set(clamp(a.x+X1,-X+.4,X-.4)+v3.x,", "const wo=rm&&FD&&FD.bound;c.root.position.set((wo?a.x+X1:clamp(a.x+X1,-X+.4,X-.4))+v3.x,")
R("clamp(a.z+Z1,ZF+.4,ZB-.4)+v3.z)", "(wo?a.z+Z1:clamp(a.z+Z1,ZF+.4,ZB-.4))+v3.z)")
R("let tx=clamp(a.x+Math.sin(side)*gap,-X+.4,X-.4),tz=clamp(a.z+Math.cos(side)*gap,ZF+.5,ZB-.4);", "let tx=a.x+Math.sin(side)*gap,tz=a.z+Math.cos(side)*gap;if(!(rm&&FD&&FD.bound)){tx=clamp(tx,-X+.4,X-.4);tz=clamp(tz,ZF+.5,ZB-.4)}")
R("const g=!a.rm&&p.z<ZF+2.6&&Math.abs(p.x)<6.05?.2:0;p.in=", "const g=a.rm&&a.rm===rm&&FD&&FD.gy?FD.gy(p.x,p.z):!a.rm&&p.z<ZF+2.6&&Math.abs(p.x)<6.05?.2:0;p.in=")

# 5. chế độ nhẹ cho máy yếu: bỏ bóng đổ, giảm độ nét và hạt
R("return{show(){shown=true;", "const lite=v=>{R.shadowMap.enabled=!v;sun.castShadow=!v;qual=v||calm?.35:mob?.7:1;pr=Math.min(devicePixelRatio||1,v?(mob?1.15:1):mob?1.6:2);R.setPixelRatio(pr);W=0;S.traverse(m=>{if(m.isMesh)for(const q of[].concat(m.material))q.needsUpdate=true})};\nreturn{lite,show(){shown=true;")

# 6. mở lên là đứng ở khu trung tâm
R("$('load').remove();ready=true;", "if(A.world){const L=$('load');goRoom(A.world.at||5);setTimeout(()=>L.remove(),700)}else $('load').remove();ready=true;")
R("async function start(){\n", "async function start(){if(A.world){wrap.classList.add('wd');const L=$('load');L.style.background='#2a8fb8';L.firstChild.textContent=A.world.name;$('lt').textContent='Đang dựng thế giới của em…'}\n")

# 7. thế giới 3D là trang đầu: Thầy chỉ có mặt trước cả lớp khi tự vào phòng học, Food, Cửa hàng, Rạp phim, Writing; 3D hỏng thì về trang thường
R("lastS<gap)return;const s=state(),", "lastS<gap)return;const s=A.world&&A.me.owner&&(rm>4||moving)?{v:0}:state(),")
R("start().catch(e=>{console.error(e);", "start().catch(e=>{console.error(e);if(A.world){A.world.fail();return}")

open(path, 'w', encoding='utf8').write(s)
print('đã vá xong', path)
