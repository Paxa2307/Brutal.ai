"""Voice each narration section with ElevenLabs (with timestamps).
Usage: tts_sections.py narration.json out_dir [section_id ...]
Sections longer than MAXC characters are voiced in line-aligned chunks (with previous/next text for continuity),
then joined into one mp3 and one alignment.
The API key is injected by the environment's network proxy."""
import base64, json, os, subprocess, sys, tempfile, urllib.request, urllib.error
MAXC = 2800

VOICE = 'SAxJUlDKRc79XAyeWyMu'   # Morgan
MODEL = 'eleven_v4'
sections = json.load(open(sys.argv[1]))
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
only = set(sys.argv[3:])
prev = None
for s in sections:
    if only and s['id'] not in only:
        prev = s['text']; continue
    mp3 = f"{out}/{s['id']}.mp3"
    if os.path.exists(mp3):
        print(s['id'], 'exists, skipped'); prev = s['text']; continue
    lines, chunks, cur = s['text'].split('\n'), [], []
    n = max(1, -(-len(s['text']) // MAXC)); target = len(s['text']) / n
    for l in lines:
        if cur and len('\n'.join(cur + [l])) > target and len(chunks) < n - 1: chunks.append('\n'.join(cur)); cur = [l]
        else: cur.append(l)
    chunks.append('\n'.join(cur))
    tmp = tempfile.mkdtemp(); files, al = [], {'characters': [], 'character_start_times_seconds': [], 'character_end_times_seconds': []}; off = 0.0
    for k, ch in enumerate(chunks):
        body = {'text': ch, 'model_id': MODEL,
                'voice_settings': {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True}}
        pt = (prev + '\n' if prev and k == 0 else '') + '\n'.join(chunks[:k])
        if pt: body['previous_text'] = pt[-500:]
        if k + 1 < len(chunks): body['next_text'] = chunks[k + 1][:300]
        req = urllib.request.Request(
            f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
            data=json.dumps(body).encode(), headers={'xi-api-key': 'placeholder', 'Content-Type': 'application/json'})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=600))
        except urllib.error.HTTPError as e:
            sys.exit(f"{s['id']}: HTTP {e.code} {e.read()[:400]}")
        f = f'{tmp}/{k}.mp3'; open(f, 'wb').write(base64.b64decode(r['audio_base64'])); files.append(f)
        a = r.get('normalized_alignment') or r.get('alignment')
        if k:
            al['characters'].append('\n'); al['character_start_times_seconds'].append(off); al['character_end_times_seconds'].append(off)
        al['characters'] += a['characters']
        al['character_start_times_seconds'] += [t + off for t in a['character_start_times_seconds']]
        al['character_end_times_seconds'] += [t + off for t in a['character_end_times_seconds']]
        off += float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    if len(files) == 1: os.replace(files[0], mp3)
    else:
        inp = sum((['-i', f] for f in files), [])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ''.join(f'[{i}:a]' for i in range(len(files))) + f'concat=n={len(files)}:v=0:a=1', '-c:a', 'libmp3lame', '-b:a', '128k', mp3], check=True)
    json.dump(al, open(f"{out}/{s['id']}.align.json", 'w'))
    print(s['id'], 'ok', flush=True)
    prev = s['text']
