"""«Pounce» — playful cat-noir lo-fi, 100 BPM, A minor -> A major after the stop.

Pizzicato (Karplus-Strong) walking bass and sneaky motif, celesta / music box, swung brushed
lo-fi drums, synthesized purr under the purr lines, warm strings + celesta in the finale.
Usage: python3 music4.py <out_dir> <duration>
Writes music.wav, mstem_*.wav and silence.json.
"""
import json
import sys
import wave

import numpy as np
from scipy import signal

SR = 48000
OUT = sys.argv[1]
DUR = float(sys.argv[2])
N = int((DUR + 2.5) * SR)
B = 0.6               # 100 BPM
S16 = B / 4
SW = 0.035            # swing delay for off-beat 8ths
BAR = 4 * B
rng = np.random.default_rng(23)

# ----------------------------------------------------------------- arrangement (video09 timeline)
SECTIONS = [
    (0.00, 4.00, 'HOOK'),
    (4.00, 23.60, 'GROOVE'),
    (23.60, 32.90, 'MYSTERY'),
    (32.90, 51.70, 'PLAY'),
    (51.70, 56.11, 'TENSE'),
    (56.11, 57.41, 'SILENCE'),
    (57.41, DUR + 2.5, 'WARM'),
]
HITS = [3.38, 11.81, 37.95]          # accents in the minor half
WARM_HITS = [57.41, 62.49, 67.51]    # drop, «оставалась», final «вас»
PING_SMALL = [9.29]                  # «чихуахуа» — tiny high ping
THUMP_BIG = [10.18]                  # «дог» — big low thump
PURR = [(39.95, 41.40), (46.85, 47.75)]   # «мурлыканье» lines

# Am - F - Dm - E  /  A - F#m - D - E
MINOR = [(45, [57, 60, 64]), (41, [53, 57, 60]), (38, [50, 53, 57]), (40, [52, 56, 59])]
MAJOR = [(45, [57, 61, 64]), (42, [54, 57, 61]), (38, [50, 54, 57]), (40, [52, 56, 59])]


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def sos(kind, f, o=2):
    if kind == 'band':
        return signal.butter(o, [f[0] / (SR / 2), min(f[1], SR / 2 - 100) / (SR / 2)], 'band', output='sos')
    return signal.butter(o, f / (SR / 2), kind, output='sos')


def lp(x, f, o=2): return signal.sosfilt(sos('low', f, o), x)
def hp(x, f, o=2): return signal.sosfilt(sos('high', f, o), x)
def bp(x, a, b, o=2): return signal.sosfilt(sos('band', (a, b), o), x)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n)


def place(buf, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i < 0 or i >= len(buf):
        return
    n = min(len(x), len(buf) - i)
    a = (pan + 1) * np.pi / 4
    buf[i:i + n, 0] += x[:n] * g * np.cos(a) * 1.4142
    buf[i:i + n, 1] += x[:n] * g * np.sin(a) * 1.4142


def env_ar(n, a, r):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


# ----------------------------------------------------------------- instruments
def pluck(m, dur=0.6, bright=0.5, damp=0.996):
    """Karplus-Strong pizzicato via a recursive comb filter."""
    f = mtof(m)
    L = max(2, int(round(SR / f)))
    n = int(dur * SR)
    exc = np.zeros(n)
    burst = lp(noise(L), 1500 + 6000 * bright)
    exc[:L] = burst
    a = np.zeros(L + 2)
    a[0] = 1.0
    a[L] = -damp * 0.5
    a[L + 1] = -damp * 0.5
    y = signal.lfilter([1.0], a, exc)
    y = lp(y, 900 + 4000 * bright)
    return y * env_ar(n, 0.002, 0.05) / (np.abs(y).max() + 1e-9)


def celesta(m, dur=1.2):
    t = tt(dur)
    f = mtof(m)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2) + 0.35 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 6)
         + 0.18 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 10) + 0.08 * np.sin(2 * np.pi * f * 6.1 * t) * np.exp(-t * 16))
    return x * np.minimum(1, t / 0.003) * 0.6


def kick():
    t = tt(0.4)
    f = 50 + 70 * np.exp(-t * 30)
    return np.tanh(1.5 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)) * 0.9


def brush_snare():
    t = tt(0.35)
    x = bp(noise(len(t)), 1500, 7000) * (np.exp(-t * 18) * 0.7 + np.exp(-t * 6) * 0.3)
    x += np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * 0.3
    return x * 0.6


def swish(d=0.5):
    t = tt(d)
    return bp(noise(len(t)), 2500, 9000) * np.sin(np.pi * t / d) ** 2 * 0.25


def hat():
    t = tt(0.05)
    return hp(noise(len(t)), 8000, 4) * np.exp(-t * 90) * 0.35


def strings(m, dur, att=0.3):
    t = tt(dur)
    vib = 1 + 0.003 * np.sin(2 * np.pi * 5.1 * t)
    x = sum(signal.sawtooth(2 * np.pi * np.cumsum(mtof(m) * (1 + d) * vib) / SR) for d in (-0.005, 0.0, 0.006)) / 3
    return lp(x, 2000) * env_ar(len(t), att, 0.5) * 0.45


def epiano(notes, dur):
    t = tt(dur)
    x = np.zeros_like(t)
    for m in notes:
        f = mtof(m)
        x += (np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * f * t) * np.exp(-t * 4)) * np.exp(-t * 1.6))
    trem = 1 + 0.15 * np.sin(2 * np.pi * 4.5 * t)
    return x * trem * env_ar(len(t), 0.005, 0.3) / len(notes) * 0.6


def purr(d):
    t = tt(d)
    am = (0.5 + 0.5 * np.sin(2 * np.pi * 26 * t)) ** 2.5
    breath = (0.6 + 0.4 * np.sin(2 * np.pi * t / 1.4)) ** 2
    x = lp(noise(len(t)), 260, 4) * am * breath + 0.4 * np.sin(2 * np.pi * 26 * t) * am
    return x * env_ar(len(t), 0.15, 0.3) * 1.6


def riser(d):
    t = tt(d)
    n = noise(len(t))
    out = np.zeros_like(t)
    step = 2048
    for i in range(0, len(t), step):
        fc = 300 * (25 ** (i / len(t)))
        seg = bp(n[i:i + step + 512], fc * 0.7, min(fc * 1.4, 20000))[:step]
        out[i:i + len(seg)] = seg[:len(out[i:i + step])]
    return out * (t / d) ** 2


def heartbeat():
    t = tt(0.8)
    def th(t0):
        x = np.zeros_like(t)
        i = int(t0 * SR)
        tl = t[: len(t) - i]
        x[i:] = np.sin(2 * np.pi * 55 * tl) * np.exp(-tl * 16)
        return x
    return (th(0) + 0.7 * th(0.24)) * 0.9


def hit(chord_notes, dur=2.0):
    t = tt(dur)
    x = sum(celesta(m + 12, dur)[:len(t)] for m in chord_notes) / len(chord_notes)
    x = x + strings(chord_notes[0] - 12, dur, 0.01)[:len(t)] * 0.8
    k = kick()
    x[:len(k)] += k * 0.9
    x[:int(0.4 * SR)] += hp(noise(int(0.4 * SR)), 5000) * np.exp(-tt(0.4) * 8) * 0.25
    return x


# ----------------------------------------------------------------- arrangement
drums, bass, lead, pads, fx = (np.zeros((N, 2)) for _ in range(5))
kick_times = []
K, SN = kick(), brush_snare()
CREEP = [0, 3, 5, 6, 7, 6, 5, 3]   # sneaky chromatic pizz motif (semitones above root+12)
CEL_MOTIF = [(0, 76), (1.5, 72), (2, 74), (3, 71), (4, 72), (5.5, 69), (6, 71), (7, 64)]


def beat_bar(t0, ci, prog, density=1.0, swing=True):
    root, triad = prog[ci % 4]
    for k in range(16):
        t = t0 + k * S16 + (SW if (swing and k % 4 == 2) else 0)
        if k in (0, 10) or (density > 0.8 and k == 7):
            place(drums, K, t, 0.8); kick_times.append(t)
        if k in (4, 12):
            place(drums, SN, t, 0.7, 0.1)
        if k % 2 == 0 and density > 0.5:
            place(drums, hat(), t, 0.5 if k % 4 == 2 else 0.3, 0.3)
    place(drums, swish(0.9), t0 + 2 * B - 0.2, 0.6, -0.3)
    # walking pizz bass: root, 5th, octave, approach
    walk = [root, root + 7, root + 12, root + (11 if ci % 4 == 3 else 10)]
    for j, m in enumerate(walk):
        place(bass, pluck(m - 12, 0.55, 0.35, 0.992), t0 + j * B, 1.0 if j == 0 else 0.8)
    return root, triad


for s0, s1, name in SECTIONS:
    if name == 'SILENCE':
        continue
    nbars = int(np.ceil((s1 - s0) / BAR))
    for b in range(nbars):
        t0 = s0 + b * BAR
        if t0 >= min(s1, DUR):
            break
        if name == 'HOOK':
            root, triad = MINOR[b % 4]
            for j, iv in enumerate(CREEP):
                place(lead, pluck(root + 12 + iv, 0.35, 0.5), t0 + j * B / 2 + (SW if j % 2 else 0), 0.8, -0.2)
            place(pads, strings(root, BAR + 0.4, 0.8), t0, 0.5)
            place(lead, celesta(88, 1.5), t0 + 3.5 * B, 0.4, 0.4)
        elif name == 'GROOVE':
            root, triad = beat_bar(t0, b, MINOR)
            place(pads, epiano([n for n in triad], BAR + 0.2), t0, 0.7)
            if b % 2 == 0:
                for off, m in CEL_MOTIF:
                    place(lead, celesta(m + 12, 1.0), t0 + off * B / 2 + (SW if (off * 2) % 2 else 0), 0.55, 0.3)
            else:
                for j, iv in enumerate(CREEP):
                    place(lead, pluck(root + 24 + iv, 0.3, 0.6), t0 + j * B / 2 + (SW if j % 2 else 0), 0.45, -0.3)
        elif name == 'MYSTERY':
            root, triad = MINOR[(b * 2) % 4]
            place(drums, K, t0, 0.6); kick_times.append(t0)
            place(drums, SN, t0 + 2 * B, 0.4)
            place(bass, pluck(root - 12, 1.2, 0.3, 0.995), t0, 0.9)
            place(pads, strings(root, BAR + 0.4, 0.6), t0, 0.6)
            place(pads, strings(triad[1], BAR + 0.4, 0.6), t0, 0.35, 0.4)
            place(lead, celesta(triad[2] + 12, 1.6), t0 + B, 0.5, 0.3)
            place(lead, celesta(triad[1] + 24, 1.6), t0 + 2.5 * B, 0.35, -0.3)
        elif name == 'PLAY':
            root, triad = beat_bar(t0, b, MINOR, 1.0)
            place(pads, epiano(triad, BAR + 0.2), t0, 0.6)
            # bouncy pizz melody, call-and-response with celesta
            mel = [triad[2] + 12, triad[1] + 12, triad[2] + 12, triad[0] + 24]
            for j, m in enumerate(mel):
                place(lead, pluck(m, 0.4, 0.65), t0 + j * B + (SW if j % 2 else 0), 0.55, -0.25)
            place(lead, celesta(triad[2] + 24, 0.9), t0 + 3.5 * B, 0.45, 0.35)
        elif name == 'TENSE':
            root, triad = MINOR[3]
            place(pads, strings(root, BAR + 0.4, 0.5), t0, 0.7)
            place(pads, strings(root + 13, BAR + 0.4, 0.5), t0, 0.3, 0.3)   # b9 tension
            for j in range(4):
                place(drums, heartbeat(), t0 + j * B * 2, 0.55); kick_times.append(t0 + j * B * 2)
        elif name == 'WARM':
            root, triad = beat_bar(t0, b, MAJOR, 0.6)
            for n in triad:
                place(pads, strings(n, BAR + 0.5, 0.35), t0, 0.55, rng.uniform(-0.4, 0.4))
            place(pads, epiano(triad, BAR + 0.2), t0, 0.5)
            for off, m in [(0, 76), (1.5, 73), (2, 74), (3, 76), (4, 81), (6, 80)]:
                place(lead, celesta(m + 12, 1.4), t0 + off * B / 2, 0.55, 0.25)
            place(lead, strings(triad[2] + 12, BAR + 0.3, 0.2), t0, 0.5, -0.1)

# hits, pings, purr, risers
for h in HITS:
    place(fx, hit([57, 60, 64]), h, 0.8)
for h in WARM_HITS:
    place(fx, hit([57, 61, 64], 2.6), h, 0.95)
for h in PING_SMALL:
    place(fx, celesta(100, 0.8), h, 0.6, 0.3)
    place(fx, celesta(105, 0.6), h + 0.12, 0.4, 0.3)
for h in THUMP_BIG:
    k = kick()
    place(fx, np.concatenate([k * 1.2, np.zeros(1000)]) + 0, h, 1.0)
    place(fx, pluck(33, 1.2, 0.2, 0.997), h, 0.9)
for a, b in PURR:
    place(fx, purr(b - a + 0.4), a - 0.1, 1.0)
place(fx, riser(1.6), 23.60 - 1.6, 0.25)
place(fx, riser(3.6), 56.11 - 3.6, 0.35)

# ----------------------------------------------------------------- sidechain, reverb, levels
sc = np.ones(N)
env = np.exp(-np.arange(int(0.25 * SR)) / SR / 0.1)
for k in kick_times:
    i = int(k * SR)
    n = min(len(env), N - i)
    if n > 0:
        sc[i:i + n] = np.minimum(sc[i:i + n], 1 - 0.35 * env[:n])
pads *= sc[:, None]
lead *= (sc ** 0.4)[:, None]


def reverb(x, t60=2.0, wet=0.3):
    n = int(t60 * SR)
    t = np.arange(n) / SR
    ir = np.stack([lp(noise(n), 6500), lp(noise(n), 6500)], 1) * np.exp(-t * 6.9 / t60)[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    return x + np.stack([signal.oaconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * wet


drums = drums + (reverb(drums, 1.0, 0.12) - drums)
lead = reverb(lead, 1.8, 0.35)
pads = reverb(pads, 2.2, 0.35)
fx = reverb(fx, 2.2, 0.3)
bass = bass + (reverb(bass, 0.8, 0.08) - bass)


def rms(x):
    m = np.abs(x).mean(1) > 1e-4
    return np.sqrt((x[m] ** 2).mean()) + 1e-9


def level(x, db):
    return x / rms(x) * 10 ** (db / 20)


stems = {'drums': level(drums, -20), 'bass': level(bass, -24), 'lead': level(lead, -23),
         'pads': level(pads, -24), 'fx': level(fx, -21)}
SIL = [(a, b) for a, b, n in SECTIONS if n == 'SILENCE']
mute = np.ones(N)
for a, b in SIL:
    i0, i1 = int(a * SR), int(b * SR)
    f = int(0.03 * SR)
    mute[i0 - f:i0] = np.linspace(1, 0, f)
    mute[i0:i1] = 0
for k in stems:
    stems[k] = stems[k] * mute[:, None]
json.dump(SIL, open(f'{OUT}/silence.json', 'w'))
mix = sum(stems.values())
mix = np.tanh(mix * 1.4) / 1.4
mix = mix[:int(DUR * SR)]
peak = np.abs(mix).max()
mix = mix / peak * 0.9


def write(path, x):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


write(f'{OUT}/music.wav', mix)
for k, v in stems.items():
    write(f'{OUT}/mstem_{k}.wav', np.clip(v[:int(DUR * SR)] * 0.9 / peak, -1, 1))
print('music written', len(mix) / SR, 's')
