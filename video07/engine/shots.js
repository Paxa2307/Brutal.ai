// Video 07 — «Однажды ваших предков осталось 1 280». Times are on the cut voice timeline;
// finalize() snaps every cut to the 8th-note grid of the 125 BPM score and
// auto-splits long image shots with a punch-in cut on the beat.
const BEAT_S = 0.48, GRID = BEAT_S / 2, END = 71.4;
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const SC = (src, o = {}) => I(src, { h: 640, enter: 'focus', frame: true, ...o });          // scene card
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });                       // scene full-bleed
const TORCH = (o = {}) => I('v8_14_statue_torch', { h: 1150, ...o });

const RAW = [
  // ---------------- hook: title + counter 100 000 -> 1 280 on frame 0
  { s: 0.00, bg: 'black', formulas: false, els: [FULL('v8_01_huddle', { alpha: 0.55 }), { type: 'num', from: 100000, to: 1280, at: -0.1, dur: 1.8, y: 900, size: 230 }], z0: 1.0, z1: 1.06, nosplit: true },
  { s: 0.89, nosnap: true, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v8_04_glacier', { alpha: 0.5, x: 700 }), { type: 'num', from: 100000, to: 1280, at: -0.99, dur: 1.8, y: 900, size: 230 }], z0: 1.06, z1: 1.12, nosplit: true },
  { s: 1.44, nosnap: true, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v8_05_drought', { alpha: 0.5, x: 420 }), { type: 'num', from: 100000, to: 1280, at: -1.54, dur: 1.8, y: 900, size: 230 }], z0: 1.0, z1: 1.05, nosplit: true },
  { s: 1.97, bg: 'black', fx: 'glitch', els: [I('v8_07_mother_child', { h: 1100 })] },
  { s: 3.01, bg: 'black', fx: 'cut', els: [I('v8_12_skull_ash', { h: 620 }), ST('EXTINCTIO', { at: 0.25, y: 1150, size: 90 })], shake: [0.25], nosplit: true },
  { s: 3.98, bg: 'black', fx: 'whip', els: [I('v2_16_earth', { h: 760, alpha: 0.16, enter: 'none', drot: 8 }), { type: 'num', from: 0, to: 1280, at: 0.5, dur: 1.0, y: 820, size: 280 }], nosplit: true, shake: [1.5] },
  { s: 7.15, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_02_theater', { rot: -2 })] },
  { s: 8.84, bg: 'black', fx: 'zoom', els: [FULL('v8_02_theater', { y: 900 })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 9.88, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], nosplit: true, z0: 1, z1: 1.15 },
  // ---------------- the study
  { s: 10.77, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '2023', roman: 'MMXXIII', roll: 0.5 }], nosplit: true },
  { s: 12.27, bg: 'black', fx: 'blur', els: [I('v2_10_dna', { h: 1150, alpha: 0.2, enter: 'none' }), T('SCIENCE', { size: 150, bands: true, sub: 'HU ET AL. · 2023', subSize: 40 })], nosplit: true },
  { s: 13.38, bg: 'green', fx: 'whip', els: [I('v2_10_dna', { h: 1150, drot: 8, pulse: true })], nosplit: true },
  { s: 14.76, bg: 'black', fx: 'cut', els: [I('v2_10_dna', { h: 1150, alpha: 0.18, enter: 'none' }), { type: 'num', from: 0, to: 3000, y: 800, size: 260, dur: 0.8, sub: 'ГЕНОМОВ' }], nosplit: true },
  { s: 16.51, bg: 'paper', fx: 'flash', formulas: false, els: [I('v8_06_footprints', { h: 900 })], nosplit: true },
  { s: 17.30, bg: 'black', fx: 'glitch', els: [I('v8_06_footprints', { h: 900, enter: 'none' }), ST('CATASTROPHA', { at: 0.2, y: 1180, size: 80 })], shake: [0.2], nosplit: true },
  { s: 18.01, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '900 000', sub: 'ЛЕТ НАЗАД', size: 170, roll: 0.6 }], nosplit: true },
  // ---------------- gorillas vs your ancestors
  { s: 19.76, bg: 'black', fx: 'whip', els: [I('v8_03_gorilla', { h: 950, enter: 'fly', from: 800 }), ST('GORILLA', { at: 1.7, y: 1170 })], shake: [1.7] },
  { s: 22.35, bg: 'green', fx: 'gflash', els: [I('v8_03_gorilla', { h: 950, enter: 'none' }), { type: 'vf', x: 540, y: 820, w: 820, h: 960, at: 0.1, glow: true }, ST('ПОД ОХРАНОЙ', { at: 1.2, y: 1180, size: 80 })], nosplit: true },
  { s: 24.54, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v8_15_lone_walker', { x: 520, y: 900 }), ST('NEMO', { at: 1.24, size: 150, y: 1150 })], z0: 1.0, z1: 1.08, shake: [1.24], nosplit: true },
  // ---------------- what happened
  { s: 26.28, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], nosplit: true, z0: 1, z1: 1.15 },
  { s: 27.19, bg: 'black', fx: 'flash', els: [I('v2_16_earth', { h: 760, drot: -10 })], nosplit: true },
  { s: 28.48, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_04_glacier', { rot: 2 })], nosplit: true },
  { s: 29.73, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_05_drought', { rot: -2 })], nosplit: true },
  { s: 30.83, bg: 'black', fx: 'glitch', els: [I('v8_12_skull_ash', { h: 620 })], nosplit: true },
  { s: 32.21, bg: 'black', fx: 'cut', formulas: false, els: [{ type: 'people', n: 100, cols: 10, size: 70, y: 800, stag: 0.006, hl: [44], hlAt: 1.84, fadeAt: 1.84 }, { type: 'circle', x: 500, y: 748, rx: 72, ry: 86, at: 2.0 }], nosplit: true },
  { s: 34.63, bg: 'black', fx: 'whip', els: [I('v5_07_hourglass', { h: 1150 })], nosplit: true },
  { s: 36.83, bg: 'green', fx: 'gflash', els: [I('v5_07_hourglass', { h: 1150, alpha: 0.2, enter: 'none' }), { type: 'num', from: 0, to: 117000, y: 800, size: 240, dur: 0.9, sub: 'ЛЕТ' }], nosplit: true, shake: [0.9] },
  { s: 38.31, bg: 'paper', fx: 'flash', formulas: false, els: [I('v8_11_tablet', { h: 640 }), ST('×20', { at: 0.2, size: 160, y: 1150 })], shake: [0.2], nosplit: true },
  // ---------------- TENSE
  { s: 40.95, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v8_15_lone_walker', { x: 520, y: 900, enter: 'focus' })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 42.40, bg: 'black', fx: 'glitch', formulas: false, els: [FULL('v8_15_lone_walker', { x: 520, y: 900, alpha: 0.8 }), ST('NULLA SPES', { at: 0.15, size: 100, y: 1150 })], shake: [0.15], nosplit: true },
  // ---------------- STOP: total silence, voice only
  { s: 43.56, nosnap: true, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [FULL('v8_01_huddle', { alpha: 0.85 })], z0: 1.0, z1: 1.12, nosplit: true },
  // ---------------- DROP
  { s: 44.88, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, TORCH({ enter: 'none' }), ST('INVICTI', { at: 0.35, y: 1200 })], shake: [0.02, 0.35], nosplit: true },
  { s: 45.85, bg: 'black', fx: 'glitch', els: [T('КАК?', { size: 200, y: 760, enter: 'slam', hlLine: 0 })], nosplit: true, z0: 1, z1: 1.12 },
  { s: 46.88, bg: 'black', fx: 'zoom', els: [FULL('v8_01_huddle', { y: 760 })], z0: 1.2, z1: 1.35, nosplit: true },
  { s: 48.30, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v8_08_torch', { h: 1150 }), ST('IGNIS', { at: 0.1, y: 1200, size: 120 })], shake: [0.1], nosplit: true },
  { s: 48.98, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_09_hearth', { rot: -2 })] },
  { s: 50.64, bg: 'black', fx: 'zoom', els: [FULL('v8_09_hearth', { x: 520, y: 900 })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 52.02, bg: 'black', fx: 'cut', formulas: false, els: [{ type: 'people', n: 40, cols: 8, size: 92, y: 800, stag: 0.01, hl: Array.from({ length: 40 }, (_, i) => i), hlAt: 0.2, hlStag: 0.035 }], nosplit: true },
  // ---------------- BR2: the chain
  { s: 54.02, bg: 'black', fx: 'blur', els: [I('01_head', { h: 1000, enter: 'focus' })], nosplit: true },
  { s: 54.76, bg: 'black', fx: 'cut', els: [I('v8_10_chain', { h: 640 })] },
  { s: 56.77, bg: 'paper', fx: 'flash', formulas: false, els: [I('v8_07_mother_child', { h: 1100 })] },
  { s: 58.18, bg: 'black', fx: 'zoom', els: [I('v8_10_chain', { h: 1300, enter: 'none' }), { type: 'circle', x: 540, y: 820, rx: 230, ry: 170, at: 0.3 }], nosplit: true },
  { s: 59.64, bg: 'black', fx: 'glitch', els: [I('v8_16_hands', { h: 700 })], nosplit: true },
  // ---------------- 8 billion
  { s: 60.26, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_13_crowd', { h: 660, rot: -2 })], shake: [0.02], nosplit: true },
  { s: 61.16, bg: 'black', fx: 'cut', els: [FULL('v8_13_crowd', { alpha: 0.3 }), { type: 'num', from: 1280, to: 8000000000, y: 820, size: 120, dur: 0.8, sub: 'ЧЕЛОВЕК', bands: false }], nosplit: true },
  { s: 61.94, bg: 'black', fx: 'glitch', els: [FULL('v8_01_huddle', { alpha: 0.4 }), { type: 'num', from: 1280, to: 1280, at: 0.9, dur: 0.1, y: 820, size: 280 }], nosplit: true },
  { s: 64.68, bg: 'paper', fx: 'flash', formulas: false, els: [I('v8_07_mother_child', { h: 1100, enter: 'none' })], nosplit: true },
  { s: 65.77, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v8_15_lone_walker', { x: 520, y: 900 })], z0: 1.0, z1: 1.1, nosplit: true },
  { s: 68.28, bg: 'black', fx: 'blur', els: [I('01_head', { h: 1000, enter: 'focus' })], nosplit: true },
  { s: 69.19, bg: 'paper', fx: 'flash', formulas: false, els: [{ type: 'rays', y: 820 }, TORCH({ enter: 'focus' })], nosplit: true },
  { s: 70.50, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, TORCH({ enter: 'none' }), ST('INVICTUS', { at: 0.1, y: 1200 })], shake: [0.1], nosplit: true, z0: 1.0, z1: 1.05 },
];

const SPLITTABLE = new Set(['img', 'stamp', 'vf', 'rays']);
function finalize(raw) {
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
const PULSE_DEF = [[0, 40.80], [44.88, 53.88], [60.24, END]];
const TITLE_DEF = { until: 2.0, y: 300, lines: [['ВАС НЕ ДОЛЖНО', false, 92], ['БЫЛО БЫТЬ', true, 150]] };
