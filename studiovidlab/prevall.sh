#!/bin/bash
# bash prevall.sh dossier plan@avancement ... : comme sheet.sh, sur 4 navigateurs, une planche par navigateur (c0 à c3)
cd "$(dirname "$0")"; O=$1; shift; mkdir -p $O; A=("$@"); N=$(( (${#A[@]}+3)/4 ))
for i in 0 1 2 3; do S=("${A[@]:$((i*N)):$N}"); [ ${#S[@]} -gt 0 ] && timeout 110 node prev.js $O/c$i.jpg $((8110+i)) "${S[@]}" & done; wait
