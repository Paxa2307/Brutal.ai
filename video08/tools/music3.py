"""«Megafauna» — tribal war drums × dark trap × cinematic hope, 120 BPM.

Dark half in D phrygian-dominant (taiko, braams, throat drone, bone flute, reese bass,
trap hats), then after the SILENCE the score turns to D major (choir, brass, strings).
Usage: python3 music3.py <out_dir> <duration>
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
BPM = 120
B = 60 / BPM          # 0.5 s
S16 = B / 4
BAR = 4 * B
rng = np.random.default_rng(11)

# ----------------------------------------------------------------- arrangement (video08 timeline)
import os as _os
_TM = json.load(open(f'{OUT}/timemap.json')) if _os.path.exists(f'{OUT}/timemap.json') else None


def RT(t):
    if not _TM or t >= DUR:
        return t
    o, n = zip(*_TM)
    return float(np.interp(t, o, n))


SECTIONS = [
    (0.00, 5.60, 'HOOK'),
    (5.60, 16.20, 'PARADE'),
    (16.20, 35.40, 'CONQUEST'),
    (35.40, 47.40, 'MECH'),
    (47.40, 51.60, 'BUILD'),
    (51.60, 55.22, 'TENSE'),
    (55.22, 56.52, 'SILENCE'),
    (56.52, 69.90, 'HOPE'),
    (69.90, DUR + 2.5, 'OUTRO'),
]
BIG_HITS = [0.00, 16.20, 35.46]                  # dark braam + taiko
HOPE_HIT = 56.52                                  # major braam on the drop
FINAL_HIT = 76.06                                 # «жить»
GIANT_HITS = [7.75, 9.24, 10.78, 12.41, 3.98]     # one hit per giant (+ «динозавра»)
NO_HITS = [14.26, 15.11, 15.82]                   # «ни клыков / когтей / брони»
EXTINCT_HITS = [21.34, 23.51, 24.83, 25.95, 34.94, 50.72]
SOFT_HITS = [1.16, 57.70, 72.14]


SECTIONS = [(RT(a), RT(b) if b < DUR else b, n) for a, b, n in SECTIONS]
BIG_HITS = [RT(x) for x in BIG_HITS]
HOPE_HIT, FINAL_HIT = RT(HOPE_HIT), RT(FINAL_HIT)
GIANT_HITS = [RT(x) for x in GIANT_HITS]
NO_HITS = [RT(x) for x in NO_HITS]
EXTINCT_HITS = [RT(x) for x in EXTINCT_HITS]
SOFT_HITS = [RT(x) for x in SOFT_HITS]
RISERS = [RT(16.20), RT(35.46)]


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
    if x.ndim == 1:
        a = (pan + 1) * np.pi / 4
        buf[i:i + n, 0] += x[:n] * g * np.cos(a) * 1.4142
        buf[i:i + n, 1] += x[:n] * g * np.sin(a) * 1.4142
    else:
        buf[i:i + n] += x[:n] * g


def env_ar(n, a, r):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def buf2():
    return np.zeros((N, 2))


# ----------------------------------------------------------------- instruments
def taiko_big():
    t = tt(1.4)
    f = 44 + 75 * np.exp(-t * 16)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.8)
    skin = lp(noise(len(t)), 1400) * np.exp(-t * 35) * 0.7
    slap = bp(noise(len(t)), 300, 2500) * np.exp(-t * 90) * 0.5
    return np.tanh(1.8 * (body + skin + slap))


def taiko_mid(pitch=1.0):
    t = tt(0.7)
    f = (105 + 55 * np.exp(-t * 28)) * pitch
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
    skin = bp(noise(len(t)), 200, 3000) * np.exp(-t * 60) * 0.6
    return np.tanh(1.5 * (body + skin)) * 0.8


def rim():
    t = tt(0.12)
    return (bp(noise(len(t)), 1800, 6000) * np.exp(-t * 90) + np.sin(2 * np.pi * 820 * t) * np.exp(-t * 70) * 0.6) * 0.6


def stomp_clap():
    t = tt(0.5)
    e = sum(np.exp(-np.clip(t - d, 0, None) * 75) * (t >= d) for d in (0.0, 0.012, 0.025))
    e = e + np.exp(-np.clip(t - 0.035, 0, None) * 11) * (t >= 0.035) * 0.6
    x = bp(noise(len(t)), 700, 5500) * e
    x += np.sin(2 * np.pi * np.cumsum(60 + 80 * np.exp(-t * 30)) / SR) * np.exp(-t * 14) * 0.9  # stomp
    return np.tanh(1.3 * x) * 0.8


def hat(open_=False):
    t = tt(0.4 if open_ else 0.06)
    metal = sum(signal.square(2 * np.pi * f * t) for f in (205.3, 304.4, 369.6, 522.7, 540, 800))
    return hp(metal * 0.3 + noise(len(t)), 7500, 4) * np.exp(-t * (8 if open_ else 80)) * 0.45


def braam(notes, dur=2.6, bright=1.0):
    t = tt(dur)
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t + rng.uniform(0, 6))
              for m in notes for d in (-0.006, 0.0, 0.007))
    src = src / (3 * len(notes))
    k = np.exp(-t * 2.2)
    y = lp(src, 2600) * k * bright + lp(src, 280) * (1 - k * 0.6)
    y = np.tanh(2.6 * y)
    e = np.minimum(1, t / 0.015) * (0.35 + 0.65 * np.exp(-t * 0.9))
    r = int(0.4 * SR)
    e[-r:] *= np.linspace(1, 0, r)
    sub = np.sin(2 * np.pi * mtof(min(notes) - 12 if min(notes) > 30 else min(notes)) * t) * np.exp(-t * 1.2) * 0.6
    return (y * e + sub) * 0.9


def reese(m, dur, pulse=None):
    t = tt(dur + 0.02)
    f = mtof(m)
    x = signal.sawtooth(2 * np.pi * f * 0.994 * t) + signal.sawtooth(2 * np.pi * f * 1.006 * t + 1.0)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * t / (dur if dur > 0.4 else 0.5) + 1.2)
    y = lp(x, 380) + bp(x, 450, 1300) * lfo * 0.35
    y = np.tanh(1.6 * y) + np.sin(2 * np.pi * f / 2 * t) * 0.55
    e = env_ar(len(t), 0.01, 0.05)
    if pulse:
        e *= (0.35 + 0.65 * (np.sin(2 * np.pi * t / pulse) > -0.2))
    return y * e * 0.55


def throat(dur, root=26):
    t = tt(dur)
    f = mtof(root)
    src = signal.sawtooth(2 * np.pi * f * t) + 0.5 * signal.sawtooth(2 * np.pi * f * 2.003 * t)
    w = 0.5 + 0.5 * np.sin(2 * np.pi * t / 3.7)
    y = (bp(src, 600, 900) * 1.2 + bp(src, 1000, 1250)) * w + (bp(src, 260, 380) * 1.3 + bp(src, 700, 850) * 0.6) * (1 - w)
    y += lp(src, 140) * 0.8
    return y * env_ar(len(t), 0.6, 0.6) * 0.35


def flute(m, dur):
    t = tt(dur + 0.15)
    f0 = mtof(m)
    scoop = 2 ** ((-0.35 * np.exp(-t * 18)) / 12)
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.4 * t) * np.clip(t / 0.35, 0, 1)
    ph = 2 * np.pi * np.cumsum(f0 * scoop * vib) / SR
    tone = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    breath = bp(noise(len(t)), f0 * 0.8, f0 * 1.6) * 0.22 + hp(noise(len(t)), 5000) * 0.03
    e = env_ar(len(t), 0.05, 0.18)
    return (tone + breath) * e * 0.35


def choir(notes, dur):
    t = tt(dur)
    src = np.zeros_like(t)
    for m in notes:
        for d in (-0.006, 0.0, 0.007):
            vib = 1 + 0.004 * np.sin(2 * np.pi * (5 + rng.uniform(-0.4, 0.4)) * t + rng.uniform(0, 6))
            src += signal.sawtooth(2 * np.pi * np.cumsum(mtof(m) * (1 + d) * vib) / SR)
    y = bp(src, 650, 950) + 0.6 * bp(src, 1050, 1300) + 0.25 * bp(src, 2600, 3200)
    return y * env_ar(len(t), 0.35, 0.45) / (len(notes) * 3)


def strings(m, dur, att=0.2):
    t = tt(dur)
    vib = 1 + 0.003 * np.sin(2 * np.pi * 5.2 * t)
    x = sum(signal.sawtooth(2 * np.pi * np.cumsum(mtof(m) * (1 + d) * vib) / SR) for d in (-0.005, 0.0, 0.006)) / 3
    return lp(x, 2200) * env_ar(len(t), att, 0.35) * 0.5


def brass(notes, dur=0.9):
    t = tt(dur)
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t) for m in notes for d in (-0.003, 0.004))
    k = np.exp(-t * 6)
    y = lp(src, 3200) * k + lp(src, 700) * (1 - k)
    return y * np.minimum(1, t / 0.02) * np.exp(-t * 1.6) / (len(notes) * 2)


def crash(d=2.2):
    t = tt(d)
    x = hp(noise(len(t)), 4500, 3) + 0.3 * hp(sum(signal.square(2 * np.pi * f * t) for f in (311, 470, 657, 845)), 3000)
    return x * np.exp(-t * 2.0) * 0.5


def riser(d):
    t = tt(d)
    n = noise(len(t))
    out = np.zeros_like(t)
    step = 2048
    for i in range(0, len(t), step):
        fc = 250 * (32 ** (i / len(t)))
        seg = bp(n[i:i + step + 512], fc * 0.7, min(fc * 1.4, 20000))[:step]
        out[i:i + len(seg)] = seg[:len(out[i:i + step])]
    tone = signal.sawtooth(2 * np.pi * np.cumsum(90 * 2 ** (3 * t / d)) / SR) * 0.25
    return (out + lp(tone, 2500)) * (t / d) ** 2.2


def heartbeat():
    t = tt(0.8)
    def th(t0):
        x = np.zeros_like(t)
        i = int(t0 * SR)
        tl = t[: len(t) - i]
        x[i:] = np.sin(2 * np.pi * 52 * tl) * np.exp(-tl * 16)
        return x
    return (th(0) + 0.7 * th(0.24)) * 0.9


# ----------------------------------------------------------------- harmony
DARK = [(38, [50, 53, 57]), (39, [51, 55, 58]), (38, [50, 53, 57]), (36, [48, 52, 55])]   # Dm Eb Dm C
HOPE = [(38, [62, 66, 69]), (33, [57, 61, 64]), (35, [59, 62, 66]), (31, [55, 59, 62])]   # D A Bm G
FLUTE = [(0, 81, 1.5), (1.5, 82, 0.5), (2, 81, 1), (3, 78, 1), (4, 79, 1), (5, 78, 0.5), (5.5, 75, 0.5), (6, 74, 2)]
HOPE_MEL = [(0, 78, 4), (4, 76, 4), (8, 74, 3), (11, 73, 1), (12, 74, 4)]

drums, bass, lead, pads, fx = buf2(), buf2(), buf2(), buf2(), buf2()
kick_times = []
TB, TM, CL, H, HO = taiko_big(), taiko_mid(), stomp_clap(), hat(), hat(True)

for s0, s1, name in SECTIONS:
    d = s1 - s0
    nsteps = int(d / S16)
    if name == 'HOOK':
        place(pads, throat(d + 0.4), s0, 0.9)
        for k in range(0, nsteps, 8):
            place(drums, TB, s0 + k * S16, 0.45 if k % 16 else 0.65)
            kick_times.append(s0 + k * S16)
        place(bass, reese(38, d), s0, 0.6)
    elif name == 'PARADE':
        place(pads, throat(d + 0.4), s0, 0.8)
        for k in range(nsteps):
            t = s0 + k * S16
            pos = k % 16
            if pos == 0:
                place(drums, TB, t, 0.8); kick_times.append(t)
            if pos == 8:
                place(drums, TM, t, 0.7, -0.3)
            if pos in (4, 12):
                place(drums, rim(), t, 0.5, 0.3)
            if pos in (14, 15):
                place(drums, TM, t, 0.35, 0.3)
        for b in range(int(d / BAR) + 1):
            place(bass, reese(DARK[b % 4][0], BAR), s0 + b * BAR, 0.7)
    elif name in ('CONQUEST', 'HOPE'):
        hope = name == 'HOPE'
        for k in range(nsteps):
            t = s0 + k * S16
            pos = k % 16
            bar = k // 16
            if pos in (0, 6, 10) or (bar % 2 and pos == 13):
                place(drums, TB, t, 0.9 if pos == 0 else 0.7); kick_times.append(t)
            if pos in (4, 12):
                place(drums, CL, t, 0.75)
            if pos in (3, 7, 11, 15):
                place(drums, TM, t, 0.32, 0.35 if pos % 8 == 3 else -0.35)
            roll = (bar % 2 == 1 and pos >= 12)
            if roll:
                for j in range(3):
                    place(drums, H, t + j * S16 / 3, 0.25 + 0.1 * j, 0.25)
            elif pos % 2 == 0:
                place(drums, H, t, 0.5 if pos % 4 == 2 else 0.28, 0.25)
            if pos == 14 and bar % 2 == 0:
                place(drums, HO, t, 0.3, -0.2)
        prog = HOPE if hope else DARK
        for b in range(int(d / BAR) + 1):
            t = s0 + b * BAR
            root, triad = prog[b % 4]
            place(bass, reese(root, BAR) if not hope else reese(root, BAR, pulse=B / 2), t, 0.8)
            if hope:
                place(pads, choir(triad, BAR + 0.35), t, 1.0)
                place(pads, brass([n - 12 for n in triad]), t, 0.9)
                place(pads, brass([n - 12 for n in triad], 0.5), t + 1.5 * B, 0.6)
                for n in triad:
                    place(lead, strings(n - 12, BAR + 0.3), t, 0.35, rng.uniform(-0.5, 0.5))
            else:
                place(pads, throat(BAR + 0.4, 26), t, 0.7)
                if b % 2 == 0:
                    for off, m, ln in FLUTE:
                        place(lead, flute(m - 12 * (b % 4 == 2), ln * B), t + off * B, 0.9, -0.15)
        if hope:
            for off, m, ln in HOPE_MEL * 2:
                pass
            for rep in range(2):
                for off, m, ln in HOPE_MEL:
                    t = s0 + rep * 16 * B + off * B
                    if t < s1:
                        place(lead, strings(m, ln * B + 0.2, 0.12), t, 0.9, 0.1)
                        place(lead, strings(m + 12, ln * B + 0.2, 0.12), t, 0.35, -0.1)
    elif name == 'MECH':
        for k in range(nsteps):
            t = s0 + k * S16
            pos = k % 16
            if pos == 0:
                place(drums, TB, t, 0.55); kick_times.append(t)
            if pos % 2 == 0:
                place(drums, rim(), t, 0.22 + (0.1 if pos % 4 == 0 else 0), 0.3)   # ticking clock
        for b in range(int(d / BAR) + 1):
            t = s0 + b * BAR
            place(bass, reese(DARK[b % 4][0], BAR, pulse=B / 2), t, 0.7)
            place(pads, throat(BAR + 0.4, 26), t, 0.6)
            place(lead, flute(81 if b % 2 == 0 else 78, 2 * B), t + 2 * B, 0.6, 0.2)
    elif name == 'BUILD':
        t = s0
        k = 0
        while t < s1:
            frac = (t - s0) / d
            step = B / 2 if frac < 0.4 else (S16 if frac < 0.8 else S16 / 2)
            place(drums, TM, t, 0.35 + 0.45 * frac, 0.3 * ((-1) ** k))
            if k % 4 == 0:
                place(drums, TB, t, 0.6); kick_times.append(t)
            t += step
            k += 1
        place(fx, riser(d), s0, 0.5)
        place(pads, throat(d + 0.4, 26), s0, 0.8)
        place(bass, reese(38, d), s0, 0.7)
    elif name == 'TENSE':
        tdr = tt(d)
        drone = (np.sin(2 * np.pi * mtof(26) * tdr) + 0.5 * np.sin(2 * np.pi * mtof(38) * tdr)) * np.linspace(0.3, 1, len(tdr))
        place(fx, drone * 0.4, s0)
        for b in np.arange(s0, s1 - 0.3, 0.8):
            place(drums, heartbeat(), b, 0.7); kick_times.append(b)
        place(fx, riser(d), s0, 0.45)
        place(pads, choir([50, 53, 57], d + 0.1), s0, 0.6)
    elif name == 'OUTRO':
        for k in range(int(d / S16)):
            t = s0 + k * S16
            if t > DUR:
                break
            pos = k % 16
            if pos in (0, 10):
                place(drums, TB, t, 0.6); kick_times.append(t)
            if pos in (4, 12):
                place(drums, rim(), t, 0.35)
        for b in range(int(d / BAR) + 1):
            t = s0 + b * BAR
            if t > DUR:
                break
            root, triad = HOPE[b % 4]
            place(pads, choir(triad, BAR + 0.35), t, 0.9)
            place(bass, reese(root, BAR), t, 0.5)
            for n in triad:
                place(lead, strings(n - 12, BAR + 0.3), t, 0.4, rng.uniform(-0.5, 0.5))
        place(lead, strings(78, 4 * B + 0.3, 0.15), s0, 0.9)
        place(lead, strings(76, 4 * B + 0.3, 0.15), s0 + BAR, 0.9)
        place(lead, strings(74, 6 * B, 0.15), s0 + 2 * BAR, 0.9)

# ----------------------------------------------------------------- hits
for h in BIG_HITS:
    place(fx, braam([26, 38, 45, 50]), h, 1.0)
    place(drums, TB, h, 1.0)
    place(fx, crash(2.4), h, 0.4)
place(fx, braam([26, 38, 45, 50, 54], 3.2, 1.2), HOPE_HIT, 1.1)
place(drums, TB, HOPE_HIT, 1.0)
place(fx, crash(3.0), HOPE_HIT, 0.6)
place(fx, braam([26, 38, 45, 50, 54], 3.5, 1.0), FINAL_HIT, 1.0)
place(drums, TB, FINAL_HIT, 1.0)
place(fx, crash(3.0), FINAL_HIT, 0.5)
for h in GIANT_HITS:
    place(fx, braam([26, 38, 45], 1.2, 0.8), h, 0.55)
    place(drums, TB, h, 0.8)
for h in NO_HITS:
    place(drums, TM, h, 0.8)
    place(drums, rim(), h, 0.7)
for h in EXTINCT_HITS:
    place(fx, braam([27, 39, 46], 1.0, 0.9), h, 0.45)   # Eb — darker, phrygian sting
    place(fx, crash(1.4), h, 0.3)
for h in SOFT_HITS:
    place(drums, TB, h, 0.6)
    place(fx, crash(1.5), h, 0.25)
place(fx, riser(1.4), RISERS[0] - 1.4, 0.35)
place(fx, riser(1.0), RISERS[1] - 1.0, 0.3)

# ----------------------------------------------------------------- sidechain, reverb, levels
sc = np.ones(N)
env = np.exp(-np.arange(int(0.3 * SR)) / SR / 0.11)
for k in kick_times:
    i = int(k * SR)
    n = min(len(env), N - i)
    if n > 0:
        sc[i:i + n] = np.minimum(sc[i:i + n], 1 - 0.5 * env[:n])
pads *= sc[:, None]
lead *= (sc ** 0.5)[:, None]
bass *= (sc ** 0.7)[:, None]


def reverb(x, t60=2.0, wet=0.3):
    n = int(t60 * SR)
    t = np.arange(n) / SR
    ir = np.stack([lp(noise(n), 6000), lp(noise(n), 6000)], 1) * np.exp(-t * 6.9 / t60)[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    return x + np.stack([signal.oaconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * wet


drums = drums + (reverb(drums, 1.4, 0.12) - drums)
lead = reverb(lead, 1.8, 0.35)
pads = reverb(pads, 2.4, 0.4)
fx = reverb(fx, 2.6, 0.35)


def rms(x):
    m = np.abs(x).mean(1) > 1e-4
    return np.sqrt((x[m] ** 2).mean()) + 1e-9


def level(x, db):
    return x / rms(x) * 10 ** (db / 20)


stems = {'drums': level(drums, -16), 'bass': level(bass, -21), 'lead': level(lead, -26),
         'pads': level(pads, -23), 'fx': level(fx, -19)}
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
mix = np.tanh(mix * 1.5) / 1.5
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
