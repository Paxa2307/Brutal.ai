"""Mix a rendered section: narration (already in the mp4) + music + paper SFX.

  mix_section.py <ep_dir> <section> [music_db=-13]
Reads <ep>/render/sections/<sec>.mp4 and <ep>/music/<sec>.wav, writes <sec>_mix.mp4.
SFX: a paper swoosh on every 'wipe', a soft air pass on 'dip', a snap on 'flash'.
The music is ducked under the voice with a sidechain compressor.
"""
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from score_japan import SR, tt, lp, hp, bp, place, write, noise

ep, sec = sys.argv[1], sys.argv[2]; mdb = float(sys.argv[3]) if len(sys.argv) > 3 else -13
here = os.path.dirname(os.path.abspath(__file__))
shots = json.loads(subprocess.run(['node', os.path.join(here, 'shotlist.js'), ep, sec], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1])
src = os.path.join(ep, 'render/sections', sec + '.mp4')
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout)
L = int((dur + 2) * SR); fx = np.zeros((2, L), np.float32)

def swoosh(d=.7, lo=600, hi=5000):
    t = tt(d); x = noise(len(t)); sweep = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    y = bp(x, lo, hi) * sweep + .4 * lp(x, 300) * sweep
    return y / (np.abs(y).max() + 1e-9)

def snap():
    t = tt(.25); return hp(noise(len(t)), 1500) * np.exp(-t * 40)

for sid, t0, d, tr in shots:
    if tr == 'wipe': place(fx, swoosh(.8), max(0, t0 - .45), .35, .3)
    elif tr == 'dip': place(fx, swoosh(1.4, 200, 1500), max(0, t0 - .7), .25)
    elif tr == 'flash': place(fx, snap(), t0, .4)
sfx = os.path.join(ep, 'render/sections', sec + '_sfx.wav'); write(sfx, fx[:, :int(dur * SR)])
mus = os.path.join(ep, 'music', sec + '.wav'); out = os.path.join(ep, 'render/sections', sec + '_mix.mp4')
flt = (f"[0:a]aformat=channel_layouts=stereo,asplit=2[v][vk];[1:a]volume={mdb}dB[m];[m][vk]sidechaincompress=threshold=0.03:ratio=4:attack=60:release=600[md];"
       f"[2:a]volume=-6dB[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-i', mus, '-i', sfx, '-filter_complex', flt, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out], check=True)
os.remove(sfx); print('done', out)
