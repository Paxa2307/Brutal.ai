#!/usr/bin/env python3
"""music_kit.py — standalone procedural score generator (phonk x orchestral).

No samples, no AI model, no internet: every sound is computed with numpy/scipy
(sine/saw/square oscillators, filtered noise, envelopes, convolution reverb).
The arrangement is a plan of timed sections, so the music follows the voiceover:
drops land on chosen words and the music goes fully silent where the plan says so.

Usage:
  python3 music_kit.py plan.json OUT_DIR
  python3 music_kit.py --demo OUT_DIR          # 40 s demo with every section type

plan.json:
{
  "duration": 70.0,          # seconds (= voiceover length)
  "bpm": 125,                # 120-130 for phonk energy
  "transpose": 0,            # semitones from D minor (+3 = F minor, -2 = C minor)
  "seed": 7,
  "sections": [[0.0, 6.0, "intro"], [6.0, 30.0, "groove"], [30.0, 33.0, "tense"],
               [33.0, 34.3, "silence"], [34.3, 70.0, "drop"]],
  "hits": [0.0, 34.3],       # big orchestral hits (timpani + crash + chord)
  "soft_hits": [12.5]        # lighter hits under accent words
}
Section types: intro, groove, build, tense, silence, drop, outro.
Each section restarts the bar grid at its own start time, so a section that starts
on a word puts its downbeat exactly on that word.

Writes OUT_DIR/music.wav (48 kHz stereo, 16-bit, peak about -1 dBFS),
OUT_DIR/mstem_<group>.wav and OUT_DIR/silence.json (list of [start, end] muted spans).
"""
import json
import os
import sys
import wave

import numpy as np
from scipy import signal

SR = 48000

DEMO = {
    "duration": 40.0, "bpm": 125, "transpose": 0, "seed": 7,
    "sections": [[0.0, 3.84, "intro"], [3.84, 19.2, "groove"], [19.2, 23.04, "build"],
                 [23.04, 26.0, "tense"], [26.0, 27.3, "silence"], [27.3, 37.0, "drop"],
                 [37.0, 40.0, "outro"]],
    "hits": [0.0, 27.3], "soft_hits": [11.52],
}

if len(sys.argv) != 3:
    sys.exit(__doc__)
PLAN = DEMO if sys.argv[1] == '--demo' else json.load(open(sys.argv[1]))
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

DUR = float(PLAN['duration'])
BEAT = 60.0 / PLAN.get('bpm', 125)
S16, BAR = BEAT / 4, BEAT * 4
TR = int(PLAN.get('transpose', 0))
N = int((DUR + 3) * SR)
rng = np.random.default_rng(PLAN.get('seed', 7))

# i - VI - iv - V in D minor (MIDI notes): (triad, 808 root)
PROG = [([62, 65, 69], 38), ([58, 62, 65], 34), ([55, 58, 62], 31), ([57, 61, 64], 33)]
PROG = [([n + TR for n in tri], r + TR) for tri, r in PROG]


# ----------------------------------------------------------------- DSP helpers
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def noise(n): return rng.standard_normal(n)


def _sos(kind, f, o):
    ny = SR / 2
    if kind == 'band':
        return signal.butter(o, [f[0] / ny, min(f[1], ny - 100) / ny], 'band', output='sos')
    return signal.butter(o, f / ny, kind, output='sos')


def lp(x, f, o=2): return signal.sosfilt(_sos('low', f, o), x)
def hp(x, f, o=2): return signal.sosfilt(_sos('high', f, o), x)
def bp(x, a, b, o=2): return signal.sosfilt(_sos('band', (a, b), o), x)


def env_ar(n, a, r):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, min(n, int(r * SR)))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def place(buf, x, t, g=1.0, pan=0.0):
    """Add mono x into stereo buf at time t with equal-power pan (-1..1)."""
    i = int(round(t * SR))
    if i < 0 or i >= len(buf):
        return
    n = min(len(x), len(buf) - i)
    a = (pan + 1) * np.pi / 4
    buf[i:i + n, 0] += x[:n] * g * np.cos(a) * 1.4142
    buf[i:i + n, 1] += x[:n] * g * np.sin(a) * 1.4142


def saws(f_t, detune=(-0.005, 0.0, 0.006)):
    """Detuned saw stack; f_t is an array of instantaneous frequency."""
    return sum(signal.sawtooth(2 * np.pi * np.cumsum(f_t * (1 + d)) / SR + rng.uniform(0, 6))
               for d in detune) / len(detune)


# ----------------------------------------------------------------- instruments
def kick():
    t = tt(0.5)
    f = 46 + 120 * np.exp(-t * 32)                        # pitch drop = the "punch"
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    click = hp(noise(len(t)), 2500) * np.exp(-t * 350) * 0.6
    return np.tanh(2.0 * (body + click)) * 0.9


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
    """Phonk lead: two detuned squares (ratio 1.4835), band-passed and saturated."""
    t = tt(0.32)
    f = mtof(m)
    x = bp(signal.square(2 * np.pi * f * t) + 0.8 * signal.square(2 * np.pi * f * 1.4835 * t), 450, 6000)
    return np.tanh(1.6 * x * (np.exp(-t * 26) * 0.75 + np.exp(-t * 9) * 0.25)) * 0.6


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
    vib = 1 + 0.003 * np.sin(2 * np.pi * 5.2 * t)
    return lp(saws(mtof(m) * vib), 1800) * env_ar(len(t), att, 0.35)


def choir(notes, dur):
    """Saw stack through vowel formant band-passes (~'ah')."""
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
    k = np.exp(-t * 9)                                    # bright attack, darker sustain
    y = lp(src, 3500) * k + lp(src, 600) * (1 - k)
    return y * np.minimum(1, t / 0.01) * np.exp(-t * 4.5) / (len(notes) * 2)


def crash(d=2.2):
    t = tt(d)
    x = hp(noise(len(t)), 4500, 3) + 0.3 * hp(sum(signal.square(2 * np.pi * f * t) for f in (311, 470, 657, 845)), 3000)
    return x * np.exp(-t * 2.0) * 0.5


def timpani():
    t = tt(1.2)
    f = 62 + 25 * np.exp(-t * 12)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.2) + lp(noise(len(t)), 400) * np.exp(-t * 30) * 0.4
    return np.tanh(1.5 * x)


def orch_hit(strength=1.0):
    t = tt(1.6)
    notes = [n + TR for n in (38, 50, 57, 62, 65, 69, 74)]
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t) for m in notes for d in (-0.004, 0.005))
    out = lp(src, 4500) * np.exp(-t * 3.2) / 10
    out[:len(timpani())] += timpani() * 0.8
    out += crash(1.6)[:len(out)] * 0.8
    return out * strength


def riser(d):
    t = tt(d)
    n, out, step = noise(len(t)), np.zeros(len(t)), 2048
    for i in range(0, len(t), step):                       # band-pass sweeping upwards
        fc = 300 * (30 ** (i / len(t)))
        seg = bp(n[i:i + step + 512], fc * 0.7, min(fc * 1.4, 20000))[:step]
        out[i:i + len(seg)] = seg[:len(out[i:i + step])]
    tone = lp(signal.sawtooth(2 * np.pi * np.cumsum(110 * 2 ** (2.5 * t / d)) / SR), 3000) * 0.25
    return (out + tone) * (t / d) ** 2.2


def reverse_crash(d):
    return crash(d)[::-1] * np.linspace(0, 1, int(d * SR)) ** 1.5


# ----------------------------------------------------------------- arrangement
drums, bass, bells, strings, pads, fx = (np.zeros((N, 2)) for _ in range(6))
KICK, CLAP, HAT, OHAT = kick(), clap(), hat(), hat(True)
kick_times, bass_notes = [], []          # bass_notes: (t, from, to, glide, max_len)
prev = PROG[0][1]


def hit_kick(t, g):
    place(drums, KICK, t, g)
    kick_times.append(t)


for s0, s1, kind in PLAN['sections']:
    s1 = min(s1, DUR)
    if kind == 'silence' or s1 <= s0:
        continue
    for k in range(int(np.ceil((s1 - s0) / S16))):
        t = s0 + k * S16
        pos, bar = k % 16, k // 16
        triad, root = PROG[bar % 4]
        full = kind in ('groove', 'drop')
        frac = (t - s0) / (s1 - s0)

        # drums
        if full:
            kp = ((0, 6, 10) if bar % 2 == 0 else (0, 10, 13)) if kind == 'groove' else \
                 ((0, 6, 10, 14) if bar % 2 == 0 else (0, 3, 10, 13))
            if pos in kp:
                hit_kick(t, 1.0 if pos == 0 else 0.85)
            if pos in (4, 12):
                place(drums, CLAP, t, 0.75)
            if (bar % 2 == 1 and pos >= 12) or (kind == 'drop' and pos >= 14):   # hat rolls
                for j in range(2):
                    place(drums, HAT, t + j * S16 / 2, 0.25 + 0.35 * ((pos - 12) * 2 + j) / 8, 0.25)
            else:
                place(drums, HAT, t, 0.55 if pos % 4 == 2 else (0.32 if pos % 2 == 0 else 0.18), 0.25)
            if pos == 14 and bar % 2 == 0:
                place(drums, OHAT, t, 0.3, -0.2)
        elif kind == 'intro':
            if pos == 0:
                hit_kick(t, 0.6)
            if pos % 4 == 0:
                place(drums, HAT, t, 0.15, 0.25)
        elif kind == 'build':
            step = 4 if frac < 0.5 else (2 if frac < 0.8 else 1)          # accelerating snare roll
            if pos % step == 0:
                place(drums, CLAP, t, 0.12 + 0.55 * frac)
            if pos % 2 == 0:
                place(drums, HAT, t, 0.15 + 0.35 * frac, 0.25)
        elif kind == 'tense' and pos % 8 == 0:                           # heartbeat
            hit_kick(t, 0.5)
            hit_kick(t + 0.24, 0.32)

        # 808
        if full and pos in (0, 6, 10, 13):
            iv = {0: 0, 6: 0, 10: 12, 13: 0}[pos]
            bass_notes.append((t, prev, root + iv, pos in (10, 13), s1 - t))
            prev = root + iv
        elif kind in ('intro', 'tense') and pos == 0:
            bass_notes.append((t, prev, root, False, s1 - t))
            prev = root

        # cowbell lead
        if full:
            tones = triad + [triad[0] + 12]
            motif = [(0, 0), (3, 0), (6, 1), (8, 2), (10, 1), (11, 0), (14, 2)] if bar % 2 == 0 else \
                    [(0, 2), (3, 2), (6, 1), (8, 0), (10, 1), (12, 2), (14, 3)]
            for p, idx in motif:
                if pos == p:
                    place(bells, cowbell(tones[idx] + 12), t, 0.9, -0.1)
                    if kind == 'drop':
                        place(bells, cowbell(tones[idx] + 24), t, 0.35, 0.35)

        # string ostinato
        if full or kind in ('build', 'intro'):
            if kind == 'intro' and pos % 2:
                continue
            low = [n - 12 for n in triad] + [triad[0]]
            m = low[[0, 2, 1, 2, 0, 2, 1, 2, 0, 2, 1, 2, 3, 2, 1, 2][pos]]
            g = {'intro': 0.35, 'groove': 0.55, 'build': 0.45 + 0.3 * frac, 'drop': 0.7}[kind]
            place(strings, spiccato(m), t, g * (1.0 if pos % 4 == 0 else 0.75), -0.35 if pos % 2 else 0.35)
            if kind == 'drop':
                place(strings, spiccato(m + 12), t, 0.32, 0.5 if pos % 2 else -0.5)

        # pads, one per bar
        if pos == 0:
            if kind in ('intro', 'build', 'drop', 'outro'):
                place(pads, choir(triad if kind != 'intro' else [n - 12 for n in triad], BAR + 0.3), t, 1.0)
            if kind in ('intro', 'tense', 'outro'):
                for n in (triad[0] - 12, triad[2] - 12):
                    place(strings, legato(n, BAR + 0.3), t, 0.4, rng.uniform(-0.4, 0.4))
            if kind == 'tense':
                place(strings, legato(triad[0] - 11, BAR + 0.3), t, 0.25, 0.3)     # b9 dissonance
                place(pads, choir([n - 12 for n in triad], BAR + 0.3), t, 0.8)
            if kind == 'drop':
                ch = [n - 12 for n in triad] + [triad[0]]
                place(pads, brass(ch), t, 1.0)
                place(pads, brass(ch), t + 6 * S16, 0.7)

    # transitions into the next section
    if kind == 'build':
        place(fx, riser(s1 - s0), s0, 0.5)
        place(fx, reverse_crash(min(1.5, s1 - s0)), s1 - min(1.5, s1 - s0), 0.6)
    if kind == 'tense':
        d = s1 - s0
        td = tt(d)
        drone = (np.sin(2 * np.pi * mtof(26 + TR) * td) + 0.5 * np.sin(2 * np.pi * mtof(38 + TR) * td))
        place(fx, drone * np.linspace(0.2, 1, len(td)) * 0.35, s0)
        place(fx, riser(d), s0, 0.45)

for i, (t, m0, m1, gl, mx) in enumerate(bass_notes):
    nxt = bass_notes[i + 1][0] if i + 1 < len(bass_notes) else DUR
    place(bass, bass808(m0, m1, max(0.05, min(nxt - t, mx, 1.9)), gl), t)
for h in PLAN.get('hits', []):
    place(fx, orch_hit(1.0), h, 0.9)
for h in PLAN.get('soft_hits', []):
    place(fx, orch_hit(0.6), h, 0.6)

# ----------------------------------------------------------------- mix
sc = np.ones(N)                                          # sidechain: duck on every kick
duck = np.exp(-np.arange(int(0.25 * SR)) / SR / 0.09)
for k in kick_times:
    i = int(k * SR)
    n = min(len(duck), N - i)
    if n > 0:
        sc[i:i + n] = np.minimum(sc[i:i + n], 1 - 0.55 * duck[:n])
bells *= (sc ** 0.5)[:, None]
strings *= sc[:, None]
pads *= sc[:, None]
bass *= (sc ** 0.3)[:, None]


def reverb(x, t60, wet):
    """Convolution with exponentially decaying filtered noise = a cheap hall."""
    n = int(t60 * SR)
    ir = np.stack([lp(noise(n), 6000), lp(noise(n), 6000)], 1) * np.exp(-np.arange(n) / SR * 6.9 / t60)[:, None]
    ir /= np.sqrt((ir ** 2).sum(0))
    return x + np.stack([signal.oaconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1) * wet


strings, pads, bells, fx = reverb(strings, 1.6, 0.35), reverb(pads, 2.2, 0.45), reverb(bells, 1.2, 0.18), reverb(fx, 2.5, 0.4)
drums = reverb(drums, 0.9, 0.08)


def rms(x):
    act = x[np.abs(x).mean(1) > 1e-4]
    return np.sqrt((act ** 2).mean()) + 1e-9 if len(act) else 1.0


LEVELS = {'drums': -17, 'bass': -21, 'bells': -24, 'strings': -24, 'pads': -25, 'fx': -20}
stems = {k: v / rms(v) * 10 ** (LEVELS[k] / 20)
         for k, v in dict(drums=drums, bass=bass, bells=bells, strings=strings, pads=pads, fx=fx).items()
         if np.abs(v).max() > 0}

SIL = [[a, b] for a, b, kind in PLAN['sections'] if kind == 'silence']
gate = np.ones(N)
f30 = int(0.03 * SR)
for a, b in SIL:                                       # hard digital zero, 30 ms fade-in to it
    i0, i1 = int(a * SR), int(b * SR)
    gate[max(0, i0 - f30):i0] = np.linspace(1, 0, i0 - max(0, i0 - f30))
    gate[i0:i1] = 0
end = int(DUR * SR)
tail = int(min(1.5, DUR / 4) * SR)
gate[end - tail:end] *= np.linspace(1, 0, tail)
gate[end:] = 0

mix = sum(stems.values()) * gate[:, None]
mix = np.tanh(mix * 1.6) / 1.6                            # soft-clip "glue"
peak = np.abs(mix[:end]).max() / 0.89


def write(path, x):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


write(f'{OUT}/music.wav', mix[:end] / peak)
for k, v in stems.items():
    write(f'{OUT}/mstem_{k}.wav', v[:end] * gate[:end, None] / peak)
json.dump(SIL, open(f'{OUT}/silence.json', 'w'))
print(f'music.wav: {DUR:.2f} s, {len(kick_times)} kicks, {len(bass_notes)} 808 notes, silence {SIL}')
