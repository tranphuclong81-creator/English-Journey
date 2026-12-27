# Ghép js/ban-nhe.js và js/ban-nhe-pk.js. Mã ở *.js, kiểu ở *.css, ảnh Thầy ở thay.webp, tên chiêu ở chieu.json (lấy bằng chup/chup_pk.py)
import base64,json,os,re
D=os.path.dirname(os.path.abspath(__file__))+'/'; O=D+'../../js/'; doc=lambda f:open(D+f,encoding='utf8').read()
def css(f,doi=False):
    c=re.sub(r'\n+','\n',re.sub(r'/\*.*?\*/','',doc(f),flags=re.S)).strip(); assert '`' not in c and '${' not in c
    if doi: c=re.sub(r'(?<![\w#.])(-?(?:\d+\.?\d*|\.\d+))u\b',r'calc(\1*var(--p))',c)
    return '\n'+c.replace('\\','\\\\')+'\n'
def ghi(ten,s,goc):
    s=s.replace('(function(){\n','/* Tệp dựng từ lab/ban-nhe (đừng sửa tay: sửa lab/ban-nhe/'+goc+' rồi chạy lab/ban-nhe/build.py) */\n(function(){\n',1); open(O+ten,'w',encoding='utf8').write(s); print('js/'+ten,len(s.encode())//1024,'KB')
s=doc('ban-nhe.js'); assert s.count('/*CSS*/')==1 and s.count('/*THAY*/')==1
ghi('ban-nhe.js',s.replace('/*CSS*/',css('ban-nhe.css')).replace('/*THAY*/','data:image/webp;base64,'+base64.b64encode(open(D+'thay.webp','rb').read()).decode()),'ban-nhe.js')

# ---- màn đấu PK: phần luật và hình chép thẳng từ võ đài 3D, để hai bản không bao giờ lệch nhau ----
P=open(O+'class3d-pk.js',encoding='utf8').read()
def doan(dau,cuoi,gom=False):
    assert P.count(dau)==1,(P.count(dau),dau); i=P.index(dau); j=P.index(cuoi,i+len(dau)); return P[i:j+(len(cuoi) if gom else 0)].rstrip()
def bang(ten): # bảng dạng LIM={...}: lấy tới dấu ngoặc đóng của nó
    i=P.index(ten+'={'); a=i+len(ten)+1; n=0
    for j in range(a,len(P)):
        n+=(P[j]=='{')-(P[j]=='}')
        if not n: return 'const '+P[i:j+1]+';'
L=[bang('LIM'),bang('PLQ'),bang('PAT'),bang('MTX'),doan('const SHT={"f":','\n'),doan('const BOTS=[','\n'),doan('const canon=q=>','\n'),doan('const mulR=s=>','\n'),doan('function pickQs(mode,tot,rnd,fix)','\n'),doan('function blow(ok,pt,lim,cb,tie)','\n'),
   doan('const fit=(c,t,x,y,s,mw,col,al,w=800)=>','\n'),doan('function wrapT(c,s,mw)','\n'),doan('function para(c,s,x,y,mw,mh,size','\n'),doan('const rrc=(c,x,y,w,h,r)=>','\n'),doan('function clockPic(','\nfunction chartPic('),doan('function chartPic(','\nfunction mapPic('),doan('function mapPic(','\n')]
chung='\n'.join(L); assert 'K.' not in chung and 'new T.' not in chung,'khối chung dính phần 3D'
s=doc('ban-nhe-pk.js'); assert all(s.count(k)==1 for k in('/*CSS*/','/*CHUNG*/','/*CHIEU*/'))
ghi('ban-nhe-pk.js',s.replace('/*CHUNG*/',chung).replace('/*CHIEU*/',re.sub(r'"(\d+)":',r'\1:',doc('chieu.json').strip())).replace('/*CSS*/',css('ban-nhe-pk.css',True)),'ban-nhe-pk.js')
