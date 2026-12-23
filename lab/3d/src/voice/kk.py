import numpy as np, os, onnxruntime as ort
from kokoro_onnx import Kokoro
from g2p import g2p
_o=ort.SessionOptions(); _o.intra_op_num_threads=int(os.environ.get('KT','2')); _o.inter_op_num_threads=1
K=Kokoro.from_session(ort.InferenceSession('/tmp/vx/kokoro-v1.0.onnx',_o,providers=['CPUExecutionProvider']),'/tmp/vx/voices-v1.0.bin')
V=lambda n:K.get_voice_style(n)
MEAN=np.mean([V(v) for v in K.get_voices() if v[:2] in('af','am','bf','bm')],axis=0)
def style(timbre,prosody=None,gain=1.0,tg=1.0):
    """timbre/prosody: {'voice':weight}; gain đẩy phần ngữ điệu ra xa giọng trung bình để có cảm xúc hơn"""
    mix=lambda d:sum(w*V(v) for v,w in d.items())/sum(d.values())
    a=mix(timbre); p=mix(prosody or timbre); s=np.concatenate([MEAN[...,:128]+tg*(a[...,:128]-MEAN[...,:128]),MEAN[...,128:]+gain*(p[...,128:]-MEAN[...,128:])],axis=-1)
    return s.astype(np.float32)
def tts(t,st,br=True,speed=1.0):
    a,sr=K.create(g2p(t,br),voice=st,speed=speed,is_phonemes=True); return np.asarray(a,dtype=np.float32),sr
