import sherpa_onnx, numpy as np, librosa, re
D='/tmp/vx/sherpa-onnx-whisper-base.en/base.en-'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=D+'encoder.int8.onnx',decoder=D+'decoder.int8.onnx',tokens=D+'tokens.txt',language='en',task='transcribe',num_threads=int(__import__('os').environ.get('KT','2')))
def asr(a,sr):
    x=librosa.resample(np.asarray(a,dtype=np.float32),orig_sr=sr,target_sr=16000) if sr!=16000 else a
    x=np.concatenate([np.zeros(4800,np.float32),x,np.zeros(8000,np.float32)]); s=R.create_stream(); s.accept_waveform(16000,x); R.decode_stream(s); return s.result.text.strip()
