"""Join the mixed sections of a motion episode into one upload file, with subtitles and chapter times.
Usage: python3 tools/motion/final_ep.py <episode_dir> <out_name>
Reads <episode_dir>/render/sections/<id>_mix.mp4 in narration.json order.
Writes <episode_dir>/render/<out_name>.mp4 (video copied, audio loudness-normalised to -14 LUFS, true peak -1.5 dB),
<episode_dir>/publish/subtitles.en.srt and prints the start time of every section."""
import json, os, re, subprocess, sys, textwrap

ep, name = sys.argv[1], sys.argv[2]
secs = [s['id'] for s in json.load(open(f'{ep}/narration.json'))]
texts = {s['id']: s['text'] for s in json.load(open(f'{ep}/narration.json'))}
sd = f'{ep}/render/sections'
missing = [s for s in secs if not os.path.exists(f'{sd}/{s}_mix.mp4')]
if missing: raise SystemExit('missing sections: ' + ', '.join(missing))

def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
starts, t = {}, 0.0
for s in secs: starts[s] = t; t += dur(f'{sd}/{s}_mix.mp4')
total = t

# 1) join: video copied, audio decoded and normalised in two passes
lst = f'{ep}/render/final_list.txt'
with open(lst, 'w') as f:
    for s in secs: f.write(f"file 'sections/{s}_mix.mp4'\n")
joined = f'{ep}/render/{name}.joined.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', joined], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', joined, '-vn', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
final = f'{ep}/render/{name}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', joined, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-af', ln + ',aresample=48000',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', final], check=True)
os.remove(joined)

# 2) subtitles from the per-section character alignments
def ts(x):
    h, rr = divmod(x, 3600); mm, ss = divmod(rr, 60)
    return f'{int(h):02d}:{int(mm):02d}:{int(ss):02d},{int(round((ss % 1) * 1000)) % 1000:03d}'
cues = []
for s in secs:
    a = json.load(open(f'{ep}/audio/{s}.align.json')); ch = ''.join(a['characters']); st, en = a['character_start_times_seconds'], a['character_end_times_seconds']
    pos = 0
    for line in texts[s].split('\n'):
        clean = re.sub(r'\[[^\]]*\]\s*', '', line).strip()
        for part in re.split(r'(?<!Mr\.)(?<=[.?!])\s+(?=[A-Z"“…])', clean):
            part = part.strip()
            if not part: continue
            k = ch.find(part[:14], pos)
            if k < 0: continue
            e = min(len(ch) - 1, k + len(part) - 1)
            # long sentences: split into chunks of at most two 42-char lines
            words, chunks, cur = part.split(), [], []
            for w in words:
                if len(' '.join(cur + [w])) > 80 and cur: chunks.append(' '.join(cur)); cur = [w]
                else: cur.append(w)
            if cur: chunks.append(' '.join(cur))
            ci = k
            for c in chunks:
                ce = min(len(ch) - 1, ci + len(c) - 1)
                cues.append((starts[s] + st[ci], starts[s] + en[ce] + .25, '\n'.join(textwrap.wrap(c, 42))))
                ci = ce + 2
            pos = k + 1
cues.sort()
with open(f'{ep}/publish/subtitles.en.srt', 'w') as f:
    for i, (a0, b0, txt) in enumerate(cues, 1):
        nb = cues[i][0] - .04 if i < len(cues) else b0
        f.write(f'{i}\n{ts(a0)} --> {ts(min(b0, nb))}\n{txt}\n\n')

for s in secs: print(f'{s:10s} {int(starts[s] // 60)}:{int(starts[s] % 60):02d}')
print('total', f'{int(total // 60)}:{int(total % 60):02d}', final)
