import os,re,json,shutil,subprocess
from PIL import Image
A=set(f[:-5] for f in os.listdir('goi/package/assets'))
def find(e):
    raw=['%x'%ord(c) for c in e]; b=[x for x in raw if x!='fe0f']
    for t in('-'.join([b[0],'1f3fb']+b[1:]),'-'.join(raw),'-'.join(b),'-'.join([b[0],'fe0f']+b[1:]),'-'.join([b[0],'1f3fb']+raw[1:]),b[0]):
        if t in A: return t
def split(s):
    out=[];cur=''
    for c in s:
        o=ord(c)
        if cur and (o in(0xfe0f,0x200d) or 0x1f3fb<=o<=0x1f3ff or cur[-1]=='\u200d' or (0x1f1e6<=o<=0x1f1ff and len(cur)==1 and 0x1f1e6<=ord(cur)<=0x1f1ff)): cur+=c
        else:
            if cur: out.append(cur)
            cur=c
    if cur: out.append(cur)
    return out
use=set(); miss=[]
def P(e):
    r=[]
    for x in split(e):
        t=find(x)
        if t: r.append(t); use.add(t)
        else: miss.append(x)
    return r
V=[];C=[];W=[]
for l in open('dong_tu.txt',encoding='utf8'): p=l.rstrip('\n').split('|'); V.append([p[0],p[1],p[2],p[3],[k.strip() for k in p[4].split(',')],P(p[5])[0],P(p[6])[:2]])
for l in open('cum.txt',encoding='utf8'): p=l.rstrip('\n').split('|'); C.append([p[0],p[1],p[2],P(p[3])[0],P(p[4])[:2]])
vs={v[0] for v in V}
for l in open('/home/claude/ej-gop/lab/mg/tu.txt',encoding='utf8'):
    if l[0]=='#': continue
    p=l.rstrip('\n').split('|')
    if len(p)==5 and p[4] and p[0] not in vs and p[1]!='v':
        q=P(p[4]); 
        if q: W.append([p[0],p[2],p[3],q[0]])
print(len(V),len(C),len(W),'hình',len(use),'thiếu',set(miss))
O='web/'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'img')
for t in use:
    a=Image.open(f'goi/package/assets/{t}.webp').convert('RGBA'); 
    if max(a.size)>256: a.thumbnail((256,256),Image.LANCZOS)
    a.save(O+'img/'+t+'.webp',quality=86,method=3)
print(a.size, sum(os.path.getsize(O+'img/'+f) for f in os.listdir(O+'img'))//1024,'KB')
open(O+'tu.js','w',encoding='utf8').write('/* V: [nguyên mẫu, quá khứ, cột 3, nghĩa, cách nói tiếng Việt, hình chính, hình phụ]; C: cụm từ; W: danh từ, tính từ [từ, phiên âm, nghĩa, hình] */\nwindow.CAM='+json.dumps(dict(V=V,C=C,W=W),ensure_ascii=False,indent=None,separators=(',',':')).replace('],[','],\n[')+';\n')
shutil.copy('index.html',O+'index.html') if os.path.exists('index.html') else 0
