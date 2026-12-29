N=1806; for k in 0 1 2 3; do python3 render.py $k $((N*k/4)) $((N*(k+1)/4)) > r$k.log 2>&1 & done; wait; cat r*.log | grep done
