# Bốn nơi lớn trên đảo, mỗi nơi một việc (chạy sau lab/cafe/khu_patch.py): phòng 16 là sảnh Trường học (js/class3d-school.js),
# mọi phòng học và trò chơi để học đều lùi về sảnh đó, còn Hải đăng, Cửa hàng, Phòng của em lùi thẳng ra đảo.   python3 lab/3d/src/places_patch.py js/class3d.js
import sys
f=sys.argv[1];s=open(f,encoding='utf8').read()
if 'C3D_SCHOOL' in s: sys.exit('đã có Trường học rồi')
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]); s=s.replace(a,b)
# phòng 16, tên đảo
R("q:'food',hi:\"I'm hungry!\",v:['w','v'],at:[.2,5.6]}},RMOD={}","q:'food',hi:\"I'm hungry!\",v:['w','v'],at:[.2,5.6]},16:{f:'class3d-school.js',g:'C3D_SCHOOL',n:'Trường học',t:'Đang mở cửa trường…',bg:'#fff0d2',sun:'#fff3e0',q:'school',v:[],at:[0,-1.5]}},RMOD={}")
R("n:'Khu trung tâm',t:'Đang ra khu trung tâm…'","n:'Đảo',t:'Đang ra đảo…'")
R("""/* sảnh và rạp phim khác nhau giữa hai thế giới nên đổi khu thì dựng lại */
const old5=n=>(n===5||n===3)&&RMOD[n]&&RMOD[n].z!==gz();""","""/* đảo và rạp phim khác nhau giữa hai thế giới, sảnh Trường học khác nhau ở cả ba khu, nên đổi khu thì dựng lại */
const trk=()=>A.world&&A.world.track?A.world.track():'',old5=n=>!!RMOD[n]&&((n===5||n===3)&&RMOD[n].z!==gz()||n===16&&RMOD[n].tk!==trk());
/* các phòng nằm trong Trường học: ra khỏi phòng là về sảnh trường, không ra thẳng đảo */
const INSCH=new Set([0,1,3,4,6,7,8,9,12,13,14,15]),up=()=>rm===4?8:INSCH.has(rm)?16:5;""")
R("if(gz())n={1:15,4:5,8:5,9:5,11:5,12:5,13:5}[n]||n;else n={14:1,15:1}[n]||n;","if(gz())n={1:15,4:16,8:16,9:16,13:16}[n]||n;else n={14:1,15:1,12:16}[n]||n;")
R("f.z=zAt;RMOD[n]=f;","f.z=zAt;f.tk=trk();RMOD[n]=f;")
R("goRoom:(n,tx)=>goRoom(!n&&A.world?(rm===4?8:5):n,tx),go:goRoom,","goRoom:(n,tx)=>goRoom(A.world&&(!n||n===5)?up():n,tx),go:(n,tx)=>goRoom(A.world&&n===5?up():n,tx),to:goRoom,get cur(){return FD},")
R("    if(f&&f.enter)f.enter();\n","    if(f&&f.enter)f.enter();if(A.world&&A.world.room)A.world.room(n);\n")
R("$('bHub').hidden=!A.world||n===5;","$('bHub').hidden=!A.world||n===5;$('bHub').lastChild.textContent=up()===16?'Trường học':up()===8?'Luyện thêm':'Ra đảo';wrap.classList.toggle('wrd',n===2||n===10);")
R("$('bHub').onclick=()=>goRoom(5);","$('bHub').onclick=()=>goRoom(A.world?up():5);")
R("if(A.world&&rm&&n==='Về phòng học')n='Ra sảnh';","if(A.world&&rm&&n==='Về phòng học')n=up()===16?'Về sảnh trường':'Ra đảo';")
R("num(s.r,0,15)","num(s.r,0,16)")
# phòng học chung giờ nằm trong trường: một cửa về sảnh, không còn bốn cửa đi lung tung
R("const DOORS=[","const DOORS=A.world?[{x:-.1,n:'Trường học',v:'School',c:'#35b39a',go:16}]:[")
R("DOORS[1].go=z?15:1;","if(A.world)return;DOORS[1].go=z?15:1;")
R("p={x:DOORS[1].x,z:ZB-.8}","p={x:(DOORS[1]||DOORS[0]).x,z:ZB-.8}")
R("c.fillText(d.go?'Vào chơi':'Sắp mở',w/2,300)","c.fillText(A.world?'Về sảnh':d.go?'Vào chơi':'Sắp mở',w/2,300)")
R("if(A.world)t(-X+1.1,5.4,1.9,'Ra sảnh',()=>goRoom(5));","if(A.world)t(-X+1.1,5.4,1.9,'Về sảnh trường',()=>goRoom(16));")
R("['pal','Chào một bạn']],qd={}","['pal','Chào một bạn']].filter(q=>!A.world||!/^(food|shop)$/.test(q[0])),qd={}")
# việc đã làm hôm nay: nấu xong một món
R("function event(k,to){","function event(k,to){if(k==='cook'&&A.world&&A.world.mark)A.world.mark('food');")
# Tủ đồ chỉ còn ở Cửa hàng và Phòng của em
R("#bLook{background:var(--coral);color:#3a0d06}","#bLook{background:var(--coral);color:#3a0d06}#wrap.wd:not(.wrd) #bLook{display:none!important}")
open(f,'w',encoding='utf8').write(s);print('đã có Trường học',len(s))
