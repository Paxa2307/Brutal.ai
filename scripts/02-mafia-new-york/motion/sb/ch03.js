// CHAPTER III — THE DRY LAW (1920)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER THREE', title: 'THE DRY LAW', titleSize: 130, year: '1920', oldRank: 'ERRAND BOY', rank: 'LOOKOUT',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(CAST.nino14, K.EXPR.cold, { time: t }); C().restore(); } }); } },
    // the whole street in his head
    { id: 'head', at: 'An errand boy carries envelopes', tr: 'wipe', draw(u, D, t) {
        const tl = rel('A lookout carries', 'An errand boy carries envelopes');
        const cam = S.mv(u, D, { x: 0, y: 60, z: 1.15 }, { x: 0, y: -20, z: 1.0 });
        S.fill('#2e3448');
        S.layer(cam, 1, () => { K.character(CAST.nino14, 960, 1330, { time: t, expr: u > tl ? 'sly' : 'neutral', turn: 0, scale: 2.1, look: u > tl ? [-.6, 0] : [0, 0], pose: { sh: [.15, .9], el: [.3, -1.1] }, hold: [null, u < tl ? () => E.envelope(0, -40, .2, .4) : null] });
          const k = seg(u, tl, tl + 1.6); if (k > 0) { const c = C(); c.save(); c.translate(960, 130); c.scale(k, k); c.globalAlpha = k; K.ellipse(0, 0, 520, 220, '#efe3c8', { lift: 10 });
            for (let i = 0; i < 6; i++) { const h = 90 + (i * 37 % 60); K.rect(-380 + i * 130, 60 - h, 100, h, ['#8a5a44', '#6d5a5e', '#7d5e52'][i % 3], { lift: 3, key: 'mh' + i }); }
            K.rect(-440, 60, 880, 40, '#9a9088', { lift: 2, key: 'mhs' }); for (let i = 0; i < 4; i++) K.character(S.person(800 + i), -300 + i * 200 + Math.sin(t + i) * 30, 70, { time: t, scale: .28, turn: .4 }); c.restore();
            K.ellipse(960, 380, 30, 20, '#efe3c8', { lift: 4 }); K.ellipse(960, 330, 40, 26, '#efe3c8', { lift: 4 }); }
        });
      } },
    // midnight, January 17th, 1920
    { id: 'clock', at: 'At midnight on January', tr: 'wipe', draw(u, D, t) {
        const tp = rel('Prohibition.', 'At midnight on January');
        const m = lerp(55, 60, seg(u, 0, tp - .2));
        E.clock(S.mv(u, D, { z: 1.0 }, { z: 1.25 }), t, 11, m, { ring: u > tp - .3 ? (u - tp) : 0 });
        S.label('JANUARY 17, 1920', 70, 106, seg(u, .3, 1.2));
        S.stamp('PROHIBITION', 960, 920, seg(u, tp, tp + .5), { size: 96 });
      } },
    { id: 'bottles', at: 'Beer, wine, whiskey', draw(u, D, t) {
        const t0 = T('Beer, wine, whiskey'), tw = T('wine') - t0, tk = T('whiskey') - t0, tn = T('Nobody stops') - t0;
        if (u < tn - .1) { E.shelf(S.mv(u, tn, { z: 1.1 }, { z: 1.25, y: 40 }), t, [seg(u, 0, .5), seg(u, tw, tw + .5), seg(u, tk, tk + .5)]); S.label('THE WHOLE COUNTRY: STOP DRINKING', 960, 980, seg(u, tk + 1.2, tk + 2.2), { align: 'center' }); }
        else { E.speakeasy(S.mv(u - tn, D - tn, { x: 100, z: 1.05 }, { x: 160, z: 1.15 }), t, { toast: true }); S.stamp('NOBODY STOPS', 960, 200, seg(u, tn + .2, tn + .7), { size: 80 }); }
      } },
    // Carmine: today the government made us rich
    { id: 'gentlemen', at: 'The next morning, Carmine calls', tr: 'wipe', draw(u, D, t) {
        const tq = rel('"Gentlemen,"', 'The next morning, Carmine calls');
        const cam = u < tq ? S.mv(u, tq, { x: -300, y: 40, z: 1.0 }, { x: -100, y: 0, z: 1.15 }) : S.mv(u - tq, D - tq, { x: 40, y: -80, z: 2.0 }, { x: 40, y: -95, z: 2.3 });
        E.club(cam, t, { expr: u > tq ? K.mixExpr('smug', 'grin', .45 * seg(u, D - 2.5, D - 1.8)) : 'neutral', talk: S.talk(t, '"Gentlemen,"') + S.talk(t, '"today the government made us rich."'), look: u > tq ? [0, 0] : [-.5, .2],
          behind: () => { for (let i = 0; i < 4; i++) K.character(S.person(620 + i, { female: false, extra: { hat: 'fedora' } }), 260 + i * 150, 1000, { time: t, expr: u > D - 2 ? 'grin' : 'neutral', turn: .6, scale: 1.0, look: [1, 0] }); },
          front: () => K.character(CAST.nino14, 150, 1150, { time: t, expr: 'neutral', turn: .7, scale: 1.4, look: [1, -.2] }) });
      } },
    // stills in every kitchen
    { id: 'stills', at: 'Within a year, the tenements', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Within a year'), tm = T('Fifteen dollars a day') - t0, ts = T('Your whole building smells') - t0;
        const cam = S.mv(u, D, { x: 0, y: -300, z: 1.25 }, { x: 0, y: -100, z: 1.0 });
        E.cutaway(cam, t);
        S.layer(cam, 1, () => { for (let f = 0; f < 6; f++) for (let r = 0; r < 4; r++) if ((f + r) % 2 === 0) E.still(160 + r * 330 + 260, 900 - f * 190 - 14, .42, t + f + r); });
        S.label('COPPER STILLS IN LITTLE ITALY', 70, 106, seg(u, .3, 1.3));
        S.label('$15 A DAY — MORE THAN YOUR FATHER EVER MADE', 960, 980, seg(u, tm, tm + .8) * (1 - seg(u, ts - .3, ts)), { align: 'center' });
        if (u > ts) { const c = C(); for (let i = 0; i < 10; i++) { const ph = ((u - ts) * .4 + i / 10) % 1; c.save(); c.globalAlpha = .18 * Math.sin(ph * Math.PI); K.curveLine([200 + i * 170, 1000 - ph * 900], [260 + i * 170 + Math.sin(t + i) * 40, 900 - ph * 900], [210 + i * 170, 800 - ph * 900], '#f4e8c8', 30, 1.8, 8); c.restore(); }
          S.label('YEAST & BURNT SUGAR', 960, 980, seg(u, ts + .3, ts + 1.2), { align: 'center' }); }
      } },
    { id: 'momstill', at: 'Your mother\'s kitchen is one', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -200, y: 0, z: 1.2 }, { x: -260, y: 40, z: 1.4 });
        S.room(cam, t, { bed: false, steam: false, front: () => { E.still(420, 900, 1.2, t); K.character(CAST.mother, 760, 980, { time: t, expr: 'tired', turn: -.4, scale: 1.15, look: [-.8, .3], pose: { sh: [1.0, .1], el: [-.6, .2] } }); } });
      } },
    // speakeasy door and password
    { id: 'slot', at: 'Bars become speakeasies', tr: 'wipe', draw(u, D, t) {
        const tw = rel('You whisper the password', 'Bars become speakeasies');
        const cam = S.mv(u, D, { z: 1.0, y: -60 }, { z: 1.5, y: -140 });
        E.slotDoor(cam, t, { open: seg(u, tw - .4, tw + .1), front: () => { if (u > tw) K.character(CAST.nino14, 430, 980, { time: t, expr: 'sly', turn: .7, scale: 1.4, talk: Math.abs(Math.sin(t * 9)) * .4 * (1 - seg(u, tw + 1.6, tw + 2)), look: [1, -.3] }); } });
        if (u > tw + .3) E.bubble(1300, 600, 'Joe sent me.', seg(u, tw + .3, tw + 1.2), { size: 44 });
        S.label('SPEAKEASY', 70, 106, seg(u, .3, 1));
      } },
    { id: 'count', at: 'There are thirty thousand of them', tr: 'wipe', draw(u, D, t) {
        const t2 = rel('Twice as many', 'There are thirty thousand of them');
        S.fill('#d9c9a6');
        S.layer(S.mv(u, D, { z: 1 }, { z: 1.08 }), 1, () => {
          const n1 = Math.floor(lerp(0, 60, seg(u, t2, t2 + 1.4))), n2 = Math.floor(lerp(0, 120, seg(u, .2, 2)));
          S.text('BEFORE: LEGAL BARS', 480, 160, { font: S.font(44) }); S.text('NOW: SPEAKEASIES', 1440, 160, { font: S.font(44), col: '#a8241c' });
          for (let i = 0; i < n1; i++) { const x = 200 + (i % 10) * 56, y = 260 + Math.floor(i / 10) * 100; K.rect(x, y, 30, 60, '#8a5a1a', { lift: 3, key: 'ic1' + i }); K.rect(x + 9, y - 22, 12, 24, '#8a5a1a', { lift: 2, key: 'ic1n' + i }); }
          for (let i = 0; i < n2; i++) { const x = 1120 + (i % 12) * 56, y = 240 + Math.floor(i / 12) * 76; K.rect(x, y, 30, 52, '#a8241c', { lift: 3, key: 'ic2' + i }); K.rect(x + 9, y - 20, 12, 22, '#a8241c', { lift: 2, key: 'ic2n' + i }); }
          S.text('30,000', 1440, 1000, { font: S.font(90), col: '#a8241c', alpha: seg(u, .3, 1) }); S.text('15,000', 480, 1000, { font: S.font(90), alpha: seg(u, t2, t2 + .6) });
        });
      } },
    // the lookout on the stairs of Grand Street
    { id: 'door', at: 'Your job is the door', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Your job is the door'), tf = T('you learn every face') - t0, tc = T('You know which cops') - t0, ta = T('You know which car') - t0;
        const cam = u < tf ? S.mv(u, tf, { x: -200, y: -200, z: 1.0 }, { x: 0, y: 40, z: 1.35 }) : S.mv(u - tf, D - tf, { x: 0, y: 40, z: 1.35 }, { x: 260, y: 60, z: 1.2 });
        E.stairs(cam, t, { front: () => {
          K.character(CAST.nino14, 1000, G0 - 120, { time: t, expr: 'sly', turn: .5, scale: 1.15, look: [1, .1], pose: { legs: 'sit', sh: [.9, .9], el: [-1.3, -1.3] }, hold: [K.newspaper('THE WORLD', '', '900 14px "Playfair Display"', '900 16px "Playfair Display"'), null] });
          if (u > tf) for (let i = 0; i < 3; i++) { const ch = S.person(820 + i, { extra: { hat: 'fedora' } }); const x = ((i * 700 + (u - tf) * 120) % 2400) - 200; K.character(ch, x, G0 + 90, { time: t, scale: 1.0, turn: .5, pose: { legs: 'walk', phase: t * 5 + i, sh: [.15, .15], el: [.2, .2] } });
            if ((x < 600 || x > 1400) && u < tc) S.label(['VITO · BUTCHER', 'MR. KLEIN', 'THE NEW ONE'][i], x - 120, G0 - 300, seg(u, tf + .4 + i * .5, tf + 1 + i * .5), { size: 22 }); }
          if (u > tc) { const cop = { ...S.person(830, { extra: { hat: 'police', outfit: 'uniform', coat: '#1f2c4a' } }) }; const x = lerp(2200, 1500, seg(u, tc - .2, tc + 1.6)); K.character(cop, x, G0 + 100, { time: t, scale: 1.05, turn: -.5, pose: { legs: 'walk', phase: t * 5, sh: [.15, .15], el: [.2, .2] } });
            S.stamp(u > tc + 1.6 ? 'NOT YET' : 'PAID', x, G0 - 440, seg(u, tc + .5, tc + 1), { size: 40 }); }
          if (u > ta) { const ak = seg(u, ta, D); E.policeCar(lerp(-600, 600, ak), G0 + 260, t, 1.0, false); S.label('PROHIBITION AGENTS', lerp(-600, 600, ak) - 200, G0 - 60, seg(u, ta + .5, ta + 1.2), { size: 24, paper: '#a8241c', col: '#f4ecd8' }); }
        } });
      } },
    // the raid: button, bell, furniture store
    { id: 'raid', at: 'When a raid comes', tr: 'wipe', draw(u, D, t) {
        const t0 = T('When a raid comes'), tb = T('A bell rings') - t0, tf = T('the bar is a furniture store') - t0;
        if (u < tb - .1) { S.fill('#2a221c'); S.layer(S.mv(u, tb, { z: 1.2 }, { z: 1.5 }), 1, () => { K.rect(-300, 200, 2600, 300, '#7a5a3e', { lift: 10, key: 'stair' }); K.ellipse(960, 560, 70, 70, '#a8241c', { lift: 6 }); K.ellipse(960, 560, 50, 50, '#c8342c', { lift: 2 });
          const p = seg(u, tb - 1.2, tb - .6); K.bigHand(1020, lerp(820, 700, p), 1.3, -.2, { skin: CAST.nino14.skin, pose: 'point', sleeve: CAST.nino14.coat }); }); }
        else { const furn = seg(u, tf - .3, tf + 1.6);
          E.speakeasy(S.mv(u - tb, D - tb, { x: 0, z: 1.15 }, { x: 0, z: 1.0 }), t, { furn, panic: furn < .5 });
          if (furn < .3) { const r = Math.sin(t * 60) * 8; K.ellipse(1700 + r, 200, 60, 60, '#c9a25a', { lift: 6 }); S.text('RRRING', 1700, 300, { font: S.font(40), col: '#e8c860' }); }
          const sec = Math.min(40, (u - tb) * 40 / (tf + 1.6 - tb)); S.label(Math.floor(sec) + ' SECONDS', 70, 106, 1); }
      } },
    // Carmine times it
    { id: 'watch', at: 'Carmine times it once', tr: 'flash', draw(u, D, t) {
        E.watch(S.mv(u, D, { z: 1.1 }, { z: 1.3 }), t, Math.min(40, u * 18));
      } },
    { id: 'occhio', at: 'After that, he calls you Occhio', draw(u, D, t) {
        const te = rel('The Eye', 'After that, he calls you Occhio');
        const cam = S.mv(u, D, { x: 0, y: 160, z: 2.2 }, { x: 0, y: 165, z: 2.5 });
        S.fill('#3a2a26'); S.layer(cam, .7, () => S.wallpaper());
        S.layer(cam, 1, () => K.character(CAST.nino14, 960, 1100, { time: t, expr: K.mixExpr('neutral', 'smug', seg(u, .5, 1.5)), scale: 1.25, turn: 0, look: [.3, 0] }));
        S.stamp('OCCHIO', 960, 880, seg(u, .3, .8), { size: 110 });
        S.label('"THE EYE"', 960, 1010, seg(u, te, te + .8), { align: 'center' });
      } },
    // the board: everyone moves on; Sal alone on the corner
    { id: 'board', at: 'The Lombardo twins work the trucks', tr: 'wipe', draw(u, D, t) {
        const at = ph => T(ph) - T('The Lombardo twins work') + .1;
        const ta = at('And Sal sells');
        if (u < ta - .2) {
          const cards = Object.fromEntries(E.TEN.map(id => [id, { at: -9, expr: id === 'dutch9' ? 'cold' : 'neutral' }]));
          cards.nicky9.fx = cards.joe9.fx = () => S.stamp('TRUCKS', 0, 50, seg(u, at('The Lombardo'), at('The Lombardo') + .5), { size: 30 });
          cards.benny9.fx = () => S.stamp('BOOKS', 0, 50, seg(u, at('Benny keeps'), at('Benny keeps') + .5), { size: 30 });
          cards.dutch9.fx = () => S.stamp('GONE', 0, 50, seg(u, at('Dutch has stopped'), at('Dutch has stopped') + .5), { size: 30, col: '#3a3a3a' });
          const foc = u < at('Benny keeps') ? [3.5, 0] : u < at('Dutch has stopped') ? [2, 0] : [1, 1];
          const [fx, fy] = E.cardPos(foc[1] * 5 + Math.floor(foc[0])); const xx = fx + (foc[0] % 1 ? 157 : 0);
          E.board({ x: xx - 960, y: fy - 520, z: 1.6 }, t, { cards });
        } else {
          const cam = S.mv(u - ta, D - ta, { x: 200, y: 40, z: 1.4 }, { x: 0, y: -60, z: 1.0 });
          E.corner(cam, t, { snow: true, front: () => K.character(CAST.sal14, 1000, G0 + 20, { time: t, expr: 'sad', turn: .2, scale: 1.2, pose: { sh: [.15, 2.2], el: [.35, .45] }, hold: [null, K.newspaper('EXTRA', '', '900 16px "Playfair Display"', '900 22px "Playfair Display"')] }) });
          S.label('1 BOY  ·  1 CORNER', 70, 106, seg(u - ta, 1, 2));
        }
      } },
  ];
})();
