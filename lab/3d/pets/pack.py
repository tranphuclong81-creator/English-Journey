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
