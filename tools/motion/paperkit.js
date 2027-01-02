// paperkit.js: cut-paper drawing kit for the "Born Into" channel.
// Every shape is a sheet of paper: stable wobbly edge, fibre texture, soft drop shadow.
// Characters are built from parts (head, face, hair, hat, body, limbs) with expressions and poses.
(function (G) {
  'use strict';
  const K = {};
  let ctx = null;
  K.use = c => { ctx = c; };
  K.ctx = () => ctx;

  // ---------- randomness & easing ----------
  K.rng = seed => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  K.ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  K.lerp = (a, b, k) => a + (b - a) * k;
  K.seg = (t, a, b) => K.ease((t - a) / (b - a));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

  // ---------- paper fibre texture (one tile, reused as a pattern) ----------
  let fibre = null;
  function fibrePattern() {
    if (fibre) return fibre;
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const r = K.rng(42);
    for (let i = 0; i < 9000; i++) { const v = r() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${.05 + r() * .06})`; g.fillRect(r() * 256, r() * 256, 1 + r() * 2, 1); }
    g.lineWidth = .8;
    for (let i = 0; i < 160; i++) { const x = r() * 256, y = r() * 256, a = r() * 6.3, l = 4 + r() * 14; g.strokeStyle = `rgba(255,255,255,${.08 + r() * .1})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    fibre = ctx.createPattern(c, 'repeat'); return fibre;
  }

  // ---------- core: a paper piece ----------
  // path(ctx) builds the outline; opt: {shadow:0..1, lift (px), texture:bool, edge:col, alpha}
  const wobbleCache = new Map();
  function wobble(pts, key, amp) {
    // the cache key carries a geometry fingerprint, so two different shapes that share a key never swap outlines
    const m = pts[pts.length >> 1], ck = key + '|' + pts.length + '|' + Math.round(pts[0][0]) + ',' + Math.round(pts[0][1]) + '|' + Math.round(m[0]) + ',' + Math.round(m[1]) + '|' + amp;
    if (wobbleCache.has(ck)) return wobbleCache.get(ck);
    if (wobbleCache.size > 5000) wobbleCache.clear();   // keys are meant for static shapes; animate with transforms
    const r = K.rng(hash(key)); const o = [];
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length];
      const n = Math.max(1, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 26));
      for (let k = 0; k < n; k++) o.push([K.lerp(a[0], b[0], k / n) + (r() - .5) * amp, K.lerp(a[1], b[1], k / n) + (r() - .5) * amp]); }
    wobbleCache.set(ck, o); return o;
  }
  function fillPaper(fill, opt) {
    const lift = opt.lift ?? 5, sh = opt.shadow ?? .32;
    if (sh > 0) { ctx.save(); ctx.shadowColor = `rgba(35,22,10,${sh})`; ctx.shadowBlur = lift * 1.8; ctx.shadowOffsetX = lift * .55; ctx.shadowOffsetY = lift; ctx.fillStyle = fill; ctx.fill(); ctx.restore(); }
    else { ctx.fillStyle = fill; ctx.fill(); }
    if (opt.texture !== false) { ctx.save(); ctx.clip(); ctx.fillStyle = fibrePattern(); ctx.globalCompositeOperation = 'overlay'; ctx.fillRect(-4000, -4000, 8000, 8000); ctx.restore(); }
    if (opt.edge) { ctx.lineWidth = opt.edgeW ?? 1.5; ctx.strokeStyle = opt.edge; ctx.stroke(); }
  }
  K.poly = (pts, fill, opt = {}) => {
    const q = opt.smooth ? pts : wobble(pts, opt.key || pts.map(p => p[0].toFixed(0) + ',' + p[1].toFixed(0)).join(';'), opt.wob ?? 2.4);
    ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); fillPaper(fill, opt);
  };
  K.rect = (x, y, w, h, fill, opt) => K.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, opt);
  K.blob = (pts, fill, opt = {}) => { // smooth closed curve through control points
    ctx.beginPath(); const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let s = m(pts[n - 1], pts[0]); ctx.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
    ctx.closePath(); fillPaper(fill, opt);
  };
  K.ellipse = (x, y, rx, ry, fill, opt = {}) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, opt.rot || 0, 0, Math.PI * 2); fillPaper(fill, opt); };
  K.limb = (x1, y1, x2, y2, w, fill, opt = {}) => { // a paper strip with rounded ends
    const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1);
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(l, -w / 2 * (opt.taper ?? 1)); ctx.arc(l, 0, w / 2 * (opt.taper ?? 1), -Math.PI / 2, Math.PI / 2); ctx.lineTo(0, w / 2); ctx.arc(0, 0, w / 2, Math.PI / 2, Math.PI * 1.5); ctx.closePath();
    fillPaper(fill, opt); ctx.restore();
  };
  K.line = (pts, col, w, opt = {}) => { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha *= opt.alpha ?? 1; ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore(); };
  K.curveLine = (a, c, b, col, w, alpha = 1, blur = 0) => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha *= alpha; if (blur) ctx.filter = `blur(${blur}px)`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]); ctx.stroke(); ctx.restore(); };

  // ---------- colour helpers ----------
  K.shade = (hex, k) => { // k<0 darker, k>0 lighter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  };

  // ---------- expressions ----------
  // brow: inner-end lift (+ sad/worried, - angry), browY: whole brow height, lid: upper lid closure 0..1,
  // low: lower lid squint 0..1, pupil: size, mouth: {kind, open, curve, width, skew}, blush
  K.EXPR = {
    neutral:  { brow: 0,   browY: 0,  lid: .18, low: 0,   pupil: 1,   mouth: { kind: 'line', curve: 0, width: 1 } },
    happy:    { brow: .2,  browY: -4, lid: .1,  low: .35, pupil: 1,   mouth: { kind: 'smile', open: .45, curve: 1, width: 1.15 }, blush: .6 },
    grin:     { brow: .25, browY: -6, lid: .05, low: .45, pupil: 1,   mouth: { kind: 'smile', open: .8, curve: 1, width: 1.3 }, blush: .7 },
    sad:      { brow: .9,  browY: -2, lid: .38, low: 0,   pupil: 1,   mouth: { kind: 'line', curve: -.8, width: .9 } },
    crying:   { brow: 1,   browY: -3, lid: .5,  low: .2,  pupil: 1,   mouth: { kind: 'open', open: .4, curve: -.7, width: .9 }, tears: 1 },
    angry:    { brow: -1,  browY: 6,  lid: .2,  low: .25, pupil: .85, mouth: { kind: 'open', open: .35, curve: -.6, width: 1.1, teeth: 1 } },
    furious:  { brow: -1.2, browY: 8, lid: .1,  low: .3,  pupil: .7,  mouth: { kind: 'open', open: .85, curve: -.5, width: 1.25, teeth: 1 } },
    scared:   { brow: 1.1, browY: -10, lid: 0,  low: 0,   pupil: .6,  mouth: { kind: 'open', open: .6, curve: -.4, width: .8 } },
    shocked:  { brow: .6,  browY: -14, lid: 0,  low: 0,   pupil: .55, mouth: { kind: 'open', open: .9, curve: 0, width: .7 } },
    smug:     { brow: -.2, browY: 0,  lid: .45, low: .15, pupil: 1,   mouth: { kind: 'smirk', curve: .7, width: 1, skew: .6 }, browSkew: 6 },
    cold:     { brow: -.35, browY: 3, lid: .42, low: .2,  pupil: .9,  mouth: { kind: 'line', curve: -.1, width: .9 } },
    worried:  { brow: .8,  browY: -4, lid: .15, low: 0,   pupil: .9,  mouth: { kind: 'line', curve: -.4, width: .85, skew: .3 } },
    shout:    { brow: -.3, browY: -6, lid: 0,   low: .1,  pupil: .9,  mouth: { kind: 'open', open: 1, curve: .1, width: 1 } },
    sly:      { brow: -.4, browY: 2,  lid: .5,  low: .3,  pupil: 1,   mouth: { kind: 'smirk', curve: .5, width: .9, skew: -.7 }, browSkew: -5, look: [.5, .1] },
    tired:    { brow: .4,  browY: 2,  lid: .62, low: .1,  pupil: 1,   mouth: { kind: 'line', curve: -.2, width: .8 } },
    warm:     { brow: .3,  browY: -2, lid: .22, low: .3,  pupil: 1,   mouth: { kind: 'smile', open: 0, curve: .7, width: 1 }, blush: .3 },
  };
  K.mixExpr = (a, b, k) => { // blend two expressions (for animated transitions)
    const A = typeof a === 'string' ? K.EXPR[a] : a, B = typeof b === 'string' ? K.EXPR[b] : b;
    if (k <= 0) return A; if (k >= 1) return B;
    const o = {}; for (const f of ['brow', 'browY', 'lid', 'low', 'pupil', 'blush', 'browSkew', 'tears']) o[f] = K.lerp(A[f] || 0, B[f] || 0, k);
    o.look = [K.lerp((A.look || [0, 0])[0], (B.look || [0, 0])[0], k), K.lerp((A.look || [0, 0])[1], (B.look || [0, 0])[1], k)];
    const ma = A.mouth, mb = B.mouth; o.mouth = k < .5 ? { ...ma } : { ...mb };
    for (const f of ['open', 'curve', 'width', 'skew', 'teeth']) o.mouth[f] = K.lerp(ma[f] || 0, mb[f] || 0, k);
    if (ma.kind !== mb.kind && (ma.kind === 'open' || mb.kind === 'open')) o.mouth.kind = 'open', o.mouth.open = K.lerp(ma.kind === 'open' ? ma.open : 0, mb.kind === 'open' ? mb.open : 0, k);
    return o;
  };

  // ---------- the head ----------
  // ch: character spec; e: expression object; s: {turn:-1..1, tilt rad, blink 0..1, talk 0..1, look:[x,y]}
  K.head = (ch, e, s = {}) => {
    const turn = s.turn || 0, R = ch.headR || 58, jaw = ch.jaw ?? 1, long = ch.long ?? 1;
    const skin = ch.skin, dark = K.shade(skin, -.22), line = K.shade(skin, -.55);
    const fx = turn * R * .42;                                 // features slide toward the turn side
    ctx.save(); ctx.rotate(s.tilt || 0);
    // back hair / bun behind head
    if (ch.hair && ch.hair.back) ch.hair.back(ch, turn);
    // ears (far ear hides when turned)
    const earY = 4;
    if (turn > -.6) K.ellipse(-R * .98 + fx * .25, earY, R * .17, R * .25, dark, { lift: 2 });
    if (turn < .6) K.ellipse(R * .98 + fx * .25, earY, R * .17, R * .25, dark, { lift: 2 });
    // head shape: rounded top, jaw width controls chin
    K.blob([[-R, -R * .2], [-R * .9, -R * 1.05 * long], [0, -R * 1.18 * long], [R * .9, -R * 1.05 * long], [R, -R * .2], [R * .92 * jaw, R * .62 * long], [R * .35 * jaw + fx * .2, R * 1.06 * long], [-R * .35 * jaw + fx * .2, R * 1.06 * long], [-R * .92 * jaw, R * .62 * long]], skin, { lift: 5 });
    // soft cheek shading on the far side
    ctx.save(); ctx.globalAlpha = .18; K.ellipse(-turn * R * .55, R * .35, R * .38, R * .5, dark, { shadow: 0, texture: false }); ctx.restore();
    // age lines
    const age = ch.age || 0;
    if (age > 30) { const a = Math.min(1, (age - 30) / 35); K.curveLine([fx - R * .45, -R * .62], [fx, -R * .7], [fx + R * .45, -R * .62], line, 2.2, .35 * a);
      if (age > 45) K.curveLine([fx - R * .4, -R * .5], [fx, -R * .57], [fx + R * .4, -R * .5], line, 2, .3 * a);
      K.curveLine([fx - R * .62, R * .18], [fx - R * .58, R * .42], [fx - R * .44, R * .56], line, 2.2, .35 * a); K.curveLine([fx + R * .62, R * .18], [fx + R * .58, R * .42], [fx + R * .44, R * .56], line, 2.2, .35 * a); }
    // eyes
    const look = s.look || e.look || [0, 0], ey = -R * .12, ex = R * .36 * (ch.eyeGap ?? 1), er = R * .2 * (ch.eyeSize ?? 1);
    const blink = s.blink || 0;
    for (const side of [-1, 1]) {
      const sq = 1 - Math.abs(turn) * .35 * (side * turn < 0 ? 1.4 : .6);  // perspective squash
      const cx = fx + side * ex * (1 - Math.abs(turn) * .15) + turn * er * .4 * (side === Math.sign(turn) ? -.2 : .2), cy = ey;
      const bl = Math.max(blink, side === 1 ? (s.wink || 0) : 0), lid = Math.min(1, (e.lid || 0) + bl * (1 - (e.lid || 0))), low = e.low || 0;
      // sclera
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, er * sq, er * 1.08, 0, 0, Math.PI * 2);
      ctx.save(); ctx.shadowColor = 'rgba(35,22,10,.25)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2; ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.restore();
      ctx.clip();
      const pr = er * .55 * (e.pupil || 1) * (ch.irisScale ?? 1), px = cx + (look[0] + turn * .5) * er * .5, py = cy + look[1] * er * .45;
      ctx.fillStyle = ch.iris || '#5a3b22'; ctx.beginPath(); ctx.arc(px, py, er * .62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#16100c'; ctx.beginPath(); ctx.arc(px, py, pr * .62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(px - er * .2, py - er * .22, er * .16, 0, Math.PI * 2); ctx.fill();
      // upper lid (skin paper sliding down) and lower lid
      const slant = -(e.brow || 0) * er * .45 * (1 - bl), ly = cy - er * 1.2 + er * 2.2 * lid, li = ly + slant * (lid > .05 || slant > 0 ? 1 : 0), lo = ly - slant * .6;
      const xi = cx - side * er * 1.3, xo = cx + side * er * 1.3;
      ctx.fillStyle = K.shade(skin, -.08); ctx.beginPath(); ctx.moveTo(xi, cy - er * 1.4); ctx.lineTo(xo, cy - er * 1.4); ctx.lineTo(xo, lo); ctx.lineTo(xi, li); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xi, li); ctx.lineTo(xo, lo); ctx.stroke();
      if (low > 0) { ctx.fillStyle = K.shade(skin, -.05); ctx.beginPath(); ctx.ellipse(cx, cy + er * 1.55, er * 1.3, er * (.5 + low * .55), 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
      ctx.strokeStyle = line; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(cx, cy, er * sq, er * 1.08, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      // brows: thick paper strips; inner end lifts for sadness, drops for anger
      const inner = cx - side * er * .05 * 0 + (-side) * er * .9 * sq, outer = cx + side * er * 1.05 * sq;
      const by = cy - er * 1.95 + (e.browY || 0) * er / 20 - (e.browSkew || 0) * side * er / 24;
      const b = e.brow || 0, lift = b * er * (b > 0 ? 1.0 : .6), olift = -b * er * .25;
      const bw = er * .6 * (ch.browW ?? 1), arch = er * (b > .3 ? .15 : .32);
      ctx.save(); ctx.fillStyle = ch.browCol || K.shade(ch.hairCol || '#2a1d14', -.15);
      ctx.shadowColor = 'rgba(35,22,10,.35)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2;
      ctx.beginPath(); ctx.moveTo(inner, by - lift); ctx.quadraticCurveTo((inner + outer) / 2, by - arch - (lift + olift) * .5, outer, by - olift);
      ctx.lineTo(outer + side * 2, by - olift + bw * .45); ctx.quadraticCurveTo((inner + outer) / 2, by - arch - (lift + olift) * .5 + bw, inner, by - lift + bw * 1.05); ctx.closePath(); ctx.fill(); ctx.restore();
      if (e.tears) { ctx.fillStyle = 'rgba(160,200,235,.85)'; const ty = cy + er * 1.2 + ((s.time || 0) * 40 % 40); ctx.beginPath(); ctx.ellipse(cx + side * er * .3, ty, er * .14, er * .22, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    // nose
    const nx = fx * 1.1, ny = R * .2;
    if (ch.nose === 'long') K.blob([[nx - R * .06, -R * .05], [nx + R * .08 + turn * R * .1, ny + R * .02], [nx + turn * R * .12, ny + R * .14], [nx - R * .14, ny + R * .12]], dark, { lift: 3 });
    else if (ch.nose === 'hook') K.blob([[nx - R * .04, -R * .12], [nx + R * .08, -R * .02], [nx + R * .2 + turn * R * .1, ny + R * .08], [nx + R * .04, ny + R * .2], [nx - R * .2, ny + R * .14], [nx - R * .1, ny]], dark, { lift: 3 });
    else K.ellipse(nx + turn * R * .05, ny, R * .13, R * .1, dark, { lift: 3 });
    // cheeks
    if (e.blush || ch.blush) { ctx.save(); ctx.globalAlpha = .35 * Math.max(e.blush || 0, ch.blush || 0); for (const side of [-1, 1]) K.ellipse(fx + side * R * .55, R * .3, R * .16, R * .1, '#d9645a', { shadow: 0, texture: false }); ctx.restore(); }
    // moustache / beard / stubble
    if (ch.stubble) { ctx.save(); ctx.globalAlpha = .18; K.blob([[-R * .75 + fx * .3, R * .4], [fx, R * .5], [R * .75 + fx * .3, R * .4], [R * .4 * jaw + fx * .2, R * 1.04], [-R * .4 * jaw + fx * .2, R * 1.04]], '#3a2a20', { shadow: 0 }); ctx.restore(); }
    // mouth
    const m = e.mouth || {}, talk = s.talk || 0, mw = R * .36 * (m.width || 1), my = R * .55 + (ch.mouthY || 0), mx = fx * 1.05;
    const curve = (m.curve || 0) * R * .14, skew = (m.skew || 0) * R * .1;
    let open = m.kind === 'open' || m.kind === 'smile' && m.open > .05 ? (m.open || 0) : 0;
    open = Math.max(open, talk * .55);
    const lipCol = K.shade(skin, -.45);
    if (open > .04) {
      const oh = R * .32 * open;
      ctx.save(); ctx.beginPath();
      const cyL = my - curve * 1.3 + skew, cyR = my - curve * 1.3 - skew;
      const top = my - oh * (curve < 0 ? .75 : .3) - (curve > 0 ? curve * .2 : 0), bot = my + oh * (curve < 0 ? .75 : 1.35) + (curve > 0 ? curve * .5 : 0);
      ctx.moveTo(mx - mw, cyL); ctx.quadraticCurveTo(mx, top, mx + mw, cyR); ctx.quadraticCurveTo(mx, bot, mx - mw, cyL);
      ctx.closePath(); ctx.save(); ctx.shadowColor = 'rgba(35,22,10,.3)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 2; ctx.fillStyle = '#4a1712'; ctx.fill(); ctx.restore();
      ctx.clip();
      if (m.teeth || m.kind === 'smile') { ctx.fillStyle = '#f7f0e0'; ctx.fillRect(mx - mw, top - 4, mw * 2, (my - top) * .7 + oh * .25 + 4); if (m.teeth && curve < 0) ctx.fillRect(mx - mw, bot - oh * .35, mw * 2, oh * .4); }
      ctx.fillStyle = '#b8484a'; ctx.beginPath(); ctx.ellipse(mx, bot - oh * .05, mw * .5, oh * .38, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (m.kind === 'smirk') {
      K.curveLine([mx - mw, my + skew * .2], [mx - mw * .2, my + R * .04], [mx + mw * 1.05, my - curve - skew], lipCol, 4.5);
      K.curveLine([mx + mw * .8, my - curve - skew + 2], [mx + mw * 1.05, my - curve - skew - 4], [mx + mw * 1.15, my - curve - skew - 10], lipCol, 3);
    } else {
      K.curveLine([mx - mw, my - curve * 1.2 + skew], [mx, my + curve * 1.2], [mx + mw, my - curve * 1.2 - skew], lipCol, 5.5);
      if (Math.abs(curve) > R * .05) K.curveLine([mx - mw * .35, my + R * .14 + Math.max(0, curve) * .4], [mx, my + R * .17 + Math.max(0, curve) * .4], [mx + mw * .35, my + R * .14 + Math.max(0, curve) * .4], lipCol, 2.5, .35);
    }
    if (ch.moustache) K.blob([[mx - mw * 1.25, my - R * .02], [mx - mw * .3, my - R * .18], [mx, my - R * .12], [mx + mw * .3, my - R * .18], [mx + mw * 1.25, my - R * .02], [mx + mw * .4, my - R * .06], [mx - mw * .4, my - R * .06]], ch.moustacheCol || ch.hairCol || '#2a1d14', { lift: 2 });
    if (ch.freckles) { ctx.save(); ctx.fillStyle = K.shade(skin, -.3); ctx.globalAlpha = .6; const fr = K.rng(7);
      for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1; ctx.beginPath(); ctx.arc(fx + sd * R * (.3 + fr() * .35), R * (.12 + fr() * .25), 1.8 + fr() * 1.4, 0, 7); ctx.fill(); } ctx.restore(); }
    if (ch.mask) { K.blob([[-R * .78 + fx * .3, R * .12], [R * .78 + fx * .3, R * .12], [R * .62 * jaw + fx * .2, R * .9], [-R * .62 * jaw + fx * .2, R * .9]], '#f2efe6', { lift: 3 });
      ctx.save(); ctx.strokeStyle = 'rgba(120,110,100,.35)'; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-R * .6 + fx * .3, R * (.3 + k * .18)); ctx.lineTo(R * .6 + fx * .3, R * (.3 + k * .18)); ctx.stroke(); } ctx.restore(); }
    if (ch.glasses) { ctx.save(); ctx.strokeStyle = '#2a2220'; ctx.lineWidth = 3.5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + sd * ex * (1 - Math.abs(turn) * .15), ey, er * 1.45, 0, 7); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(fx - ex + er * 1.45, ey); ctx.lineTo(fx + ex - er * 1.45, ey); ctx.stroke(); ctx.restore(); }
    // scar
    if (ch.scar) K.line([[fx + R * .5, -R * .45], [fx + R * .62, -R * .05], [fx + R * .52, R * .4]], K.shade(skin, -.35), 3.5, { alpha: .8 });
    // front hair / hat
    if (ch.hair && ch.hair.front) ch.hair.front(ch, turn);
    if (ch.hat) K.HATS[ch.hat](ch, turn);
    ctx.restore();
  };

  // ---------- hair styles ----------
  K.HAIR = {
    messy: { front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.02, -R * .25], [-R * 1.05, -R * .95], [-R * .5, -R * 1.32], [R * .2, -R * 1.38], [R * .95, -R * 1.05], [R * 1.03, -R * .3], [R * .7, -R * .72], [R * .25, -R * .62 + turn * 6], [-R * .2, -R * .82], [-R * .6, -R * .6]], c, { lift: 4 });
      K.poly([[-R * .3, -R * .95], [-R * .05, -R * .45], [R * .12, -R * .9]], c, { lift: 2, wob: 1 }); } },
    slick: { front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
      K.blob([[-R * 1.02, -R * .2], [-R * .98, -R * .95], [-R * .3, -R * 1.25], [R * .5, -R * 1.22], [R * 1.02, -R * .85], [R * 1.02, -R * .2], [R * .85, -R * .62], [-R * .1 + turn * 10, -R * .78], [-R * .85, -R * .55]], c, { lift: 4 });
      K.curveLine([-R * .7, -R * .85], [0, -R * 1.12], [R * .75, -R * .9], K.shade(c, .35), 2.5, .5); K.curveLine([-R * .6, -R * .7], [0, -R * .98], [R * .8, -R * .7], K.shade(c, .35), 2, .4); } },
    bald: { back: (ch) => { const R = ch.headR || 58, c = ch.hairCol;
      for (const sd of [-1, 1]) K.blob([[sd * R * .9, R * .35], [sd * R * 1.12, R * .1], [sd * R * 1.12, -R * .42], [sd * R * .9, -R * .55]], c, { lift: 2 }); },
      front: (ch) => { const R = ch.headR || 58;
      K.curveLine([-R * .3, -R * .95], [0, -R * 1.05], [R * .3, -R * .95], K.shade(ch.skin, .25), 5, .5); } },
    bun: { back: (ch) => { const R = ch.headR || 58; K.ellipse(R * .15, -R * 1.2, R * .38, R * .32, ch.hairCol, { lift: 3 }); },
      front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
        K.blob([[-R * 1.05, R * .1], [-R * 1.04, -R * .9], [-R * .3, -R * 1.25], [R * .5, -R * 1.22], [R * 1.05, -R * .85], [R * 1.05, R * .1], [R * .88, -R * .45], [R * .1 + turn * 8, -R * .8], [-R * .2, -R * .62], [-R * .88, -R * .45]], c, { lift: 4 });
        K.curveLine([-R * .1 + turn * 8, -R * .8], [-R * .45, -R * 1.05], [-R * .9, -R * .7], K.shade(c, .3), 2, .5); } },
    wavy: { back: (ch) => { const R = ch.headR || 58; K.blob([[-R * 1.15, -R * .5], [0, -R * 1.3], [R * 1.15, -R * .5], [R * 1.2, R * .7], [R * .7, R * .95], [-R * .7, R * .95], [-R * 1.2, R * .7]], ch.hairCol, { lift: 3 }); },
      front: (ch, turn) => { const R = ch.headR || 58, c = ch.hairCol;
        K.blob([[-R * 1.06, -R * .1], [-R * 1.0, -R * .95], [-R * .2, -R * 1.3], [R * .7, -R * 1.18], [R * 1.06, -R * .6], [R * 1.0, -R * .1], [R * .7, -R * .7], [R * .05 + turn * 8, -R * .95], [-R * .5, -R * .6]], c, { lift: 4 }); } },
    grey: { front: (ch, turn) => K.HAIR.slick.front({ ...ch, hairCol: ch.hairCol }, turn) },
  };

  // ---------- hats ----------
  K.HATS = {
    newsboy: (ch, turn) => { const R = ch.headR || 58, c = ch.hatCol || '#4a3b30';
      K.blob([[-R * 1.1, -R * .48], [-R * 1.0, -R * 1.2], [-R * .1, -R * 1.45], [R * .95, -R * 1.2], [R * 1.12, -R * .55]], c, { lift: 5 });
      K.blob([[R * .1 + turn * R * .3, -R * .55], [R * 1.3 + turn * R * .2, -R * .5], [R * 1.32 + turn * R * .2, -R * .36], [R * .1 + turn * R * .3, -R * .38]], K.shade(c, -.2), { lift: 4 });
      K.ellipse(-R * .05, -R * 1.42, R * .11, R * .08, K.shade(c, -.15), { lift: 2 });
      K.curveLine([-R * .9, -R * .9], [-R * .1, -R * 1.25], [R * .85, -R * .95], K.shade(c, .2), 2, .6); },
    fedora: (ch, turn) => { const R = ch.headR || 58, c = ch.hatCol || '#3a3a3e';
      K.ellipse(turn * R * .1, -R * .62, R * 1.55, R * .22, K.shade(c, -.1), { lift: 6 });
      K.blob([[-R * .92, -R * .62], [-R * .85, -R * 1.45], [-R * .1, -R * 1.3], [R * .1, -R * 1.52], [R * .9, -R * 1.42], [R * .95, -R * .62]], c, { lift: 5 });
      K.rect(-R * .94, -R * .86, R * 1.9, R * .2, ch.bandCol || '#1c1c1f', { lift: 1, shadow: .15 }); },
    bowler: (ch) => { const R = ch.headR || 58, c = ch.hatCol || '#1d1b1b';
      K.ellipse(0, -R * .64, R * 1.35, R * .2, c, { lift: 6 }); K.ellipse(0, -R * 1.02, R * .92, R * .62, c, { lift: 5 }); },
    tophat: (ch) => { const R = ch.headR || 58, c = ch.hatCol || '#151418';
      K.ellipse(0, -R * .64, R * 1.3, R * .2, c, { lift: 6 }); K.rect(-R * .78, -R * 1.9, R * 1.56, R * 1.28, c, { lift: 5, key: 'th' + R });
      K.rect(-R * .8, -R * .86, R * 1.6, R * .2, '#3a3a40', { lift: 1, shadow: .1, key: 'thb' + R }); },
    police: (ch) => { const R = ch.headR || 58, c = ch.hatCol || '#1f2c4a';
      K.blob([[-R * 1.15, -R * .62], [-R * 1.25, -R * 1.25], [R * 1.25, -R * 1.25], [R * 1.15, -R * .62]], c, { lift: 5 });
      K.rect(-R * 1.05, -R * .72, R * 2.1, R * .16, '#111827', { lift: 2 });
      K.ellipse(0, -R * .98, R * .16, R * .2, '#d9b45a', { lift: 2 }); },
  };

  // ---------- bodies ----------
  // pose: {lean, sh:[left,right] shoulder angles (rad, 0 = arm hanging), el:[left,right] elbow bends, legs:'stand'|'walk'|'sit'|'kneel', phase}
  K.OUTFITS = {
    coat: (ch, w, h) => { const c = ch.coat || '#4a5a6a';
      K.blob([[-w * .62, -h], [0, -h * 1.04], [w * .62, -h], [w * .78, -h * .55], [w * 1.0, -h * .02], [0, h * .04], [-w * 1.0, -h * .02], [-w * .78, -h * .55]], c, { lift: 6 });
      K.line([[w * .05, -h], [w * .1, 0]], K.shade(c, -.3), 3, { alpha: .6 });
      for (let k = 0; k < 3; k++) K.ellipse(w * .2, -h * .82 + k * h * .28, 5, 5, '#d8c38a', { lift: 1, texture: false });
      const d = K.shade(c, -.22); K.poly([[-w * .42, -h * 1.0], [-w * .02, -h * .99], [-w * .1, -h * .62]], d, { lift: 2 }); K.poly([[w * .42, -h * 1.0], [w * .06, -h * .99], [w * .16, -h * .62]], d, { lift: 2 });
      K.rect(-w * .7, -h * .38, w * .36, h * .07, d, { lift: 1 }); K.rect(w * .36, -h * .38, w * .36, h * .07, d, { lift: 1 });
      K.line([[-w * .9, -h * .08], [w * .9, -h * .08]], K.shade(c, -.3), 2, { alpha: .45 });
      K.curveLine([-w * .45, -h * .3], [-w * .5, -h * .15], [-w * .38, -h * .02], K.shade(c, -.3), 2.5, .4); K.curveLine([w * .55, -h * .55], [w * .6, -h * .3], [w * .52, -h * .1], K.shade(c, -.3), 2.5, .4); },
    suit: (ch, w, h) => { const c = ch.coat || '#2f3440', sh = ch.shirt || '#efe8da';
      K.blob([[-w * .66, -h], [w * .66, -h], [w * .76, -h * .3], [w * .7, 0], [-w * .7, 0], [-w * .76, -h * .3]], c, { lift: 6 });
      K.poly([[-w * .2, -h], [w * .2, -h], [0, -h * .45]], sh, { lift: 2 });
      K.poly([[-w * .06, -h * .95], [w * .06, -h * .95], [w * .08, -h * .5], [0, -h * .4], [-w * .08, -h * .5]], ch.tie || '#8c1c1c', { lift: 2 });
      K.poly([[-w * .22, -h], [-w * .02, -h * .42], [-w * .35, -h * .62]], K.shade(c, -.15), { lift: 3 }); K.poly([[w * .22, -h], [w * .02, -h * .42], [w * .35, -h * .62]], K.shade(c, -.15), { lift: 3 });
      K.rect(-w * .66, -h * .3, w * .3, h * .06, K.shade(c, -.2), { lift: 1 }); K.rect(w * .36, -h * .3, w * .3, h * .06, K.shade(c, -.2), { lift: 1 });
      K.ellipse(0, -h * .34, 4.5, 4.5, K.shade(c, -.45), { lift: 1, texture: false }); K.ellipse(0, -h * .18, 4.5, 4.5, K.shade(c, -.45), { lift: 1, texture: false });
      K.line([[-w * .7, -h * .02], [w * .7, -h * .02]], K.shade(c, -.3), 2, { alpha: .4 });
      if (ch.pocket) K.poly([[w * .32, -h * .78], [w * .52, -h * .8], [w * .5, -h * .7], [w * .34, -h * .7]], '#f2eee2', { lift: 1 }); },
    apron: (ch, w, h) => { const c = ch.coat || '#e8e0cf';
      K.blob([[-w * .62, -h], [w * .62, -h], [w * .72, 0], [-w * .72, 0]], ch.shirt || '#dcd2bd', { lift: 6 });
      K.poly([[-w * .45, -h * .78], [w * .45, -h * .78], [w * .55, h * .02], [-w * .55, h * .02]], c, { lift: 3 });
      K.line([[-w * .45, -h * .78], [-w * .2, -h * 1.0]], K.shade(c, -.2), 4); K.line([[w * .45, -h * .78], [w * .2, -h * 1.0]], K.shade(c, -.2), 4); },
    uniform: (ch, w, h) => { const c = ch.coat || '#1f2c4a';
      K.blob([[-w * .66, -h], [w * .66, -h], [w * .78, -h * .3], [w * .82, h * .05], [-w * .82, h * .05], [-w * .78, -h * .3]], c, { lift: 6 });
      K.rect(-w * .8, -h * .36, w * 1.6, h * .07, '#121a2e', { lift: 1 });
      for (let k = 0; k < 4; k++) { K.ellipse(-w * .12, -h * .88 + k * h * .22, 4.5, 4.5, '#d9b45a', { lift: 1, texture: false }); K.ellipse(w * .12, -h * .88 + k * h * .22, 4.5, 4.5, '#d9b45a', { lift: 1, texture: false }); }
      K.poly([[-w * .42, -h * .82], [-w * .22, -h * .82], [-w * .25, -h * .7], [-w * .4, -h * .7]], '#d9b45a', { lift: 1 });
      K.poly([[w * .3, -h * .84], [w * .5, -h * .84], [w * .5, -h * .74], [w * .4, -h * .68], [w * .3, -h * .74]], '#c8ccd0', { lift: 2 });
      K.rect(-w * .1, -h * .37, w * .2, h * .09, '#d9b45a', { lift: 2 }); },
    dress: (ch, w, h) => { const c = ch.coat || '#6b3a4a';
      K.blob([[-w * .55, -h], [w * .55, -h], [w * .7, -h * .45], [w * 1.05, h * .3], [-w * 1.05, h * .3], [-w * .7, -h * .45]], c, { lift: 6 });
      K.blob([[-w * .25, -h * 1.0], [w * .25, -h * 1.0], [0, -h * .8]], ch.collar || '#efe8da', { lift: 2 });
      K.rect(-w * .7, -h * .5, w * 1.4, h * .06, K.shade(c, -.3), { lift: 2 });
      for (let k = -2; k <= 2; k++) K.line([[k * w * .22, -h * .42], [k * w * .36, h * .26]], K.shade(c, -.28), 2, { alpha: .45 });
      for (let k = 0; k < 3; k++) K.ellipse(0, -h * .78 + k * h * .1, 3.5, 3.5, K.shade(c, .35), { lift: 1, texture: false }); },
  };

  K.hands = [[0, 0], [0, 0]];   // device-space hand positions of the last drawn character
  K.character = (ch, x, y, o = {}) => {
    const t = o.time || 0, sc = (ch.scale || 1) * (o.scale || 1);
    const e = typeof o.expr === 'string' ? K.EXPR[o.expr] : (o.expr || K.EXPR.neutral);
    const pose = { lean: 0, sh: [0.12, 0.12], el: [0.25, 0.25], legs: 'stand', phase: 0, ...(o.pose || {}) };
    const w = ch.bodyW || 64, h = ch.bodyH || 170, leg = ch.legH || 120, armL = ch.armL || 82;
    // automatic blink every ~3.7 s (offset per character)
    const bt = (t + (ch.blinkOff || 0)) % 3.7, blink = o.blink ?? (bt < .12 ? Math.sin(bt / .12 * Math.PI) : 0);
    const breathe = Math.sin(t * 1.6 + (ch.blinkOff || 0)) * 1.8;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc * (o.flip ? -1 : 1), sc);
    // legs
    const trouser = ch.trousers || '#2c2a33', shoe = ch.shoes || '#1c1714';
    if (pose.legs === 'walk') { const p = pose.phase;
      for (const side of [-1, 1]) { const a = Math.sin(p + (side > 0 ? 0 : Math.PI)) * .45; const kx = Math.sin(a) * leg * .5, ky = -leg * .5 * Math.cos(a);
        K.limb(side * w * .25, -leg, side * w * .25 + kx, -leg + leg * .5, w * .42, trouser, { lift: 3 });
        K.limb(side * w * .25 + kx, -leg * .5, side * w * .25 + kx * 1.4 + Math.max(0, -a) * 30, 0 - Math.max(0, a) * 12, w * .38, trouser, { lift: 3 });
        K.ellipse(side * w * .25 + kx * 1.4 + 14, -6 - Math.max(0, a) * 12, w * .36, w * .16, shoe, { lift: 2 });
        ctx.save(); ctx.globalAlpha = .3; K.ellipse(side * w * .25 + kx * 1.4 + 24, -10 - Math.max(0, a) * 12, w * .1, w * .04, '#ffffff', { shadow: 0, texture: false }); ctx.restore(); } }
    else if (pose.legs === 'kneel') { K.limb(-w * .25, -leg * .55, -w * .25, -leg * .05, w * .42, trouser, { lift: 3 }); K.limb(-w * .25, -leg * .05, -w * .9, 0, w * .38, trouser, { lift: 3 });
      K.limb(w * .25, -leg * .55, w * .75, -leg * .5, w * .42, trouser, { lift: 3 }); K.limb(w * .75, -leg * .5, w * .75, 0, w * .38, trouser, { lift: 3 }); K.ellipse(w * .85, -6, w * .36, w * .16, shoe, { lift: 2 }); }
    else if (pose.legs === 'sit') { K.limb(-w * .3, -leg * .55, w * .55, -leg * .55, w * .44, trouser, { lift: 3 }); K.limb(w * .55, -leg * .55, w * .6, 0, w * .4, trouser, { lift: 3 });
      K.limb(w * .3 - w * .6, -leg * .55, w * .25, -leg * .55, w * .44, trouser, { lift: 3 }); K.limb(w * .25, -leg * .55, w * .3, 0, w * .4, trouser, { lift: 3 });
      K.ellipse(w * .75, -6, w * .36, w * .16, shoe, { lift: 2 }); K.ellipse(w * .45, -6, w * .36, w * .16, shoe, { lift: 2 }); }
    else { for (const side of [-1, 1]) { K.limb(side * w * .25, -leg, side * w * .27, -10, w * .42, trouser, { lift: 3 });
      K.line([[side * w * .25, -leg * .9], [side * w * .27, -16]], K.shade(trouser, .25), 1.6, { alpha: .5 }); K.rect(side * w * .27 - w * .22, -24, w * .44, 8, K.shade(trouser, -.25), { lift: 1 });
      K.ellipse(side * w * .27 + side * 8, -6, w * .38, w * .17, shoe, { lift: 2 }); K.rect(side * w * .27 - side * w * .3 - w * .07, -12, w * .14, 12, K.shade(shoe, -.3), { lift: 1 });
      ctx.save(); ctx.globalAlpha = .3; K.ellipse(side * w * .27 + side * 20, -10, w * .1, w * .04, '#ffffff', { shadow: 0, texture: false }); ctx.restore(); } }
    const hipY = pose.legs === 'sit' || pose.legs === 'kneel' ? -leg * .55 : -leg;
    ctx.save(); ctx.translate(0, hipY); ctx.rotate(pose.lean); ctx.translate(0, breathe * .5);
    const skin = ch.skin, sleeve = ch.sleeve || ch.coat || '#4a5a6a';
    const arm = (side, front) => { // side -1 = character's right (screen left), +1 = left
      const i = side < 0 ? 0 : 1, a0 = pose.sh[i] * side, eb = pose.el[i] * side;
      const sx = side * w * .58, sy = -h * .92;
      const ex = sx + Math.sin(a0) * armL, ey = sy + Math.cos(a0) * armL;
      const hx = ex + Math.sin(a0 + eb) * armL * .92, hy = ey + Math.cos(a0 + eb) * armL * .92;
      { const m = ctx.getTransform(); K.hands[i] = [m.a * hx + m.c * hy + m.e, m.b * hx + m.d * hy + m.f]; }
      K.limb(sx, sy, ex, ey, w * .36, sleeve, { lift: 4 }); K.limb(ex, ey, hx, hy, w * .32, sleeve, { lift: 4 });
      // hand: mitten with thumb
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-(a0 + eb));
      K.blob([[-w * .16, -w * .05], [w * .16, -w * .05], [w * .18, w * .26], [0, w * .34], [-w * .18, w * .26]], skin, { lift: 3 });
      K.ellipse(side * -w * .17, w * .08, w * .07, w * .12, skin, { lift: 2, rot: side * .5 });
      { const fl = K.shade(skin, -.3); K.line([[-w * .04, w * .16], [-w * .05, w * .29]], fl, 1.6, { alpha: .5 }); K.line([[w * .05, w * .16], [w * .06, w * .28]], fl, 1.6, { alpha: .5 }); }
      K.rect(-w * .19, -w * .17, w * .38, w * .1, K.shade(sleeve, -.25), { lift: 2 });
      if (o.hold && o.hold[i]) { ctx.save(); ctx.rotate(a0 + eb + pose.lean); o.hold[i](w); ctx.restore(); }
      ctx.restore();
    };
    arm(1, false);                       // far arm behind body
    K.OUTFITS[ch.outfit || 'coat'](ch, w, h);
    ctx.save(); ctx.globalAlpha = .16; K.blob([[w * .2, -h * .98], [w * .66, -h * .95], [w * .8, -h * .3], [w * .72, 0], [w * .3, 0]], '#1a1008', { shadow: 0, texture: false }); ctx.restore();
    if (ch.scarf) { K.blob([[-w * .48, -h * 1.02], [w * .48, -h * 1.02], [w * .5, -h * .9], [-w * .5, -h * .9]], ch.scarf, { lift: 3 });
      const sw = Math.sin(t * 3) * 6; K.blob([[w * .15, -h * .95], [w * .38, -h * .95], [w * .42 + sw, -h * .55], [w * .2 + sw, -h * .52]], ch.scarf, { lift: 3 }); }
    // neck + head
    K.rect(-w * .16, -h * 1.12, w * .32, h * .16, K.shade(skin, -.12), { lift: 2 });
    const HS = ch.headScale ?? 1.3;
    ctx.save(); ctx.translate(0, -h * 1.1 - (ch.headR || 58) * .95 * HS); ctx.rotate(o.headTilt || 0); ctx.scale(HS, HS);
    K.head(ch, e, { turn: o.turn || 0, blink, wink: o.wink || 0, talk: o.talk || 0, look: o.look, time: t });
    ctx.restore();
    arm(-1, true);                       // near arm in front
    ctx.restore(); ctx.restore();
  };

  // ---------- big hands for macro shots ----------
  // pose: 'flat' (palm down), 'palm' (palm up), 'fist', 'point', 'pinch' (holding a pen/coin), 'cup'
  K.bigHand = (x, y, sc, rot, o = {}) => {
    const skin = o.skin || '#e2b48c', line = K.shade(skin, -.4), pose = o.pose || 'flat', curl = o.curl || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc * (o.flip ? -1 : 1), sc);
    if (o.sleeve) { K.rect(-70, 120, 140, 260, o.sleeve, { lift: 6, key: 'slv' + o.sleeve }); if (o.cuff) K.rect(-74, 112, 148, 34, o.cuff, { lift: 3, key: 'cuf' + o.cuff }); }
    K.blob([[-62, -30], [60, -34], [70, 40], [50, 120], [-50, 120], [-72, 40]], skin, { lift: 6 });   // palm
    const fingers = [[-48, -28, 72], [-16, -38, 84], [16, -36, 80], [46, -26, 64]];
    fingers.forEach(([fx, fy, L], i) => {
      let k = pose === 'fist' ? 1 : pose === 'point' ? (i === 0 ? 0 : 1) : pose === 'pinch' ? (i < 2 ? .55 : .9) : pose === 'cup' ? .45 : 0;
      k = Math.min(1, k + curl * (1 - k)) ; const drum = o.drum ? Math.max(0, Math.sin((o.time || 0) * 14 - i * 1.1)) * .5 : 0; k = Math.min(1, k + drum);
      const L2 = L * (1 - .62 * k);
      K.limb(fx, fy, fx + (pose === 'cup' ? -i * 2 : 0), fy - L2, 30, skin, { lift: 4 });
      if (k < .6) K.curveLine([fx - 8, fy - L2 + 14], [fx, fy - L2 + 10], [fx + 8, fy - L2 + 14], line, 2, .5);   // knuckle crease
      else K.curveLine([fx - 12, fy - L2 + 2], [fx, fy - L2 - 6], [fx + 12, fy - L2 + 2], line, 2.5, .6);
    });
    const tk = pose === 'fist' ? .8 : pose === 'pinch' ? .5 : 0;
    K.limb(o.thumbSide === 'r' ? 58 : -60, 50, o.thumbSide === 'r' ? 100 - 40 * tk : -104 + 40 * tk, -10 + 10 * tk, 34, skin, { lift: 5 });
    if (o.ring) K.rect(-30, -44, 30, 12, '#d9b45a', { lift: 2, key: 'ring' });
    if (o.flour) { ctx.save(); ctx.globalAlpha = .55; K.blob([[-70, 30], [70, 20], [60, 380], [-60, 380]], '#f8f4ea', { shadow: 0 }); ctx.restore(); }
    if (o.hold) o.hold();
    ctx.restore();
  };

  // ---------- props ----------
  K.newspaper = (headline = 'EXTRA!', sub = '', fontA = '900 22px "Playfair Display"', fontB = '900 30px "Playfair Display"') => w => {
    K.rect(-w * 1.25, -w * 2.1, w * 2.5, w * 1.9, '#f4ecd8', { lift: 3 });
    ctx.fillStyle = '#1b1410'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = fontA; ctx.fillText('THE WORLD', 0, -w * 1.88);
    ctx.fillRect(-w * 1.05, -w * 1.72, w * 2.1, 2); ctx.fillStyle = '#a8241c'; ctx.font = fontB; ctx.fillText(headline, 0, -w * 1.45); if (sub) ctx.fillText(sub, 0, -w * 1.0);
  };

  G.K = K;
})(window);
