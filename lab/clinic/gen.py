# Thu tiếng cho Phòng khám bằng bộ giọng của Phòng Food (Kokoro-82M, Apache 2.0), cùng cách thu với phim dài (lab/kho/play/long/rec_long.py):
# mỗi câu đọc vài bản, Whisper nghe lại, bỏ bản sai, giữ bản có ngữ điệu nhất.
#   VX=<thư mục mô hình> python gen.py thu <thư mục ra> <phần> <tổng số phần>     thu từng câu
#   FF=<ffmpeg> python gen.py goi <thư mục ra> <thư mục mp3>                       ghép mỗi người một tệp, ghi marks.json
import sys,os,json,hashlib,subprocess,time
HERE=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(HERE+'/../..'); sys.path[:0]=[HERE,R+'/lab/kho/play/long']
import talk as t
CMD,OUT=sys.argv[1],sys.argv[2]; REST=sys.argv[3:]; sys.argv=sys.argv[:1]
MOOD={'vui':'happy','ngai':'worry'}; ME='af1'; PITCH={'kid':1.17}; BASE={'kid':'uf3'}
def lines():
    D={}
    for p in t.P:
        X=[('sit',p['sit']),('matter',p['matter'])]+[('q_'+k,v) for k,v in p['ans'].items()]+[('x%d'%i,x[1]) for i,x in enumerate(p['ex'])]+[('dok',p['dok'])]+[('w_'+k,v[0]) for k,v in p['wr'].items()]+[('a_'+k,v) for k,v in p['adv'].items()]
        X+=[('bad',p['bad']['l']),('ask',p['ask']['l']),('askok',p['ask']['ok'])]+[('askno',n[1]) for n in p['ask']['no']]+[('bye',p['bye']),('pd',p['pd']),('how',p['how'])]
        D[p['id']]=[(k,p['v'],l[0],MOOD.get(l[2],l[2])) for k,l in X]
    X=[('pd%d'%i,l) for i,l in enumerate(t.BELL['pd'])]
    for s in t.B:
        for b in s['beats']:
            k=s['id']+'_'+b['k']
            if b['l']: X.append((k,b['l']))
            X.append((k+'_ok',b['ok'])); X+=[(k+'_h%d'%i,h[1]) for i,h in enumerate(b['half'])]+[(k+'_n%d'%i,h[1]) for i,h in enumerate(b['no'])]
    D['bell']=[(k,t.BELL['v'],l[0],MOOD.get(l[2],l[2])) for k,l in X]
    S=[('in',t.IN['say']),('what',t.WHAT['say']),('bye',t.BYE['say'])]+[('q_'+k,q['say']) for k,q in t.Q.items()]+[('i_'+k,q['say']) for k,q in t.ILL.items()]+[('a_'+k,q['say']) for k,q in t.ADV.items()]+[('x_'+k,q['say']) for k,q in t.EX.items()]
    for p in t.P:
        S.append((p['id']+'_ask',p['ask']['say']))
        if 'byeq' in p: S.append((p['id']+'_bye',p['byeq']['say']))
    for s in t.B: S+=[(s['id']+'_'+b['k'],b['say']) for b in s['beats']]
    D['me']=[(k,ME,q[0][0],'happy' if 'bye' in k else 'ok') for k,q in S]; return D
name=lambda v,tx,m: hashlib.sha1((v+'|'+m+'|'+tx).encode()).hexdigest()[:12]
if CMD=='thu':
    import numpy as np, rec_long as r
    n,N=int(REST[0]),int(REST[1]); A=sorted({(v,tx,m) for L in lines().values() for _,v,tx,m in L}); os.makedirs(OUT,exist_ok=True); T0=time.time(); print(len(A),'câu',flush=True)
    for i,(v,tx,m) in enumerate(A):
        f=OUT+'/'+name(v,tx,m)
        if i%N!=n or os.path.exists(f+'.npy'): continue
        e,sc,en,a,h,c,st,tn=r.say(BASE.get(v,v),dict(t=tx,raw=tx,m=m)); np.save(f+'.npy',a.astype(np.float32)); json.dump(dict(t=tx,e=round(e,3),h=h),open(f+'.json','w'))
        print(i,'%.0fs'%(time.time()-T0),v,'%.1fs'%(len(a)/r.SR),tx[:46],('<< '+h) if e>.08 else '',flush=True)
    print('XONG',flush=True)
if CMD=='goi':
    import numpy as np; SR=24000; FF=os.environ.get('FF','ffmpeg'); M={}; bad=[]
    def env(a):
        n=int(SR/20); e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)]); q=np.percentile(e,94); return ''.join(str(int(min(9,max(0,round(9*(x/q)**.8))))) for x in e)
    os.makedirs(REST[0],exist_ok=True)
    for who,L in lines().items():
        P=[np.zeros(int(.1*SR),np.float32)]; at=.1; Q={}; seen={}
        for k,v,tx,m in L:
            if (v,tx,m) in seen: Q[k]=Q[seen[(v,tx,m)]]; continue
            f=OUT+'/'+name(v,tx,m); a=np.load(f+'.npy'); j=json.load(open(f+'.json'))
            if j['e']>.08: bad.append((who,k,tx,j['h'],j['e']))
            if v in PITCH: x=np.arange(0,len(a)-1,PITCH[v]); a=np.interp(x,np.arange(len(a)),a).astype(np.float32)
            loud=np.sqrt(np.mean(a[np.abs(a)>.02]**2)) if (np.abs(a)>.02).any() else .1; a=a*(.13/loud); pk=np.abs(a).max(); a=a*min(1,.92/pk)
            d=len(a)/SR; Q[k]=[round(at,3),round(d,3),env(a)]; g=np.zeros(int(.18*SR),np.float32); P+=[a,g]; at+=d+len(g)/SR; seen[(v,tx,m)]=k
        w=np.concatenate(P); raw=(np.clip(w,-1,1)*32767).astype('<i2').tobytes(); f=REST[0]+'/'+who+'.mp3'
        subprocess.run([FF,'-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=70,alimiter=limit=.92','-ac','1','-ar','32000','-c:a','libmp3lame','-b:a','48k','-write_xing','1','-map_metadata','-1',f],input=raw,check=True)
        M[who]=Q; print(who,len(L),'câu',round(at,1),'giây',os.path.getsize(f)//1024,'KB')
    M['me'].pop('ice_ah',None)   # tiếng "Aaah" máy đọc không ra hồn: để im, em tự há miệng nói
    json.dump(M,open(OUT+'/marks.json','w'))
    for b in bad: print('nghe chưa rõ',b)
