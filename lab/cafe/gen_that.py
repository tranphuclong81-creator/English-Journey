# Thu tiếng cho "Ca thật" và "Đi tìm đồ" của Nhà hàng: python3 gen_that.py thu [mã...] | dong
#   thu   đọc từng câu (máy nghe lại, sai chữ thì đọc lại), mỗi người một tệp mp3 trong /tmp/cafe/t
#   dong  gom các tệp thành audio/cafe/that1..3.mp3, ghi mốc vào /tmp/cafe/that_marks.json
import sys,json,os,subprocess,hashlib,time; R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; sys.path[:0]=[R+'lab/cafe',R+'lab/voice','/home/claude/english-journey/lab/voice','/tmp/kho/play','/tmp/tts','/tmp/vx']
from that import *
O='/tmp/cafe/t'; CA='/tmp/cafe/c'; MK='/tmp/cafe/that_marks.json'; SR=24000; os.makedirs(O,exist_ok=True); os.makedirs(CA,exist_ok=True)
CALM={'wno','no','wd','half','meh','gone'}
def lines(q,ci):
    e=q.get('e') or q['v']; L=[]; add=lambda k,t,em='vui vẻ',w=e:L.append((k,w,t,em))
    for i,d in enumerate(q['d']): add(f'd{i}',d[1])
    for i,k in enumerate(q['like']):
        a=DISH[k][0]; t=q['f'][i%len(q['f'])][0]; add('f_'+k,t.replace('{a}',a).replace('{A}',a[0].upper()+a[1:]))
        if 'f2' in q: t=q['f2'][i%2][0]; add('g_'+k,t.replace('{a}',a))
    for k,t in q['w'].items(): add('w_'+k,t[0])
    for ri,(k,r) in enumerate(REQ.items()): add('q_'+k,QX.get((q['id'],k)) or (r[0] if q['t']=='E' else r[2][(ci+ri)%3]))
    for k in q.get('ch',[]): add('c_'+k,CHG[0].replace('{a}',DISH[k][0]))
    for k in ('wok','wno','yes','no','half','sv','wd','dr','bill','bye','meh','late','gone'): add(k,q[k][0],'bình tĩnh nói' if k in CALM else 'gọi to' if k=='late' else 'mừng rỡ' if k in('sv','bye') else 'vui vẻ')
    for i,t in enumerate(PD[q['id']]): add(f'pd{i+1}',t[0],'bình tĩnh nói')
    for i,c in enumerate(CHAT.get(q['id'],[])): add(f'cq{i}',c[1]); add(f'cr{i}',c[3])
    for i,v in enumerate(q['ev']):
        for j,t in enumerate(v[1:]): add(f'e{i}_{j}',t[0],('hoảng' if v[0]=='spill' else 'bình tĩnh nói' if v[0] in('cold','fork') else 'vui vẻ') if j==0 else 'biết ơn' if j==2 else 'vui vẻ')
    return L
def sets():
    S={}
    for ci,q in enumerate(P): S['t_'+q['id']]=lines(q,ci%6)
    S['t_say']=[(k,'F3',t,'vui vẻ') for k,t in SAY.items()]+[(f'cq{i}','F3',c[1],'vui vẻ') for i,c in enumerate(CHAT['mia'])]+[(f'cr{i}','F3',c[3],'vui vẻ') for i,c in enumerate(CHAT['mia'])]
    b=[(k,'M2',t[0],t[2]) for k,t in BAO.items()]
    for k,p in PLACE.items():
        for n,(it,its,I) in enumerate((('it',"It's",'It'),('them',"They're",'They'))): b.append((f'p{n}_{k}','M2',f'{its} {p[2]}.','vui vẻ')); b.append((f'h{n}_{k}','M2',p[3].replace("{It's}",its).replace('{It}',I).replace('{it}',it),'vui vẻ'))
    for k,t in NEED.items(): b.append(('n_'+k,'M2',t[1],'vui vẻ'))
    for i,c in enumerate(CHAT['bao']): b+=[(f'cq{i}','M2',c[1],'vui vẻ'),(f'cr{i}','M2',c[3],'vui vẻ')]
    S['t_bao']=b; S['t_word']=[(k,'F3',w[0].upper()+w[1:]+'.','vui vẻ') for k,w in WORD.items()]
    S['t_voc']=[(f'v{l}{r}{i}','F3',q[0]+('' if q[0][-1] in '.!?' else '.'),'vui vẻ') for l,R1 in VOC.items() for r,L in R1.items() for i,q in enumerate(L)]; return S
def thu(want):
    import numpy as np,soundfile as sf,librosa
    from st import say; from post import trim; from asr import asr; from gen_kho import wer; from gen_d2 import VO,HOT,COLD,SOFT,env; import vo
    def one(v,tx0,em):
        tx=tx0
        for a_,b_ in DOC: tx=tx.replace(a_,b_)
        h=hashlib.sha1(f'{v}|{em in HOT}|{em in COLD}|{tx}'.encode()).hexdigest()[:14]; f=f'{CA}/{h}'
        if os.path.exists(f+'.npy'): return np.load(f+'.npy'),json.load(open(f+'.json'))
        if v in vo.VO: a,m=vo.say(v,tx); a=np.asarray(a,dtype=np.float32)*1.05; m={'e':m['e'],'h':m['h']}
        else:
            sid,sp0=VO[v]; sp=(1.27 if em in HOT else 1.06 if em in COLD else 1.18)*sp0; best=None
            for seed in (11,27,63,95):
                a,sr=say(tx,sid,sp,10,seed); a=trim(a,sr); hd=asr(librosa.resample(a,orig_sr=sr,target_sr=16000),16000); e=wer(tx,hd); long=max(0,len(a)/sr-len(tx.split())*.6-1.2)
                if best is None or e+long<best[0]: best=(e+long,a,sr,e,hd)
                if best[0]<=.04: break
            _,a,sr,e,hd=best; a=librosa.resample(a.astype(np.float32),orig_sr=sr,target_sr=SR); k=np.abs(a)>.02*np.abs(a).max(); a=a*(10**(-18.5/20)/np.sqrt(np.mean(a[k]**2))); a=(np.tanh(a*1.05)/1.05).astype(np.float32); m={'e':round(float(e),3),'h':hd}
        np.save(f+'.npy',a); json.dump(m,open(f+'.json','w')); return a,m
    def env24(a):
        n=int(SR/20); e=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)]); q=np.percentile(e,94); return ''.join(str(int(min(9,max(0,round(9*(x/q)**.8))))) for x in e)
    t0=time.time(); gap=lambda s:np.zeros(int(s*SR),np.float32)
    for id,L in sets().items():
        if want and id not in want: continue
        P2=[gap(.1)]; t=.1; Q={}; seen={}
        for k,v,tx,em in L:
            if (v,tx) in seen: Q[k]=Q[seen[(v,tx)]]; continue
            a,m=one(v,tx,em); n=len(a)/SR; Q[k]=[round(t,3),round(n,3),env24(a)]; P2+=[a,gap(.16)]; t+=n+.16; seen[(v,tx)]=k
            if m['e']>.05: print('  nghe chưa rõ',id,k,v,'|',tx,'|',m['h'],m['e'],flush=True)
        f=f'{O}/{id}.wav'; sf.write(f,np.concatenate(P2),SR); subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','highpass=f=70,alimiter=limit=.92','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','40k','-write_xing','0','-id3v2_version','0','-map_metadata','-1',f'{O}/{id}.mp3'],check=True); os.remove(f)
        M=json.load(open(MK)) if os.path.exists(MK) else {}; M[id]=Q; json.dump(M,open(MK,'w')); print('XONG',id,len(L),'câu',round(t,1),'giây',os.path.getsize(f'{O}/{id}.mp3')//1024,'KB, máy chạy',round(time.time()-t0),'giây',flush=True)
def dong():
    G={'that1':['t_say','t_bao','t_word','t_voc'],'that2':['t_tom','t_lily','t_green','t_emma','t_sam','t_kate'],'that3':['t_jack','t_lucy','t_nora','t_isla','t_harry','t_raj']}; PK={}
    for f,L in G.items():
        o=b''
        for id in L: b=open(f'{O}/{id}.mp3','rb').read(); PK[id]=[f,len(o),len(b)]; o+=b
        open(f'{R}audio/cafe/{f}.mp3','wb').write(o); print(f,round(len(o)/1048576,2),'MB')
    json.dump(PK,open('/tmp/cafe/that_pk.json','w')); return PK
if __name__=='__main__':
    if sys.argv[1]=='dong': dong()
    elif sys.argv[1]=='dem': S=sets(); print({k:len(v) for k,v in S.items()},sum(map(len,S.values())))
    else: thu(sys.argv[2:])
