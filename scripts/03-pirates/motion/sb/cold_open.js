// COLD OPEN: the crowd at Execution Dock (future) → a penny paper with a blurred name → 1705, a boy knee-deep in the Thames with one nail
(function () {
  const T = S.T, C = () => K.ctx();
  const crowdA = E.rows(500, 3, 12, 1180, { x0: -140, dx: 190, dy: 70, s: 1.05, kinds: ['sailor', 'town', 'sailor', 'pirate'], look: [.6, -.2] });
  const crowdB = E.rows(700, 2, 16, 960, { x0: -300, dx: 160, dy: 40, s: .6 });
  const sheet = (w) => { const c = C(); c.save(); c.translate(0, w * .3); c.rotate(-.2); K.rect(-34, -46, 68, 92, '#ece2c8', { lift: 3, key: 'msheet' }); c.fillStyle = 'rgba(30,22,16,.6)'; for (let l = 0; l < 6; l++) c.fillRect(-26, -36 + l * 13, 52 - (l % 3) * 10, 5); c.restore(); };
  window.SB = [
    // dawn over the river; a fly-over of the crowd to the gallows on the mud
    { id: 'crowd', t0: 0, grade: { vig: 'rgba(30,24,20,.5)' }, draw(u, D, t) {
        const cam = { x: lerp(-260, 220, ease(u / D)), y: lerp(-160, 40, ease(u / D)), z: lerp(1.0, 1.45, ease(u / D)) };
        E.thames(cam, t, { pal: 'dawn', tide: 0, stairs: false, front: () => E.gallows(1320, 900, 1, t) });
        S.layer(cam, 1.15, () => S.silhouette(() => E.crowd(t, crowdB), 'rgba(40,34,36,.82)'));
        S.layer(cam, 1.35, () => E.crowd(t, crowdA));
        const k = seg(u, T('ten thousand') - .2, T('ten thousand') + 1.2); if (k > 0) S.label(Math.round(lerp(1, 10000, ease(k))).toLocaleString('en-US') + ' PEOPLE', 80, 110, seg(u, T('ten thousand') - .3, T('ten thousand') + .3) * (1 - seg(u, D - .6, D)), { size: 40 });
      } },
    // two hundred yards from the room where you were born
    { id: 'yards', at: 'It will happen on a strip', tr: 'wipe', grade: { vig: 'rgba(30,24,20,.45)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: 60, y: -180, z: .8 }, { x: 0, y: -120, z: .9 });
        E.thames(cam, t, { pal: 'dawn', tide: 0, stairsX: 760, ships: true, front: () => { E.gallows(1500, 930, 1, t);
          // the lit window of the house where you were born, and the dotted path to it
          const wx = 340, wy = 40, k = seg(u, T('two hundred yards') - T('It will happen on a strip') - .2, T('two hundred yards') - T('It will happen on a strip') + 1.4);
          K.rect(wx - 30, wy - 36, 60, 72, '#f2c97a', { lift: 2, key: 'bornwin' }); S.glow(wx, wy, 160, 'rgba(255,210,140,A)', .6 * seg(u, .4, 1.4), 'screen');
          if (k > 0) { const c = C(); c.save(); c.strokeStyle = '#a8241c'; c.lineWidth = 7; c.setLineDash([18, 14]); c.beginPath(); const x0 = 1500, y0 = 380; c.moveTo(x0, y0); c.quadraticCurveTo(900, -120, lerp(x0, wx, k), lerp(y0, wy + 40, k) - Math.sin(k * Math.PI) * 60); c.stroke(); c.restore(); } } });
        S.label('200 YARDS', 820, 140, seg(u, T('two hundred yards') - T('It will happen on a strip') + .6, T('two hundred yards') - T('It will happen on a strip') + 1.4), { size: 44 });
        S.label('WHERE YOU WERE BORN', 160, 360, seg(u, T('the room where') - T('It will happen on a strip'), T('the room where') - T('It will happen on a strip') + 1), { size: 30 });
      } },
    // a boy sells the penny paper; the name on it is still a blur
    { id: 'paper', at: 'Men will sell a paper', tr: 'wipe', grade: { vig: 'rgba(20,14,10,.55)' }, draw(u, D, t) {
        const tp = T('It will be the first') - T('Men will sell a paper'), c = C();
        const cam = u < tp ? S.mv(u, tp, { x: -80, y: 0, z: 1 }, { x: 40, y: -20, z: 1.08 }) : { x: 40, y: -20, z: 1.08 };
        E.sky(cam, t, 'dawn', { clouds: true, seed: 9 }); S.layer(cam, .5, () => S.silhouette(() => E.crowd(t, crowdB.map(p => ({ ...p, y: p.y - 40, s: p.s * 1.3 }))), 'rgba(60,54,56,.7)'));
        const shout = [[T('Men will sell') - T('Men will sell a paper') + .2, tp - .3]];
        S.layer(cam, 1, () => { const talk = shout.some(([a, b]) => u > a && u < b) ? Math.abs(Math.sin(t * 9)) * .8 : 0;
          K.character(CAST.boy12, 520, 1140, { time: t, scale: 1.7, expr: talk ? 'shout' : 'happy', talk, turn: .3, pose: { sh: [.1, 2.7 + Math.sin(t * 6) * .15], el: [.2, .3] }, hold: [null, sheet] }); });
        // the broadside slides in and the camera pushes to the blurred name
        const kb = seg(u, .6, 1.6), push = ease(seg(u, tp, D - .2));
        C().save(); C().translate(lerp(1800, 1240, ease(kb)), 560 + push * 140); C().scale(1 + push * 1.0, 1 + push * 1.0); E.broadside(0, 0, .95, { rot: lerp(.2, -.03, ease(kb)) }); C().restore();
        S.label('ONE PENNY', 1520, 120, seg(u, T('for a penny') - T('Men will sell a paper'), T('for a penny') - T('Men will sell a paper') + .6) * (1 - seg(u, tp, tp + .4)), { size: 36 });
      } },
    // 1705: a nine-year-old knee-deep in the Thames, the tide coming in
    { id: 'nine', at: 'Tonight, you are nine', tr: 'dip', grade: { vig: 'rgba(20,20,24,.5)' }, draw(u, D, t) {
        const tide = T('The tide is coming in') - T('Tonight, you are nine');
        const cam = S.mv(u, D, { x: -120, y: -60, z: 1.0 }, { x: 60, y: 60, z: 1.35 });
        const wl = lerp(1048, 1022, seg(u, tide, D));
        E.thames(cam, t, { pal: 'thames', tide: 1.6, stairs: false, front: () => E.wade(() => {
            K.character(CAST.tom9, 980, 1090, { time: t, scale: 1.4, expr: u > tide + .4 ? 'worried' : 'neutral', turn: .25, look: u > tide ? [-.8, .1] : [.2, .5], pose: { sh: [.5, .2], el: [1.2, .3] } });
            const c = C(); c.save(); c.globalAlpha = .6; for (let k = 0; k < 3; k++) { const ph = (t * .6 + k / 3) % 1; c.strokeStyle = `rgba(240,236,220,${.5 * (1 - ph)})`; c.lineWidth = 2; c.beginPath(); c.ellipse(980, wl + 6, 80 + ph * 140, 10 + ph * 18, 0, 0, 7); c.stroke(); } c.restore();
          }, wl, t, 'thames') });
        S.label('THE THAMES  ·  LONDON  ·  1705', 70, 106, seg(u, .8, 1.8));
        S.label('THE TIDE IS COMING IN', 1850, 980, seg(u, tide, tide + .8), { align: 'right', size: 30 });
      } },
    // one nail
    { id: 'nail', at: 'And you have found', grade: { vig: 'rgba(20,20,24,.55)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { z: 1.0 }, { z: 1.12, y: -20 });
        E.sky(cam, t, 'thames', { clouds: false }); S.layer(cam, .4, () => { const c = C(); c.fillStyle = '#6a7062'; c.fillRect(-400, 0, 2800, 1400); c.strokeStyle = 'rgba(230,230,215,.25)'; c.lineWidth = 3; for (let k = 0; k < 24; k++) { c.beginPath(); for (let x = -400; x < 2400; x += 40) c.lineTo(x, k * 50 + Math.sin(x * .01 + t * 1.5 + k) * 8); c.stroke(); } });
        S.layer(cam, 1, () => { const open = seg(u, .3, 1.2);
          K.bigHand(960, 700, 2.0, .12, { skin: CAST.tom9.skin, pose: open > .5 ? 'cup' : 'fist', curl: 1 - open, sleeve: '#b8ab8e' }); const mud = C(); mud.save(); mud.globalAlpha = .35; K.blob([[860, 700], [940, 660], [1000, 720], [960, 800], [880, 790]], '#4a3c2c', { shadow: 0 }); mud.restore();
          if (open > .4) { const c = C(); c.save(); c.translate(960, 700); c.rotate(-.25); c.globalAlpha = seg(u, .4, .9); K.rect(-120, -10, 220, 20, '#b8743a', { lift: 6, key: 'bnail' }); K.rect(100, -22, 18, 44, '#a8642a', { lift: 6, key: 'bnailh' }); K.poly([[-120, -10], [-160, 0], [-120, 10]], '#a8642a', { lift: 5, key: 'bnailp' }); c.restore();
            S.glow(960, 700, 220, 'rgba(255,220,170,A)', .35 * seg(u, .5, 1.2), 'screen'); }
          for (let k = 0; k < 6; k++) { const ph = (t * .9 + k / 6) % 1; K.ellipse(880 + k * 30, 700 + ph * 300, 5, 8, 'rgba(210,220,220,.8)', { lift: 0, shadow: 0, texture: false }); } });
        S.label('1 NAIL', 1500, 900, seg(u, T('one nail') - T('And you have found'), T('one nail') - T('And you have found') + .5), { size: 48 });
      } },
  ];
})();
