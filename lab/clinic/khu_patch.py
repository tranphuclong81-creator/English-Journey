# Nối Phòng khám (phòng 18) vào web. Chạy từ thư mục gốc, sau lab/chuong/khu_patch.py: python3 lab/clinic/khu_patch.py
# Cửa "Nhà hàng" ở sảnh trường của Communication thành cửa "Nhập vai", mở ra bảng chọn nơi: Nhà hàng, Phòng khám. Sau này thêm nơi nhập vai mới thì thêm vào ROLE trong js/world-boot.js.
def ed(f,mark,L):
    s=open(f,encoding='utf8').read()
    if mark in s: print(f,'đã nối rồi'); return
    for i,(a,b) in enumerate(L):
        n=s.count(a); assert n==1,(f,i,n,a[:90]); s=s.replace(a,b)
    assert mark in s,f; open(f,'w',encoding='utf8').write(s); print(f,'đã nối')
ed('js/class3d.js','C3D_CLINIC',[
 ("at:[0,14.6]}},RMOD={}","at:[0,14.6]},18:{f:'class3d-clinic.js',g:'C3D_CLINIC',pre:[['I8_SPEAK','speak.js'],['C3D_CLINICT','clinic-talk.js']],n:'Phòng khám',t:'Đang mở cửa phòng khám…',bg:'#e6f5f0',sun:'#fff4e2',q:'clinic',v:[],at:[0,6.6]}},RMOD={}"),
 ("n={14:1,15:1,12:16}[n]||n","n={14:1,15:1,12:16,18:16}[n]||n"),
 ("INSCH=new Set([0,1,3,4,6,7,8,9,12,13,14,15])","INSCH=new Set([0,1,3,4,6,7,8,9,12,13,14,15,18])"),
 ("(num(s.r,0,17)|0)","(num(s.r,0,18)|0)"),
])
ed('js/world-boot.js',"k: 'role'",[
 ("{ k: 'rest', n: 'Nhà hàng', rm: 14, c: '#f0648f', s: 'Nói với khách' }, {","{ k: 'role', n: 'Nhập vai', c: '#f0648f', s: 'Nhà hàng, Phòng khám', sub: ROLE }, {"),
 ("  function nav(){\n","  /* nơi nhập vai của Communication: mỗi nơi một phòng 3D, học sinh đóng vai và nói tiếng Anh như ngoài đời */\n  var ROLE = [{ k: 'rest', n: 'Nhà hàng', rm: 14, c: '#f0648f', s: 'Phục vụ, đầu bếp, khách' }, { k: 'clinic', n: 'Phòng khám', rm: 18, c: '#2f9f88', s: 'Bác sĩ, bệnh nhân' }];\n  function nav(){\n"),
 ("if(q.rm == null && !q.f){","if(q.sub) q.sub.forEach(function(z){ z.ic = IC[z.k]; }); else if(q.rm == null && !q.f){"),
 ("    pk: 'M5 4l10 10","    role: 'M4 5c5 2 11 2 16 0v7c0 5-4 8-8 9-4-1-8-4-8-9zM8 10h2.500M13.500 10H16M8.500 14.500c2 2 5 2 7 0', clinic: 'M6 3v5a5 5 0 0 0 10 0V3M11 13v3a5 5 0 0 0 9 2M20 14a2 2 0 1 0 0 .01',\n    pk: 'M5 4l10 10"),
])
ed('js/class3d-school.js','q.sub',[
 ("enter=q=>q.f?q.f():K.to(q.rm);","enter=q=>q.sub?K.pan('t2','Em muốn nhập vai ở đâu?').append(tiles(q.sub)):q.f?q.f():K.to(q.rm);"),
])
ed('js/class3d-world.js','q.sub||q',[
 ("for(const q of T1.l){const e=el('button',q.rm===vn?'me':'')","for(const q of T1.l.flatMap(q=>q.sub||q)){const e=el('button',q.rm===vn?'me':'')"),
])
