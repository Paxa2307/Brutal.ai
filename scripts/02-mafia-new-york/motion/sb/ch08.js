// CHAPTER VIII — THE ENVELOPE (1933)
(function () {
  const G0 = 900, T = S.T, C = () => K.ctx();
  const rel = (a, b) => T(a) - T(b);
  const N = CAST.nino27, NB = { ...CAST.nino27, hat: null };
  const man = (seed, coat) => S.person(seed, { female: false, age: 25 + seed % 20, extra: { outfit: 'suit', coat, hat: 'fedora' } });
  const loaf = () => K.ellipse(0, 0, 50, 26, '#c98a4b', { lift: 3 });
  const dough = (x, y, t, sc = 1) => { const p = Math.sin(t * 4); K.blob([[x - 90 * sc - p * 8, y], [x + 90 * sc + p * 8, y], [x + 70 * sc, y - 46 * sc + p * 6], [x - 70 * sc, y - 46 * sc + p * 6]], '#f2e6c8', { lift: 4 }); };
  const smell = (u, t, x0, y0) => { for (let i = 0; i < 4; i++) { const ph = (t * .35 + i / 4) % 1, x = x0 + i * 90; C().save(); C().globalAlpha = .5 * Math.sin(ph * Math.PI) * seg(u, .4, 1.2); K.curveLine([x, y0 - ph * 260], [x + 40 + Math.sin(t + i) * 30, y0 - 60 - ph * 260], [x - 10, y0 - 130 - ph * 260], '#fff4dc', 22, 1.8, 8); C().restore(); } };
  window.SB = [
    { id: 'card', t0: 0, draw(u, D, t) { E.chapterCard(u, t, { kicker: 'CHAPTER EIGHT', title: 'THE ENVELOPE', titleSize: 110, year: '1933', oldRank: null, rank: 'CAPOREGIME',
        pic: () => { C().save(); C().translate(0, 160); C().scale(1.3, 1.3); K.head(N, K.EXPR.smug, { time: t }); C().restore(); } }); } },
    // a captain commands men; a captain of rackets commands a city
    { id: 'city', at: 'A captain commands men', tr: 'wipe', draw(u, D, t) {
        const tc = rel('A captain of rackets', 'A captain commands men');
        const pins = [[1080, 790], [1150, 720], [1000, 640], [1200, 560], [900, 450], [1120, 400], [1640, 700], [1800, 900], [1560, 980], [980, 880], [1260, 840], [1700, 520]];
        S.map(S.mv(u, D, { x: 150, y: 120, z: 1.6 }, { x: 250, y: 60, z: .95 }), t, { extra: () => pins.forEach(([x, y], i) => { const k = seg(u, i < 2 ? .3 + i * .3 : tc + (i - 2) * .22, (i < 2 ? .3 + i * .3 : tc + (i - 2) * .22) + .3); if (k <= 0) return; const s = ease(k); K.ellipse(x, y - 30 * s, 14 * s, 14 * s, '#a8241c', { lift: 4 }); K.line([[x, y - 18 * s], [x, y]], '#3a2a20', 3); }) });
        S.label(u < tc ? 'A CAPTAIN: MEN' : 'A CAPTAIN OF RACKETS: A CITY', 70, 106, u < tc ? seg(u, .3, 1) : seg(u, tc, tc + .8));
      } },
    // a son: Giuseppe, Joey
    { id: 'joey', at: 'In December 1933, your son is born', tr: 'dip', draw(u, D, t) {
        const tn = rel('You name him Giuseppe', 'In December 1933'), tj = rel('Everybody calls him Joey', 'In December 1933');
        const cam = S.mv(u, D, { x: 60, y: -40, z: 1.25 }, { x: 60, y: -90, z: 1.5 });
        S.room(cam, t, { paper: ['#b8ae98', '#b0a690'], snow: true, steam: true, front: () => {
          K.character(NB, 1260, G0 + 20, { time: t, expr: 'warm', turn: -.4, scale: 1.12, look: [-1, .4] });
          K.character(CAST.lucia25, 880, G0 + 20, { time: t, expr: 'happy', turn: .3, scale: 1.05, look: [.3, .6], pose: { sh: [.6, .6], el: [-1.6, -1.6] } });
          E.baby(900, 680, .62, t, { sleep: u < tj, expr: u > tj ? 'happy' : 'neutral', rot: -.1 }); } });
        S.label('DECEMBER 1933', 70, 106, seg(u, .3, 1)); if (u > tn) S.label(u > tj ? 'JOEY' : 'GIUSEPPE', 70, 190, u > tj ? seg(u, tj, tj + .6) : seg(u, tn, tn + .6));
      } },
    // Prohibition ends; the sea money dries up; gangsters out of work
    { id: 'repeal', at: 'The same week, Prohibition ends', tr: 'wipe', draw(u, D, t) {
        const tu = rel('Half the gangsters', 'The same week, Prohibition ends'), tn = rel('[pause] Not you', 'The same week, Prohibition ends');
        if (u < tu - .1) { S.fill('#2a2220'); S.layer(S.mv(u, tu, { z: 1.0 }, { z: 1.12 }), 1, () => { E.headline('REPEAL! BEER IS BACK', seg(u, .1, .9), 960, 420, -.03); E.headline('THE SEA MONEY DRIES UP', seg(u, 2.4, 3.2), 960, 640, .03); }); S.label('DECEMBER 1933', 70, 106, seg(u, .3, 1)); return; }
        const v = u - tu; const cam = S.mv(v, D - tu, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.08 });
        E.corner(cam, t, { front: () => { for (let i = 0; i < 6; i++) K.character(man(1100 + i, ['#2a2a30', '#3a3030', '#2e3034', '#4a4038'][i % 4]), 280 + i * 250, G0 + 40, { time: t, expr: ['sad', 'worried', 'tired'][i % 3], turn: .5, scale: .98, look: [1, .3], pose: { sh: [.15, .15], el: [.1, .1] } });
          K.rect(1560, G0 - 380, 200, 130, '#efe6d0', { lift: 5, key: 'nohelp' }); S.text('NO', 1660, G0 - 340, { font: S.font(36), col: '#a8241c' }); S.text('WORK', 1660, G0 - 290, { font: S.font(36), col: '#3a2a1a' }); } });
        S.label('UNEMPLOYED', 70, 106, seg(v, .3, 1));
      } },
    // not you: whiskey was never the business; the envelope is
    { id: 'notyou', at: '[pause] Not you', tr: 'wipe', draw(u, D, t) {
        const tw = rel('whiskey was never the business', '[pause] Not you'), te = rel('The business is the envelope', '[pause] Not you');
        const cam = u < te ? S.mv(u, te, { x: 40, y: -60, z: 1.35 }, { x: 40, y: -40, z: 1.25 }) : S.mv(u - te, D - te, { x: 100, y: 120, z: 1.3 }, { x: 100, y: 150, z: 1.6 });
        E.club(cam, t, { boss: 'nino27', bx: 1000, expr: 'smug', look: [-.3, .1], table: () => {
          const bt = seg(u, te - .2, te + .6); if (bt < 1) { C().save(); C().globalAlpha = 1 - bt; C().translate(760, 800); K.rect(-30, -150, 60, 150, '#6a4a1a', { lift: 6, key: 'wbot' }); K.rect(-14, -210, 28, 64, '#5a3a14', { lift: 4, key: 'wneck' }); K.rect(-26, -110, 52, 60, '#efe3c8', { lift: 1, key: 'wlab' }); C().restore(); }
          if (u > tw && u < te) S.stamp('NOT THE BUSINESS', 760, 700, seg(u, tw + .2, tw + .6), { size: 38 });
          const ek = seg(u, te, te + .8); if (ek > 0) E.envelope(lerp(400, 820, ease(ek)), 860, lerp(-.4, -.05, ek), .8); } });
        S.label('NOT YOU', 70, 106, seg(u, .2, .8)); if (u > te) S.label('THE ENVELOPE', 70, 190, seg(u, te, te + .8));
      } },
    // the rackets
    { id: 'rackets', at: 'Every truck that enters the Fulton', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Every truck that enters'), a1 = T('Every dress factory') - t0, a2 = T('Every restaurant on Mulberry') - t0;
        E.rackets(S.mv(u, D, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 80, z: 1.04 }), t, u, { at: [.9, a1 + .9, a2 + .9], bag: a2 + 1.8, crack: false });
        S.label('EVERY WEEK', 70, 70, seg(u, .3, 1));
      } },
    // protection → la mano nera
    { id: 'protection', at: 'You call it protection', tr: 'flash', draw(u, D, t) {
        const tf = rel('Your father called it something else', 'You call it protection');
        E.strike(u, t, 'PROTECTION', 'La Mano Nera', tf + .3);
        if (u > tf + 1.4) S.label('THE BLACK HAND', 960, 860, seg(u, tf + 1.4, tf + 2), { align: 'center' });
      } },
    // Friday collections; one man comes back with the envelope
    { id: 'friday', at: 'Every Friday, your men walk', tr: 'wipe', draw(u, D, t) {
        const t0 = T('Every Friday, your men'), tb = T('One Friday, one of them comes back') - t0, ts = T('"The bakery on the corner won\'t pay,"') - t0, tk = T('You know who the new owners are') - t0;
        if (u < tb - .1) { const cam = S.mv(u, tb, { x: -200, y: 20, z: 1.05 }, { x: 200, y: 20, z: 1.05 });
          S.mulberry(cam, t, { night: false, snow: false, bakery: { sign: 'PANETTERIA', dark: false }, front: () => { for (let i = 0; i < 3; i++) { const x = lerp(-200 + i * 220, 1700 + i * 220, seg(u, 0, tb)); K.character(man(1110 + i, ['#2a2a30', '#3a3030', '#2e3034'][i]), x, G0 + 40, { time: t, expr: 'cold', turn: .5, scale: 1.02, pose: { legs: 'walk', phase: t * 5 + i * 2, sh: [.2, .2], el: [.2, .2] } }); } } });
          S.label('EVERY FRIDAY', 70, 106, seg(u, .3, 1)); return; }
        const v = u - tb; const cam = u < tk ? S.mv(v, tk - tb, { x: -60, y: 0, z: 1.05 }, { x: -120, y: -20, z: 1.15 }) : S.mv(u - tk, D - tk, { x: 40, y: -150, z: 1.9 }, { x: 40, y: -160, z: 2.1 });
        E.club(cam, t, { boss: 'nino27', bx: 1080, expr: u > tk ? 'cold' : 'neutral', look: u > tk ? [0, .1] : [-.7, .1], turn: -.25, front: () => { if (u > tk) return;
          const w = seg(v, 0, 1.4); K.character(man(1111, '#3a3030'), lerp(-100, 520, ease(w)), 1080, { time: t, expr: 'worried', turn: .45, scale: 1.3, look: [1, -.1], talk: S.talk(t, '"The bakery on the corner won\'t pay,"') + S.talk(t, '"The new owners."'), pose: w < 1 ? { legs: 'walk', phase: t * 5, sh: [.2, 1.0], el: [.2, -.6] } : { sh: [.2, 1.1], el: [.2, -.7] }, hold: [null, () => E.envelope(0, 0, -.3, .3)] }); } });
        if (u > ts && u < tk) S.label('“WON\'T PAY”', 70, 106, seg(u, ts, ts + .6));
      } },
    // Sal and Rosa bought the old bakery
    { id: 'owners', at: 'Sal and Rosa bought', tr: 'wipe', draw(u, D, t) {
        const tn = rel('He walks a beat in the morning', 'Sal and Rosa bought'), tk = rel('kneads dough at night', 'Sal and Rosa bought');
        if (u < tk - .1) { const cam = S.mv(u, tk, { x: -100, y: 40, z: 1.15 }, { x: 60, y: 40, z: 1.1 });
          S.mulberry(cam, t, { night: false, snow: false, bakery: { sign: 'PANETTERIA FERRANTE' }, front: () => {
            K.character(CAST.rosa22, 560, G0 + 30, { time: t, expr: 'happy', turn: .3, scale: 1.02, look: [1, 0] });
            K.character(CAST.sal35, u > tn ? lerp(760, 1500, seg(u, tn, tk)) : 760, G0 + 30, { time: t, expr: 'warm', turn: u > tn ? .5 : -.3, scale: 1.08, look: [u > tn ? 1 : -1, 0], pose: u > tn ? { legs: 'walk', phase: t * 4, sh: [.2, .2], el: [.2, .2] } : undefined }); } });
          S.label('SAL & ROSA', 70, 106, seg(u, .3, 1)); if (u > tn) S.label('MORNING: THE BEAT', 70, 190, seg(u, tn, tn + .6)); return; }
        const v = u - tk; S.bakeryIn(S.mv(v, D - tk, { x: 60, y: -60, z: 1.25 }, { x: 40, y: -80, z: 1.35 }), t, { fire: true, year: '1933', yellow: .8, behind: () => {
          K.character(CAST.salBaker, 600, 860, { time: t, expr: 'tired', turn: .2, scale: 1.15, look: [0, .6], pose: { sh: [.35 + Math.sin(t * 4) * .1, .35 - Math.sin(t * 4) * .1], el: [-1.4, -1.4] } }); }, front: () => dough(600, 660, t) });
        S.label('NIGHT: THE DOUGH', 70, 106, seg(v, .2, .8));
      } },
    // you go yourself; the bakery as in 1915; Sal behind the counter
    { id: 'visit', at: 'You go yourself', tr: 'dip', draw(u, D, t) {
        const t0 = T('You go yourself'), ts = T('The bakery smells exactly') - t0, tp = T('Joe Petrosino is still above') - t0, tl = T('Sal is behind it') - t0;
        if (u < ts - .1) { const cam = S.mv(u, ts, { x: -300, y: 20, z: 1.0 }, { x: -380, y: 20, z: 1.1 });
          S.mulberry(cam, t, { night: false, snow: false, bakery: { sign: 'PANETTERIA FERRANTE' }, front: () => K.character(N, lerp(1500, 620, ease(seg(u, 0, ts))), G0 + 30, { time: t, expr: 'cold', turn: -.5, scale: 1.08, pose: { legs: 'walk', phase: t * 4, sh: [.2, .2], el: [.2, .2] } }) });
          return; }
        const v = u - ts; const cam = u < tp ? S.mv(v, tp - ts, { x: 400, y: 0, z: 1.05 }, { x: 300, y: 0, z: 1.1 }) : u < tl ? S.mv(u - tp, tl - tp, { x: -360, y: -340, z: 2.0 }, { x: -360, y: -350, z: 2.2 }) : S.mv(u - tl, D - tl, { x: -60, y: -60, z: 1.35 }, { x: -60, y: -80, z: 1.45 });
        S.bakeryIn(cam, t, { fire: true, year: '1933', yellow: 1, behind: () => { if (u > tl - .2) { K.character(CAST.salBaker, 880, 860, { time: t, expr: 'cold', turn: 0, scale: 1.15, look: [-.4, .1], pose: { sh: [.35 + Math.sin(t * 4) * .08, .35 - Math.sin(t * 4) * .08], el: [-1.4, -1.4] } }); } },
          front: () => { if (u > tl - .2) dough(880, 660, t); smell(u - ts, t, 660, 560); } });
        if (u < tp) S.label('1915. EXACTLY.', 70, 106, seg(v, .3, 1)); else if (u < tl) S.label('YELLOW NOW', 70, 106, seg(u, tp, tp + .6)); else S.label('FLOUR TO THE ELBOW', 70, 106, seg(u, tl + .6, tl + 1.4));
      } },
    // Sal's speech
    { id: 'speech', at: 'He doesn\'t take his hands out of the dough', tr: 'wipe', draw(u, D, t) {
        const t0 = T('He doesn\'t take his hands out'), t1 = T('"Eleven years') - t0, t2 = T('"Do you know why') - t0, t3 = T('Because I\'ve never taken') - t0, t4 = T('Not one.') - t0, t5 = T('And I won\'t be giving') - t0;
        const talk = S.talk(t, '"Eleven years I\'ve been a patrolman,"') + S.talk(t, '"Do you know why I\'ve never been promoted?') + S.talk(t, 'Because I\'ve never taken an envelope.') + S.talk(t, 'Not one.') + S.talk(t, 'And I won\'t be giving one either."');
        const cam = u < t1 ? S.mv(u, t1, { x: -80, y: 20, z: 1.8 }, { x: -80, y: 10, z: 1.65 }) : S.mv(u - t1, D - t1, { x: 60, y: -40, z: 1.4 }, { x: 40, y: -60, z: 1.6 });
        S.bakeryIn(cam, t, { fire: true, year: '1933', yellow: 1, behind: () => K.character(CAST.salBaker, 880, 860, { time: t, expr: u > t5 ? 'angry' : 'cold', turn: .05, scale: 1.15, look: [-.5, 0], talk, pose: { sh: [.35 + Math.sin(t * 4) * .08, .35 - Math.sin(t * 4) * .08], el: [-1.4, -1.4] } }),
          front: () => { dough(880, 660, t); K.character(N, 560, 1220, { time: t, expr: 'cold', turn: .6, scale: 1.4, look: [1, -.1] }); } });
        const lab = u > t5 ? 'NOT GIVING ONE EITHER' : u > t4 ? 'NOT ONE' : u > t3 ? 'NEVER TAKEN AN ENVELOPE' : u > t1 ? '11 YEARS A PATROLMAN' : null;
        if (lab) S.label(lab, 70, 106, 1);
      } },
    // everybody pays
    { id: 'pays', at: 'Your men are waiting outside', tr: 'wipe', draw(u, D, t) {
        const tp = rel('Everybody pays.', 'Your men are waiting outside'), tw = rel('Your whole life is built', 'Your men are waiting outside'), ti = rel('If a cop\'s bakery can say no', 'Your men are waiting outside');
        if (u < tp - .1) { const cam = S.mv(u, tp, { x: -150, y: 20, z: 1.15 }, { x: -200, y: 20, z: 1.2 });
          S.mulberry(cam, t, { night: false, snow: false, bakery: { sign: 'PANETTERIA FERRANTE' }, front: () => { for (let i = 0; i < 3; i++) K.character(man(1110 + i, ['#2a2a30', '#3a3030', '#2e3034'][i]), 1000 + i * 200, G0 + 40, { time: t, expr: 'cold', turn: -.4, scale: 1.02, look: [-1, 0] }); } });
          S.label('WAITING OUTSIDE', 70, 106, seg(u, .3, 1)); return; }
        const v = u - tp; S.fill('#1a1412'); S.layer(S.mv(v, D - tp, { z: 1.0 }, { z: 1.1 }), 1, () => { S.text('EVERYBODY', 960, 430, { font: S.font(170), col: '#efe3c8', alpha: seg(v, 0, .4) }); S.text('PAYS.', 960, 640, { font: S.font(190), col: '#c94b3a', alpha: seg(v, .3, .7) });
          if (u > ti) { const r = K.rng(4); for (let i = 0; i < 14; i++) { const k = seg(u, ti + .5 + i * .12, ti + .9 + i * .12); if (k <= 0) continue; C().save(); C().globalAlpha = k * .8; const ang = i / 14 * 6.283 + r() * .3; C().translate(960 + Math.cos(ang) * (700 + r() * 140), 540 + Math.sin(ang) * (360 + r() * 60)); C().rotate((r() - .5) * .3); K.rect(-70, -30, 140, 60, '#efe6d0', { lift: 4, key: 'nos' }); S.text('NO', 0, 2, { font: S.font(36, 'type'), col: '#a8241c' }); C().restore(); } } });
        if (u > tw && u < ti) S.label('TWO WORDS', 70, 106, seg(u, tw, tw + .6)); if (u > ti) S.label('IF ONE SAYS NO, ALL SAY NO', 70, 106, seg(u, ti, ti + .6));
      } },
    // a loaf, a dollar, "this one's paid. forever."
    { id: 'paid', at: 'You take a loaf from the counter', tr: 'wipe', draw(u, D, t) {
        const t0 = T('You take a loaf'), td = T('You leave a dollar') - t0, to = T('And on the way out') - t0, tp = T('This one\'s paid.') - t0, tf = T('Forever.') - t0, ta = T('Anyone who touches it') - t0;
        if (u < to - .1) { const cam = S.mv(u, to, { x: -60, y: 60, z: 2.0 }, { x: -60, y: 80, z: 2.2 });
          S.bakeryIn(cam, t, { fire: true, year: '1933', yellow: 1, front: () => { const reach = ease(seg(u, .1, .9)), away = ease(seg(u, 1.2, 1.75)), lk = u < 1.2 ? reach * .5 : .5 + away * .5; const hx = lerp(1350, 790, reach) + away * 700, hy = 560 - away * 60;
            C().save(); C().translate(lk < .5 ? 760 : hx - 30, lk < .5 ? 585 : hy + 30); loaf(); C().restore(); if (lk < 1) K.bigHand(hx + 60, hy, .6, -1.45, { pose: 'cup', sleeve: N.coat, curl: .5, flip: true });
            const dk = seg(u, td, td + 1); if (dk > 0) { E.bill(lerp(1100, 860, ease(dk)), 620, -.1, .8); if (dk < 1) K.bigHand(lerp(1260, 1000, ease(dk)), 620, .6, -1.45, { pose: 'flat', sleeve: N.coat, flip: true }); } } });
          S.label(u < td ? 'A LOAF' : 'A DOLLAR', 70, 106, u < td ? seg(u, .3, 1) : seg(u, td, td + .6)); return; }
        const v = u - to; const cam = u < tp ? S.mv(v, tp - to, { x: 0, y: 20, z: 1.0 }, { x: 0, y: 0, z: 1.05 }) : S.mv(u - tp, D - tp, { x: 0, y: -40, z: 1.1 }, { x: 0, y: -60, z: 1.2 });
        const shout = S.talk(t, '"This one\'s paid.') + S.talk(t, 'Forever.') + S.talk(t, 'Anyone who touches it, answers to me."');
        S.mulberry(cam, t, { night: false, snow: false, bakery: { sign: 'PANETTERIA FERRANTE' }, front: () => {
          S.crowd(t, [{ ch: S.person(1201, { age: 60 }), x: 1540, y: G0 + 30, expr: 'shocked', turn: -.5, s: .85 }, { ch: S.person(1202, { female: true }), x: 1700, y: G0 + 30, expr: 'scared', turn: -.5, s: .85 }, { ch: S.person(1203), x: 1840, y: G0 + 30, expr: 'shocked', turn: -.5, s: .85 }]);
          for (let i = 0; i < 3; i++) K.character(man(1110 + i, ['#2a2a30', '#3a3030', '#2e3034'][i]), 1060 + i * 150, G0 + 40, { time: t, expr: u > tp ? 'shocked' : 'cold', turn: -.4, scale: 1.0, look: [-1, 0] });
          K.character(N, 720, G0 + 50, { time: t, expr: u > tp ? 'shout' : 'cold', turn: .45, scale: 1.12, look: [1, 0], talk: shout, pose: u > tp ? { sh: [.2, 2.2], el: [.2, -.3] } : { sh: [.6, .2], el: [-1.4, .2] }, hold: [u > tp ? null : () => { C().save(); C().rotate(.3); loaf(); C().restore(); }, null] });
          if (u > tf) S.stamp('PAID · FOREVER', 430, G0 - 470, seg(u, tf, tf + .5), { size: 50, rot: -.1 }); } });
        if (u > ta) S.label('ANSWERS TO ME', 70, 106, seg(u, ta, ta + .6));
      } },
    // the only envelope you never collect
    { id: 'never', at: 'It\'s the only envelope you never collect', tr: 'dip', draw(u, D, t) {
        const tk = rel('Behind you, you hear Sal', 'It\'s the only envelope');
        const cam = S.mv(u, D, { x: -200, y: 20, z: 1.15 }, { x: -260, y: 0, z: 1.25 });
        S.mulberry(cam, t, { night: true, snow: false, bakery: { sign: 'PANETTERIA FERRANTE' }, front: () => {
          C().save(); C().beginPath(); C().rect(80, 560, 360, 250); C().clip(); K.character(CAST.salBaker, 260, 1000, { time: t, expr: 'tired', turn: .1, scale: .75, look: [0, .6], pose: { sh: [.35 + Math.sin(t * 4) * .1, .35 - Math.sin(t * 4) * .1], el: [-1.4, -1.4] } }); C().restore();
          K.character(N, lerp(700, 1500, seg(u, .3, D)), G0 + 40, { time: t, expr: 'warm', turn: .5, scale: 1.05, pose: { legs: 'walk', phase: t * 3.5, sh: [.2, .2], el: [.2, .2] } }); } });
        S.label('THE ONLY ENVELOPE YOU NEVER COLLECT', 960, 1010, seg(u, .4, 1.4), { align: 'center' });
      } },
  ];
})();
