#!/usr/bin/env python3
"""Nối bộ Chí Tôn Ánh Sáng của Thầy Long vào web.
python3 lab/long/patch.py            chép lab/long/long.js thành js/class3d-long.js; chưa nối thì nối vào class3d.js, class3d-boot.js, class3d-world.js
python3 lab/long/patch.py ra.json    ghi thêm danh sách sửa (old_text, new_text) để đưa lên web lớp, chỉ khi nối lần đầu"""
import json,os,shutil,sys
H=os.path.dirname(os.path.abspath(__file__));J=os.path.join(H,'..','..','js')
shutil.copyfile(os.path.join(H,'long.js'),os.path.join(J,'class3d-long.js'))
R=lambda n:open(os.path.join(J,n),encoding='utf8').read()
if 'C3D_LONG' in R('class3d.js'):print('đã nối sẵn, chỉ chép tệp');sys.exit()
EV="U9.value=performance.now()/1000%3600;run(t,w,k);w=0}};\n"
KIT="""/* bộ riêng của Thầy Long ở js/class3d-long.js; thiếu tệp thì Thầy mặc bộ 7 và đi bộ như thường */
SIG.TL=window.C3D_LONG?C3D_LONG({T,PI,TAU,CO,SI,abs,clamp,rnd,M,cyl,cone,sph,tor,box,oct,pl,flat9,cutM,band9,add9,tx9,starT,glowTex,rnk,trim9,skirt9,GD,EN,ez,sg,su,PK,boom,$,wrap,A,cam,calm,HT,OUT9,SKL,SHN,TRL,SIG,get me(){return me},get rm(){return rm},get FD(){return FD},get seat(){return seat},get talking(){return talking},get snd(){return snd},get OV(){return OV},get key(){return key},gz:()=>gz(),damAc:()=>damAc(),get dmK(){return dmK},set dmK(v){dmK=v}}):{sk:SK[7],arrive(){},land(){},fly(m){m.y=m.vy=0},peer(a){a.y=a.vy=0}};
"""
L=[
 # chỗ gọi tệp riêng, đặt ngay trước chỗ đóng gói hiệu ứng
 (EV+"})();",EV+KIT+"})();"),
 # dựng nhân vật
 ("const s=o.sk||SK.find(k=>k.id===o.skin)||SK[2],top=","const s=o.sk||(o.skin===90?SIG.TL.sk:SK.find(k=>k.id===o.skin))||SK[2],top="),
 # hiệu ứng của Thầy nhìn thấy từ xa hơn
 ("g.visible=a.c.root.visible&&d<17;","g.visible=a.c.root.visible&&d<(F.R||17);"),
 # Thầy luôn mặc bộ này; máy chưa tải lại vẫn nhận số bộ cũ nên không thấy Thầy mặc áo rách
 ("else if(look.pet==null)look.pet=A.pet||0;","else if(look.pet==null)look.pet=A.pet||0;if(A.me.owner)look.skin=90;"),
 ("function setLook(p){","function setLook(p){if(A.me.owner&&'skin'in p)p={...p,skin:90};"),
 ("if('skin'in p&&A.onSkin)A.onSkin(p.skin);","if('skin'in p&&A.onSkin&&p.skin!==90)A.onSkin(p.skin);"),
 ("const own=SK.filter(s=>A.owned(s.id));","const own=A.me.owner?[SIG.TL.sk]:SK.filter(s=>A.owned(s.id));"),
 ("l:[look.skin,look.hood,look.tone,","...(A.me.owner&&me.y>0?{y:r2(me.y)}:0),l:[look.skin===90?A.worn||7:look.skin,look.hood,look.tone,"),
 ("lk={skin:SK.some(k=>k.id===l[0])?l[0]:0,","lk={skin:s.o?90:SK.some(k=>k.id===l[0])?l[0]:0,"),
 # hiện ra: vừa vào web, vừa sang phòng
 ("say(a,'Hello everyone!',1)}\n","say(a,'Hello everyone!',1);if(ready&&s.o&&!gone(a))SIG.TL.arrive(a)}\n"),
 ("if(nr!==(a.rm|0)){a.rm=nr;a.x=tx;a.z=tz}","a.ty=s.o?num(s.y,0,14):0;if(nr!==(a.rm|0)){a.rm=nr;a.x=tx;a.z=tz;if(ready&&s.o&&!gone(a)&&!moving)SIG.TL.arrive(a)}"),
 ("  await new Promise(r=>setTimeout(r,200));cover(null);moving=false}","  await new Promise(r=>setTimeout(r,200));cover(null);moving=false;for(const a of[me,...peers.values()])if(!gone(a))SIG.TL.arrive(a)}"),
 ("a.tag.className='tag'+(ow?' t1':'');","a.tag.className='tag'+(ow?' t1 th':'');"),
 # bay
 ("function jump(){if(","function jump(){if(A.me.owner||"),
 ("function move(dt){if(rm&&FD&&FD.hold&&FD.hold(me,dt))return;","function move(dt){if(rm&&FD&&FD.hold&&FD.hold(me,dt)){if(me.fh)SIG.TL.land(me,dt);return}"),
 ("sp=(key.ShiftLeft?5.4:3.6)*dt;","sp=(key.ShiftLeft?5.4:3.6)*(me.fh>.3?1.55:1)*dt;"),
 ("  if(!seat&&(me.vy||me.y>0)){me.y+=me.vy*dt;","  if(A.me.owner)SIG.TL.fly(me,dt);else if(!seat&&(me.vy||me.y>0)){me.y+=me.vy*dt;"),
 ("if(rm&&FD&&FD.gy){me.g=FD.gy(me.x,me.z);return}","if(rm&&FD&&FD.gy){const q=FD.gy(me.x,me.z);me.g=me.fh>.3?(me.g||0)+(q-(me.g||0))*Math.min(1,dt*5):q;return}"),
 ("+me.y*.4,me.z);let d,L,q=pitch;","+me.y*(me.fh?1:.4),me.z);let d,L,q=pitch;"),
 ("a.ry+=q*Math.min(1,dt*12);if(a.vy||a.y>0){","a.ry+=q*Math.min(1,dt*12);if(a.owner)SIG.TL.peer(a,dt);else if(a.vy||a.y>0){"),
 ("const t=(x,z,r,n,f)=>{if(A.world&&rm&&n==='Về phòng học')","const t=(x,z,r,n,f)=>{if(me.fh>1.4)return;if(A.world&&rm&&n==='Về phòng học')"),
 # đang bay cao thì không ai đấm tới
 ("for(const p of peers.values()){if(damNo(p))continue;const dx=","for(const p of peers.values()){if(damNo(p)||p.fh>1.4||me.fh>1.4)continue;const dx="),
]
W=[("const dx=a.x-p.x,dz=a.z-p.z,c=CO(p.ry),s=SI(p.ry);let u=dx*c-dz*s,v=dx*s+dz*c;const w=p.w/2+r,h=p.d/2+r;if(Math.abs(u)>=w||Math.abs(v)>=h)continue;",
    "const dx=a.x-p.x,dz=a.z-p.z,c=CO(p.ry),s=SI(p.ry);let u=dx*c-dz*s,v=dx*s+dz*c;const w=p.w/2+r,h=p.d/2+r;if(Math.abs(u)>=w||Math.abs(v)>=h)continue;/* Thầy bay qua mái nhà */if(a.fh&&a.y>=p.h){a.flo=Math.max(a.flo||0,p.h+1.7);continue}")]
BO=[("window.C3D ? 0 : load(base + 'class3d.js')","window.C3D ? 0 : (window.C3D_LONG ? Promise.resolve() : Promise.resolve(load(base + 'class3d-long.js')).catch(function(){})).then(function(){ return load(base + 'class3d.js'); })")]
E={'js/class3d.js':L,'js/class3d-world.js':W,'js/class3d-boot.js':BO}
for n,q in E.items():
    t=R(n[3:])
    for a,b in q:
        assert t.count(a)==1,(n,t.count(a),a[:110])
for n,q in E.items():
    t=R(n[3:])
    for a,b in q:t=t.replace(a,b)
    open(os.path.join(J,n[3:]),'w',encoding='utf8').write(t)
if len(sys.argv)>1:json.dump({n:[{'old_text':a,'new_text':b}for a,b in q]for n,q in E.items()},open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,indent=1)
print('đã nối',sum(map(len,E.values())),'chỗ')
