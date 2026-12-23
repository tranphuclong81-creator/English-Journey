# giọng cho PK: 100 từ, 10 câu nghe, giọng dẫn trận; ghép thành một tệp có mốc
import sys,json,os,subprocess,re,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/pk'); sys.path.insert(0,'/tmp/vx'); sys.path.insert(0,'/tmp/kho'); sys.path.insert(0,'/tmp/kho/play')
import gen_kho as G; from bank import bank,V as VOC
SR=24000
G.V['ann']=({'am_fenrir':.55,'am_michael':.3,'bm_george':.15},{'am_fenrir':.6,'am_puck':.4},1.45,.94,0)
G.V['wf']=({'bf_emma':1},{'bf_emma':.7,'af_heart':.3},1.0,.86,1); G.V['wm']=({'bm_george':1},{'bm_george':.7,'bm_fable':.3},1.0,.88,1)
VM={'bf_emma':'uf1','bm_george':'um1','bm_daniel':'um2','bf_isabella':'uf2','bm_lewis':'um3','bf_alice':'uf4'}
ANN={'welcome':'Welcome to the word arena!','round1':'Round one.','ready':'Ready?','fight':'Fight!','final':'Final question!','ko':'Knockout!','win':'You win!','lose':'You lose. Good fight!','draw':"It's a draw!",'great':'Excellent!','perfect':'Perfect!','combo':'Combo!','time':"Time's up!",'bets':'Place your bets.'}
def fade(a,ms=6):
    n=int(SR*ms/1000); a=a.copy(); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
if __name__=='__main__':
    P=[np.zeros(int(.1*SR),np.float32)]; t=.1; K={}; bad=[]
    def put(k,a,db=-19):
        global t
        a=fade(G.lvl(a,db)); K[k]=[round(t,3),round(len(a)/SR,3)]; P.append(a); P.append(np.zeros(int(.16*SR),np.float32)); t+=len(a)/SR+.16
    for i,v in enumerate(VOC):
        a,m=G.say('wf' if i%2 else 'wm',v['w'][0].upper()+v['w'][1:]+'.'); put('w:'+v['w'],a)
        if m['e']>.12: bad.append((v['w'],m.get('h'),m['e']))
        if i%20==0: print(i,flush=True)
    for q in bank():
        if q['k']=='listen':
            S=G.sents(q['say']); X=[]
            for j,s in enumerate(S):
                a,m=G.say(VM[q['vo']],s); X+=[G.lvl(a),np.zeros(int(.22*SR),np.float32)]
                if m['e']>.08: bad.append((q['id'],s,m.get('h'),m['e']))
            put('l:'+q['id'],np.concatenate(X[:-1]))
    json.dump(K,open('/tmp/pk/au/voice.json','w')); np.save('/tmp/pk/au/voice.npy',np.concatenate(P))
    ann={}
    for k,s in ANN.items():
        a,m=G.say('ann',s); np.save(f'/tmp/pk/au/ann_{k}.npy',a)
        if m['e']>.1: bad.append((k,s,m.get('h'),m['e']))
    print('dài',round(t,1),'s; cần nghe lại:'); [print('  ',b) for b in bad]
