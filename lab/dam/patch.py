# Nút Đấm bạn trong thế giới 3D. Chạy từ thư mục gốc, sau lab/chuong/khu_patch.py: python3 lab/dam/patch.py
# Mã nguồn ở lab/dam/dam.js; chạy lại thì đoạn cũ được thay bằng đoạn mới.
f='js/class3d.js';s=open(f,encoding='utf8').read();src=open('lab/dam/dam.js',encoding='utf8').read().rstrip('\n')+'\n/* ==== hết phần đấm bạn ==== */\n'
A='/* ================= Đấm bạn =================';Z='/* ==== hết phần đấm bạn ==== */\n'
if A in s: i=s.index(A);j=s.index(Z)+len(Z);s=s[:i]+src+s[j:];print('đã thay mã đấm bạn')
else:
    L=[
    ('let last=0,tt=0,acc=0,fr=0,slow=0,ready=false;\n',src+'let last=0,tt=0,acc=0,fr=0,slow=0,ready=false;\n'),
    # nét mặt: đau thì nhắm tịt mắt, choáng thì mắt đảo vòng
    ("lo:{uo:1.03,by:.55,bt:-.85,mw:.6,mc:-.32,bl:.4,wv:.5,ps:.92}}","lo:{uo:1.03,by:.55,bt:-.85,mw:.6,mc:-.32,bl:.4,wv:.5,ps:.92},dau:{uo:0,lt:-.6,by:-.5,bt:-1.1,mw:.78,mc:-.9,mo:.62,mr:.35,bl:1.4,tr:.5,wv:.6},choang:{uo:1.12,ps:.66,by:.6,bt:-.6,mw:.72,mc:-.2,mo:.42,mr:.5,bl:1.1,wv:.9}}"),
    ("if(A.emo==='ngai'&&Math.sin(t*.9)>.72){gx*=-.15;gy=.1}","if(A.emo==='ngai'&&Math.sin(t*.9)>.72){gx*=-.15;gy=.1}if(A.emo==='choang'){gx=Math.cos(t*7.5)*.85;gy=Math.sin(t*7.5)*.75}"),
    ("if(a.shine>0){const u=1-a.shine/SD","if(a.dau>0||a.choa>0){if(a.dau>0)a.dau-=a.avD;e=a.dau>0?'dau':'choang'}else if(a.shine>0){const u=1-a.shine/SD"),
    ("if(a.act==='five'){rx=-2.2;rz=.05}","if(a.act==='five'){rx=-2.2;rz=.05}if(a.act==='dam'){rx=-1.52;rz=.03;lx=-.5}"),
    ("avStep(a,dt,t);if(a.c.s.xp)","avStep(a,dt,t);damStep(a,dt,t);if(a.c.s.xp)"),
    ("function kill(a){","function kill(a){if(a.mz&&a.mz.L)for(const q of a.mz.L){q.b.dispose();q.d&&q.d.dispose()}"),
    # gửi và nhận: x là chuỗi cú đấm trên đầu mình
    ("k:A.quest?A.quest.doing():'',m:","k:A.quest?A.quest.doing():'',...(me.mz&&me.mz.h?{x:me.mz.h}:0),m:"),
    ("if(e&&typeof e.n==='number'&&e.n!==a.ev){a.ev=e.n;if(okAct","if(e&&typeof e.n==='number'&&e.n!==a.ev){a.ev=e.n;if(e.k==='dam')damHear(a,e,!!myPeer&&e.to===myPeer);else if(okAct"),
    ("a.h=s.h&&typeof s.h==='object'?s.h:null;","a.h=s.h&&typeof s.h==='object'?s.h:null;{const x=typeof s.x==='string'?s.x.replace(/[^0-7]/g,'').slice(-DMX):'';if(x!==(a.mx||'')){a.mx=x;damSet(a,x)}}"),
    ("guide(tt);camera(dt);findNear();","guide(tt);camera(dt);damShake(dt);findNear();damBtn();"),
    ("HT5.value=tt;fxRun(dt);","HT5.value=tt;fxRun(dt);damRun(dt);"),
    ("if(k==='KeyE')use();","if(k==='KeyE')use();if(k==='KeyF')damGo();"),
    ("cam);FD.click(RC0)}","cam);if(!damTap(RC0))FD.click(RC0)}"),
    ("$('use').onclick=use;","$('use').onclick=use;$('aP').onclick=()=>damGo();"),
    ("const dbg={pkOpen,","const dbg={damSet,damDo,damGo,damHit,damHeal,damFind,damStep,pkOpen,"),
    ("const roomKit=()=>({","const roomKit=()=>({dam:{do:damDo,swing:damSwing,go:damGo,dir:damDir,snd:damSnd,pop:damPop,heal:damHeal,hit:damHit},"),
    # nút
    ('<button id="use" type="button" hidden></button>','<button id="use" type="button" hidden></button><button id="aP" type="button" hidden><kbd>F</kbd><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 3.500h7A4.500 4.500 0 0 1 19 8v4.200a4 4 0 0 1-2.500 3.700V17h-9v-2.200l-2.800-2.600a2.300 2.300 0 0 1 2.800-3.600Z"/><path d="M7.500 18.500h9V21h-9zM8 8.600c2.200.2 3.600 1.300 4 3.400" /></svg><span></span></button>'),
    ("#aQ{background:linear-gradient","#aP{background:#e8352c;color:#fff;font-weight:800;box-shadow:0 4px 0 #9c1d17;display:flex;align-items:center;gap:7px;justify-self:end;min-height:48px;padding:6px 17px 6px 13px}#aP[hidden]{display:none}#aP:active{transform:translateY(3px) scale(.96);box-shadow:0 1px 0 #9c1d17}#aP svg{width:25px;height:25px;fill:#ffd9d2;stroke:#fff;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}#aP kbd{background:#7f1510;color:#fff}\n#aQ{background:linear-gradient"),
    ]
    for i,(a,b) in enumerate(L):
        n=s.count(a); assert n==1,(i,n,a[:90]); s=s.replace(a,b)
    print('đã nối nút đấm bạn')
open(f,'w',encoding='utf8').write(s)
