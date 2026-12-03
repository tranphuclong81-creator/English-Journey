Cam 17 Test 2 Listening (week 4) source.
- asr.py: faster-whisper (base.en) word timestamps of the test audio -> asr.json (not committed)
- align.py: aligns script.txt lines to the ASR words -> lines.json
- build.py <repo>: writes js/html-listening-w4.js, js/html-dictation-w4.js, js/practice-listening-w4.js
- enc.py: re-encodes the audio to 64 kbps mono MP3 (audio/cam17-t2.mp3, uploaded to the artifact by the owner, not kept in git)
