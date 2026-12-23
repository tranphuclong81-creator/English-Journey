# gộp hình câu hỏi PK thành vài tấm lớn (web lớp chỉ chứa được 512 tệp). Hình gốc nằm ở lab/pk/img
import os,glob,json,shutil
from PIL import Image
R='/home/claude/english-journey'; S=R+'/lab/pk/img'; O=R+'/img/pk'
if not os.path.isdir(S): shutil.move(O,S)
os.makedirs(O,exist_ok=True); [os.remove(f) for f in glob.glob(O+'/*')]
N=sorted(os.path.basename(f)[:-5] for f in glob.glob(S+'/*.webp')); G={'f':[n for n in N if n[0]=='f'],'r':[n for n in N if n[0]=='r'],'p':[n for n in N if n[0]=='p']}; w=[n for n in N if n[0]=='w']; G['w1'],G['w2']=w[:20],w[20:]
M={}
for g,L in G.items():
    W,H=Image.open(f'{S}/{L[0]}.webp').size; c=8 if g=='f' else 7 if g=='r' else 6 if g=='p' else 5; im=Image.new('RGBA',(W*c,H*((len(L)+c-1)//c)),(0,0,0,0))
    for i,n in enumerate(L): im.paste(Image.open(f'{S}/{n}.webp').convert('RGBA'),(W*(i%c),H*(i//c)))
    im.save(f'{O}/{g}.webp',quality=88,method=6,alpha_quality=90); M[g]=[W,H,c,[n[2:] for n in L]]; print(g,im.size,len(L),os.path.getsize(f'{O}/{g}.webp')//1024,'KB')
open('/tmp/pk/src/picmap.js','w').write('/* mỗi tấm: rộng, cao một ô, số cột, tên các hình theo thứ tự (dựng bằng lab/pk/pack_img.py) */\nconst SHT='+json.dumps(M,separators=(',',':'))+';\n')
