# dựng thư mục bản xem thử: python3 build.py /home/claude/xemthu
import os,re,shutil,subprocess,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); O=sys.argv[1]; shutil.rmtree(O,ignore_errors=True); os.makedirs(O)
L=[f for f in subprocess.run(['git','-C',R,'ls-files','-co','--exclude-standard'],capture_output=True,text=True).stdout.split('\n') if f and not re.match(r'(lab|src|tests|music)/|\.git|README|js/music-player\.js',f) and os.path.exists(os.path.join(R,f))]
for f in L: q=os.path.join(O,f); os.makedirs(os.path.dirname(q),exist_ok=True); shutil.copy2(os.path.join(R,f),q)
shutil.copy2(os.path.join(R,'lab/xem-thu/xem-thu.js'),os.path.join(O,'js/xem-thu.js')); shutil.copy2(os.path.join(R,'lab/xem-thu/mau-thong-ke.js'),os.path.join(O,'js/mau-thong-ke.js')); p=os.path.join(O,'index.html'); s=open(p,encoding='utf8').read()
a='<script src="js/data-spdrive.js"></script>'; assert s.count(a)==1; s=s.replace(a,'<script src="js/xem-thu.js"></script>\n<script src="js/mau-thong-ke.js"></script>\n'+a); s,n=re.subn(r'<title>[^<]*</title>','<title>Bản xem thử IELTS</title>',s,count=1); assert n==1; open(p,'w',encoding='utf8').write(s)
n=0; T=0
for d,_,fs in os.walk(O):
    for f in fs: n+=1; T+=os.path.getsize(os.path.join(d,f))
print(n,'tệp',round(T/1e6,1),'MB')
