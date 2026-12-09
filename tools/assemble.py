"""Assemble the final video from shots, images, graphics and narration.
Usage: assemble.py <episode_dir> [--preview N]   (preview: only first N shots, 720p)
Outputs <episode_dir>/render/final.mp4 and <episode_dir>/render/subtitles.srt"""
import json, os, subprocess, sys, zlib
from concurrent.futures import ThreadPoolExecutor

ep = sys.argv[1]
preview = int(sys.argv[sys.argv.index('--preview') + 1]) if '--preview' in sys.argv else None
W, H = (1280, 720) if preview else (1920, 1080)
FPS = 30
out = f'{ep}/render'; clips = f'{out}/clips'; os.makedirs(clips, exist_ok=True)
shots = json.load(open(f'{ep}/shots.json'))
if preview: shots = shots[:preview]

def src(s):
    g = f'{ep}/graphics/{s["id"]}.png'
    return (g, True) if os.path.exists(g) else (f'{ep}/images/{s["id"]}.png', False)

# 6 camera moves, picked deterministically per shot
MOVES = ['in', 'out', 'left', 'right', 'in_up', 'out_down']

def render(s):
    path, is_gfx = src(s)
    dst = f'{clips}/{s["id"]}.mp4'
    dur = s['end'] - s['start']
    n = max(2, round(dur * FPS))
    if os.path.exists(dst) and abs(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst], capture_output=True, text=True).stdout or 0) - n / FPS) < 0.05:
        return dst
    if not os.path.exists(path):
        raise SystemExit(f'missing image for {s["id"]}: {path}')
    BW, BH = W * 2, H * 2   # supersample for smooth motion
    pre = f'scale={BW}:{BH}:force_original_aspect_ratio=increase:flags=lanczos,crop={BW}:{BH}'
    if not is_gfx:
        pre += ',unsharp=5:5:0.6:5:5:0'
    if is_gfx:
        z, x, y = f"1+0.03*on/{n}", "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    else:
        m = MOVES[zlib.crc32(s['id'].encode()) % len(MOVES)]
        Z = 0.12
        if m == 'in':      z, x, y = f"1+{Z}*on/{n}", "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
        elif m == 'out':   z, x, y = f"1+{Z}-{Z}*on/{n}", "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
        elif m == 'left':  z, x, y = f"1+{Z}", f"(iw-iw/zoom)*(1-on/{n})", "ih/2-(ih/zoom/2)"
        elif m == 'right': z, x, y = f"1+{Z}", f"(iw-iw/zoom)*on/{n}", "ih/2-(ih/zoom/2)"
        elif m == 'in_up': z, x, y = f"1+{Z}*on/{n}", "iw/2-(iw/zoom/2)", f"(ih-ih/zoom)*(1-0.5*on/{n})"
        else:              z, x, y = f"1+{Z}-{Z}*on/{n}", "iw/2-(iw/zoom/2)", f"(ih-ih/zoom)*(0.5+0.5*on/{n})"
    vf = f"{pre},zoompan=z='{z}':x='{x}':y='{y}':d={n}:s={W}x{H}:fps={FPS},format=yuv420p"
    if s['kind'] == 'card':
        vf += f",fade=t=in:st=0:d=0.6,fade=t=out:st={max(0, n / FPS - 0.6):.2f}:d=0.6"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', path, '-vf', vf, '-frames:v', str(n),
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-r', str(FPS), dst], check=True)
    return dst

with ThreadPoolExecutor(2) as ex:
    done = 0
    for _ in ex.map(render, shots):
        done += 1
        if done % 25 == 0: print('clips', done, '/', len(shots), flush=True)

with open(f'{out}/list.txt', 'w') as f:
    for s in shots: f.write(f"file 'clips/{s['id']}.mp4'\n")
video = f'{out}/video_only.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{out}/list.txt', '-c', 'copy', video], check=True)

narr = f'{ep}/full-narration.mp3'
final = f'{out}/{"preview" if preview else "final"}.mp4'
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', narr]
music = f'{ep}/music.mp3'
if os.path.exists(music) and not preview:
    cmd += ['-stream_loop', '-1', '-i', music, '-filter_complex',
            '[2:a]volume=0.10,afade=t=in:d=3[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]',
            '-map', '0:v', '-map', '[a]']
else:
    cmd += ['-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5[a]', '-map', '0:v', '-map', '[a]']
cmd += ['-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', final]
subprocess.run(cmd, check=True)

# subtitles from narration timings (tags removed), one line per shot text chunk
def ts(t):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int((s % 1) * 1000):03d}'
with open(f'{out}/subtitles.srt', 'w') as f:
    for i, s in enumerate(json.load(open(f'{ep}/shots.json')), 1):
        f.write(f"{i}\n{ts(s['start'])} --> {ts(s['end'] - 0.05)}\n{s['text']}\n\n")
print('DONE', final)
