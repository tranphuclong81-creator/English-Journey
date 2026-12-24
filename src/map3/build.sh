#!/bin/sh
# Tạo lại bài Map Practice 3: audio (giọng macOS), bản đồ, rồi js/practice-listening-map3.js
set -e
cd "$(dirname "$0")"; B=${TMPDIR:-/tmp}/map3build
python3 build_audio.py "$B"
ffmpeg -y -i "$B/all.wav" -c:a libmp3lame -b:a 64k -ac 1 -ar 16000 ../../lmap/park.mp3
python3 build_map.py map.svg
sips -s format png map.svg --out ../../lmap/park-map.png
python3 build.py "$B" ../../js/practice-listening-map3.js
