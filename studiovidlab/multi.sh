#!/bin/bash
# bash multi.sh sortie.mp4 A1 B1 A2 B2 ... : refait plusieurs passages (images A à B-1, dans l'ordre, sans chevauchement) par-dessus le rendu p0 à p3, puis réassemble avec le son
set -e
cd "$(dirname "$0")"; OUT=$1; shift; N=$(python3 -c "import json;print(int(json.load(open('timing.json'))['dur']*30))"); I=(-i p0.mp4 -i p1.mp4 -i p2.mp4 -i p3.mp4); K=0; P=(); Z=0; F=""; L=""; n=$(($#/2))
S="[0:v][1:v][2:v][3:v]concat=n=4:v=1,split=$((n+1))"; for k in $(seq 0 $n); do S+="[s$k]"; done
while [ $# -gt 1 ]; do node render.js $((8400+K)) $1 $2 m$K.mp4 & P+=($!); I+=(-i m$K.mp4); F+=";[s$K]trim=start_frame=$Z:end_frame=$1,setpts=PTS-STARTPTS[t$K]"; [ $Z -lt $1 ] && L+="[t$K]" || F=${F%;*}";[s$K]nullsink"; L+="[$((4+K)):v]"; Z=$2; K=$((K+1)); shift 2; done
for x in "${P[@]}"; do wait $x; done
F+=";[s$K]trim=start_frame=$Z:end_frame=$N,setpts=PTS-STARTPTS[t$K]"; L+="[t$K]"; C=$(grep -o '\[' <<<"$L" | wc -l)
ffmpeg -v error -y "${I[@]}" -i mix.wav -filter_complex "$S$F;${L}concat=n=$C:v=1[v]" -map "[v]" -map $((4+n)):a -r 30 -c:v libx264 -preset slow -crf 11 -maxrate 15M -bufsize 22M -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,duration,nb_read_packets -of csv=p=0 "$OUT"; ls -la "$OUT"
