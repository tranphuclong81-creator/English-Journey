#!/bin/sh
# Tạo lại Practice 4: bản đồ PNG (rsvg-convert) rồi js/practice-listening-map4.js. Audio: lmap/campus.mp3 (ElevenLabs, giọng Alice); mốc câu: python3 ../align.py map4 ../../lmap/campus.mp3 times.json
set -e
cd "$(dirname "$0")"
python3 build_map.py map.svg
rsvg-convert -w 1200 -h 900 map.svg -o ../../lmap/campus-map.png
python3 build.py ../../js/practice-listening-map4.js
