# thu tiếng cho câu "nghe từ" và câu nghe ngắn mới: Kokoro, nhận dạng lại để bắt lỗi đọc
import sys,json,os; sys.path[:0]=['/tmp/vx','/tmp/kho/play']; os.environ.setdefault('KT','1')
from gen_d import *; import numpy as np
Q=json.load(open('/tmp/pk/bank2.json',encoding='utf8'))+json.load(open('/tmp/pk/bank3.json',encoding='utf8')); VS=[k for k in V]; print(VS)
OUT='/tmp/pk/au/h'; os.makedirs(OUT,exist_ok=True); n=0; bad=[]
pick=[v for v in sys.argv[1].split(',')] if len(sys.argv)>1 else VS[:6]
for q in Q:
    if q['k']=='hear': t=f"The word is, {q['o'][0]}."
    elif q.get('say'): t=q['say'].replace('B A two one five','B. A. two one five').replace('S W one, four D B','S. W. one, four D. B')
    else: continue
    f=f"{OUT}/{q['id']}.npy"; v=pick[n%len(pick)]; n+=1
    if os.path.exists(f): continue
    a,m=line(v,t,.94,1.05,'n'); np.save(f,a.astype(np.float32)); print(q['id'],v,round(len(a)/SR,1),m['e'],m['h'] if m['e']>.05 else '',flush=True)
