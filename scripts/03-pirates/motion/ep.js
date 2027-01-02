// Episode-specific sets for "Born Poor in 1700s London (and Became a Pirate)"
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K;
  const C = () => K.ctx();
  const MAIN = () => document.getElementById('c').getContext('2d');
  window.E = {};
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  E.clamp = clamp;

  // fade a group of paper pieces as one flat layer (no overlapping limbs showing through)
  let ghostC = null;
  E.ghost = (a, fn) => { if (a <= 0) return; if (a >= 1) { fn(); return; }
    ghostC = ghostC || document.createElement('canvas'); ghostC.width = W; ghostC.height = H; const g = ghostC.getContext('2d'); const main = C(); const m = main.getTransform();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(m); S.use(g); fn(); S.use(main);
    main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha *= a; main.drawImage(ghostC, 0, 0); main.restore(); };

  // ---------- palettes ----------
  E.PAL = {
    thames:   { sky: ['#a9b0a8', '#dcd8c6'], water: ['#8a9084', '#79806f', '#6a7062', '#5a6052'], sun: null, haze: '#d8d4c4' },
    carib:    { sky: ['#6fb4d4', '#e6f0e2'], water: ['#44a8b0', '#3598a2', '#268290', '#1c6e7c'], sun: ['#fff6d8', 1560, 170], haze: '#e8f4f0' },
    atlantic: { sky: ['#86aac4', '#e2e6dc'], water: ['#5a86a0', '#4a7892', '#3e6a84', '#325c74'], sun: ['#fff4dc', 1500, 190], haze: '#dfe6e4' },
    dusk:     { sky: ['#e08a5a', '#f8d8a0'], water: ['#d08a64', '#b0705a', '#8e5a50', '#6e4646'], sun: ['#fff0c0', 1380, 560], haze: '#f4c890' },
    night:    { sky: ['#0c1630', '#2a3a5c'], water: ['#1c2a46', '#16233c', '#111c32', '#0c1628'], moon: [1540, 170], haze: '#2a3a5c' },
    storm:    { sky: ['#2e343c', '#5e6468'], water: ['#3a4a52', '#2e3c46', '#24323a', '#1a262e'], haze: '#5e6468' },
    dawn:     { sky: ['#b4b8bc', '#f0dcc0'], water: ['#a0a098', '#8e8e86', '#7c7c74', '#6a6a62'], sun: ['#fff2d8', 1500, 520], haze: '#e8dccc' },
    grey:     { sky: ['#9aa0a4', '#c8ccc8'], water: ['#7a848a', '#6a747a', '#5c666c', '#4e585e'], haze: '#c0c4c0' },
  };
  E.pal = p => typeof p === 'string' ? E.PAL[p] : p || E.PAL.atlantic;

  // sky with sun or moon and drifting paper clouds
  E.sky = (cam, t, pal, o = {}) => { const P = E.pal(pal); S.sky(P.sky[0], P.sky[1]);
    S.layer(cam, .02, () => { const c = C();
      if (P.moon) { const r = K.rng(5); c.fillStyle = '#f4efe0'; for (let i = 0; i < 150; i++) { c.globalAlpha = (.3 + r() * .6) * (o.stars ?? 1); c.beginPath(); c.arc(r() * 2400 - 240, r() * 600, .8 + r() * 1.8, 0, 7); c.fill(); } c.globalAlpha = 1;
        if (o.moon !== false) { S.glow(P.moon[0], P.moon[1], 220, 'rgba(230,236,255,A)', .35, 'screen'); K.ellipse(P.moon[0], P.moon[1], 50, 50, '#efe9d0', { lift: 4 }); } }
      if (P.sun && o.sun !== false) { S.glow(P.sun[1], P.sun[2], 380, 'rgba(255,240,200,A)', .55, 'screen'); K.ellipse(P.sun[1], P.sun[2], 70, 70, P.sun[0], { lift: 0, shadow: 0 }); }
    });
    if (o.clouds !== false) S.layer(cam, .06, () => { const r = K.rng(o.seed || 11), col = P.moon ? '#3a4a6a' : K.shade(P.sky[1], .25);
      for (let i = 0; i < (o.nClouds || 6); i++) { const x = ((r() * 2600 + t * (6 + r() * 8)) % 2800) - 440, y = 80 + r() * 300, w = 160 + r() * 260;
        C().save(); C().globalAlpha = P.moon ? .5 : .75; K.blob([[x - w, y + 20], [x - w * .6, y - 30], [x - w * .1, y - 50], [x + w * .4, y - 36], [x + w, y + 18], [x + w * .3, y + 32], [x - w * .4, y + 30]], col, { lift: 3, shadow: .12 }); C().restore(); } });
  };
  const waveY = (x, t, i, amp, sp) => Math.sin(x * .011 + t * (.9 + i * .25) + i * 1.7) * amp + Math.sin(x * .027 - t * 1.4 + i) * amp * .45;
  // back water: from horizon y0 down; n strips; returns nothing
  E.seaBack = (cam, t, pal, y0 = 600, o = {}) => { const P = E.pal(pal), cols = P.water;
    S.layer(cam, .12, () => { const c = C(); c.fillStyle = cols[0]; c.fillRect(-1400, y0, 4700, 1600); if (o.farLand) o.farLand(y0);
      c.save(); c.globalAlpha = .35; c.fillStyle = P.haze; c.fillRect(-1400, y0 - 6, 4700, 14); c.restore();
      if (P.sun || P.moon) { const sx = P.sun ? P.sun[1] : P.moon[0]; c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(0, y0, 0, y0 + 420); g.addColorStop(0, 'rgba(255,240,210,.45)'); g.addColorStop(1, 'rgba(255,240,210,0)'); c.fillStyle = g;
        for (let k = 0; k < 18; k++) { const yy = y0 + 8 + k * 22, ww = 60 + k * 18 + Math.sin(t * 2 + k) * 20; c.fillRect(sx - ww / 2 + Math.sin(t + k * 1.3) * 14, yy, ww, 4 + k * .3); } c.restore(); } });
    [1, 2].forEach(i => S.layer(cam, .2 + i * .14, () => { const c = C(), yy = y0 + 30 + i * 40, amp = 3 + i * 2; c.fillStyle = cols[Math.min(i, cols.length - 1)];
      c.beginPath(); c.moveTo(-1400, 2200); for (let x = -1400; x <= 3300; x += 40) c.lineTo(x, yy + waveY(x, t, i, amp)); c.lineTo(3300, 2200); c.fill();
      c.strokeStyle = P.moon ? 'rgba(200,215,235,.10)' : 'rgba(255,255,255,.22)'; c.lineWidth = 2; c.beginPath(); for (let x = -1400; x <= 3300; x += 40) c.lineTo(x, yy + waveY(x, t, i, amp)); c.stroke(); })); };
  // front water strip over hulls at depth p; y: water line
  E.seaFront = (cam, t, pal, y = 820, p = 1, o = {}) => { const P = E.pal(pal), cols = P.water, col = o.col || cols[cols.length - 1];
    S.layer(cam, p, () => { const c = C(), amp = o.amp ?? 10; c.fillStyle = col; c.beginPath(); c.moveTo(-1400, 2400);
      for (let x = -1400; x <= 3300; x += 30) c.lineTo(x, y + waveY(x, t, 3, amp)); c.lineTo(3300, 2400); c.fill();
      c.strokeStyle = P.moon ? 'rgba(200,215,235,.18)' : 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.beginPath(); for (let x = -1400; x <= 3300; x += 30) c.lineTo(x, y + waveY(x, t, 3, amp)); c.stroke();
      // foam flecks
      const r = K.rng(o.seed || 3); c.fillStyle = P.moon ? 'rgba(200,215,235,.2)' : 'rgba(255,255,255,.4)'; for (let i = 0; i < 40; i++) { const x = ((r() * 4700 + t * 30 * (r() - .3)) % 4700) - 1400, yy = y + 20 + r() * 300; c.beginPath(); c.ellipse(x, yy + waveY(x, t, 4, 6), 10 + r() * 24, 2.5, 0, 0, 7); c.fill(); } }); };

  // ---------- flags ----------
  E.flag = (x, y, w, t, kind = 'jolly', o = {}) => { const c = C(), h = w * .66; c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1); c.scale(w / 200, w / 200);
    const wave = k => Math.sin(t * 5 + k * 4) * 10 * k;
    const shape = []; for (let i = 0; i <= 8; i++) shape.push([i * 25, wave(i / 8)]); for (let i = 8; i >= 0; i--) shape.push([i * 25, 132 + wave(i / 8) * 1.1]);
    c.beginPath(); shape.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath();
    const col = { jolly: '#141214', union: '#e8e2d6', navy: '#b82820', spain: '#efe8d8', france: '#efe8d8', white: '#f2eee4' }[kind] || kind;
    c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 6; c.shadowOffsetY = 4; c.fillStyle = col; c.fill(); c.restore(); c.save(); c.clip();
    const sk = (px, py) => [px, py + wave(px / 200)];
    if (kind === 'jolly') { const [sx, sy] = sk(100, 56); c.fillStyle = '#f2ede0'; c.beginPath(); c.ellipse(sx, sy - 6, 26, 24, 0, 0, 7); c.fill(); c.fillRect(sx - 14, sy + 8, 28, 16);
      c.fillStyle = '#141214'; c.beginPath(); c.ellipse(sx - 10, sy - 6, 7, 8, 0, 0, 7); c.ellipse(sx + 10, sy - 6, 7, 8, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(sx, sy + 2); c.lineTo(sx - 4, sy + 9); c.lineTo(sx + 4, sy + 9); c.fill();
      for (let k = -1; k <= 1; k++) c.fillRect(sx + k * 8 - 1.5, sy + 14, 3, 10);
      c.strokeStyle = '#f2ede0'; c.lineWidth = 10; c.lineCap = 'round'; const [bx, by] = sk(100, 100); c.beginPath(); c.moveTo(bx - 50, by - 14); c.lineTo(bx + 50, by + 18); c.moveTo(bx - 50, by + 18); c.lineTo(bx + 50, by - 14); c.stroke(); }
    if (kind === 'union') { c.strokeStyle = '#1c2a5a'; c.lineWidth = 40; c.beginPath(); c.moveTo(-10, -10); c.lineTo(210, 150); c.moveTo(210, -10); c.lineTo(-10, 150); c.stroke(); c.strokeStyle = '#efe8dc'; c.lineWidth = 36; c.beginPath(); c.moveTo(100, -20); c.lineTo(100, 160); c.moveTo(-20, 66 + wave(.5)); c.lineTo(220, 66 + wave(.5)); c.stroke(); c.strokeStyle = '#b82820'; c.lineWidth = 20; c.stroke(); }
    if (kind === 'navy') { c.fillStyle = '#efe8dc'; c.fillRect(0, -20, 80, 80); c.fillStyle = '#b82820'; c.fillRect(32, -20, 16, 80); c.fillRect(0, 22, 80, 14); }
    if (kind === 'spain') { c.strokeStyle = '#b82820'; c.lineWidth = 14; c.beginPath(); c.moveTo(30, 0); c.lineTo(170, 132); c.moveTo(170, 0); c.lineTo(30, 132); c.stroke(); }
    if (kind === 'france') { c.fillStyle = '#c9a44a'; for (const [fx, fy] of [[60, 40], [140, 40], [100, 96]]) { const [a, b] = sk(fx, fy); c.beginPath(); c.ellipse(a, b, 9, 16, 0, 0, 7); c.fill(); } }
    if (kind === 'white') { }
    c.restore(); c.restore(); };

  // ---------- sailing ship, side view, bow to the right ----------
  // o: masts 1|2|3, guns n, col hull, stripe, sail, flag kind, flagAt 'main'|'stern', broken, heel, roll, fire [t0...], lights, furl 0..1, name
  E.ship = (x, y, sc, t, o = {}) => { const c = C(); const L = o.len || (o.masts === 1 ? 560 : o.masts === 2 ? 680 : 820), masts = o.masts || 3, hull = o.col || '#5a3a24', stripe = o.stripe || '#c9a45a', sail = o.sail || '#efe6cf';
    const seed = o.seed || x, roll = (o.roll ?? .025) * Math.sin(t * .9 + seed * .01), bob = Math.sin(t * 1.1 + seed * .02) * 6 * (o.bob ?? 1);
    c.save(); c.translate(x, y + bob); c.rotate(roll + (o.heel || 0)); c.scale(sc * (o.flip ? -1 : 1), sc);
    const hl = L / 2, hh = o.masts === 1 ? 90 : 120;
    const mastX = masts === 1 ? [-L * .08] : masts === 2 ? [-L * .18, L * .16] : [-L * .3, -L * .02, L * .24];
    const mastH = masts === 1 ? 520 : masts === 2 ? 540 : 620;
    // rigging behind sails
    const mainI = masts === 3 ? 1 : 0;
    c.save(); c.strokeStyle = 'rgba(40,30,20,.55)'; c.lineWidth = 2.2;
    mastX.forEach((mx, i) => { if (o.broken && i === mainI) return; const top = -hh - mastH * (i === mainI ? 1 : .88); c.beginPath(); c.moveTo(mx, top); c.lineTo(mx - 120, -hh + 6); c.moveTo(mx, top); c.lineTo(mx + 120, -hh + 6); c.moveTo(mx, top * .7); c.lineTo(mx - 90, -hh + 6); c.stroke(); });
    c.beginPath(); c.moveTo(mastX[mastX.length - 1], -hh - mastH * .86); c.lineTo(hl + 220, -hh + 10); c.stroke(); c.restore();
    // masts and sails
    mastX.forEach((mx, i) => { if (o.broken && i === mainI) { K.rect(mx - 9, -hh - 90, 18, 90, '#4a3220', { lift: 3, key: 'stump' }); return; }
      const mh = mastH * (i === mainI ? 1 : .88), top = -hh - mh; K.rect(mx - 8, top, 16, mh, '#4a3220', { lift: 3, key: 'mast' + i + masts });
      const furl = o.furl || 0, tiers = masts === 1 ? 1 : 3;
      if (masts === 1) { // fore-and-aft gaff mainsail + jib
        const b = Math.sin(t * 1.6 + seed) * 8, f = 1 - furl;
        K.blob([[mx + 10, top + 40], [mx + 10, -hh - 30], [mx + 10 - 360 * f, -hh - 24], [mx - 330 * f - b, top + 200 + (1 - f) * 100], [mx - 250 * f, top + 60]], sail, { lift: 5 });
        K.line([[mx + 10, -hh - 28], [mx - 380 * f, -hh - 22]], '#4a3220', 7);
        K.blob([[mx + 14, top + 30], [mx + 20, -hh - 20], [hl + 180 - b, -hh + 2], [mx + 160 + b, top + 160]], K.shade(sail, -.04), { lift: 5 });
      } else for (let k = 0; k < tiers; k++) { const y1 = top + 30 + k * mh * .3, y2 = y1 + mh * .27, w1 = (110 - k * -18) * (i === mainI ? 1.1 : 1), w2 = w1 * 1.15, b = (Math.sin(t * 1.5 + seed + k + i) * 6 + 20) * (1 - furl);
        K.rect(mx - w1 - 14, y1 - 6, (w1 + 14) * 2, 11, '#4a3220', { lift: 2, key: 'yard' + k + i + masts });
        if (furl < .98) { const yb = lerp(y2, y1 + 10, furl); K.blob([[mx - w1, y1 + 2], [mx + w1, y1 + 2], [mx + w2 + b * .3, yb], [mx, yb + b * (o.flip ? .4 : .6)], [mx - w2 + b * .3, yb]], k % 2 ? K.shade(sail, -.05) : sail, { lift: 4 });
          if (o.sailMark && i === mainI && k === 1) o.sailMark(mx, (y1 + yb) / 2); }
        else K.rect(mx - w1, y1 + 2, w1 * 2, 12, K.shade(sail, -.1), { lift: 2, key: 'furl' + k + i }); }
      // crow's nest
      if (i === mainI && masts > 1) K.rect(mx - 26, top + mh * .3 + 10, 52, 14, '#4a3220', { lift: 3, key: 'nest' + masts });
    });
    // jib sails for square riggers
    if (masts > 1 && !(o.furl > .5)) { const fx = mastX[mastX.length - 1], top = -hh - mastH * .82; K.blob([[fx + 14, top + 40], [hl + 200, -hh + 4], [fx + 60, -hh - 30]], K.shade(sail, -.03), { lift: 4 }); }
    // bowsprit
    K.poly([[hl - 30, -hh + 20], [hl + 240, -hh - 40], [hl + 244, -hh - 30], [hl - 20, -hh + 36]], '#4a3220', { lift: 3, key: 'bsp' + masts });
    if (o.bowHead) o.bowHead(hl + 240, -hh - 40);
    // hull
    const sternH = masts === 1 ? hh + 20 : hh + 60;
    K.poly([[-hl, -sternH], [-hl + 90, -sternH], [-hl + 110, -hh], [hl - 40, -hh], [hl + 30, -hh - 26], [hl + 10, -hh * .3], [hl - 60, 30], [-hl + 60, 40], [-hl - 20, -hh * .3]], hull, { lift: 7, key: 'hull' + masts + hull });
    c.save(); c.globalAlpha = .9; K.poly([[-hl - 6, -hh * .55], [hl + 14, -hh * .65], [hl + 10, -hh * .52], [-hl - 2, -hh * .42]], stripe, { lift: 2, key: 'str' + masts + stripe }); c.restore();
    c.save(); c.globalAlpha = .22; c.strokeStyle = '#1a0e06'; c.lineWidth = 2; for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(-hl + 10, -hh + k * 26); c.quadraticCurveTo(0, -hh + k * 26 + 8, hl - 10 - k * 10, -hh + k * 24); c.stroke(); } c.restore();
    // stern windows and lantern
    for (let k = 0; k < 3; k++) K.rect(-hl + 6 + k * 24, -sternH + 24, 16, 22, o.lights ? '#f2c97a' : '#2a2018', { lift: 1, key: 'sw' + k });
    if (o.lights) S.glow(-hl + 40, -sternH + 30, 90, 'rgba(255,210,140,A)', .5, 'screen');
    K.line([[-hl + 10, -sternH], [-hl - 10, -sternH - 40]], '#3a2a1a', 4); K.ellipse(-hl - 12, -sternH - 44, 9, 12, o.lights ? '#f7d48a' : '#c9a45a', { lift: 2 });
    // gun ports
    const guns = o.guns ?? (masts === 1 ? 4 : masts === 2 ? 7 : 10), gy = -hh * .82;
    for (let k = 0; k < guns; k++) { const gx = -hl + 130 + k * (L - 240) / Math.max(1, guns - 1); K.rect(gx - 13, gy - 11, 26, 22, '#1a1410', { lift: 1, key: 'gp' + k });
      if (o.runOut !== false) K.rect(gx - 5, gy - 4, 10, 8, '#2a2a2e', { lift: 2, key: 'gm' + k });
      if (o.fire) for (const ft of o.fire) { const dt = t - ft - k * .06; if (dt > 0 && dt < 1.6) E.smokeBurst(gx, gy + 6, dt, 1, o.flip); } }
    // rail posts
    c.save(); c.fillStyle = K.shade(hull, -.2); for (let k = 0; k < 14; k++) c.fillRect(-hl + 110 + k * (L - 180) / 13, -hh - 18, 5, 18); c.restore();
    K.rect(-hl + 100, -hh - 22, L - 110, 7, K.shade(hull, -.15), { lift: 2, key: 'rail' + masts });
    if (o.name) { c.save(); c.scale(o.flip ? -1 : 1, 1); S.text(o.name, (o.flip ? 1 : -1) * (-hl + 160), -hh * .28, { font: S.font(26, 'type'), col: '#e8d8b0' }); c.restore(); }
    if (o.deckCrew) o.deckCrew(hh);
    // flag
    const fk = o.flag; if (fk) { const fm = o.flagAt === 'stern' ? [-hl - 10, -sternH - 60] : [mastX[mainI], -hh - mastH - 4 + (o.flagDrop || 0)]; if (o.broken && o.flagAt !== 'stern') {} else {
      K.line([[fm[0], fm[1]], [fm[0], fm[1] - 10]], '#3a2a1a', 3); c.save(); c.translate(fm[0], fm[1]); c.scale(o.flip ? -1 : 1, 1); E.flag(0, -4, o.flagW || 150, t, fk, { flip: true }); c.restore(); } }
    c.restore(); };
  // a puff of cannon smoke with a flash
  E.smokeBurst = (x, y, dt, s = 1, flip) => { const c = C(); c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    if (dt < .15) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,220,140,${1 - dt / .15})`; c.beginPath(); c.ellipse(60, 0, 80, 34, 0, 0, 7); c.fill(); c.restore(); }
    for (let i = 0; i < 6; i++) { const k = clamp(dt / 1.6), r = 20 + k * 70 + i * 8; c.save(); c.globalAlpha = (1 - k) * .7; K.ellipse(30 + i * 22 * (.5 + k) + k * 60, -k * 30 - i * 6, r, r * .8, '#e8e4dc', { lift: 2, shadow: .1 }); c.restore(); }
    c.restore(); };

  // ---------- the gibbet cage on its post ----------
  E.cage = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc);
    K.rect(-14, -620, 28, 640, '#3a2e26', { lift: 5, key: 'gpost' }); K.rect(-14, -620, 190, 22, '#3a2e26', { lift: 5, key: 'garm' }); K.poly([[0, -560], [12, -560], [110, -612], [96, -620]], '#3a2e26', { lift: 4, key: 'gbr' });
    const sw = Math.sin(t * .7) * .04; c.save(); c.translate(160, -598); c.rotate(sw);
    K.line([[0, 0], [0, 60]], '#2a2a2a', 4);
    const bw = 80, bh = 230, by = 60;
    c.save(); c.globalAlpha = .95; K.blob([[-30, by + 20], [30, by + 20], [36, by + 90], [30, by + 200], [-24, by + 210], [-34, by + 90]], o.body || '#1e1a18', { lift: 2, shadow: .15 }); K.ellipse(0, by + 20, 24, 26, o.body || '#1e1a18', { lift: 2, shadow: .1 }); c.restore();
    c.strokeStyle = '#1a1a1c'; c.lineWidth = 5; for (let k = 0; k <= 5; k++) { const xx = -bw / 2 + k * bw / 5; c.beginPath(); c.moveTo(xx, by); c.lineTo(xx * 1.1, by + bh); c.stroke(); }
    c.lineWidth = 7; for (const yy of [by, by + 70, by + 150, by + bh]) { c.beginPath(); c.moveTo(-bw / 2 - 4, yy); c.lineTo(bw / 2 + 4, yy); c.stroke(); }
    c.beginPath(); c.moveTo(-bw / 2, by); c.quadraticCurveTo(0, by - 40, bw / 2, by); c.stroke();
    c.restore();
    if (o.gulls !== false) for (let i = 0; i < 3; i++) { const a = t * .6 + i * 2.1, gx = 160 + Math.cos(a) * (160 + i * 40), gy = -760 + Math.sin(a * 1.3) * 60 - i * 30; E.gull(gx, gy, 1, t + i); }
    c.restore(); };
  E.gull = (x, y, s, t) => { const c = C(), f = Math.sin(t * 6) * 14; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#f2efe6'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-30, -f); c.quadraticCurveTo(-14, -12, 0, 0); c.quadraticCurveTo(14, -12, 30, -f); c.stroke(); c.strokeStyle = 'rgba(40,40,40,.5)'; c.lineWidth = 2; c.stroke(); c.restore(); };

  // ---------- London: the Thames at Wapping ----------
  // o.tide 0 (low) .. 1 (high); o.front(): characters on the mud
  E.thames = (cam, t, o = {}) => { const pal = o.pal || 'thames', P = E.pal(pal), tide = o.tide ?? .3;
    E.sky(cam, t, pal, { seed: 4, nClouds: 7, sun: o.sun });
    // far bank: Southwark / Rotherhithe
    S.layer(cam, .15, () => { const r = K.rng(8); for (let i = 0; i < 40; i++) { const x = -600 + i * 80 + r() * 30, h = 40 + r() * 90; K.rect(x, 560 - h, 70 + r() * 30, h + 30, K.shade(P.haze, -.22 - r() * .08), { lift: 1, shadow: .08, key: 'fb' + i }); K.poly([[x - 4, 560 - h], [x + 40, 560 - h - 30 - r() * 20], [x + 90, 560 - h]], K.shade(P.haze, -.3), { lift: 1, shadow: .08, key: 'fbr' + i }); }
      K.rect(900, 330, 26, 200, K.shade(P.haze, -.3), { lift: 1, key: 'spire' }); K.poly([[895, 330], [913, 250], [931, 330]], K.shade(P.haze, -.3), { lift: 1, key: 'spire2' });
      for (let i = 0; i < 14; i++) { const x = -300 + i * 190 + (i * 37 % 60); K.line([[x, 560], [x, 330 + (i * 53 % 90)]], K.shade(P.haze, -.35), 4); K.line([[x - 40, 400 + (i * 53 % 90)], [x + 40, 400 + (i * 53 % 90)]], K.shade(P.haze, -.35), 3); } });
    S.layer(cam, .16, () => { C().save(); C().globalAlpha = .45; C().fillStyle = P.haze; C().fillRect(-1200, 420, 4400, 160); C().restore(); });
    // river
    const wl = lerp(700, 1000, tide);
    S.layer(cam, .3, () => { const c = C(); c.fillStyle = P.water[0]; c.fillRect(-1400, 560, 4800, 600); c.strokeStyle = 'rgba(230,230,215,.25)'; c.lineWidth = 2; for (let k = 0; k < 10; k++) { c.beginPath(); for (let x = -1400; x < 3400; x += 40) c.lineTo(x, 580 + k * 18 + waveY(x, t, k, 2)); c.stroke(); } });
    if (o.ships !== false) { E.ship(1500, 650, .42, t, { masts: 3, col: '#4a3424', furl: 1, roll: .012, seed: 3, flag: 'union', flagAt: 'stern', flagW: 90 }); }
    S.layer(cam, .45, () => { if (o.ships !== false) { E.ship(300, 700, .55, t, { masts: 2, col: '#5a3a24', furl: .8, roll: .015, seed: 9, guns: 0 }); E.ship(1900, 690, .6, t, { masts: 3, col: '#3e2e22', sail: '#e4dcc4', furl: 1, roll: .015, seed: 2, flag: 'union', flagAt: 'stern', flagW: 80, guns: 6 }); }
      if (o.barge) o.barge(); });
    // mud foreshore (in front of the water, at low tide)
    S.layer(cam, .8, () => { const c = C(); const top = 700;
      K.poly([[-1400, top + 30], [3400, top - 10], [3400, 1500], [-1400, 1500]], '#6a5a44', { lift: 0, shadow: 0, key: 'mud0' });
      const r = K.rng(21); for (let i = 0; i < 60; i++) { const x = r() * 4400 - 1200, y = top + 30 + r() * 500; c.save(); c.globalAlpha = .5; K.ellipse(x, y, 20 + r() * 60, 5 + r() * 10, r() < .5 ? '#5a4a36' : '#7a6a52', { lift: 0, shadow: 0, texture: false }); c.restore(); }
      for (let i = 0; i < 14; i++) { const x = r() * 4000 - 1000, y = top + 60 + r() * 400; K.ellipse(x, y, 40 + r() * 80, 8 + r() * 10, '#8a9084', { lift: 0, shadow: 0, texture: false }); c.save(); c.globalAlpha = .4; K.ellipse(x - 10, y - 2, 30, 3, '#dcd8c6', { shadow: 0, texture: false }); c.restore(); }
      // old boat ribs
      for (let k = 0; k < 7; k++) K.curveLine([400 + k * 30, 840], [380 + k * 30, 790], [420 + k * 34, 770], '#3a2e22', 8);
      // scattered finds
      for (let i = 0; i < 30; i++) { const x = r() * 3600 - 800, y = top + 80 + r() * 400; K.ellipse(x, y, 7 + r() * 8, 5 + r() * 5, r() < .6 ? '#2a2420' : '#8a8478', { lift: 1, texture: false }); } });
    // the tide itself: a water sheet creeping over the mud
    if (tide > .05) S.layer(cam, .85, () => { const c = C(); c.save(); c.globalAlpha = .92; c.fillStyle = P.water[1]; c.beginPath(); c.moveTo(-1400, 560); c.lineTo(3400, 560); for (let x = 3400; x >= -1400; x -= 30) c.lineTo(x, wl + waveY(x, t * 1.6, 2, 6)); c.closePath(); c.fill(); c.restore();
      c.strokeStyle = 'rgba(240,236,220,.55)'; c.lineWidth = 3; c.beginPath(); for (let x = -1400; x <= 3400; x += 30) c.lineTo(x, wl + waveY(x, t * 1.6, 2, 6)); c.stroke(); });
    if (o.stairs !== false) S.layer(cam, 1, () => E.stairs(o.stairsX ?? -160, 1100, t));
    if (o.front) S.layer(cam, 1, o.front);
    if (tide > .05 && o.frontWater) S.layer(cam, 1, () => { const c = C(); c.save(); c.globalAlpha = .55; c.fillStyle = P.water[2]; c.fillRect(-1400, o.frontWater, 4800, 800); c.restore(); });
  };
  // timber river wall with the Wapping Old Stairs
  E.stairs = (x, y, t) => { const c = C(); c.save(); c.translate(x, y);
    K.rect(-900, -820, 900, 840, '#4a3a2c', { lift: 8, key: 'wall' }); c.save(); c.strokeStyle = 'rgba(20,12,6,.35)'; c.lineWidth = 3; for (let k = 0; k < 16; k++) { c.beginPath(); c.moveTo(-900 + k * 58, -820); c.lineTo(-900 + k * 58, 20); c.stroke(); } c.restore();
    c.save(); c.globalAlpha = .35; K.rect(-900, -300, 900, 320, '#2a3a2a', { lift: 0, shadow: 0, key: 'slime' }); c.restore();
    for (let k = 0; k < 9; k++) K.rect(-10 + k * 46, -760 + k * 88, 120, 22, '#6a5a44', { lift: 4, key: 'step' + k });
    K.line([[20, -800], [420, -20]], '#3a2e22', 8); for (let k = 0; k < 6; k++) K.line([[20 + k * 80, -800 + k * 156], [20 + k * 80, -860 + k * 156]], '#3a2e22', 6);
    // houses above the wall
    for (let k = 0; k < 5; k++) { const hx = -900 + k * 180, hh = 260 + (k % 3) * 60; K.rect(hx, -820 - hh, 170, hh, k % 2 ? '#8a7a64' : '#7a6a56', { lift: 6, key: 'hse' + k });
      c.save(); c.strokeStyle = '#3a2a1c'; c.lineWidth = 7; c.beginPath(); c.moveTo(hx, -820 - hh * .5); c.lineTo(hx + 170, -820 - hh * .5); c.moveTo(hx + 85, -820 - hh); c.lineTo(hx + 85, -820); c.moveTo(hx, -820 - hh); c.lineTo(hx + 85, -820 - hh * .5); c.stroke(); c.restore();
      K.rect(hx + 20, -820 - hh + 30, 40, 50, '#2a2420', { lift: 1, key: 'hw' + k }); K.rect(hx + 110, -820 - hh * .45, 40, 50, '#2a2420', { lift: 1, key: 'hw2' + k });
      K.poly([[hx - 10, -820 - hh], [hx + 85, -820 - hh - 90], [hx + 180, -820 - hh]], '#4a3a30', { lift: 6, key: 'hr' + k }); }
    c.restore(); };
  // riverside street of Wapping: overhanging timber houses, tavern sign, ropes and barrels, masts over the roofs
  E.wapping = (cam, t, o = {}) => { E.sky(cam, t, o.pal || 'thames', { seed: 6 });
    S.layer(cam, .2, () => { for (let i = 0; i < 22; i++) { const x = -400 + i * 130 + (i * 41 % 50), top = 160 + (i * 67 % 120); K.line([[x, 700], [x, top]], '#4a4640', 6); for (const f of [.25, .5]) K.line([[x - 60, lerp(top, 700, f)], [x + 60, lerp(top, 700, f)]], '#4a4640', 4);
      K.line([[x, top], [x + 120, 700]], 'rgba(60,56,50,.5)', 1.5); K.line([[x, top], [x - 110, 700]], 'rgba(60,56,50,.5)', 1.5); } });
    S.layer(cam, .5, () => { for (let k = 0; k < 14; k++) { const hx = -700 + k * 240, hh = 360 + (k * 53 % 140), col = ['#8a7a64', '#7a6a56', '#9a8a70', '#6e604e'][k % 4];
      K.rect(hx, 880 - hh, 220, hh, col, { lift: 8, key: 'wh' + k }); K.rect(hx - 14, 880 - hh, 248, hh * .45, K.shade(col, .06), { lift: 9, key: 'wh2' + k });
      const c = C(); c.save(); c.strokeStyle = '#3a2a1c'; c.lineWidth = 8; c.beginPath(); c.moveTo(hx - 14, 880 - hh * .55); c.lineTo(hx + 234, 880 - hh * .55); c.moveTo(hx + 110, 880 - hh); c.lineTo(hx + 110, 880); c.moveTo(hx - 14, 880 - hh); c.lineTo(hx + 110, 880 - hh * .6); c.moveTo(hx + 234, 880 - hh); c.lineTo(hx + 110, 880 - hh * .6); c.stroke(); c.restore();
      for (const wx of [30, 150]) { K.rect(hx + wx, 880 - hh + 40, 46, 60, o.night ? '#f2c97a' : '#2a2420', { lift: 1, key: 'ww' + k + wx }); c.save(); c.strokeStyle = '#5a4a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx + wx + 23, 880 - hh + 40); c.lineTo(hx + wx + 23, 880 - hh + 100); c.moveTo(hx + wx, 880 - hh + 70); c.lineTo(hx + wx + 46, 880 - hh + 70); c.stroke(); c.restore(); }
      K.poly([[hx - 24, 880 - hh], [hx + 110, 880 - hh - 120], [hx + 244, 880 - hh]], '#4a3a30', { lift: 8, key: 'wr' + k });
      K.rect(hx + 80, 780, 56, 100, '#3a2a1c', { lift: 2, key: 'wd' + k });
      if (k % 3 === 1) { K.line([[hx + 240, 880 - hh * .5], [hx + 310, 880 - hh * .5]], '#2a2018', 5); c.save(); c.translate(hx + 300, 880 - hh * .5 + 6); c.rotate(Math.sin(t * 1.2 + k) * .06); K.rect(-40, 0, 80, 60, '#6a4a2a', { lift: 4, key: 'sign' + k }); S.text(['THE PROSPECT', 'TOWN OF RAMSGATE', 'THE ANCHOR', 'THE SHIP'][k % 4].split(' ').pop(), 0, 30, { font: S.font(14), col: '#f2e6c8' }); c.restore(); } }
      if (o.night) S.glow(960, 700, 700, 'rgba(255,200,120,A)', .2, 'screen'); });
    S.layer(cam, 1, () => { K.rect(-800, 880, 3600, 400, '#6a5e50', { lift: 0, shadow: 0, key: 'wst' }); S.overlay && C();
      const r = K.rng(3); for (let i = 0; i < 80; i++) { C().save(); C().globalAlpha = .3; K.ellipse(r() * 3400 - 700, 900 + r() * 200, 14 + r() * 10, 6, '#4a4034', { shadow: 0, texture: false }); C().restore(); }
      for (let k = 0; k < 4; k++) { E.barrel(-200 + k * 760, 940, 1); E.coil(120 + k * 760, 960, 1); }
      if (o.timber !== false) for (let k = 0; k < 5; k++) K.rect(1300, 820 - k * 26, 520, 24, '#a8865a', { lift: 4, key: 'tim' + k });
      if (o.front) o.front(); });
  };
  E.barrel = (x, y, s = 1, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); K.blob([[-44, -110], [44, -110], [54, -55], [44, 0], [-44, 0], [-54, -55]], o.col || '#7a5a3a', { lift: 6 });
    for (const yy of [-92, -20]) K.rect(-50, yy, 100, 9, '#3a3430', { lift: 2, key: 'bh' + yy }); if (o.label) S.text(o.label, 0, -56, { font: S.font(20, 'type'), col: '#2a1c10' }); c.restore(); };
  E.coil = (x, y, s = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); for (let k = 0; k < 4; k++) K.ellipse(0, -k * 9, 70 - k * 8, 22 - k * 2, k % 2 ? '#b8a070' : '#a89060', { lift: 3 }); K.ellipse(0, -30, 16, 6, '#6a5a3a', { lift: 1, texture: false }); c.restore(); };

  // ---------- logbook page chapter card ----------
  // o: num ('I'), title, year, place, rank, oldRank, blank (no rank), blot
  E.logCard = (u, t, o) => { const c = C(); S.fill('#2a1c14');
    const k = seg(u, .1, 1.3), z = 1.02 + .035 * u;
    S.layer({ z, x: lerp(-40, 30, clamp(u / 6)), y: lerp(30, -10, clamp(u / 6)), r: lerp(-.05, -.02, ease(k)) }, 1, () => {
      // desk grain
      c.save(); c.globalAlpha = .4; for (let i = 0; i < 30; i++) { c.fillStyle = i % 2 ? '#3a2818' : '#24170e'; c.fillRect(-200, i * 44 - 100, 2400, 30); } c.restore();
      c.save(); c.translate(W / 2, H / 2 + lerp(800, 0, ease(k))); c.rotate(lerp(.3, 0, ease(k)));
      // the open book
      K.rect(-820, -460, 1640, 930, '#3a2216', { lift: 20, key: 'lbcov' });
      K.poly([[-790, -440], [-10, -430], [-10, 440], [-790, 450]], '#efe2c2', { lift: 6, key: 'lbl' }); K.poly([[10, -430], [790, -440], [790, 450], [10, 440]], '#f2e6c8', { lift: 6, key: 'lbr' });
      const gg = c.createLinearGradient(-60, 0, 60, 0); gg.addColorStop(0, 'rgba(60,40,20,0)'); gg.addColorStop(.5, 'rgba(60,40,20,.35)'); gg.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = gg; c.fillRect(-60, -440, 120, 890);
      // ruled log on the left page
      c.strokeStyle = 'rgba(120,70,50,.45)'; c.lineWidth = 1.5; for (let l = 0; l < 17; l++) { c.beginPath(); c.moveTo(-760, -340 + l * 46); c.lineTo(-40, -340 + l * 46); c.stroke(); }
      c.strokeStyle = 'rgba(160,50,40,.5)'; for (const vx of [-620, -400, -230]) { c.beginPath(); c.moveTo(vx, -380); c.lineTo(vx, 420); c.stroke(); }
      ['Year', 'Place', 'Rank', 'Remarks'].forEach((h, i) => S.text(h, [-690, -510, -315, -135][i], -362, { font: S.font(22, 'italic'), col: '#6a3a2a' }));
      // earlier rows (faded history)
      (o.history || []).forEach(([yr, pl, rk], i) => { const yy = -314 + i * 46; S.text(yr, -690, yy, { font: S.font(26, 'script'), col: 'rgba(40,26,16,.75)' }); S.text(pl, -510, yy, { font: S.font(24, 'script'), col: 'rgba(40,26,16,.75)' }); S.text(rk, -315, yy, { font: S.font(24, 'script'), col: 'rgba(40,26,16,.75)' }); });
      const row = -314 + (o.history || []).length * 46;
      const kw = seg(u, 1.1, 2.0); E.inkWrite(o.year, -690, row, kw, 28); E.inkWrite(o.place || '', -510, row, seg(u, 1.5, 2.4), 24);
      if (o.oldRank) { S.text(o.oldRank, -315, row - 46, { font: S.font(24, 'script'), col: 'rgba(40,26,16,.75)' }); }
      if (o.blank) { const kb = seg(u, 2.2, 3.0); if (kb > 0) { c.save(); c.globalAlpha = kb; K.blob([[-350, row - 14], [-300, row - 26], [-270, row - 4], [-290, row + 20], [-340, row + 18]], '#1a120c', { lift: 1, shadow: .1 }); c.restore(); } }
      else E.inkWrite(o.rank, -315, row, seg(u, 2.2, 3.0), 26, '#7a1c14');
      // right page: chapter title
      S.text('Chapter ' + o.num, 400, -260, { font: S.font(44, 'italic'), col: '#5a3a2a', alpha: seg(u, .4, 1.0) });
      E.inkWrite(o.title, 400, -110, seg(u, .7, 1.9), o.titleSize || 104, '#1e140c', 'serif');
      c.strokeStyle = 'rgba(90,50,30,.6)'; c.lineWidth = 2; const kr = seg(u, 1.6, 2.2); c.beginPath(); c.moveTo(400 - 220 * kr, -20); c.lineTo(400 + 220 * kr, -20); c.stroke();
      E.inkWrite(o.sub || '', 400, 70, seg(u, 2.0, 3.0), 48, '#3a2418', 'script');
      if (o.pic) { c.save(); c.translate(400, 280); o.pic(seg(u, 1.2, 2.2)); c.restore(); }
      c.restore();
      // the quill
      const qk = u < 3.1 ? 1 : 1 - seg(u, 3.1, 3.7); if (qk > 0 && k > .5) { const qx = u < 2.2 ? lerp(W / 2 - 390, W / 2 + 560, seg(u, .7, 2.0)) : lerp(W / 2 - 390, W / 2 - 200, seg(u, 2.2, 3.0)), qy = H / 2 + (u < 2.2 ? -120 : row) + Math.sin(u * 30) * 4 * (u < 3 ? 1 : 0);
        c.save(); c.globalAlpha = qk; E.quill(qx, qy - 10, 1); c.restore(); }
    });
    S.grade({ vig: 'rgba(20,10,4,.6)' }); };
  // handwritten text that appears left to right (k 0..1), centred at x
  E.inkWrite = (txt, x, y, k, size, col = '#2a1a10', kind = 'script') => { if (k <= 0 || !txt) return; const c = C(); c.save(); c.font = S.font(size, kind); const w = c.measureText(txt).width;
    c.beginPath(); c.rect(x - w / 2 - 10, y - size * 1.2, (w + 20) * clamp(k), size * 2.4); c.clip(); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y); c.restore(); };
  E.quill = (x, y, s = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.7);
    K.blob([[0, 0], [8, -40], [30, -160], [60, -300], [40, -320], [10, -200], [-6, -60]], '#f2ede0', { lift: 8 }); K.line([[0, 0], [44, -300]], '#b8ae98', 2); K.line([[0, 0], [4, -30]], '#1a120c', 3); c.restore(); };

  // ---------- slate with chalk letters ----------
  E.slate = (x, y, s, txt, k, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot ?? -.03);
    K.rect(-300, -200, 600, 400, '#8a6a44', { lift: 10, key: 'slf' }); K.rect(-270, -172, 540, 344, '#3a4046', { lift: 2, key: 'sls' });
    c.save(); c.globalAlpha = .12; for (let i = 0; i < 18; i++) K.curveLine([-250 + i * 30, -150], [-230 + i * 30, 0], [-260 + i * 30, 150], '#e8e8e0', 8); c.restore();
    if (o.ghost) { c.save(); c.globalAlpha = .18; c.font = S.font(64, 'type'); c.fillStyle = '#e8e8e0'; c.textAlign = 'center'; c.fillText(o.ghost, 0, 90); c.restore(); }
    const lines = txt.split('\n'); let total = lines.reduce((a, l) => a + l.length, 0), shown = Math.floor(clamp(k) * total + .001);
    lines.forEach((ln, li) => { c.font = S.font(o.size || 92, 'type'); c.textAlign = 'left'; c.textBaseline = 'middle'; const w = c.measureText(ln).width; let xx = -w / 2;
      for (let i = 0; i < ln.length; i++) { if (shown <= 0) break; const ch = ln[i], cw = c.measureText(ch).width; c.save(); c.fillStyle = '#eceae2'; c.globalAlpha = .92; c.translate(xx, (li - (lines.length - 1) / 2) * 110 + Math.sin(i * 7.3) * 3); c.rotate(Math.sin(i * 3.1) * .05); c.fillText(ch, 0, 0); c.restore(); xx += cw + 6; shown--; } });
    if (o.chalk && k > 0 && k < 1) { K.rect(-40 + 260 * k, 40, 50, 18, '#f4f2ea', { lift: 4, key: 'chalk' }); }
    c.restore(); };

  // ---------- ship's book (muster) ----------
  // rows: [[name, quality, k], ...]
  E.book = (cam, t, rows, o = {}) => { S.fill('#2a1c14'); S.layer(cam, 1, () => { const c = C();
    K.poly([[260, -40], [1660, -60], [1680, 1120], [240, 1130]], '#eadcb8', { lift: 14, key: 'mbook' });
    c.strokeStyle = 'rgba(120,70,50,.4)'; c.lineWidth = 1.5; for (let l = 0; l < 16; l++) { c.beginPath(); c.moveTo(300, 160 + l * 60); c.lineTo(1620, 160 + l * 60); c.stroke(); }
    c.strokeStyle = 'rgba(160,50,40,.5)'; for (const vx of [420, 1000, 1300]) { c.beginPath(); c.moveTo(vx, 100); c.lineTo(vx, 1100); c.stroke(); }
    S.text(o.title || 'A List of the Ship\'s Company', 960, 60, { font: S.font(44, 'italic'), col: '#4a2a1a' });
    ['No.', 'Men\'s Names', 'Quality', 'D · D · DD'].forEach((h, i) => S.text(h, [360, 710, 1150, 1460][i], 118, { font: S.font(24, 'italic'), col: '#6a3a2a' }));
    rows.forEach(([nm, q, k, extra], i) => { const yy = 188 + i * 60; S.text(String(i + 1), 360, yy, { font: S.font(28, 'script'), col: 'rgba(40,26,16,.8)' });
      E.inkWrite(nm, 710, yy, k ?? 1, 34); E.inkWrite(q, 1150, yy, k ?? 1, 34); if (extra) E.inkWrite(extra[0], 1460, yy, extra[1], 38, '#7a1c14'); });
    if (o.after) o.after(); }); S.grade({ vig: 'rgba(20,10,4,.55)' }); };

  // ---------- generic crowd from E_person ----------
  E.crowd = (t, list) => { for (const p of list) { const ch = p.ch || E_person(p.seed, p.o); K.character(ch, p.x, p.y, { time: t + (p.seed || 0) * .37, expr: p.expr || 'neutral', turn: p.turn || 0, scale: p.s || 1, flip: p.flip, look: p.look, pose: p.pose, talk: p.talk }); } };
  // rows of people behind each other; n per row, rows; y0 front row baseline
  E.rows = (seed, rows, n, y0, o = {}) => { const out = []; for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) { const sd = seed + r * 100 + i;
      const rr = K.rng(sd * 13); out.push({ seed: sd, o: o.kinds ? { kind: o.kinds[(i + r) % o.kinds.length] } : o.po, x: (o.x0 ?? 100) + i * (o.dx ?? 180) + (r % 2) * (o.dx ?? 180) / 2 + (rr() - .5) * 30, y: y0 - r * (o.dy ?? 60), s: (o.s ?? 1) * (1 - r * .08), turn: (rr() - .5) * .6, expr: o.expr || 'neutral', look: o.look }); }
    return out; };

  // ---------- maps ----------
  // parchment Atlantic: o.marks [{x,y,label,k}], o.routes [{pts, k, col, dash}]
  E.atlas = (cam, t, o = {}) => { S.fill('#2a1c14'); S.layer(cam, 1, () => { const c = C();
      K.rect(-300, -200, 2520, 1480, '#e6d6b0', { lift: 0, shadow: 0, key: 'atl' });
      c.save(); c.strokeStyle = 'rgba(90,110,130,.22)'; c.lineWidth = 2; for (let i = 0; i < 30; i++) { c.beginPath(); for (let x = -300; x < 2300; x += 40) c.lineTo(x, i * 50 - 100 + Math.sin(x * .01 + i) * 5); c.stroke(); } c.restore();
      c.save(); c.strokeStyle = 'rgba(90,60,30,.25)'; c.lineWidth = 1.5; for (let a = 0; a < 16; a++) { c.beginPath(); c.moveTo(1060, 560); c.lineTo(1060 + Math.cos(a * Math.PI / 8) * 2000, 560 + Math.sin(a * Math.PI / 8) * 2000); c.stroke(); } c.restore();
      const land = '#efe2c0';
      K.poly([[-300, -200], [560, -200], [600, 40], [520, 150], [470, 300], [380, 360], [300, 330], [260, 430], [150, 470], [40, 560], [-60, 620], [-120, 760], [-300, 780]], land, { lift: 8, key: 'nam' }); // North America
      K.poly([[360, 640], [470, 660], [560, 700], [640, 760], [700, 860], [640, 1000], [560, 1280], [300, 1280], [300, 960], [330, 820]], land, { lift: 8, key: 'sam' }); // South America
      K.poly([[90, 560], [150, 555], [190, 590], [150, 600], [90, 590]], land, { lift: 5, key: 'cuba' }); K.poly([[200, 600], [260, 596], [270, 618], [210, 622]], land, { lift: 5, key: 'hisp' }); K.ellipse(150, 630, 26, 10, land, { lift: 4 });
      K.poly([[1080, -200], [1400, -200], [1380, 120], [1300, 200], [1240, 280], [1200, 360], [1240, 420], [1340, 430], [1460, 470], [1560, 520], [1700, 700], [1800, 900], [1760, 1280], [1520, 1280], [1440, 1000], [1340, 860], [1240, 760], [1140, 720], [1080, 620], [1060, 500], [1100, 380], [1080, 300], [1150, 200], [1120, 80]], land, { lift: 8, key: 'eur' }); // Europe+Africa
      K.poly([[1010, 60], [1060, 40], [1080, 120], [1050, 180], [1000, 170]], land, { lift: 6, key: 'brit' });
      K.ellipse(225, 455, 14, 8, land, { lift: 4 }); K.ellipse(250, 480, 10, 6, land, { lift: 4 }); // Bahamas
      const names = [['AMERICA', 230, 180, 34], ['AFRICA', 1480, 760, 40], ['EUROPE', 1260, 160, 34], ['ATLANTIC', 760, 460, 48], ['OCEAN', 760, 520, 48], ['BRITAIN', 1040, 10, 20], ['CARIBBEAN', 230, 700, 24]];
      names.forEach(([n, x, y, s]) => S.text(n, x, y, { font: S.font(s), col: 'rgba(70,50,30,.7)' }));
      (o.routes || []).forEach(rt => { const k = rt.k ?? 1; if (k <= 0) return; const pts = rt.pts; let len = 0; const seglen = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(d); len += d; }
        let left = len * k; c.save(); c.strokeStyle = rt.col || '#a8241c'; c.lineWidth = rt.w || 6; c.setLineDash(rt.dash || [16, 12]); c.lineCap = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let hx = pts[0][0], hy = pts[0][1];
        for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seglen[i - 1]); hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); c.lineTo(hx, hy); left -= seglen[i - 1]; } c.stroke(); c.restore();
        if (rt.ship && k < 1) { c.save(); c.translate(hx, hy); E.ship(0, 0, .09, t, { masts: 3, furl: 0, flag: rt.flag, flagW: 160, roll: .05 }); c.restore(); } });
      (o.marks || []).forEach(m => { const k = m.k ?? 1; if (k <= 0) return; const p = 1 + .15 * Math.sin(t * 5); K.ellipse(m.x, m.y, 12 * p, 12 * p, m.col || '#a8241c', { lift: 3 }); if (m.label) S.label(m.label, m.x + 20, m.y - 40, k, { size: m.size || 26 }); });
      if (o.extra) o.extra(); }); S.grade({ vig: 'rgba(40,20,6,.5)' }); };

  // coins (pieces of silver) and the jar
  E.coin = (x, y, r, col = '#c8ccd0', rot = 0) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); K.ellipse(0, 0, r, r, col, { lift: 3 }); K.ellipse(0, 0, r * .75, r * .75, K.shade(col, -.12), { lift: 0, shadow: 0 }); c.fillStyle = K.shade(col, -.35); c.font = `${Math.round(r)}px "IM Fell English SC"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('G', 0, 1); c.restore(); };
  E.jar = (x, y, s, n, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    K.blob([[-90, -260], [90, -260], [110, -200], [120, 0], [-120, 0], [-110, -200]], '#c8b890', { lift: 8 }); K.rect(-96, -290, 192, 40, '#a89870', { lift: 5, key: 'jlip' });
    c.save(); c.globalAlpha = .9; for (let i = 0; i < n; i++) E.coin(-50 + (i % 4) * 34, -30 - Math.floor(i / 4) * 22 + (i % 2) * 4, 24, '#b8bcc0', i); c.restore();
    c.save(); c.globalAlpha = .25; K.rect(-80, -250, 24, 220, '#ffffff', { lift: 0, shadow: 0, key: 'jsh' }); c.restore(); c.restore(); };
})();
