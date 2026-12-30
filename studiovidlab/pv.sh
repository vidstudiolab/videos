#!/bin/bash
# bash pv.sh plan@avancement ... : aperçu réparti sur 3 navigateurs, planches /tmp/pv0.jpg à pv2.jpg
cd "$(dirname "$0")"; A=("$@"); N=$(( (${#A[@]}+2)/3 ))
for i in 0 1 2; do S=("${A[@]:$((i*N)):$N}"); [ ${#S[@]} -gt 0 ] && timeout 100 node prev.js /tmp/pv$i.jpg $((8110+i)) "${S[@]}" & done; wait
