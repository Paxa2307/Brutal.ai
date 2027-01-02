"""Procedural score for the pirate episode: a small sea-shanty band.

Concertina (reed chords), fiddle, low whistle, bodhran (frame drum), bowed bass,
drone, a men's-chorus hum, timpani and a ship's bell. 6/8 where it dances.
Moods: shanty, tavern, sea, warm, sorrow, tension, battle, dark, anthem, silence.

Usage:
  score_shanty.py plan.json out.wav
  plan = {"duration": s, "seed": n, "sections": [[t0, t1, mood], ...],
          "hits": [t, ...], "bells": [t, ...], "silences": [[t0, t1], ...]}
"""
import json, os, sys
import numpy as np
from scipy import signal
from scipy.ndimage import uniform_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score_japan as A
import score_japan_b as B
from score_japan import SR, mtof, tt, lp, hp, bp, place, reverb, rms, write

rng = np.random.default_rng(31)

def reed(notes, dur, vel=.8, att=.06):
    """Concertina: two detuned pulse reeds per note, bellows swell, nasal band."""
    t = tt(dur); out = np.zeros(len(t)); sw = 1 + .06 * np.sin(2 * np.pi * .9 * t)
    for m in notes:
        f = mtof(m)
        for d in (-.0025, .0025):
            ph = 2 * np.pi * f * (1 + d) * t + rng.uniform(0, 6)
            out += signal.square(ph, .32) * .6 + signal.sawtooth(ph) * .4
    y = bp(out / len(notes), 350, 3200) + .3 * lp(out / len(notes), 500)
    return y * sw * B.env_ar(len(t), att, min(.25, dur * .3)) * vel

def fiddle(m, dur, vel=.8, slide=0.0):
    t = tt(dur); vib = 1 + .009 * np.minimum(1, t / .35) * np.sin(2 * np.pi * 5.8 * t + rng.uniform(0, 6))
    f = mtof(m) * vib * (1 - slide * np.exp(-t * 18))
    src = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR + rng.uniform(0, 6))
    y = bp(src, 450, 3500) * 1.2 + .4 * bp(src, 2400, 4200)
    y += .04 * bp(A.noise(len(t)), 2000, 7000) * np.minimum(1, t / .05)
    return np.tanh(1.2 * y) * B.env_ar(len(t), .05, min(.3, dur * .35)) * vel

def whistle(m, dur, vel=.8):
    t = tt(dur); vib = 1 + .006 * np.minimum(1, t / .4) * np.sin(2 * np.pi * 5.0 * t)
    f = mtof(m) * vib; ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) + .18 * np.sin(2 * ph) + .06 * np.sin(3 * ph)
    y += .08 * bp(A.noise(len(t)), mtof(m) * .9, mtof(m) * 3) * (1 + 2 * np.exp(-t * 20))
    return y * B.env_ar(len(t), .04, min(.3, dur * .35)) * vel

def bodhran(kind='low', vel=1.0):
    if kind == 'low':
        t = tt(.5); f = 58 + 60 * np.exp(-t * 30)
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) + lp(A.noise(len(t)), 900) * np.exp(-t * 50) * .5
    else:
        t = tt(.18); y = bp(A.noise(len(t)), 300, 2500) * np.exp(-t * 35) * .6 + np.sin(2 * np.pi * 140 * t) * np.exp(-t * 30) * .4
    return np.tanh(1.3 * y) * vel

def bowed_bass(m, dur, vel=.8):
    t = tt(dur); src = signal.sawtooth(2 * np.pi * mtof(m) * t * (1 + .002 * np.sin(2 * np.pi * 4.5 * t)))
    return lp(src, 700) * B.env_ar(len(t), .12, min(.5, dur * .4)) * vel

def hum(notes, dur, vowel='o'):
    """Men's chorus on a vowel: detuned saws through two formants."""
    F = {'o': ((400, 800), (700, 1200)), 'a': ((650, 1100), (1000, 1600))}[vowel]
    t = tt(dur); out = np.zeros(len(t))
    for m in notes:
        for d in (-.004, 0, .005):
            vib = 1 + .004 * np.sin(2 * np.pi * rng.uniform(4.5, 5.5) * t + rng.uniform(0, 6))
            out += signal.sawtooth(2 * np.pi * np.cumsum(mtof(m) * (1 + d) * vib) / SR + rng.uniform(0, 6))
    out /= len(notes) * 3
    y = bp(out, *F[0]) + .6 * bp(out, *F[1]) + .3 * lp(out, 300)
    return y * B.env_ar(len(t), min(1.2, dur * .3), min(1.5, dur * .4))

def bell(vel=1.0):
    t = tt(4.0); f0 = 523.0; y = np.zeros(len(t))
    for r, a, d in ((.5, .6, .6), (1, 1, 1.0), (1.19, .5, 1.6), (1.5, .35, 2.0), (2.0, .3, 2.6), (2.74, .2, 3.4)):
        y += a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * d)
    return y * vel * np.minimum(1, t / .002) * .5

# harmony in D (dorian for the dance, minor for the dark, major for the warm and the anthem)
CH = {'Dm': (38, [57, 62, 65, 69]), 'C': (36, [55, 60, 64, 67]), 'F': (41, [57, 60, 65, 69]), 'Am': (45, [57, 60, 64, 69]),
      'G': (43, [55, 59, 62, 67]), 'Bb': (46, [58, 62, 65, 70]), 'A': (45, [57, 61, 64, 69]), 'D': (38, [57, 62, 66, 69]),
      'Gm': (43, [55, 58, 62, 67]), 'Eb': (39, [55, 58, 63, 67])}
PROG = {'shanty': ['Dm', 'C', 'Dm', 'Am'], 'tavern': ['Dm', 'C', 'F', 'C', 'Dm', 'C', 'Am', 'Dm'], 'sea': ['Dm', 'F', 'C', 'Dm'],
        'warm': ['F', 'C', 'Dm', 'Bb'], 'sorrow': ['Dm', 'Bb', 'Gm', 'A'], 'tension': ['Dm', 'Eb'], 'battle': ['Dm', 'Dm', 'Bb', 'A'],
        'dark': ['Dm', 'Eb'], 'anthem': ['D', 'G', 'D', 'A', 'G', 'D', 'A', 'D']}
BPM = {'shanty': 112, 'tavern': 132, 'sea': 66, 'warm': 72, 'sorrow': 60, 'tension': 80, 'battle': 126, 'dark': 52, 'anthem': 70}
SIX8 = {'shanty', 'tavern'}
# an original tune in D dorian (scale degrees as midi), in 6/8 dotted groups
TUNE = [62, 62, 62, 65, 69, 67, 65, 64, 60, 60, 60, 64, 67, 65, 64, 62, 62, 62, 62, 65, 69, 72, 69, 67, 65, 64, 62, 60, 62]
SLOW = [69, 67, 65, 64, 62, 64, 65, 62, 60, 62]
ANTH = [62, 66, 69, 74, 73, 71, 69, 66, 67, 69, 71, 69, 66, 64, 62]

def render(plan):
    global rng
    rng = np.random.default_rng(plan.get('seed', 31)); A.rng = rng; B.rng = rng
    D = plan['duration']; L = int(D * SR) + 4 * SR
    G = {k: np.zeros((2, L), np.float32) for k in ('reed', 'fid', 'whis', 'drum', 'bass', 'drone', 'hum', 'timp', 'bell')}
    for t0, t1, mood in plan['sections']:
        if mood == 'silence' or t1 - t0 <= 0: continue
        beat = 60 / BPM[mood]; six = mood in SIX8; bar = beat * (2 if six else 4); prog = PROG[mood]
        bars = max(1, int(np.ceil((t1 - t0) / bar)))
        for b in range(bars):
            tb = t0 + b * bar
            if tb >= t1 - .2: break
            name = prog[b % len(prog)]; root, voic = CH[name]
            if six:  # two dotted beats per bar: oom-pa-pa oom-pa-pa
                e = beat / 3
                for k in range(6):
                    tk = tb + k * e
                    if tk >= t1: break
                    if k in (0, 3): place(G['bass'], bowed_bass(root if k == 0 else root + 7, e * 2.6, .9), tk, 1.0)
                    if k in (1, 2, 4, 5): place(G['reed'], reed(voic[1:], e * .9, .5 if k % 3 == 1 else .4, .015), tk, 1.0, .25)
                    place(G['drum'], bodhran('low' if k in (0, 3) else 'tip', 1.0 if k == 0 else .8 if k == 3 else .45), tk, 1.0, -.1)
            elif mood == 'battle':
                e = beat / 2
                for k in range(8):
                    tk = tb + k * e
                    if tk >= t1: break
                    place(G['bass'], bowed_bass(root + (12 if k % 4 == 2 else 0), e * .9, .9), tk, 1.0)
                    place(G['drum'], bodhran('low' if k % 2 == 0 else 'tip', 1.0 if k % 4 == 0 else .6), tk, 1.0)
                    place(G['fid'], fiddle(voic[2] + 12 - (2 if k % 2 else 0), e * .8, .5), tk, 1.0, .3)
                if b % 2 == 0: place(G['timp'], B.timpani(True), tb, .8)
                place(G['reed'], reed(voic, bar, .45, .1), tb, .8, -.2)
            elif mood == 'tension':
                e = beat / 2
                for k in range(8):
                    tk = tb + k * e
                    if tk < t1: place(G['drum'], bodhran('low' if k % 4 == 0 else 'tip', .7 if k % 4 == 0 else .25), tk, 1.0)
                place(G['bass'], bowed_bass(root, bar, .8), tb, 1.0)
                place(G['fid'], fiddle(root + 25 + (1 if b % 2 else 0), bar * .95, .35), tb, 1.0, .3)
                if b % 2 == 0: place(G['timp'], B.timpani(True), tb, .45)
            elif mood in ('sea', 'warm', 'sorrow', 'anthem', 'dark'):
                place(G['bass'], bowed_bass(root, bar * 1.05, .7), tb, 1.0)
                if mood in ('sea', 'warm'): place(G['reed'], reed(voic, bar * 1.05, .55, .5), tb, 1.0, .2)
                if mood == 'sorrow': place(G['reed'], reed(voic[:3], bar * 1.05, .35, .8), tb, 1.0, .2)
                if mood == 'anthem':
                    place(G['hum'], hum([n - 12 for n in voic[:3]] + [root + 12], bar * 1.1, 'o' if b < 4 else 'a'), tb, 1.0)
                    if b % 2 == 0: place(G['timp'], B.timpani(True), tb, .7)
                    if b >= 4:
                        for k in range(4): place(G['drum'], bodhran('low', .8 if k == 0 else .45), tb + k * beat, 1.0)
                if mood == 'dark':
                    place(G['drone'], A.drone(root, bar * 1.05, True), tb, 1.0)
                    if b % 2 == 0: place(G['timp'], B.timpani(True), tb + .05, .6)
                if mood == 'sorrow': place(G['hum'], hum([root, root + 7], bar * 1.1), tb, .5)
            if mood in ('sea', 'dark', 'sorrow', 'tension') and b == 0:
                place(G['drone'], A.drone(root, t1 - t0 + 1, mood in ('dark', 'tension')), tb, .6)
        # melodies
        if mood in SIX8:
            e = 60 / BPM[mood] / 3; t, k = t0 + 2 * 60 / BPM[mood] * 2, int(rng.integers(0, 4))
            inst = fiddle if mood == 'tavern' else (fiddle if rng.random() < .5 else whistle)
            while t < t1 - 2:
                phrase = TUNE[(k * 8) % len(TUNE):(k * 8) % len(TUNE) + 8] or TUNE[:8]
                for i, m in enumerate(phrase):
                    ln = e * (2 if i % 3 == 0 else 1)
                    if t + ln > t1 - 1: break
                    place(G['fid' if inst is fiddle else 'whis'], inst(m + (12 if mood == 'tavern' and inst is fiddle else 0), ln * 1.05, .8), t, 1.0, .15); t += ln
                t += e * (3 if rng.random() < .5 else 9); k += 1
                inst = whistle if inst is fiddle and mood == 'shanty' else fiddle
        if mood in ('sea', 'sorrow', 'warm'):
            beat = 60 / BPM[mood]; t, k = t0 + 2 * beat, int(rng.integers(0, len(SLOW)))
            inst = whistle if mood != 'sorrow' else fiddle
            while t < t1 - 4:
                ln = beat * rng.choice([1, 2, 2, 3]); place(G['whis' if inst is whistle else 'fid'], inst(SLOW[k % len(SLOW)] + (12 if inst is whistle else 0), ln * 1.05, .7), t, 1.0, -.2)
                t += ln; k += 1
                if k % 4 == 0: t += beat * rng.uniform(3, 6)
        if mood == 'anthem':
            beat = 60 / BPM[mood]; t, k = t0 + 4 * beat * 2, 0
            while t < t1 - 3:
                ln = beat * (2 if k % 4 == 3 else 1); place(G['fid'], fiddle(ANTH[k % len(ANTH)] + 12, ln * 1.05, .8), t, 1.0, .1)
                if k >= len(ANTH): place(G['whis'], whistle(ANTH[k % len(ANTH)] + 24, ln * 1.05, .5), t, 1.0, -.2)
                t += ln; k += 1
                if k % len(ANTH) == 0: t += beat * 2
    for h in plan.get('hits', []):
        place(G['timp'], B.timpani(True), h, 1.0); place(G['reed'], reed([50, 57, 62, 65], 3.0, 1.0, .01), h, 1.2)
        place(G['bass'], bowed_bass(26, 3.0, 1.0), h, 1.0)
    KN = np.zeros((2, L), np.float32)
    for i, h in enumerate(plan.get('knocks', [])):  # tin cups on a wooden table: kept out of the level curve and silences
        tq = tt(.25); knock = lp(A.noise(len(tq)), 1800) * np.exp(-tq * 28) + np.sin(2 * np.pi * 180 * tq) * np.exp(-tq * 22) * .8
        n = 1 + min(i, 14)  # more cups join: thicker and louder
        for j in range(min(n, 6)): place(KN, np.tanh(1.5 * knock) * (1 if j == 0 else .5), h + j * .012, (.35 + .04 * min(n, 14)) * (1 + .1 * (i % 2)), rng.uniform(-.6, .6))
        place(KN, bodhran('low', .5), h, .25 + .02 * min(n, 14))
    for h in plan.get('bells', []):
        place(G['bell'], bell(), h, 1.0, .2)
    target = {'reed': -27, 'fid': -27, 'whis': -29, 'drum': -27, 'bass': -24, 'drone': -31, 'hum': -28, 'timp': -25, 'bell': -26}
    mix = np.zeros((2, L), np.float32)
    for k in list(G):
        r = rms(G[k][:, :int(D * SR)])
        if r > 1e-6: mix += G[k] * np.float32(10 ** (target[k] / 20) / r)
        G[k] = None
    lvl = {'shanty': -6, 'tavern': -6, 'sea': -8, 'warm': -8, 'sorrow': -8, 'tension': -7, 'battle': -5, 'dark': -8, 'anthem': -6, 'silence': -60}
    curve = np.full(L, 10 ** (-8 / 20), np.float32)
    for t0, t1, mood in plan['sections']:
        curve[int(t0 * SR):int(t1 * SR)] = 10 ** (lvl[mood] / 20)
    mix *= uniform_filter1d(curve, int(1.2 * SR), mode='nearest')
    mix = reverb(mix, 2.2, 0.28)
    mix = np.tanh(mix * 1.3) / 1.3
    mix = mix[:, :int(D * SR)]
    fade = int(2 * SR); mix[:, -fade:] *= np.linspace(1, 0, fade)
    for s0, s1 in plan.get('silences', []):
        a, b = int(s0 * SR), int(s1 * SR); ramp = int(0.3 * SR)
        mix[:, max(0, a - ramp):a] *= np.linspace(1, 0, min(ramp, a))
        mix[:, a:b] = 0.0
        mix[:, b:b + ramp] *= np.linspace(0, 1, len(mix[0, b:b + ramp]))
    if plan.get('knocks'):
        pk = np.abs(KN).max()
        if pk > 0: mix += reverb(KN * np.float32(.3 / pk), 1.2, .18)[:, :mix.shape[1]]
    return mix

if __name__ == '__main__':
    write(sys.argv[2], render(json.load(open(sys.argv[1]))))
    print('ok')
