#!/bin/sh
# Tạo lại Practice 5: bản đồ PNG (rsvg-convert) rồi js/practice-listening-map5.js. Audio: lmap/riverside.mp3 (ElevenLabs, giọng Daniel); mốc câu: python3 ../align.py map5 ../../lmap/riverside.mp3 times.json
set -e
cd "$(dirname "$0")"
python3 build_map.py map.svg
rsvg-convert -w 1200 -h 900 map.svg -o ../../lmap/riverside-map.png
python3 build.py ../../js/practice-listening-map5.js
