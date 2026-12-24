# thu lời cho Phố nói chuyện: mỗi cuộc một tệp mp3, mốc giờ từng câu ghi vào /tmp/talk/marks.json
import sys,json,os,subprocess; sys.path[:0]=['/tmp/talk','/tmp/kho/play','/tmp/tts','/tmp/vx']
import numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/english-journey/lab/street'); from talk import T; from noi import N,PD; from gen_d2 import line,env,gap,SR
os.makedirs('/tmp/talk/out',exist_ok=True); M=json.load(open('/tmp/talk/marks.json')) if os.path.exists('/tmp/talk/marks.json') else {}
EM={'vui vẻ':'vui vẻ','mừng rỡ':'mừng rỡ','lo':'lo','ngại':'dè dặt','ấm áp':'ấm áp','dịu dàng':'dịu dàng','bình thường':'bình tĩnh nói'}
bad=[]
for c in T:
    P=[gap(.12)]; t=.12; Q={}
    def put(k,v,tx,em):
        global t
        a,m=line(v,tx,em,(c['id'],k)); n=len(a)/SR; Q[k]=[round(t,3),round(n,3),env(a)]; P.append(a); P.append(gap(.22)); t+=n+.22
        if m['e']>.05: bad.append((c['id'],k,tx,m['h'],m['e']))
    for i,q in enumerate(c['t']):
        put(f'n{i}',c['v'],q[0],EM.get(q[2],q[2])); put(f'b{i}',c['v'],q[5][1],'vui vẻ'); put(f'c{i}',c['v'],q[6][1],'vui vẻ'); put(f'f{i}','F3',q[3],'vui vẻ'); put(f'm{i}','M2',q[3],'vui vẻ')
    put('e',c['v'],c['e'][0],'vui vẻ')
    for i,q in enumerate(N[c['id']]):
        for j,h in enumerate(q['half']): put(f'h{i}_{j}',c['v'],h[1],'vui vẻ')
        for j,z in enumerate(q['no']):
            if len(z)>2: put(f'x{i}_{j}',c['v'],z[1],'vui vẻ')
    for j,z in enumerate(PD): put(f'p{j}',c['v'],z[0],z[2])
    w=np.concatenate(P); sf.write('/tmp/talk/out/x.wav',w,SR); subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/talk/out/x.wav','-ac','1','-ar','32000','-c:a','libmp3lame','-b:a','56k',f"/tmp/talk/out/{c['id']}.mp3"],check=True)
    M[c['id']]=Q; json.dump(M,open('/tmp/talk/marks.json','w')); print(c['id'],round(len(w)/SR,1),'giây',os.path.getsize(f"/tmp/talk/out/{c['id']}.mp3")//1024,'KB',flush=True)
print('nghe chưa rõ',len(bad)); [print(b,flush=True) for b in bad]
