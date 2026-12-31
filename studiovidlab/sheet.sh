#!/bin/bash
# bash sheet.sh sortie.jpg plan@avancement ... : comme pv.sh, mais une seule planche
O=$1; shift; bash "$(dirname "$0")/pv.sh" "$@"; ffmpeg -v error -y -i /tmp/pv0.jpg -i /tmp/pv1.jpg -i /tmp/pv2.jpg -filter_complex "[0][1][2]vstack=3,scale=1500:-1" $O 2>/dev/null
