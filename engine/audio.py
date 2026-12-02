"""Аудио для серии: озвучка реплик голосами ElevenLabs (с эмоциональными пометками v3),
обработка, таймлайн с огибающей громкости для липсинка, синтезированная музыка и SFX.

Запуск: python3 engine/audio.py episodes/epXX
Перебивание: у реплики "interrupt": true — она начинается до конца предыдущей,
а предыдущая обрывается (в её tts-тексте стоит «—» в конце).
Ключ ElevenLabs подставляет прокси среды (заголовок xi-api-key).
Озвученные реплики кэшируются в voice_cache/ (по хэшу текста) — повторная сборка не тратит символы.
Результат: build/voice_*.wav, build/mix.wav, build/timeline.json
"""
import hashlib, json, os, subprocess, sys, urllib.request
import numpy as np
import soundfile as sf

HERE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
OUT = os.path.join(HERE, 'build')
CACHE = os.path.join(HERE, 'voice_cache')
os.makedirs(OUT, exist_ok=True); os.makedirs(CACHE, exist_ok=True)
SR = 44100
FPS = 30
API_KEY = os.environ.get('ELEVENLABS_API_KEY', 'proxy-injected')
MODEL = 'eleven_v3'

# Фирменные голоса канала (сохранены в аккаунте ElevenLabs)
CAST = {
    's': dict(voice_id='yCQKgWAb0qOmFZD3lQYH', name='Доктор Шпиндель', stability=0.5, tempo=1.22),
    'h': dict(voice_id='hwnfOLrmUDoiKqJyig2r', name='Гектор (носок)', stability=0.5, tempo=1.15),
}


def eleven(text, c):
    key = hashlib.sha1(f"{c['voice_id']}|{MODEL}|{c['stability']}|{text}".encode()).hexdigest()[:16]
    path = os.path.join(CACHE, f'{key}.mp3')
    if not os.path.exists(path):
        body = dict(text=text, model_id=MODEL, voice_settings=dict(stability=c['stability'], similarity_boost=0.8))
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{c['voice_id']}?output_format=mp3_44100_128",
            data=json.dumps(body).encode(), headers={'xi-api-key': API_KEY, 'Content-Type': 'application/json'})
        try:
            data = urllib.request.urlopen(req, timeout=180).read()
        except urllib.error.HTTPError as e:
            sys.exit(f'ElevenLabs {e.code}: {e.read()[:400].decode()}')
        open(path, 'wb').write(data)
    return path


def synth_line(i, line):
    c = CAST[line['who']]
    src = eleven(line.get('tts', line['text']), c)
    out = os.path.join(OUT, f'voice_{i:02d}.wav')
    flt = [f'aresample={SR}', f"atempo={c['tempo']}", 'highpass=f=60',
           'acompressor=threshold=-20dB:ratio=2.5:attack=5:release=100',
           'silenceremove=start_periods=1:start_threshold=-50dB:stop_periods=-1:stop_threshold=-50dB:stop_duration=0.35']
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', ','.join(flt), '-ac', '1', out], check=True)
    y, _ = sf.read(out)
    return squeeze_pauses(y, keep=0.45 if line.get('cam') == 'drama' else 0.14)


def squeeze_pauses(y, keep=0.14, rel=0.09):
    """Укорачивает паузы внутри реплики до keep секунд — держим темп TikTok."""
    hop = SR // 100
    e = np.array([np.sqrt(np.mean(y[k:k + hop] ** 2)) for k in range(0, len(y), hop)])
    quiet = e < rel * np.percentile(e, 95)
    out, k = [], 0
    while k < len(e):
        if quiet[k]:
            j = k
            while j < len(e) and quiet[j]: j += 1
            n = j - k
            keepn = min(n, int(keep * 100))
            seg = y[k * hop:(k + keepn) * hop]
            out.append(seg); k = j
        else:
            out.append(y[k * hop:(k + 1) * hop]); k += 1
    return np.concatenate(out)


def envelope(y):
    hop = SR // FPS
    n = int(np.ceil(len(y) / hop))
    e = np.array([np.sqrt(np.mean(y[k * hop:(k + 1) * hop] ** 2)) if k * hop < len(y) else 0 for k in range(n)])
    p = np.percentile(e[e > 0], 90) if np.any(e > 0) else 1
    return np.clip(e / (p + 1e-9), 0, 1)


# ---------------- синтез музыки и звуков ----------------
def adsr(n, a=0.005, r=0.08):
    t = np.arange(n) / SR
    env = np.minimum(1, t / a) * np.exp(-t / r)
    return env

def tone(freq, dur, kind='saw', a=0.005, r=0.1):
    n = int(dur * SR); t = np.arange(n) / SR
    if kind == 'saw':
        w = 2 * ((t * freq) % 1) - 1
    elif kind == 'square':
        w = np.sign(np.sin(2 * np.pi * freq * t))
    else:
        w = np.sin(2 * np.pi * freq * t)
    return w * adsr(n, a, r)

def lowpass(x, cutoff):
    # простой однополюсный ФНЧ
    alpha = 1 - np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)):
        acc += alpha * (x[i] - acc); y[i] = acc
    return y

def note(n):  # MIDI -> Гц
    return 440 * 2 ** ((n - 69) / 12)

def add(out, x, i0, g=1.0):
    if i0 >= len(out) or i0 < 0: return
    m = min(len(x), len(out) - i0); out[i0:i0 + m] += g * x[:m]

def music(total):
    """Чудаковатый «безумно-лабораторный» бит: прыгающий бас, пиццикато, тиканье."""
    bpm = 118; beat = 60 / bpm
    out = np.zeros(int((total + 2) * SR))
    # гармония: Am - F - Dm - E (по такту)
    bars = [(45, [57, 60, 64]), (41, [57, 60, 65]), (38, [57, 62, 65]), (40, [56, 59, 64])]
    bass_pat = [0, 12, 0, 7, 0, 12, 10, 7]  # восьмые
    t = 0.0; bar = 0
    # заранее синтезируем ноты, чтобы не гонять фильтр тысячу раз
    cache = {}
    def get(key, fn):
        if key not in cache: cache[key] = fn()
        return cache[key]
    while t < total + 1:
        root, chord = bars[bar % 4]
        for k, off in enumerate(bass_pat):
            st = t + k * beat / 2
            b = get(('b', root + off), lambda: lowpass(tone(note(root + off), beat / 2 * 0.9, 'saw', 0.003, 0.09), 900))
            add(out, b, int(st * SR), 0.55)
        for k in range(4):  # пиццикато на слабые доли
            st = t + k * beat + beat / 2
            for j, n_ in enumerate(chord):
                p = get(('p', n_ + 12), lambda: tone(note(n_ + 12), 0.25, 'square', 0.002, 0.05))
                add(out, p, int((st + j * 0.012) * SR), 0.07)
        for k in range(8):  # хай-хэт
            st = t + k * beat / 2
            def mkh():
                x = np.random.default_rng(1).uniform(-1, 1, int(0.04 * SR))
                return (x - lowpass(x, 6000)) * adsr(int(0.04 * SR), 0.001, 0.01)
            add(out, get('h', mkh), int(st * SR), 0.10 if k % 2 else 0.05)
        t += beat * 4; bar += 1
    return out / (np.max(np.abs(out)) + 1e-9)

def sfx_pop():
    n = int(0.12 * SR); t = np.arange(n) / SR
    f = 300 + 900 * t / t[-1]
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04)

def sfx_whoosh():
    n = int(0.35 * SR); rng = np.random.default_rng(3)
    x = rng.uniform(-1, 1, n); env = np.sin(np.linspace(0, np.pi, n)) ** 2
    return (x - lowpass(x, 400)) * env * 0.6

def sfx_drama():
    # «дун-дун-ДУН»
    out = np.zeros(int(1.6 * SR))
    for k, (n_, d) in enumerate([(40, 0.22), (40, 0.22), (36, 1.0)]):
        st = [0, 0.28, 0.56][k]
        x = sum(lowpass(tone(note(n_ + o), d + 0.3, 'saw', 0.01, 0.35 if k == 2 else 0.15), 1200) for o in (0, 12, 7))
        i0 = int(st * SR); out[i0:i0 + len(x)] += x[:len(out) - i0]
    return out / np.max(np.abs(out))

def sfx_rim():
    # «ба-дум-тсс»
    out = np.zeros(int(1.0 * SR))
    for st, f in [(0, 180), (0.16, 120)]:
        x = np.sin(2 * np.pi * f * np.arange(int(0.15 * SR)) / SR) * adsr(int(0.15 * SR), 0.002, 0.05)
        i0 = int(st * SR); out[i0:i0 + len(x)] += x
    rng = np.random.default_rng(5); n = int(0.6 * SR)
    cym = rng.uniform(-1, 1, n); cym = (cym - lowpass(cym, 5000)) * adsr(n, 0.002, 0.18)
    i0 = int(0.34 * SR); out[i0:i0 + n] += 0.9 * cym
    return out / np.max(np.abs(out))


def main():
    script = json.load(open(os.path.join(HERE, 'script.json'), encoding='utf-8'))
    lines = script['lines']
    t = 0.12
    voice_track = []   # [start, y]
    tl = []
    prev_card = None
    for i, ln in enumerate(lines):
        y = synth_line(i, ln)
        if ln.get('interrupt') and voice_track:
            # начинаем раньше конца предыдущей реплики и обрываем её
            pst, py = voice_track[-1]
            cut_at = max(pst + 0.6, pst + len(py) / SR - 0.35)
            keep = int((cut_at - pst + 0.12) * SR)
            if keep < len(py):
                py = py[:keep].copy(); f = min(len(py), int(0.08 * SR))
                py[-f:] *= np.linspace(1, 0, f)
                voice_track[-1][1] = py
                tl[-1]['dur'] = round(len(py) / SR, 3)
                tl[-1]['env'] = tl[-1]['env'][:int(len(py) / SR * FPS) + 1]
            t = cut_at
        dur = len(y) / SR
        tl.append(dict(i=i, who=ln['who'], start=round(t, 3), dur=round(dur, 3), text=ln.get('cap', ln['text']),
                       sm=ln['sm'], hm=ln['hm'], card=ln.get('card'), cam=ln.get('cam'), sfx=ln.get('sfx'),
                       stamp=ln.get('stamp'), env=[round(float(v), 3) for v in envelope(y)]))
        voice_track.append([t, y])
        gap = ln.get('gap', 0.28 if ln['who'] == 'h' else 0.12)
        if ln.get('sfx') == 'drama':
            gap = max(gap, 0.5)
        t += dur + gap
        print(f"{i:02d} {ln['who']} {dur:5.2f}s  {ln['text'][:50]}")
    t = max(st + len(y) / SR for st, y in voice_track) + 0.5
    total = t + 0.2
    n = int(total * SR)
    voice = np.zeros(n)
    for st, y in voice_track:
        add(voice, y, int(st * SR))
    voice /= np.max(np.abs(voice)) + 1e-9

    mus = music(total)[:n]
    env = np.convolve(np.abs(voice) > 0.02, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
    duck = 1 - 0.55 * np.clip(env * 3, 0, 1)
    mus = mus * duck * 0.16

    sfx = np.zeros(n)
    for ev in tl:
        if ev['card'] and ev['card'] != prev_card:
            add(sfx, sfx_pop(), int((ev['start'] - 0.08) * SR), 0.35)
        if ev['cam']:
            add(sfx, sfx_whoosh(), int((ev['start'] - 0.2) * SR), 0.35)
        if ev['stamp']:
            add(sfx, sfx_stamp(), int((ev['start'] + 0.38) * SR), 0.5)
        for name, at in parse_sfx(ev):
            add(sfx, SFX[name](), int(at * SR), SFX_GAIN.get(name, 0.4))
        if ev['sfx'] == 'drama':
            add(sfx, sfx_drama(), int((ev['start'] + ev['dur'] - 0.1) * SR), 0.45)
        if ev['sfx'] == 'rim':
            add(sfx, sfx_rim(), int((ev['start'] + ev['dur'] + 0.02) * SR), 0.4)
        prev_card = ev['card']

    mix = 0.9 * voice + mus + sfx
    mix /= np.max(np.abs(mix)) + 1e-9
    mix *= 0.89
    sf.write(os.path.join(OUT, 'mix.wav'), mix, SR)
    json.dump(dict(fps=FPS, total=round(total, 3), badge=script.get('badge', ''), lines=tl),
              open(os.path.join(OUT, 'timeline.json'), 'w'), ensure_ascii=False)
    print(f'итого {total:.1f} c')


def parse_sfx(ev):
    """sfx: строка или список вида "beep@end", "ding@0.6f" (доля реплики), "beep@1.2" (сек от начала)."""
    v = ev.get('sfx')
    items = v if isinstance(v, list) else ([v] if isinstance(v, str) and '@' in v else [])
    out = []
    for it in items:
        name, _, at = it.partition('@')
        if at == 'end':
            t = ev['start'] + ev['dur'] + 0.15
        elif at.endswith('f'):
            t = ev['start'] + ev['dur'] * float(at[:-1])
        else:
            t = ev['start'] + float(at)
        out.append((name, t))
    return out


def sfx_beep():
    n = int(0.32 * SR); t = np.arange(n) / SR
    env = np.minimum(1, t / 0.01) * np.minimum(1, (t[-1] - t) / 0.03)
    return 0.6 * np.sign(np.sin(2 * np.pi * 1320 * t)) * env * 0.5 + 0.5 * np.sin(2 * np.pi * 1320 * t) * env


def sfx_ding():
    n = int(0.9 * SR); t = np.arange(n) / SR
    spring = np.sin(2 * np.pi * (420 + 200 * np.exp(-t / 0.05)) * t) * np.exp(-t / 0.12)
    bell = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, d in [(1760, 0.5), (2640, 0.3), (3520, 0.2)])
    return 0.5 * spring + 0.35 * bell


SFX = {'beep': sfx_beep, 'ding': sfx_ding, 'pop': sfx_pop, 'whoosh': sfx_whoosh}
SFX_GAIN = {'beep': 0.28, 'ding': 0.5}


def sfx_stamp():
    # глухой удар печати
    n = int(0.25 * SR); t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (90 + 60 * np.exp(-t / 0.02)) * t) * np.exp(-t / 0.05)
    click = np.random.default_rng(9).uniform(-1, 1, n) * np.exp(-t / 0.008)
    return 0.8 * thump + 0.4 * click


if __name__ == '__main__':
    main()
