// Video 09 — «Это кошка приручила вас».
// finalize() snaps every cut to the 8th-note grid of the 125 BPM score and
// auto-splits long image shots with a punch-in cut on the beat.
const BEAT_S = 0.6, GRID = BEAT_S / 2, END = 68.4;
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const SC = (src, o = {}) => I(src, { h: 680, enter: 'focus', frame: true, ...o });
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });
const STATUE = (o = {}) => I('v11_01_cat_statue', { h: 1150, enter: 'none', ...o });
const EYES = (o = {}) => I('v11_02_cat_eyes', { h: 1000, enter: 'none', ...o });

const RAW = [
  // ---------------- hook
  { s: 0.00, bg: 'black', formulas: false, els: [STATUE({ y: 1010, h: 940 })], z0: 1.0, z1: 1.04 },
  { s: 0.82, bg: 'green', fx: 'gflash', els: [I('v11_10_cat_hand', { h: 1000, enter: 'none' })], nosplit: true },
  { s: 2.15, bg: 'black', fx: 'glitch', els: [EYES({ y: 860 })], z0: 1.0, z1: 1.15, nosplit: true },
  { s: 3.38, bg: 'green', fx: 'flash', els: [EYES({ h: 1600, y: 900 }), ST('DOMINA', { at: 0.1, y: 1250 })], shake: [0.1], nosplit: true },
  { s: 3.95, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], z0: 1, z1: 1.15, nosplit: true },
  // ---------------- dogs were bred
  { s: 4.72, bg: 'black', fx: 'whip', els: [I('v2_02_wolf', { h: 600, enter: 'fly', from: -800 }), ST('LUPUS', { at: 0.6, y: 1150 })], shake: [0.6], nosplit: true },
  { s: 5.84, bg: 'black', fx: 'cut', els: [I('v2_10_dna', { h: 1000, alpha: 0.2, enter: 'none' }), { type: 'num', from: 0, to: 15000, y: 800, size: 250, dur: 0.8, sub: 'ЛЕТ ОТБОРА' }], nosplit: true },
  { s: 6.84, bg: 'green', fx: 'glitch', els: [I('v2_10_dna', { h: 1150, drot: 10, pulse: true })] },
  { s: 8.29, bg: 'paper', fx: 'flash', formulas: false, els: [I('v2_02_wolf', { h: 560 })], nosplit: true },
  { s: 9.29, bg: 'black', fx: 'cut', els: [I('v11_03_chihuahua', { h: 420, y: 900 })], nosplit: true },
  { s: 10.18, bg: 'black', fx: 'cut', els: [I('v11_04_great_dane', { h: 1050, enter: 'drop' })], shake: [0.3], nosplit: true },
  { s: 10.70, bg: 'black', fx: 'blur', els: [STATUE({ enter: 'focus' })], nosplit: true },
  { s: 11.81, bg: 'green', fx: 'flash', els: [STATUE(), ST('NEMO', { at: 0.1, y: 1250, size: 130 })], shake: [0.1], nosplit: true },
  // ---------------- cats came by themselves
  { s: 12.64, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '10 000', sub: 'ЛЕТ НАЗАД', size: 190, roll: 0.5 }], nosplit: true },
  { s: 14.10, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v11_11_granary', { rot: -2 })] },
  { s: 15.71, bg: 'black', fx: 'whip', els: [I('v11_06_mouse_grain', { h: 640 })], nosplit: true },
  { s: 17.03, bg: 'black', fx: 'zoom', els: [FULL('v11_11_granary', { h: 1700, x: 820, y: 800 })], nosplit: true },
  { s: 17.76, bg: 'black', fx: 'whip', els: [I('v11_05_wildcat', { h: 640, enter: 'fly', from: 900 })], nosplit: true },
  { s: 18.80, bg: 'green', fx: 'flash', els: [I('v11_05_wildcat', { h: 640, enter: 'none' }), ST('SPONTE', { at: 0.1, y: 1150 })], shake: [0.1], nosplit: true },
  { s: 19.40, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '9 500', sub: 'ЛЕТ НАЗАД · КИПР', size: 200, subSize: 50, roll: 0.5 }], nosplit: true },
  { s: 21.59, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v11_12_burial', { h: 760, rot: 2 })] },
  { s: 22.70, bg: 'black', fx: 'zoom', formulas: false, els: [I('v11_12_burial', { h: 2600, x: 300, y: 560, enter: 'none' }), { type: 'circle', x: 560, y: 860, rx: 230, ry: 300, at: 0.4 }], nosplit: true },
  // ---------------- genes: still wild
  { s: 23.66, bg: 'black', fx: 'whip', els: [I('v2_10_dna', { h: 1150, drot: -10, pulse: true })], nosplit: true },
  { s: 24.48, bg: 'black', fx: 'cut', els: [I('v11_09_cat_bowl', { h: 560, y: 470 }), I('v11_05_wildcat', { h: 400, y: 1120, at: 0.4 }), T('=', { size: 200, y: 720, serif: false, hlLine: 0, at: 1.3, enter: 'slam' })], nosplit: true },
  { s: 27.21, bg: 'black', fx: 'blur', formulas: false, els: [FULL('v11_13_cat_forest', { x: 540, y: 960 })], z0: 1.0, z1: 1.12, nosplit: true },
  { s: 29.41, bg: 'black', fx: 'glitch', els: [EYES(), ST('LIBERA', { at: 0.62, y: 1250 })], shake: [0.62], nosplit: true },
  { s: 30.52, bg: 'black', fx: 'cut', els: [STATUE({ enter: 'focus' }), { type: 'vf', x: 540, y: 820, w: 560, h: 1200, at: 1.2, glow: true }], nosplit: true },
  // ---------------- meow is for you
  { s: 32.97, bg: 'paper', fx: 'flash', formulas: false, els: [I('v11_07_kittens', { h: 620 })] },
  { s: 34.50, bg: 'black', fx: 'zoom', els: [I('v11_07_kittens', { h: 1700, x: 140, y: 1020, enter: 'none' }), ST('SILENTIUM', { at: 1.6, y: 1150, size: 84 })], shake: [1.6], nosplit: true },
  { s: 36.96, bg: 'black', fx: 'whip', els: [I('v11_08_cat_meow', { h: 1150 })], nosplit: true },
  { s: 37.95, bg: 'green', fx: 'flash', els: [I('v11_08_cat_meow', { h: 1150, enter: 'none' }), ST('TIBI', { at: 0.1, y: 1300, size: 130 })], shake: [0.1], nosplit: true },
  // ---------------- the cry inside the purr
  { s: 38.52, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '2009', roman: 'MMIX', roll: 0.5 }], nosplit: true },
  { s: 39.73, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v11_16_cat_lap', { alpha: 0.35 }), { type: 'wave', y: 820, a0: 20, a1: 90, dur: 2.0 }], nosplit: true },
  { s: 41.81, bg: 'paper', fx: 'flash', formulas: false, els: [I('v11_09_cat_bowl', { h: 1050 })] },
  { s: 42.84, bg: 'black', fx: 'cut', els: [{ type: 'wave', y: 820, a0: 60, a1: 240, dur: 1.7 }, { type: 'vf', x: 540, y: 820, w: 760, h: 520, at: 0.7, glow: true }], nosplit: true },
  { s: 44.63, bg: 'black', fx: 'glitch', els: [I('v5_04_baby_helpless', { h: 760 })], shake: [1.3], nosplit: true },
  { s: 46.67, bg: 'green', fx: 'gflash', els: [I('v11_09_cat_bowl', { h: 1700, y: 1140, enter: 'none' }), ST('URGENS', { at: 1.0, y: 1300 })], shake: [1.0], nosplit: true },
  { s: 48.77, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v11_14_feeding', { rot: -2 })] },
  { s: 50.26, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], z0: 1, z1: 1.15, nosplit: true },
  // ---------------- TENSE: on paper you are the owner
  { s: 51.78, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v11_14_feeding', { h: 2000, x: 900, y: 1150 })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 53.71, bg: 'black', fx: 'glitch', formulas: false, els: [I('v11_10_cat_hand', { h: 1000, enter: 'none' }), ST('DOMINUS', { at: 0.97, y: 1250 })], shake: [0.97], nosplit: true },
  // ---------------- STOP: total silence
  { s: 56.11, nosnap: true, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [FULL('v11_15_cat_door', { x: 540, y: 960, alpha: 0.95 })], z0: 1.0, z1: 1.12, nosplit: true },
  // ---------------- DROP
  { s: 57.41, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, STATUE()], shake: [0.02], nosplit: true },
  { s: 59.41, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v11_13_cat_forest', { x: 540, y: 960 })], z0: 1.12, z1: 1.0, nosplit: true },
  { s: 61.06, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v11_16_cat_lap', { alpha: 0.3 }), { type: 'num', from: 0, to: 10000, y: 820, size: 260, dur: 1.2, sub: 'ЛЕТ ПОДРЯД' }], nosplit: true },
  { s: 62.49, nosnap: true, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v11_16_cat_lap', { x: 600, y: 960 }), ST('MANSIT', { at: 0.1, y: 1080 })], z0: 1.0, z1: 1.08, shake: [0.1], nosplit: true },
  { s: 63.97, bg: 'paper', fx: 'flash', formulas: false, els: [I('v2_03_dog', { h: 860 })], nosplit: true },
  { s: 65.46, bg: 'black', fx: 'whip', els: [I('v11_05_wildcat', { h: 620, enter: 'fly', from: 900 })], nosplit: true },
  { s: 66.75, bg: 'black', fx: 'blur', els: [I('v11_10_cat_hand', { h: 1000, enter: 'focus' })], nosplit: true },
  { s: 67.51, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v11_10_cat_hand', { h: 1000, enter: 'none' }), ST('ELEGIT', { at: 0.1, y: 1250 })], shake: [0.1], nosplit: true, z0: 1.0, z1: 1.04 },
];

const SPLITTABLE = new Set(['img', 'stamp', 'vf', 'rays']);
// Re-time shots written for the old voiceover onto the new one (word-anchored map).
function RT(t) {
  if (typeof TIMEMAP === 'undefined') return t;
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
  const snap = s => (s === 0 ? 0 : Math.round(s / GRID) * GRID);
  const out = [];
  raw.forEach((sh, i) => {
    const nx = i + 1 < raw.length ? raw[i + 1].s : END;
    out.push(sh);
    const d = nx - sh.s;
    if (d > 1.3 && !sh.nosplit && sh.els.every(e => SPLITTABLE.has(e.type))) {
      const z1 = sh.z1 ?? 1.06;
      const flip = { black: 'green', green: 'black', paper: 'black' }[sh.bg || 'black'];
      out.push({
        ...sh, s: sh.s + d * 0.55, fx: 'cut', bg: flip, formulas: true, z0: z1 * 1.12, z1: z1 * 1.18,
        shake: [], flashAt: [], glitchAt: [], split: true,
        els: sh.els.map(e => ({ ...e, enter: 'none', at: 0, static: true, tint: undefined, out: undefined })),
      });
    }
  });
  let prev = -1;
  for (const sh of out) {
    let s = sh.nosnap ? sh.s : snap(sh.s);
    if (s <= prev) s = prev + GRID;
    sh.s = +s.toFixed(3); prev = sh.s;
  }
  return out;
}
const SHOTS_DEF = finalize(RAW);
const PULSE_DEF = [[4.0, 23.6], [32.9, 51.7], [57.41, END]];
const TITLE_DEF = { until: 2.0, y: 300, lines: [['КОШКА ПРИРУЧИЛА', false, 92], ['ВАС', true, 170]] };
