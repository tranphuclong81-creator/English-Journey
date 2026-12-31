import re
s=open('thu.py').read();exec(s[:s.index('out=[];T={}')])
T=json.load(open('ti.json'));al,_=sf.read('all.wav',dtype='float32');out=[al];t=len(al)/SR
for w in('cross','shocked','upset'):
    b=(-1,None,'')
    for x in(w+'.',w,w+'!',w+',',w.capitalize()+'.','"'+w+'"'):
        for v in('bf_emma','bf_isabella','bm_george','bm_lewis','bf_alice','bm_daniel','bf_lily'):
            for sp in(.8,.88,.95):
                a,_=K.create(x,voice=v,lang='en-gb',speed=sp);a,_=librosa.effects.trim(np.asarray(a,dtype=np.float32),top_db=34);a=a/max(1e-4,np.sqrt(np.mean(a**2)))*.075;a=np.tanh(a*1.1)/1.1;h=nghe(a);r=difflib.SequenceMatcher(None,nz(h),w).ratio()
                if r>b[0]:b=(r,a,h+' '+v)
                if r==1:break
            if b[0]==1:break
        if b[0]==1:break
    print(w,b[0],b[2]);a=b[1];T[w+'.w']=[round(t+.18,2),round(len(a)/SR+.12,2)];a=np.concatenate([np.zeros(int(.24*SR),np.float32),a,np.zeros(int(.3*SR),np.float32)]);out.append(a);t+=len(a)/SR
sf.write('all2.wav',np.concatenate(out),SR);subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i','all2.wav','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','40k','-write_xing','1','cam-xuc.mp3']);json.dump(T,open('ti.json','w'),separators=(',',':'))
