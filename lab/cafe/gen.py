# Thu tiếng cho Nhà hàng: mỗi khách một tệp mp3, mốc giờ từng câu ghi vào /tmp/cafe/marks.json
import sys,json,os,subprocess; sys.path[:0]=['/home/claude/english-journey/lab/cafe','/tmp/kho/play','/tmp/tts','/tmp/vx']
import numpy as np,soundfile as sf,librosa
import gen_d2; from gen_d2 import line,env,gap,SR,VO; from talk import D,GEN,CHEF,FOOD,NUM,MIA,BAR,BAROK,ITEM,extra
VO['F4k']=(3,.86); OUT='/tmp/cafe/out'; MK='/tmp/cafe/marks.json'; SAY='F3'; BAO='M2'
def read(v,tx,em,key):
    a,m=line(v,tx,em,key)
    return (librosa.resample(a,orig_sr=int(SR*1.19),target_sr=SR).astype(np.float32),m) if v=='F4k' else (a,m)
def lines(q):
    vo={'g':q['v'],'p':q['vp'],'b':BAO}; L=[]
    for x in q['beats']:
        k=x['k']; put=lambda i,l:L.append((i,vo[l[0]],l[1],l[3]))
        if x['ask']: put('a_'+k,x['ask'])
        for i,l in enumerate(x['ok']): put(f'o_{k}_{i}',l)
        for i,(_,l) in enumerate(x['half']): put(f'h_{k}_{i}',l)
        for i,n in enumerate(x['no']): put(f'n_{k}_{i}',n[1])
        s=x['say'][0][0]
        if '{' in s:
            for f,(en,vi,c) in FOOD.items(): L.append((f's_{k}_{f}',SAY,s.replace('{f}',en).replace('{n}',NUM[c]).replace('{h}','Here are' if f=='noodles' else "Here's").replace('{i}',"they're" if f=='noodles' else "it's"),'vui vẻ'))
        else: L.append(('s_'+k,SAY,s,'vui vẻ'))
    return L+[(k,q['v'],t[0],t[2]) for k,t in {**GEN,**extra(q['id'])}.items()]
def pack(id,L):
    M=json.load(open(MK)) if os.path.exists(MK) else {}; P=[gap(.1)]; t=.1; Q={}; bad=[]; seen={}
    for k,v,tx,em in L:
        if (v,tx,em) in seen: Q[k]=Q[seen[(v,tx,em)]]; continue
        a,m=read(v,tx,em,(id,k)); n=len(a)/SR; Q[k]=[round(t,3),round(n,3),env(a)]; P+=[a,gap(.18)]; t+=n+.18; seen[(v,tx,em)]=k
        if m['e']>.05: bad.append((id,k,v,tx,m['h'],m['e']))
    w=np.concatenate(P); f=f'{OUT}/{id}.wav'; sf.write(f,w,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af','highpass=f=70,alimiter=limit=.92','-ac','1','-ar','32000','-c:a','libmp3lame','-b:a','48k','-write_xing','1','-map_metadata','-1',f'{OUT}/{id}.mp3'],check=True); os.remove(f)
    M[id]=Q; json.dump(M,open(MK,'w')); print('XONG',id,len(L),'câu',round(len(w)/SR,1),'giây',os.path.getsize(f'{OUT}/{id}.mp3')//1024,'KB',flush=True)
    for b in bad: print('  nghe chưa rõ',b,flush=True)
def clines(q):
    vo={'b':BAO,'m':SAY}; L=[]
    for x in q['beats']:
        k=x['k']; put=lambda i,l:L.append((i,vo[l[0]],l[1],l[3]))
        if x['ask']: put('a_'+k,x['ask'])
        for i,l in enumerate(x['ok']): put(f'o_{k}_{i}',l)
        for i,(_,l) in enumerate(x['half']): put(f'h_{k}_{i}',l)
        for i,n in enumerate(x['no']): put(f'n_{k}_{i}',n[1])
        L.append(('s_'+k,SAY,x['say'][0][0],'vui vẻ'))
    return L
def vlines(q):
    vo={'m':SAY,'p':'M1'}; L=[]
    for x in q['beats']:
        k=x['k']; put=lambda i,l:L.append((i,vo[l[0]],l[1],l[3]))
        if x['ask']: put('a_'+k,x['ask'])
        for i,l in enumerate(x['ok']): put(f'o_{k}_{i}',l)
        for i,(_,l) in enumerate(x['half']): put(f'h_{k}_{i}',l)
        for i,n in enumerate(x['no']): put(f'n_{k}_{i}',n[1])
        for i,(_,z) in enumerate(x.get('br',[])):
            for j,l in enumerate(z): put(f'r_{k}_{i}_{j}',l)
        for d,t in x.get('per',{}).items(): L.append((f'p_{k}_{d}',SAY,t[0],'vui vẻ'))
        L.append(('s_'+k,'F1',x['say'][0][0],'vui vẻ'))
    return L
if __name__=='__main__':
    want=sys.argv[1:]
    if want[:1]==['khach']:
        from khach import V,TOT,MENU
        for q in V:
            if len(want)==1 or q['id'] in want: pack(q['id'],vlines(q)+([(f't{n}',SAY,t[0],t[2]) for n,t in TOT.items()]+[('d_'+a,SAY,t,'vui vẻ') for a,t in MENU] if q['id']=='kh_1' else []))
        sys.exit()
    if want[:1]==['cook']:
        from cook import C,W,END
        if len(want)==1 or 'words' in want: pack('ckw',[('w_'+k,SAY,t[0]+('.' if t[0][-1].isalpha() else ''),'vui vẻ') for k,t in W.items()]+[(k,BAO,t[0],t[2]) for k,t in END.items()])
        for q in C:
            if len(want)==1 or q['id'] in want: pack('ck_'+q['id'],clines(q))
        sys.exit()
    if not want or 'base' in want: pack('base',[(k,SAY,t[0],t[2]) for k,t in MIA.items()]+[('b_'+k,BAO,t[0],t[2]) for k,t in CHEF.items()]+[(f'q{i}',SAY,t[0],t[2]) for i,t in enumerate(BAR)]+[(f'r{i}',SAY,t[0],t[2]) for i,t in enumerate(BAROK)]+[('i_'+k,SAY,f'Can I have {t[0]}, please?','vui vẻ') for k,t in ITEM.items()])
    for q in D:
        if not want or q['id'] in want: pack(q['id'],lines(q))
