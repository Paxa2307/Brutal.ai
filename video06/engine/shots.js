// Video 06 — «Вы живёте в прошлом». Times are on the cut voice timeline;
// finalize() snaps every cut to the 8th-note grid of the 125 BPM score and
// auto-splits long image shots with a punch-in cut on the beat.
const BEAT_S = 0.48, GRID = BEAT_S / 2, END = 69.3;
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const CLOCK = (o = {}) => I('v7_01_bust_clock', { h: 1050, enter: 'none', ...o });
const FLY = (o = {}) => I('v7_04_fly', { h: 600, ...o });
const NOSE_HEAD = { type: 'img', src: 'v3_03_nose', x: 540, y: 440, h: 620, enter: 'none' };
const FOOT = { type: 'img', src: 'v7_08_foot', x: 600, y: 1060, h: 600, enter: 'none' };

const RAW = [
  // ---------------- hook (title overlay 2.6 s)
  { s: 0.00, bg: 'black', els: [CLOCK()], z0: 1.0, z1: 1.05 },
  { s: 0.62, bg: 'green', fx: 'flash', els: [CLOCK(), ST('PRAETERITUM', { at: 0.1, y: 1180, size: 84 })], shake: [0.1], nosplit: true },
  { s: 1.33, bg: 'black', fx: 'glitch', els: [I('v7_02_bust_back', { h: 1050 })] },
  { s: 2.17, bg: 'paper', fx: 'flash', formulas: false, els: [I('14_eye', { h: 520 })], nosplit: true },
  { s: 2.65, bg: 'black', fx: 'whip', els: [I('v7_09_stopwatch', { h: 900, drot: -6 })], nosplit: true },
  { s: 3.47, bg: 'black', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], nosplit: true, z0: 1, z1: 1.15 },
  // ---------------- delay
  { s: 4.26, bg: 'black', fx: 'whip', els: [{ type: 'rays', y: 820 }, I('v7_03_eye_section', { h: 620 })] },
  { s: 5.50, bg: 'green', fx: 'zoom', els: [I('v7_03_eye_section', { h: 1400, x: 820, y: 820, enter: 'none' })], nosplit: true },
  { s: 6.68, bg: 'black', fx: 'glitch', els: [I('11_brain', { h: 680, pulse: true })] },
  { s: 7.82, bg: 'black', fx: 'cut', els: [I('v7_09_stopwatch', { h: 1000, alpha: 0.22, enter: 'none' }), { type: 'num', from: 0, to: 0.1, fmt: v => v.toFixed(1).replace('.', ','), y: 780, size: 330, dur: 0.7, sub: 'СЕКУНДЫ' }], nosplit: true, shake: [0.7] },
  { s: 9.42, bg: 'black', fx: 'whip', els: [I('v5_13_neurons', { h: 640, pulse: true })] },
  { s: 10.87, bg: 'black', fx: 'cut', els: [{ type: 'lag', y: 760 }], nosplit: true },
  { s: 12.50, bg: 'green', fx: 'flash', els: [CLOCK(), ST('SEMPER', { at: 0.1, y: 1180, size: 110 })], shake: [0.1], nosplit: true },
  // ---------------- fly vs you
  { s: 13.09, bg: 'black', fx: 'whip', els: [FLY({ enter: 'fly', from: 800 }), ST('MUSCA', { at: 0.5, y: 1150 })], shake: [0.5], nosplit: true },
  { s: 13.89, bg: 'green', fx: 'zoom', els: [I('v7_05_fly_eye', { h: 900, enter: 'none', z0: 1.0, z1: 1.15 })], nosplit: true },
  { s: 14.30, bg: 'black', fx: 'cut', els: [{ type: 'bars', y: 760, rows: [{ label: 'ВЫ', v1: 60, max: 250, at: 0.9, dur: 0.6, suffix: '' }] }], nosplit: true },
  { s: 16.92, bg: 'black', fx: 'glitch', els: [{ type: 'bars', y: 760, rows: [{ label: 'ВЫ', v0: 60, v1: 60, max: 250, at: 0, dim: true, suffix: '' }, { label: 'МУХА', v1: 250, max: 250, at: 0.6, dur: 0.9, suffix: '' }] }], nosplit: true, shake: [1.5] },
  { s: 19.04, bg: 'paper', fx: 'flash', formulas: false, els: [I('v7_06_slipper', { h: 1000 })] },
  { s: 20.79, bg: 'black', fx: 'cut', els: [I('v7_06_slipper', { h: 1500, x: 470, y: 900, enter: 'none', z0: 1.0, z1: 1.04 }), ST('LENTE', { at: 0.5, y: 1180, size: 110 })], nosplit: true },
  { s: 22.19, bg: 'green', fx: 'glitch', els: [I('v7_05_fly_eye', { h: 900, enter: 'none' }), { type: 'vf', x: 540, y: 820, w: 760, h: 760, at: 0.1, glow: true }], nosplit: true },
  { s: 23.91, bg: 'black', fx: 'whip', els: [I('v7_07_fly_takeoff', { h: 640, enter: 'none', mx: -260, my: -380 })], nosplit: true },
  { s: 25.14, bg: 'paper', fx: 'flash', formulas: false, els: [I('v7_06_slipper', { h: 1000, enter: 'none' }), ST('MISS', { at: 0.05, size: 130 })], shake: [0.05], nosplit: true },
  // ---------------- why so slow
  { s: 25.68, bg: 'black', fx: 'glitch', els: [T('ПОЧЕМУ?', { size: 170, y: 760, enter: 'slam', hlLine: 0 })], nosplit: true, z0: 1, z1: 1.12 },
  { s: 27.18, bg: 'black', fx: 'whip', els: [I('v7_09_stopwatch', { h: 900, pulse: true }), ST('ЖДЁТ', { at: 0.5, y: 1170, size: 120 })], shake: [0.5], nosplit: true },
  { s: 28.20, bg: 'black', fx: 'cut', els: [I('v7_08_foot', { h: 1100, x: 560, y: 820, enter: 'none' }), { type: 'signal', paths: [{ pts: [[330, 1300], [600, 900], [700, 300], [700, -200]], at: 0.2, dur: 1.4 }] }], nosplit: true },
  { s: 30.20, bg: 'green', fx: 'cut', els: [I('v3_03_nose', { h: 1000, enter: 'none' }), { type: 'signal', paths: [{ pts: [[120, 960], [330, 700], [520, 520]], at: 0.2, dur: 0.35 }] }], nosplit: true },
  { s: 30.88, bg: 'black', fx: 'glitch', els: [NOSE_HEAD, FOOT, { type: 'signal', paths: [{ pts: [[300, 390], [470, 330], [650, 280]], at: 0.5, dur: 0.25 }, { pts: [[440, 1340], [630, 1110], [690, 860], [720, 640], [650, 280]], at: 0.5, dur: 1.6 }], merge: { x: 650, y: 280, at: 2.1 } }], nosplit: true },
  { s: 34.15, bg: 'black', fx: 'whip', els: [I('11_brain', { h: 680, enter: 'none' }), I('v7_09_stopwatch', { h: 360, x: 820, y: 1080, enter: 'pop', at: 0.4 })] },
  { s: 36.67, bg: 'green', fx: 'cut', els: [I('v4_20_film_reel', { h: 900 })], nosplit: true },
  { s: 37.73, bg: 'black', fx: 'glitch', els: [I('v4_20_film_reel', { h: 1600, x: 300, y: 900, enter: 'none' })], nosplit: true },
  { s: 38.42, bg: 'black', fx: 'cut', els: [I('v7_09_stopwatch', { h: 900 })], nosplit: true },
  { s: 39.72, bg: 'green', fx: 'flash', els: [{ type: 'lag', y: 760 }, ST('MORA', { at: 0.1, y: 1180, size: 120 })], shake: [0.1], nosplit: true },
  // ---------------- TENSE
  { s: 40.54, bg: 'black', fx: 'cut', formulas: false, els: [FLY({ h: 900, enter: 'focus' })], z0: 1.0, z1: 1.08, nosplit: true },
  { s: 41.66, bg: 'black', fx: 'glitch', formulas: false, els: [I('v7_06_slipper', { h: 1000, enter: 'none', alpha: 0.8 }), ST('VICTUS', { at: 0.1, y: 1180 })], shake: [0.1], nosplit: true },
  // ---------------- STOP: total silence
  { s: 42.24, nosnap: true, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [I('01_head', { h: 1000, enter: 'none', alpha: 0.9 })], z0: 1.0, z1: 1.14, nosplit: true },
  // ---------------- DROP
  { s: 44.04, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v5_13_neurons', { h: 640, pulse: true })], shake: [0.02], nosplit: true },
  { s: 45.78, bg: 'black', fx: 'glitch', els: [I('14_eye', { h: 520 }), ST('НЕТ', { at: 0.5, size: 150, y: 1150 })], shake: [0.5], nosplit: true },
  { s: 46.96, bg: 'black', fx: 'whip', els: [I('v7_10_crystal_ball', { h: 900 })], nosplit: true },
  { s: 47.47, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v7_10_crystal_ball', { h: 900, enter: 'none', pulse: true }), ST('PRAEVISIO', { at: 0.1, y: 1180, size: 90 })], shake: [0.1], nosplit: true },
  // ---------------- the illusion (no zoom, no pulse, no formulas)
  { s: 48.32, nosnap: true, bg: 'black', fx: 'cut', formulas: false, els: [{ type: 'flashlag', y: 760 }], z0: 1, z1: 1, nosplit: true },
  { s: 52.73, nosnap: true, bg: 'black', fx: 'cut', formulas: false, els: [{ type: 'flashlag', y: 760, proof: true }], z0: 1, z1: 1, nosplit: true },
  { s: 54.01, nosnap: true, bg: 'black', fx: 'cut', formulas: false, els: [{ type: 'flashlag', y: 760 }], z0: 1, z1: 1, nosplit: true },
  // ---------------- prediction in real life
  { s: 55.67, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v7_10_crystal_ball', { h: 900, enter: 'none' })], shake: [0.02], nosplit: true },
  { s: 57.53, bg: 'paper', fx: 'flash', formulas: false, els: [I('v7_11_cricket', { h: 700, enter: 'focus', frame: true, rot: -2 })] },
  { s: 59.86, bg: 'black', fx: 'zoom', els: [I('v7_11_cricket', { h: 1700, x: 760, y: 400, enter: 'none' })], nosplit: true },
  { s: 61.20, bg: 'green', fx: 'glitch', els: [I('14_eye', { h: 520, enter: 'none' })], nosplit: true },
  { s: 61.88, bg: 'black', fx: 'cut', els: [I('v7_11_cricket', { h: 1700, x: 760, y: 400, enter: 'none' }), { type: 'circle', x: 410, y: 1050, rx: 140, ry: 110, at: 0.25 }], nosplit: true },
  { s: 63.61, bg: 'paper', fx: 'flash', formulas: false, els: [I('v7_12_hand_catch', { h: 640 })] },
  { s: 65.15, bg: 'black', fx: 'zoom', els: [I('v7_12_hand_catch', { h: 1300, x: 380, y: 980, enter: 'none' })], nosplit: true },
  // ---------------- finale
  { s: 66.12, bg: 'black', fx: 'whip', els: [FLY({ h: 640 })], nosplit: true },
  { s: 67.48, bg: 'paper', fx: 'flash', formulas: false, els: [{ type: 'rays', y: 820 }, I('v7_13_statue_ahead', { h: 1050, enter: 'focus' })], nosplit: true },
  { s: 68.40, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v7_13_statue_ahead', { h: 1050, enter: 'none' }), ST('FUTURUM', { at: 0.1, y: 1190 })], shake: [0.1], nosplit: true, z0: 1.0, z1: 1.05 },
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
const PULSE_DEF = [[0, 40.32], [44.04, 48.24], [55.68, END]];
const TITLE_DEF = { until: 2.6, y: 300, lines: [['ВЫ ЖИВЁТЕ', false, 92], ['В ПРОШЛОМ', true, 150]] };
