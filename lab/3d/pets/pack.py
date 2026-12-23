# chép lưới và ảnh vào web, tên có mã nội dung; dựng ảnh nhỏ cho cửa hàng
import glob,os,hashlib,shutil,base64
D='/home/claude/english-journey/img/pets'; os.makedirs(D,exist_ok=True); keep=set()
for f in glob.glob('/tmp/pet/out/*.bin'):
    i=os.path.basename(f)[:-4]; h=hashlib.sha256(open(f,'rb').read()+open(f[:-4]+'.webp','rb').read()).hexdigest()[:6]
    # lưới gói trong tệp .js: tệp .bin bị máy chủ coi là tệp tải về, học sinh ngoài tổ chức có thể không nhận được
    n=f'{i}-{h}.webp'; keep.add(n); shutil.copyfile(f[:-4]+'.webp',f'{D}/{n}'); n=f'{i}-{h}.js'; keep.add(n); open(f'{D}/{n}','w').write('(self.C3D_PETS=self.C3D_PETS||{})["%s"]="%s";'%(i,base64.b64encode(open(f,'rb').read()).decode()))
for f in os.listdir(D):
    if f not in keep and f!='thumbs.webp': os.remove(f'{D}/{f}'); print('bỏ',f)
print(len(keep)//2,'con',sum(os.path.getsize(f'{D}/{k}') for k in keep)//1024,'KB')

import struct,json,numpy as np
Z={}
for f in glob.glob('/tmp/pet/out/*.bin'):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[:4])[0]; h=json.loads(b[4:4+n]); P=np.frombuffer(b,np.uint16,h['nv']*3,4+n).reshape(-1,3)*h['sc']+np.array(h['lo']); s=np.r_[P.max(0)-P.min(0),P.min(0)[2]]; Z[int(h['id'])]=[round(float(x),2) for x in s]
json.dump(dict(sorted(Z.items())),open('/tmp/p3d/petsize.json','w'),separators=(',',':'))
