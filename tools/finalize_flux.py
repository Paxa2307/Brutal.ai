"""Build <ep>/images/ from the FLUX runs: main run v0, overridden by picks from the
fix runs (visuals/picks-flux.json: id -> "v0" | "v1" | "fix2:v0" ...), then small
background objects painted out (visuals/paintout.txt, via tools/paint_out.py).
Usage: finalize_flux.py <episode_dir>"""
import json, os, shutil, subprocess, sys
ep = sys.argv[1]; V = f'{ep}/visuals'
picks = json.load(open(f'{V}/picks-flux.json'))
paint = {}
for line in open(f'{V}/paintout.txt'):
    p = line.split()
    if p and not p[0].startswith('#'): paint[p[0]] = p[1:]
shots = json.load(open(f'{ep}/shots.json'))
os.makedirs(f'{ep}/images', exist_ok=True)
here = os.path.dirname(os.path.abspath(__file__))
for s in shots:
    i = s['id']
    src = f'{ep}/images-flux/{i}_v0.png'
    if i in picks:
        run, _, v = picks[i].rpartition(':')
        src = f'{ep}/images-flux-{run or "fix"}/{i}_{v}.png'
    if not os.path.exists(src):
        if os.path.exists(f'{ep}/graphics/{i}.png'): continue
        print('no image for', i); continue
    dst = f'{ep}/images/{i}.png'
    if i in paint:  # specs are written against the finally chosen image
        subprocess.run([sys.executable, f'{here}/paint_out.py', src, dst] + paint[i], check=True)
    else:
        shutil.copyfile(src, dst)
# shots that reuse another shot's picture
shutil.copyfile(f'{ep}/images/ch01_25.png', f'{ep}/images/ch07_18.png')
print('images ready')
