#!/bin/bash
# bash open.sh N sortie.mp4 : refait seulement les N premières images, reprend p0 à p3 pour la suite, puis réassemble avec le son.
set -e
cd "$(dirname "$0")"; N=$1; OUT=$2
H=$((N/2)); node render.js 8301 0 $H o0.mp4 & A=$!; node render.js 8302 $H $N o1.mp4 & B=$!; wait $A; wait $B
ffmpeg -v error -y -i o0.mp4 -i o1.mp4 -i p0.mp4 -i p1.mp4 -i p2.mp4 -i p3.mp4 -i mix.wav -filter_complex "[2:v]trim=start_frame=$N,setpts=PTS-STARTPTS[a];[0:v][1:v][a][3:v][4:v][5:v]concat=n=6:v=1[v]" -map "[v]" -map 6:a -r 30 -c:v libx264 -preset slow -crf 11 -maxrate 12M -bufsize 18M -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,duration,nb_read_packets -of csv=p=0 "$OUT"; ls -la "$OUT"
