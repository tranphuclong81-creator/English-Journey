# Gộp thành MỘT file HTML: python3 lab/task1/one.py <thư mục build> <file ra>. three.js và phông chữ vẫn lấy từ mạng.
import sys,re
B=sys.argv[1].rstrip('/')+'/'; h=open(B+'index.html',encoding='utf8').read()
for n in ('class3d.js','class3d-task1.js'):
    t=open(B+'js/'+n,encoding='utf8').read(); t=re.sub(r'</(script)',r'<\\/\1',t,flags=re.I).replace('<!--','<\\!--'); a='<script src="js/%s"></script>'%n; assert h.count(a)==1; h=h.replace(a,'<script>\n'+t+'\n</script>')
open(sys.argv[2],'w',encoding='utf8').write(h); print(sys.argv[2],len(h.encode())//1024,'KB')
