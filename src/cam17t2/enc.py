import av, sys
inp = av.open(sys.argv[1]); out = av.open(sys.argv[2], 'w', format='mp3')
st = out.add_stream('libmp3lame', rate=44100); st.layout = 'mono'; st.bit_rate = 64000
res = av.AudioResampler(format='s16p', layout='mono', rate=44100)
for fr in inp.decode(audio=0):
    for r in res.resample(fr):
        for p in st.encode(r): out.mux(p)
for r in res.resample(None) or []:
    for p in st.encode(r): out.mux(p)
for p in st.encode(None): out.mux(p)
out.close()
