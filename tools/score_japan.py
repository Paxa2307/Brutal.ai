"""Synthesised score for feudal-Japan episodes: koto, shakuhachi, taiko, drones.
Pure numpy/scipy, no samples. Technique adapted from tools/music_kit.py on the
TikTok branch (Karplus-Strong plucks, filtered noise, convolution reverb).

Usage:
  score_japan.py --demo out.wav            # 40 s demo of every mood
  score_japan.py plan.json out.wav         # score for a whole episode
plan.json: {"duration": s, "seed": n, "sections": [[t0, t1, mood], ...],
            "hits": [t, ...], "silences": [[t0, t1], ...]}
moods: calm | sorrow | tension | battle | dark | silence
"""
import json, sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
rng = np.random.default_rng(3)

def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n)
def _sos(kind, f, o): return signal.butter(o, f, btype=kind, fs=SR, output='sos')
def lp(x, f, o=2): return signal.sosfilt(_sos('low', f, o), x)
def hp(x, f, o=2): return signal.sosfilt(_sos('high', f, o), x)
def bp(x, a, b, o=2): return signal.sosfilt(_sos('band', (a, b), o), x)

def env(n, a, r):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, min(n - na, int(r * SR)))
    e[:na] = np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr) ** 2
    return e

def place(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= buf.shape[1] or i < 0: return
    x = x[:buf.shape[1] - i] * g
    buf[0, i:i + len(x)] += x * np.sqrt(0.5 * (1 - pan))
    buf[1, i:i + len(x)] += x * np.sqrt(0.5 * (1 + pan))

# In-scale (Japanese in / miyako-bushi on D): D Eb G A Bb
SCALE = [0, 1, 5, 7, 8]
def note(deg, base=62):
    o, d = divmod(deg, 5); return base + 12 * o + SCALE[d]

def koto(m, dur=2.2, bright=0.6):
    """Karplus-Strong pluck with a slight pitch bend-in (koto oshide feel)."""
    f = mtof(m); N = int(SR / f); n = int(dur * SR)
    buf = (rng.random(N) * 2 - 1) * np.hanning(N) ** (1 - bright)
    out = np.zeros(n); damp = 0.9965
    for i in range(n):
        j = i % N
        nxt = buf[(i + 1) % N]
        out[i] = buf[j]
        buf[j] = damp * 0.5 * (buf[j] + nxt)
    out = hp(out, 90) * env(n, 0.002, 0.4)
    return out / (np.abs(out).max() + 1e-9)

def shakuhachi(m, dur, vib=5.0):
    """Breathy flute: sine + 2nd harmonic, slow attack, vibrato that grows, breath noise."""
    t = tt(dur); f = mtof(m)
    depth = 0.006 * np.clip(t / max(dur * 0.6, 0.1), 0, 1)
    ph = 2 * np.pi * np.cumsum(f * (1 + depth * np.sin(2 * np.pi * vib * t))) / SR
    tone = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)
    breath = bp(noise(len(t)), f * 0.9, min(f * 6, 9000)) * 0.35
    chiff = bp(noise(len(t)), 1500, 6000) * np.exp(-t * 30) * 0.6
    x = (tone + breath + chiff) * env(len(t), min(0.25, dur * 0.3), min(0.6, dur * 0.4))
    return lp(x, 4500)

def taiko(big=True):
    d = 1.6 if big else 0.7; t = tt(d)
    f0 = (62 if big else 120); f = f0 * (1 + 0.6 * np.exp(-t * 25))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (3.2 if big else 7))
    skin = lp(noise(len(t)), 900) * np.exp(-t * 35) * 0.5
    x = np.tanh(1.6 * (body + skin))
    return x / np.abs(x).max()

def drone(m, dur, dark=False):
    """Low string/organ bed: detuned saws, heavy low-pass, slow swell."""
    t = tt(dur); x = np.zeros(len(t))
    for det in (-0.004, 0.0, 0.005):
        for mm, g in ((m, 1.0), (m + 7, 0.5), (m + 12, 0.3)):
            ph = 2 * np.pi * mtof(mm) * (1 + det) * t
            x += g * (2 * (ph / (2 * np.pi) % 1) - 1)
    x = lp(x, 380 if dark else 650, 4)
    swell = 0.75 + 0.25 * np.sin(2 * np.pi * 0.07 * t)
    return x * swell * env(len(t), 3.0, 3.0)

def reverb(x, t60=3.2, wet=0.35):
    n = int(t60 * SR); t = np.arange(n) / SR
    ir = lp(noise(n), 5000) * np.exp(-6.9 * t / t60)
    ir /= np.sqrt((ir ** 2).sum())
    y = np.stack([signal.fftconvolve(x[c], ir if c == 0 else np.roll(ir, 211))[:x.shape[1]] for c in range(2)])
    return (1 - wet) * x + wet * y

def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)

def render(plan):
    D = plan['duration']; rng_ = np.random.default_rng(plan.get('seed', 1))
    L = int(D * SR) + SR
    groups = {k: np.zeros((2, L), np.float32) for k in ('drone', 'koto', 'flute', 'drum')}
    for t0, t1, mood in plan['sections']:
        dur = t1 - t0
        if mood == 'silence' or dur <= 0: continue
        base = {'calm': 38, 'sorrow': 38, 'tension': 37, 'battle': 38, 'dark': 33}[mood]
        place(groups['drone'], drone(base, dur + 2.5, dark=mood in ('dark', 'tension')), t0)
        if mood in ('calm', 'sorrow'):
            step = 2.6 if mood == 'calm' else 3.6; t = t0 + 1.0; deg = 5
            while t < t1 - 1.5:
                deg = int(np.clip(deg + rng_.choice([-2, -1, -1, 1, 1, 2]), 2, 9))
                place(groups['koto'], koto(note(deg, 50), 2.6), t, 0.9, rng_.uniform(-0.4, 0.4))
                if rng_.random() < 0.35:
                    place(groups['koto'], koto(note(deg + 2, 50), 2.0), t + step * 0.5, 0.6, rng_.uniform(-0.4, 0.4))
                t += step * rng_.uniform(0.85, 1.25)
            t = t0 + 4.0
            while t < t1 - 6:
                deg = int(rng_.integers(5, 9)); ln = rng_.uniform(3.0, 5.5)
                place(groups['flute'], shakuhachi(note(deg, 62), ln), t, 1.0 if mood == 'sorrow' else 0.7, 0.15)
                t += ln + rng_.uniform(6, 12)
        if mood in ('tension', 'dark'):
            t = t0 + 2.0
            while t < t1 - 1:
                place(groups['drum'], taiko(True), t, 0.45 if mood == 'dark' else 0.6)
                t += 2.4 if mood == 'tension' else 4.8
            if mood == 'tension':
                t = t0 + 3.0
                while t < t1 - 2:
                    place(groups['koto'], koto(note(int(rng_.integers(0, 3)), 38), 1.4, 0.3), t, 0.7)
                    t += rng_.uniform(3.0, 5.0)
        if mood == 'battle':
            beat = 60 / 84; t = t0; k = 0
            while t < t1 - 0.2:
                place(groups['drum'], taiko(k % 4 == 0), t, 1.0 if k % 4 == 0 else 0.55, rng_.uniform(-0.3, 0.3))
                if k % 8 == 6: place(groups['drum'], taiko(False), t + beat / 2, 0.5, 0.3)
                t += beat; k += 1
            t = t0 + 2
            while t < t1 - 4:
                place(groups['flute'], shakuhachi(note(int(rng_.integers(6, 9)), 62), 2.5, vib=6), t, 0.6, -0.2)
                t += rng_.uniform(7, 11)
    for h in plan.get('hits', []):
        place(groups['drum'], taiko(True), h, 1.0)
    target = {'drone': -27, 'koto': -24, 'flute': -25, 'drum': -21}
    mix = np.zeros((2, L), np.float32)
    for k, g in groups.items():
        r = rms(g[:, :int(D * SR)])
        if r > 1e-6: mix += g * np.float32(10 ** (target[k] / 20) / r)
        groups[k] = None
    # section loudness curve: battle loudest, sorrow quietest (1.5 s crossfades)
    lvl = {'calm': -9, 'sorrow': -7, 'tension': -3, 'battle': 0, 'dark': -5, 'silence': -60}
    curve = np.full(L, 10 ** (-6 / 20), np.float32)
    for t0, t1, mood in plan['sections']:
        curve[int(t0 * SR):int(t1 * SR)] = 10 ** (lvl[mood] / 20)
    from scipy.ndimage import uniform_filter1d
    curve = uniform_filter1d(curve, int(1.5 * SR), mode='nearest')
    mix *= curve
    mix = reverb(mix, 3.4, 0.38)
    mix = np.tanh(mix * 1.4) / 1.4
    mix = mix[:, :int(D * SR)]
    fade = int(3 * SR); mix[:, -fade:] *= np.linspace(1, 0, fade)
    for s0, s1 in plan.get('silences', []):
        a, b = int(s0 * SR), int(s1 * SR); ramp = int(0.25 * SR)
        mix[:, max(0, a - ramp):a] *= np.linspace(1, 0, min(ramp, a))
        mix[:, a:b] = 0.0
        mix[:, b:b + ramp] *= np.linspace(0, 1, len(mix[0, b:b + ramp]))
    return mix

def write(path, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89
    wavfile.write(path, SR, (x.T * 32767).astype(np.int16))

if __name__ == '__main__':
    if sys.argv[1] == '--demo':
        plan = {'duration': 40, 'seed': 4,
                'sections': [[0, 12, 'calm'], [12, 20, 'sorrow'], [20, 28, 'tension'], [28, 29.2, 'silence'], [29.2, 40, 'battle']],
                'hits': [29.2], 'silences': [[28, 29.2]]}
        write(sys.argv[2], render(plan))
    else:
        write(sys.argv[2], render(json.load(open(sys.argv[1]))))
    print('ok')
