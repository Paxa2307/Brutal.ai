"""The pirate score played by sampled acoustic instruments instead of synthesis.

Same arrangement as score_shanty.py (same moods, bars, melodies and mix), but every note is
sent to a General MIDI soundfont (MuseScore General) through fluidsynth, with a human touch:
small timing and velocity differences, strummed chords, legato.
Folk moods (shanty, tavern, battle) keep a tavern band: accordion, violin, recorder, frame drum, pizzicato bass.
The other moods become a small orchestra: string section, solo violin, flute, cello and double bass,
choir, timpani and tubular bells.

Needs: apt-get install fluidsynth musescore-general-soundfont ; pip install mido
Usage: same as score_shanty.py (or via music_plan.py <ep> score_shanty_live ...).
"""
import json, os, subprocess, sys, tempfile
import numpy as np
import mido
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score_shanty as S0
import score_japan as A
import score_japan_b as B
from score_japan import SR, write

SF = next(p for p in ['/usr/share/sounds/sf3/MuseScore_General_Full.sf3', '/usr/share/sounds/sf3/MuseScore_General.sf3',
                      '/usr/share/sounds/sf2/FluidR3_GM.sf2'] if os.path.exists(p))
FOLK = ('shanty', 'tavern', 'battle')
hr = np.random.default_rng(7)

class Ev:
    def __init__(self, kind, notes, dur, vel, **kw): self.kind, self.notes, self.dur, self.vel, self.kw = kind, notes, dur, vel, kw

S0.reed = lambda notes, dur, vel=.8, att=.06: Ev('reed', list(notes), dur, vel, att=att)
S0.fiddle = lambda m, dur, vel=.8, slide=0.0: Ev('fid', [m], dur, vel)
S0.whistle = lambda m, dur, vel=.8: Ev('whis', [m], dur, vel)
S0.bodhran = lambda kind='low', vel=1.0: Ev('drum', [41 if kind == 'low' else 45], .4, vel * (1 if kind == 'low' else .7))
S0.bowed_bass = lambda m, dur, vel=.8: Ev('bass', [m], dur, vel)
S0.hum = lambda notes, dur, vowel='o': Ev('hum', list(notes), dur, .7, vowel=vowel)
S0.bell = lambda vel=1.0: Ev('bell', [62], 4.0, vel)
A.drone = lambda m, dur, dark=False: Ev('drone', [m, m + 7], dur, .55)
B.timpani = lambda big=True: Ev('timp', [38], 2.5, .9)

PEND, STATE = [], {'plan': None, 'done': False}
_place0 = S0.place
def place(arr, x, t, gain=1.0, pan=0.0):
    if isinstance(x, Ev): PEND.append((arr, x, t, gain, pan)); return
    _place0(arr, x, t, gain, pan)
S0.place = place

def mood_at(t):
    for t0, t1, m in STATE['plan']['sections']:
        if t0 <= t < t1: return m
    return 'sea'

def voices(ev, t):
    """-> list of (program, notes, vel, dur, drums, strum) for one musical event."""
    m = mood_at(t); folk = m in FOLK; k = ev.kind
    if k == 'reed':
        if folk: return [(21, ev.notes, ev.vel, ev.dur * .95, False, .012)]
        return [(48, ev.notes, ev.vel * .9, ev.dur * 1.02, False, .02)]
    if k == 'fid': return [(40, ev.notes, ev.vel, ev.dur * .98, False, 0)]
    if k == 'whis': return [(74 if folk else 73, ev.notes, ev.vel, ev.dur * .95, False, 0)]
    if k == 'drum': return [(0, ev.notes, ev.vel, .3, True, 0)]
    if k == 'bass':
        if m in ('shanty', 'tavern'): return [(45, ev.notes, ev.vel, min(ev.dur, .5), False, 0)]
        if m == 'battle': return [(42, ev.notes, ev.vel, ev.dur, False, 0), (43, ev.notes, ev.vel * .8, ev.dur, False, 0)]
        return [(43, ev.notes, ev.vel * .9, ev.dur, False, 0), (42, [n + 12 for n in ev.notes], ev.vel * .7, ev.dur, False, 0)]
    if k == 'hum': return [(53 if ev.kw.get('vowel') == 'o' else 52, ev.notes, ev.vel, ev.dur, False, .03)]
    if k == 'drone': return [(49, ev.notes, ev.vel, ev.dur, False, 0)]
    if k == 'timp': return [(47, ev.notes, ev.vel, ev.dur, False, 0)]
    if k == 'bell': return [(14, ev.notes, ev.vel, ev.dur, False, 0)]
    return []

def synth(events, prog, drums, L):
    """Render [(t, note, vel01, dur)] through fluidsynth -> stereo float32 array of length L."""
    mf = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mf.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo', tempo=500000)); ch = 9 if drums else 0  # 1 tick = 1/960 s
    if not drums: tr.append(mido.Message('program_change', channel=ch, program=prog))
    tr.append(mido.Message('control_change', channel=ch, control=91, value=0)); tr.append(mido.Message('control_change', channel=ch, control=93, value=0))
    msgs = []
    for t, n, v, d in events:
        vel = int(np.clip(round(127 * min(1.0, v) ** .7 + hr.normal(0, 5)), 12, 127))
        msgs.append((t, 1, n, vel)); msgs.append((t + max(.05, d), 0, n, 0))
    msgs.sort(key=lambda x: (x[0], x[1]))
    last = 0
    for t, on, n, vel in msgs:
        tk = max(0, int(round(t * 960))); tr.append(mido.Message('note_on' if on else 'note_off', channel=ch, note=int(n), velocity=vel, time=tk - last)); last = tk
    with tempfile.TemporaryDirectory() as td:
        mid, wav = os.path.join(td, 'a.mid'), os.path.join(td, 'a.wav'); mf.save(mid)
        subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '0.7', '-r', str(SR), '-F', wav, SF, mid], check=True, capture_output=True)
        from scipy.io import wavfile
        sr, a = wavfile.read(wav)
    a = (a.astype(np.float32) / (32768.0 if a.dtype == np.int16 else 1.0)).T
    if a.ndim == 1: a = np.stack([a, a])
    out = np.zeros((2, L), np.float32); n = min(L, a.shape[1]); out[:, :n] = a[:, :n]
    return out

def flush():
    if STATE['done']: return
    STATE['done'] = True
    groups = {}
    for arr, ev, t, gain, pan in PEND:
        for prog, notes, vel, dur, drums, strum in voices(ev, t):
            key = (id(arr), prog, drums, round(pan, 2)); g = groups.setdefault(key, (arr, pan, []))
            t0 = t + hr.normal(0, .007) + (hr.uniform(0, .015) if ev.kind in ('drum', 'bass') else 0)
            for i, n in enumerate(sorted(notes)):
                g[2].append((max(0.0, t0 + i * strum * hr.uniform(.6, 1.2)), n, vel * gain * hr.uniform(.92, 1.05), dur * hr.uniform(.96, 1.03)))
    for (aid, prog, drums, _), (arr, pan, evs) in groups.items():
        a = synth(evs, prog, drums, arr.shape[1])
        m = a.mean(0); th = (pan + 1) * np.pi / 4
        arr[0] += (a[0] * .5 + m * .5) * np.float32(np.cos(th) * 1.414); arr[1] += (a[1] * .5 + m * .5) * np.float32(np.sin(th) * 1.414)
    PEND.clear()

_rms0 = S0.rms
def rms(x):
    flush(); return _rms0(x)
S0.rms = rms

def render(plan):
    PEND.clear(); STATE.update(plan=plan, done=False)
    return S0.render(plan)

if __name__ == '__main__':
    write(sys.argv[2], render(json.load(open(sys.argv[1]))))
    print('ok')
