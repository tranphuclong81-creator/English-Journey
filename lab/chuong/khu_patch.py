# Nối Đấu trường Chuông Vàng vào web. Chạy từ thư mục gốc, sau lab/3d/src/go.sh và lab/cafe/khu_patch.py: python3 lab/chuong/khu_patch.py
# Tệp nào đã nối rồi thì bỏ qua, nên chạy lại nhiều lần cũng không sao.
def ed(f,mark,L):
    s=open(f,encoding='utf8').read()
    if mark in s: print(f,'đã nối rồi'); return
    for i,(a,b) in enumerate(L):
        n=s.count(a); assert n==1,(f,i,n,a[:90]); s=s.replace(a,b)
    assert mark in s,f; open(f,'w',encoding='utf8').write(s); print(f,'đã nối')
ed('js/class3d.js','C3D_BELL',[
 ("q:'school',v:[],at:[0,-1.5]}},RMOD={}","q:'school',v:[],at:[0,-1.5]},17:{f:'class3d-bell.js',g:'C3D_BELL',pre:[['I8_PK_DATA','pk-data.js'],['I8_BELL_DATA','bell-data.js']],n:'Đấu trường Chuông Vàng',t:'Đang mở cổng đấu trường…',bg:'#2b6d8c',sun:'#ffe2b8',q:'bell',v:[],at:[0,14.6]}},RMOD={}"),
 ("n={1:15,4:16,8:16,9:16,13:16}[n]","n={1:15,4:16,8:16,9:16,13:16,17:5}[n]"),
 ("h:rm===14?MESH:null","h:rm===14||rm===17?MESH:null"),
 # đang thi thì không gửi động tác và biểu cảm: mỗi em chỉ gửi một gói nhỏ cho mỗi câu trả lời
 ("a:me.actT>0&&/^(clap","a:me.actT>0&&!(FD&&FD.lock)&&/^(clap"),
 ("m:me.moodT>0?Math.max","m:me.moodT>0&&!(FD&&FD.lock)?Math.max"),
 ("p:hid?[0,0,0]:","p:hid||FD&&FD.lock?[0,0,0]:"),
 ("wd=s.r===5?34:s.r===7?70:0","wd=s.r===5?34:s.r===7?70:s.r===17?16:0"),
 ("(num(s.r,0,16)|0)","(num(s.r,0,17)|0)"),
 # trong trận, đấu trường tự đặt chỗ đứng cho từng người
 ("function peerStep(a,dt){","function peerStep(a,dt){if(rm&&FD&&FD.hold&&a.rm===rm&&FD.hold(a,dt))return;"),
 ("function move(dt){","function move(dt){if(rm&&FD&&FD.hold&&FD.hold(me,dt))return;"),
])
ed('js/class3d-boot.js','bellKit',[
 ("  /* mở thẳng một màn từ trang Luyện tập","""  /* Đấu trường Chuông Vàng (js/class3d-bell.js): phần thưởng ghi vào sổ XP qua I8_BELLX (js/daily-tasks.js) */
  function bellKit(){ var X = window.I8_BELLX; return { prize: { 1: 'chọn 1 skin', 2: '+1000 XP', 3: '+500 XP', 4: '+500 XP', 5: '+500 XP' }, skins: function(){ return X && !own ? X.skins() : []; }, left: function(){ return X && !own ? X.left() : 0; }, win: function(r, id){ return X && !own ? X.win(r, id) : 0; }, pick: function(id){ return X && !own ? X.pick(id) : Promise.resolve(false); } }; }
  /* mở thẳng một màn từ trang Luyện tập"""),
 ("talk: talkKit(),","talk: talkKit(), bell: bellKit(),"),
])
ed('js/daily-tasks.js','I8_BELLX',[
 ("  /* cược bao nhiêu trận cũng được, nên sổ","""  /* Đấu trường Chuông Vàng, trận có thưởng do Thầy mở. Hạng nhất nhận một phiếu chọn skin (dòng bell_<mã trận>, sk: 1), dùng phiếu thì bộ đó ghi vào sổ như đã mua với giá 0.
     Hạng nhì 1000 XP, hạng ba 500 XP; hạng nhất đã có đủ mọi bộ thì nhận 2000 XP. Mỗi trận một dòng nên không nhận hai lần được */
  var BELLXP = { 1: 2000, 2: 1000, 3: 500, 4: 500, 5: 500 }; /* 4: bứt phá nhiều hạng nhất, 5: vé may mắn */
  function bellRows(f){ return Object.keys(ledger).map(function(k){ return ledger[k]; }).filter(f).length; }
  window.I8_BELLX = {
    ready: function(){ return I8_PKX.ready(); }, skins: function(){ return I8_OUTFIT.sale().filter(function(r){ return !r.own; }); },
    left: function(){ return this.ready() ? Math.max(0, bellRows(function(e){ return e.sk === 1 && String(e.code).indexOf('bell_') === 0; }) - bellRows(function(e){ return e.bell === 1 && String(e.code).indexOf('buy_s') === 0; })) : 0; },
    win: function(rank, gid){
      var code = 'bell_' + String(gid).replace(/[^\\w-]/g, '').slice(0, 40); if(!this.ready() || !BELLXP[rank] || bellRows(function(e){ return e.code === code; })) return 0;
      if(rank !== 1 || !this.skins().length){ award(code, BELLXP[rank], { r: rank }, 'Rung Chuông Vàng, ' + (rank === 4 ? 'bứt phá' : rank === 5 ? 'vé may mắn' : 'hạng ' + rank)); return rank; }
      var lid = dkey() + '_' + code, doc = { day: dkey(), code: code, xp: 0, sk: 1, r: 1, at: new Date().toISOString() }, ref = db.collection('books/' + me + '/xp').doc(lid); ledger[lid] = doc; ledV++;
      Promise.resolve(ref.set(doc)).catch(function(){ setTimeout(function(){ Promise.resolve(ref.set(doc)).catch(function(){ delete ledger[lid]; ledV++; }); }, 4000); }); return 1;
    },
    pick: function(id){
      var k = 's' + (id | 0), r = I8_OUTFIT.sale().filter(function(x){ return x.id === id; })[0], lid = dkey() + '_buy_' + k; if(!r || !this.left() || owned(k) || inflight[lid]) return Promise.resolve(false);
      inflight[lid] = 1; var doc = { day: dkey(), code: 'buy_' + k, xp: 0, cost: 0, bell: 1, at: new Date().toISOString() };
      return Promise.resolve(db.collection('books/' + me + '/xp').doc(lid).set(doc)).then(function(){ ledger[lid] = doc; ledV++; delete inflight[lid]; I8_OUTFIT.setSpec(id); return true; }, function(){ delete inflight[lid]; return false; });
    }
  };
  /* cược bao nhiêu trận cũng được, nên sổ"""),
])
ed('js/class3d-world.js','bellGate',[
 ("const arch={};function gateway(b){","""/* cổng nhỏ sang Đấu trường Chuông Vàng, đối diện cổng đổi khu. Communication chưa có */
const BG={x:-4.6,z:19.6,ry:Math.atan2(4.6,-5.6),ic:'M12 3v2M6 17h12l-1.6-2.4V10a4.4 4.4 0 0 0-8.8 0v4.600zM10 19.500a2 2 0 0 0 4 0'},BGO=!GZ;function bellGate(b){const{x,z,ry}=BG,c=CO(ry),s=SI(ry),at=(X,Y,Z)=>[x+X*c+Z*s,Y,z-X*s+Z*c],put=(g,k,X,Y,Z,rz=0,rx=0,...q)=>{const v=at(X,Y,Z);b.add(g,k,v[0],v[1],v[2],rx,ry,rz,...q)},R='#b3261e',Y1='#f2b92e';
 for(const k of[-1,1]){put(cyl(.17,.2,2.9,14),R,k*1.15,1.45,0);put(cyl(.23,.23,.12,14),Y1,k*1.15,2.55,0);put(cyl(.23,.23,.12,14),Y1,k*1.15,.62,0);put(rb(.62,.34,.62,.07,3),'#f3dfbd',k*1.15,.17,0)}put(rb(2.75,.26,.3,.05,3),R,0,2.78,0);put(rb(2.5,.08,.36,.03,2),Y1,0,2.62,0);
 for(let i=0;i<13;i++){const u=i/6-1,l=Math.pow(Math.abs(u),3)*.42;for(const f of[-1,1])put(rb(.27,.09,.62,.03,2),i%2?'#c9502f':'#b8432a',u*1.72,3.12+l,f*.27,-u*Math.abs(u)*.2,f*.42)}put(rb(3.0,.14,.17,.05,3),'#e2c48f',0,3.3,0);
 for(const[r,h,y]of[[.16,.12,2.36],[.33,.3,2.2],[.38,.34,1.92],[.44,.2,1.68],[.5,.09,1.56]])put(cyl(r*.94,r,h,22),Y1,0,y,0);for(const[r,y]of[[.385,2.04],[.43,1.78]])put(tor(r,.022),'#ffe27a',0,y,0,0,PI/2);put(cyl(.035,.035,.24,8),'#7a3a1e',0,2.5,0);put(sph(.09,10,8),'#c98a1a',0,1.5,0)}
const arch={};function gateway(b){"""),
 ("if(W.gate){const b2=new Build();gateway(b2);","if(W.gate||BGO){const b2=new Build();if(W.gate)gateway(b2);if(BGO)bellGate(b2);"),
 ("q.p={enter:W.gate};hits.push(q)}}","q.p={enter:W.gate};hits.push(q)}}if(BGO){const q=new T.Mesh(new T.BoxGeometry(3.2,3.6,1));q.position.set(BG.x,1.8,BG.z);q.rotation.y=BG.ry;q.updateMatrixWorld(true);q.p={enter:()=>K.go(17)};hits.push(q)}"),
 ("t(GT.x+s*1.1,GT.z+c*1.1,1.7,'Đổi khu học',W.gate)}}","t(GT.x+s*1.1,GT.z+c*1.1,1.7,'Đổi khu học',W.gate)}if(BGO)t(BG.x+SI(BG.ry)*1.2,BG.z+CO(BG.ry)*1.2,1.7,'Vào Đấu trường Chuông Vàng',()=>K.go(17))}"),
 ("if(from===11&&LHO){first=false;","if(from===17){first=false;me.x=BG.x+SI(BG.ry)*2;me.z=BG.z+CO(BG.ry)*2;me.ry=BG.ry;return[BG.ry+PI,.3,6.2]}if(from===11&&LHO){first=false;"),
 (" const N=el('div','nv'),ic=(d,c)=>"," if(BGO){const q=el('button','mpt');q.type='button';q.append(el('i'),el('span','','Đấu trường Chuông Vàng'+(cnt[17]?' · '+cnt[17]+' bạn':'')));q.firstChild.style.background='#c8322a';q.onclick=()=>{K.closePan();K.to(17)};b.append(q)}\n const N=el('div','nv'),ic=(d,c)=>"),
])
