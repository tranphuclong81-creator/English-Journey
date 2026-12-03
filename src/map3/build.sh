#!/bin/sh
# Tạo lại bài Map Practice 3: audio (giọng macOS), bản đồ, rồi js/practice-listening-map3.js
set -e
cd "$(dirname "$0")"; B=${TMPDIR:-/tmp}/map3build
python3 build_audio.py "$B"
afconvert -f WAVE -d LEI16@16000 -c 1 "$B/all.wav" ../../lmap/park.wav
python3 build_map.py map.svg
sips -s format png map.svg --out ../../lmap/park-map.png
python3 build.py "$B" ../../js/practice-listening-map3.js
