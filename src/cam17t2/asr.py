import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("base.en", device="cpu", compute_type="int8")
segs, info = m.transcribe(sys.argv[1], word_timestamps=True, beam_size=5, vad_filter=False)
out = []
for s in segs:
    out.append({"s": s.start, "e": s.end, "t": s.text, "w": [[w.word, w.start, w.end] for w in s.words]})
    print(round(s.start,1), s.text, flush=True)
json.dump(out, open(sys.argv[2], "w"))
