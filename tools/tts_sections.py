"""Voice each narration section with ElevenLabs (with timestamps).
Usage: tts_sections.py narration.json out_dir [section_id ...]
The API key is injected by the environment's network proxy."""
import base64, json, os, sys, urllib.request, urllib.error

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
    body = {'text': s['text'], 'model_id': MODEL,
            'voice_settings': {'stability': 0.5, 'similarity_boost': 0.8, 'style': 0.0, 'use_speaker_boost': True}}
    if prev: body['previous_text'] = prev[-500:]
    req = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',
        data=json.dumps(body).encode(), headers={'xi-api-key': 'placeholder', 'Content-Type': 'application/json'})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=600))
    except urllib.error.HTTPError as e:
        sys.exit(f"{s['id']}: HTTP {e.code} {e.read()[:400]}")
    open(mp3, 'wb').write(base64.b64decode(r['audio_base64']))
    json.dump(r.get('normalized_alignment') or r.get('alignment'), open(f"{out}/{s['id']}.align.json", 'w'))
    print(s['id'], 'ok', flush=True)
    prev = s['text']
