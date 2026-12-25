# Giọng đọc cho Lớp mất gốc: từ vựng, câu ngắn, hội thoại. Mỗi đoạn mã hoá riêng rồi nối byte, web cắt theo [vị trí byte, độ dài byte, mili giây]
import sys,os,json,subprocess,numpy as np,soundfile as sf,random; sys.path[:0]=['/home/claude/english-journey/lab/voice',os.path.dirname(os.path.abspath(__file__))]
import vo,noidung as N
O='/tmp/mg'; os.makedirs(O,exist_ok=True); OUT=os.path.join(N.D,'../../audio/mg/'); os.makedirs(OUT,exist_ok=True)
def enc(a,br='32k'):
    a=np.concatenate([np.zeros(int(.04*vo.SR),np.float32),a,np.zeros(int(.10*vo.SR),np.float32)]); sf.write(O+'/t.wav',np.clip(a,-1,1),vo.SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',O+'/t.wav','-af','highpass=f=70,alimiter=limit=.92','-ar','24000','-ac','1','-c:a','libmp3lame','-b:a',br,'-write_xing','0','-id3v2_version','0','-map_metadata','-1',O+'/t.mp3'],check=True); return open(O+'/t.mp3','rb').read(),int(len(a)/vo.SR*1000)
class Kho:
    def __init__(s,n): s.n=n; s.b=b''; s.i={}
    def add(s,k,a): b,ms=enc(a); s.i[k]=[len(s.b),len(b),ms]; s.b+=b
    def save(s): open(OUT+s.n+'.mp3','wb').write(s.b); return s.i
def main():
    I={}; bad=[]; V=['uk1','uk5','us1','uk2','us4','uk3','uk6','us2']; r=random.Random(7)
    K=Kho('tu'); n=0
    for t in N.words():
        for w in t['w']:
            v=['uk1','uk2','uk5','uk3'][n%4]; n+=1; a,m=vo.say(v,w[0].capitalize()+'.',.86); K.add(w[0],a)
            if m['e']>.0: bad.append(('từ',w[0],v,m['h']))
        print('từ',t['id'],len(K.b)//1024,flush=True)
    I['tu']=K.save()
    K=Kho('cau')
    for t in N.gram():
        if t['lv']>2 and t['id'] not in('tuonglai','sosanhhon','shouldmust','noicau'): continue
        L=[N.full(s) for s in t['s']]; L=[x for x in L if 3<=len(x.split())<=9 and x.count('.')+x.count('?')+x.count('!')<=1]
        for x in L[:11]:
            v=V[n%8]; n+=1; a,m=vo.say(v,x,.88 if t['lv']==1 else .94); K.add(x,a)
            if m['e']>.12: bad.append(('câu',x,v,m['h']))
        print('câu',t['id'],len(K.b)//1024,flush=True)
    I['cau']=K.save()
    for lv in(2,3,4):
        K=Kho('ht%d'%lv)
        for j,b in enumerate([b for b in N.bai('nghe.txt') if b['lv']==lv]):
            for i,(c,x) in enumerate(b['x']):
                a,m=vo.say(b['who'][c][0],x,{2:.9,3:.95,4:1.0}[lv]); K.add('%d.%d'%(j,i),a)
                if m['e']>.12: bad.append(('bài',b['t'],x,b['who'][c][0],m['h']))
        I['ht%d'%lv]=K.save(); print('bài',lv,len(K.b)//1024,flush=True)
    K=Kho('iel')
    for q in N.ielts():
        if q[0] in('li','ln'):
            a,m=vo.say(q[2],q[3],{2:.95,3:1.0,4:1.04}[q[1]]); K.add(q[3],a)
            if m['e']>.12: bad.append(('ielts',q[3],q[2],m['h']))
    I['iel']=K.save(); print('ielts',len(K.b)//1024,flush=True)
    json.dump(I,open(N.D+'tieng.json','w'),ensure_ascii=False,separators=(',',':')); print('chưa rõ:',len(bad)); [print(x) for x in bad]
main()
