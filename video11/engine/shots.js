// Video 11 — «Сердце не билось часами» (Анна Багенхольм).
// Cuts sit on word onsets of the final (cut) voiceover; long image-only shots get an
// automatic punch-in split so the cut rate stays high.
const END = 89.3;
const SPLITTABLE = new Set(['img', 'rays']);
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });
const N = (o) => ({ type: 'num', y: 800, size: 300, dur: 0.7, ...o });
const DEG1 = v => v.toFixed(1).replace('.', ',');
const ECG = (o) => ({ type: 'ecg', y: 860, beats: [], period: 0.6, speed: 560, ...o });

const RAW = [
  // ---------------- hook: frozen statue + title on frame 0
  { s: 0.00, bg: 'black', formulas: false, els: [I('v13_01_statue_frozen', { h: 1000, y: 990, enter: 'none' })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 0.34, bg: 'black', fx: 'glitch', els: [I('v13_02_heart_ice', { h: 920, y: 980, enter: 'none' })], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 1.10, bg: 'black', fx: 'cut', formulas: false, els: [ECG({ y: 960, speed: 900 }), ST('MORS', { at: 0.47, y: 1250 })], shake: [0.47], nosplit: true },
  { s: 2.53, bg: 'black', fx: 'flash', els: [I('v13_17_doctor', { h: 1000, y: 860, enter: 'focus' })], nosplit: true },
  { s: 4.03, bg: 'green', fx: 'gflash', els: [I('v13_17_doctor', { h: 1000, y: 860, enter: 'none' }), ST('MEDICUS', { at: 0.05, y: 1250 })], shake: [0.05], nosplit: true },
  // ---------------- who she was
  { s: 4.71, bg: 'black', fx: 'glitch', els: [T('НЕ ВЕРИТЕ?', { size: 140, enter: 'slam', hlLine: 0 })], nosplit: true },
  { s: 5.56, bg: 'black', fx: 'cut', els: [{ type: 'year', val: '1999', roman: 'MCMXCIX', roll: 0.5 }], nosplit: true },
  { s: 7.28, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v13_03_mountains', { x: 1100, y: 960 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 8.01, bg: 'black', fx: 'flash', els: [I('v13_04_skier', { h: 620, y: 600, enter: 'fly' }), T('АННА\nБАГЕНХОЛЬМ', { size: 92, y: 1110, at: 0.2, hlLine: 1 })], nosplit: true },
  { s: 9.06, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 29, dur: 0.5, sub: 'ЛЕТ', size: 360, color: '#ffffff' })], nosplit: true },
  { s: 10.05, bg: 'black', fx: 'cut', els: [I('v13_04_skier', { h: 760, y: 820, x: 600, enter: 'none', mx: -80 })], z0: 1.05, z1: 1.12, nosplit: true },
  { s: 10.91, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v13_03_mountains', { x: 1500, y: 1000, h: 2100, mx: -200 })], z0: 1.0, z1: 1.08, nosplit: true },
  // ---------------- the fall
  { s: 12.00, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v13_05_ice_hole', { x: 200, y: 960 })], shake: [0.05], z0: 1.12, z1: 1.0, nosplit: true },
  { s: 13.91, bg: 'black', fx: 'glitch', formulas: false, els: [FULL('v13_06_under_ice', { x: 440, y: 960 })], shake: [0.05], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 14.66, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v13_05_ice_hole', { x: 160, y: 900, h: 2400 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 16.20, bg: 'black', fx: 'glitch', formulas: false, els: [FULL('v13_05_ice_hole', { x: 160, y: 900, h: 2400 }), ST('FRUSTRA', { at: 0.3, y: 1220 })], shake: [0.3], z0: 1.08, z1: 1.14, nosplit: true },
  { s: 17.30, bg: 'black', fx: 'blur', formulas: false, els: [FULL('v13_06_under_ice', { x: 900, y: 1100, h: 2200, my: -80 })], z0: 1.0, z1: 1.12, nosplit: true },
  { s: 18.40, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v13_06_under_ice', { x: 440, y: 900, h: 2600 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 19.50, bg: 'black', fx: 'cut', els: [FULL('v13_06_under_ice', { x: 440, y: 960, alpha: 0.25 }), N({ from: 0, to: 40, dur: 0.8, sub: 'МИНУТ', size: 340 })], nosplit: true },
  { s: 21.01, bg: 'black', fx: 'cut', formulas: false, els: [ECG({ beats: [[0, 0.95]], period: 0.33 })], nosplit: true },
  // ---------------- pulled out
  { s: 23.01, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v13_07_rescuers', { x: 1222, y: 960 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 23.81, bg: 'black', fx: 'cut', els: [FULL('v13_07_rescuers', { x: 369, y: 960, alpha: 0.3 }), N({ from: 0, to: 80, dur: 0.6, sub: 'МИНУТ ПОДО ЛЬДОМ', size: 320 })], shake: [0.6], nosplit: true },
  { s: 24.71, bg: 'black', fx: 'glitch', formulas: false, els: [ECG({ speed: 900, label: 'НЕТ ПУЛЬСА' })], nosplit: true },
  { s: 25.91, bg: 'black', fx: 'cut', els: [I('v13_01_statue_frozen', { h: 1000 })], nosplit: true },
  { s: 26.92, bg: 'black', fx: 'whip', els: [I('v13_08_thermometer', { h: 1100, x: 170, y: 800, enter: 'drop' }), N({ x: 640, from: 36.6, to: 13.7, dur: 1.4, at: 0.15, fmt: DEG1, suffix: '°C', size: 210, sub: 'ТЕМПЕРАТУРА ТЕЛА' })], shake: [0.91, 1.55], nosplit: true },
  { s: 30.07, bg: 'paper', fx: 'flash', els: [I('v13_01_statue_frozen', { h: 1050, enter: 'none' }), ST('MORTUUS', { at: 1.14, y: 1250 })], shake: [1.14], z0: 1.0, z1: 1.08, nosplit: true },
  // ---------------- the wood frog
  { s: 31.90, bg: 'black', fx: 'whip', els: [I('v13_09_frog_frozen', { h: 600, y: 740 }), T('ЛЕСНАЯ ЛЯГУШКА', { size: 76, y: 1160, serif: false, at: 0.2, sub: 'АЛЯСКА', subSize: 42 })], nosplit: true },
  { s: 33.51, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 65, suffix: '%', dur: 0.8, sub: 'ВОДЫ В ТЕЛЕ — ЛЁД', size: 340, color: '#ffffff' })], nosplit: true },
  { s: 35.13, bg: 'black', fx: 'glitch', els: [I('v13_02_heart_ice', { h: 1000 })], nosplit: true },
  { s: 36.43, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v13_18_sunrise', { x: 540, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 37.98, bg: 'black', fx: 'flash', els: [{ type: 'rays', y: 800, color: 'rgba(59,224,106,0.35)' }, I('v13_10_frog_jump', { h: 640, y: 780, enter: 'fly', from: -700 })], shake: [0.05], nosplit: true },
  { s: 38.69, bg: 'black', fx: 'cut', els: [I('v13_01_statue_frozen', { h: 950 })], nosplit: true },
  { s: 39.92, bg: 'black', fx: 'whip', els: [I('v13_08_thermometer', { h: 1100, x: 170, y: 800, enter: 'drop' }), N({ x: 640, from: 36.6, to: 28, dur: 0.6, at: 0.3, fmt: v => String(Math.round(v)), suffix: '°C', size: 250 })], shake: [0.9], nosplit: true },
  { s: 41.42, bg: 'black', fx: 'glitch', formulas: false, els: [ECG({ beats: [[0, 1.7]], irregular: true, period: 0.45 })], shake: [0.3, 0.95], nosplit: true },
  // ---------------- the mechanism
  { s: 43.06, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v13_03_mountains', { x: 300, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 44.56, bg: 'black', fx: 'cut', els: [I('v13_17_doctor', { h: 1000 }), ST('NEMO', { at: 0.7, y: 1250 })], shake: [0.7], nosplit: true },
  { s: 46.26, bg: 'black', fx: 'blur', formulas: false, els: [FULL('v13_06_under_ice', { x: 200, y: 1000, h: 2100 })], z0: 1.0, z1: 1.1 },
  { s: 48.58, bg: 'black', fx: 'glitch', els: [I('v13_11_brain_frost', { h: 620 })], nosplit: true },
  { s: 50.16, bg: 'black', fx: 'cut', els: [I('v13_02_heart_ice', { h: 900 })], nosplit: true },
  { s: 51.40, bg: 'green', fx: 'gflash', els: [I('v13_11_brain_frost', { h: 640, pulse: true }), ST('FRIGUS', { at: 0.6, y: 1200 })], shake: [0.6], nosplit: true },
  { s: 53.69, bg: 'black', fx: 'cut', els: [T('НУЖНО КИСЛОРОДА', { size: 64, y: 540, serif: false, enter: 'blur' }), { type: 'bars', y: 760, rows: [{ label: 'МОЗГ ПРИ 37°C', v1: 100, at: 0.2, dur: 0.5, dim: true }, { label: 'МОЗГ ПРИ 14°C', v1: 25, at: 1.0, dur: 0.6 }] }], nosplit: true },
  // ---------------- the rescue
  { s: 56.32, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v13_12_helicopter', { x: 640, y: 960, mx: -150 })], shake: [0.05], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 57.05, bg: 'black', fx: 'glitch', els: [T('ТРОМСЁ', { size: 170, bands: true, enter: 'slam', sub: 'УНИВЕРСИТЕТСКАЯ БОЛЬНИЦА', subSize: 40 })], nosplit: true },
  { s: 58.16, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v13_13_bypass', { x: 131, y: 960 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 58.89, bg: 'black', fx: 'cut', els: [I('v13_02_heart_ice', { h: 1000, pulse: true })], shake: [0.0, 0.45, 0.9], nosplit: true },
  { s: 60.02, bg: 'black', fx: 'whip', formulas: false, els: [FULL('v13_13_bypass', { x: 1393, y: 960, mx: 120 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 61.42, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v13_13_bypass', { x: 700, y: 900, h: 2500 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 62.11, bg: 'black', fx: 'flash', els: [I('v13_08_thermometer', { h: 1100, x: 170, y: 800, enter: 'none' }), N({ x: 640, from: 13.7, to: 36.6, dur: 2.1, at: 0.1, fmt: DEG1, suffix: '°C', size: 210 })], nosplit: true },
  // ---------------- on paper she was dead
  { s: 64.35, bg: 'paper', fx: 'flash', els: [I('v13_01_statue_frozen', { h: 1050, enter: 'none' }), ST('MORTUA', { at: 1.3, y: 1250 })], shake: [1.3], nosplit: true },
  // ---------------- STOP: total silence
  { s: 66.44, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [I('v13_01_statue_frozen', { h: 1100, alpha: 0.55, enter: 'none' })], z0: 1.0, z1: 1.1, nosplit: true },
  // ---------------- DROP
  { s: 68.02, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v13_17_doctor', { h: 1050 })], shake: [0.02], nosplit: true },
  { s: 69.36, bg: 'black', fx: 'glitch', els: [T('НИКТО НЕ МЁРТВ,\nПОКА НЕ СОГРЕТ\nИ МЁРТВ', { size: 96, hlLine: 2, bands: true, enter: 'slam', y: 800 })], shake: [1.7], nosplit: true },
  { s: 72.02, bg: 'black', fx: 'cut', formulas: false, els: [ECG({ beats: [[0.88, 5]], period: 0.55 }), ST('VITA', { at: 0.92, y: 1250 })], shake: [0.92], nosplit: true },
  { s: 73.68, bg: 'green', fx: 'gflash', els: [N({ from: 0, to: 10, dur: 0.4, sub: 'ДНЕЙ', size: 360, color: '#ffffff' })], nosplit: true },
  { s: 74.67, bg: 'black', fx: 'blur', els: [I('v13_16_eyes_open', { h: 1100, enter: 'focus' })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 75.35, bg: 'black', fx: 'cut', els: [I('v13_15_hands', { h: 640 })], z0: 1.0, z1: 1.08 },
  { s: 77.58, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v13_18_sunrise', { x: 300, y: 960, mx: 200 })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 79.68, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v13_17_doctor', { h: 1050 }), ST('MEDICUS', { at: 0.1, y: 1250 })], shake: [0.1], nosplit: true },
  // ---------------- final thought
  { s: 80.41, bg: 'black', fx: 'cut', els: [I('v13_01_statue_frozen', { h: 1000, alpha: 0.85 })], z0: 1.0, z1: 1.1 },
  { s: 82.67, bg: 'black', fx: 'flash', els: [{ type: 'rays', y: 820, color: 'rgba(59,224,106,0.35)' }, I('v13_16_eyes_open', { h: 1100, enter: 'none' })], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 83.73, bg: 'black', fx: 'glitch', els: [T('КОНЕЦ —', { size: 200, enter: 'slam' })], nosplit: true },
  { s: 84.55, bg: 'black', fx: 'cut', els: [I('v13_02_heart_ice', { h: 1000 }), ST('NON', { at: 0.2, y: 1250, size: 120 })], shake: [0.2], nosplit: true },
  { s: 86.23, bg: 'green', fx: 'gflash', els: [T('КОНЕЦ —', { size: 200, enter: 'slam' })], nosplit: true },
  { s: 87.12, bg: 'black', fx: 'cut', els: [I('v13_15_hands', { h: 640 })], nosplit: true },
  { s: 88.15, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v13_17_doctor', { h: 1050, enter: 'none' }), ST('PUGNA', { at: 0.05, y: 1250, size: 120 })], shake: [0.05], z0: 1.0, z1: 1.04, nosplit: true },
];

// Re-time shots if the voiceover is ever regenerated (word-anchored map; identity when TIMEMAP is unset).
function RT(t) {
  if (typeof TIMEMAP === 'undefined' || !TIMEMAP) return t;
  const M = TIMEMAP;
  if (t <= M[0][0]) return t - M[0][0] + M[0][1];
  for (let i = 1; i < M.length; i++) if (t <= M[i][0]) { const [a0, b0] = M[i - 1], [a1, b1] = M[i]; return b0 + (t - a0) * (b1 - b0) / (a1 - a0); }
  const L = M[M.length - 1]; return t - L[0] + L[1];
}
function retime(raw) {
  for (const sh of raw) {
    const s0 = sh.s, s1 = RT(s0);
    const rel = v => +(RT(s0 + v) - s1).toFixed(3);
    for (const k of ['shake', 'flashAt', 'glitchAt']) if (sh[k]) sh[k] = sh[k].map(rel);
    sh.els = sh.els.map(e => { const o = { ...e }; for (const k of ['at', 'out', 'until', 'hlAt', 'fadeAt']) if (o[k] !== undefined && o[k] > 0) o[k] = rel(o[k]); return o; });
    sh.s = +s1.toFixed(3);
  }
  return raw;
}
function finalize(raw) {
  raw = retime(raw);
  const out = [];
  raw.forEach((sh, i) => {
    const nx = i + 1 < raw.length ? raw[i + 1].s : END;
    out.push(sh);
    const d = nx - sh.s;
    if (d > 1.6 && !sh.quiet && sh.els.every(e => SPLITTABLE.has(e.type))) {   // image-only shots: punch-in split
      const z1 = sh.z1 ?? 1.06;
      const flip = { black: 'green', green: 'black', paper: 'black' }[sh.bg || 'black'];
      out.push({
        ...sh, s: +(sh.s + d * 0.55).toFixed(3), fx: 'cut', bg: flip, formulas: true, z0: z1 * 1.12, z1: z1 * 1.18,
        shake: [], flashAt: [], glitchAt: [], split: true,
        els: sh.els.map(e => ({ ...e, enter: 'none', at: 0, static: true, tint: undefined, out: undefined, mx: 0, my: 0 })),
      });
    }
  });
  return out;
}
const SHOTS_DEF = finalize(RAW);
// beat-zoom only where the score has drums; phase restarts at each music section start
const PULSE_DEF = [[4.75, 12.04], [12.04, 13.95], [31.94, 38.73], [43.10, 56.36], [56.36, 64.39], [68.02, 80.45], [83.77, END]];
const TITLE_DEF = { until: 2.5, y: 300, lines: [['СЕРДЦЕ НЕ БИЛОСЬ', false, 110], ['ЧАСАМИ', true, 150]] };
