# Bước cuối của lab/3d/src/go.sh: đưa phần "Communication là thế giới riêng" vào ba tệp vừa dựng (class3d.js, class3d-food.js, class3d-film.js).
# Sảnh, cổng và world-boot.js không do go.sh dựng nên giữ nguyên bản đã ghép.   Chạy từ thư mục gốc: python3 lab/cafe/khu_patch.py
import os,sys
H=os.path.dirname(os.path.abspath(__file__)); run=lambda src:exec(compile(src,'khu','exec'),{'__name__':'khu'})
if 'const gz=()=>A.world' in open('js/class3d.js',encoding='utf8').read(): sys.exit('class3d.js đã có phần Communication rồi')
run(open(H+'/tach_khu.py',encoding='utf8').read().split('# ---------- sảnh ----------')[0]); run(open(H+'/food_moc.py',encoding='utf8').read())
def ed(f,L):
    s=open(f,encoding='utf8').read()
    for i,(a,b) in enumerate(L):
        n=s.count(a); assert n==1,(f,i,n,a[:90]); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
ed('js/class3d.js',[
 ("pre:[['C3D_FOOD','class3d-food.js']],n:'Nhà hàng'","pre:[['C3D_FOOD','class3d-food.js'],['C3D_CAFED','cafe-data.js'],['I8_SPEAK','speak.js'],['C3D_CAFET','cafe-talk.js']],n:'Nhà hàng'"),
 ("g:'C3D_FOOD_A2',pre:[['C3D_FOOD','class3d-food.js']]","g:'C3D_FOOD_A2',pre:[['C3D_FOOD','class3d-food.js'],['I8_SPEAK','speak.js']]"),
 ("const old5=n=>n===5&&RMOD[5]&&RMOD[5].z!==gz();","/* sảnh và rạp phim khác nhau giữa hai thế giới nên đổi khu thì dựng lại */\nconst old5=n=>(n===5||n===3)&&RMOD[n]&&RMOD[n].z!==gz();"),
 ("n={1:15,8:5,9:5,11:5,12:5,13:5}[n]","n={1:15,4:5,8:5,9:5,11:5,12:5,13:5}[n]"),
 ("if(old5(n)&&rm!==5)drop5();","if(old5(n)&&rm!==n)drop5(n);"),
 ("if(old5(n))drop5();","if(old5(n))drop5(n);"),
 ("function drop5(){const f=RMOD[5];if(!f)return;delete RMOD[5];","function drop5(n){const f=RMOD[n];if(!f)return;delete RMOD[n];root.querySelectorAll('.fm'+n).forEach(b=>b.remove());"),
])
ed('js/class3d-film.js',[
 ("F1=['D07','D08','D09','D10','D11','D12'],FID=F1.concat(F2),OLD=['D01','D02','D03','D04','D05','D06'],ALL=FID.concat(OLD),","F1=['D07','D08','D09','D10','D11','D12'],EZ=K.gz?['D01','D02','D05','D03','D07','D10','D08','D11','D04','D09']:null/* Communication: chỉ chiếu phim câu ngắn, từ dễ */,FID=EZ||F1.concat(F2),OLD=['D01','D02','D03','D04','D05','D06'],ALL=EZ||FID.concat(OLD),"),
 ("return p&&p.next&&p.next()||ALL.find(","return !EZ&&p&&p.next&&p.next()||ALL.find("),
 ("for(const[t,L]of[['Phim 2 phút',F2],['Phim dài',F1],['Phim ngắn',OLD]])","for(const[t,L]of EZ?[['Phim dễ, câu ngắn',EZ]]:[['Phim 2 phút',F2],['Phim dài',F1],['Phim ngắn',OLD]])"),
 ("build,step,near,target,click,solid,group:G0,view(){","build,step,near,target,click,solid,group:G0,dispose(){ui.remove()},view(){"),
])
ed('js/class3d-food.js',[
 ("  /* cửa về lớp */\n","  /* cửa về lớp */\n  if(A2){D.as('leather',rb(1.9,2.9,.14,.05),'#ffffff',5.4,1.45,ZB-.02);D.as('leather',rb(1.6,2.65,.1,.04),'#ff7fa8',5.4,1.34,ZB-.1);D.as('metal',sph(.07),'#ffc53d',4.8,1.25,ZB-.19);D.as('fur',rb(1.7,.03,.9,.014),'#ff7fa8',5.4,.015,ZB-.8);pln(canvasTex(384,192,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#2b2440';c.textAlign='center';c.font='800 58px '+F4;c.fillText('Nhà hàng',w/2,88);c.font='600 40px '+F4;c.fillText('Restaurant',w/2,146)}),1.1,.55,5.4,1.95,ZB-.16,PI)}\n"),
 ("if(A2)t(8.6,8.2,1.4,'Sang Nhà hàng'","if(A2)t(5.4,8.1,1.4,'Sang Nhà hàng'"),
 ("el('h3','',A2?'Dùng thử':'Cố dùng'),chips(ks),timer(A2?15:p===1?25:50,'Bắt đầu nói',()=>said()),reveal(",
  "...(A2?[FREE(p,i,q[0],q[1],ks,p===1?8:14)]:[el('h3','','Cố dùng'),chips(ks),timer(p===1?25:50,'Bắt đầu nói',()=>said())]),reveal("),
 ("A2?z.append(timer(40,'Bắt đầu kể',()=>said())):z.append(",
  "A2?b.append(el('h3','','Kể lại bằng lời của em'),FREE(2,q.t,q.t,'Kể từng bước em đã làm',['first','then','after that','finally'],22)):z.append("),
 ('function said(){pg.s++;keep();',
  "/* Communication: em nói thật bằng micro của bàn phím, máy đếm từ và cụm đã dùng, Thầy xem lại được (js/speak.js) */\nconst FSA={},FREE=(p,i,q,qv,keys,min)=>window.I8_SPEAK.free({root:K.wrap,q,qv,keys,min,mean:MV,tap:k=>K.voice(k,{tap:1}),done(g){said();const L=FSA[p]=FSA[p]||{};L[i]=g;const V=Object.values(L),Z=window.I8_PHIM;if(Z&&Z.speech)Z.speech('food-'+p,{t:'Phòng Food · '+(p===2?'kể cách nấu':p===1?'câu hỏi ngắn':'nói dài hơn'),s:window.I8_SPEAK.starsOf(V),mic:V.filter(x=>x.mic).length,L:V})}});\nfunction said(){pg.s++;keep();"),
])
print('đã ghép phần Communication')
