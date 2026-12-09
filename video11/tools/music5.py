"""«Thaw» — icy phonk x orchestra for the Anna Bågenholm video, 125 BPM, D minor -> D major.

Glass bells, ice cracks, a heart monitor (beeps and flatline tones synced to the ECG shots),
a muffled underwater section, accelerating then stopping heartbeat, ticking clock for the
cold facts, playful pizzicato for the frog, a full drop for the rescue, total silence on «Но…»,
then a warm major-key drop for the recovery and the finale.
Usage: python3 music5.py <out_dir> <duration>   -> music.wav, mstem_*.wav, silence.json
"""
import json
import sys
import wave

import numpy as np
from scipy import signal

SR = 48000
OUT = sys.argv[1]
DUR = float(sys.argv[2])
N = int((DUR + 3) * SR)
BEAT = 0.48
S16, BAR = BEAT / 4, BEAT * 4
rng = np.random.default_rng(13)

# ----------------------------------------------------------------- timeline (cut voice, seconds)
SECTIONS = [
    (0.00, 4.75, 'HOOK'), (4.75, 12.04, 'STORY'), (12.04, 19.54, 'FALL'), (19.54, 23.05, 'FIGHT'),
    (23.05, 31.94, 'COLD'), (31.94, 43.10, 'FROG'), (43.10, 51.44, 'MECH1'), (51.44, 56.36, 'MECH2'),
    (56.36, 64.39, 'RESCUE'), (64.39, 66.80, 'TENSE'), (66.80, 68.02, 'SILENCE'),
    (68.02, 80.45, 'WARM'), (80.45, 83.77, 'SOFT'), (83.77, 88.19, 'FINAL'), (88.19, DUR + 3, 'END'),
]
UNDERWATER = (13.95, 19.54)          # «под лёд» ... «воздушный карман»
STOP = (21.97, 23.05)                # heart stops: everything drops away except the flatline
HITS = [0.0, 1.575, 12.04, 31.21, 56.36, 68.02, 72.94, 79.72, 88.19]
SOFT_HITS = [4.07, 23.85, 27.83, 43.10, 51.44, 83.77]
FLATLINE = [(1.10, 2.53, 0.9), (21.97, 23.01, 1.0), (24.71, 25.91, 0.6)]
BEEPS = [21.175, 21.505, 21.835, 73.065, 73.615]          # R-peaks of the ECG shots
MINOR = [([62, 65, 69], 38), ([58, 62, 65], 34), ([55, 58, 62], 31), ([57, 61, 64], 33)]   # Dm Bb Gm A
MAJOR = [([62, 66, 69], 38), ([59, 62, 66], 35), ([55, 59, 62], 31), ([57, 61, 64], 33)]   # D Bm G A


# ----------------------------------------------------------------- DSP helpers
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n)


def _sos(kind, f, o):
    ny = SR / 2
    if kind == 'band':
        return signal.butter(o, [f[0] / ny, min(f[1], ny - 100) / ny], 'band', output='sos')
    return signal.butter(o, f / ny, kind, output='sos')


def lp(x, f, o=2): return signal.sosfilt(_sos('low', f, o), x, axis=0)
def hp(x, f, o=2): return signal.sosfilt(_sos('high', f, o), x, axis=0)
def bp(x, a, b, o=2): return signal.sosfilt(_sos('band', (a, b), o), x, axis=0)


def env_ar(n, a, r):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, min(n, int(r * SR)))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def place(buf, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i < 0 or i >= len(buf):
        return
    n = min(len(x), len(buf) - i)
    a = (pan + 1) * np.pi / 4
    buf[i:i + n, 0] += x[:n] * g * np.cos(a) * 1.4142
    buf[i:i + n, 1] += x[:n] * g * np.sin(a) * 1.4142


def saws(f_t, detune=(-0.005, 0.0, 0.006)):
    return sum(signal.sawtooth(2 * np.pi * np.cumsum(f_t * (1 + d)) / SR + rng.uniform(0, 6)) for d in detune) / len(detune)


# ----------------------------------------------------------------- instruments
def kick():
    t = tt(0.5)
    f = 46 + 120 * np.exp(-t * 32)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    return np.tanh(2.0 * (body + hp(noise(len(t)), 2500) * np.exp(-t * 350) * 0.6)) * 0.9


def clap():
    t = tt(0.4)
    e = sum(np.exp(-np.clip(t - d, 0, None) * 70) * (t >= d) for d in (0.0, 0.010, 0.021))
    e = e + np.exp(-np.clip(t - 0.03, 0, None) * 13) * (t >= 0.03) * 0.7
    return (bp(noise(len(t)), 900, 5000) * e + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 28) * 0.5) * 0.8


def hat(open_=False):
    t = tt(0.45 if open_ else 0.07)
    metal = sum(signal.square(2 * np.pi * f * t) for f in (205.3, 304.4, 369.6, 522.7, 540, 800))
    return hp(metal * 0.3 + noise(len(t)), 7000, 4) * np.exp(-t * (7 if open_ else 75)) * 0.5


def cowbell(m):
    t = tt(0.32)
    f = mtof(m)
    x = bp(signal.square(2 * np.pi * f * t) + 0.8 * signal.square(2 * np.pi * f * 1.4835 * t), 450, 6000)
    return np.tanh(1.6 * x * (np.exp(-t * 26) * 0.75 + np.exp(-t * 9) * 0.25)) * 0.6


def glass(m, dur=1.6):
    """Icy bell: inharmonic partials (glass/ice), fast attack, shimmering decay."""
    t = tt(dur)
    f = mtof(m)
    x = sum(a * np.sin(2 * np.pi * f * r * t + rng.uniform(0, 6)) * np.exp(-t * d)
            for r, a, d in ((1, 1, 2.2), (2.76, 0.45, 3.5), (5.40, 0.22, 6), (8.93, 0.10, 9), (13.3, 0.05, 14)))
    trem = 1 + 0.08 * np.sin(2 * np.pi * 6.5 * t)
    return x * trem * np.minimum(1, t / 0.002) * 0.45


def bass808(m0, m1, dur, glide):
    t = tt(dur + 0.03)
    f0, f1 = mtof(m0), mtof(m1)
    f = f1 + (f0 - f1) * np.exp(-t / 0.06) if glide else np.full_like(t, f1)
    e = np.minimum(1, t / 0.004) * np.exp(-t * 1.1)
    e[-int(0.03 * SR):] *= np.linspace(1, 0, int(0.03 * SR))
    return lp(np.tanh(2.8 * np.sin(2 * np.pi * np.cumsum(f) / SR) * e), 1100) * 0.85


def spiccato(m):
    t = tt(0.17)
    return lp(saws(np.full_like(t, mtof(m)), (-0.004, 0.0, 0.005)), 3200) * np.minimum(1, t / 0.006) * np.exp(-t * 21)


def legato(m, dur, att=0.25):
    t = tt(dur)
    return lp(saws(mtof(m) * (1 + 0.003 * np.sin(2 * np.pi * 5.2 * t))), 1800) * env_ar(len(t), att, 0.35)


def tremolo(m, dur):
    t = tt(dur)
    return legato(m, dur, 0.1) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 12 * t)))


def choir(notes, dur):
    t = tt(dur)
    src = np.zeros_like(t)
    for m in notes:
        vib = 1 + 0.004 * np.sin(2 * np.pi * (5 + rng.uniform(-0.4, 0.4)) * t + rng.uniform(0, 6))
        src += saws(mtof(m) * vib, (-0.006, 0.0, 0.007))
    y = bp(src, 650, 950) + 0.6 * bp(src, 1050, 1300) + 0.25 * bp(src, 2600, 3200)
    e = env_ar(len(t), 0.3, 0.4)
    e[:int(0.3 * SR)] **= 2
    return y * e / len(notes)


def brass(notes, dur=0.42):
    t = tt(dur)
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t) for m in notes for d in (-0.003, 0.004))
    k = np.exp(-t * 9)
    return (lp(src, 3500) * k + lp(src, 600) * (1 - k)) * np.minimum(1, t / 0.01) * np.exp(-t * 4.5) / (len(notes) * 2)


def pluck(m, dur=0.6, bright=0.5, damp=0.996):
    """Karplus-Strong pizzicato."""
    L = max(2, int(round(SR / mtof(m))))
    n = int(dur * SR)
    exc = np.zeros(n)
    exc[:L] = lp(noise(L), 1500 + 6000 * bright)
    a = np.zeros(L + 2)
    a[0], a[L], a[L + 1] = 1.0, -damp * 0.5, -damp * 0.5
    y = lp(signal.lfilter([1.0], a, exc), 900 + 4000 * bright)
    return y * env_ar(n, 0.002, 0.05) / (np.abs(y).max() + 1e-9)


def boing():
    t = tt(0.5)
    f = 180 * 2 ** (2.2 * np.minimum(t, 0.18) / 0.18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * 0.6


def crash(d=2.2):
    t = tt(d)
    x = hp(noise(len(t)), 4500, 3) + 0.3 * hp(sum(signal.square(2 * np.pi * f * t) for f in (311, 470, 657, 845)), 3000)
    return x * np.exp(-t * 2.0) * 0.5


def timpani():
    t = tt(1.2)
    f = 62 + 25 * np.exp(-t * 12)
    return np.tanh(1.5 * (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.2) + lp(noise(len(t)), 400) * np.exp(-t * 30) * 0.4))


def taiko():
    t = tt(0.9)
    f = 55 + 45 * np.exp(-t * 18)
    return np.tanh(1.8 * (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5) + bp(noise(len(t)), 80, 900) * np.exp(-t * 25) * 0.5)) * 0.9


def orch_hit(chord, strength=1.0):
    t = tt(1.8)
    notes = [chord[0] - 24, chord[0] - 12] + chord + [chord[0] + 12]
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t) for m in notes for d in (-0.004, 0.005))
    out = lp(src, 4500) * np.exp(-t * 3.0) / 10
    out[:len(timpani())] += timpani() * 0.8
    out += crash(1.8)[:len(out)] * 0.7
    out += sum(glass(m + 24, 1.8)[:len(out)] for m in chord) * 0.25
    return out * strength


def ice_crack():
    t = tt(1.2)
    x = np.zeros(len(t))
    for tc in np.sort(rng.uniform(0, 1, 34) ** 2 * 0.45):
        i, L = int(tc * SR), int(0.014 * SR)
        x[i:i + L] += hp(noise(L), 2500) * np.exp(-np.arange(L) / SR * 380) * rng.uniform(0.3, 1.0)
    x += np.sin(2 * np.pi * np.cumsum(48 + 50 * np.exp(-t * 22)) / SR) * np.exp(-t * 4.5) * 0.9
    x += bp(noise(len(t)), 250, 2500) * np.exp(-t * 7) * 0.35
    return x


def heartbeat(g2=0.65):
    t = tt(0.7)
    def th(t0, g):
        y = np.zeros_like(t)
        i = int(t0 * SR)
        tl = t[:len(t) - i]
        y[i:] = (np.sin(2 * np.pi * (48 + 20 * np.exp(-tl * 40)) * tl) * np.exp(-tl * 14)) * g
        return y
    return np.tanh(1.5 * (th(0, 1.0) + th(0.22, g2)))


def tick(high):
    t = tt(0.035)
    return (np.sin(2 * np.pi * (3300 if high else 2500) * t) + 0.6 * hp(noise(len(t)), 5000)) * np.exp(-t * 220) * 0.5


def beep(d=0.13, f=988):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) + 0.12 * np.sin(2 * np.pi * 2 * f * t)) * env_ar(len(t), 0.004, 0.02) * 0.5


def flat_tone(d, f=988):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) + 0.1 * np.sin(2 * np.pi * 2 * f * t)) * env_ar(len(t), 0.01, 0.12) * 0.4


def bubbles(d, rate=9):
    out = np.zeros(int(d * SR))
    for tb in np.sort(rng.uniform(0, d, int(d * rate))):
        t = tt(rng.uniform(0.02, 0.06))
        f0 = rng.uniform(350, 900)
        b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2.5 * t / t[-1])) / SR) * np.exp(-t * 60) * rng.uniform(0.2, 0.7)
        i = int(tb * SR)
        n = min(len(b), len(out) - i)
        out[i:i + n] += b[:n]
    return out


def riser(d):
    t = tt(d)
    n, out, step = noise(len(t)), np.zeros(len(t)), 2048
    for i in range(0, len(t), step):
        fc = 300 * (30 ** (i / len(t)))
        seg = bp(n[i:i + step + 512], fc * 0.7, min(fc * 1.4, 20000))[:step]
        out[i:i + len(seg)] = seg[:len(out[i:i + step])]
    tone = lp(signal.sawtooth(2 * np.pi * np.cumsum(110 * 2 ** (2.5 * t / d)) / SR), 3000) * 0.25
    return (out + tone) * (t / d) ** 2.2


def reverse_crash(d):
    return crash(d)[::-1] * np.linspace(0, 1, int(d * SR)) ** 1.5


def drone(d, notes=(38, 50), g=1.0):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * mtof(m) * t) * (0.5 ** i) for i, m in enumerate(notes))
    return x * env_ar(len(t), min(0.6, d / 3), min(0.4, d / 3)) * g


# ----------------------------------------------------------------- arrangement
drums, bass, lead, strings, pads, fx, mon = (np.zeros((N, 2)) for _ in range(7))
KICK, CLAP, HAT, OHAT = kick(), clap(), hat(), hat(True)
kick_times, bass_notes = [], []
prev = 38

GROOVES = {   # kick pattern set, hat density, lead, spiccato gain, choir, brass, taiko, 808
    'STORY':  dict(prog=MINOR, kp='A', hats=1, lead='glass', spic=0.45, choir=False, brass=False, taiko=False, b808=True),
    'FALL':   dict(prog=MINOR, kp='B', hats=1, lead='cow', spic=0.65, choir=True, brass=False, taiko=False, b808=True),
    'MECH1':  dict(prog=MINOR, kp='L', hats=1, lead='glass', spic=0.5, choir=True, brass=False, taiko=False, b808=False),
    'MECH2':  dict(prog=MINOR, kp='A', hats=2, lead='cow', spic=0.65, choir=True, brass=False, taiko=False, b808=True),
    'RESCUE': dict(prog=MINOR, kp='C', hats=2, lead='cow2', spic=0.75, choir=True, brass=True, taiko=True, b808=True),
    'WARM':   dict(prog=MAJOR, kp='C', hats=2, lead='glass2', spic=0.7, choir=True, brass=True, taiko=False, b808=True),
    'FINAL':  dict(prog=MAJOR, kp='C', hats=2, lead='cow2', spic=0.75, choir=True, brass=True, taiko=True, b808=True),
}
KP = {'A': ((0, 6, 10), (0, 10, 13)), 'B': ((0, 6, 10), (0, 3, 10, 13)), 'C': ((0, 6, 10, 14), (0, 3, 10, 13)), 'L': ((0,), (0, 10))}
COW = [[(0, 0), (3, 0), (6, 1), (8, 2), (10, 1), (11, 0), (14, 2)], [(0, 2), (3, 2), (6, 1), (8, 0), (10, 1), (12, 2), (14, 3)]]
GLASS = [[(0, 2), (4, 1), (6, 0), (8, 3), (12, 2)], [(0, 1), (2, 2), (6, 3), (10, 2), (14, 0)]]


def hit_kick(t, g):
    place(drums, KICK, t, g)
    kick_times.append(t)


def groove(s0, s1, c):
    global prev
    for k in range(int(np.ceil((s1 - s0) / S16))):
        t = s0 + k * S16
        pos, bar = k % 16, k // 16
        triad, root = c['prog'][bar % 4]
        if pos in KP[c['kp']][bar % 2]:
            hit_kick(t, 1.0 if pos == 0 else 0.85)
        if pos in (4, 12) and c['kp'] != 'L':
            place(drums, CLAP, t, 0.75)
        if c['kp'] == 'L' and pos == 8:
            place(drums, CLAP, t, 0.35)
        if c['hats'] >= 2 and ((bar % 2 == 1 and pos >= 12) or pos >= 14):
            for j in range(2):
                place(drums, HAT, t + j * S16 / 2, 0.25 + 0.3 * j, 0.25)
        elif pos % 2 == 0 or c['hats'] >= 2:
            place(drums, HAT, t, 0.5 if pos % 4 == 2 else (0.3 if pos % 2 == 0 else 0.16), 0.25)
        if pos == 14 and bar % 2 == 0:
            place(drums, OHAT, t, 0.28, -0.2)
        if c['taiko'] and pos in (0, 8):
            place(drums, taiko(), t, 0.55, -0.15)
        if c['b808'] and pos in (0, 6, 10, 13):
            iv = 12 if pos == 10 else 0
            bass_notes.append((t, prev, root + iv, pos in (10, 13), s1 - t))
            prev = root + iv
        if not c['b808'] and pos == 0:
            place(bass, pluck(root - 12, 1.6, 0.25, 0.997), t, 0.8)
        tones = triad + [triad[0] + 12]
        if c['lead'] in ('cow', 'cow2'):
            for p, idx in COW[bar % 2]:
                if pos == p:
                    place(lead, cowbell(tones[idx] + 12), t, 0.9, -0.1)
                    if c['lead'] == 'cow2':
                        place(lead, cowbell(tones[idx] + 24), t, 0.35, 0.35)
                        place(lead, glass(tones[idx] + 24, 0.8), t, 0.25, 0.4)
        else:
            for p, idx in GLASS[bar % 2]:
                if pos == p:
                    place(lead, glass(tones[idx] + 12, 1.4), t, 0.8, 0.3 if p % 4 else -0.3)
                    if c['lead'] == 'glass2':
                        place(lead, glass(tones[idx] + 24, 1.0), t + S16 * 2, 0.35, 0.4)
        if c['spic']:
            low = [n - 12 for n in triad] + [triad[0]]
            m = low[[0, 2, 1, 2, 0, 2, 1, 2, 0, 2, 1, 2, 3, 2, 1, 2][pos]]
            place(strings, spiccato(m), t, c['spic'] * (1.0 if pos % 4 == 0 else 0.75), -0.35 if pos % 2 else 0.35)
        if pos == 0:
            if c['choir']:
                place(pads, choir(triad, BAR + 0.3), t, 1.0)
            if c['brass']:
                ch = [n - 12 for n in triad] + [triad[0]]
                place(pads, brass(ch), t, 1.0)
                place(pads, brass(ch), t + 6 * S16, 0.7)


for s0, s1, name in SECTIONS:
    s1 = min(s1, DUR)
    if name in GROOVES:
        groove(s0, s1, GROOVES[name])
    elif name == 'HOOK':
        place(fx, ice_crack(), 0.0, 1.0)
        place(fx, drone(s1, (38, 50, 62)), 0.0, 0.45)
        place(pads, choir([50, 53, 57], 2.6), 0.0, 0.7)
        for j, m in enumerate([86, 81, 77, 74, 69]):          # icy falling arpeggio on «а сегодня…»
            place(lead, glass(m, 1.8), 2.57 + j * BEAT / 2, 0.6, (-1) ** j * 0.4)
        place(strings, legato(50, 2.2, 0.6), 2.57, 0.5)
        place(strings, legato(57, 2.2, 0.6), 2.57, 0.35, 0.3)
        place(fx, riser(1.2), s1 - 1.2, 0.45)
    elif name == 'FIGHT':                                     # heartbeat speeds up, then stops
        t, iv = s0, 0.70
        while t < 21.95:
            place(drums, heartbeat(), t, 0.9)
            kick_times.append(t)
            t += iv
            iv = max(0.33, iv * 0.9)
        place(fx, drone(STOP[0] - s0, (38, 50)), s0, 0.5)
        for m in (50, 51):                                    # minor-second tremolo = panic
            place(strings, tremolo(m, STOP[0] - s0), s0, 0.5, -0.3 if m == 50 else 0.3)
        place(fx, riser(STOP[0] - s0), s0, 0.35)
    elif name == 'COLD':                                      # ticking clock, frozen strings
        for k in range(int((s1 - s0) / BEAT)):
            place(drums, tick(k % 2 == 0), s0 + k * BEAT, 0.9, 0.3 if k % 2 else -0.3)
            if k % 4 == 0:
                hit_kick(s0 + k * BEAT, 0.35)
        for b in range(int(np.ceil((s1 - s0) / BAR))):
            triad, root = MINOR[(b // 2) % 4]
            place(strings, legato(root, BAR + 0.3, 0.4), s0 + b * BAR, 0.3, -0.3)
            place(strings, legato(triad[1] - 12, BAR + 0.3, 0.4), s0 + b * BAR, 0.2, 0.3)
            if b % 2 == 1:
                place(lead, glass(triad[2] + 12, 2.0), s0 + b * BAR + BEAT, 0.5, 0.4)
        place(fx, drone(s1 - s0, (38, 45)), s0, 0.3)
        place(fx, riser(1.6), 31.21 - 1.6, 0.4)
    elif name == 'FROG':                                      # playful pizzicato, then the arrhythmia
        jump, arr = 38.02, 41.42
        for b in range(int(np.ceil((arr - s0) / BAR))):
            t0 = s0 + b * BAR
            triad, root = MINOR[b % 4]
            if t0 >= arr:
                break
            sparse = t0 >= 38.73                              # «Человек так не умеет» thins out
            for j, m in enumerate([root, root + 7, root + 12, root + 10]):
                if t0 + j * BEAT < arr:
                    place(bass, pluck(m - 12, 0.5, 0.35, 0.992), t0 + j * BEAT, 0.9 if j == 0 else 0.7)
            if not sparse:
                hit_kick(t0, 0.7)
                place(drums, CLAP, t0 + BEAT, 0.3)
                hit_kick(t0 + 2.5 * BEAT, 0.5)
                place(drums, CLAP, t0 + 3 * BEAT, 0.3)
                for j, iv in enumerate([0, 3, 5, 7, 5, 3, 7, 12]):
                    place(lead, pluck(root + 24 + iv, 0.3, 0.6), t0 + j * BEAT / 2, 0.45, -0.3)
            place(lead, glass(triad[2] + 24, 1.2), t0 + 3.5 * BEAT, 0.35, 0.35)
        place(fx, boing(), jump, 0.9)
        place(fx, orch_hit([62, 65, 69], 0.5), jump, 0.5)
        r = np.random.default_rng(17)                          # irregular, stumbling heartbeat
        t = arr + 0.05
        while t < s1 - 0.2:
            place(drums, heartbeat(r.uniform(0.3, 0.9)), t, r.uniform(0.6, 1.0))
            t += 0.45 * (0.35 + r.uniform(0, 1.3))
        place(strings, tremolo(50, s1 - arr), arr, 0.4, -0.3)
        place(strings, tremolo(51, s1 - arr), arr, 0.4, 0.3)
        place(fx, riser(s1 - arr), arr, 0.35)
    elif name == 'TENSE':
        place(fx, drone(s1 - s0, (38, 50)), s0, 0.55)
        place(strings, legato(38, s1 - s0, 0.3), s0, 0.5, -0.3)
        place(strings, legato(39, s1 - s0, 0.3), s0, 0.35, 0.3)
        for t in (s0, s0 + 1.1):
            place(drums, heartbeat(), t, 0.7)
            kick_times.append(t)
        place(fx, riser(s1 - s0), s0, 0.5)
        place(fx, reverse_crash(1.6), s1 - 1.6, 0.6)
    elif name == 'SOFT':
        for b in range(int(np.ceil((s1 - s0) / BAR))):
            triad, root = MAJOR[b % 4]
            t0 = s0 + b * BAR
            place(pads, choir(triad, BAR + 0.3), t0, 0.7)
            place(strings, legato(root, BAR + 0.3, 0.3), t0, 0.5)
            for j, idx in enumerate([0, 2, 1, 2]):
                place(lead, glass(triad[idx] + 12, 1.6), t0 + j * BEAT, 0.5, (-1) ** j * 0.3)
            place(drums, heartbeat(), t0, 0.45)
        place(fx, riser(1.4), s1 - 1.4, 0.45)
        place(fx, reverse_crash(1.0), s1 - 1.0, 0.5)

# risers / transitions into drops
place(fx, riser(1.5), 12.04 - 1.5, 0.35)
place(fx, reverse_crash(1.4), 56.36 - 1.4, 0.6)
place(fx, riser(2.4), 56.36 - 2.4, 0.5)
place(fx, reverse_crash(1.2), 88.19 - 1.2, 0.5)
place(fx, ice_crack(), 12.04, 0.7)
place(fx, ice_crack(), 31.21, 0.6)
place(fx, bubbles(UNDERWATER[1] - UNDERWATER[0]), UNDERWATER[0], 0.5)
for h in HITS:
    chord = (MAJOR if h >= 68 else MINOR)[0][0]
    place(fx, orch_hit(chord, 1.0), h, 0.9)
for h in SOFT_HITS:
    chord = (MAJOR if h >= 68 else MINOR)[0][0]
    place(fx, orch_hit(chord, 0.55), h, 0.6)
place(drums, heartbeat(), 72.94, 1.0)                        # «забилось»
kick_times.append(72.94)
for b in BEEPS:
    place(mon, beep(), b, 0.8)
for a, b, g in FLATLINE:
    place(mon, flat_tone(b - a), a, g)
for i, (t, m0, m1, gl, mx) in enumerate(bass_notes):
    nxt = bass_notes[i + 1][0] if i + 1 < len(bass_notes) else DUR
    place(bass, bass808(m0, m1, max(0.05, min(nxt - t, mx, 1.9)), gl), t)

# ----------------------------------------------------------------- mix
sc = np.ones(N)
duck = np.exp(-np.arange(int(0.25 * SR)) / SR / 0.09)
for k in kick_times:
    i = int(k * SR)
    n = min(len(duck), N - i)
    if n > 0:
        sc[i:i + n] = np.minimum(sc[i:i + n], 1 - 0.5 * duck[:n])
lead *= (sc ** 0.5)[:, None]
strings *= sc[:, None]
pads *= sc[:, None]
bass *= (sc ** 0.3)[:, None]


def reverb(x, t60, wet):
    n = int(t60 * SR)
    ir = np.stack([lp(noise(n), 6000), lp(noise(n), 6000)], 1) * np.exp(-np.arange(n) / SR * 6.9 / t60)[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    return x + np.stack([signal.oaconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * wet


strings, pads, lead, fx = reverb(strings, 1.8, 0.38), reverb(pads, 2.4, 0.45), reverb(lead, 2.2, 0.4), reverb(fx, 2.5, 0.4)
drums, mon = reverb(drums, 0.9, 0.08), reverb(mon, 1.2, 0.25)


def rms(x):
    act = x[np.abs(x).mean(1) > 1e-4]
    return np.sqrt((act ** 2).mean()) + 1e-9 if len(act) else 1.0


LEVELS = {'drums': -17, 'bass': -21, 'lead': -23, 'strings': -24, 'pads': -25, 'fx': -20, 'mon': -27}
stems = {k: v / rms(v) * 10 ** (LEVELS[k] / 20)
         for k, v in dict(drums=drums, bass=bass, lead=lead, strings=strings, pads=pads, fx=fx, mon=mon).items()}


def window(a, b, depth, fade=0.06):
    """1 outside [a, b], `depth` inside, linear fades."""
    w = np.ones(N)
    i0, i1, f = int(a * SR), int(b * SR), int(fade * SR)
    w[i0:i1] = depth
    w[i0 - f:i0] = np.linspace(1, depth, f)
    w[i1:i1 + f] = np.linspace(depth, 1, f)
    return w


# underwater: everything but the bubbles goes muffled and quieter
uw = 1 - window(*UNDERWATER, 0.0, 0.12)
for k in ('drums', 'bass', 'lead', 'strings', 'pads'):
    muff = lp(stems[k], 420, 4) * 0.8
    stems[k] = stems[k] * (1 - uw)[:, None] + muff * uw[:, None]
# heart stops: music drops away, only the flatline tone stays
stopw = window(*STOP, 0.12, 0.03)
for k in ('drums', 'bass', 'lead', 'strings', 'pads', 'fx'):
    stems[k] = stems[k] * stopw[:, None]

SIL = [[a, b] for a, b, n in SECTIONS if n == 'SILENCE']
gate = np.ones(N)
for a, b in SIL:
    i0, i1, f = int(a * SR), int(b * SR), int(0.03 * SR)
    gate[i0 - f:i0] = np.linspace(1, 0, f)
    gate[i0:i1] = 0
end = int(DUR * SR)
gate[end - int(0.25 * SR):end] *= np.linspace(1, 0, int(0.25 * SR))
gate[end:] = 0

mix = sum(stems.values()) * gate[:, None]
mix = np.tanh(mix * 1.6) / 1.6
peak = np.abs(mix[:end]).max() / 0.89


def write(path, x):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


write(f'{OUT}/music.wav', mix[:end] / peak)
for k, v in stems.items():
    write(f'{OUT}/mstem_{k}.wav', v[:end] * gate[:end, None] / peak)
json.dump(SIL, open(f'{OUT}/silence.json', 'w'))
print(f'music.wav {DUR:.2f}s, {len(kick_times)} kicks, {len(bass_notes)} 808 notes, silence {SIL}')
