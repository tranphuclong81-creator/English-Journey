# chép lưới và ảnh vào web, tên có mã nội dung; dựng ảnh nhỏ cho cửa hàng
import glob,os,hashlib,shutil
D='/home/claude/english-journey/img/pets'; os.makedirs(D,exist_ok=True); keep=set()
for f in glob.glob('/tmp/pet/out/*.bin'):
    i=os.path.basename(f)[:-4]; h=hashlib.sha256(open(f,'rb').read()+open(f[:-4]+'.webp','rb').read()).hexdigest()[:6]
    for e in ('.bin','.webp'): n=f'{i}-{h}{e}'; keep.add(n); shutil.copyfile(f[:-4]+e,f'{D}/{n}')
for f in os.listdir(D):
    if f not in keep and f!='thumbs.webp': os.remove(f'{D}/{f}'); print('bỏ',f)
print(len(keep)//2,'con',sum(os.path.getsize(f'{D}/{k}') for k in keep)//1024,'KB')
