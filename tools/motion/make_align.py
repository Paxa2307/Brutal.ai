"""Turn ElevenLabs alignment JSON into small JS files the motion pages load.
Usage: make_align.py <episode_dir> [tail_pad_seconds=1.0]
Writes <episode_dir>/motion/align/<section>.js: window.AL = {text, s, e, dur}
dur = audio length + tail pad: the section video runs exactly that long."""
import glob, json, os, subprocess, sys
ep = sys.argv[1]; pad = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
for f in sorted(glob.glob(f'{ep}/audio/*.align.json')):
    sec = os.path.basename(f).split('.')[0]
    a = json.load(open(f))
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{ep}/audio/{sec}.mp3'], capture_output=True, text=True).stdout)
    al = {'text': ''.join(a['characters']), 's': [round(x, 3) for x in a['character_start_times_seconds']],
          'e': [round(x, 3) for x in a['character_end_times_seconds']], 'dur': round(d + pad, 3), 'audio': round(d, 3)}
    open(f'{ep}/motion/align/{sec}.js', 'w').write('window.AL=' + json.dumps(al, ensure_ascii=False) + ';\n')
    print(sec, al['dur'])
