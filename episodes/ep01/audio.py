"""Аудио для серии: озвучка реплик (Piper через sherpa-onnx), обработка голосов,
таймлайн с огибающей громкости для липсинка, синтезированная музыка и SFX.

Запуск: python3 audio.py <папка_с_голосами_piper>
Результат: build/voice_*.wav, build/mix.wav, build/timeline.json
"""
import json, os, subprocess, sys
import numpy as np
import soundfile as sf
import sherpa_onnx

HERE = os.path.dirname(os.path.abspath(__file__))
VOICES = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'voices')
OUT = os.path.join(HERE, 'build')
os.makedirs(OUT, exist_ok=True)
SR = 44100
FPS = 30

# Голоса персонажей
CAST = {
    # Шпиндель: самый высокий голос, ускорен и приподнят — маниакальная скороговорка
    's': dict(voice='dmitri-medium', speed=1.12, semitones=+2.0, echo=None),
    # Гектор: самый низкий голос, медленнее и ниже — бархатное высокомерие
    'h': dict(voice='ruslan-medium', speed=0.90, semitones=-3.0, echo='aecho=0.8:0.7:35:0.18'),
}

_tts = {}
def tts(voice):
    if voice not in _tts:
        d = os.path.join(VOICES, f'vits-piper-ru_RU-{voice}')
        name = voice
        cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
            vits=sherpa_onnx.OfflineTtsVitsModelConfig(
                model=f'{d}/ru_RU-{name}.onnx', tokens=f'{d}/tokens.txt', data_dir=f'{d}/espeak-ng-data',
                noise_scale=0.75, noise_scale_w=0.9),
            num_threads=4))
        _tts[voice] = sherpa_onnx.OfflineTts(cfg)
    return _tts[voice]


def synth_line(i, line):
    c = CAST[line['who']]
    raw = os.path.join(OUT, f'raw_{i:02d}.wav')
    out = os.path.join(OUT, f'voice_{i:02d}.wav')
    a = tts(c['voice']).generate(line['text'], sid=0, speed=c['speed'])
    sf.write(raw, np.array(a.samples), a.sample_rate)
    f = 2 ** (c['semitones'] / 12)
    flt = [f'asetrate={a.sample_rate * f:.0f}', f'aresample={SR}', f'atempo={1 / f:.4f}',
           'highpass=f=70', 'acompressor=threshold=-18dB:ratio=3:attack=5:release=80',
           'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_threshold=-45dB:stop_duration=0.25']
    if c['echo']:
        flt.append(c['echo'])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', ','.join(flt), '-ac', '1', out], check=True)
    y, _ = sf.read(out)
    return y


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
    voice_track = []
    tl = []
    prev_card = None
    for i, ln in enumerate(lines):
        y = synth_line(i, ln)
        dur = len(y) / SR
        tl.append(dict(i=i, who=ln['who'], start=round(t, 3), dur=round(dur, 3), text=ln.get('cap', ln['text']),
                       sm=ln['sm'], hm=ln['hm'], card=ln.get('card'), cam=ln.get('cam'), sfx=ln.get('sfx'),
                       env=[round(float(v), 3) for v in envelope(y)]))
        voice_track.append((t, y))
        # пауза: после колкостей Гектора — чуть дольше, чтобы шутка «села»
        gap = 0.38 if ln['who'] == 'h' else 0.16
        if ln.get('sfx') == 'drama':
            gap = 0.5
        t += dur + gap
        print(f"{i:02d} {ln['who']} {dur:5.2f}s  {ln['text'][:50]}")
    total = t + 0.2
    n = int(total * SR)
    voice = np.zeros(n)
    for st, y in voice_track:
        i0 = int(st * SR); voice[i0:i0 + len(y)] += y[:n - i0]
    voice /= np.max(np.abs(voice)) + 1e-9

    # музыка с «ныряющей» громкостью под голос
    mus = music(total)[:n]
    env = np.convolve(np.abs(voice) > 0.02, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
    duck = 1 - 0.55 * np.clip(env * 3, 0, 1)
    mus = mus * duck * 0.16

    sfx = np.zeros(n)
    def put(x, at, g):
        add(sfx, x, int(at * SR), g)
    for ev in tl:
        if ev['card'] and ev['card'] != prev_card:
            put(sfx_pop(), ev['start'] - 0.08, 0.35)
        if ev['cam']:
            put(sfx_whoosh(), ev['start'] - 0.2, 0.35)
        if ev['sfx'] == 'drama':
            put(sfx_drama(), ev['start'] + ev['dur'] - 0.1, 0.45)
        if ev['sfx'] == 'rim':
            put(sfx_rim(), ev['start'] + ev['dur'] + 0.02, 0.4)
        prev_card = ev['card']

    mix = 0.9 * voice + mus + sfx
    mix /= np.max(np.abs(mix)) + 1e-9
    mix *= 0.89
    sf.write(os.path.join(OUT, 'mix.wav'), mix, SR)
    json.dump(dict(fps=FPS, total=round(total, 3), lines=tl), open(os.path.join(OUT, 'timeline.json'), 'w'), ensure_ascii=False)
    print(f'итого {total:.1f} c')


if __name__ == '__main__':
    main()
