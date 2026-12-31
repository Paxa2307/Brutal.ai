// CHAPTER II — THE BLACK HAND (1918)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER TWO', title: 'THE BLACK HAND', titleSize: 118, year: '1918', oldRank: 'NEWSBOY', rank: 'ERRAND BOY',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(CAST.nino12, K.EXPR.worried, { time: t }); C().restore(); } }); } },
    // newsboy sells bad news / errand boy carries it
    { id: 'carry', at: 'A newsboy sells the bad', tr: 'wipe', draw(u, D, t) {
        const te = rel('An errand boy carries it', 'A newsboy sells the bad');
        const cam = S.mv(u, D, { x: -60, y: 120, z: 1.5 }, { x: 40, y: 100, z: 1.75 });
        E.corner(cam, t, { front: () => {
          const env = u > te; const flip = seg(u, te - .2, te + .2);
          K.character(CAST.nino12, 1000, G0 + 20, { time: t, expr: env ? 'cold' : 'neutral', turn: .25, scale: 1.25, look: env ? [.7, 0] : [0, 0], pose: { sh: [.15, lerp(2.2, 1.1, flip)], el: [.35, lerp(.45, -.9, flip)] },
            hold: [null, env ? () => E.envelope(0, -40, .1, .45) : K.newspaper('FLU!', '', '900 16px "Playfair Display"', '900 26px "Playfair Display"')] });
        } });
        S.label('NEWSBOY → ERRAND BOY', 70, 106, seg(u, te, te + 1));
      } },
    // the flu: masked street + counter
    { id: 'flu', at: 'In October 1918, a flu', tr: 'wipe', draw(u, D, t) {
        const tk = rel('It kills thirty thousand', 'In October 1918, a flu');
        const cam = S.mv(u, D, { x: -200, y: -40, z: 1.0 }, { x: 200, y: 20, z: 1.2 });
        S.mulberry(cam, t, { night: false, snow: false, bakery: { snow: false }, front: () => {
          for (let i = 0; i < 6; i++) { const ch = S.person(500 + i, { extra: { mask: 1 } }); const dir = i % 2 ? 1 : -1; const x = ((i * 430 + t * 60 * dir) % 2600 + 2600) % 2600 - 300;
            K.character(ch, x, G0 + 40 + (i % 3) * 30, { time: t, expr: 'worried', turn: dir * .5, scale: 1.05, pose: { legs: 'walk', phase: t * 5 + i, sh: [.15, .15], el: [.2, .2] } }); } } });
        S.label('OCTOBER 1918  ·  SPANISH FLU', 70, 106, seg(u, .3, 1.3));
        const kc = seg(u, tk, tk + 2); if (kc > 0) S.stamp(Math.floor(lerp(0, 30000, kc)).toLocaleString('en-US') + ' DEAD IN NEW YORK', 960, 210, Math.min(1, kc * 3), { size: 72, rot: -.04 });
      } },
    // black ribbons on the doors
    { id: 'ribbons', at: 'In your building, a black ribbon', tr: 'wipe', draw(u, D, t) {
        const tn = rel('By November', 'In your building, a black ribbon');
        const cam = u < tn ? S.mv(u, tn, { x: -400, y: 0, z: 1.1 }, { x: 1700, y: 0, z: 1.1 }) : S.mv(u - tn, D - tn, { x: 1700, y: 0, z: 1.1 }, { x: 1900, y: -40, z: 1.5 });
        const ribbons = [[0, .6], [1, 1.6], [3, 2.6], [4, 3.4], [5, 4.0], [7, 4.8], [8, 5.3]].map(([i, k]) => [i, T('In your building') - .15 + k]);
        ribbons.push([6, T('one on yours') - .15]);
        E.hallway(cam, t, { ribbons, ours: 6 });
      } },
    // the deathbed
    { id: 'coughs', at: 'Your father coughs', tr: 'dip', draw(u, D, t) {
        const cough = (Math.sin(t * 3) > .7) ? .6 : 0;
        E.deathbed(S.mv(u, D, { x: 0, y: -40, z: 1.0 }, { x: -100, y: -20, z: 1.15 }), t, { expr: K.EXPR.tired, talk: cough });
        S.label('6 DAYS', 70, 106, seg(u, .4, 1.2));
      } },
    { id: 'hand', at: 'On the last night he takes', draw(u, D, t) {
        const tt = rel('turns it over', 'On the last night he takes');
        E.handTurn(S.mv(u, D, { z: 1.1 }, { z: 1.3, y: 40 }), t, seg(u, tt, tt + 1.4), seg(u, .2, tt - .2));
      } },
    { id: 'baker', at: '"Don\'t be a baker,"', draw(u, D, t) {
        const tg = rel('Then he\'s gone', '"Don\'t be a baker,"'), gone = u > tg;
        const talk = S.talk(t, '"Don\'t be a baker,"') + S.talk(t, '"Bakers pay."');
        E.deathbed(gone ? S.mv(u - tg, D - tg, { x: -540, y: -60, z: 2.4 }, { x: -540, y: -60, z: 1.6 }) : S.mv(u, tg, { x: -520, y: -40, z: 2.6 }, { x: -530, y: -50, z: 2.9 }), t,
          { expr: K.EXPR.tired, talk: gone ? 0 : talk * .7, eyesClosed: gone, candle: 1 - seg(u, tg + .2, tg + .8), boyExpr: 'crying' });
      } },
    // mother can't run the ovens; Rosa; the rent
    { id: 'ovens', at: 'Your mother can\'t run', tr: 'dip', draw(u, D, t) {
        const tr = rel('Your sister Rosa', 'Your mother can\'t run'), tn = rel('The rent is due', 'Your mother can\'t run');
        const cam = S.mv(u, D, { x: 200, y: 0, z: 1.1 }, { x: 60, y: 60, z: 1.3 });
        S.bakeryIn(cam, t, { fire: false, year: '1918', front: () => {
          K.character(CAST.mother, 1100, 1080, { time: t, expr: 'sad', turn: .3, scale: 1.25, look: [.6, -.2] });
          if (u > tr - .3) K.character(CAST.rosa7, 1350, 1080, { time: t, expr: 'worried', turn: -.4, scale: 1.25, look: [-.8, -.6], pose: { sh: [.1, 1.0], el: [.2, -.8] } });
          const kc = seg(u, tn, tn + .5); if (kc > 0) { C().save(); C().translate(720, 330 + (1 - kc) * -200); C().rotate(-.05); K.rect(-150, -170, 300, 340, '#f4ecd8', { lift: 10, key: 'cal' }); K.rect(-150, -170, 300, 70, '#a8241c', { lift: 0, shadow: 0, key: 'calh' });
            S.text('NOVEMBER', 0, -135, { font: S.font(36), col: '#f4ecd8' }); S.text('1', 0, -10, { font: S.font(150) }); S.text('RENT DUE', 0, 120, { font: S.font(36, 'type'), col: '#a8241c' }); C().restore(); }
        } });
        S.label('ROSA, 7', 1850, 980, seg(u, tr + .2, tr + 1), { align: 'right' });
      } },
    // walking to Carmine
    { id: 'walk', at: 'So you go to see Carmine', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: -300, y: 0, z: 1.15 }, { x: 150, y: 0, z: 1.25 });
        E.clubFront(cam, t, { front: () => { const w = seg(u, 0, D - .2); K.character(CAST.nino12, lerp(-100, 1050, w), G0 + 20, { time: t, expr: 'cold', turn: .6, scale: 1.2, pose: { legs: 'walk', phase: t * 6, sh: [.3 * Math.sin(t * 6), -.3 * Math.sin(t * 6)], el: [.3, .3] } }); } });
      } },
    // everybody knows Carmine: the back room
    { id: 'knows', at: 'Everybody on Mulberry Street knows', tr: 'wipe', draw(u, D, t) {
        const ts = rel('He sits in the back', 'Everybody on Mulberry Street knows');
        const cam = S.mv(u, D, { x: -500, y: 40, z: 1.0 }, { x: 0, y: -40, z: 1.25 });
        E.club(cam, t, { expr: 'neutral', look: [0, .4], pose: { sh: [.35, 1.1], el: [-1.3, -1.9] },
          behind: () => { for (let i = 0; i < 3; i++) K.character(S.person(600 + i, { female: false, extra: { hat: 'fedora' } }), 300 + i * 160, 1000, { time: t, expr: 'neutral', turn: .6, scale: 1.0, look: [1, 0] }); } });
        S.label('CARMINE BASSO', 1850, 980, seg(u, ts, ts + 1), { align: 'right' });
        S.label('LACE CURTAINS  ·  COFFEE  ·  GREY SUIT', 70, 106, seg(u, ts + 1.5, ts + 3));
      } },
    { id: 'quiet', at: 'He speaks quietly', draw(u, D, t) {
        const tf = rel('When there\'s a fight', 'He speaks quietly');
        const cam = u < tf ? S.mv(u, tf, { x: 40, y: -70, z: 2.1 }, { x: 40, y: -80, z: 2.35 }) : S.mv(u - tf, D - tf, { x: -150, y: 20, z: 1.2 }, { x: -100, y: 0, z: 1.3 });
        const fight = u > tf, calm = seg(u, tf + 2.6, tf + 3.2);
        E.club(cam, t, { expr: fight ? (calm > 0 ? 'smug' : 'cold') : 'neutral', look: fight ? [-.7, .2] : [-.3, .2], talk: !fight && Math.sin(t * 2) > 0 ? .15 * Math.abs(Math.sin(t * 9)) : 0,
          pose: fight ? { sh: [.35, lerp(1.0, 2.0, seg(u, tf + 2, tf + 2.6))], el: [-1.3, lerp(-1.6, -.4, seg(u, tf + 2, tf + 2.6))] } : undefined,
          front: fight ? () => { const a = S.person(611, { female: false, extra: { hat: 'newsboy' } }), b = S.person(612, { female: false, extra: { hat: 'fedora' } });
            K.character(a, 360, 1250, { time: t, expr: calm > 0 ? 'happy' : 'furious', turn: .7, scale: 1.3, talk: calm > 0 ? 0 : Math.abs(Math.sin(t * 10)), pose: calm > 0 ? { sh: [.1, 1.4], el: [.3, -.6] } : { sh: [.1, 2.2], el: [.3, .6] } });
            K.character(b, 620, 1250, { time: t, expr: calm > 0 ? 'happy' : 'angry', turn: -.6, scale: 1.3, talk: calm > 0 ? 0 : Math.abs(Math.sin(t * 9 + 1)), pose: calm > 0 ? { sh: [1.4, .1], el: [-.6, .3] } : { sh: [2.2, .1], el: [.6, .3] } }); } : null });
        if (fight) S.label('NOT THE POLICE. CARMINE.', 960, 980, seg(u, tf + 2.8, tf + 3.8), { align: 'center' });
      } },
    // the demo moment: the long look, the dollar
    { id: 'dollar', at: 'He looks at you for a long', tr: 'wipe', draw(u, D, t) {
        const t0 = T('He looks at you for a long'), td = T('He gives you a dollar') - t0, tw = T('A dollar is two days') - t0;
        const cam = { x: lerp(-60, 60, ease(u / D)), y: lerp(40, -60, ease(u / D)), z: lerp(1.0, 1.45, seg(u, .3, 6.2)) * lerp(1, 1.08, seg(u, td - .4, D)) };
        const smile = seg(u, 2.6, 3.2);
        E.club(cam, t, { expr: K.mixExpr(K.mixExpr('neutral', 'cold', seg(u, 0, 1)), 'sly', smile), talk: S.talk(t, '"The Ferrante boy,"') + S.talk(t, '"The one who never loses a paper."'), look: [-.6 + .2 * seg(u, td, td + 1), .15],
          pose: { sh: [lerp(.35, 1.0 + .25 * seg(u, td + .3, td + 1.5), seg(u, td - .1, td + .4)), .6], el: [lerp(-1.3, -.2, seg(u, td - .1, td + .5)), -.9] },
          hold: [u > td - .1 ? () => { C().save(); C().globalAlpha = seg(u, td - .1, td + .3); E.bill(0, 40, .4 + .1 * Math.sin(u * 2), .5); C().restore(); } : null, null],
          front: () => { const e = u < td + .5 ? K.mixExpr('worried', 'scared', seg(u, 1.0, 1.6) * (1 - seg(u, 4, 5))) : K.mixExpr('worried', 'shocked', seg(u, td + .7, td + 1.3));
            K.character(CAST.nino12, 640, 1130, { time: t, expr: e, turn: .7, scale: 1.55, look: [u > td + .5 ? .3 : .8, u > td + .5 ? .5 : -.1], pose: { sh: [.08, .08], el: [.2, .2] } }); } });
        S.label('$1 = 2 DAYS OF YOUR FATHER\'S WORK', 960, 110, seg(u, tw, tw + 1.2), { align: 'center' });
      } },
    // errand boy montage
    { id: 'errands', at: 'You become his errand boy', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You become his errand boy'), tc = T('You carry envelopes') - t0, to = T('You never open them') - t0, ta = T('You never ask') - t0;
        S.fill('#2a221c');
        const cam = S.mv(u, D, { z: 1.0, x: -100 }, { z: 1.1, x: 100 });
        S.layer(cam, 1, () => {
          K.rect(-300, 600, 2600, 600, '#6a4a34', { lift: 6, key: 'etab' });
          for (let i = 0; i < 4; i++) { const ph = seg(u, tc + i * .8, tc + i * .8 + 3.2); if (ph <= 0) continue; const x = lerp(-300, 2200, ph); E.envelope(x, 520 + (i % 2) * 120, Math.sin(i) * .2, 1, { mark: i === 3 ? '?' : '' });
            K.bigHand(x - 60, 640 + (i % 2) * 120, .9, -1.4, { skin: i % 2 ? CAST.nino12.skin : '#d9a77f', pose: 'pinch', sleeve: i % 2 ? CAST.nino12.coat : '#3a3a40', thumbSide: 'r' }); }
          if (u > to) S.stamp('NEVER OPEN', 600, 250, seg(u, to, to + .5), { size: 60 });
          if (u > ta) S.stamp('NEVER ASK', 1320, 300, seg(u, ta, ta + .5), { size: 60, rot: .06 });
        });
        S.label('ERRAND BOY', 70, 106, seg(u, .2, 1));
      } },
    { id: 'whistle', at: 'You stand on corners and whistle', tr: 'wipe', draw(u, D, t) {
        const tp = rel('when a police car', 'You stand on corners and whistle');
        const cam = S.mv(u, D, { x: -80, y: 60, z: 1.4 }, { x: 160, y: 40, z: 1.25 });
        E.corner(cam, t, { front: () => {
          const pk = seg(u, tp - .2, D); E.policeCar(lerp(2400, 1500, pk), G0 + 210, t, 1.1, true);
          const wh = u > tp + .3; K.character(CAST.nino12, 980, G0 + 20, { time: t, expr: wh ? K.mixExpr('neutral', 'shocked', .5) : 'cold', turn: wh ? .2 : .6, scale: 1.25, look: [1, 0], talk: 0, pose: wh ? { sh: [.1, 2.4], el: [.3, 1.5] } : { sh: [.15, .15], el: [.3, .3] } });
          if (wh) for (let k = 0; k < 3; k++) { const ph = ((u - tp) * 1.6 + k / 3) % 1; S.text('♪', 1100 + ph * 120, 470 - ph * 120 - k * 30, { font: S.font(50), col: '#a8241c', alpha: 1 - ph }); }
        } });
        S.label('LOOKOUT WHISTLE', 70, 106, seg(u, tp + .3, tp + 1.2));
      } },
    // weekly pay, asks about mother by name
    { id: 'pay', at: 'At the end of each week', tr: 'wipe', draw(u, D, t) {
        const tm = rel('and asks about your mother', 'At the end of each week');
        S.fill('#1e1612'); const cam = S.mv(u, D, { z: 1.0 }, { z: 1.2, y: 30 });
        S.layer(cam, 1, () => { K.rect(-300, 560, 2600, 700, '#efe7d6', { lift: 6, key: 'ptab' });
          const k = seg(u, .4, 2.2);
          K.bigHand(1000, 760, 1.2, .25, { skin: CAST.nino12.skin, pose: 'palm', sleeve: CAST.nino12.coat });
          K.bigHand(lerp(1500, 1180, k), lerp(380, 560, k), 1.35, -2.3, { skin: CAST.carmine.skin, pose: 'pinch', sleeve: '#7d7f84', cuff: '#f2eee4', ring: 1, hold: () => { E.bill(0, -100, .3, .9); E.bill(14, -90, .1, .9); } });
          S.glow(1000, 500, 1000, 'rgba(255,200,130,A)', .5);
        });
        if (u > tm) E.bubble(1260, 250, 'And how is your mother?', seg(u, tm, tm + 1), { size: 40, rot: .03 });
        S.label('BY NAME', 70, 980, seg(u, tm + 1.6, tm + 2.4));
      } },
    // Sal says no
    { id: 'sal', at: 'Sal won\'t do it', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Sal won\'t do it'), tq = T('"My father says') - t0, tc = T('You tell him his father') - t0, tw = T('He doesn\'t answer') - t0, th = T('He just walks home') - t0;
        const cam = u < tc ? S.mv(u, tc, { x: 0, y: 60, z: 1.5 }, { x: -60, y: 40, z: 1.7 }) : u < tw ? S.mv(u - tc, tw - tc, { x: 160, y: 40, z: 1.8 }, { x: 180, y: 30, z: 1.9 }) : S.mv(u - tw, D - tw, { x: 0, y: 0, z: 1.3 }, { x: -300, y: -30, z: 1.05 });
        E.corner(cam, t, { front: () => {
          const leave = seg(u, th, D);
          K.character(CAST.sal12, lerp(860, -200, leave), G0 + 20, { time: t, expr: u > tc ? 'sad' : 'worried', turn: leave > 0 ? -.8 : .5, flip: false, scale: 1.25, talk: S.talk(t, '"My father says those men are the Black Hand,"'), look: [leave > 0 ? -1 : .9, 0],
            pose: leave > 0 ? { legs: 'walk', phase: t * 5, sh: [.2, .2], el: [.2, .2] } : undefined });
          K.character(CAST.nino12, 1140, G0 + 20, { time: t, expr: u > tc && u < tw ? 'furious' : u > tw ? 'sad' : 'cold', turn: -.5, scale: 1.25, talk: u > tc && u < tw ? Math.abs(Math.sin(t * 10)) * .9 : 0, look: [-.9, 0],
            pose: u > tc && u < tw ? { sh: [.2, 1.6], el: [.2, -.4] } : undefined });
        } });
      } },
    // Saturday: money to mother; she checks the medal
    { id: 'saturday', at: 'You bring the money to your mother', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You bring the money'), tm = T('She just checks') - t0;
        if (u < tm + .5) {
          const cam = S.mv(u, tm + .5, { x: 0, y: 0, z: 1.1 }, { x: 60, y: 30, z: 1.3 });
          S.room(cam, t, { bed: false, front: () => {
            const k = seg(u, .3, 1.3), given = u > 1.5, bills = () => { E.bill(0, 30, .3, .32); E.bill(6, 36, -.1, .32); };
            K.character(CAST.mother, 560, 980, { time: t, expr: given ? 'sad' : 'tired', turn: .4, scale: 1.15, look: u > tm ? [.8, .2] : [.6, -.3],
              pose: u > tm ? { sh: [.1, 1.3], el: [.2, -.6] } : { sh: [.1, lerp(.1, .7, seg(u, .9, 1.4))], el: [.2, lerp(.2, -.8, seg(u, .9, 1.4))] }, hold: [null, given && u < tm ? bills : null] });
            K.character(CAST.nino12, 820, 980, { time: t, expr: 'neutral', turn: -.4, scale: 1.25, look: [-.8, .2], pose: { sh: [lerp(.1, .9, k) * (given ? lerp(1, .1, seg(u, 1.5, 2.2)) : 1), .1], el: [lerp(.3, -.9, k), .3] }, hold: [given ? null : bills, null] });
          } });
        } else E.medal(S.mv(u - tm, D - tm, { z: 1.3, x: 200 }, { z: 1.45, x: 260 }), t, u, { pin: 1 });
      } },
  ];
})();
