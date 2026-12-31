// sets.js: shared stage for "Born Into" paper episodes: timing, camera, crowd, sets, graphics, typography.
(function (G) {
  'use strict';
  const S = {}, W = 1920, H = 1080; S.W = W; S.H = H;
  let ctx; S.use = c => { ctx = c; K.use(c); };
  const { seg, ease, lerp } = K; S.seg = seg; S.ease = ease; S.lerp = lerp;
  S.GROUND = 900;

  // ---------- narration timing ----------
  const idx = (ph, from = 0) => { const i = AL.text.indexOf(ph, from); if (i < 0) throw new Error('phrase not in narration: ' + ph); return i; };
  S.T = (ph, from) => AL.s[idx(ph, from)];                         // start of phrase (seconds into section)
  S.TE = (ph, from) => { const i = idx(ph, from); return AL.e[i + ph.length - 1]; };
  const talkCache = new Map();
  S.talk = (t, ph) => {     // mouth opening for a spoken quote, driven by vowel timings
    let v = talkCache.get(ph);
    if (!v) { v = []; const i = idx(ph); for (let k = i; k < i + ph.length; k++) if ('aeiouyAEIOUY'.includes(AL.text[k])) v.push([AL.s[k], AL.e[k]]); talkCache.set(ph, v); }
    for (const [a, b] of v) if (t >= a - .02 && t <= b + .04) return Math.sin(Math.PI * (t - a + .02) / (b - a + .06));
    return 0;
  };
  S.on = (t, a, b) => t >= a && t < b;

  // ---------- camera ----------
  // cam {x, y, z, r}: x/y offsets at subject depth, z zoom, r roll (rad)
  S.mv = (u, D, a, b, e = ease) => { const k = e(Math.min(1, Math.max(0, u / D))); const o = {}; for (const f of ['x', 'y', 'z', 'r']) o[f] = lerp(a[f] ?? (f === 'z' ? 1 : 0), b[f] ?? (f === 'z' ? 1 : 0), k); return o; };
  S.layer = (cam, p, fn) => {
    const s = 1 + ((cam.z ?? 1) - 1) * p;
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate((cam.r || 0) * p); ctx.scale(s, s); ctx.translate(-W / 2 - (cam.x || 0) * p, -H / 2 - (cam.y || 0) * p);
    fn(); ctx.restore();
  };
  S.sky = (a, b) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  S.fill = c => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
  S.haze = (a, col = '#9a8e98') => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  S.glow = (x, y, r, col, a = .8, mode = 'soft-light') => { ctx.save(); ctx.globalCompositeOperation = mode; const g = ctx.createRadialGradient(x, y, 5, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
  S.snow = (cam, t, p, n, seed, size, col = '#f8f3e8') => {
    const r = K.rng(seed);
    S.layer(cam, p, () => { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x0 = r() * 2800 - 440, sp = 40 + r() * 50, ph = r() * 10, sz = size * (.6 + r() * .6), y0 = r() * 1500;
      const y = ((y0 + t * sp * (1 + p)) % 1500) - 250, x = x0 + Math.sin(t * .8 + ph) * 22; ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(x, y, sz, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; });
  };
  S.dust = (cam, t, p, n, seed, col = 'rgba(255,240,210,.5)') => { // floating motes in lamp light
    const r = K.rng(seed); S.layer(cam, p, () => { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x = r() * W + Math.sin(t * .3 + i) * 30, y = (r() * H - t * (6 + r() * 10)) % H; ctx.beginPath(); ctx.arc(x, y < 0 ? y + H : y, 1.5 + r() * 2, 0, 7); ctx.fill(); } });
  };

  // ---------- typography ----------
  S.font = (sz, kind = 'serif', w = 900) => kind === 'type' ? `${sz}px "Special Elite"` : `${w} ${sz}px "Playfair Display"`;
  S.text = (txt, x, y, o = {}) => { ctx.save(); ctx.font = o.font || S.font(o.size || 48); ctx.fillStyle = o.col || '#2a2018'; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
    if (o.alpha != null) ctx.globalAlpha = o.alpha; if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = y = 0; } ctx.fillText(txt, x, y); ctx.restore(); };
  S.label = (txt, x, y, k, o = {}) => {     // typed caption on a torn paper strip; k: 0..1 typed fraction
    if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 4) * (o.alpha ?? 1); ctx.font = S.font(o.size || 34, 'type'); const w = ctx.measureText(txt).width;
    const al = o.align || 'left', x0 = al === 'center' ? x - w / 2 - 30 : al === 'right' ? x - w - 60 : x;
    ctx.translate(x0, y); ctx.rotate(o.rot || 0); K.rect(0, -36, w + 60, 72, o.paper || '#efe3c8', { lift: 6, key: 'lbl' + txt });
    ctx.fillStyle = o.col || '#2a2018'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt.slice(0, Math.ceil(Math.min(1, k * 1.6) * txt.length)), 30, 2); ctx.restore();
  };
  S.stamp = (txt, x, y, k, o = {}) => {  // rubber stamp that slams down
    if (k <= 0) return; const s = k < .25 ? lerp(2.2, 1, ease(k / .25)) : 1; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.08); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 5) * .92;
    ctx.font = S.font(o.size || 54, 'serif', 900); const w = ctx.measureText(txt).width; ctx.strokeStyle = o.col || '#a8241c'; ctx.lineWidth = 6; ctx.strokeRect(-w / 2 - 24, -o.size * .75 || -40, w + 48, (o.size || 54) * 1.5);
    ctx.fillStyle = o.col || '#a8241c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };

  // ---------- generic people ----------
  const SKINS = ['#e2b48c', '#f0c9a4', '#eebc9c', '#f3d3b5', '#d9a77f', '#c99572'];
  const HAIRC = ['#2b1d15', '#3a281c', '#1f1510', '#5a3a22', '#8a5a2a', '#6f6a66', '#b88a4a'];
  const COATS = ['#4a5a6a', '#5a4636', '#3d4a3a', '#6a4a4a', '#3a3a4a', '#7a6a55', '#4a3d33', '#55606e'];
  const pcache = new Map();
  S.person = (seed, o = {}) => {   // a random period passer-by, stable per seed
    const key = seed + JSON.stringify(o); if (pcache.has(key)) return pcache.get(key);
    const r = K.rng(seed * 7919 + 13), pick = a => a[Math.floor(r() * a.length)];
    const female = o.female ?? r() < .4, age = o.age ?? Math.floor(20 + r() * 45), kid = age < 14;
    const p = { name: 'x' + seed, age, skin: pick(SKINS), headR: kid ? 58 : 52 + r() * 8, scale: kid ? .72 : .9 + r() * .15, bodyW: 58 + r() * 18, bodyH: kid ? 150 : 160 + r() * 26, legH: kid ? 100 : 112 + r() * 20,
      hairCol: age > 55 ? '#8c8480' : pick(HAIRC), coat: pick(COATS), trousers: pick(['#2c2a33', '#3a332b', '#2a2e38', '#4a4038']), iris: pick(['#4a2f1c', '#3c5a74', '#3f6a4a', '#2e2620']),
      blinkOff: r() * 4, jaw: .9 + r() * .25, long: .95 + r() * .15, nose: pick(['', '', 'long', 'hook']), eyeSize: .9 + r() * .2 };
    if (female) Object.assign(p, { hair: pick([K.HAIR.bun, K.HAIR.wavy]), outfit: 'dress', coat: pick(['#6b3a4a', '#3b3a4a', '#4a5a6a', '#7a5a3a', '#5a6a4a']), blush: .3, headR: 50 + r() * 6 });
    else Object.assign(p, { hair: pick([K.HAIR.messy, K.HAIR.slick, K.HAIR.slick]), outfit: kid ? 'coat' : pick(['coat', 'suit', 'suit']), hat: kid ? 'newsboy' : pick(['fedora', 'bowler', 'newsboy', 'fedora', null]),
      hatCol: pick(['#34363d', '#4a3b30', '#1d1b1b', '#5b4a3a']), moustache: !kid && r() < .35, stubble: !kid && r() < .3, tie: pick(['#8c1c1c', '#262626', '#3a4a6a', '#5a4a2a']) });
    if (o.extra) Object.assign(p, o.extra);
    p.sleeve = p.coat; p.shirt = '#efe8da';
    pcache.set(key, p); return p;
  };
  S.crowd = (t, list) => { for (const c of list) K.character(c.ch, c.x + (c.walk ? ((t * c.walk) % 2600) - 300 : 0), c.y, { time: t, expr: c.expr || 'neutral', turn: c.turn || 0, scale: c.s || 1, flip: c.flip, pose: c.walk ? { legs: 'walk', phase: t * 6 + c.x, sh: [Math.sin(t * 6 + c.x) * .3, -Math.sin(t * 6 + c.x) * .3], el: [.2, .2] } : c.pose }); };

  // ---------- surface patterns (multiplied over paper; white = no change) ----------
  const pats = {};
  const pattern = (key, w, h, draw) => { if (!pats[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); draw(g, w, h); pats[key] = ctx.createPattern(c, 'repeat'); } return pats[key]; };
  const brickPat = () => pattern('brick', 96, 40, (g, w, h) => { const r = K.rng(77);
    for (let row = 0; row < 2; row++) for (let i = -1; i < 3; i++) { const v = 214 + Math.floor(r() * 41); g.fillStyle = `rgb(${v},${v - 6},${v - 10})`; g.fillRect(i * 48 + row * 24 + 1, row * 20 + 1, 46, 18); }
    g.fillStyle = '#a89a90'; for (let row = 0; row < 2; row++) { g.fillRect(0, row * 20, w, 2); for (let i = -1; i < 3; i++) g.fillRect(i * 48 + row * 24, row * 20, 2, 20); } });
  const cobblePat = () => pattern('cobble', 120, 48, (g, w, h) => { const r = K.rng(31);
    g.fillStyle = '#9a9088'; g.fillRect(0, 0, w, h);
    for (let row = 0; row < 3; row++) for (let i = -1; i < 6; i++) { const v = 200 + Math.floor(r() * 50); g.fillStyle = `rgb(${v},${v - 4},${v - 8})`; g.beginPath(); g.ellipse(i * 24 + (row % 2) * 12 + 12, row * 16 + 8, 10.5, 6.5, 0, 0, 7); g.fill(); } });
  const stonePat = () => pattern('stone', 200, 60, (g, w, h) => { g.fillStyle = '#d9d2c8'; g.fillRect(0, 29, w, 2); g.fillRect(0, 59, w, 1); g.fillRect(60, 0, 2, 30); g.fillRect(160, 30, 2, 30); });
  S.overlay = (pat, x, y, w, h, a = .5, inset = 4) => { ctx.save(); ctx.beginPath(); ctx.rect(x + inset, y + inset, w - inset * 2, h - inset * 2); ctx.clip(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = pat; ctx.fillRect(x, y, w, h); ctx.restore(); };
  S.brick = (x, y, w, h, a = .5) => S.overlay(brickPat(), x, y, w, h, a);
  S.stone = (x, y, w, h, a = .6) => S.overlay(stonePat(), x, y, w, h, a);

  // ---------- buildings & streets ----------
  const SHADES = ['#e9dcc0', '#6a7a5a', '#c9b48a', '#8a4a3a', '#d8cfb8'];
  S.tenement = (x, w, h, col, seed, t, o = {}) => {
    const r = K.rng(seed), top = S.GROUND - h, lit = o.lit ?? .4, night = lit > .3;
    K.rect(x, top, w, h, col, { lift: 7, key: 'ten' + seed + w });
    S.brick(x, top, w, h, .55);
    // roof: chimneys and a water tower
    ctx.fillStyle = K.shade(col, -.2); ctx.fillRect(x + w * .1, top - 70, 34, 50); ctx.fillRect(x + w * .1 + 44, top - 54, 26, 34);
    if (r() < .6) { const tx = x + w * .55; ctx.strokeStyle = '#2a2220'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(tx + 10, top - 30); ctx.lineTo(tx + 24, top - 110); ctx.moveTo(tx + 110, top - 30); ctx.lineTo(tx + 96, top - 110); ctx.moveTo(tx + 14, top - 70); ctx.lineTo(tx + 106, top - 70); ctx.stroke();
      K.rect(tx + 10, top - 210, 100, 104, '#6a4a34', { lift: 4, key: 'wt' + seed }); ctx.fillStyle = '#2a2220'; for (let k = 0; k < 4; k++) ctx.fillRect(tx + 10, top - 190 + k * 26, 100, 4);
      K.poly([[tx + 2, top - 208], [tx + 118, top - 208], [tx + 60, top - 262]], '#4a3426', { lift: 3, key: 'wtr' + seed }); }
    // cornice with dentils and brackets
    K.rect(x - 14, top - 34, w + 28, 34, K.shade(col, -.32), { lift: 5, key: 'cor' + seed + w });
    ctx.fillStyle = K.shade(col, -.45); for (let k = 0; k < w / 22; k++) ctx.fillRect(x + 4 + k * 22, top, 10, 12);
    for (let k = 0; k <= 4; k++) { const bx = x - 6 + k * (w / 4); ctx.fillRect(bx - 6, top - 4, 12, 30); }
    const cols = Math.floor((w - 20) / 72), rows = Math.floor((h - (o.shop ? 200 : 150)) / 92), x0 = x + (w - cols * 72) / 2 + 14;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const wx = x0 + i * 72, wy = top + 52 + j * 92, on = r() < lit, rr = r(), shade = SHADES[Math.floor(r() * SHADES.length)], sh = r();
      ctx.fillStyle = K.shade(col, -.35); ctx.fillRect(wx - 5, wy - 4, 48, 64);                       // reveal
      K.rect(wx, wy, 38, 56, on ? (o.win || '#f2c97a') : (o.off || '#3d3a48'), { lift: 2, key: `w${seed}_${i}_${j}`, shadow: .25 });
      if (on) { ctx.fillStyle = 'rgba(255,240,200,.35)'; ctx.fillRect(wx + 3, wy + 3, 14, 22); }
      else { ctx.fillStyle = 'rgba(200,215,230,.18)'; ctx.beginPath(); ctx.moveTo(wx + 4, wy + 50); ctx.lineTo(wx + 20, wy + 4); ctx.lineTo(wx + 28, wy + 4); ctx.lineTo(wx + 12, wy + 50); ctx.fill(); }
      if (rr < .55) { ctx.fillStyle = shade; ctx.fillRect(wx + 1, wy + 1, 36, 8 + sh * 26); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(wx + 1, wy + 7 + sh * 26, 36, 3); }   // roller shade
      else if (rr < .8) { ctx.fillStyle = on ? '#efe3c8' : '#cfc3a8'; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 14, wy); ctx.quadraticCurveTo(wx + 6, wy + 30, wx + 10, wy + 56); ctx.lineTo(wx, wy + 56); ctx.fill();
        ctx.beginPath(); ctx.moveTo(wx + 38, wy); ctx.lineTo(wx + 24, wy); ctx.quadraticCurveTo(wx + 32, wy + 30, wx + 28, wy + 56); ctx.lineTo(wx + 38, wy + 56); ctx.fill(); }      // lace curtains
      if (on && rr > .93) { ctx.fillStyle = 'rgba(40,24,16,.7)'; ctx.beginPath(); ctx.arc(wx + 22, wy + 30, 8, 0, 7); ctx.fill(); ctx.fillRect(wx + 12, wy + 38, 20, 18); }   // someone at the window
      ctx.fillStyle = K.shade(col, -.55); ctx.fillRect(wx + 18, wy, 3, 56); ctx.fillRect(wx, wy + 27, 38, 3);    // sash bars
      K.rect(wx - 7, wy - 12, 52, 10, K.shade(col, .22), { lift: 2, key: `l${seed}_${i}_${j}`, shadow: .2 });   // stone lintel
      ctx.fillStyle = K.shade(col, .3); ctx.fillRect(wx - 6, wy + 56, 50, 6); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(wx - 6, wy + 62, 50, 3); // sill
      if (sh > .85) { ctx.fillStyle = '#a8583a'; ctx.fillRect(wx + 6, wy + 44, 12, 12); ctx.fillStyle = '#4a7a3a'; ctx.beginPath(); ctx.arc(wx + 12, wy + 40, 9, 0, 7); ctx.fill(); }   // geranium
    }
    // iron fire escape: platforms, railings, ladders
    if (o.escape !== false && rows > 1) {
      const ex = x + w * .5, ew = w * .44; ctx.strokeStyle = '#231c1a'; ctx.fillStyle = '#231c1a';
      for (let j = 0; j < rows; j++) { const py = top + 52 + j * 92 + 64;
        ctx.fillRect(ex, py, ew, 6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, py - 30); ctx.lineTo(ex + ew, py - 30); ctx.stroke();
        ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 0; k <= ew; k += 9) { ctx.moveTo(ex + k, py - 30); ctx.lineTo(ex + k, py); } ctx.stroke();
        if (j > 0) { const lx1 = ex + ew * .2, lx2 = ex + ew * .75; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx1, py - 92 + 6); ctx.lineTo(lx2, py); ctx.moveTo(lx1 + 10, py - 92 + 6); ctx.lineTo(lx2 + 10, py); ctx.stroke();
          ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 1; k < 8; k++) { const f = k / 8; ctx.moveTo(lerp(lx1, lx2, f), lerp(py - 86, py, f)); ctx.lineTo(lerp(lx1, lx2, f) + 10, lerp(py - 86, py, f)); } ctx.stroke(); } }
    }
    if (o.laundry) S.laundry(x + 10, top + 170, x + w - 10, top + 180, t, seed, .7);
  };
  // a clothesline with recognisable laundry; hangs between (x1,y1) and (x2,y2)
  const CLOTH = {
    shirt: [[-30, 0], [30, 0], [50, 20], [40, 30], [26, 18], [26, 72], [-26, 72], [-26, 18], [-40, 30], [-50, 20]],
    trousers: [[-24, 0], [24, 0], [27, 84], [8, 84], [0, 24], [-8, 84], [-27, 84]],
    sheet: [[-46, 0], [46, 0], [46, 64], [30, 70], [10, 64], [-10, 70], [-30, 64], [-46, 70]],
    dress: [[-18, 0], [18, 0], [22, 24], [40, 80], [-40, 80], [-22, 24]],
    union: [[-22, 0], [22, 0], [36, 16], [26, 22], [22, 14], [24, 90], [6, 90], [0, 50], [-6, 90], [-24, 90], [-22, 14], [-26, 22], [-36, 16]],
    sock: [[-6, 0], [6, 0], [6, 30], [18, 36], [16, 44], [-6, 40]],
  };
  const CLOTHC = ['#e8dcc2', '#c94b3a', '#5b7a99', '#efe8da', '#e3c35a', '#8a5a7a', '#d9d4c8', '#4a5a3a'];
  S.laundry = (x1, y1, x2, y2, t, seed = 1, sc = 1, sag = 50) => {
    const r = K.rng(seed * 31 + 5), cx = (x1 + x2) / 2, cy = Math.max(y1, y2) + sag;
    K.curveLine([x1, y1], [cx, cy + sag * .1], [x2, y2], '#2a221e', 2.5);
    const at = f => [(1 - f) * (1 - f) * x1 + 2 * f * (1 - f) * cx + f * f * x2, (1 - f) * (1 - f) * y1 + 2 * f * (1 - f) * (cy + sag * .1) + f * f * y2];
    const kinds = Object.keys(CLOTH); let f = .07 + r() * .05, k = 0;
    while (f < .93) { const kind = kinds[Math.floor(r() * kinds.length)], c = CLOTHC[Math.floor(r() * CLOTHC.length)], [px, py] = at(f);
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.sin(t * 1.4 + k * 1.7 + seed) * .05); ctx.scale(sc, sc);
      K.poly(CLOTH[kind], c, { lift: 3, key: `cl_${kind}_${c}`, shadow: .3 });
      if (kind === 'shirt') { ctx.fillStyle = K.shade(c, -.25); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(0, 12); ctx.lineTo(10, 0); ctx.fill(); for (let b = 0; b < 3; b++) ctx.fillRect(-1.5, 22 + b * 16, 3, 3); }
      if (kind === 'trousers') { ctx.fillStyle = K.shade(c, -.25); ctx.fillRect(-24, 4, 48, 5); }
      ctx.fillStyle = '#6a4a30'; ctx.fillRect(-20, -6, 5, 12); ctx.fillRect(15, -6, 5, 12);   // pegs
      ctx.restore(); f += (kind === 'sheet' ? 100 : kind === 'sock' ? 30 : 75) * sc / Math.hypot(x2 - x1, y2 - y1) + .02; k++; }
  };
  S.skyline = (cam, p, col, o = {}) => S.layer(cam, p, () => {  // lower Manhattan, 1910s–50s, Woolworth tower in the middle
    const G0 = S.GROUND;
    K.poly([[-500, G0 - 260], [200, G0 - 330], [200, G0 - 420], [380, G0 - 420], [380, G0 - 300], [700, G0 - 360], [700, G0 - 470], [800, G0 - 470], [800, G0 - 360], [880, G0 - 380], [880, G0 - 600], [905, G0 - 640], [905, G0 - 720], [920, G0 - 790], [935, G0 - 720], [935, G0 - 640], [960, G0 - 600], [960, G0 - 380],
      [1150, G0 - 350], [1150, G0 - 450], [1260, G0 - 450], [1260, G0 - 340], [1500, G0 - 380], [1500, G0 - 300], [2500, G0 - 280], [2500, 1500], [-500, 1500]], col, { lift: 5, key: 'sky' + col });
    if (o.lights) { const r = K.rng(4); ctx.fillStyle = '#f2c97a'; for (let i = 0; i < 90; i++) { const x = r() * 2400 - 300, y = G0 - 100 - r() * 250; ctx.globalAlpha = .55; ctx.fillRect(x, y, 6, 8); } ctx.globalAlpha = 1; }
  });
  S.lamp = (x, t, o = {}) => {
    const G0 = S.GROUND, iron = '#2b2523';
    K.poly([[x - 30, G0], [x + 30, G0], [x + 22, G0 - 60], [x - 22, G0 - 60]], iron, { lift: 5, key: 'lpb' });
    K.rect(x - 16, G0 - 80, 32, 22, iron, { lift: 4, key: 'lpc1' });
    K.rect(x - 9, G0 - 540, 18, 470, iron, { lift: 5, key: 'lp' });
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - 5, G0 - 530, 3, 450); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + 3, G0 - 530, 3, 450);
    K.rect(x - 14, G0 - 320, 28, 16, iron, { lift: 3, key: 'lpc2' }); K.rect(x - 15, G0 - 548, 30, 14, iron, { lift: 3, key: 'lpc3' });
    K.rect(x - 46, G0 - 500, 92, 8, iron, { lift: 3, key: 'lpx' });                         // ladder rest
    K.poly([[x - 40, G0 - 600], [x + 40, G0 - 600], [x + 30, G0 - 540], [x - 30, G0 - 540]], o.off ? '#8a8270' : '#f6d98c', { lift: 4, key: 'lpg' + !!o.off });
    ctx.strokeStyle = iron; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, G0 - 600); ctx.lineTo(x, G0 - 540); ctx.moveTo(x - 20, G0 - 600); ctx.lineTo(x - 15, G0 - 540); ctx.moveTo(x + 20, G0 - 600); ctx.lineTo(x + 15, G0 - 540); ctx.stroke();
    K.poly([[x - 52, G0 - 600], [x + 52, G0 - 600], [x, G0 - 644]], iron, { lift: 4, key: 'lpt' }); K.ellipse(x, G0 - 650, 8, 8, iron, { lift: 2 });
    if (!o.off) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 3.3);
      const g = ctx.createRadialGradient(x, G0 - 570, 10, x, G0 - 420, 520); g.addColorStop(0, `rgba(255,220,140,${.9 * fl})`); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - 600, G0 - 1100, 1200, 1300); ctx.restore(); }
  };
  S.hydrant = (x) => { const G0 = S.GROUND; K.rect(x - 18, G0 - 80, 36, 80, '#a8322a', { lift: 4, key: 'hyd' }); K.ellipse(x, G0 - 82, 22, 12, '#a8322a', { lift: 3 }); K.ellipse(x, G0 - 92, 10, 10, '#8a2a22', { lift: 2 });
    K.rect(x - 30, G0 - 56, 60, 14, '#8a2a22', { lift: 3, key: 'hyd2' }); K.rect(x - 24, G0 - 8, 48, 8, '#7a2420', { lift: 2, key: 'hyd3' }); };
  S.barrel = (x) => { const G0 = S.GROUND; K.rect(x - 34, G0 - 96, 68, 96, '#6a6660', { lift: 5, key: 'brl' }); ctx.fillStyle = 'rgba(0,0,0,.3)'; for (const yy of [20, 50, 80]) ctx.fillRect(x - 34, G0 - 96 + yy, 68, 4);
    K.ellipse(x - 6, G0 - 100, 24, 10, '#efe6d0', { lift: 2 }); K.ellipse(x + 14, G0 - 104, 14, 8, '#c9b48a', { lift: 2 }); };
  S.posters = (x, y, seed = 1) => { const r = K.rng(seed); const P = [['VAUDEVILLE', 'TONIGHT', '#e8d9a8', '#a8241c'], ['OPERA DEI PUPI', 'ORLANDO', '#d9c49a', '#2a3a5a'], ['FESTA', 'S. GENNARO', '#efe3c8', '#3a5a2a']];
    P.forEach(([a, b, bg, fg], i) => { ctx.save(); ctx.translate(x + i * 40, y + i * 24); ctx.rotate((r() - .5) * .12); K.rect(-60, -80, 120, 160, bg, { lift: 2, key: 'pst' + i, shadow: .2 });
      S.text(a, 0, -40, { font: S.font(a.length > 10 ? 13 : 17), col: fg }); S.text(b, 0, 0, { font: S.font(20, 'type'), col: '#2a2018' }); ctx.fillStyle = fg; ctx.fillRect(-46, 26, 92, 4);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(30, 80); ctx.lineTo(60, 50); ctx.lineTo(60, 80); ctx.fill(); ctx.restore(); }); };
  // the Ferrante bakery front; o.sign text, o.dark for a closed shop
  S.bakery = (x, t, o = {}) => {
    const G0 = S.GROUND, wall = o.wall || '#7a4e3c', wood = '#3a2a20';
    K.rect(x, G0 - 440, 820, 440, wall, { lift: 8, key: 'bk' + (o.wall || '') }); S.brick(x, G0 - 440, 820, 440, .5);
    K.rect(x - 6, G0 - 440, 26, 440, K.shade(wall, -.2), { lift: 3, key: 'bkp1' }); K.rect(x + 800, G0 - 440, 26, 440, K.shade(wall, -.2), { lift: 3, key: 'bkp2' });
    K.rect(x - 10, G0 - 540, 840, 22, K.shade(wall, -.35), { lift: 4, key: 'bkcor' });
    // shop window: frame, glass, mullions, gold lettering, kick plate
    K.rect(x + 26, G0 - 356, 388, 286, wood, { lift: 4, key: 'bkwf' });
    K.rect(x + 40, G0 - 340, 360, 250, o.dark ? '#2e2a30' : '#f3d9a0', { lift: 1, key: 'bkw' + !!o.dark, shadow: .1 });
    if (!o.dark) { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x + 50, G0 - 150, 340, 8); ctx.fillRect(x + 50, G0 - 210, 340, 6);
      for (let k = 0; k < 6; k++) K.ellipse(x + 90 + k * 52, G0 - 165, 24, 13, '#c98a4b', { lift: 2 }); for (let k = 0; k < 4; k++) K.ellipse(x + 120 + k * 70, G0 - 228, 30, 18, '#b5763c', { lift: 2 });
      for (let k = 0; k < 3; k++) K.ellipse(x + 110 + k * 110, G0 - 118, 40, 16, '#d9a05a', { lift: 2 }); }
    ctx.fillStyle = wood; ctx.fillRect(x + 216, G0 - 340, 8, 250); ctx.fillRect(x + 40, G0 - 290, 360, 6);
    S.text('PANE · DOLCI', x + 220, G0 - 315, { font: S.font(26), col: o.dark ? '#8a7a5a' : '#b8862a' });
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(x + 60, G0 - 100); ctx.lineTo(x + 120, G0 - 280); ctx.lineTo(x + 140, G0 - 280); ctx.lineTo(x + 80, G0 - 100); ctx.fill();
    K.rect(x + 26, G0 - 70, 388, 70, '#4a3426', { lift: 3, key: 'bkkp' }); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; ctx.strokeRect(x + 40, G0 - 60, 170, 50); ctx.strokeRect(x + 230, G0 - 60, 170, 50);
    // door: frame, glass, panels, brass knob, step, transom
    const dc = o.door || '#3f5a4a';
    K.rect(x + 450, G0 - 360, 150, 360, wood, { lift: 4, key: 'bkdf' }); K.rect(x + 460, G0 - 340, 130, 340, dc, { lift: 2, key: 'bkd' + (o.door || '') });
    K.rect(x + 476, G0 - 324, 98, 140, o.dark ? '#2e2a30' : '#e9cf98', { lift: 1, key: 'bkdg' + !!o.dark, shadow: .1 }); ctx.fillStyle = dc; ctx.fillRect(x + 523, G0 - 324, 4, 140);
    ctx.strokeStyle = K.shade(dc, -.35); ctx.lineWidth = 3; ctx.strokeRect(x + 478, G0 - 160, 94, 60); ctx.strokeRect(x + 478, G0 - 90, 94, 70);
    K.ellipse(x + 572, G0 - 170, 7, 7, '#d9b45a', { lift: 1 }); K.rect(x + 440, G0 - 12, 170, 12, '#9a9088', { lift: 3, key: 'bkst' });
    S.text('117', x + 525, G0 - 348, { font: S.font(16, 'type'), col: '#d9b45a' });
    for (let k = 0; k < 9; k++) K.poly([[x + 20 + k * 70, G0 - 410], [x + 90 + k * 70, G0 - 410], [x + 100 + k * 70, G0 - 350], [x + 30 + k * 70, G0 - 350]], k % 2 ? '#e9dfc9' : (o.awning || '#a8322a'), { lift: 4, key: 'aw' + k + (o.awning || '') });
    ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(x + 65 + k * 70, G0 - 350, 35, 0, Math.PI); ctx.fill(); }
    ctx.strokeStyle = '#2b2523'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 40, G0 - 440); ctx.lineTo(x + 40, G0 - 520); ctx.moveTo(x + 620, G0 - 440); ctx.lineTo(x + 620, G0 - 520); ctx.stroke();
    K.rect(x + 60, G0 - 520, 540, 76, '#efe3c8', { lift: 5, key: 'sign' }); ctx.strokeStyle = '#a8322a'; ctx.lineWidth = 3; ctx.strokeRect(x + 70, G0 - 512, 520, 60);
    S.text(o.sign || 'PANETTERIA FERRANTE', x + 330, G0 - 481, { font: S.font(o.signSize || 44, 'type'), col: '#3b2e25' });
    if (o.posters !== false) S.posters(x + 680, G0 - 280, 3);
    if (o.snow !== false) { K.blob([[x + 30, G0 - 92], [x + 200, G0 - 104], [x + 410, G0 - 92], [x + 410, G0 - 84], [x + 30, G0 - 84]], '#f8f3e8', { lift: 2 });
      K.blob([[x + 10, G0 - 404], [x + 300, G0 - 420], [x + 640, G0 - 404], [x + 640, G0 - 398], [x + 10, G0 - 398]], '#f8f3e8', { lift: 2 }); }
  };
  // a ground plane: sidewalk slabs, granite curb, cobbled street, optional snow
  S.ground = (o = {}) => { const G0 = S.GROUND, walk = o.walk || '#bdb0a2';
    K.rect(-900, G0, 3800, 400, walk, { lift: 0, key: 'walk' + (o.walk || '') });
    ctx.strokeStyle = 'rgba(60,40,30,.22)'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = -900; k < 2900; k += 170) { ctx.moveTo(k, G0); ctx.lineTo(k - 14, G0 + 112); } ctx.moveTo(-900, G0 + 56); ctx.lineTo(2900, G0 + 56); ctx.stroke();
    K.rect(-900, G0 + 108, 3800, 20, K.shade(walk, .14), { lift: 3, key: 'curb' + (o.walk || '') });
    K.rect(-900, G0 + 126, 3800, 400, o.street || '#cfc6bd', { lift: 6, key: 'street' + (o.street || '') });
    S.overlay(cobblePat(), -900, G0 + 126, 3800, 400, .45, 0);
    if (o.snow) { K.blob([[-900, G0 + 4], [0, G0 - 8], [900, G0 + 2], [1800, G0 - 10], [2900, G0 + 2], [2900, G0 + 20], [-900, G0 + 20]], '#f4efe4', { lift: 2, key: 'snw1' });
      K.blob([[-900, G0 + 108], [200, G0 + 98], [1300, G0 + 104], [2900, G0 + 98], [2900, G0 + 140], [-900, G0 + 140]], '#eee8dc', { lift: 3, key: 'snw2' });
      ctx.strokeStyle = 'rgba(90,80,75,.35)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-900, G0 + 200); ctx.lineTo(2900, G0 + 190); ctx.moveTo(-900, G0 + 270); ctx.lineTo(2900, G0 + 262); ctx.stroke(); }
  };
  // Mulberry Street 1915, the full exterior (shot 1 of the demo, generalised)
  S.mulberry = (cam, t, o = {}) => {
    const night = o.night ?? true;
    S.sky(night ? '#2f3e5c' : '#b9c3c9', night ? '#8c7f86' : '#e6dcc8');
    S.layer(cam, .05, () => K.ellipse(1520, 160, 62, 62, night ? '#f6ecd2' : '#fff6dc', { lift: 4 }));
    S.skyline(cam, .15, night ? '#53607a' : '#9aa6b4');
    S.haze(.18, night ? '#9a8e98' : '#e8e0d0');
    S.layer(cam, .45, () => { S.tenement(-220, 520, 760, '#7d5e52', 3, t, { lit: night ? .45 : .1 }); S.tenement(330, 440, 820, '#6d5a5e', 5, t, { lit: night ? .4 : .1 }); S.tenement(1290, 520, 780, '#86604a', 7, t, { lit: night ? .5 : .1 }); S.tenement(1840, 480, 700, '#6f5550', 9, t, { lit: night ? .4 : .1 });
      S.laundry(760, 330, 1300, 350, t, 2, 1.1, 70); });
    S.haze(.1, night ? '#9a8e98' : '#e8e0d0');
    if (o.snow !== false) S.snow(cam, t, .3, 70, 11, 3);
    S.layer(cam, 1, () => { S.ground({ snow: o.snow !== false }); S.bakery(o.bakeryX ?? 40, t, o.bakery || {}); if (o.lamp !== false) S.lamp(o.lampX ?? 1330, t, { off: !night }); if (o.props !== false) { S.hydrant((o.lampX ?? 1330) + 120); S.barrel((o.bakeryX ?? 40) + 880); } if (o.front) o.front(); });
    if (o.snow !== false) S.snow(cam, t, 1.35, 40, 23, 6);
  };

  // ---------- interiors ----------
  const damask = () => pattern('damask', 60, 80, (g) => { g.fillStyle = '#c8bcb0'; g.beginPath(); g.moveTo(30, 18); g.lineTo(38, 40); g.lineTo(30, 62); g.lineTo(22, 40); g.fill();
    g.fillStyle = '#d8ccc0'; for (const [x, y] of [[30, 10], [30, 70], [14, 40], [46, 40]]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } g.fillStyle = '#e4dcd2'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.arc(60, 0, 5, 0, 7); g.arc(0, 80, 5, 0, 7); g.arc(60, 80, 5, 0, 7); g.fill(); });
  const planks = () => pattern('planks', 320, 40, (g) => { const r = K.rng(9); g.fillStyle = '#7a6a5a'; g.fillRect(0, 0, 320, 2); g.fillRect(110, 20, 2, 20); g.fillRect(260, 0, 2, 20);
    g.strokeStyle = 'rgba(150,130,110,.5)'; g.lineWidth = 1; for (let k = 0; k < 6; k++) { const y = 5 + r() * 30; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(100, y + 3, 200, y - 3, 320, y); g.stroke(); } });
  S.wallpaper = (cols = ['#7d4c3f', '#86564a'], w = 120, x0 = -700, span = 3600) => { for (let k = 0; k * w < span; k++) K.rect(x0 + k * w, -400, w / 2, 1900, cols[k % 2], { lift: 0, shadow: 0, key: 'wp' + k + cols[0] });
    S.overlay(damask(), x0, -400, span, 1900, .4, 0);
    ctx.save(); ctx.globalAlpha = .1; const r = K.rng(cols[0].length * 7 + w); ctx.fillStyle = '#3a2a1a'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(-300 + r() * 2600, r() * 900, 60 + r() * 120, 40 + r() * 90, 0, 0, 7); ctx.fill(); } ctx.restore(); };
  S.floor = (y, col = '#5a3e2e') => { K.rect(-900, y, 3800, 900, col, { lift: 6, key: 'fl' + col + y }); S.overlay(planks(), -900, y, 3800, 900, .55, 2);
    K.rect(-900, y - 26, 3800, 30, K.shade(col, -.25), { lift: 3, key: 'bb' + col + y }); };
  S.window = (x, y, w, h, o = {}) => {   // window with night/day outside, falling snow, optional curtains
    K.rect(x, y, w, h, o.out || '#2f3e5c', { lift: 3, key: 'win' + x + y });
    if (o.snowT != null) { const r = K.rng(x); ctx.fillStyle = '#f8f3e8'; for (let i = 0; i < 30; i++) { const yy = (r() * h + o.snowT * 60) % h; ctx.beginPath(); ctx.arc(x + 10 + r() * (w - 20), y + yy, 3, 0, 7); ctx.fill(); } }
    if (o.cross !== false) { K.rect(x + w / 2 - 6, y, 12, h, o.frame || '#5a3e2e', { lift: 2, key: 'wx' + x }); K.rect(x, y + h / 2 - 6, w, 12, o.frame || '#5a3e2e', { lift: 2, key: 'wy' + x }); }
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(x + 20, y + h * .45); ctx.lineTo(x + w * .3, y + 14); ctx.lineTo(x + w * .3 + 30, y + 14); ctx.lineTo(x + 50, y + h * .45); ctx.fill();
    const fr = o.frame || '#5a3e2e'; K.rect(x - 16, y - 16, w + 32, 18, fr, { lift: 3, key: 'wtop' + x }); K.rect(x - 16, y - 16, 18, h + 16, fr, { lift: 3, key: 'wl' + x }); K.rect(x + w - 2, y - 16, 18, h + 16, fr, { lift: 3, key: 'wr' + x });
    K.rect(x - 14, y + h - 4, w + 28, 22, fr, { lift: 4, key: 'sill' + x });
    if (o.curtain !== false) { ctx.save(); ctx.globalAlpha = .85; K.poly([[x - 30, y - 30], [x + w * .28, y - 30], [x + w * .12, y + h * .5], [x + w * .2, y + h + 10], [x - 30, y + h + 10]], '#efe6d2', { lift: 4, key: 'cu1' + x });
      K.poly([[x + w + 30, y - 30], [x + w * .72, y - 30], [x + w * .88, y + h * .5], [x + w * .8, y + h + 10], [x + w + 30, y + h + 10]], '#efe6d2', { lift: 4, key: 'cu2' + x }); ctx.restore();
      K.rect(x - 50, y - 44, w + 100, 14, '#3a2a20', { lift: 4, key: 'rod' + x }); }
  };
  // bakery interior: oven, counter, flour tin, Petrosino photo above the counter, street door
  S.bakeryIn = (cam, t, o = {}) => {
    S.fill('#3a2a22');
    S.layer(cam, .7, () => {
      S.wallpaper(['#c9b28c', '#bfa780'], 90);
      // oven: brick arch with fire
      K.rect(1180, 180, 620, 720, '#8a5a44', { lift: 8, key: 'ovb' });
      for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) K.rect(1190 + i * 100 + (j % 2) * 50, 190 + j * 78, 94, 72, j % 2 ? '#93604a' : '#86573f', { lift: 0, shadow: 0, key: `br${i}_${j}` });
      ctx.save(); ctx.beginPath(); ctx.arc(1490, 640, 200, Math.PI, 0); ctx.lineTo(1690, 820); ctx.lineTo(1290, 820); ctx.closePath(); ctx.fillStyle = '#1a0f0a'; ctx.fill(); ctx.restore();
      if (o.fire !== false) { const fl = t * 8; for (let k = 0; k < 7; k++) { const fx = 1340 + k * 50, fh = 90 + 50 * Math.sin(fl + k * 1.7) * Math.sin(fl * .7 + k); K.poly([[fx - 30, 820], [fx + 30, 820], [fx + 6, 820 - fh], [fx, 820 - fh - 20], [fx - 10, 820 - fh * .8]], k % 2 ? '#f2a03a' : '#e8642a', { lift: 0, shadow: 0, smooth: true }); }
        S.glow(1490, 720, 700, 'rgba(255,150,60,A)', .7); }
      // shelves with loaves
      K.rect(80, 300, 900, 22, '#5a3e2e', { lift: 4, key: 'sh1' }); K.rect(80, 470, 900, 22, '#5a3e2e', { lift: 4, key: 'sh2' });
      for (let k = 0; k < 9; k++) { K.ellipse(140 + k * 95, 272, 40, 26, k % 3 ? '#c98a4b' : '#b5763c', { lift: 3 }); K.ellipse(140 + k * 95, 442, 42, 24, k % 2 ? '#d49a58' : '#b5763c', { lift: 3 }); }
      // flour sacks by the oven, a bread peel, a wall calendar, a hanging lamp
      ctx.save(); ctx.translate(1120, 430); ctx.rotate(.18); K.rect(-10, -260, 20, 300, '#9a7a4a', { lift: 4, key: 'peel' }); K.blob([[-60, 40], [60, 40], [70, 140], [-70, 140]], '#a8864e', { lift: 4 }); ctx.restore(); K.ellipse(1166, 176, 7, 7, '#2a2220', { lift: 2 });
      K.rect(900, 140, 140, 180, '#f2ead6', { lift: 4, key: 'cal1' }); K.rect(900, 140, 140, 40, '#a8241c', { lift: 1, key: 'cal2', shadow: 0 }); S.text(o.year || '1915', 970, 160, { font: S.font(22), col: '#f2ead6' });
      ctx.fillStyle = '#6a5a4a'; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) ctx.fillRect(912 + i * 25, 196 + j * 28, 14, 12);
      ctx.strokeStyle = '#2a2220'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(700, -400); ctx.lineTo(700, 40); ctx.stroke(); K.poly([[640, 40], [760, 40], [730, 0], [670, 0]], '#3a4a3a', { lift: 4, key: 'plamp' }); K.ellipse(700, 46, 22, 12, '#f6d98c', { lift: 1 });
      // Petrosino: a newspaper photo pinned above the counter
      if (o.photo !== false) S.petrosino(560, 120, .9, o.yellow || 0);
    });
    S.layer(cam, 1, () => {
      if (o.behind) o.behind();
      // counter
      K.rect(-200, 640, 1300, 80, '#6a4a34', { lift: 8, key: 'ctop' }); K.rect(-180, 700, 1260, 500, '#7a573e', { lift: 6, key: 'cfront' });
      for (let k = 0; k < 5; k++) { K.rect(-150 + k * 250, 740, 200, 300, '#6a4a34', { lift: 2, key: 'cp' + k }); ctx.strokeStyle = 'rgba(255,230,190,.15)'; ctx.lineWidth = 3; ctx.strokeRect(-130 + k * 250, 760, 160, 260); }
      ctx.fillStyle = 'rgba(255,230,190,.18)'; ctx.fillRect(-200, 640, 1300, 6);
      // brass cash register and a bread basket on the counter
      K.rect(10, 520, 170, 120, '#b8862a', { lift: 6, key: 'reg1' }); K.poly([[20, 520], [170, 520], [150, 470], [40, 470]], '#c9a24a', { lift: 4, key: 'reg2' }); K.rect(60, 480, 70, 30, '#f2ead6', { lift: 1, key: 'reg3' }); S.text('0.05', 95, 496, { font: S.font(16, 'type') });
      ctx.fillStyle = '#7a5a1a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(45 + i * 34, 560 + j * 34, 9, 0, 7); ctx.fill(); }
      K.blob([[680, 640], [840, 640], [820, 590], [700, 590]], '#9a7a4a', { lift: 4 }); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(700, 600 + k * 11); ctx.lineTo(825, 600 + k * 11); ctx.stroke(); }
      K.ellipse(740, 585, 36, 18, '#c98a4b', { lift: 3 }); K.ellipse(785, 580, 30, 16, '#b5763c', { lift: 3 });
      if (o.tin !== false) { K.rect(880, 560, 120, 100, '#b8b8b0', { lift: 5, key: 'tin' }); K.rect(870, 548, 140, 24, '#9a9a92', { lift: 4, key: 'tinl' }); S.text('FARINA', 940, 615, { font: S.font(22, 'type'), col: '#3a3a3a' }); }
      if (o.front) o.front();
    });
    S.dust(cam, t, .9, 40, 3, 'rgba(255,250,240,.55)');
  };
  S.petrosino = (x, y, sc, yellow = 0) => {   // newspaper clipping portrait of Joe Petrosino (sepia, paper)
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(.03);
    const paper = yellow ? '#e6d29a' : '#f0e8d4';
    K.rect(0, 0, 260, 320, paper, { lift: 5, key: 'pet' + yellow });
    K.rect(20, 20, 220, 220, yellow ? '#c9b278' : '#d9ccb0', { lift: 0, shadow: 0, key: 'petp' + yellow });
    ctx.save(); ctx.translate(130, 160); ctx.scale(1.2, 1.2);
    K.head({ skin: yellow ? '#b39060' : '#c6a888', headR: 52, hairCol: '#3a2e24', hat: 'bowler', hatCol: '#3a2e24', moustache: 1, moustacheCol: '#3a2e24', jaw: 1.25, iris: '#2a2018', eyeSize: .85, age: 45 }, K.EXPR.cold, { blink: 0 });
    ctx.restore();
    S.text('JOE PETROSINO', 130, 268, { font: S.font(22), col: '#2a2018' }); S.text('1860 – 1909', 130, 296, { font: S.font(18, 'type'), col: '#4a3a2a' });
    ctx.restore();
  };
  // tenement room: two rooms, kitchen is the bedroom
  S.room = (cam, t, o = {}) => {
    S.fill('#2e2422');
    S.layer(cam, .7, () => {
      S.wallpaper(o.paper || ['#8c7a5e', '#857256'], 80);
      S.window(1300, 160, 360, 420, { out: o.out || '#2f3e5c', snowT: o.snow ? t : null });
      // stove with pot
      K.rect(200, 520, 300, 380, '#2a2a2e', { lift: 8, key: 'stove' }); K.rect(180, 500, 340, 40, '#3a3a40', { lift: 4, key: 'stovet' }); K.rect(300, 120, 60, 400, '#2a2a2e', { lift: 4, key: 'pipe' });
      K.blob([[260, 500], [420, 500], [410, 420], [270, 420]], '#5a5a62', { lift: 4 });
      if (o.steam !== false) for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; ctx.save(); ctx.globalAlpha = .25 * (1 - ph); K.curveLine([330 + k * 20, 410 - ph * 150], [350 + Math.sin(t * 2 + k) * 30, 360 - ph * 150], [335 + k * 12, 310 - ph * 150], '#ffffff', 16, 1, 5); ctx.restore(); }
      // shelf with dishes, a wedding photo, a calendar
      K.rect(560, 380, 360, 16, '#5a3e2e', { lift: 4, key: 'rsh' }); for (let k = 0; k < 4; k++) K.ellipse(600 + k * 60, 350, 26, 30, ['#e8e0cc', '#c9d3d9', '#e8e0cc', '#a8b8c0'][k], { lift: 3 });
      K.rect(840, 330, 50, 50, '#8a6a4a', { lift: 3, key: 'jar' }); K.rect(960, 200, 150, 190, '#c9a25a', { lift: 5, key: 'wph' }); K.rect(975, 215, 120, 160, '#d9c9a6', { lift: 1, key: 'wph2' });
      ctx.fillStyle = '#6a5a4a'; ctx.beginPath(); ctx.arc(1012, 270, 16, 0, 7); ctx.arc(1058, 266, 17, 0, 7); ctx.fill(); ctx.fillRect(992, 288, 40, 80); ctx.fillStyle = '#f2ead6'; ctx.beginPath(); ctx.moveTo(1040, 286); ctx.lineTo(1078, 286); ctx.lineTo(1088, 370); ctx.lineTo(1030, 370); ctx.fill();
      // crucifix + saint card
      K.rect(760, 180, 14, 80, '#4a3020', { lift: 3, key: 'cr1' }); K.rect(740, 200, 54, 14, '#4a3020', { lift: 3, key: 'cr2' });
    });
    S.layer(cam, 1, () => { S.floor(900, '#6a4e3a'); K.ellipse(760, 960, 380, 50, '#8a4a3a', { lift: 2 }); ctx.strokeStyle = 'rgba(240,220,180,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(760, 960, 330, 38, 0, 0, 7); ctx.ellipse(760, 960, 270, 28, 0, 0, 7); ctx.stroke();
      if (o.bed !== false) { K.rect(900, 720, 520, 120, '#d9cdb2', { lift: 6, key: 'bed' }); K.rect(900, 680, 520, 60, '#b8a888', { lift: 4, key: 'bedq' }); K.rect(890, 840, 30, 70, '#4a3020', { lift: 3, key: 'bl1' }); K.rect(1400, 840, 30, 70, '#4a3020', { lift: 3, key: 'bl2' }); }
      if (o.table !== false) { K.rect(-100, 760, 700, 40, '#7a573e', { lift: 6, key: 'tt' }); K.rect(-60, 800, 30, 140, '#6a4a34', { lift: 3, key: 'tl1' }); K.rect(540, 800, 30, 140, '#6a4a34', { lift: 3, key: 'tl2' }); }
      if (o.front) o.front(); });
    S.glow(o.lampX ?? 600, o.lampY ?? 300, 900, 'rgba(255,200,120,A)', .65);
  };

  // ---------- graphics ----------
  // paper map of lower Manhattan; hl: 0..1 highlight of the Lower East Side
  S.map = (cam, t, o = {}) => {
    S.fill('#d9c9a6');
    S.layer(cam, .6, () => { // water texture
      ctx.save(); ctx.strokeStyle = 'rgba(80,110,140,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { ctx.beginPath(); for (let x = -400; x < 2400; x += 40) ctx.lineTo(x, i * 40 - 200 + Math.sin(x * .02 + i + t) * 6); ctx.stroke(); } ctx.restore(); });
    S.layer(cam, 1, () => {
      // Manhattan as a tapering paper island
      K.poly([[700, -300], [1250, -300], [1300, 200], [1360, 480], [1300, 760], [1180, 980], [1000, 1080], [860, 990], [800, 760], [760, 420], [720, 100]], '#efe3c8', { lift: 10, key: 'manh' });
      K.poly([[-400, -300], [560, -300], [620, 400], [560, 1400], [-400, 1400]], '#e6d8b8', { lift: 8, key: 'nj' });
      K.poly([[1480, -300], [2400, -300], [2400, 1400], [1300, 1400], [1420, 1100], [1500, 700], [1440, 300]], '#e6d8b8', { lift: 8, key: 'bk' });
      S.text('MANHATTAN', 1030, 220, { font: S.font(40), col: '#5a4a3a', rot: -.2 }); S.text('BROOKLYN', 1800, 760, { font: S.font(36), col: '#6a5a4a' }); S.text('NEW JERSEY', 200, 560, { font: S.font(36), col: '#6a5a4a' }); S.text('HUDSON', 650, 700, { font: S.font(24, 'type'), col: '#4a6a8a', rot: -1.5 });
      // street grid lines
      ctx.save(); ctx.strokeStyle = 'rgba(120,100,80,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(760 + i * 28, 300); ctx.lineTo(820 + i * 22, 1000); ctx.stroke(); } for (let j = 0; j < 22; j++) { ctx.beginPath(); ctx.moveTo(740, 300 + j * 32); ctx.lineTo(1330, 280 + j * 32); ctx.stroke(); } ctx.restore();
      const hl = o.hl || 0; if (hl > 0) { ctx.save(); ctx.globalAlpha = hl; K.poly([[1040, 700], [1240, 690], [1260, 860], [1150, 960], [1030, 900]], '#c94b3a', { lift: 4, key: 'les' }); ctx.restore();
        S.text('LOWER EAST SIDE', 1150, 820, { font: S.font(26), col: '#fbf5e6', alpha: hl });
        if (o.dot) { const p = .5 + .5 * Math.sin(t * 5); K.ellipse(1080, 790, 14 + p * 4, 14 + p * 4, '#2a2018', { lift: 3 }); S.label('MULBERRY ST.', 1100, 740, hl, { size: 22 }); } }
      if (o.extra) o.extra();
    });
  };
  // newspaper front page: chapter card. k: unfold progress 0..1
  S.paper = (t, o) => {
    const k = o.k ?? 1; S.fill(o.bg || '#2a2220');
    S.layer({ z: 1 + .04 * t }, 1, () => {
      ctx.save(); ctx.translate(W / 2, H / 2); const spin = (1 - ease(k)) * 4 * Math.PI; ctx.rotate(spin + (o.rot ?? -.04)); const sc = lerp(.05, 1, ease(k)); ctx.scale(sc, sc);
      K.rect(-560, -470, 1120, 940, '#f2ead6', { lift: 18, key: 'np' });
      S.text(o.name || 'THE WORLD', 0, -395, { font: S.font(84, 'serif', 900), col: '#1b1410' });
      ctx.fillStyle = '#1b1410'; ctx.fillRect(-520, -340, 1040, 5); ctx.fillRect(-520, -300, 1040, 2);
      S.text(o.dateline || 'NEW YORK', -500, -320, { font: S.font(20, 'type'), col: '#3a2e25', align: 'left' }); S.text(o.price || 'ONE CENT', 500, -320, { font: S.font(20, 'type'), col: '#3a2e25', align: 'right' });
      S.text(o.kicker || 'CHAPTER ONE', 0, -235, { font: S.font(40, 'type'), col: '#3a2e25' });
      S.text(o.title, 0, -120, { font: S.font(o.titleSize || 150, 'serif', 900), col: '#a8241c' });
      ctx.fillStyle = '#1b1410'; ctx.fillRect(-520, -20, 1040, 3);
      // fake columns with a picture box
      ctx.fillStyle = 'rgba(40,30,20,.28)'; for (let c = 0; c < 3; c++) for (let l = 0; l < 14; l++) { if (c === 1 && l < 9) continue; ctx.fillRect(-500 + c * 350, 20 + l * 30, 300 - (l * 37 % 60), 10); }
      K.rect(-140, 20, 280, 250, '#d9ccb0', { lift: 0, shadow: 0, key: 'npic' }); if (o.pic) { ctx.save(); ctx.beginPath(); ctx.rect(-140, 20, 280, 250); ctx.clip(); o.pic(); ctx.restore(); }
      S.text(o.year, 380, -230, { font: S.font(46, 'type'), col: '#3a2e25' });
      ctx.restore();
    });
  };

  // a flat shadow silhouette of whatever fn draws (offscreen, then filled)
  let silC = null;
  S.silhouette = (fn, col = 'rgba(10,6,4,.6)') => {
    silC = silC || document.createElement('canvas'); silC.width = W; silC.height = H; const g = silC.getContext('2d'); const m = ctx.getTransform();
    const main = ctx; S.use(g); g.setTransform(m); fn(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    S.use(main); main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.drawImage(silC, 0, 0); main.restore();
  };
  // ---------- final grade ----------
  S.grade = (o = {}) => {
    const v = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, o.vig || 'rgba(50,28,10,.42)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };
  S.wipe = (w) => {  // torn paper sheet sweeping across; fully covers at w = .5
    if (w <= 0 || w >= 1) return; const x = lerp(-120, 2 * W + 720, w);
    const sheet = [[-W - 600, -50], [0, -50], [60, 200], [-30, 420], [50, 640], [-20, 860], [40, 1130], [-W - 600, 1130], [-W - 650, 900], [-W - 560, 640], [-W - 640, 380], [-W - 570, 150]];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, 0); K.poly(sheet, '#e9dcc0', { lift: 14, key: 'wipe', wob: 10 }); ctx.restore();
  };
  G.S = S; G.seg = seg; G.ease = ease; G.lerp = lerp; G.W = W; G.H = H;
})(window);
