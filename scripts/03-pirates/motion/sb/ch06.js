// CHAPTER VI — THE ARTICLES (1716)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom20, pir = E.rows(6100, 1, 9, 1000, { x0: 60, dx: 230, kinds: ['pirate'] });
  const gold = E.rows(6300, 1, 16, 1000, { x0: 0, dx: 120, po: { kind: 'town' } }).map((p, i) => ({ ...p, ch: { ...E_person(p.seed, { kind: 'sailor', female: false }), skin: ['#6b4430', '#5a3a28', '#7a5038', '#4a2e20'][i % 4], hat: undefined, beard: undefined, hair: K.HAIR.bald, hairCol: '#1a1410', browCol: '#1a1410', outfit: 'rags', shirt: '#9a8a70', sleeve: ['#6b4430', '#5a3a28', '#7a5038', '#4a2e20'][i % 4], trousers: '#7a6a54', age: 20 } }));
  const sitP = { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] };
  const ART = [['Every man has a vote', 'Every man has a vote'], ['The captain is elected', 'The captain is elected'], ['Shares: 2  ·  1½  ·  1', 'Captain and quartermaster get'], ['A lost limb: 800 pieces of eight', 'A man who loses an arm'], ['No fighting on board', 'No fighting on board'], ['Lights out at eight', "Lights out at eight o'clock"]];
  const articles = (u, R, k = 1) => ART.map(([txt, ph], i) => [`${['I', 'II', 'III', 'IV', 'V', 'VI'][i]}.  ${txt}`, k * seg(u, R(ph), R(ph) + 1.2), { y: 190 + i * 74, size: 36 }]);
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'VI', title: 'The Articles', year: '1716', place: 'the Defiance', rank: 'Pirate', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Prosperity', 'Pirate']], sub: 'Age twenty  ·  Pirate', remark: 'signed his name' });
      } },
    // a contract for the owners / one for the crew
    { id: 'contracts', at: 'A sailor signs a contract', tr: 'wipe', draw(u, D, t) {
        const R = rel('A sailor signs a contract'), p2 = R('A pirate signs one'), cam = S.mv(u, D, { z: 1.02 }, { z: 1.1, y: 20 });
        S.fill('#2a1c14'); S.layer(cam, 1, () => { K.rect(-200, -100, 1160, 1300, '#a8a090', { lift: 0, shadow: 0, key: 'cL' }); K.rect(960, -100, 1200, 1300, p2 < u ? '#d8c8a0' : '#3a3028', { lift: 0, shadow: 0, key: 'cR' + (p2 < u) }); K.line([[960, -100], [960, 1200]], '#2a1c10', 8);
          E.parchment(480, 180, 520, 620, seg(u, .1, 1.0), { title: 'ARTICLES', titleSize: 40, lines: [['for the Owners', 1, { y: 150, size: 34, kind: 'italic' }]] });
          const c = C(); c.save(); c.translate(480, 650); E.crown(0, 0, .35, '#8a7a5a'); c.restore(); S.text('£', 600, 560, { font: S.font(90), col: '#5a4a3a' });
          if (u > p2) { E.parchment(1440, 180, 520, 620, seg(u, p2, p2 + .9), { title: 'ARTICLES', titleSize: 40, lines: [['for the Crew', 1, { y: 150, size: 34, kind: 'italic' }]] });
            for (let i = 0; i < 9; i++) { const kk = seg(u, p2 + .6 + i * .08, p2 + 1 + i * .08); if (kk > 0) { C().save(); C().globalAlpha = kk; K.ellipse(1300 + (i % 3) * 140, 480 + Math.floor(i / 3) * 90, 20, 20, '#4a3424', { lift: 2 }); K.poly([[1282 + (i % 3) * 140, 500 + Math.floor(i / 3) * 90], [1318 + (i % 3) * 140, 500 + Math.floor(i / 3) * 90], [1312 + (i % 3) * 140, 550 + Math.floor(i / 3) * 90], [1288 + (i % 3) * 140, 550 + Math.floor(i / 3) * 90]], '#4a3424', { lift: 2, key: 'cman' }); C().restore(); } } } });
        S.label('A SAILOR: PROTECTS THE OWNERS', 80, 1000, seg(u, .3, 1), { size: 28 }); S.label('A PIRATE: PROTECTS THE CREW', 1040, 1000, seg(u, p2 + .2, p2 + .8), { size: 28 });
      } },
    // the articles of the Defiance, written in by quill
    { id: 'articles', at: 'Every pirate ship has its articles', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('Every pirate ship has its articles'), df = R('On your sloop, the Defiance');
        const cam = u < df ? S.mv(u, df, { x: 0, y: -100, z: 1.0 }, { x: 0, y: -70, z: 1.05 }) : S.mv(u - df, D - df, { x: 0, y: -70, z: 1.1 }, { x: 0, y: -30, z: 1.25 });
        S.fill('#3a2414'); S.layer(cam, 1, () => {
          E.parchment(960, 40, 1000, 740, seg(u, .2, 1.6), { title: 'ARTICLES OF THE DEFIANCE', titleSize: 44, lines: [['Sworn and signed by every man', seg(u, R('every man must swear'), R('every man must swear') + 1.2), { y: 120, size: 30, kind: 'italic' }], ...articles(u, R)] });
          const sw = R('every man must swear'); ['Evan Price', 'X', 'Jn. Rowe', 'X', 'Saml. Hatch', 'X', 'Wm. Dyer', 'X', 'X', 'Jos. Bell'].forEach((n, i) => E.inkWrite(n, 560 + (i % 5) * 200, 664 + Math.floor(i / 5) * 50 + ((i * 7) % 3) * 4, seg(u, sw + .3 + i * .35, sw + .9 + i * .35), n === 'X' ? 40 : 26, '#3a2414', 'script'));
          if (u > sw && u < df) E.quill(lerp(560, 1360, seg(u, sw + .3, sw + 3.8)) + 40, 610, .8);
          const last = ART.map(a => R(a[1])).filter(x => x < u).pop(); if (last != null && u - last < 1.4) E.quill(lerp(700, 1240, seg(u, last, last + 1.2)), 40 + 190 + ART.map(a => R(a[1])).indexOf(last) * 74 - 60, .9); });
        [['VOTED OUT', R('and can be voted out'), 1350, 300], ['PISTOLS · ON SHORE', R('Quarrels are settled'), 1330, 560]].forEach(([w, at, x, y]) => S.stamp(w, x, y, seg(u, at, at + .4), { rot: .08, size: 24 }));
      } },
    // Price, a barrel, the pen: "Can you write?" — THOMAS COLE
    { id: 'sign', at: 'Price puts the paper on a barrel', tr: 'wipe', draw(u, D, t) {
        const R = rel('Price puts the paper on a barrel'), q = R('"Can you write?"'), can = R('You can.'), wr = R('Slowly, carefully'), nm = R('THOMAS COLE.'), conf = R("It's a confession");
        const talk = S.talk(S.T('Price puts the paper on a barrel') - .15 + u, '"Can you write?"');
        if (u < wr) { const cam = S.mv(u, wr, { x: -100, y: 20, z: 1.05 }, { x: 60, y: 40, z: 1.2 });
          E.deck(cam, t, { pal: 'carib', guns: false, props: false, mastX: 1700, front: () => { E.barrel(960, 1000, 1.3); K.rect(860, 770, 200, 40, '#eee0bc', { lift: 3, key: 'sgpap' });
            K.character(CAST.price, 1300, 1060, { time: t, scale: 1.3, turn: -.35, flip: true, expr: u > can ? 'grin' : 'neutral', talk, look: [-1, .1], pose: { sh: [.3, 1.5], el: [.2, .4] }, hold: [null, () => K.line([[0, 0], [-10, -70]], '#efe4c8', 6)] });
            K.character(tom, 620, 1060, { time: t, scale: 1.15, turn: .35, expr: u > can ? 'happy' : 'neutral', look: [1, u > can ? -.2 : .2] }); } });
          S.label('"YOU CAN."', 70, 106, seg(u, can, can + .4), { size: 36 }); }
        else { const cam = S.mv(u - wr, D - wr, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.12 });
          S.fill('#6a4a2a'); S.layer(cam, 1, () => { const c = C(); K.ellipse(960, 560, 700, 520, '#8a6a40', { lift: 0, shadow: 0 }); for (let i = 0; i < 5; i++) K.line([[300, 200 + i * 160], [1620, 200 + i * 160]], 'rgba(40,24,12,.35)', 5);
            K.poly([[380, 180], [1540, 160], [1560, 860], [360, 880]], '#eee0bc', { lift: 10, key: 'sgbig' }); S.text('ARTICLES OF THE DEFIANCE', 960, 240, { font: S.font(40), col: '#3a2010' });
            const k = seg(u, wr + 1, nm + .6), press = Math.sin(t * 17) * 2 * (k < 1 && k > 0 ? 1 : 0); c.save(); c.translate(0, press); E.inkWrite('Thomas Cole', 960, 560, k, 130, '#1a1008'); c.restore();
            const qx = 600 + 760 * k; if (u < conf) { K.bigHand(qx + 40, 640, 1.5, -.35, { pose: 'pinch', sleeve: '#ece4d0', skin: '#d8a880' }); E.quill(qx, 540, 1.2); }
            if (u > nm) { const s = seg(u, nm, nm + .3); c.save(); c.globalAlpha = s * (1 - seg(u, R('The first paper'), R('The first paper') + .6)); c.fillStyle = 'rgba(40,20,8,.5)'; c.beginPath(); c.arc(qx + 10, 580, 12 + 16 * s, 0, 7); c.fill(); c.restore(); } });
          S.label('THE FIRST PAPER SIGNED WITH YOUR OWN NAME', 960, 1000, seg(u, R('The first paper'), R('The first paper') + .7) * (1 - seg(u, conf - .3, conf)), { align: 'center', size: 28 });
          S.stamp('A CONFESSION TO A HANGING CRIME', 960, 860, seg(u, conf + .3, conf + .7), { rot: -.06, size: 44 }); }
      } },
    // nothing like the stories: sail, fish, wait, drink, argue, vote
    { id: 'days', at: 'Life on a pirate ship', tr: 'wipe', draw(u, D, t) {
        const R = rel('Life on a pirate ship'), acts = ['You sail', 'you fish', 'you wait', 'you drink', 'you argue', 'and then you vote'].map(p => R(p)), cam = S.mv(u, D, { x: -260, y: 30, z: 1.1 }, { x: 260, y: 10, z: 1.1 });
        const act = acts.filter(a => a <= u).length - 1;
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1500, roll: .03, front: () => {
          pir.slice(0, 6).forEach((p, i) => { const x = 160 + i * 300, v = act >= 5 ? seg(u, acts[5] + i * .1, acts[5] + .4 + i * .1) : 0;
            const pose = act === 1 && i % 2 === 0 ? { legs: 'sit', sh: [.9, .3], el: [.3, .2] } : act === 3 ? { legs: 'sit', sh: [.3, 1.6], el: [.2, 2.2] } : act === 4 && i < 4 ? { sh: [.2, 1.2 + Math.sin(t * 7 + i) * .5], el: [.2, .3] } : v > 0 ? { sh: [.2, lerp(.2, 2.9, v)], el: [.2, .1] } : act === 2 ? sitP : undefined;
            K.character(E_person(p.seed, p.o), x, 1060, { time: t + i, scale: 1.0, turn: i % 2 ? -.3 : .3, flip: i % 2 === 1, expr: act === 2 ? 'tired' : act === 3 ? 'happy' : act === 4 ? 'angry' : 'neutral', talk: act === 4 ? Math.abs(Math.sin(t * 9 + i)) * .5 : 0, look: [i % 2 ? -.6 : .6, 0], pose,
              hold: act === 1 && i % 2 === 0 ? [() => K.line([[0, 0], [60, -240]], '#5a4a3a', 4), null] : act === 3 ? [null, () => K.rect(-18, -40, 36, 50, '#6a4a2a', { lift: 3, key: 'dmug' })] : null }); });
          K.character(tom, 910, 1080, { time: t, scale: 1.05, turn: .2, expr: act === 2 ? 'tired' : act >= 5 ? 'grin' : 'neutral', look: [0, 0], pose: act >= 5 ? { sh: [.2, lerp(.2, 2.9, seg(u, acts[5], acts[5] + .5))], el: [.2, .1] } : undefined }); } });
        S.label('NOTHING LIKE THE STORIES', 70, 106, seg(u, .2, .8) * (1 - seg(u, R('Most days') - .3, R('Most days'))));
        ['SAIL', 'FISH', 'WAIT', 'DRINK', 'ARGUE', 'VOTE'].forEach((w, i) => S.label(w, 80 + i * 180, 106, seg(u, acts[i], acts[i] + .4) * (u > R('Most days') ? 1 : 0), { size: 30, paper: i === 5 ? '#e8d8a0' : undefined }));
      } },
    // the captain rules only in a chase; the quartermaster shares the biscuit equally
    { id: 'qm', at: 'The captain only has absolute power', tr: 'wipe', draw(u, D, t) {
        const R = rel('The captain only has absolute power'), rest = R('The rest of the time'), bis = R('Nobody gets more biscuit'), cap = R('Not even the captain');
        const cam = u < rest ? S.mv(u, rest, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.08 }) : S.mv(u - rest, D - rest, { x: -100, y: 40, z: 1.08 }, { x: 100, y: 20, z: 1.16 });
        if (u < rest) { E.sky(cam, t, 'carib', { seed: 61 }); E.seaBack(cam, t, 'carib', 600); S.layer(cam, .8, () => { E.ship(700, 760, .6, t, { masts: 1, flag: 'jolly', col: '#2a2420', roll: .03 }); E.ship(1500, 740, .4, t, { masts: 3, flag: 'spain', col: '#6a4a2a', flip: true }); }); E.seaFront(cam, t, 'carib', 880, 1, { amp: 8 });
          S.label('IN A CHASE OR A FIGHT: THE CAPTAIN', 70, 106, seg(u, .3, 1), { size: 30 }); }
        else E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1700, front: () => { E.barrel(640, 980, 1.1); const nb = 8, shared = Math.floor(nb * seg(u, bis - .5, cap + 1));
            for (let i = 0; i < nb; i++) { const x = i < shared ? [180, 330, 1180, 1330, 1480, 480, 1630, 1800][i] : 600 + (i % 3) * 40, y = i < shared ? 1000 : 830 - Math.floor(i / 3) * 24; K.ellipse(x, y - 20, 34, 30, '#c8a870', { lift: 4 }); }
            K.character(CAST.price, 960, 1040, { time: t, scale: 1.2, turn: 0, expr: 'warm', look: [Math.sin(t * 2) * .6, .4], pose: { sh: [1.2 + Math.sin(t * 4) * .3, 1.2 - Math.sin(t * 4) * .3], el: [.4, .4] } });
            const cp = { ...E_person(6190, { kind: 'pirate' }), hat: 'tricorne', hatCol: '#2a2420', feather: '#e8d8b0', coat: '#5a2a22', outfit: 'frock', sleeve: '#5a2a22' };
            K.character(cp, 1650, 1080, { time: t, scale: 1.1, turn: -.3, flip: true, expr: u > cap ? 'sad' : 'neutral', look: [-1, .3] }); S.label('THE CAPTAIN', 1650, 700, seg(u, cap, cap + .4), { size: 26, align: 'center' }); } });
        S.label('THE QUARTERMASTER', 70, 106, seg(u, R('the real power'), R('the real power') + .5) * (u > rest ? 1 : 0)); S.label('SPEAKS FOR THE CREW  ·  FOOD  ·  LOOT', 70, 190, seg(u, R('who speaks for the crew'), R('who speaks for the crew') + .6) * (1 - seg(u, bis - .3, bis)), { size: 28 });
        S.label('EQUAL BISCUIT', 70, 190, seg(u, bis, bis + .5), { size: 30 });
      } },
    // the slave ship off Hispaniola; below deck, two hundred in chains (shadows only)
    { id: 'slaver', at: 'In September, off Hispaniola', tr: 'dip', grade: { vig: 'rgba(8,6,6,.6)' }, draw(u, D, t) {
        const R = rel('In September, off Hispaniola'), below = R('Below deck, there are'), some = R('Some pirate crews');
        if (u < below) { const cam = S.mv(u, below, { x: -100, y: -20, z: 1.0 }, { x: 80, y: 20, z: 1.12 });
          E.sky(cam, t, 'dusk', { seed: 62 }); E.seaBack(cam, t, 'dusk', 600); S.layer(cam, .8, () => E.ship(1000, 780, .85, t, { masts: 3, flag: null, col: '#2a2220', furl: .7, roll: .01, guns: 0 })); E.seaFront(cam, t, 'dusk', 900, 1, { amp: 5 });
          S.label('OFF HISPANIOLA  ·  SEPTEMBER', 70, 106, seg(u, .3, 1)); S.label('FROM AFRICA', 70, 190, seg(u, R('from Africa'), R('from Africa') + .5), { size: 30 }); }
        else { const cam = S.mv(u - below, D - below, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.1 });
          S.fill('#0a0806'); S.layer(cam, 1, () => { const c = C(); S.glow(960, 260, 1100, 'rgba(255,190,120,A)', .42, 'screen');
            for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) { const x = 60 + i * 105 + (row % 2) * 50, y = 520 + row * 180; c.save(); c.globalAlpha = .85 - row * .15; c.fillStyle = '#1c1612'; c.beginPath(); c.arc(x, y - 60, 28, 0, 7); c.fill(); c.fillRect(x - 30, y - 30, 60, 90); c.restore(); }
            c.save(); c.strokeStyle = 'rgba(150,140,120,.55)'; c.lineWidth = 5; c.setLineDash([14, 8]); for (let row = 0; row < 3; row++) { c.beginPath(); c.moveTo(0, 580 + row * 180); c.lineTo(1920, 580 + row * 180); c.stroke(); } c.restore();
            for (let i = 0; i < 9; i++) K.rect(-100 + i * 260, 150, 40, 900, '#14100c', { lift: 0, shadow: 0, key: 'hb' + i }); K.rect(-200, 100, 2400, 70, '#14100c', { lift: 0, shadow: 0, key: 'hbeam' }); });
          S.label('200 PEOPLE IN CHAINS', 960, 1000, seg(u, .5, 1.2) * (1 - seg(u, some - .3, some)), { align: 'center', size: 32 });
          S.label('SOME CREWS WOULD HAVE SOLD THEM AGAIN', 960, 1000, seg(u, some, some + .6), { align: 'center', size: 28 }); }
      } },
    // the crew argues all night; in the morning they vote
    { id: 'night', at: 'Your crew argues all night', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your crew argues all night'), mor = R('In the morning, they vote'), k = seg(u, mor - .5, mor + 1.2);
        const cam = S.mv(u, D, { x: -60, y: 40, z: 1.15 }, { x: 60, y: 0, z: 1.05 });
        E.deck(cam, t, { pal: k > .5 ? 'dawn' : 'night', guns: false, mastX: 1700, front: () => {
          if (k < 1) { const c = C(); c.save(); c.translate(960, 900); K.rect(-24, -40, 48, 64, '#5a4020', { lift: 4, key: 'nlan' }); K.ellipse(0, -8, 12, 18, '#ffd890', { lift: 0, shadow: 0 }); c.restore(); S.glow(960, 880, 700, 'rgba(255,190,110,A)', .55 * (1 - k), 'screen'); }
          pir.slice(0, 7).forEach((p, i) => { const x = 180 + i * 260, v = seg(u, mor + .4 + (i % 4) * .15, mor + .8 + (i % 4) * .15);
            K.character(i === 3 ? CAST.price : E_person(p.seed, p.o), x, 1060, { time: t + i, scale: 1.0, turn: i < 3 ? .3 : -.3, flip: i >= 3, expr: k < .5 ? (i % 2 ? 'angry' : 'shout') : 'neutral', talk: k < .5 ? Math.abs(Math.sin(t * 8 + i * 2)) * .6 : 0, look: [i < 3 ? .7 : -.7, 0], pose: v > 0 && i !== 3 ? { sh: [.2, lerp(.2, 2.9, v)], el: [.2, .1] } : k < .5 ? { sh: [.3, 1.3 + Math.sin(t * 6 + i) * .4], el: [.2, .4] } : undefined }); }); } });
        if (k < 1) S.fill(`rgba(10,14,30,${.25 * (1 - k)})`);
        S.label('ALL NIGHT', 70, 106, seg(u, .3, .9) * (1 - seg(u, mor - .3, mor))); S.label('THE VOTE', 70, 106, seg(u, mor + .2, mor + .8));
      } },
    // sixteen young men from the Gold Coast join; Quamino
    { id: 'sixteen', at: 'Sixteen young men', tr: 'wipe', draw(u, D, t) {
        const R = rel('Sixteen young men'), q = R('One of them is Quamino'), age = R("He's nineteen");
        const cam = u < q ? S.mv(u, q, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 20, z: 1.05 }) : S.mv(u - q, D - q, { x: 0, y: 60, z: 1.35 }, { x: 0, y: 80, z: 1.45 });
        E.deck(cam, t, { pal: 'dawn', guns: false, mastX: 1750, front: () => {
          gold.forEach((p, i) => { const a = .2 + i * .14, f = seg(u, a, a + .8); if (f <= 0) return; const x = 110 + i * 112 + (i % 2) * 20, y = 1040 - (i % 2) * 30;
            if (i === 7) return; K.character(p.ch, x, y, { time: t + i, scale: .85, turn: (i % 3 - 1) * .2, expr: 'neutral', look: [0, 0], pose: f < 1 ? walkPose(t, 5, i) : undefined }); });
          const fq = seg(u, .2 + 7 * .14, .2 + 7 * .14 + .8); if (fq > 0) K.character(CAST.quaminoChain, 960, 1080, { time: t, scale: u > q ? 1.05 : .9, turn: 0, expr: u > age ? 'neutral' : 'cold', look: [0, 0] }); } });
        S.label('16  ·  FROM THE GOLD COAST', 70, 106, seg(u, .3, 1) * (1 - seg(u, q - .3, q)));
        S.label('QUAMINO', 960, 330, seg(u, q + .2, q + .7), { size: 44, align: 'center' });
        S.label('AGE 19  ·  FOUR LANGUAGES', 960, 420, seg(u, age + .3, age + .9), { size: 28, align: 'center' });
      } },
    // ropes for swimming
    { id: 'teach', at: 'You teach him the names', tr: 'wipe', draw(u, D, t) {
        const R = rel('You teach him the names'), sw = R('He teaches you how to swim');
        if (u < sw) { const cam = S.mv(u, sw, { x: -60, y: 20, z: 1.1 }, { x: 40, y: 0, z: 1.18 });
          E.deck(cam, t, { pal: 'carib', guns: false, props: false, mastX: 960, front: () => {
            [['HALYARD', 700, 280], ['SHEET', 1260, 420], ['BRACE', 620, 560]].forEach(([n, x, y], i) => { K.line([[960, 200 + i * 80], [x, y]], 'rgba(50,34,20,.7)', 4); S.label(n, x, y, seg(u, .3 + i * .5, .8 + i * .5), { size: 26, align: 'center' }); });
            K.character(tom, 640, 1060, { time: t, scale: 1.1, turn: .35, expr: 'happy', look: [.6, -.6], pose: { sh: [.2, 2.4], el: [.2, .3] } });
            K.character(CAST.quamino, 1240, 1060, { time: t, scale: 1.1, turn: -.35, flip: true, expr: 'neutral', talk: Math.abs(Math.sin(t * 6)) * .4 * (Math.sin(t * 1.3) > 0), look: [-.5, -.7] }); } }); }
        else { const cam = S.mv(u - sw, D - sw, { x: 0, y: -40, z: 1.0 }, { x: 60, y: 40, z: 1.1 });
          S.sky('#2a8a9a', '#0a4050'); S.layer(cam, .6, () => { const c = C(); c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(180,240,240,.07)'; c.beginPath(); c.moveTo(200 + i * 330, -100); c.lineTo(300 + i * 330, -100); c.lineTo(500 + i * 330, 1200); c.lineTo(250 + i * 330, 1200); c.fill(); } c.restore(); });
          S.layer(cam, 1, () => { const c = C(); [[tom, 760, 520, -1.45, 0], [CAST.quamino, 1200, 420, -1.5, 1]].forEach(([ch, x, y, r, i]) => { c.save(); c.translate(x + Math.sin(t * 1.2 + i) * 30, y + Math.cos(t * 1.1 + i) * 20); c.rotate(r); K.character(ch, 0, 0, { time: t, scale: 1.0, expr: i ? 'happy' : 'grin', look: [0, -1], pose: { sh: [2.3 + Math.sin(t * 4 + i) * .5, 2.3 - Math.sin(t * 4 + i) * .5], el: [.2, .2], legs: 'walk', phase: t * 5 } }); c.restore(); });
            for (let i = 0; i < 10; i++) { const bt = (t * .6 + i / 10) % 1; K.ellipse(760 + (i % 2) * 440 - 60 + Math.sin(bt * 8 + i) * 10, 520 - bt * 600, 8, 8, 'rgba(220,250,255,.5)', { lift: 0, shadow: 0, texture: false }); } });
          S.label('SWIMMING, PROPERLY', 70, 106, seg(u, .2, .8)); }
        S.label('THE NAMES OF THE ROPES', 70, 106, seg(u, .3, .9) * (1 - seg(u, sw - .3, sw)));
      } },
    // the articles read twice; his mark next to your name; a vote that weighs the same
    { id: 'mark', at: 'When the articles are read to him', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('When the articles are read to him'), pen = R('Then he takes the pen'), wt = R('On this ship, his vote'), only = R("It's the only place");
        if (u < wt) { const cam = u < pen ? S.mv(u, pen, { x: -200, y: -80, z: 1.2 }, { x: -140, y: -40, z: 1.3 }) : S.mv(u - pen, wt - pen, { x: 0, y: 200, z: 1.5 }, { x: 60, y: 220, z: 1.65 });
          S.fill('#3a2414'); S.layer(cam, 1, () => { E.parchment(960, 40, 1000, 900, 1, { title: 'ARTICLES OF THE DEFIANCE', titleSize: 44, lines: ART.map(([txt], i) => [`${['I', 'II', 'III', 'IV', 'V', 'VI'][i]}.  ${txt}`, 1, { y: 190 + i * 74, size: 36 }]) });
            if (u < pen) { const ln = Math.floor((u / (pen - .2)) * 12) % 6; const c = C(); c.save(); c.fillStyle = 'rgba(255,230,140,.35)'; c.fillRect(520, 40 + 190 + ln * 74 - 40, 880, 60); c.restore(); }
            E.inkWrite('Thomas Cole', 820, 40 + 720, 1, 54); const km = seg(u, pen + .5, pen + 2.0); if (km > 0) { E.inkWrite('Q', 1150, 40 + 720, km, 70, '#1a1008'); if (km < 1) E.quill(1150 + km * 40, 40 + 680, .9); } });
          if (u < pen) { const c = C(); c.save(); c.translate(1660, 900); c.scale(1.6, 1.6); K.head(CAST.quamino, K.EXPR.neutral, { time: t, turn: -.3, look: [-.8, -.2] }); c.restore(); }
          S.label('READ TWICE', 70, 106, seg(u, R('he listens to every line twice'), R('he listens to every line twice') + .5) * (1 - seg(u, pen - .3, pen))); }
        else { const cam = S.mv(u - wt, D - wt, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.1 });
          S.fill('#d8c8a0'); S.layer(cam, 1, () => { const c = C(), tilt = Math.sin(t * 1.3) * .02 * (1 - seg(u, wt, wt + 2));
            K.rect(950, 300, 20, 600, '#5a4026', { lift: 5, key: 'scp' }); K.poly([[860, 900], [1060, 900], [1000, 860], [920, 860]], '#5a4026', { lift: 5, key: 'scb' });
            c.save(); c.translate(960, 320); c.rotate(tilt); K.rect(-460, -10, 920, 20, '#6a4a2a', { lift: 5, key: 'scbeam' }); for (const sx of [-420, 420]) { K.line([[sx, 0], [sx - 100, 260]], '#3a2a1c', 3); K.line([[sx, 0], [sx + 100, 260]], '#3a2a1c', 3); K.poly([[sx - 140, 260], [sx + 140, 260], [sx + 100, 300], [sx - 100, 300]], '#b8904a', { lift: 4, key: 'scpan' + sx }); } c.restore();
            c.save(); c.translate(960 - 420, 320 + 180 + Math.sin(tilt) * -420); c.scale(.9, .9); K.head(tom, K.EXPR.warm, { time: t, turn: .2 }); c.restore(); c.save(); c.translate(960 + 420, 320 + 180 + Math.sin(tilt) * 420); c.scale(.9, .9); K.head(CAST.quamino, K.EXPR.warm, { time: t, turn: -.2 }); c.restore(); });
          S.label('1 VOTE', 540, 900, seg(u, .3, .8), { size: 34, align: 'center' }); S.label('1 VOTE', 1380, 900, seg(u, .5, 1.0), { size: 34, align: 'center' });
          S.label('THE ONLY PLACE IN THE WORLD', 960, 1010, seg(u, only, only + .6), { align: 'center', size: 30 }); }
      } },
    // the other 184 sail on, in chains. Tom watches.
    { id: 'rest184', at: 'The other hundred and eighty-four', tr: 'dip', grade: { vig: 'rgba(10,8,10,.65)' }, draw(u, D, t) {
        const R = rel('The other hundred and eighty-four'), tell = R('You tell yourself'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: -200, y: 60, z: 1.25 });
        E.sky(cam, t, 'dusk', { seed: 63 }); E.seaBack(cam, t, 'dusk', 600);
        S.layer(cam, .6, () => E.ship(lerp(1200, 1900, seg(u, 0, D)), 700, lerp(.6, .4, seg(u, 0, D)), t, { masts: 3, flag: null, col: '#1e1a18', furl: 0, roll: .01, guns: 0 }));
        S.layer(cam, 1, () => { K.rect(-400, 880, 2720, 400, '#4a3020', { lift: 8, key: 'rbul' }); K.rect(-400, 866, 2720, 22, '#3a2416', { lift: 4, key: 'rrail' });
          const c = C(); c.save(); c.translate(560, 820); c.scale(2.2, 2.2); K.head(tom, u > tell ? K.EXPR.sad : K.EXPR.cold, { time: t, turn: .45, look: [1, 0] }); c.restore(); });
        E.seaFront(cam, t, 'dusk', 990, 1, { amp: 4 });
        S.label('184', 1500, 300, seg(u, .4, 1.0), { size: 80, align: 'center', paper: '#d8d0c0' }); S.label('STILL IN CHAINS  ·  TO JAMAICA', 1500, 420, seg(u, R('in chains, when'), R('in chains, when') + .6), { size: 26, align: 'center' });
      } },
  ];
})();
