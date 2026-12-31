#!/bin/bash
# pv.sh scene "t1,t2" [cols] [scale]: сначала синтаксис, потом раскадровка
cp scenes/$1.js ../chk_$1.mjs; cp rig.js ../chk_rig.mjs
node --check ../chk_rig.mjs 2>&1 | cut -c1-200 | head -4
out=$(node --check ../chk_$1.mjs 2>&1); if [ -n "$out" ]; then echo "$out" | python3 -c "
import sys;L=sys.stdin.read().split('\n');c=next((l.find('^') for l in L if l.strip().startswith('^')),0);print(L[0][-60:]);print('…'+L[1][max(0,c-160):c+30]);print(L[4] if len(L)>4 else '')"; exit 1; fi
timeout 85 node render.mjs $1 --at $2 --cols ${3:-2} --scale ${4:-.5} --jobs 3 2>&1 | tail -5
