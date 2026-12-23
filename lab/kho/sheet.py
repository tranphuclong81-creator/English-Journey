import sys,subprocess,glob,os
from PIL import Image
a,b=int(sys.argv[1]),int(sys.argv[2]); cols=int(sys.argv[3]) if len(sys.argv)>3 else 4; r=int(sys.argv[4]) if len(sys.argv)>4 else 60
for f in glob.glob('/tmp/kho/pg/*'): os.unlink(f)
os.makedirs('/tmp/kho/pg',exist_ok=True); subprocess.run(['pdftoppm','-r',str(r),'-f',str(a),'-l',str(b),'-png','/tmp/kho/kho.pdf','/tmp/kho/pg/p'],check=True)
P=[Image.open(f).convert('RGB') for f in sorted(glob.glob('/tmp/kho/pg/*.png'))]; w,h=P[0].size; rows=-(-len(P)//cols); o=Image.new('RGB',(cols*(w+8),rows*(h+8)),'#777')
for i,q in enumerate(P): o.paste(q,(i%cols*(w+8)+4,i//cols*(h+8)+4))
o.save('/tmp/kho/sheet.png'); print(o.size)
