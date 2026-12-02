// Video 08 — «Самое опасное животное — вы» (гиганты).
// finalize() snaps every cut to the 8th-note grid of the 125 BPM score and
// auto-splits long image shots with a punch-in cut on the beat.
const BEAT_S = 0.5, GRID = BEAT_S / 2, END = 84.4;
const I = (src, o = {}) => ({ type: 'img', src, x: 540, y: 820, h: 900, enter: 'pop', ...o });
const ST = (str, o = {}) => ({ type: 'stamp', str, at: 0.15, size: 96, ...o });
const T = (str, o = {}) => ({ type: 'text', str, serif: true, size: 120, y: 760, enter: 'blur', ...o });
const SC = (src, o = {}) => I(src, { h: 640, enter: 'focus', frame: true, ...o });
const FULL = (src, o = {}) => I(src, { h: 1920, enter: 'none', ...o });
const CAVE = (o = {}) => I('v2_05_caveman', { h: 1150, enter: 'none', ...o });
const NET = (at, o = {}) => ST('НЕТ', { at, size: 150, y: 1180, ...o });

const RAW = [
  // ---------------- hook
  { s: 0.00, bg: 'black', formulas: false, els: [CAVE({ h: 1050, y: 960 })], z0: 1.0, z1: 1.04 },
  { s: 0.68, bg: 'green', fx: 'gflash', els: [I('v9_06_sabertooth', { h: 600, y: 900, enter: 'none' })], shake: [0] },
  { s: 1.16, bg: 'black', fx: 'flash', els: [CAVE({ h: 1050, y: 960 }), ST('PRAEDATOR', { at: 0.1, y: 1180 })], shake: [0.1], nosplit: true },
  { s: 1.69, bg: 'black', fx: 'glitch', els: [I('v2_16_earth', { h: 760, drot: 8 })] },
  { s: 3.51, bg: 'black', fx: 'whip', els: [I('v9_18_dino_skull', { h: 640, enter: 'fly', from: 800 })], shake: [0.47] },
  { s: 4.31, bg: 'black', fx: 'cut', els: [I('v9_18_dino_skull', { h: 640, enter: 'none' }), { type: 'strike', x0: 140, y0: 1060, x1: 940, y1: 560, at: 0.25 }], shake: [0.25], nosplit: true },
  { s: 5.07, bg: 'green', fx: 'glitch', els: [T('?', { size: 520, y: 700, enter: 'slam', hlLine: 0 })], z0: 1, z1: 1.15, nosplit: true },
  // ---------------- the giants
  { s: 5.72, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v9_08_mammoth_hunt', { rot: -2 })] },
  { s: 7.00, bg: 'black', fx: 'zoom', els: [FULL('v9_08_mammoth_hunt', { x: -420, y: 900 })], nosplit: true },
  { s: 7.75, bg: 'black', fx: 'whip', els: [I('v9_01_mammoth', { h: 640, enter: 'fly', from: 900 })], shake: [0] },
  { s: 8.26, bg: 'black', fx: 'cut', els: [I('v9_01_mammoth', { h: 640, enter: 'none', alpha: 0.22 }), { type: 'num', from: 0, to: 6, y: 800, size: 360, dur: 0.5, sub: 'ТОНН' }], nosplit: true, shake: [0.5] },
  { s: 9.24, bg: 'green', fx: 'gflash', els: [I('v9_02_ground_sloth', { h: 1250, y: 840 })], shake: [0] },
  { s: 10.78, bg: 'black', fx: 'whip', els: [I('v9_03_glyptodon', { h: 560, enter: 'fly', from: -900 })], shake: [0] },
  { s: 12.41, bg: 'paper', fx: 'flash', formulas: false, els: [I('v9_04_kangaroo', { h: 1250, y: 840 })], shake: [0] },
  { s: 13.72, bg: 'black', fx: 'cut', els: [CAVE({ enter: 'focus' })], nosplit: true },
  { s: 14.26, bg: 'black', fx: 'glitch', els: [I('v9_06_sabertooth', { h: 1500, x: 1400, y: 1150, enter: 'none' }), NET(0.32)], shake: [0.32], nosplit: true },
  { s: 15.11, bg: 'black', fx: 'glitch', els: [I('v9_02_ground_sloth', { h: 2600, x: 1060, y: 950, enter: 'none' }), NET(0.06)], shake: [0.06], nosplit: true },
  { s: 15.74, bg: 'black', fx: 'glitch', els: [I('v9_03_glyptodon', { h: 1600, x: 420, y: 1060, enter: 'none' }), NET(0.08)], shake: [0.08], nosplit: true },
  // ---------------- Australia, America, New Zealand
  { s: 16.27, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '50 000', sub: 'ЛЕТ НАЗАД', size: 180, roll: 0.5 }], nosplit: true },
  { s: 17.51, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v9_07_arrival_australia', { y: 960 })], z0: 1, z1: 1.08, nosplit: true },
  { s: 19.12, bg: 'black', fx: 'whip', els: [I('v9_04_kangaroo', { h: 1250, y: 840 })] },
  { s: 21.34, bg: 'green', fx: 'flash', els: [I('v9_04_kangaroo', { h: 1250, y: 840, enter: 'none', out: 0.3 }), ST('EXTINCTUS', { at: 0.35, y: 1180, size: 90 })], shake: [0.35], nosplit: true },
  { s: 21.97, bg: 'black', fx: 'cut', formulas: false, els: [FULL('v9_08_mammoth_hunt', { x: 1300, y: 900 })], z0: 1, z1: 1.08, nosplit: true },
  { s: 23.51, bg: 'black', fx: 'glitch', els: [I('v9_11_mammoth_skeleton', { h: 640 })], shake: [0.5] },
  { s: 24.83, bg: 'black', fx: 'cut', els: [I('v9_02_ground_sloth', { h: 1250, y: 840, enter: 'none', out: 0.6 })], nosplit: true },
  { s: 25.95, bg: 'green', fx: 'glitch', els: [I('v9_06_sabertooth', { h: 640 }), ST('EXTINCTUS', { at: 0.5, y: 1150, size: 90 })], shake: [0.5], nosplit: true },
  { s: 26.97, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '1300', roman: 'MCCC', roll: 0.5 }], nosplit: true },
  { s: 28.29, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v9_09_canoe_nz', { rot: 2 })] },
  { s: 30.06, bg: 'black', fx: 'whip', els: [I('v9_05_moa', { h: 1300, y: 860 })], shake: [0.52] },
  { s: 31.46, bg: 'black', fx: 'cut', els: [I('v9_05_moa', { h: 1300, y: 860, enter: 'none', alpha: 0.22 }), { type: 'num', from: 0, to: 4, y: 800, size: 360, dur: 0.5, at: 0.5, sub: 'МЕТРА' }], nosplit: true },
  { s: 33.12, bg: 'black', fx: 'cut', els: [I('v5_07_hourglass', { h: 1150, alpha: 0.22, enter: 'none' }), { type: 'num', from: 0, to: 200, y: 800, size: 330, dur: 0.7, at: 0.8, sub: 'ЛЕТ' }], nosplit: true },
  { s: 34.37, bg: 'green', fx: 'glitch', els: [I('v9_05_moa', { h: 1300, y: 860, enter: 'none', out: 0.5 }), ST('0', { at: 0.57, size: 220 })], shake: [0.57], nosplit: true },
  // ---------------- why
  { s: 35.46, bg: 'black', fx: 'glitch', els: [T('КАК?', { size: 200, y: 760, enter: 'slam', hlLine: 0 })], z0: 1, z1: 1.12, nosplit: true },
  { s: 35.92, bg: 'black', fx: 'blur', els: [I('v9_12_naive_eye', { h: 900, z0: 1, z1: 1.25 })] },
  { s: 37.93, bg: 'paper', fx: 'flash', formulas: false, els: [I('v9_01_mammoth', { h: 640 })] },
  { s: 39.32, bg: 'black', fx: 'cut', els: [I('v9_10_mammoth_calf', { h: 660 })] },
  { s: 40.38, bg: 'black', fx: 'zoom', els: [I('v9_10_mammoth_calf', { h: 1500, x: 855, y: 595, enter: 'none' }), { type: 'circle', x: 540, y: 820, rx: 270, ry: 310, at: 0.25 }], nosplit: true },
  { s: 42.05, bg: 'black', fx: 'glitch', els: [I('v9_10_mammoth_calf', { h: 660, y: 1180, alpha: 0.25, enter: 'none' }), { type: 'bars', y: 700, rows: [{ label: 'РОЖДАЕТСЯ', v1: 60, at: 0.1, dur: 0.6, nonum: true, dim: true }, { label: 'УБИТО', v1: 72, at: 1.0, dur: 0.6, nonum: true }] }], nosplit: true },
  { s: 44.30, bg: 'black', fx: 'cut', els: [I('v9_11_mammoth_skeleton', { h: 660, y: 1180, alpha: 0.25, enter: 'none' }), { type: 'bars', y: 760, rows: [{ label: 'ВИД', v0: 100, v1: 0, at: 0.3, dur: 1.3, nonum: true }] }], nosplit: true, shake: [1.6] },
  { s: 45.97, bg: 'black', fx: 'whip', els: [T('СПОР', { size: 190, y: 720, enter: 'slam', hlLine: 0, sub: 'КЛИМАТ ИЛИ ЧЕЛОВЕК?', subSize: 46 })], nosplit: true },
  { s: 47.57, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v8_04_glacier', { rot: -2 })], nosplit: true },
  { s: 48.54, bg: 'black', fx: 'cut', els: [I('v2_16_earth', { h: 760, drot: -10 })] },
  { s: 49.75, bg: 'black', fx: 'glitch', els: [CAVE()], nosplit: true },
  { s: 50.72, bg: 'black', fx: 'glitch', els: [I('v9_11_mammoth_skeleton', { h: 640 }), ST('EXTINCTUS', { at: 0.3, y: 1150, size: 90 })], shake: [0.3], nosplit: true },
  // ---------------- TENSE
  { s: 51.68, bg: 'black', fx: 'cut', formulas: false, els: [CAVE({ enter: 'focus' })], z0: 1, z1: 1.1, nosplit: true },
  { s: 53.24, bg: 'black', fx: 'glitch', formulas: false, els: [CAVE({ h: 2000, y: 1300 }), ST('PRAEDATOR', { at: 0.1, y: 1150 })], shake: [0.1], nosplit: true },
  // ---------------- STOP
  { s: 55.22, nosnap: true, bg: 'black', fx: 'cut', formulas: false, quiet: true, els: [I('v9_12_naive_eye', { h: 900, enter: 'none', alpha: 0.85 })], z0: 1, z1: 1.15, nosplit: true },
  // ---------------- DROP: the same power saves
  { s: 56.52, nosnap: true, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v9_17_statue_globe', { h: 1000, enter: 'none' })], shake: [0.02], nosplit: true },
  { s: 57.70, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v9_17_statue_globe', { h: 1000, enter: 'none' }), ST('SALVATOR', { at: 0.1, y: 1180 })], shake: [0.1], nosplit: true },
  { s: 58.27, bg: 'black', fx: 'glitch', els: [{ type: 'year', val: '1950', sub: 'БРАЗИЛИЯ', subSize: 56, size: 220, roll: 0.5 }], nosplit: true },
  { s: 59.78, bg: 'black', fx: 'whip', els: [I('v9_13_humpback', { h: 700 })], nosplit: true },
  { s: 60.45, bg: 'black', fx: 'cut', els: [I('v9_13_humpback', { h: 700, enter: 'none', alpha: 0.22 }), { type: 'num', from: 0, to: 450, y: 800, size: 330, dur: 0.6, sub: 'КИТОВ' }], nosplit: true },
  { s: 62.16, bg: 'black', fx: 'cut', els: [I('v9_13_humpback', { h: 700, enter: 'none' }), ST('ЗАПРЕТ', { at: 0.6, size: 130 })], shake: [0.6], nosplit: true },
  { s: 63.80, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v9_14_whale_calf', { h: 700, enter: 'none', alpha: 0.22 }), { type: 'num', from: 450, to: 25000, y: 800, size: 280, dur: 0.9, at: 0.6, sub: 'КИТОВ' }], shake: [1.5], nosplit: true },
  { s: 65.53, bg: 'paper', fx: 'flash', formulas: false, els: [SC('v9_15_bison_skulls', { rot: -2 })], nosplit: true },
  { s: 66.75, bg: 'black', fx: 'cut', els: [FULL('v9_15_bison_skulls', { alpha: 0.3 }), T('< 1 000', { size: 220, y: 760, hlLine: 0, at: 0.45, enter: 'slam' })], nosplit: true },
  { s: 68.22, bg: 'black', fx: 'flash', formulas: false, els: [FULL('v9_16_bison_herd', { x: 700, y: 900 })], z0: 1.0, z1: 1.1, shake: [0.57], nosplit: true },
  // ---------------- finale
  { s: 69.92, bg: 'black', fx: 'cut', els: [I('v9_11_mammoth_skeleton', { h: 640 })], nosplit: true },
  { s: 70.69, bg: 'black', fx: 'glitch', els: [I('v9_11_mammoth_skeleton', { h: 640, enter: 'none' }), NET(0.05, { y: 1150 })], shake: [0.05], nosplit: true },
  { s: 71.21, bg: 'paper', fx: 'flash', formulas: false, els: [I('v9_14_whale_calf', { h: 700 })], nosplit: true },
  { s: 72.14, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v9_14_whale_calf', { h: 700, enter: 'none' }), ST('VITA', { at: 0.1, y: 1150, size: 130 })], shake: [0.1], nosplit: true },
  { s: 72.83, bg: 'black', fx: 'blur', els: [CAVE({ enter: 'focus' })], nosplit: true },
  { s: 74.92, bg: 'paper', fx: 'flash', formulas: false, els: [{ type: 'rays', y: 820 }, I('v9_17_statue_globe', { h: 1000, enter: 'focus' })], nosplit: true },
  { s: 76.06, bg: 'green', fx: 'flash', els: [{ type: 'rays', y: 820 }, I('v9_17_statue_globe', { h: 1000, enter: 'none' }), ST('ARBITER', { at: 0.1, y: 1180 })], shake: [0.1], nosplit: true, z0: 1, z1: 1.04 },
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
const PULSE_DEF = [[5.6, 35.4], [56.52, 69.9]].map(([a, b]) => [RT(a), RT(b)]);
const TITLE_DEF = { until: 2.0, y: 300, lines: [['САМОЕ ОПАСНОЕ', false, 92], ['ЖИВОТНОЕ — ВЫ', true, 140]] };
