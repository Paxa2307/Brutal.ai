// COLD OPEN: Senate on TV (hands only) → static turns to snow → the boy on the corner, 1915
window.SB = [
  { id: 'tv', t0: 0, draw(u, D, t) {
      const img = E.tvFrame(t, tt => E.hearingHands(tt));
      // tv screen center sits at (960, 280) in bar space. z: push on the screen, then pull back to the bar, then out to a wall of bars
      const tm = S.T('Thirty million'), tl = S.T('Your lawyer');
      let z; if (u < tm) z = lerp(4.2, 4.6, u / tm); else if (u < tl) z = lerp(4.6, .32, ease((u - tm) / (tl - tm - .2))); else z = lerp(.32, 5.2, ease((u - tl) / 1.6));
      const cam = { x: 0, y: -250, z };
      if (z >= 1) { S.layer(cam, 1, () => E.bar(t, img)); }
      else { // a mosaic of identical bars: thirty million viewers
        const bar = window._barC || (window._barC = (() => { const c = document.createElement('canvas'); c.width = 960; c.height = 540; return c; })());
        const g = bar.getContext('2d'); S.use(g); g.setTransform(.5, 0, 0, .5, 0, 0); S.layer({ x: 0, y: -250, z: 1 }, 1, () => E.bar(t, img)); g.setTransform(1, 0, 0, 1, 0, 0); S.use(document.getElementById('c').getContext('2d'));
        const ctx = K.ctx(); S.fill('#120c0a'); const tw = W * z, th = H * z; const cx = W / 2 - tw / 2, cy = H / 2 - th / 2 + 250 * z * 0;
        for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = cx + i * tw * 1.04, y = cy + j * th * 1.04; if (x > W || y > H || x + tw < 0 || y + th < 0) continue; ctx.drawImage(bar, x, y, tw, th); }
      }
      const kc = seg(u, tm + .6, tm + 1.6) * (1 - seg(u, tl - .4, tl)); if (kc > 0) { const n = Math.floor(lerp(1, 30000000, ease(seg(u, tm + .6, tl - .8)))); S.label(n.toLocaleString('en-US') + ' VIEWERS', W / 2, 140, kc, { size: 48, align: 'center' }); }
      const ks = seg(u, D - .9, D); if (ks > 0) E.static(t, ks);
    } },
  { id: 'corner', at: 'Tonight, you are nine', lead: .6, draw(u, D, t) {
      const t2 = S.T('twelve newspapers') - S.T('Tonight, you are nine') + .6;
      const cam = { x: lerp(-260, 60, ease(u / D)), y: lerp(-520, 0, seg(u, 0, 4.2)), z: lerp(1, 1.3, seg(u, 3.5, t2)) * lerp(1, 2.6, seg(u, D - 1.6, D)) };
      const tc = u > D - 1.6 ? { x: lerp(cam.x, 160, seg(u, D - 1.6, D)), y: lerp(cam.y, -150, seg(u, D - 1.6, D)), z: cam.z } : cam;
      S.mulberry(tc, t, { front: () => E.newsboy(t, { shout: [[1.6, 2.6], [4.2, 5.2]] }) });
      S.label('MULBERRY STREET  ·  NEW YORK  ·  1915', 70, 106, seg(u, 1.2, 2.4) * (1 - seg(u, D - 2, D - 1.4)));
      const ks = 1 - seg(u, 0, .9); if (ks > 0) E.static(t, ks);
    } },
];
