"""Variant B score for feudal-Japan episodes: cinematic / orchestral.

Same plan.json as score_japan.py (variant A), but different instruments:
string pads, an 'ah' choir, a solo string line, spiccato ostinato, timpani,
brass stabs and taiko. The koto stays in calm sections as the Japanese colour.
String/choir/brass synthesis adapted from tools/music_kit.py (TikTok branch).

Usage:
  score_japan_b.py --demo out.wav
  score_japan_b.py plan.json out.wav
"""
import json, os, sys
import numpy as np
from scipy import signal
from scipy.ndimage import uniform_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score_japan as A
from score_japan import SR, mtof, tt, lp, hp, bp, place, reverb, rms, write

rng = np.random.default_rng(11)

def env_ar(n, a, r):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, min(n - na, int(r * SR)))
    e[:na] = np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr)
    return e

def saws(f_t, detune=(-0.005, 0.0, 0.006)):
    return sum(signal.sawtooth(2 * np.pi * np.cumsum(f_t * (1 + d)) / SR + rng.uniform(0, 6))
               for d in detune) / len(detune)

def pad(notes, dur, cut=1400, att=1.2):
    t = tt(dur); out = np.zeros(len(t))
    for m in notes:
        vib = 1 + 0.0025 * np.sin(2 * np.pi * rng.uniform(4.6, 5.6) * t + rng.uniform(0, 6))
        out += saws(mtof(m) * vib)
    return lp(out / len(notes), cut) * env_ar(len(t), att, min(2.0, dur * 0.4))

def choir(notes, dur):
    t = tt(dur); src = np.zeros(len(t))
    for m in notes:
        vib = 1 + 0.004 * np.sin(2 * np.pi * rng.uniform(4.6, 5.4) * t + rng.uniform(0, 6))
        src += saws(mtof(m) * vib, (-0.006, 0.0, 0.007))
    y = bp(src, 650, 950) + 0.6 * bp(src, 1050, 1300) + 0.25 * bp(src, 2600, 3200)
    return y * env_ar(len(t), 1.5, min(2.0, dur * 0.4)) / len(notes)

def solo(m, dur):
    """Expressive solo string: slow swell, delayed vibrato."""
    t = tt(dur)
    vib = 1 + 0.006 * np.minimum(1, t / 1.2) * np.sin(2 * np.pi * 5.4 * t)
    x = lp(saws(mtof(m) * vib, (-0.002, 0.003)), 2600)
    sw = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8
    return x * sw * env_ar(len(t), 0.4, 0.6)

def spiccato(m, acc=1.0):
    t = tt(0.18)
    return lp(saws(np.full(len(t), mtof(m)), (-0.004, 0.0, 0.005)), 2400 + 1500 * acc) \
        * np.minimum(1, t / 0.006) * np.exp(-t * 20) * acc

def timpani(big=True):
    t = tt(1.6)
    f = (46 if big else 55) + 22 * np.exp(-t * 12)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6) + lp(A.noise(len(t)), 400) * np.exp(-t * 30) * 0.4
    return np.tanh(1.5 * x)

def brass(notes, dur=1.4):
    t = tt(dur)
    src = sum(signal.sawtooth(2 * np.pi * mtof(m) * (1 + d) * t) for m in notes for d in (-0.003, 0.004))
    k = np.exp(-t * 5)
    y = lp(src, 2600) * k + lp(src, 700) * (1 - k)
    return y * env_ar(len(t), 0.03, 0.5) / (len(notes) * 2)

# chord progressions (MIDI roots in D; Eb gives the Japanese Phrygian colour)
DM, EB, GM, BB, CM = [50, 57, 62, 65], [51, 58, 63, 67], [43, 55, 62, 67], [46, 53, 62, 65], [48, 55, 60, 63]
PROG = {'calm': [DM, BB, GM, DM], 'sorrow': [GM, EB, BB, DM], 'tension': [DM, EB],
        'battle': [DM, DM, EB, CM], 'dark': [DM, EB]}
SOLO_LINE = [69, 67, 65, 62, 63, 62, 58, 57]

def render(plan):
    D = plan['duration']; L = int(D * SR) + SR
    G = {k: np.zeros((2, L), np.float32) for k in ('pad', 'choir', 'solo', 'strings', 'koto', 'drum', 'brass')}
    for t0, t1, mood in plan['sections']:
        dur = t1 - t0
        if mood == 'silence' or dur <= 0: continue
        prog = PROG[mood]; bar = {'calm': 8.0, 'sorrow': 6.0, 'tension': 5.0, 'battle': 2.5, 'dark': 7.0}[mood]
        t, i = t0, 0
        while t < t1:
            ch = prog[i % len(prog)]; ln = min(bar, t1 - t) + 2.0
            if mood in ('calm', 'tension', 'battle'):
                place(G['pad'], pad(ch, ln, 1100 if mood == 'calm' else 1700), t, 1.0)
            if mood in ('sorrow', 'battle'):
                place(G['choir'], choir([n + 12 for n in ch[1:]], ln), t, 1.0)
            if mood == 'dark':
                place(G['choir'], choir([ch[0], ch[0] + 7], ln), t, 1.0)
                place(G['pad'], pad([ch[0] - 12, ch[0]], ln, 500, 2.0), t, 1.2)
                place(G['drum'], timpani(True), t + 0.1, 0.5)
            if mood == 'sorrow':
                place(G['pad'], pad([ch[0] - 12, ch[0]], ln, 700), t, 0.8)
            t += bar; i += 1
        if mood == 'calm':
            t = t0 + 2.0
            while t < t1 - 1.5:
                place(G['koto'], A.koto(A.note(int(rng.integers(4, 9)), 50), 2.6), t, 0.8, rng.uniform(-0.4, 0.4))
                t += rng.uniform(4.0, 7.0)
        if mood == 'sorrow':
            t, k = t0 + 3.0, int(rng.integers(0, 8))
            while t < t1 - 4:
                ln = rng.uniform(3.0, 4.5)
                place(G['solo'], solo(SOLO_LINE[k % 8], ln), t, 1.0, 0.2)
                t += ln * 0.92; k += 1
                if rng.random() < 0.3: t += rng.uniform(2, 4)
        if mood in ('tension', 'battle'):
            beat = 60 / 96; step = beat / (2 if mood == 'tension' else 4)
            acc = [1, .5, .5, 1, .5, .5, 1, .5]
            t, k = t0 + (1.0 if mood == 'tension' else 0.0), 0
            while t < t1 - 0.2:
                ch = prog[int((t - t0) / bar) % len(prog)]
                m = ch[0] + 12 + (7 if (mood == 'battle' and k % 16 in (12, 13, 14, 15)) else 0)
                place(G['strings'], spiccato(m, acc[k % 8]), t, 1.0, 0.25 if k % 2 else -0.25)
                t += step; k += 1
            t = t0 + 1.0
            while t < t1 - 0.5:
                place(G['drum'], timpani(True), t, 0.6 if mood == 'tension' else 1.0)
                if mood == 'battle':
                    place(G['drum'], A.taiko(False), t + beat * 1.5, 0.7, -0.3)
                    place(G['drum'], A.taiko(True), t + beat * 2, 0.9, 0.3)
                    place(G['drum'], A.taiko(False), t + beat * 3.5, 0.6, 0.2)
                t += beat * 4 if mood == 'battle' else beat * 8
        if mood == 'battle':
            t, i = t0, 0
            while t < t1 - 1:
                if i % 2 == 0: place(G['brass'], brass([n for n in PROG['battle'][(i // 1) % 4][:3]], 1.6), t, 1.0)
                t += bar; i += 1
    for h in plan.get('hits', []):
        place(G['drum'], timpani(True), h, 1.0)
        place(G['drum'], A.taiko(True), h, 0.8)
        place(G['brass'], brass([38, 50, 57, 62], 2.4), h, 0.8)
    target = {'pad': -27, 'choir': -28, 'solo': -26, 'strings': -26, 'koto': -27, 'drum': -22, 'brass': -27}
    mix = np.zeros((2, L), np.float32)
    for k in list(G):
        r = rms(G[k][:, :int(D * SR)])
        if r > 1e-6: mix += G[k] * np.float32(10 ** (target[k] / 20) / r)
        G[k] = None
    lvl = {'calm': -7, 'sorrow': -8, 'tension': -5, 'battle': -4, 'dark': -6, 'silence': -60}
    curve = np.full(L, 10 ** (-6 / 20), np.float32)
    for t0, t1, mood in plan['sections']:
        curve[int(t0 * SR):int(t1 * SR)] = 10 ** (lvl[mood] / 20)
    mix *= uniform_filter1d(curve, int(1.5 * SR), mode='nearest')
    mix = reverb(mix, 4.2, 0.42)
    mix = np.tanh(mix * 1.4) / 1.4
    mix = mix[:, :int(D * SR)]
    fade = int(3 * SR); mix[:, -fade:] *= np.linspace(1, 0, fade)
    for s0, s1 in plan.get('silences', []):
        a, b = int(s0 * SR), int(s1 * SR); ramp = int(0.25 * SR)
        mix[:, max(0, a - ramp):a] *= np.linspace(1, 0, min(ramp, a))
        mix[:, a:b] = 0.0
        mix[:, b:b + ramp] *= np.linspace(0, 1, len(mix[0, b:b + ramp]))
    return mix

if __name__ == '__main__':
    if sys.argv[1] == '--demo':
        plan = {'duration': 40, 'seed': 4,
                'sections': [[0, 12, 'calm'], [12, 20, 'sorrow'], [20, 28, 'tension'], [28, 29.2, 'silence'], [29.2, 40, 'battle']],
                'hits': [29.2], 'silences': [[28, 29.2]]}
        write(sys.argv[2], render(plan))
    else:
        write(sys.argv[2], render(json.load(open(sys.argv[1]))))
    print('ok')
