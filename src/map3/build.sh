#!/bin/sh
# Tạo lại bài Map Practice 3: audio (giọng macOS), bản đồ, rồi js/practice-listening-map3.js
set -e
cd "$(dirname "$0")"; B=${TMPDIR:-/tmp}/map3build
python3 build_audio.py "$B"
afconvert -f m4af -d aac -b 48000 -c 1 "$B/all.wav" "$B/park.m4a"
python3 build_map.py map.svg
python3 build.py "$B" ../../js/practice-listening-map3.js
