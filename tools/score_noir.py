"""Procedural score for the 1920s New York episodes: small noir jazz band.

Upright bass (walking or two-feel), brushes, piano, harmon-muted trumpet,
mandolin tremolo for the Little Italy colour, string pad and timpani.
Moods: street, swing, club, warm, sorrow, tension, dark, silence.

Usage:
  score_noir.py plan.json out.wav
  plan = {"duration": s, "seed": n, "sections": [[t0, t1, mood], ...],
          "hits": [t, ...], "silences": [[t0, t1], ...]}
"""
import json, os, sys
import numpy as np
from scipy.ndimage import uniform_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score_japan as A
import score_japan_b as B
from score_japan import SR, mtof, tt, lp, hp, bp, place, reverb, rms, write

rng = np.random.default_rng(23)

def pluck_bass(m, dur=0.9, vel=1.0):
    t = tt(dur); f = mtof(m); y = np.zeros(len(t))
    for k in range(1, 7):
        y += np.sin(2 * np.pi * f * k * t + rng.uniform(0, .3)) / k ** 1.6 * np.exp(-t * (2.2 + 1.4 * k))
    y += lp(A.noise(len(t)), 300) * np.exp(-t * 60) * .3
    return np.tanh(1.4 * y) * vel * np.minimum(1, t / .004)

def piano(m, dur=2.5, vel=1.0):
    t = tt(dur); f = mtof(m); y = np.zeros(len(t))
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        y += np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) / k ** (1.2 - .25 * vel) * np.exp(-t * (.7 + .45 * k + f / 900))
    y += hp(A.noise(len(t)), 2000) * np.exp(-t * 120) * .05 * vel
    return y * vel * np.minimum(1, t / .002) * B.env_ar(len(t), .002, .15)

def chord_piano(notes, dur=2.5, vel=.7, strum=.012):
    L = int((dur + strum * len(notes)) * SR); out = np.zeros(L)
    for i, m in enumerate(notes):
        x = piano(m, dur, vel * rng.uniform(.85, 1.0)); a = int(i * strum * SR); out[a:a + len(x)] += x
    return out / len(notes) ** .6

def trumpet(m, dur, vel=1.0):
    t = tt(dur); vib = 1 + .007 * np.minimum(1, t / .5) * np.sin(2 * np.pi * 5.2 * t)
    src = B.saws(mtof(m) * vib, (-.002, .002))
    y = bp(src, 900, 2600) * 1.4 + .35 * lp(src, 700)  # harmon mute: nasal band
    y = y + .15 * hp(A.noise(len(t)), 3000) * np.exp(-t * 15)
    sw = np.minimum(1, t / .09) * (0.75 + .25 * np.sin(np.pi * np.clip(t / dur, 0, 1)))
    return np.tanh(1.3 * y) * sw * B.env_ar(len(t), .04, min(.35, dur * .4)) * vel

def mando(m, dur, rate=14.0):
    """Tremolo mandolin: rapid repeated plucks of a pair of strings."""
    out = np.zeros(int((dur + .4) * SR)); f = mtof(m); n = int(dur * rate)
    for i in range(n):
        tq = tt(.35); y = sum(np.sin(2 * np.pi * f * k * (1 + d) * tq) / k ** 1.2 * np.exp(-tq * (9 + 3 * k)) for k in range(1, 6) for d in (0, .003))
        a = int(i / rate * SR); g = .6 + .4 * np.sin(np.pi * i / max(1, n - 1)); out[a:a + len(y)] += y * g * (1 if i % 2 else .8)
    return hp(out, 250) * .5

def brush(kind='swish', vel=1.0):
    if kind == 'swish':
        t = tt(.35); return bp(A.noise(len(t)), 2500, 9000) * np.minimum(1, t / .03) * np.exp(-t * 11) * vel
    t = tt(.12); return bp(A.noise(len(t)), 1500, 6000) * np.exp(-t * 45) * vel * .7

def swirl(dur):
    t = tt(dur); return bp(A.noise(len(t)), 3000, 9000) * (.5 + .5 * np.sin(2 * np.pi * 1.1 * t) ** 2) * .25

# harmony in D minor (bass roots, piano voicings)
CH = {'Dm': (38, [53, 57, 60, 64]), 'Gm': (43, [53, 58, 62, 65]), 'A7': (45, [55, 58, 61, 64]), 'Bb': (46, [57, 62, 65, 69]),
      'Eb': (39, [55, 58, 62, 67]), 'F': (41, [57, 60, 64, 69]), 'C7': (36, [52, 58, 62, 64]), 'Em7b5': (40, [55, 58, 62, 64])}
PROG = {'street': ['Dm', 'Gm', 'A7', 'Dm'], 'swing': ['Dm', 'Dm', 'Gm', 'A7'], 'club': ['Dm', 'Bb', 'Em7b5', 'A7'],
        'warm': ['F', 'Bb', 'Gm', 'C7'], 'sorrow': ['Dm', 'Bb', 'Gm', 'A7'], 'tension': ['Dm', 'Eb'], 'dark': ['Dm', 'Eb']}
BPM = {'street': 104, 'swing': 138, 'club': 70, 'warm': 76, 'sorrow': 64, 'tension': 84, 'dark': 56}
MOTIF = [69, 65, 64, 62, 64, 65, 62, 57]

def scale_tone(root, i):
    return root + [0, 3, 7, 10, 12][i % 5]

def render(plan):
    global rng
    rng = np.random.default_rng(plan.get('seed', 23))
    D = plan['duration']; L = int(D * SR) + 3 * SR
    G = {k: np.zeros((2, L), np.float32) for k in ('bass', 'drum', 'piano', 'horn', 'mando', 'pad', 'timp')}
    for t0, t1, mood in plan['sections']:
        if mood == 'silence' or t1 - t0 <= 0: continue
        beat = 60 / BPM[mood]; bar = beat * 4; prog = PROG[mood]
        bars = max(1, int(np.ceil((t1 - t0) / bar)))
        for b in range(bars):
            tb = t0 + b * bar
            if tb >= t1 - .2: break
            name = prog[b % len(prog)]; nxt = prog[(b + 1) % len(prog)]; root, voic = CH[name]
            # bass
            if mood in ('street', 'swing'):
                line = [root, scale_tone(root, int(rng.integers(1, 4))), root + 7, CH[nxt][0] + (1 if rng.random() < .5 else -1)]
                for k, m in enumerate(line):
                    if tb + k * beat < t1: place(G['bass'], pluck_bass(m, beat * 1.1, 1 if k % 2 == 0 else .8), tb + k * beat, 1.0)
            elif mood in ('club', 'warm'):
                for k, m in enumerate([root, root + 7]):
                    if tb + k * 2 * beat < t1: place(G['bass'], pluck_bass(m, beat * 2.2), tb + k * 2 * beat, 1.0)
            elif mood == 'tension':
                for k in range(8):
                    if tb + k * beat / 2 < t1: place(G['bass'], pluck_bass(root + (1 if k == 7 else 0), beat * .45, .9 if k % 2 else 1), tb + k * beat / 2, 1.0)
            elif mood in ('sorrow', 'dark'):
                place(G['bass'], pluck_bass(root, bar * .9, .8), tb, 1.0)
            # drums (brushes)
            if mood in ('street', 'swing', 'club'):
                for k in range(4):
                    tk = tb + k * beat
                    if tk >= t1: break
                    place(G['drum'], brush('swish' if k % 2 else 'tap', 1.0 if k % 2 else .6), tk, 1.0, .2)
                    if mood == 'swing': place(G['drum'], brush('tap', .45), tk + beat * 2 / 3, 1.0, -.2)
                place(G['drum'], lp(swirl(min(bar, t1 - tb) + .2), 6000), tb, .3, -.3)
            # piano
            if mood == 'swing':
                for k in (1, 3):
                    if tb + k * beat + beat * 2 / 3 < t1: place(G['piano'], chord_piano(voic, beat * 1.2, .55, .004), tb + (k - 1) * beat + beat * 2 / 3 + beat, .9, .15)
            elif mood == 'street' and b % 2 == 1:
                place(G['piano'], chord_piano(voic, bar, .45), tb, .7, .15)
            elif mood in ('club', 'warm'):
                place(G['piano'], chord_piano(voic + [voic[1] + 12], bar * 1.1, .55, .03), tb, 1.0, .1)
            elif mood == 'sorrow':
                arp = voic + [voic[2] + 12]
                for k, m in enumerate(arp):
                    if tb + k * beat < t1: place(G['piano'], piano(m, beat * 3, .55), tb + k * beat, 1.0, .1)
            elif mood == 'tension' and b % 2 == 0:
                place(G['piano'], chord_piano([root + 12, root + 13, root + 19], bar, .7, 0), tb, 1.0)
            # pads / timpani
            if mood in ('sorrow', 'warm', 'dark', 'tension'):
                place(G['pad'], B.pad([n - 12 for n in voic] if mood != 'dark' else [root, root + 12, root + 15], bar + 2, 900 if mood != 'tension' else 1500, 1.0), tb, 1.0)
            if mood == 'dark' and b % 2 == 0: place(G['timp'], B.timpani(True), tb + .05, .7)
            if mood == 'tension' and b % 2 == 0: place(G['timp'], B.timpani(True), tb, .5)
        # melodic colour
        if mood == 'street':
            t, k = t0 + 2 * 60 / BPM[mood], int(rng.integers(0, 8))
            while t < t1 - 3:
                place(G['mando'], mando(MOTIF[k % 8] + 7 * (k % 3 == 2), 60 / BPM[mood] * 2), t, 1.0, rng.uniform(-.4, .4))
                t += 60 / BPM[mood] * (2 if rng.random() < .6 else 4) + (rng.uniform(3, 6) if k % 4 == 3 else 0); k += 1
        if mood in ('club', 'sorrow', 'dark'):
            t, k = t0 + 3, int(rng.integers(0, 8))
            while t < t1 - 4:
                ln = rng.uniform(1.4, 3.2); place(G['horn'], trumpet(MOTIF[k % 8] - (12 if mood == 'dark' else 0), ln, .8), t, 1.0, -.2)
                t += ln + rng.uniform(.1, .5); k += 1
                if k % 3 == 0: t += rng.uniform(4, 8)
    for h in plan.get('hits', []):
        place(G['timp'], B.timpani(True), h, 1.0)
        place(G['piano'], chord_piano([26, 38, 45, 50, 53], 4.0, 1.0, 0), h, 1.6)
        place(G['horn'], trumpet(57, 1.6, 1.0), h + .05, 1.0)
    target = {'bass': -22, 'drum': -36, 'piano': -26, 'horn': -28, 'mando': -29, 'pad': -31, 'timp': -24}
    mix = np.zeros((2, L), np.float32)
    for k in list(G):
        r = rms(G[k][:, :int(D * SR)])
        if r > 1e-6: mix += G[k] * np.float32(10 ** (target[k] / 20) / r)
        G[k] = None
    lvl = {'street': -7, 'swing': -6, 'club': -8, 'warm': -8, 'sorrow': -8, 'tension': -6, 'dark': -7, 'silence': -60}
    curve = np.full(L, 10 ** (-8 / 20), np.float32)
    for t0, t1, mood in plan['sections']:
        curve[int(t0 * SR):int(t1 * SR)] = 10 ** (lvl[mood] / 20)
    mix *= uniform_filter1d(curve, int(1.2 * SR), mode='nearest')
    mix = reverb(mix, 2.6, 0.3)
    mix = np.tanh(mix * 1.3) / 1.3
    mix = mix[:, :int(D * SR)]
    fade = int(2 * SR); mix[:, -fade:] *= np.linspace(1, 0, fade)
    for s0, s1 in plan.get('silences', []):
        a, b = int(s0 * SR), int(s1 * SR); ramp = int(0.3 * SR)
        mix[:, max(0, a - ramp):a] *= np.linspace(1, 0, min(ramp, a))
        mix[:, a:b] = 0.0
        mix[:, b:b + ramp] *= np.linspace(0, 1, len(mix[0, b:b + ramp]))
    return mix

if __name__ == '__main__':
    write(sys.argv[2], render(json.load(open(sys.argv[1]))))
    print('ok')
