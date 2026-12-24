# Vá js/class3d-film.js (bản có thu giọng, chọn tệp ghi âm): thêm 8 phim 2 phút D13-D20 (js/class3d-film2.js), đường ngữ điệu, Xưởng phim (studio5.js cùng thư mục).
# 12 phim cũ và cách thu giọng giữ nguyên.   python3 lab/3d/src/film5_patch.py js/class3d-film.js
import sys,os
f=sys.argv[1];s=open(f,encoding='utf8').read();H=os.path.dirname(os.path.abspath(__file__))
if 'openStudio' in s: sys.exit('đã vá rồi')
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
src=open(H+'/studio5.js',encoding='utf8').read();P={}
for q in src.split('//@@')[1:]:
    k,v=q.split('\n',1);P[k.strip()]=v.rstrip('\n')
# --- phim dài nạp riêng, chỉ khi mở tới
R("async function makeShow(I,cast,takes){",P['x2']+"\nasync function makeShow(I,cast,takes){")
R("t+=i?(def.gap&&def.gap[i]!=null?def.gap[i]:.5):0;L.push({i,","t+=i?gapOf(def,I.L,i):0;L.push({src:l,p:l.p,st:l.st,tn:l.tn,i,")
R("try{await getData();cur1=D_(id)||DATA[0];","try{await Promise.all([getData(),getVL(),+id.slice(1)>12?getX2():0]);cur1=D_(id)||DATA[0];")
# --- tiếng
R("const L={cafe:30,station:30,street:30,airport:30,rain:30,party:32}[n];","const L={cafe:30,station:30,street:30,airport:30,rain:30,party:32}[n];if(!L)return;")
R("go(){to(1320,0,.28,.14)}};if(X[n])X[n]()}","go(){to(1320,0,.28,.14)},"+P['fx']+"};if(X[n])X[n]()}")
# --- màn thu giọng: đường lên xuống của câu mẫu và của em
R("const s=el('span','',w);p.append(s,' ');const q=","const s=el('span',l.p&&l.st&&l.st.includes(i)?'sx':'',w);p.append(s,' ');const q=")
R("k=karText(l),msg=el('div','fme'),last=i===L.length-1;kar=null;box.append(head2(l,i),k,el('div','fmv',l.vi),msg);",
  "k0=karText(l),tb=l.p&&VL?tuneBox(l):null,k={at:f=>{k0.at(f);if(tb)tb.at(f)}},you=()=>{const v=tb&&!noMic&&tkGet(cur1.id,role,l.i);if(!v)return'';const j=VL.judge(l.p,to16(v.pcm,SR0),l.d0,{tn:l.tn,peak:peakOf(l)});tb.you(j);return j.tip||''},msg=el('div','fme'),last=i===L.length-1;kar=null;box.append(head2(l,i),k0,...(tb?[tb]:[]),el('div','fmv',l.vi),msg);requestAnimationFrame(you);")
R("msg.textContent='Giọng của em đây!';","msg.textContent=you()||'Giọng của em đây!';")
R("mode==='rec'?H<700?198:214","mode==='rec'?(H<700?198:214)+(tuneOn()?50:0)")
R("Math.round(H*(mode==='rec'?.4:.5))","Math.round(H*(mode==='rec'?tuneOn()?.34:.4:.5))")
R("function layout(){","const tuneOn=()=>!!(VL&&role&&cur1&&(mine()[RI]||{}).p);\nfunction layout(){")
R("h.append(d);return h}","if(L.length>14)d.classList.add('mn');h.append(d);return h}")
# --- xưởng phim
R("function layout(){const W=innerWidth,H=innerHeight,port=W<H,big=mode==='list'||mode==='help'||mode==='tape';let ph;if(port){const fh=","function layout(){const W=innerWidth,H=innerHeight,port=W<H,big=mode==='list'||mode==='help'||mode==='tape';let ph;if(port){const fh=mode==='st'?Math.min(Math.round(W/1.7),Math.round(H*.3)):")
R("}else{ph=big?","}else{ph=mode==='st'?(H<560?Math.round(H*.66):Math.min(470,Math.round(H*.56))):big?")
R("const pbox=(...n)=>{pan1.replaceChildren(...n.filter(Boolean));","const pbox=(...n)=>{pan1.classList.remove('stp','top');pan1.replaceChildren(...n.filter(Boolean));")
R("`;wrap.append(st,ui)}",P['css']+"\n`;wrap.append(st,ui)}")
R("save:'M12 4v11M7 11l5 5 5-5M5 20h14',","save:'M12 4v11M7 11l5 5 5-5M5 20h14',"+P['ic']+",")
R("let back1=null;\n",P['js']+"\nlet back1=null;\n")
R("await myFilm({save:1,end:()=>setTimeout(()=>fin(1),500)});","await(cur1.by?stPlay:myFilm)({save:1,end:()=>setTimeout(()=>fin(1),500)});")
R("if(!ok)endUI()};","if(!ok)endAny()};")
R("bt('Xong','ok',endUI)","bt('Xong','ok',endAny)")
R("fit(x,'Lồng tiếng '+nameOf(role)+': '+who,","fit(x,cur1.by?'A film by '+who:'Lồng tiếng '+nameOf(role)+': '+who,")
R("function quit(keep){if(RB)closeRoom();","function quit(keep){if(RB)closeRoom();if(VL&&VL.on)VL.close();")
R("function shell(){ui.replaceChildren();","function shell(){ui.replaceChildren();ui.classList.remove('by');")
# --- sảnh rạp: 14 áp phích (6 phim dài của lớp, 8 phim 2 phút), góc xưởng phim
R("const FID=['D07','D08','D09','D10','D11','D12'],OLD=","const F2=['D13','D14','D15','D16','D17','D18','D19','D20'],F1=['D07','D08','D09','D10','D11','D12'],FID=F1.concat(F2),OLD=")
R("TT={D07:[","TT={"+P['tt']+",D07:[")
R("/* áp phích: ba tấm mỗi bên tường */\nconst PO=FID.map((id,i)=>{const L=i<3,z=-3.6+(i%3)*4.1;","/* áp phích: bảy tấm mỗi bên tường */\nconst PO=FID.map((id,i)=>{const L=i<7,z=-5.8+(i%7)*1.76;")
i=s.index("  for(const p of PO){const q=p.ry>0?1:-1;");j=s.index("\n",i);s=s[:i]+P['wall']+s[j:]
s=s.replace("FID[scrI%6]","FID[scrI%FID.length]")
R("for(const p of PO)t(p.sx,p.sz,1.7,","t(STP.x+1.5,STP.z,1.7,'Vào Xưởng phim của em',()=>openStudio());for(const p of PO)t(p.sx,p.sz,1.0,")
R("if(!h)return false;openFilm(h.object.p.scr","if(!h)return false;if(h.object.p.st){openStudio();return true}openFilm(h.object.p.scr")
R("[['Phim dài',FID],['Phim ngắn',OLD]]","[['Phim 2 phút',F2],['Phim dài',F1],['Phim ngắn',OLD]]")
R("  /* cửa về lớp */","  studioCorner(D,B,L);\n  /* cửa về lớp */")
R("function hall(D,B,L){",P['corner']+"\nfunction hall(D,B,L){")
R("back1=done||null;return openFilm(id)}","if(id[0]==='f'||id==='studio'){back1=done||null;return openStudio(id==='studio'?'':id)}back1=done||null;return openFilm(id)}")
R("menu:[['Danh sách phim',list],","menu:[['Danh sách phim',list],['Xưởng phim của em',()=>openStudio()],")
R("dbg:{get show(){return show},","dbg:{openStudio,stCast,stWrite,stRec,stShow,stHome,stEnd,stTape,stFile,takeFile,tape,get SF(){return SF},set SF(v){SF=v},get cur1(){return cur1},get VL(){return VL},get show(){return show},")
open(f,'w',encoding='utf8').write(s);print('film5 ok',len(s))
