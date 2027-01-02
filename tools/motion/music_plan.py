"""Turn a phrase-anchored music spec into score plans and render them.

  music_plan.py <ep_dir> <score_module> [sections...]
Spec <ep>/music/spec.json: {sec: {"seed": n, "moods": [[phrase|seconds, mood], ...],
  "hits": [phrase|s], "bells": [phrase|s], "silences": [[phrase|s, dur], ...]}}
A phrase resolves to the time its first character is spoken (from motion/align/<sec>.js).
Writes <ep>/music/plans.json and <ep>/music/<sec>.wav.
"""
import importlib, json, os, subprocess, sys
ep, mod = sys.argv[1], sys.argv[2]; only = sys.argv[3:]
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
score = importlib.import_module(mod)
spec = json.load(open(os.path.join(ep, 'music/spec.json')))
pp = os.path.join(ep, 'music/plans.json'); plans = json.load(open(pp)) if os.path.exists(pp) else {}

def align(sec):
    js = os.path.join(ep, 'motion/align', sec + '.js')
    out = subprocess.run(['node', '-e', f"global.window={{}};require({json.dumps(os.path.abspath(js))});console.log(JSON.stringify({{text:window.AL.text,s:window.AL.s,dur:window.AL.dur}}))"], capture_output=True, text=True, check=True).stdout
    return json.loads(out)

for sec, sp in spec.items():
    if only and sec not in only: continue
    al = align(sec)
    def T(x):
        if isinstance(x, (int, float)): return float(x)
        i = al['text'].find(x)
        if i < 0 or al['text'].find(x, i + 1) >= 0: raise SystemExit(f'{sec}: phrase not unique/found: {x!r}')
        return round(float(al['s'][i]), 2)
    D = round(al['dur'] + 1.0, 2); ms = [(T(a), m) for a, m in sp['moods']]
    secs = [[t, ms[i + 1][0] if i + 1 < len(ms) else D, m] for i, (t, m) in enumerate(ms)]
    plan = {'duration': D, 'seed': sp.get('seed', 1), 'sections': secs, 'hits': [T(h) for h in sp.get('hits', [])],
            'bells': [T(h) for h in sp.get('bells', [])], 'knocks': [T(h) if not isinstance(h, list) else T(h[0]) + h[1] for h in sp.get('knocks', [])], 'silences': [[T(a), T(a) + d] for a, d in sp.get('silences', [])]}
    plans[sec] = plan
    score.write(os.path.join(ep, 'music', sec + '.wav'), score.render(plan)); print(sec, secs)
json.dump(plans, open(pp, 'w'), indent=1)
