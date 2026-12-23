import numpy as np, subprocess, soundfile as sf, os, tempfile
def trim(a,sr,pad=.045,th=.006):
    i=np.where(np.abs(a)>th)[0]
    if not len(i): return a
    s=max(0,i[0]-int(.02*sr)); e=min(len(a),i[-1]+int((.09+pad)*sr)); a=a[s:e].copy(); n=int(.008*sr); a[:n]*=np.linspace(0,1,n); m=int(.06*sr); a[-m:]*=np.linspace(1,0,m)**1.5; return a
def pitch(a,sr,k):
    """cao giọng kiểu nhân vật nhỏ tuổi: lấy mẫu lại k lần (đã đọc chậm lại k lần từ trước)"""
    import librosa
    return librosa.resample(a,orig_sr=int(sr*k),target_sr=sr) if abs(k-1)>.005 else a
AF="highpass=f=75,equalizer=f=220:t=q:w=1:g=1.2,equalizer=f=3200:t=q:w=1.2:g=-1.4,equalizer=f=9500:t=q:w=.8:g=1.5,acompressor=threshold=-20dB:ratio=2:attack=12:release=160:makeup=1.6,loudnorm=I=-17:TP=-1.5:LRA=11"
def mp3(a,sr,out,q=5,af=AF):
    with tempfile.NamedTemporaryFile(suffix='.wav',delete=False) as f: p=f.name
    sf.write(p,a,sr); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-af',af,'-ar','24000','-ac','1','-c:a','libmp3lame','-q:a',str(q),'-write_xing','1','-id3v2_version','0','-map_metadata','-1',out],check=True); os.unlink(p)
