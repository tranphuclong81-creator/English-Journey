# đọc kho từ thành danh sách dict
import os,re
H=os.path.dirname(os.path.abspath(__file__)); FILES=['t1.txt','t2.txt','t3a.txt','t3b.txt','t4a.txt','t4b.txt']
def load():
    B=[]
    for f in FILES:
        for l in open(f'{H}/{f}',encoding='utf8'):
            l=l.rstrip('\n')
            if not l or l[0]=='#': continue
            p=[x.strip() for x in l.split('|')]; C=[c.strip() for c in p[6].split(' / ')]
            B.append(dict(lv=int(f[1]),w=p[0],p=p[1],vi=p[2],d=p[3],sy=p[4],co=p[5],c=C,s=' '.join(C),sv=p[7],er=p[8].split('>'),fk=p[9].split('>'),tp=p[10],tn=p[11]))
    return B
