# kiểm kho từ: số cột, từ có đúng một lần trong câu, chữ đúng/giả có đúng một lần, độ dài câu
import re,glob,os,sys
H=os.path.dirname(os.path.abspath(__file__)); B=[]; bad=0
def ct(s,w): return len(re.findall(r"(?<![\w'’])"+re.escape(w)+r"(?![\w'’])",s))
for f in ['t1.txt','t2.txt','t3a.txt','t3b.txt','t4a.txt','t4b.txt']:
    for l in open(f'{H}/{f}',encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        p=[x.strip() for x in l.split('|')]
        if len(p)!=12: print('CỘT',f,l[:60]); bad+=1; continue
        w,pos,vi,d,sy,co,ch,sv,er,fk,tp,tn=p; C=[c.strip() for c in ch.split(' / ')]; s=' '.join(C); E=er.split('>'); F=fk.split('>'); n=len(re.findall(r"[\w'’-]+",s))
        P=[]
        if len(E)!=5: P.append('lỗi: %d phần'%len(E))
        else:
            if ct(s,E[1])!=1: P.append('chữ đúng "%s" có %d lần'%(E[1],ct(s,E[1])))
            if len(set(E[:4]))<4: P.append('bẫy trùng')
        if len(F)!=2 or ct(s,F[1])!=1: P.append('giả/thật "%s" có %d lần'%(fk,ct(s,F[-1])))
        if ct(s.lower(),w.lower())!=1: P.append('từ chính có %d lần'%ct(s.lower(),w.lower()))
        if n>14 or n<5: P.append('%d chữ'%n)
        if len(C)<3: P.append('ít khúc')
        if w.lower() in d.lower().split(): P.append('định nghĩa chứa từ')
        if '—' in s: P.append('gạch ngang')
        if tn not in '+-0': P.append('sắc thái')
        if P: print(f,w,'|',s,'|',P); bad+=1
        B.append((f[1],w))
from collections import Counter
print(len(B),Counter(b[0] for b in B),'trùng',[k for k,v in Counter(b[1] for b in B).items() if v>1],'lỗi',bad)
