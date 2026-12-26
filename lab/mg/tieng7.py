# Giọng đọc cho từ của Tiếng Anh lớp 7 (tu7.txt): chỉ đọc những từ kho cũ chưa có, ghi audio/mg/tu7.mp3 và mục 'tu7' trong tieng.json
import sys,os,json,subprocess,numpy as np,soundfile as sf; sys.path[:0]=['/home/claude/english-journey/lab/voice',os.path.dirname(os.path.abspath(__file__))]
import vo,noidung as N
T=json.load(open(N.D+'tieng.json',encoding='utf8')); I={}; B=b''; bad=[]; n=0; t='/tmp/mg7'; os.makedirs(t,exist_ok=True)
# từ nào máy nghe chưa khớp thì dùng giọng, tốc độ, cách viết đã nghe lại đúng (ghép sau câu "The word is")
DOC=json.load(open(N.D+'tieng7sua.json',encoding='utf8')) if os.path.exists(N.D+'tieng7sua.json') else {}
for th in N.words('tu7.txt'):
    for w in th['w']:
        k=w[0]
        if k in T['tu'] or k in I: continue
        v=['uk1','uk2','uk5','uk3'][n%4]; n+=1; best=None
        for v2,sp,tx in ([DOC[k]] if k in DOC else [(v,.86,k[0].upper()+k[1:]+'.')]+[(x,.86,k[0].upper()+k[1:]+'.') for x in ['uk5' if v!='uk5' else 'uk1']]):
            a,m=vo.say(v2,tx,sp,want=k)
            if best is None or m['e']<best[1]['e']: best=(a,m)
            if m['e']==0: break
        a,m=best
        if m['e']>0 and k not in DOC: bad.append((k,m['v'],m['h']))
        a=np.concatenate([np.zeros(int(.04*vo.SR),np.float32),a,np.zeros(int(.10*vo.SR),np.float32)]); sf.write(t+'/t.wav',np.clip(a,-1,1),vo.SR)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',t+'/t.wav','-af','highpass=f=70,alimiter=limit=.92','-ar','24000','-ac','1','-c:a','libmp3lame','-b:a','32k','-write_xing','0','-id3v2_version','0','-map_metadata','-1',t+'/t.mp3'],check=True)
        b=open(t+'/t.mp3','rb').read(); I[k]=[len(B),len(b),int(len(a)/vo.SR*1000)]; B+=b
    print(th['id'],len(I),len(B)//1024,flush=True)
open(N.D+'../../audio/mg/tu7.mp3','wb').write(B); T['tu7']=I; json.dump(T,open(N.D+'tieng.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('máy nghe chưa khớp',len(bad)); [print(x) for x in bad]
