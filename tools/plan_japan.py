"""Build the music plan for episode 01 (feudal Japan) from shots.json.

Each cue is (shot_id, mood): the mood starts where that shot starts.
'silence' cues make the music drop out under a key line and come back at the next cue.
Taiko hits land on every chapter card and at the start of each battle.
"""
import json, sys

EP = 'scripts/01-feudal-japan'
CUES = [
    ('cold_open_00', 'dark'),
    ('ch01_00', 'calm'), ('ch01_33', 'tension'), ('ch01_36', 'sorrow'),
    ('ch02_00', 'tension'), ('ch02_05', 'sorrow'), ('ch02_13', 'tension'),
    ('ch03_00', 'tension'), ('ch03_08', 'battle'), ('ch03_19', 'sorrow'),
    ('ch04_00', 'dark'), ('ch04_20', 'sorrow'),
    ('ch05_00', 'tension'), ('ch05_13', 'sorrow'), ('ch05_17', 'silence'), ('ch05_19', 'sorrow'),
    ('ch05_26', 'battle'), ('ch05_29', 'tension'),
    ('ch06_00', 'dark'), ('ch06_12', 'tension'), ('ch06_23', 'sorrow'), ('ch06_28', 'dark'),
    ('ch07_00', 'calm'), ('ch07_13', 'sorrow'), ('ch07_20', 'calm'),
    ('ch08_00', 'calm'), ('ch08_06', 'tension'), ('ch08_12', 'silence'), ('ch08_13', 'dark'),
    ('ch08_16', 'sorrow'),
    ('ch09_00', 'dark'), ('ch09_13', 'tension'), ('ch09_26', 'sorrow'),
    ('ch10_00', 'tension'), ('ch10_06', 'battle'), ('ch10_11', 'dark'), ('ch10_17', 'calm'),
    ('ch10_22', 'silence'), ('ch10_23', 'calm'), ('ch10_35', 'sorrow'), ('ch10_36', 'silence'),
    ('outro_00', 'calm'),
]

def main(out):
    shots = {s['id']: s for s in json.load(open(f'{EP}/shots.json'))}
    end = max(s['end'] for s in shots.values())
    starts = [(round(shots[i]['start'], 2), m) for i, m in CUES]
    sections, silences = [], []
    for k, (t0, m) in enumerate(starts):
        t1 = starts[k + 1][0] if k + 1 < len(starts) else end
        if m == 'silence':
            t0 = max(0, t0 - 0.3)
            silences.append([t0, t1])
        sections.append([t0, t1, m])
    hits = [round(s['start'], 2) for s in shots.values() if s['kind'] == 'card']
    hits += [t for t, m in starts if m == 'battle']
    plan = {'duration': round(end + 1.0, 2), 'seed': 7, 'sections': sections,
            'silences': silences, 'hits': sorted(hits)}
    json.dump(plan, open(out, 'w'), indent=1)
    print(len(sections), 'sections,', len(silences), 'silences,', len(hits), 'hits, duration', plan['duration'])

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else f'{EP}/music/plan.json')
