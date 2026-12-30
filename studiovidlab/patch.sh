#!/bin/bash
# bash patch.sh A B sortie.mp4 o0.mp4 o1.mp4 : remplace les images A à B-1 du rendu p0 à p3 par des images refaites avec render.js, puis réassemble avec le son
set -e
cd "$(dirname "$0")"; A=$1; B=$2; OUT=$3
ffmpeg -v error -y -i p0.mp4 -i p1.mp4 -i p2.mp4 -i p3.mp4 -i "$4" -i "$5" -i mix.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1,split[x][y];[x]trim=end_frame=$A,setpts=PTS-STARTPTS[a];[y]trim=start_frame=$B,setpts=PTS-STARTPTS[b];[a][4:v][5:v][b]concat=n=4:v=1[v]" -map "[v]" -map 6:a -r 30 -c:v libx264 -preset slow -crf 11 -maxrate 12M -bufsize 18M -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,duration,nb_read_packets -of csv=p=0 "$OUT"; ls -la "$OUT"
