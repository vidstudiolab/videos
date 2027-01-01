#!/bin/bash
# bash go.sh sortie.mp4 : rendu complet en 4 processus, puis assemblage avec le son. À lancer en arrière-plan.
set -e
cd "$(dirname "$0")"; OUT=${1:-out.mp4}
N=$(python3 -c "import json;print(int(json.load(open('timing.json'))['dur']*30))"); Q=$(((N+3)/4)); rm -f p?.mp4; P=()
for i in 0 1 2 3; do B=$(((i+1)*Q)); [ $B -gt $N ] && B=$N; node render.js $((8200+i)) $((i*Q)) $B p$i.mp4 & P+=($!); done
for x in "${P[@]}"; do wait $x; done
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\n" > l.txt
# Qualité maximale sous la limite GitHub de 100 Mo : ne pas baisser ces valeurs
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 11 -maxrate 15M -bufsize 22M -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
ls -la "$OUT"; ffprobe -v error -show_entries stream=codec_name,width,height,duration,bit_rate -of csv=p=0 "$OUT"
