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
        const curve = (a, b2, d, n = 8) => { const out = []; for (let i = 1; i < n; i++) { const q = i / n, nx = -(b2[1] - a[1]), ny = b2[0] - a[0], L2 = Math.hypot(nx, ny) || 1; out.push([lerp(a[0], b2[0], q) + nx / L2 * Math.sin(q * Math.PI) * d, lerp(a[1], b2[1], q) + ny / L2 * Math.sin(q * Math.PI) * d]); } return out; };
        const tack = [mx - 6, -hh - 34], throat = [mx - 6, top + 70], peak = [mx - 300 * f, top + 10 + (1 - f) * 200], clew = [mx - 380 * f, -hh - 28];
        K.poly([throat, tack, ...curve(tack, clew, -10), clew, ...curve(clew, peak, 26 + b), peak, ...curve(peak, throat, -6)], sail, { smooth: true, lift: 5 });
        c.save(); c.globalAlpha = .16; c.strokeStyle = '#6a5a40'; c.lineWidth = 1.5; for (let k = 1; k < 5; k++) { const q = k / 5; c.beginPath(); c.moveTo(lerp(tack[0], clew[0], q), lerp(tack[1], clew[1], q)); c.lineTo(lerp(throat[0], peak[0], q), lerp(throat[1], peak[1], q)); c.stroke(); } c.restore();
        K.line([[tack[0] + 4, tack[1] + 4], [clew[0] - 20, clew[1] + 6]], '#4a3220', 7); K.line([[throat[0], throat[1]], [peak[0] - 10, peak[1] - 4]], '#4a3220', 6);
        const jh = [mx + 12, top + 40], jt = [hl + 200, -hh - 30], jc = [mx + 60, -hh - 30];
        K.poly([jh, ...curve(jh, jt, -18 - b * .5), jt, jc], K.shade(sail, -.04), { smooth: true, lift: 5 });
      } else for (let k = 0; k < tiers; k++) { const y1 = top + 30 + k * mh * .3, y2 = y1 + mh * .27, w1 = (110 - k * -18) * (i === mainI ? 1.1 : 1), w2 = w1 * 1.15, b = (Math.sin(t * 1.5 + seed + k + i) * 6 + 20) * (1 - furl);
        K.rect(mx - w1 - 14, y1 - 6, (w1 + 14) * 2, 11, '#4a3220', { lift: 2, key: 'yard' + k + i + masts });
        if (furl < .98) { const yb = lerp(y2, y1 + 10, furl); E.sail(mx - w1, mx + w1, y1 + 2, mx - w2 + b * .3, mx + w2 + b * .3, yb, b * .7, k % 2 ? K.shade(sail, -.05) : sail);
          if (o.sailMark && i === mainI && k === 1) o.sailMark(mx, (y1 + yb) / 2); }
        else K.rect(mx - w1, y1 + 2, w1 * 2, 12, K.shade(sail, -.1), { lift: 2, key: 'furl' + k + i }); }
      // crow's nest
      if (i === mainI && masts > 1) K.rect(mx - 26, top + mh * .3 + 10, 52, 14, '#4a3220', { lift: 3, key: 'nest' + masts });
    });
    // jib sails for square riggers
    if (masts > 1 && !(o.furl > .5)) { const fx = mastX[mastX.length - 1], top = -hh - mastH * .82, a = [fx + 14, top + 40], b2 = [hl + 200, -hh + 4], pts = [a]; for (let i = 1; i < 8; i++) { const q = i / 8; pts.push([lerp(a[0], b2[0], q) + Math.sin(q * Math.PI) * 24, lerp(a[1], b2[1], q) - Math.sin(q * Math.PI) * 14]); } pts.push(b2, [fx + 60, -hh - 30]); K.poly(pts, K.shade(sail, -.03), { smooth: true, lift: 4 }); }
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
    if (typeof o.deckCrew === 'function') o.deckCrew(hh);
    else if (o.deckCrew > 0) { const n = o.deckCrew; for (let i = 0; i < n; i++) { const px = -hl + 160 + (i + .5) * (L - 300) / n, bob = Math.abs(Math.sin(t * 6 + i)) * 6; c.save(); c.fillStyle = 'rgba(30,22,18,.92)'; c.beginPath(); c.arc(px, -hh - 62 - bob, 14, 0, 7); c.fill(); c.fillRect(px - 12, -hh - 48 - bob, 24, 34); c.restore(); } }
    // flag
    const fk = o.flag; if (fk) { if (o.flagAt === 'stern') K.line([[-hl + 20, -sternH], [-hl + 20, -sternH - 190]], '#3a2a1a', 5); const fm = o.flagAt === 'stern' ? [-hl + 20, -sternH - 186 + (o.flagDrop || 0)] : [mastX[mainI], -hh - mastH - 4 + (o.flagDrop || 0)]; if (o.broken && o.flagAt !== 'stern') {} else {
      K.line([[fm[0], fm[1]], [fm[0], fm[1] - 10]], '#3a2a1a', 3); c.save(); c.translate(fm[0], fm[1]); c.scale(o.flip ? -1 : 1, 1); E.flag(0, -4, o.flagW || 150, t, fk, { flip: true }); c.restore(); } }
    c.restore(); };
  // square sail: straight head along the yard, splayed leeches, bellied foot, seams
  E.sail = (xl, xr, yt, bl, br, yb, belly, col) => { const c = C(), pts = [[xl, yt], [xr, yt]]; for (let i = 0; i <= 10; i++) { const f = i / 10; pts.push([lerp(br, bl, f) + Math.sin(f * Math.PI) * belly * .3, yb + Math.sin(f * Math.PI) * (belly + 12) - 6]); }
    const sideBulge = (a, b2, y1, y2, d) => { const out = []; for (let i = 1; i < 6; i++) { const f = i / 6; out.push([lerp(a, b2, f) + Math.sin(f * Math.PI) * d, lerp(y1, y2, f)]); } return out; };
    const full = [[xl, yt], [xr, yt], ...sideBulge(xr, br, yt, yb, 10), ...pts.slice(2), ...sideBulge(bl, xl, yb, yt, -10)];
    K.poly(full, col, { smooth: true, lift: 4 });
    c.save(); c.globalAlpha = .18; c.strokeStyle = '#6a5a40'; c.lineWidth = 1.5; for (let k = 1; k < 5; k++) { const f = k / 5, x1 = lerp(xl, xr, f), x2 = lerp(bl, br, f); c.beginPath(); c.moveTo(x1, yt + 4); c.quadraticCurveTo((x1 + x2) / 2 + belly * .2, (yt + yb) / 2, x2, yb + Math.sin(f * Math.PI) * (belly + 12) - 10); c.stroke(); }
    c.globalAlpha = .12; c.beginPath(); c.moveTo(xl + 6, yt + 16); c.lineTo(xr - 6, yt + 16); c.stroke(); c.restore(); };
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
      K.poly([[330, 850], [640, 830], [700, 800], [620, 868], [360, 876]], '#3a2e22', { lift: 3, key: 'wreck' }); for (let k = 0; k < 6; k++) K.poly([[380 + k * 48, 856], [392 + k * 48, 790 - (k % 2) * 14], [402 + k * 48, 792 - (k % 2) * 14], [394 + k * 48, 858]], '#4a3a2a', { lift: 3, key: 'rib' + k });
      for (let k = 0; k < 5; k++) K.rect(1300 + k * 70, 760 - (k % 2) * 20, 18, 60 + (k % 2) * 20, '#3a2e22', { lift: 3, key: 'post' + k });
      // scattered finds
      for (let i = 0; i < 30; i++) { const x = r() * 3600 - 800, y = top + 80 + r() * 400; K.ellipse(x, y, 7 + r() * 8, 5 + r() * 5, r() < .6 ? '#2a2420' : '#8a8478', { lift: 1, texture: false }); } });
    // the tide itself: a water sheet creeping over the mud
    if (tide > .05) S.layer(cam, .85, () => { const c = C(); c.save(); c.globalAlpha = .92; c.fillStyle = P.water[1]; c.beginPath(); c.moveTo(-1400, 700); c.lineTo(3400, 700); for (let x = 3400; x >= -1400; x -= 30) c.lineTo(x, wl + waveY(x, t * 1.6, 2, 6)); c.closePath(); c.fill(); c.restore();
      c.strokeStyle = 'rgba(240,236,220,.55)'; c.lineWidth = 3; c.beginPath(); for (let x = -1400; x <= 3400; x += 30) c.lineTo(x, wl + waveY(x, t * 1.6, 2, 6)); c.stroke(); });
    if (o.stairs !== false) S.layer(cam, 1, () => E.stairs(o.stairsX ?? 240, 1100, t));
    if (o.front) S.layer(cam, 1, o.front);
    if (tide > .05 && o.frontWater) S.layer(cam, 1, () => { const c = C(); c.save(); c.globalAlpha = .55; c.fillStyle = P.water[2]; c.fillRect(-1400, o.frontWater, 4800, 800); c.restore(); });
  };
  // timber river wall with the Wapping Old Stairs
  E.stairs = (x, y, t) => { const c = C(); c.save(); c.translate(x, y);
    K.rect(-900, -820, 900, 840, '#4a3a2c', { lift: 8, key: 'wall' }); c.save(); c.strokeStyle = 'rgba(20,12,6,.35)'; c.lineWidth = 3; for (let k = 0; k < 16; k++) { c.beginPath(); c.moveTo(-900 + k * 58, -820); c.lineTo(-900 + k * 58, 20); c.stroke(); } c.restore();
    c.save(); c.globalAlpha = .35; K.rect(-900, -300, 900, 320, '#2a3a2a', { lift: 0, shadow: 0, key: 'slime' }); c.restore();
    K.poly([[-10, -770], [120, -770], [480, -10], [480, 30], [380, 30], [-10, -640]], '#3e3024', { lift: 6, key: 'stairbody' });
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
      if (o.remark) E.inkWrite(o.remark, -135, row, seg(u, 2.8, 3.6), 22, '#3a2418');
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
    };
  // handwritten text that appears left to right (k 0..1), centred at x
  E.inkWrite = (txt, x, y, k, size, col = '#2a1a10', kind = 'script') => { if (k <= 0 || !txt) return; const c = C(); c.save(); c.font = S.font(size, kind); const w = c.measureText(txt).width;
    c.beginPath(); c.rect(x - w / 2 - 10, y - size * 1.2, (w + 20) * clamp(k), size * 2.4); c.clip(); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y); c.restore(); };
  E.quill = (x, y, s = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.7);
    K.blob([[0, 0], [14, -50], [52, -150], [86, -280], [70, -330], [30, -300], [4, -200], [-6, -70]], '#f2ede0', { lift: 8 }); for (let k = 0; k < 9; k++) K.line([[8 + k * 7, -60 - k * 28], [30 + k * 8, -70 - k * 28]], 'rgba(120,110,90,.5)', 1.5); K.line([[0, 0], [44, -300]], '#b8ae98', 2); K.line([[0, 0], [4, -30]], '#1a120c', 3); c.restore(); };

  // ---------- slate with chalk letters ----------
  E.slate = (x, y, s, txt, k, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot ?? -.03);
    K.rect(-300, -200, 600, 400, '#8a6a44', { lift: 10, key: 'slf' }); K.rect(-270, -172, 540, 344, '#3a4046', { lift: 2, key: 'sls' });
    c.save(); c.globalAlpha = .12; for (let i = 0; i < 18; i++) K.curveLine([-250 + i * 30, -150], [-230 + i * 30, 0], [-260 + i * 30, 150], '#e8e8e0', 8); c.restore();
    if (o.ghost) { c.save(); c.globalAlpha = .18; c.font = S.font(64, 'type'); c.fillStyle = '#e8e8e0'; c.textAlign = 'center'; c.fillText(o.ghost, 0, 90); c.restore(); }
    const lines = txt.split('\n'); let total = lines.reduce((a, l) => a + l.length, 0), shown = Math.floor(clamp(k) * total + .001);
    let chalkAt = null; lines.forEach((ln, li) => { c.font = S.font(o.size || 92, 'type'); c.textAlign = 'left'; c.textBaseline = 'middle'; const w = c.measureText(ln).width; let xx = -w / 2;
      for (let i = 0; i < ln.length; i++) { if (shown <= 0) break; const ch = ln[i], cw = c.measureText(ch).width; c.save(); c.fillStyle = '#eceae2'; c.globalAlpha = .92; c.translate(xx, (li - (lines.length - 1) / 2) * 110 + Math.sin(i * 7.3) * 3); c.rotate(Math.sin(i * 3.1) * .05); c.fillText(ch, 0, 0); c.restore(); xx += cw + 6; shown--; chalkAt = [xx, (li - (lines.length - 1) / 2) * 110]; } });
    if (o.chalk && k > 0 && k < 1 && chalkAt) { c.save(); c.translate(chalkAt[0] + 6, chalkAt[1] + 18 + Math.sin(t * 20) * 3); c.rotate(-.5); K.rect(-8, -26, 16, 52, '#f4f2ea', { lift: 5, key: 'chalk' }); c.restore(); }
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
    if (o.after) o.after(); }); };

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
      K.poly([[-300, -200], [620, -200], [650, -20], [560, 60], [520, 160], [470, 240], [420, 300], [340, 360], [290, 420], [250, 470], [240, 560], [215, 565], [200, 480], [160, 470], [100, 480], [40, 520], [0, 600], [-20, 700], [40, 760], [100, 800], [130, 860], [100, 880], [40, 840], [-300, 900]], land, { lift: 8, key: 'nam' });
      K.poly([[130, 880], [240, 860], [360, 880], [460, 930], [560, 1000], [620, 1080], [580, 1280], [200, 1280], [150, 1050], [120, 950]], land, { lift: 8, key: 'sam' });
      K.poly([[60, 590], [170, 580], [232, 620], [150, 616], [70, 610]], land, { lift: 5, key: 'cuba' }); K.poly([[250, 618], [320, 614], [332, 640], [262, 646]], land, { lift: 5, key: 'hisp' }); K.ellipse(170, 660, 26, 9, land, { lift: 4 });
      for (const [bx, by] of [[262, 520], [284, 544], [302, 570], [246, 540]]) K.ellipse(bx, by, 9, 5, land, { lift: 3 });
      K.poly([[1300, -200], [2400, -200], [2400, 1300], [1380, 1300], [1330, 1050], [1280, 900], [1200, 860], [1100, 860], [1020, 800], [960, 720], [990, 620], [1060, 520], [1090, 460], [1150, 440], [1120, 420], [1060, 400], [1040, 330], [1080, 280], [1130, 240], [1110, 180], [1180, 120], [1240, 40], [1280, -60]], land, { lift: 8, key: 'eur' });
      K.poly([[1150, 432], [1400, 400], [1600, 420], [1720, 470], [1500, 486], [1300, 472], [1160, 452]], '#e6d6b0', { lift: 0, shadow: .15, key: 'med' });
      K.poly([[1010, -60], [1050, -40], [1040, 30], [1070, 90], [1080, 150], [1020, 170], [990, 150], [1010, 90], [985, 40], [1000, -10]], land, { lift: 6, key: 'brit' }); K.ellipse(950, 80, 26, 40, land, { lift: 5 });
      const names = [['AMERICA', 230, 180, 34], ['AFRICA', 1560, 760, 40], ['EUROPE', 1500, 160, 34], ['ATLANTIC', 700, 460, 48], ['OCEAN', 700, 520, 48], ['CARIBBEAN', 330, 720, 24], ['GUINEA', 1160, 900, 22]];
      names.forEach(([n, x, y, s]) => S.text(n, x, y, { font: S.font(s), col: 'rgba(70,50,30,.7)' }));
      (o.routes || []).forEach(rt => { const k = rt.k ?? 1; if (k <= 0) return; const pts = rt.pts; let len = 0; const seglen = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(d); len += d; }
        let left = len * k; c.save(); c.strokeStyle = rt.col || '#a8241c'; c.lineWidth = rt.w || 6; c.setLineDash(rt.dash || [16, 12]); c.lineCap = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let hx = pts[0][0], hy = pts[0][1];
        for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seglen[i - 1]); hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); c.lineTo(hx, hy); left -= seglen[i - 1]; } c.stroke(); c.restore();
        if (rt.ship && k < 1) { c.save(); c.translate(hx, hy); E.ship(0, 0, .09, t, { masts: 3, furl: 0, flag: rt.flag, flagW: 160, roll: .05 }); c.restore(); } });
      (o.marks || []).forEach(m => { const k = m.k ?? 1; if (k <= 0) return; const p = 1 + .15 * Math.sin(t * 5); K.ellipse(m.x, m.y, 12 * p, 12 * p, m.col || '#a8241c', { lift: 3 }); if (m.label) S.label(m.label, m.x + 20, m.y - 40, k, { size: m.size || 26 }); });
      if (o.extra) o.extra(); }); };

  // coins (pieces of silver) and the jar
  E.coin = (x, y, r, col = '#c8ccd0', rot = 0) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); K.ellipse(0, 0, r, r, col, { lift: 3 }); K.ellipse(0, 0, r * .75, r * .75, K.shade(col, -.12), { lift: 0, shadow: 0 }); c.fillStyle = K.shade(col, -.35); c.font = `${Math.round(r)}px "IM Fell English SC"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('G', 0, 1); c.restore(); };
  E.jar = (x, y, s, n, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    K.blob([[-90, -260], [90, -260], [110, -200], [120, 0], [-120, 0], [-110, -200]], '#c8b890', { lift: 8 }); K.rect(-96, -290, 192, 40, '#a89870', { lift: 5, key: 'jlip' });
    c.save(); c.globalAlpha = .9; for (let i = 0; i < n; i++) E.coin(-50 + (i % 4) * 34, -30 - Math.floor(i / 4) * 22 + (i % 2) * 4, 24, '#b8bcc0', i); c.restore();
    c.save(); c.globalAlpha = .25; K.rect(-80, -250, 24, 220, '#ffffff', { lift: 0, shadow: 0, key: 'jsh' }); c.restore(); c.restore(); };
})();

// ================= London sets: gallows, broadside, map, barge, church, macro =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), clamp = E.clamp;
  // Execution Dock gallows on the mud: two posts, a beam, a short rope
  E.gallows = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc);
    K.rect(-180, -560, 30, 580, '#3a2e24', { lift: 6, key: 'gp1' }); K.rect(150, -560, 30, 580, '#3a2e24', { lift: 6, key: 'gp2' }); K.rect(-210, -580, 420, 34, '#3a2e24', { lift: 7, key: 'gbeam' });
    K.poly([[-150, -500], [-140, -510], [-60, -548], [-70, -548]], '#3a2e24', { lift: 4, key: 'gb1' }); K.poly([[150, -500], [140, -510], [60, -548], [70, -548]], '#3a2e24', { lift: 4, key: 'gb2' });
    if (o.rope !== false) { const sw = Math.sin(t * 1.1) * 4; K.line([[0, -548], [sw, -420]], '#c8b07a', 5); c.save(); c.strokeStyle = '#c8b07a'; c.lineWidth = 5; c.beginPath(); c.ellipse(sw, -395, 22, 28, 0, 0, 7); c.stroke(); c.restore(); }
    if (o.ladder) { for (const lx of [-70, -20]) K.line([[lx - 40, 20], [lx + 30, -330]], '#5a4a3a', 7); for (let k = 0; k < 7; k++) K.line([[-110 + k * 10, -20 - k * 48], [-60 + k * 10, -20 - k * 48]], '#5a4a3a', 5); }
    c.restore(); };
  // the penny broadside; o.name (string) or o.blur (unprinted), k: print reveal 0..1
  E.broadside = (x, y, sc, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc); c.rotate(o.rot ?? -.03);
    K.rect(-300, -420, 600, 840, '#ece2c8', { lift: 14, key: 'bsd' }); const ink = '#1e1610';
    S.text('THE', 0, -370, { font: S.font(34), col: ink }); S.text('LAST DYING WORDS', 0, -325, { font: S.font(52), col: ink });
    c.fillStyle = ink; c.fillRect(-260, -292, 520, 4);
    // woodcut: gallows on the shore, a ship behind
    c.save(); c.translate(0, -180); K.rect(-200, -90, 400, 180, '#e4d8b8', { lift: 0, shadow: 0, key: 'wcut' }); c.strokeStyle = ink; c.lineWidth = 3; c.strokeRect(-200, -90, 400, 180);
    for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(-200, -20 + k * 8); c.lineTo(200, -24 + k * 8); c.globalAlpha = .35; c.stroke(); } c.globalAlpha = 1;
    c.lineWidth = 6; c.beginPath(); c.moveTo(-100, 80); c.lineTo(-100, -60); c.lineTo(-20, -60); c.lineTo(-20, 80); c.moveTo(-60, -60); c.lineTo(-60, -20); c.stroke();
    c.fillStyle = ink; c.beginPath(); c.moveTo(40, 20); c.lineTo(170, 20); c.lineTo(150, 45); c.lineTo(60, 45); c.fill(); c.fillRect(100, -70, 4, 90); c.beginPath(); c.moveTo(104, -66); c.lineTo(150, -20); c.lineTo(104, -14); c.fill(); c.restore();
    S.text('of Captain', 0, -30, { font: S.font(40, 'italic'), col: ink });
    if (o.name) { const k = o.k ?? 1; c.save(); c.globalAlpha = clamp(k * 1.4); const s2 = k < .3 ? lerp(1.6, 1, ease(k / .3)) : 1; c.translate(0, 40); c.scale(s2, s2); S.text(o.name, 0, 0, { font: S.font(70), col: ink }); c.restore(); }
    else { c.save(); c.filter = 'blur(9px)'; c.globalAlpha = .55; c.fillStyle = ink; c.fillRect(-230, 14, 460, 50); c.restore(); }
    S.text('THE WAPPING PIRATE', 0, 120, { font: S.font(40), col: '#7a1c14' });
    c.fillStyle = ink; c.fillRect(-260, 160, 520, 2);
    c.globalAlpha = .45; for (let l = 0; l < 6; l++) c.fillRect(-250, 190 + l * 26, 500 - (l * 53 % 90), 9); c.globalAlpha = 1;
    S.text('Who was Executed at Execution-Dock', 0, 355, { font: S.font(24, 'italic'), col: ink }); S.text('Price One Penny', 0, 392, { font: S.font(26), col: ink });
    c.restore(); };
  // a person standing in water up to the knees: draw fn, then cover below waterline
  E.wade = (fn, wl, t, pal = 'thames', x0 = -400, x1 = 2400) => { fn(); const P = E.pal(pal), c = C(); c.save(); c.globalAlpha = .9; c.fillStyle = P.water[1]; c.beginPath(); c.moveTo(x0, 1600);
    for (let x = x0; x <= x1; x += 20) c.lineTo(x, wl + Math.sin(x * .02 + t * 2) * 4); c.lineTo(x1, 1600); c.fill(); c.restore();
    c.save(); c.strokeStyle = 'rgba(240,236,220,.5)'; c.lineWidth = 2.5; c.beginPath(); for (let x = x0; x <= x1; x += 20) c.lineTo(x, wl + Math.sin(x * .02 + t * 2) * 4); c.stroke(); c.restore(); };
  // parchment map of London's river: o.hl highlight Wapping, o.marks
  E.londonMap = (cam, t, o = {}) => { S.fill('#2a1c14'); S.layer(cam, 1, () => { const c = C();
    K.rect(-200, -150, 2320, 1380, '#e6d6b0', { lift: 0, shadow: 0, key: 'lmap' });
    const river = []; for (let x = -200; x <= 2200; x += 40) river.push([x, 560 + Math.sin(x * .004 + 1) * 110 + Math.sin(x * .011) * 30]);
    c.save(); c.lineWidth = 110; c.strokeStyle = '#a9b8b4'; c.lineCap = 'round'; c.beginPath(); river.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(60,80,90,.35)';
    for (const d of [-40, 0, 40]) { c.beginPath(); river.forEach((p, i) => i ? c.lineTo(p[0], p[1] + d) : c.moveTo(p[0], p[1] + d)); c.stroke(); } c.restore();
    S.text('THE THAMES', 1500, 640, { font: S.font(30, 'italic'), col: 'rgba(40,60,70,.7)', rot: .12 });
    // streets: dense blocks of the City and the riverside
    const r = K.rng(12); for (let i = 0; i < 160; i++) { const x = r() * 2000 - 80, yy = r() * 1000; const rv = 560 + Math.sin(x * .004 + 1) * 110 + Math.sin(x * .011) * 30; if (Math.abs(yy - rv) < 80) continue; const d = x < 900 ? 1 : .5; if (r() > d) continue;
      c.save(); c.globalAlpha = .55; K.rect(x, yy, 30 + r() * 40, 20 + r() * 30, '#c8b48c', { lift: 1, shadow: .1, key: 'blk' + i }); c.restore(); }
    // London Bridge with houses, the Tower, St Paul's
    K.rect(560, 420, 34, 250, '#8a7658', { lift: 4, key: 'lbr' }); for (let k = 0; k < 6; k++) K.rect(552, 430 + k * 40, 50, 24, '#a08a66', { lift: 3, key: 'lbh' + k }); S.text('London Bridge', 580, 700, { font: S.font(22, 'italic'), col: '#4a3a2a' });
    K.rect(760, 360, 70, 60, '#9a8a70', { lift: 4, key: 'tower' }); for (let k = 0; k < 4; k++) K.rect(756 + (k % 2) * 62, 350 + Math.floor(k / 2) * 60, 14, 14, '#8a7a60', { lift: 3, key: 'tw' + k }); S.text('The Tower', 795, 330, { font: S.font(22, 'italic'), col: '#4a3a2a' });
    K.ellipse(380, 330, 40, 34, '#9a8a70', { lift: 4 }); K.rect(345, 330, 70, 40, '#9a8a70', { lift: 4, key: 'stp' }); S.text("St Paul's", 380, 280, { font: S.font(22, 'italic'), col: '#4a3a2a' });
    S.text('THE CITY', 300, 180, { font: S.font(40), col: 'rgba(70,50,30,.7)' }); S.text('SOUTHWARK', 500, 850, { font: S.font(30), col: 'rgba(70,50,30,.6)' });
    const hl = o.hl || 0; if (hl > 0) { c.save(); c.globalAlpha = hl * .8; K.poly([[900, 360], [1300, 370], [1340, 470], [1280, 500], [900, 470]], '#c94b3a', { lift: 3, key: 'wapp' }); c.restore(); S.text('WAPPING', 1120, 420, { font: S.font(44), col: '#fbf5e6', alpha: hl }); }
    if (o.dot) { const p = 1 + .2 * Math.sin(t * 5); K.ellipse(o.dot[0], o.dot[1], 12 * p, 12 * p, '#1e1610', { lift: 3 }); if (o.dotLabel) S.label(o.dotLabel, o.dot[0] + 24, o.dot[1] + 56, o.dotK ?? 1, { size: 24 }); }
    if (o.extra) o.extra(); }); };
  // coal barge, side view, bow right; o.crew(): people sitting on the coal
  E.barge = (x, y, sc, t, o = {}) => { const c = C(); c.save(); c.translate(x, y + Math.sin(t * 1.2) * 4); c.rotate(Math.sin(t * .8) * .012); c.scale(sc, sc);
    K.blob([[-300, -90], [-220, -160], [-60, -176], [100, -172], [230, -150], [300, -96], [200, -80], [-200, -80]], '#1e1a18', { lift: 4 });
    for (let i = 0; i < 18; i++) K.ellipse(-230 + (i % 9) * 56, -128 - Math.floor(i / 9) * 26 + (i % 3) * 4, 30, 20, '#2a2624', { lift: 2 });
    if (o.crew) o.crew();
    K.poly([[-340, -100], [330, -100], [360, -140], [380, -40], [300, 30], [-300, 30], [-370, -40], [-360, -140]], '#4a3a2a', { lift: 7, key: 'brg' }); K.rect(-340, -100, 700, 12, '#2a2018', { lift: 2, key: 'brgr' });
    K.line([[120, -100], [120, -460]], '#3a2e22', 9); K.poly([[126, -440], [126, -140], [330, -150]], '#8a5a3a', { lift: 4, key: 'brs' });
    K.line([[-320, -110], [-380, -60]], '#3a2e22', 8);
    c.restore(); };
  // shipyard: hulls in frames on the slips
  E.shipyard = (x, y, sc, k = 1) => { const c = C(); c.save(); c.translate(x, y); c.scale(sc, sc);
    K.poly([[-400, 0], [400, 0], [380, 30], [-380, 30]], '#6a5a44', { lift: 3, key: 'slip' });
    for (let i = 0; i < 14; i++) { const fx = -300 + i * 46, h = 190 - Math.abs(i - 6.5) * 14; c.save(); c.strokeStyle = '#8a6a44'; c.lineWidth = 9; c.beginPath(); c.moveTo(fx - 30, -h); c.quadraticCurveTo(fx - 50, -20, fx, 0); c.quadraticCurveTo(fx + 50, -20, fx + 30, -h); c.stroke(); c.restore(); }
    K.rect(-330, -40, 660, 14, '#5a4030', { lift: 3, key: 'keel' }); if (k > .5) K.poly([[-320, -140], [0, -150], [0, -30], [-310, -30]], '#7a5a3a', { lift: 4, key: 'plank' });
    K.line([[-380, 0], [-380, -300]], '#4a3a2a', 8); K.line([[-380, -300], [-200, -300]], '#4a3a2a', 6); K.line([[-220, -300], [-220, -220]], '#8a7a5a', 3);
    c.restore(); };
  // church of St John, Wapping, in winter: benches, stove, a high window with snow
  E.church = (cam, t, o = {}) => { S.fill('#3a3430');
    S.layer(cam, .5, () => { K.rect(-300, -100, 2520, 1400, '#8a8070', { lift: 0, shadow: 0, key: 'chw' });
      for (const wx of [400, 1400]) { K.poly([[wx - 120, 520], [wx - 120, 220], [wx, 100], [wx + 120, 220], [wx + 120, 520]], '#c8d4dc', { lift: 3, key: 'chwin' + wx }); const c = C(); c.save(); c.strokeStyle = '#4a4440'; c.lineWidth = 8; c.beginPath(); c.moveTo(wx, 100); c.lineTo(wx, 520); c.moveTo(wx - 120, 330); c.lineTo(wx + 120, 330); c.stroke(); c.restore();
        c.save(); c.beginPath(); c.moveTo(wx - 116, 516); c.lineTo(wx - 116, 222); c.lineTo(wx, 104); c.lineTo(wx + 116, 222); c.lineTo(wx + 116, 516); c.clip(); c.fillStyle = '#f8f3e8'; const r = K.rng(wx); for (let i = 0; i < 30; i++) { const yy = (r() * 460 + t * (30 + r() * 30)) % 460 + 90; c.beginPath(); c.arc(wx - 120 + r() * 240, yy, 3 + r() * 3, 0, 7); c.fill(); } c.restore(); }
      K.rect(760, 180, 400, 280, '#2e3a2e', { lift: 6, key: 'board' }); S.text('A B C D E F G', 960, 260, { font: S.font(44, 'type'), col: '#e8e6dc' }); S.text('H I K L M N O', 960, 330, { font: S.font(44, 'type'), col: '#e8e6dc' }); S.text('P Q R S T U W', 960, 400, { font: S.font(44, 'type'), col: '#e8e6dc' }); });
    S.layer(cam, .8, () => { // the stove with glowing coals
      const sx = o.stoveX ?? 1560; K.rect(sx - 90, 620, 180, 240, '#2a2624', { lift: 8, key: 'stv' }); K.rect(sx - 24, 200, 48, 420, '#2a2624', { lift: 5, key: 'stp2' }); K.rect(sx - 60, 700, 120, 80, '#e8823a', { lift: 0, shadow: 0, key: 'stvf' });
      const fl = .8 + .2 * Math.sin(t * 9) * Math.sin(t * 5.3); S.glow(sx, 740, 420, 'rgba(255,150,60,A)', .45 * fl, 'screen'); });
    if (o.mid) S.layer(cam, .9, o.mid);
    S.layer(cam, 1, () => { K.rect(-300, 880, 2520, 400, '#5a4a3a', { lift: 0, shadow: 0, key: 'chfl' }); if (o.front) o.front(); });
  };
  // a wide macro of the mud with a hand and finds; o.items [[kind,x,y,k]]
  E.mudMacro = (cam, t, o = {}) => { S.fill('#5a4a36'); S.layer(cam, 1, () => { const c = C(), r = K.rng(33);
      for (let i = 0; i < 160; i++) { c.save(); c.globalAlpha = .45; K.ellipse(r() * 2400 - 240, r() * 1300 - 100, 30 + r() * 90, 10 + r() * 24, r() < .5 ? '#4a3c2c' : '#6e5e48', { shadow: 0, texture: false }); c.restore(); }
      for (let i = 0; i < 40; i++) K.ellipse(r() * 2200 - 100, r() * 1200 - 60, 8 + r() * 14, 6 + r() * 10, r() < .5 ? '#8a8478' : '#6a645a', { lift: 2 });
      for (let i = 0; i < 6; i++) { const x = r() * 2000, y = r() * 1000; K.ellipse(x, y, 120 + r() * 120, 24 + r() * 20, '#7a8274', { lift: 0, shadow: 0 }); c.save(); c.globalAlpha = .45; K.ellipse(x - 20, y - 4, 80, 5, '#d8d4c4', { shadow: 0, texture: false }); c.restore(); }
      for (const [kind, x, y, k] of (o.items || [])) { if (k <= 0) continue; const pop = k < .3 ? lerp(.3, 1.08, k / .3) : lerp(1.08, 1, clamp((k - .3) / .2)); c.save(); c.translate(x, y); c.scale(pop, pop);
        if (kind === 'coal') { K.poly([[-60, -30], [10, -56], [64, -20], [50, 36], [-40, 44]], '#1c1a1a', { lift: 6, key: 'coal' }); K.poly([[-20, -20], [20, -38], [30, -10]], '#3a3838', { lift: 0, shadow: 0, key: 'coalh' }); }
        if (kind === 'nail') { c.rotate(-.5); K.rect(-90, -8, 170, 16, '#b8743a', { lift: 5, key: 'nail' }); K.rect(80, -18, 14, 36, '#a8642a', { lift: 5, key: 'nailh' }); K.poly([[-90, -8], [-120, 0], [-90, 8]], '#a8642a', { lift: 4, key: 'nailp' }); }
        if (kind === 'rope') { c.save(); c.strokeStyle = '#b8a070'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(-120, 20); c.bezierCurveTo(-60, -60, 0, 60, 60, -10); c.bezierCurveTo(90, -40, 120, 0, 130, 30); c.stroke(); c.strokeStyle = 'rgba(80,60,30,.5)'; c.lineWidth = 3; c.setLineDash([8, 10]); c.stroke(); c.restore(); }
        if (kind === 'coin') { E.coin(0, 0, 44, '#c9a44a'); S.glow(0, 0, 160, 'rgba(255,230,160,A)', .4 + .3 * Math.sin(t * 6), 'screen'); }
        c.restore(); }
      if (o.front) o.front(); }); };
  // spelled-out letter times inside a phrase like "T-H-O-M-A-S. C-O-L-E."
  E.letterTimes = (ph) => { const i = AL.text.indexOf(ph); const out = []; for (let k = i; k < i + ph.length; k++) if (/[A-Z]/.test(AL.text[k])) out.push(AL.s[k]); return out; };
})();

// ================= at sea: deck, room, chest, bill =================
(function () {
  const W = 1920, H = 1080, { seg, ease, lerp } = K, C = () => K.ctx(), clamp = E.clamp;
  // the main deck seen from amidships: rolling horizon behind the bulwark, mast, guns, barrels
  E.deck = (cam, t, o = {}) => { const pal = o.pal || 'atlantic', roll = (o.roll ?? .025) * Math.sin(t * .7), rc = { ...cam, r: (cam.r || 0) + roll, y: (cam.y || 0) + Math.sin(t * .7 + 1) * 18 * (o.roll ?? .025) / .025 };
    E.sky(rc, t, pal, { seed: o.seed || 2 }); E.seaBack(rc, t, pal, 560, {}); if (o.far) S.layer(rc, .3, o.far);
    S.layer(cam, .9, () => { const c = C(), bw = o.bulwark || '#6a4a30';
      // shrouds from the mast down to the rail (behind the bulwark)
      const mx = o.mastX ?? 1300; c.save(); c.strokeStyle = 'rgba(40,28,16,.8)'; c.lineWidth = 4; for (let k = -3; k <= 3; k++) { if (!k) continue; c.beginPath(); c.moveTo(mx + k * 12, -300); c.lineTo(mx + k * 150, 640); c.stroke(); }
      c.lineWidth = 2; for (let j = 0; j < 14; j++) { const yy = 600 - j * 60, sp = (yy + 300) / 940 * 150; c.beginPath(); c.moveTo(mx - sp * 3, yy); c.lineTo(mx + sp * 3, yy); c.stroke(); } c.restore();
      K.rect(-400, 600, 2720, 180, bw, { lift: 8, key: 'bulw' + bw }); c.save(); c.strokeStyle = 'rgba(20,12,6,.3)'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-400, 640 + k * 36); c.lineTo(2320, 640 + k * 36); c.stroke(); } c.restore();
      K.rect(-400, 588, 2720, 22, K.shade(bw, -.25), { lift: 4, key: 'rail' + bw });
      for (let k = 0; k < 8; k++) K.rect(-300 + k * 360, 600, 18, 180, K.shade(bw, -.2), { lift: 3, key: 'stan' + k });
      if (o.guns !== false) for (const gx of (o.gunX || [200, 900, 1700])) E.cannon(gx, 860, .9, t, {});
      K.rect(mx - 38, -400, 76, 1300, '#5a3a22', { lift: 10, key: 'mainmast' }); for (const yy of [120, 480]) K.rect(mx - 46, yy, 92, 22, '#3a2618', { lift: 4, key: 'mhoop' + yy });
      // deck planks
      K.rect(-400, 780, 2720, 500, o.deckCol || '#a8865a', { lift: 0, shadow: 0, key: 'deckp' }); c.save(); c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 2; for (let k = 0; k < 10; k++) { const yy = 790 + k * k * 4 + k * 20; c.beginPath(); c.moveTo(-400, yy); c.lineTo(2320, yy); c.stroke(); } c.restore();
      if (o.props !== false) { E.barrel(420, 880, .9); E.barrel(520, 870, .8); E.coil(1550, 900, 1); K.rect(700, 820, 260, 60, '#5a4030', { lift: 3, key: 'hatch' }); c.save(); c.strokeStyle = '#3a2818'; c.lineWidth = 4; for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(700 + k * 43, 822); c.lineTo(700 + k * 43, 878); c.stroke(); } c.restore(); }
      if (o.mid) o.mid(); });
    S.layer(cam, 1, () => { if (o.front) o.front(); });
  };
  E.cannon = (x, y, s, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); const rec = o.recoil || 0; c.translate(-rec * 60, 0);
    K.rect(-120, -70, 200, 60, '#5a3a22', { lift: 5, key: 'gcar' }); K.ellipse(-80, -8, 30, 30, '#3a2618', { lift: 4 }); K.ellipse(40, -8, 30, 30, '#3a2618', { lift: 4 });
    K.poly([[-150, -130], [150, -115], [160, -95], [150, -78], [-150, -70], [-170, -100]], '#2a2a2e', { lift: 6, key: 'gbar' }); K.ellipse(-170, -100, 18, 18, '#222226', { lift: 3 });
    c.restore(); if (o.fire != null) { const dt = t - o.fire; if (dt > 0 && dt < 1.6) E.smokeBurst(x + (o.flip ? -170 : 170) * s, y - 100 * s, dt, s * 1.4, o.flip); } };
  // a poor room in Wapping: plank walls, one small window, a straw bed, a candle
  E.room = (cam, t, o = {}) => { S.fill('#2a2018');
    S.layer(cam, .7, () => { for (let i = 0; i < 18; i++) K.rect(-400 + i * 150, -100, 146, 1300, i % 3 ? '#5a4634' : '#50402e', { lift: 2, shadow: .2, key: 'rpl' + i });
      K.rect(1240, 240, 200, 180, o.night ? '#1c2438' : '#a8b0a8', { lift: 3, key: 'rwin' }); const c = C(); c.save(); c.strokeStyle = '#3a2a1c'; c.lineWidth = 8; c.strokeRect(1240, 240, 200, 180); c.beginPath(); c.moveTo(1340, 240); c.lineTo(1340, 420); c.moveTo(1240, 330); c.lineTo(1440, 330); c.stroke(); c.restore();
      K.rect(120, 700, 520, 120, '#8a7a50', { lift: 6, key: 'bed' }); K.rect(110, 680, 540, 40, '#6a5a3a', { lift: 4, key: 'bed2' });
      K.rect(1500, 640, 300, 24, '#5a4030', { lift: 6, key: 'tab' }); K.rect(1520, 660, 20, 200, '#4a3424', { lift: 3, key: 'tl1' }); K.rect(1760, 660, 20, 200, '#4a3424', { lift: 3, key: 'tl2' });
      if (o.candle !== false) { K.rect(1620, 590, 22, 50, '#efe6d0', { lift: 3, key: 'cnd' }); const fl = 1 + .1 * Math.sin(t * 13) * Math.sin(t * 7); K.ellipse(1631, 578, 7 * fl, 14 * fl, '#ffd890', { lift: 0, shadow: 0 }); S.glow(1631, 580, 520, 'rgba(255,200,120,A)', .45, 'screen'); }
      if (o.jar) E.jar(1700, 640, .35, o.jar); });
    S.layer(cam, 1, () => { K.rect(-400, 860, 2720, 400, '#4a3a2a', { lift: 0, shadow: 0, key: 'rfl' }); if (o.front) o.front(); });
  };
  E.chest = (x, y, s, open = 0, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    K.rect(-200, -160, 400, 160, '#5a3a22', { lift: 8, key: 'chb' }); for (const xx of [-150, 130]) K.rect(xx, -160, 20, 160, '#2a2a2e', { lift: 2, key: 'chs' + xx });
    if (o.name) S.text(o.name, 0, -80, { font: S.font(30, 'type'), col: '#e8d8b0' });
    c.save(); c.translate(0, -160); c.scale(1, lerp(1, -.35, open)); K.poly([[-206, 0], [206, 0], [190, -70], [-190, -70]], '#6a4428', { lift: 6, key: 'chl' }); c.restore();
    if (open > .5 && o.inside) { c.save(); c.globalAlpha = seg(open, .5, 1); o.inside(); c.restore(); }
    c.restore(); };
  // a handwritten account: lines appear at times; strikes; total
  E.bill = (cam, t, u, lines, o = {}) => { S.fill('#2a1c14'); S.layer(cam, 1, () => { const c = C();
    K.poly([[560, -20], [1380, -10], [1400, 1110], [540, 1100]], '#ece0c0', { lift: 14, key: 'bill' });
    S.text(o.title || 'The Account of', 960, 80, { font: S.font(40, 'italic'), col: '#4a2a1a' }); E.inkWrite(o.name || 'Wm. Cole, Seaman', 960, 150, 1, 54);
    lines.forEach(([txt, amt, at, strike], i) => { const yy = 260 + i * 92, k = seg(u, at, at + .7); if (k <= 0) return; E.inkWrite(txt, 820, yy, k, 40); E.inkWrite(amt, 1240, yy, k, 40, strike ? '#7a1c14' : '#2a1a10');
      if (strike != null) { const ks = seg(u, strike, strike + .4); if (ks > 0) K.line([[640, yy + 6], [lerp(640, 1320, ks), yy - 4]], '#7a1c14', 5); } });
    if (o.total) { const [txt, at] = o.total, k = seg(u, at, at + .8); if (k > 0) { c.save(); c.fillStyle = '#2a1a10'; c.fillRect(640, 260 + lines.length * 92 - 40, 700 * k, 4); c.restore(); E.inkWrite(txt, 960, 260 + lines.length * 92 + 60, k, 90, '#7a1c14'); } }
  }); };
})();

// ================= chapter III: crown, parchment, Kingston, pie, tear, gun deck, loot =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), clamp = E.clamp;
  E.crown = (x, y, s = 1, col = '#c9a44a') => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    K.rect(-110, -10, 220, 50, '#7a1f1f', { lift: 4, key: 'crcap' }); K.poly([[-120, 40], [-130, -70], [-70, -20], [0, -100], [70, -20], [130, -70], [120, 40]], col, { lift: 7, key: 'crown' + col });
    for (const [gx, gy, gc] of [[-130, -74, '#b8322a'], [0, -104, '#2a5a9a'], [130, -74, '#b8322a']]) K.ellipse(gx, gy, 14, 14, gc, { lift: 3 });
    K.rect(-124, 20, 248, 26, K.shade(col, -.15), { lift: 3, key: 'crband' + col }); for (let i = -2; i <= 2; i++) K.ellipse(i * 48, 33, 8, 8, i % 2 ? '#2a7a4a' : '#b8322a', { lift: 2 }); c.restore(); };
  E.seal = (x, y, s = 1, k = 1) => { if (k <= 0) return; const c = C(); c.save(); c.translate(x, y); const sc = s * (1 + (1 - ease(k)) * .8); c.scale(sc, sc); c.globalAlpha *= clamp(k * 2);
    K.poly([[-14, 40], [-40, 150], [-10, 130], [0, 160], [14, 40]], '#8a1c1c', { lift: 3, key: 'sealrib' }); K.poly([[6, 40], [40, 150], [12, 128], [20, 40]], '#a82424', { lift: 3, key: 'sealrib2' });
    const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 70 + (i % 3 ? 0 : 7); pts.push([Math.cos(a) * r, Math.sin(a) * r]); } K.poly(pts, '#9a2020', { lift: 6, key: 'sealwax' });
    K.ellipse(0, 0, 50, 50, '#b02a26', { lift: 2 }); c.save(); c.scale(.32, .32); E.crown(0, 10, 1, '#7a1414'); c.restore(); c.restore(); };
  // a parchment that unrolls downward; lines = [[txt, k, o]]
  E.parchment = (x, y, w, h, k, o = {}) => { const c = C(), hh = h * ease(clamp(k)); c.save(); c.translate(x, y);
    K.poly([[-w / 2, 0], [w / 2, 0], [w / 2 + 6, hh], [-w / 2 - 6, hh]], '#eee0bc', { smooth: true, lift: 10 }); c.save(); c.beginPath(); c.rect(-w / 2 - 10, 0, w + 20, hh); c.clip();
    if (o.title) S.text(o.title, 0, 90, { font: S.font(o.titleSize || 54), col: '#3a2010' }); (o.lines || []).forEach(([txt, lk, lo = {}], i) => { if (lk > 0) E.inkWrite(txt, lo.x ?? 0, lo.y ?? 180 + i * 70, lk, lo.size || 40, lo.col || '#2a1a10', lo.kind || 'script'); });
    if (o.inside) o.inside(); c.restore();
    for (const yy of [0, hh]) { K.rect(-w / 2 - 30, yy - 22, w + 60, 44, '#d8c8a0', { lift: 6, key: 'roll' + w }); K.ellipse(-w / 2 - 30, yy, 14, 22, '#c0ae88', { lift: 2 }); K.ellipse(w / 2 + 30, yy, 14, 22, '#c0ae88', { lift: 2 }); }
    c.restore(); };
  E.palm = (x, y, s, t, seed = 0) => { const c = C(), sw = Math.sin(t * 1.1 + seed) * .04; c.save(); c.translate(x, y); c.scale(s, s);
    const tr = []; for (let i = 0; i <= 10; i++) { const k = i / 10; tr.push([Math.sin(k * 2.2 + seed) * 40 * k + 60 * k * k - 18 + 18 * k * .3, -k * 520]); }
    for (let i = 0; i < 10; i++) K.poly([[tr[i][0] - 20 + i, tr[i][1]], [tr[i + 1][0] - 19 + i, tr[i + 1][1] - 4], [tr[i + 1][0] + 19 - i, tr[i + 1][1]], [tr[i][0] + 20 - i, tr[i][1] + 4]], i % 2 ? '#7a5a3a' : '#6a4a30', { lift: 3, key: 'palmtr' + i });
    const top = tr[10]; c.translate(top[0], top[1]); c.rotate(sw);
    for (let f = 0; f < 7; f++) { const a = -Math.PI / 2 + (f - 3) * .48 + (f > 3 ? .2 : 0), L = 230 + (f % 2) * 40, pts = [[0, 0]];
      for (let j = 1; j <= 8; j++) { const kk = j / 8, ax = Math.cos(a) * L * kk, ay = Math.sin(a) * L * kk + kk * kk * 120; pts.push([ax - Math.sin(a) * 26 * Math.sin(kk * Math.PI), ay + Math.cos(a) * 26 * Math.sin(kk * Math.PI)]); }
      for (let j = 7; j >= 1; j--) { const kk = j / 8, ax = Math.cos(a) * L * kk, ay = Math.sin(a) * L * kk + kk * kk * 120; pts.push([ax + Math.sin(a) * 18 * Math.sin(kk * Math.PI), ay - Math.cos(a) * 18 * Math.sin(kk * Math.PI)]); }
      K.poly(pts, f % 2 ? '#3a7a3a' : '#4a8a40', { smooth: true, lift: 5 }); }
    for (const [cx2, cy2] of [[-14, 14], [12, 18], [0, 26]]) K.ellipse(cx2, cy2, 15, 15, '#5a4026', { lift: 3 }); c.restore(); };
  // Kingston harbour: turquoise bay, blue hills, pastel warehouses, stone quay, palms
  E.kingston = (cam, t, o = {}) => { E.sky(cam, t, 'carib', { seed: 21 });
    S.layer(cam, .15, () => { K.poly([[-600, 560], [-200, 380], [200, 450], [600, 330], [1000, 420], [1400, 350], [1900, 440], [2500, 400], [2500, 620], [-600, 620]], '#6a8aa8', { lift: 0, shadow: 0, key: 'bluem' }); });
    E.seaBack(cam, t, 'carib', 600, {}); if (o.far) S.layer(cam, .5, o.far);
    S.layer(cam, .8, () => { for (let i = 0; i < 7; i++) { const x = -350 + i * 260, hgt = 200 + (i * 37) % 80, col = ['#e8c8a0', '#c8d8c0', '#e8b8a0', '#d8d0b0', '#b8c8d8', '#e8d0a0', '#d0b8a8'][i];
        K.rect(x, 840 - hgt, 230, hgt, col, { lift: 6, key: 'kw' + i }); K.poly([[x - 14, 840 - hgt], [x + 115, 840 - hgt - 70], [x + 244, 840 - hgt]], '#8a4a30', { lift: 5, key: 'kr' + i });
        for (let j = 0; j < 2; j++) K.rect(x + 40 + j * 110, 840 - hgt + 50, 44, 60, '#4a5a6a', { lift: 2, key: 'kwin' + i + j }); K.rect(x + 90, 770, 50, 70, '#5a3a26', { lift: 2, key: 'kdoor' + i }); }
      if (o.ship) o.ship(); });
    S.layer(cam, 1, () => { K.rect(-600, 840, 3200, 500, '#a89a80', { lift: 8, key: 'kquay' }); S.stone(-600, 840, 3200, 400, .35); E.palm(-120, 900, 1.0, t, 1); E.palm(1980, 900, .9, t, 3);
      if (o.front) o.front(); });
  };
  E.pie = (x, y, r, k, slices) => { const c = C(); let a0 = -Math.PI / 2; K.ellipse(x, y + 12, r + 8, r + 8, 'rgba(0,0,0,.2)', { lift: 0, shadow: 0, texture: false });
    slices.forEach(([fr, col, lab, lk = 1, pop = 0], i) => { const a1 = a0 + fr * Math.PI * 2 * clamp(k), mid = (a0 + a1) / 2, ox = Math.cos(mid) * pop, oy = Math.sin(mid) * pop, pts = [[x + ox, y + oy]];
      for (let j = 0; j <= 24; j++) { const a = a0 + (a1 - a0) * j / 24; pts.push([x + ox + Math.cos(a) * r, y + oy + Math.sin(a) * r]); } if (a1 > a0 + .01) K.poly(pts, col, { smooth: true, lift: 6 });
      if (lab && lk > 0) S.label(lab, x + ox + Math.cos(mid) * r * 1.35, y + oy + Math.sin(mid) * r * 1.25, lk, { size: 28, align: 'center' }); a0 = a1; }); };
  // the sky tearing: a jagged bright crack across the frame, k 0..1 opening then closing
  E.tear = (k, seed = 3) => { if (k <= 0) return; const c = C(), r = K.rng(seed), pts = []; for (let x = -40; x <= 1960; x += 80) pts.push([x, 420 + (r() - .5) * 160 + Math.sin(x * .004) * 80]);
    const w = Math.sin(clamp(k) * Math.PI) * 70; c.save(); c.fillStyle = '#fffaf0'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y - w / 2) : c.moveTo(x, y - w / 2)); for (let i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i][0], pts[i][1] + w / 2); c.closePath();
    c.shadowColor = 'rgba(255,240,200,.9)'; c.shadowBlur = 60; c.fill(); c.restore(); };
  // the gun deck: low beams, a row of cannons, square ports of light, a lantern
  E.gunDeck = (cam, t, o = {}) => { S.fill('#1c140e');
    S.layer(cam, .7, () => { K.rect(-500, 80, 2900, 900, '#3a2a1e', { lift: 0, shadow: 0, key: 'gdwall' }); for (let i = 0; i < 6; i++) { const px = -200 + i * 420; K.rect(px, 420, 150, 130, o.pal === 'night' ? '#2a3a5a' : '#a8c8d8', { lift: 2, key: 'gport' + i }); S.glow(px + 75, 485, 260, 'rgba(255,240,210,A)', .25, 'screen'); }
      for (let i = 0; i < 8; i++) K.rect(-500 + i * 380, -60, 60, 1200, '#2a1c12', { lift: 4, key: 'gknee' + i }); });
    S.layer(cam, .85, () => { for (let i = 0; i < 6; i++) E.cannon(-125 + i * 420, 700, .8, t, { fire: o.fires ? o.fires[i % o.fires.length] : undefined, recoil: o.recoil ? o.recoil(i) : 0 }); });
    S.layer(cam, 1, () => { K.rect(-500, 760, 2900, 600, '#4a3624', { lift: 0, shadow: 0, key: 'gfloor' }); for (let i = 0; i < 5; i++) K.rect(-500, -40 + i * 0, 2900, 70, '#24180e', { lift: 6, key: 'gbeam' });
      const sw = Math.sin(t * 1.3) * .15, c = C(); c.save(); c.translate(960, 30); c.rotate(sw); K.line([[0, 0], [0, 110]], '#1a120a', 4); K.rect(-26, 110, 52, 70, '#5a4020', { lift: 4, key: 'lant' }); K.ellipse(0, 145, 14, 20, '#ffd890', { lift: 0, shadow: 0 }); c.restore(); S.glow(960 + Math.sin(sw) * -150, 175, 560, 'rgba(255,190,110,A)', .5, 'screen');
      if (o.front) o.front(); });
  };
  E.sack = (x, y, s, col = '#a88a5a', lab) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); K.blob([[-60, 0], [-70, -80], [-40, -150], [0, -170], [40, -150], [70, -80], [60, 0]], col, { lift: 6 }); K.line([[-30, -150], [30, -150]], '#5a4020', 5); if (lab) S.text(lab, 0, -70, { font: S.font(24, 'type'), col: '#4a2a14' }); c.restore(); };
  E.coinPile = (x, y, n, r = 18, col = '#c8ccd0') => { let i = 0; for (let row = 0; i < n; row++) { const w = Math.max(1, 9 - row); for (let j = 0; j < w && i < n; j++, i++) E.coin(x + (j - (w - 1) / 2) * r * 1.5, y - row * r * .9, r, col, i); } };
})();

// ================= chapter IV: treaty hall, tavern, forecastle =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), clamp = E.clamp;
  E.diplomat = (seed, coat) => { const p = E_person(seed, { kind: 'town', female: false }); return { ...p, hair: K.HAIR.fullwig, hairCol: ['#ece6da', '#d8d0c0', '#c8b898'][seed % 3], hat: undefined, beard: undefined, outfit: 'frock', coat, sleeve: coat, vest: '#c8b080', cravat: '#f4f0e6', trousers: coat, age: 50 }; };
  // a panelled hall with tall windows and a long green table (Utrecht)
  E.hall = (cam, t, o = {}) => { S.fill('#3a3026');
    S.layer(cam, .7, () => { for (let i = 0; i < 14; i++) K.rect(-500 + i * 220, -100, 216, 1300, i % 2 ? '#7a6a50' : '#72624a', { lift: 2, shadow: .2, key: 'hpan' + i });
      for (let i = 0; i < 4; i++) { const x = -160 + i * 620; K.rect(x, 80, 260, 520, '#c8d0d0', { lift: 4, key: 'hwin' + i }); const c = C(); c.save(); c.strokeStyle = '#4a3a2a'; c.lineWidth = 8; c.strokeRect(x, 80, 260, 520); for (let j = 1; j < 4; j++) { c.beginPath(); c.moveTo(x, 80 + j * 130); c.lineTo(x + 260, 80 + j * 130); c.stroke(); } c.beginPath(); c.moveTo(x + 130, 80); c.lineTo(x + 130, 600); c.stroke(); c.restore(); S.glow(x + 130, 340, 420, 'rgba(255,250,230,A)', .3, 'screen'); }
      K.rect(760, 60, 400, 120, '#8a6a3a', { lift: 4, key: 'hbanner' }); S.text(o.banner ?? 'PAX', 960, 124, { font: S.font(70), col: '#f0e0b0' }); });
    S.layer(cam, 1, () => { K.rect(-500, 900, 2900, 400, '#5a4634', { lift: 0, shadow: 0, key: 'hfloor' }); if (o.behind) o.behind();
      K.rect(200, 800, 1520, 40, '#2a5a3a', { lift: 8, key: 'htable' }); K.rect(200, 840, 1520, 200, '#24482e', { lift: 6, key: 'htable2' }); if (o.front) o.front(); });
  };
  // a low tavern: beams, barrels, a fire, lanterns; warm light
  E.tavern = (cam, t, o = {}) => { S.fill('#2a1c12'); const drift = o.drift;
    S.layer(cam, .7, () => { for (let i = 0; i < 16; i++) K.rect(-500 + i * 190, -100, 186, 1300, drift ? ['#8a7a62', '#7a6e5a', '#9a8a70'][i % 3] : ['#5a4030', '#523a2a'][i % 2], { lift: 2, shadow: .2, key: 'tvw' + i + !!drift });
      if (!drift) { K.rect(1380, 360, 380, 380, '#3a2a1e', { lift: 6, key: 'tfire' }); K.rect(1420, 540, 300, 200, '#1a120c', { lift: 0, shadow: 0, key: 'tfire2' }); const fl = 1 + .12 * Math.sin(t * 11) * Math.sin(t * 5.3);
        for (let f = 0; f < 5; f++) { const fx = 1480 + f * 45, h = 120 + 60 * Math.sin(t * (6 + f) + f * 2) ** 2, w = 34; K.poly([[fx - w, 740], [fx - w * .6, 740 - h * .5], [fx + Math.sin(t * 9 + f) * 8, 740 - h], [fx + w * .6, 740 - h * .5], [fx + w, 740]], f % 2 ? '#f0a040' : '#e87830', { smooth: true, lift: 0, shadow: 0 }); K.poly([[fx - w * .5, 740], [fx, 740 - h * .55], [fx + w * .5, 740]], '#ffd880', { smooth: true, lift: 0, shadow: 0 }); }
        for (let l = 0; l < 3; l++) K.rect(1470 + l * 70, 730, 90, 22, '#3a2416', { lift: 2, key: 'log' + l }); S.glow(1570, 650, 700, 'rgba(255,150,60,A)', .5 * fl, 'screen'); }
      else { K.rect(1300, 240, 300, 200, '#9ad0e0', { lift: 3, key: 'tdw' }); K.rect(1300, 350, 300, 90, '#3a9aaa', { lift: 0, shadow: 0, key: 'tdsea' }); const cw = C(); cw.save(); cw.strokeStyle = '#5a4a34'; cw.lineWidth = 14; cw.strokeRect(1300, 240, 300, 200); cw.lineWidth = 8; cw.beginPath(); cw.moveTo(1450, 240); cw.lineTo(1450, 440); cw.stroke(); cw.restore(); K.rect(1280, 436, 340, 22, '#6a5a40', { lift: 4, key: 'tdsill' }); S.glow(1450, 340, 500, 'rgba(255,220,160,A)', .35, 'screen'); }
      for (let i = 0; i < 3; i++) E.barrel(-100 + i * 150, 760, 1.0); K.rect(-300, 560, 700, 20, '#4a3020', { lift: 4, key: 'tshelf' }); for (let i = 0; i < 7; i++) K.rect(-280 + i * 95, 470, 36, 90, ['#2a5a3a', '#5a3a2a', '#3a4a2a'][i % 3], { lift: 3, key: 'tbot' + i }); });
    S.layer(cam, .9, () => { for (let i = 0; i < 6; i++) K.rect(-500 + i * 560, -40, 2900, 60, '#24180e', { lift: 6, key: 'tbeam' }); for (const lx of [400, 1100]) { K.line([[lx, 20], [lx, 140]], '#1a120a', 4); K.rect(lx - 24, 140, 48, 64, '#5a4020', { lift: 4, key: 'tl' + lx }); K.ellipse(lx, 172, 12, 18, '#ffd890', { lift: 0, shadow: 0 }); S.glow(lx, 180, 520, 'rgba(255,190,110,A)', .45, 'screen'); } });
    S.layer(cam, 1, () => { K.rect(-500, 900, 2900, 400, '#3a2a1c', { lift: 0, shadow: 0, key: 'tflr' }); if (o.behind) o.behind();
      if (o.table !== false) { K.rect(560, 830, 800, 30, '#6a4a30', { lift: 8, key: 'ttab' }); K.rect(600, 860, 24, 160, '#4a3424', { lift: 3, key: 'ttl' }); K.rect(1300, 860, 24, 160, '#4a3424', { lift: 3, key: 'ttr' });
        for (const mx of [760, 1160]) { K.rect(mx - 26, 770, 52, 64, '#8a8a7a', { lift: 4, key: 'mug' + mx }); K.ellipse(mx, 772, 26, 8, '#d8c8a0', { lift: 0, shadow: 0 }); } }
      if (o.front) o.front(); });
  };
  // the forecastle at night: hammocks, a slit of moonlight, eyes
  E.forecastle = (cam, t, o = {}) => { S.fill('#0c0a0e');
    S.layer(cam, .8, () => { const mk = o.moon ?? 1; if (mk > 0) { const c = C(); c.save(); c.globalAlpha = mk; c.fillStyle = 'rgba(150,170,210,.18)'; c.beginPath(); c.moveTo(1200, -100); c.lineTo(1320, -100); c.lineTo(1500, 1200); c.lineTo(1100, 1200); c.closePath(); c.fill(); c.restore(); }
      for (let i = 0; i < 7; i++) { const x = -200 + i * 330, sw = Math.sin(t * .7 + i) * 10, c = C(); c.save(); c.translate(x + sw, 0);
        K.line([[-150, 200], [-130, 420]], '#2a2420', 3); K.line([[150, 200], [130, 420]], '#2a2420', 3); K.blob([[-140, 420], [0, 470], [140, 420], [0, 520]], '#3a3430', { lift: 3 }); c.restore(); } });
    S.layer(cam, 1, () => { if (o.front) o.front(); });
  };
  E.eyes = (x, y, s, t, open = 1, look = 0, seed = 0) => { if (open <= 0) return; const c = C(), bl = ((t + seed * .9) % 4.3) < .12 ? .1 : 1; for (const d of [-1, 1]) { c.save(); c.fillStyle = `rgba(240,232,210,${open})`; c.beginPath(); c.ellipse(x + d * 26 * s, y, 13 * s, 8 * s * bl, 0, 0, 7); c.fill(); c.fillStyle = '#0a0806'; c.beginPath(); c.arc(x + d * 26 * s + look * 5 * s, y, 5 * s * bl, 0, 7); c.fill(); c.restore(); } };
})();

// ================= chapter VII: Nassau beach, sail tents, a swaddled baby =================
(function () {
  const { seg, ease, lerp } = K, C = () => K.ctx(), clamp = E.clamp;
  E.tent = (x, y, s, col = '#e8dcc0', seed = 0) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    K.poly([[-160, 0], [0, -180 - (seed % 3) * 20], [170, 0]], col, { lift: 6, key: 'tent' + seed }); K.poly([[-30, 0], [0, -150], [30, 0]], K.shade(col.length === 7 ? col : '#e8dcc0', -.35), { lift: 2, key: 'tentd' + seed });
    K.line([[0, -180 - (seed % 3) * 20], [0, -230 - (seed % 3) * 20]], '#4a3424', 5); K.line([[-160, 0], [-200, 20]], '#8a7a5a', 2); K.line([[170, 0], [210, 20]], '#8a7a5a', 2);
    const c2 = C(); c2.save(); c2.strokeStyle = 'rgba(90,70,40,.35)'; c2.lineWidth = 2; for (let i = 1; i < 4; i++) { c2.beginPath(); c2.moveTo(-160 + i * 40, 0); c2.lineTo(0 - 4 + i * 2, -170); c2.stroke(); } c2.restore(); c.restore(); };
  E.shack = (x, y, s, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s);
    for (let i = 0; i < 8; i++) K.rect(-240 + i * 60, -300 + (i % 3) * 8, 58, 300 - (i % 3) * 8, ['#a89878', '#988868', '#b8a888', '#8a7a60'][i % 4], { lift: 4, key: 'shk' + i });
    K.poly([[-280, -290], [0, -400], [280, -290], [280, -270], [-280, -270]], '#7a6a4a', { lift: 6, key: 'shroof' }); K.rect(-70, -200, 140, 200, '#2a1c12', { lift: 2, key: 'shdoor' });
    if (o.sign) { K.rect(-120, -360, 240, 60, '#6a4a2a', { lift: 4, key: 'shsign' }); S.text(o.sign, 0, -322, { font: S.font(30, 'type'), col: '#f0e0c0' }); }
    if (o.lamp) { K.ellipse(170, -230, 14, 20, '#ffd890', { lift: 0, shadow: 0 }); S.glow(170, -230, 240, 'rgba(255,190,110,A)', .5, 'screen'); } c.restore(); };
  // Nassau: captured ships in the harbour, sail tents on the sand, driftwood shacks, palms
  E.nassau = (cam, t, o = {}) => { const pal = o.pal || 'carib'; E.sky(cam, t, pal, { seed: 71, sun: o.sun });
    E.seaBack(cam, t, pal, 560, {});
    S.layer(cam, .45, () => { for (let i = 0; i < (o.ships ?? 6); i++) E.ship(-100 + i * 380 + (i % 2) * 90, 640 + (i % 3) * 14, .28 + (i % 3) * .04, t, { masts: 1 + (i % 3), flag: i % 3 === 0 ? 'jolly' : i % 3 === 1 ? 'spain' : null, col: ['#4a3424', '#6a4a2a', '#3a2a20'][i % 3], furl: .8, roll: .008, seed: i * 11 }); if (o.harbour) o.harbour(); });
    S.layer(cam, .75, () => { K.poly([[-600, 760], [200, 730], [1000, 750], [1800, 720], [2600, 750], [2600, 1400], [-600, 1400]], '#e8d8a8', { lift: 6, key: 'nsand' });
      const tc = ['#e8dcc0', '#d8ccb0', '#c8b898', '#e0d4bc']; for (let i = 0; i < 9; i++) E.tent(-300 + i * 300 + (i % 2) * 60, 800 + (i % 3) * 16, .7 + (i % 2) * .1, tc[i % 4], i);
      E.palm(-260, 820, .9, t, 1); E.palm(2120, 820, .95, t, 2); E.palm(1580, 790, .7, t, 4); if (o.mid) o.mid(); });
    S.layer(cam, 1, () => { K.rect(-600, 960, 3200, 400, '#e0cc98', { lift: 0, shadow: 0, key: 'nsand2' }); if (o.front) o.front(); });
  };
  E.baby = (x, y, s, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
    K.blob([[-90, -10], [-60, -50], [40, -50], [110, -20], [110, 30], [40, 50], [-60, 44]], o.wrap || '#f2ecdc', { lift: 5 }); K.line([[-20, -40], [60, 40]], 'rgba(160,140,110,.5)', 3);
    c.save(); c.translate(-80, -20); c.scale(.55, .55); K.head(CAST.will, o.expr ? K.EXPR[o.expr] : K.EXPR.warm, { time: t, turn: -.3, look: o.look || [0, -.5], blink: o.sleep ? 1 : 0 }); c.restore();
    if (o.hand != null) { c.save(); c.translate(-10 + Math.sin(t * 3) * 6 * o.hand, -60 - o.hand * 40); K.ellipse(0, 0, 16, 14, CAST.will.skin, { lift: 3 }); c.restore(); } c.restore(); };
})();

// ---- Chapter XI: the Admiralty court at the Old Bailey ----
(function () {
  const C = () => K.ctx();
  // cold stone hall: tall windows, the royal arms, the judge's bench; o.bench (judge behind), o.dock (prisoner), o.front
  E.court = (cam, t, o = {}) => { S.fill('#2a2a2e');
    S.layer(cam, .55, () => { K.rect(-500, -200, 2900, 1500, '#8c8a84', { lift: 0, shadow: 0, key: 'cwall' }); const c = C();
      c.save(); c.strokeStyle = 'rgba(60,60,58,.35)'; c.lineWidth = 3; for (let r = 0; r < 18; r++) { const y = -200 + r * 80; c.beginPath(); c.moveTo(-500, y); c.lineTo(2400, y); c.stroke(); for (let k = 0; k < 20; k++) { const x = -500 + k * 160 + (r % 2) * 80; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 80); c.stroke(); } } c.restore();
      for (const wx of [-260, 180, 1580, 2020]) { K.rect(wx, 40, 240, 560, '#b8c4cc', { lift: 4, key: 'cwin' + wx }); const cc = C(); cc.save(); cc.strokeStyle = '#4a4a48'; cc.lineWidth = 10; cc.strokeRect(wx, 40, 240, 560); cc.lineWidth = 5; for (let i = 1; i < 4; i++) { cc.beginPath(); cc.moveTo(wx, 40 + i * 140); cc.lineTo(wx + 240, 40 + i * 140); cc.stroke(); } cc.beginPath(); cc.moveTo(wx + 120, 40); cc.lineTo(wx + 120, 600); cc.stroke(); cc.restore();
        S.glow(wx + 120, 700, 420, 'rgba(200,215,230,A)', .25, 'screen'); }
      // royal arms above the bench
      K.rect(840, 40, 240, 260, '#7a1c1c', { lift: 6, key: 'arms' }); K.poly([[880, 110], [1040, 110], [1040, 210], [960, 270], [880, 210]], '#c9a44a', { lift: 4, key: 'shield' }); K.poly([[900, 130], [1020, 130], [1020, 200], [960, 245], [900, 200]], '#1c2a5a', { lift: 0, shadow: 0, key: 'shield2' }); E.crown(960, 70, .8);
      K.rect(500, 300, 920, 60, '#5a1c1c', { lift: 4, key: 'drape' }); for (let i = 0; i < 9; i++) K.poly([[500 + i * 102, 360], [602 + i * 102, 360], [551 + i * 102, 400]], '#5a1c1c', { lift: 2, key: 'drp' + i }); });
    S.layer(cam, .8, () => { if (o.bench) o.bench(); K.rect(500, 560, 920, 60, '#3a2a1c', { lift: 8, key: 'bench' }); K.rect(520, 620, 880, 460, '#4a3424', { lift: 6, key: 'bench2' }); const c = C(); c.save(); c.strokeStyle = 'rgba(30,20,12,.5)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) c.strokeRect(550 + i * 142, 660, 110, 180); c.restore();
      K.rect(-500, 1000, 2900, 300, '#3a3632', { lift: 0, shadow: 0, key: 'cfloor' }); if (o.mid) o.mid(); });
    S.layer(cam, 1, () => { if (o.dock) { K.rect(1500, 880, 520, 40, '#3a2a1c', { lift: 8, key: 'dockr' }); o.dock(); K.rect(1500, 920, 520, 200, '#4a3424', { lift: 6, key: 'dockb' }); for (let i = 0; i < 7; i++) K.rect(1520 + i * 80, 700, 10, 190, '#2a1c12', { lift: 3, key: 'dsp' + i }); K.rect(1500, 690, 520, 16, '#2a1c12', { lift: 4, key: 'dtop' }); }
      if (o.front) o.front(); });
  };
})();

// ---- Chapter XII: the procession — cart, silver oar, London Bridge ----
(function () {
  const C = () => K.ctx();
  E.oar = (x, y, s = 1, rot = -.6) => { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); K.rect(-6, -260, 12, 260, '#c8ccd4', { lift: 4, key: 'oars' }); K.blob([[-6, -250], [6, -250], [26, -330], [22, -420], [0, -440], [-22, -420], [-26, -330]], '#dfe3ea', { lift: 5 });
    K.line([[0, -260], [0, -420]], '#a8acb4', 3); S.glow(0, -360, 80, 'rgba(255,255,255,A)', .35, 'screen'); c.restore(); };
  // the hangman's cart: two wheels, rails; o.riders() drawn inside (between the back and front rails)
  E.cart = (x, y, s, t, o = {}) => { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); const wr = (t * (o.speed ?? 1.2)) % (Math.PI * 2);
    K.rect(-260, -200, 520, 20, '#5a4430', { lift: 4, key: 'crt0' }); if (o.riders) o.riders();
    K.rect(-280, -120, 560, 60, '#6a5038', { lift: 6, key: 'crt1' }); for (let i = 0; i < 7; i++) K.rect(-260 + i * 86, -200, 12, 90, '#5a4430', { lift: 4, key: 'crs' + i }); K.rect(-280, -210, 560, 16, '#5a4430', { lift: 5, key: 'crt2' });
    for (const wx of [-170, 170]) { c.save(); c.translate(wx, -40); K.ellipse(0, 0, 70, 70, '#4a3828', { lift: 6 }); K.ellipse(0, 0, 54, 54, '#6a5038', { lift: 0, shadow: 0 }); c.rotate(wr); for (let k = 0; k < 6; k++) { c.rotate(Math.PI / 3); K.rect(-4, 0, 8, 54, '#4a3828', { lift: 0, shadow: 0, key: 'spk' + k }); } K.ellipse(0, 0, 12, 12, '#3a2a1c', { lift: 2 }); c.restore(); }
    K.line([[280, -90], [420, -60]], '#5a4430', 10); c.restore(); };
  // London Bridge with its houses, seen along the roadway; river below
  E.bridge = (cam, t, o = {}) => { E.sky(cam, t, 'grey', { seed: 121 });
    S.layer(cam, .35, () => { const c = C(); c.fillStyle = '#9a9c98'; for (let i = 0; i < 14; i++) { const h = 120 + (i * 37) % 90; c.fillRect(-300 + i * 190, 560 - h, 150, h + 40); } K.poly([[1500, 560], [1560, 340], [1620, 560]], '#8a8c88', { lift: 0, shadow: 0, key: 'spire' }); });
    S.layer(cam, .6, () => { const hc = ['#8a6a4a', '#a88a64', '#7a5a3a', '#b89a74', '#6a5038']; for (let i = 0; i < 11; i++) { const x = -400 + i * 260, h = 360 + (i % 3) * 60; K.rect(x, 700 - h, 240, h, hc[i % 5], { lift: 5, key: 'bh' + i }); K.poly([[x - 10, 700 - h], [x + 120, 700 - h - 90], [x + 250, 700 - h]], '#4a3a2c', { lift: 4, key: 'bhr' + i });
        for (let w = 0; w < 2; w++) for (let r = 0; r < 2; r++) K.rect(x + 40 + w * 110, 700 - h + 60 + r * 120, 50, 60, '#3a3430', { lift: 0, shadow: 0, key: 'bw' + i + w + r });
        } K.rect(-500, 700, 3000, 60, '#5a4a3a', { lift: 4, key: 'bjet' }); K.rect(-500, 760, 3000, 400, '#7a7268', { lift: 0, shadow: 0, key: 'bdeck' }); for (let i = 0; i < 30; i++) K.rect(-500 + i * 100, 760, 3, 400, 'rgba(0,0,0,.12)', { lift: 0, shadow: 0, key: 'bset' + i }); });
    S.layer(cam, 1, () => { K.rect(-500, 960, 2900, 400, '#6a625a', { lift: 0, shadow: 0, key: 'broad' }); if (o.front) o.front(); });
  };
})();
