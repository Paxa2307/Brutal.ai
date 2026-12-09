"""Split voiced sections into shots using ElevenLabs character timings.
Usage: shotlist.py <episode_dir>  -> writes shots.json"""
import json, re, sys
ep = sys.argv[1]
ORDER = ['cold_open'] + [f'ch{i:02d}' for i in range(1, 11)] + ['outro']
MIN, MAX = 3.2, 6.5
shots, offset = [], 0.0
for sid in ORDER:
    a = json.load(open(f'{ep}/audio/{sid}.align.json'))
    ch, st, en = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
    # visible characters (drop [tags]) with timings
    vis, depth = [], 0
    for c, s, e in zip(ch, st, en):
        if c == '[': depth += 1; continue
        if c == ']': depth -= 1; continue
        if depth == 0: vis.append((c, s, e))
    text = ''.join(c for c, _, _ in vis)
    dur = en[-1]
    # sentence spans
    spans, start = [], 0
    for m in re.finditer(r'[.!?…]+["”]?(\s+|$)|\n', text):
        end = m.end()
        if text[start:end].strip(): spans.append((start, end))
        start = end
    if text[start:].strip(): spans.append((start, len(text)))
    def t0(i):  # first non-space char time
        while i < len(vis) and vis[i][0].isspace(): i += 1
        return vis[min(i, len(vis)-1)][1]
    def t1(j):
        j -= 1
        while j > 0 and vis[j][0].isspace(): j -= 1
        return vis[j][2]
    sec_shots = []
    if sid.startswith('ch'):
        # the "Chapter X. Title." heading = first two sentences -> title card
        head_end = spans[1][1]
        sec_shots.append({'kind': 'card', 'a': 0, 'b': head_end})
        spans = spans[2:]
    cur = None
    for a_, b_ in spans:
        if cur is None: cur = [a_, b_]; continue
        if t1(cur[1]) - t0(cur[0]) < MIN and t1(b_) - t0(cur[0]) <= MAX:
            cur[1] = b_
        else:
            sec_shots.append({'kind': 'img', 'a': cur[0], 'b': cur[1]}); cur = [a_, b_]
    if cur: sec_shots.append({'kind': 'img', 'a': cur[0], 'b': cur[1]})
    # timing: each shot runs from its first word to the next shot's first word
    for k, s in enumerate(sec_shots):
        s_start = 0.0 if k == 0 else t0(s['a'])
        s_end = dur if k == len(sec_shots) - 1 else t0(sec_shots[k+1]['a'])
        shots.append({'id': f'{sid}_{k:02d}', 'section': sid, 'kind': s['kind'],
                      'start': round(offset + s_start, 3), 'end': round(offset + s_end, 3),
                      'text': ' '.join(text[s['a']:s['b']].split())})
    offset += dur
json.dump(shots, open(f'{ep}/shots.json', 'w'), ensure_ascii=False, indent=1)
img = [s for s in shots if s['kind'] == 'img']
print(len(shots), 'shots,', len(img), 'images, total', round(offset/60, 1), 'min, avg img', round(sum(s['end']-s['start'] for s in img)/len(img), 1), 's')
