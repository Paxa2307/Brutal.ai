// CHAPTER VIII — THE PARDON (1718). The climax: the long night, the speech, the cups, the vote.
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom22, mary = CAST.mary22, sitP = { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] };
  const crew = E.rows(8100, 3, 10, 1060, { x0: -80, dx: 215, dy: 56, kinds: ['pirate'] });
  const talkAny = (t, list) => Math.max(0, ...list.map(p => S.talk(t, p)));
  const greyTom = { ...tom, name: 'Tom, grey', hairCol: '#b8b0a0', hat: undefined, feather: undefined, stubble: 1, age: 60, vest: '#5a4a3a', sash: undefined, pistol: undefined };
  const boyWill = { ...CAST.boy12, hairCol: '#a8582a', hat: undefined, skin: CAST.will.skin, iris: CAST.will.iris };
  // the cups: Sam alone, then Quamino, then all fifty, every half second
  const K0 = () => { const s0 = T('bangs his cup') + .1, q0 = T('Then Quamino.') + .1, a0 = T('Then all of them') + .2, end = T('The Defiance votes.') - .3, out = [];
    for (let x = s0; x < q0 - .2; x += 1.0) out.push([x, 0]); for (let x = q0; x < a0 - .1; x += .5) out.push([x, 1]); for (let x = a0; x < end; x += .5) out.push([x, 2]); return out; };
  let KN = null; const knocks = () => KN || (KN = K0());
  const bangAt = (t, who) => { let best = 9; for (const [x, w] of knocks()) if (w >= who && t >= x) best = Math.min(best, t - x); return best < .25 ? 1 - best / .25 : 0; };
  window.EP_KNOCKS = knocks;
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'VIII', title: 'The Pardon', year: '1718', place: 'Nassau', rank: 'Quartermaster', oldRank: 'Gunner', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate'], ['1717', 'Nassau', 'Gunner']], sub: 'Age twenty-two  ·  Quartermaster', remark: 'said no', titleSize: 70 });
      } },
    // a quartermaster holds the whole crew in his hands
    { id: 'hands', at: 'A gunner aims the guns', tr: 'wipe', draw(u, D, t) {
        const R = rel('A gunner aims the guns'), q = R('A quartermaster holds'), cam = S.mv(u, D, { x: 0, y: -40, z: 1.0 }, { x: 0, y: 40, z: 1.12 });
        S.fill('#d8c8a0'); S.layer(cam, 1, () => { if (u < q) { E.cannon(960, 700, 1.6, t, { fire: T('A gunner aims the guns') + .6 }); }
          else { const k = ease(seg(u, q, q + 1)); K.bigHand(960, lerp(1300, 900, k), 3.0, 0, { pose: 'cup', sleeve: '#6a3a1c', skin: tom.skin });
            for (let i = 0; i < 11; i++) { const x = 760 + i * 40, c = C(); c.save(); c.translate(x, lerp(1300, 1010, k) + Math.abs(i - 5) * 4); c.scale(.24, .24); K.character(E_person(8001 + i, { kind: 'pirate' }), 0, 0, { time: t + i, scale: 1, expr: 'happy', turn: (i - 5) * .08 }); c.restore(); } } });
        S.label('A GUNNER AIMS THE GUNS', 70, 106, seg(u, .2, .8) * (1 - seg(u, q - .3, q))); S.label('A QUARTERMASTER HOLDS THE CREW', 70, 106, seg(u, q + .2, q + .8));
      } },
    // elected quartermaster; food, plunder, fights, speaks for the men
    { id: 'duties', at: 'The crew has elected you', tr: 'wipe', draw(u, D, t) {
        const R = rel('The crew has elected you'), dd = [R('You share out the food'), R('divide the plunder'), R('settle the fights'), R('and speak for the men')], tr = R("It's the most trusted");
        const cam = S.mv(u, D, { x: -120, y: 30, z: 1.05 }, { x: 120, y: 20, z: 1.12 }), act = dd.filter(a => a <= u).length;
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => {
          crew.slice(20, 26).forEach((p, i) => { const x = [120, 380, 640, 1280, 1540, 1800][i], v = u < dd[0] ? seg(u, .3 + i * .1, .7 + i * .1) : 0;
            K.character(E_person(p.seed, p.o), x, 1060, { time: t + i, scale: 1.0, turn: x < 960 ? .3 : -.3, flip: x > 960, expr: act === 3 && i < 2 ? 'angry' : 'happy', look: [x < 960 ? .7 : -.7, 0], pose: v > 0 ? { sh: [.2, lerp(.2, 2.9, v)], el: [.2, .1] } : undefined }); });
          K.character(tom, 960, 1060, { time: t, scale: 1.15, turn: 0, expr: act >= 4 ? 'cold' : 'warm', look: [Math.sin(t) * .5, .1], pose: act === 1 ? { sh: [1.3, 1.3], el: [.4, .4] } : act === 2 ? { sh: [.5, 1.4], el: [.4, .3] } : act === 3 ? { sh: [1.5, 1.5], el: [.2, .2] } : act >= 4 ? { sh: [.3, 2.2], el: [.2, .6] } : undefined });
          if (act === 1) for (let i = 0; i < 6; i++) K.ellipse(lerp(960, [120, 380, 640, 1280, 1540, 1800][i], seg(u, dd[0], dd[1])), 900 - Math.sin(seg(u, dd[0], dd[1]) * Math.PI) * 120, 24, 20, '#c8a870', { lift: 4 });
          if (act === 2) E.coinPile(960, 1000, 14, 18, '#d8b04a'); } });
        ['FOOD', 'PLUNDER', 'FIGHTS', 'THE VOICE OF THE CREW'].forEach((w, i) => S.label(w, 80 + i * 250, 106, seg(u, dd[i], dd[i] + .4) * (1 - seg(u, tr - .3, tr)), { size: 30 }));
        S.label('QUARTERMASTER', 70, 106, seg(u, .3, .8) * (1 - seg(u, dd[0] - .3, dd[0])), { size: 40 }); S.label('THE MOST TRUSTED JOB', 70, 106, seg(u, tr + .2, tr + .8), { size: 34 });
      } },
    // London ends the party: the King's proclamation of pardon
    { id: 'proclaim', at: 'And it comes just as London', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('And it comes just as London'), kg = R('King George has offered'), any = R('Any pirate who surrenders'), ev = R('Everything.');
        const cam = u < kg ? S.mv(u, kg, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 }) : S.mv(u - kg, D - kg, { x: 0, y: -40, z: 1.05 }, { x: 0, y: 80, z: 1.2 });
        if (u < kg) { E.nassau(cam, t, { pal: 'dusk', front: () => crew.slice(0, 10).forEach((p, i) => K.character(E_person(p.seed, p.o), 80 + i * 190, 1060 - Math.abs(Math.sin(t * 5 + i)) * 16, { time: t + i, scale: .95, turn: Math.sin(t * 2 + i) * .5, expr: 'grin', look: [0, -.3], pose: { sh: [1.6 + Math.sin(t * 5 + i) * .8, 1.6 - Math.sin(t * 5 + i) * .8], el: [.5, .5] } })) });
          const sh = seg(u, kg - 1.6, kg); if (sh > 0) S.fill(`rgba(20,14,10,${sh * .6})`); }
        else { S.fill('#2a1c14'); S.layer(cam, 1, () => { E.parchment(960, 40, 1000, 900, seg(u, kg, kg + 1.2), { title: 'BY THE KING', lines: [['A Proclamation for Suppressing of Pirates', 1, { y: 150, size: 32, kind: 'italic' }],
              ['to any pirate who surrenders to a Governor', seg(u, any, any + 1.5), { y: 300, size: 40 }], ['and swears to stop', seg(u, R('and swears to stop'), R('and swears to stop') + 1), { y: 380, size: 40 }], ['a free pardon for everything he has done', seg(u, R('will be forgiven'), R('will be forgiven') + 1.6), { y: 480, size: 40 }]] });
            E.seal(700, 780, 1.0, seg(u, kg + .6, kg + 1.2)); });
          S.stamp('EVERYTHING', 1200, 820, seg(u, ev, ev + .4), { rot: -.06, size: 64 }); }
        S.label('LONDON ENDS THE PARTY', 70, 106, seg(u, .4, 1.0) * (1 - seg(u, kg - .3, kg)));
      } },
    // Woodes Rogers: warships, commission; a pardon in one hand, a rope in the other
    { id: 'rogers', at: 'In July 1718, a former privateer', tr: 'wipe', draw(u, D, t) {
        const R = rel('In July 1718, a former privateer'), hand = R('He comes with the pardon');
        if (u < hand) { const cam = S.mv(u, hand, { x: 300, y: -60, z: 1.0 }, { x: -60, y: 0, z: 1.1 });
          E.nassau(cam, t, { ships: 4, harbour: () => { for (let i = 0; i < 3; i++) { const f = seg(u, .5 + i * .8, 7 + i * .8); E.ship(lerp(2500, 1400 - i * 380, ease(f)), 690 + i * 10, .45, t, { masts: 3, guns: 10, flag: 'navy', flagAt: 'stern', col: '#2a2a30', stripe: '#c8a040', roll: .01, seed: 80 + i }); } } });
          S.label('WOODES ROGERS  ·  GOVERNOR', 70, 106, seg(u, R('Woodes Rogers'), R('Woodes Rogers') + .6)); S.label('WARSHIPS', 70, 190, seg(u, R('with warships'), R('with warships') + .5), { size: 30 }); }
        else { const cam = S.mv(u - hand, D - hand, { x: 0, y: 40, z: 1.15 }, { x: 0, y: 0, z: 1.25 });
          E.nassau(cam, t, { ships: 3, front: () => { K.character(CAST.rogers, 960, 1080, { time: t, scale: 1.45, turn: 0, expr: 'cold', look: [0, 0], pose: { sh: [1.5, 1.5], el: [.3, .3] },
            hold: [() => { K.rect(-70, -45, 140, 90, '#eee0bc', { lift: 4, key: 'rscroll' }); E.seal(0, 24, .25, 1); }, () => { K.line([[0, 0], [10, 120], [-20, 180]], '#b8a070', 7); const c = C(); c.save(); c.strokeStyle = '#b8a070'; c.lineWidth = 7; c.beginPath(); c.ellipse(-20, 230, 40, 50, 0, 0, 7); c.stroke(); c.restore(); }] }); } });
          S.label('THE PARDON', 560, 880, seg(u, hand + .6, hand + 1.2), { size: 30, align: 'center' }); S.label('THE ROPE', 1360, 700, seg(u, R('and a rope'), R('and a rope') + .5), { size: 30, align: 'center', paper: '#e8c8b0' }); }
      } },
    // Nassau splits in two: hundreds take it, Hornigold hunts his friends; others sail off
    { id: 'split', at: 'Nassau splits in two', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.5)' }, draw(u, D, t) {
        const R = rel('Nassau splits in two'), hund = R('Hundreds of pirates take'), horn = R('Hornigold takes it'), oth = R('Others laugh');
        const cam = S.mv(u, D, { z: 1.0 }, { z: 1.06 }), k = ease(seg(u, .2, 1.6));
        S.fill('#2a1c14'); S.layer(cam, 1, () => { const c = C();
          for (const side of [-1, 1]) { c.save(); c.translate(side * k * 60, 0); c.rotate(side * k * .02); c.beginPath(); const xs = []; for (let y = -100; y <= 1200; y += 60) xs.push([960 + Math.sin(y * .03) * 30 + (y % 120 ? 14 : -14), y]);
            if (side < 0) { c.moveTo(-200, -100); xs.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(-200, 1200); } else { c.moveTo(2200, -100); xs.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(2200, 1200); } c.closePath(); c.clip();
            K.rect(-200, -100, 2400, 1300, side < 0 ? '#d8d0b8' : '#c8b89a', { lift: 0, shadow: 0, key: 'sp' + side });
            if (side < 0) { const kh = seg(u, hund, hund + 1.2); for (let i = 0; i < 12; i++) { const kk = clamp(kh * 12 - i); if (kk > 0) { c.save(); c.globalAlpha = kk; c.translate(120 + (i % 6) * 120, 820 + Math.floor(i / 6) * 90); c.scale(.42, .42); K.character(E_person(8200 + i, { kind: 'pirate' }), 0, 0, { time: t + i, expr: 'neutral', pose: { sh: [.2, 2.9], el: [.2, .1] } }); c.restore(); } }
              S.text('THE PARDON', 470, 180, { font: S.font(64), col: '#2a3a5a' }); if (u > horn) { c.save(); c.translate(470, 700); K.character(CAST.hornigold, 0, 0, { time: t, scale: 1.0, turn: .3, expr: 'cold', look: [1, 0] }); c.restore(); c.save(); c.translate(640, 400); K.line([[0, 0], [0, 150]], '#4a3424', 5); E.flag(0, 0, 110, t, 'navy'); c.restore(); S.label('HORNIGOLD: HUNTING HIS OLD FRIENDS', 470, 300, seg(u, horn + 1.2, horn + 1.8), { size: 24, align: 'center' }); } }
            else { S.text('NO', 1450, 180, { font: S.font(64), col: '#5a1a1a' }); if (u > oth) { const f = seg(u, oth, D); E.ship(lerp(1300, 1900, f), 700, .45, t, { masts: 1, flag: 'jolly', col: '#2a2420', roll: .02 }); S.label('LAUGHING IN ROGERS\'S FACE', 1450, 300, seg(u, oth + .2, oth + .8), { size: 24, align: 'center' }); } }
            c.restore(); } });
      } },
    // Blackbeard, North Carolina: the Navy catches him (no gore: a silhouette on a red sky)
    { id: 'teach', at: 'That November', tr: 'dip', grade: { vig: 'rgba(8,4,4,.65)' }, draw(u, D, t) {
        const R = rel('That November'), bb = R('Blackbeard.'), cut = R('They cut off his head');
        const cam = u < cut ? S.mv(u, cut, { x: -100, y: 0, z: 1.0 }, { x: 60, y: 0, z: 1.08 }) : S.mv(u - cut, D - cut, { x: 360, y: -60, z: 1.5 }, { x: 380, y: -60, z: 1.6 });
        S.sky('#2a1010', '#a8442a'); S.layer(cam, .7, () => { const c = C(); c.fillStyle = '#1a0c0a'; c.fillRect(-400, 720, 2800, 600); });
        S.layer(cam, 1, () => S.silhouette(() => { E.ship(1300, 780, .7, t, { masts: 1, flag: u < cut ? 'jolly' : null, roll: .01, col: '#000' }); if (u < cut) E.ship(600, 800, .6, t, { masts: 2, flag: 'navy', fire: [T('the Navy catches') + .3, T('the Navy catches') + 1.1], roll: .01 });
          if (u > cut) { const c = C(); c.save(); c.translate(1700, 640); K.ellipse(0, 0, 22, 26, '#000', { lift: 0, shadow: 0 }); c.restore(); } }, 'rgba(8,4,4,.95)'));
        S.label('NORTH CAROLINA  ·  NOVEMBER 1718', 70, 106, seg(u, .3, 1)); S.label('BLACKBEARD', 70, 190, seg(u, bb, bb + .4), { size: 40, paper: '#d8c8b0' });
      } },
    // Mary: "Take it, Tom."
    { id: 'mary', at: "Mary doesn't argue", tr: 'dip', draw(u, D, t) {
        const R = rel("Mary doesn't argue"), hold = R('She just holds Will'), q = R('"Take it, Tom."');
        const talk = S.talk(S.T("Mary doesn't argue") - .15 + u, '"Take it, Tom."');
        const cam = u < q ? S.mv(u, q, { x: 0, y: 40, z: 1.1 }, { x: -120, y: 0, z: 1.45 }) : S.mv(u - q, D - q, { x: -140, y: -20, z: 1.7 }, { x: -150, y: -20, z: 1.8 });
        E.tavern(cam, t, { drift: true, table: false, front: () => {
          K.character(mary, 760, 1060, { time: t, scale: 1.2, turn: .3, expr: u > q ? 'sad' : 'worried', talk, look: [1, 0], pose: { sh: [.3, .3], el: [-1.9, -1.9] } });
          E.baby(770, 800, .95, t, { sleep: true, rot: -.25 });
          K.character(tom, 1300, 1060, { time: t, scale: 1.2, turn: -.35, flip: true, expr: 'worried', look: [-1, 0] }); } });
        S.label("SHE DOESN'T ARGUE", 70, 106, seg(u, .3, .9) * (1 - seg(u, hold - .3, hold))); S.label('THREE WORDS', 70, 106, seg(u, R('and says three words'), R('and says three words') + .5) * (1 - seg(u, q - .3, q)));
      } },
    // the night: the doorway, the sleeping son, his hand gripping your finger
    { id: 'night', at: "That night you don't sleep", tr: 'dip', grade: { vig: 'rgba(4,6,14,.7)' }, draw(u, D, t) {
        const R = rel("That night you don't sleep"), hands = R("He has your father's hands");
        if (u < hands) { const cam = S.mv(u, hands, { x: 0, y: 40, z: 1.0 }, { x: 80, y: 60, z: 1.15 });
          S.sky('#0c1224', '#1c2a44'); S.layer(cam, .3, () => { const c = C(); const r = K.rng(8); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(255,255,240,${.3 + r() * .6})`; c.beginPath(); c.arc(r() * 1920, r() * 500, 1 + r() * 2, 0, 7); c.fill(); } K.ellipse(1600, 160, 50, 50, '#f4eedc', { lift: 0, shadow: 0 }); S.glow(1600, 160, 300, 'rgba(220,230,255,A)', .4, 'screen'); });
          S.layer(cam, 1, () => { K.rect(-200, -100, 900, 1300, '#4a4030', { lift: 4, key: 'dhouse' }); K.rect(420, 300, 280, 700, '#2a2018', { lift: 0, shadow: 0, key: 'ddoor' }); S.glow(560, 600, 400, 'rgba(255,190,110,A)', .35, 'screen');
            K.rect(-200, 960, 2400, 400, '#5a5a62', { lift: 0, shadow: 0, key: 'dsand' }); K.rect(440, 820, 200, 90, '#8a6a40', { lift: 4, key: 'crib' }); E.baby(540, 820, .55, t, { sleep: true });
            K.character(tom, 820, 1050, { time: t, scale: 1.15, turn: -.3, flip: true, expr: 'tired', look: [-1, .5], pose: { legs: 'sit', sh: [.3, .8], el: [1.2, 1.6] } });
            const br = .5 + .5 * Math.sin(t * 1.6); S.glow(540, 800, 80 + br * 20, 'rgba(255,220,170,A)', .25, 'screen'); });
          S.label('THE DRIFTWOOD HOUSE  ·  NIGHT', 70, 106, seg(u, .4, 1)); }
        else { const cam = S.mv(u - hands, D - hands, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.15 });
          S.fill('#1a1820'); S.layer(cam, 1, () => { S.glow(960, 540, 700, 'rgba(255,200,140,A)', .35, 'screen'); const g = seg(u, R('already gripping') - .5, R('already gripping') + .8);
            K.bigHand(lerp(760, 900, g), 560, 3.0, -.2, { pose: 'point', sleeve: '#6a3a1c', skin: tom.skin });
            const c = C(); c.save(); c.translate(1130, 560); const sq = 1 - .15 * g; c.scale(1.6, 1.6 * sq); K.bigHand(0, 0, 1, Math.PI - .1, { pose: g > .5 ? 'fist' : 'flat', skin: CAST.will.skin, sleeve: '#f2ecdc' }); c.restore(); });
          S.label("YOUR FATHER'S HANDS", 70, 106, seg(u, .3, .9)); S.label('SMALL AND SQUARE', 70, 190, seg(u, R('Small and square'), R('Small and square') + .5), { size: 28 }); }
      } },
    // the dream of another life: grey, mending boats, the boy beside you. Nobody would hang you.
    { id: 'dream', at: 'You could take the pardon', tr: 'dip', draw(u, D, t) {
        const R = rel('You could take the pardon'), stay = R('You could stay here'), grey = R('let this boy see you grey'), hang = R('Nobody would ever hang you'), cage = R('Nobody would ever put you in a cage'), hd = R('Head down. Hands on the rope. A long life.');
        const cam = S.mv(u, D, { x: -60, y: 40, z: 1.15 }, { x: 60, y: 20, z: 1.05 });
        E.nassau(cam, t, { pal: 'dawn', ships: 2, sun: true, front: () => { const kb = seg(u, stay, stay + 1.2);
          if (u < stay) K.character(tom, 960, 1060, { time: t, scale: 1.1, expr: 'worried', look: [0, -.2] });
          else { K.poly([[560, 1000], [1060, 1000], [980, 1080], [640, 1080]], '#7a5a3a', { lift: 6, key: 'dboat' }); K.line([[560, 1000], [1060, 1000]], '#5a4026', 6);
            E.ghost(kb, () => { K.character(u > grey ? greyTom : tom, 760, 1060, { time: t, scale: 1.05, turn: .3, expr: 'warm', look: [.8, .2], pose: { legs: 'kneel', sh: [1.3 + Math.sin(t * 4) * .2, 1.0], el: [.5, .8] } });
              K.character(u > grey ? boyWill : { ...boyWill, scale: .55 }, 1200, 1070, { time: t, scale: u > grey ? .95 : .9, turn: -.3, flip: true, expr: 'grin', look: [-.8, 0] }); }); } } });
        const c = C(); c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(255,230,190,.35)'; c.fillRect(0, 0, 1920, 1080); c.restore();
        const kc = seg(u, cage, cage + .5) * (1 - seg(u, hd - .3, hd)); if (kc > 0) { c.save(); c.globalAlpha = kc * .8; E.cage(1600, 300, .5, t, {}); c.restore(); K.line([[1500, 180], [1700, 460]], `rgba(140,30,20,${kc})`, 10); K.line([[1700, 180], [1500, 460]], `rgba(140,30,20,${kc})`, 10); }
        S.label('GREY', 70, 106, seg(u, grey, grey + .5) * (1 - seg(u, hang - .3, hang)), { size: 34 }); S.label('NO ROPE', 70, 106, seg(u, hang, hang + .5) * (1 - seg(u, cage - .3, cage)), { size: 34 });
        if (u > hd - .2) { const ph = ['Head down.', 'Hands on the rope.', 'A long life.']; ph.forEach((p, i) => S.text(p, 960, 240 + i * 100, { font: S.font(70, 'italic'), col: '#3a2a1c', alpha: seg(u, R(p === 'Head down.' ? 'Head down. Hands on the rope. A long life.' : p === 'Hands on the rope.' ? 'Hands on the rope. A long life.' : 'A long life.'), R(p === 'Head down.' ? 'Head down. Hands on the rope. A long life.' : p === 'Hands on the rope.' ? 'Hands on the rope. A long life.' : 'A long life.') + .5) })); }
      } },
    // it doesn't sound like cowardice. It sounds like love.
    { id: 'love', at: "For the first time, it doesn't", tr: 'dip', draw(u, D, t) {
        const R = rel("For the first time, it doesn't"), love = R('It sounds like love'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.12 });
        S.fill('#141822'); S.layer(cam, 1, () => { S.glow(960, 560, 700, 'rgba(255,200,150,A)', .25 + .2 * seg(u, love, love + 1), 'screen'); const c = C(); c.save(); c.translate(960, 560); c.scale(3.0, 3.0); K.head(tom, u > love ? K.EXPR.warm : K.EXPR.worried, { time: t, turn: -.15, look: [-.3, .3] }); c.restore(); });
        S.text('not cowardice', 960, 170, { font: S.font(56, 'italic'), col: '#8a8aa0', alpha: seg(u, .6, 1.2) * (1 - seg(u, love - .3, love)) }); if (u > love) { S.text('love', 960, 180, { font: S.font(110, 'script'), col: '#f0d8b0', alpha: seg(u, love + .2, love + .9) }); }
      } },
    // down to the beach: the Defiance at anchor in the moonlight
    { id: 'moon', at: 'Then you walk down to the beach', tr: 'dip', grade: { vig: 'rgba(4,6,14,.6)' }, draw(u, D, t) {
        const R = rel('Then you walk down to the beach'), cam = S.mv(u, D, { x: -300, y: 40, z: 1.0 }, { x: 160, y: -20, z: 1.15 });
        E.nassau(cam, t, { pal: 'night', ships: 0, harbour: () => { E.ship(1300, 680, .5, t, { masts: 1, flag: 'jolly', col: '#1a1614', name: 'DEFIANCE', furl: 1, roll: .012, lights: true }); const c = C(); c.save(); c.globalAlpha = .4; c.fillStyle = '#e8eef8'; for (let i = 0; i < 8; i++) c.fillRect(1250 + Math.sin(t * 2 + i) * 30, 740 + i * 14, 120 - i * 10, 3); c.restore(); },
          front: () => { const f = seg(u, .2, 4.5); K.character(tom, lerp(200, 760, f), 1060, { time: t, scale: 1.1, turn: .4, expr: 'tired', look: [1, -.2], pose: f < 1 ? walkPose(t, 4) : undefined }); } });
        S.label('THE DEFIANCE  ·  AT ANCHOR', 70, 106, seg(u, R('at the Defiance'), R('at the Defiance') + .6));
      } },
    // Price: shot off Hispaniola; his head in your lap. "Look after them."
    { id: 'price', at: 'Evan Price is dead', tr: 'dip', grade: { vig: 'rgba(20,10,4,.7)' }, draw(u, D, t) {
        const R = rel('Evan Price is dead'), lap = R('He died with his head'), q = R('"Look after them."');
        const talk = S.talk(S.T('Evan Price is dead') - .15 + u, '"Look after them."'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 80, y: 100, z: 1.45 });
        E.deck(cam, t, { pal: 'dusk', guns: false, props: false, mastX: 1700, roll: .005, front: () => {
          K.character(tom, 820, 1040, { time: t, scale: 1.2, turn: .25, expr: 'crying', look: [.4, .8], pose: { legs: 'kneel', sh: [.9, .7], el: [1.0, 1.2] } });
          const c = C(); c.save(); c.translate(1290, 930); c.rotate(-1.45); K.character(CAST.price, 0, 0, { time: t, scale: 1.2, expr: 'tired', talk, look: [0, -1], blink: u > q + 1.2 ? 1 : undefined }); c.restore(); } });
        S.fill('rgba(120,80,40,.18)');
        S.label('SHOT OFF HISPANIOLA', 70, 106, seg(u, R('shot in a boarding'), R('shot in a boarding') + .6) * (1 - seg(u, q - .3, q)));
        S.text('look after them', 960, 180, { font: S.font(70, 'italic'), col: '#f0e0c0', alpha: seg(u, q + .4, q + 1.2) });
      } },
    // Sam on that ship; Quamino on that ship — the pardon was written for Englishmen
    { id: 'faces', at: 'Sam Hatch, whose jaw', tr: 'dip', grade: { vig: 'rgba(4,6,14,.6)' }, draw(u, D, t) {
        const R = rel('Sam Hatch, whose jaw'), q = R('Quamino is on that ship'), eng = R('The pardon was written'), bs = R('who was bought and sold');
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.08 });
        E.nassau(cam, t, { pal: 'night', ships: 0, harbour: () => E.ship(1300, 680, .5, t, { masts: 1, flag: 'jolly', col: '#1a1614', furl: 1, roll: .012, lights: true }) });
        S.layer(cam, 1, () => { const c = C(); const ks = seg(u, .2, 1) * (1 - seg(u, q - .4, q)); if (ks > 0) { c.save(); c.globalAlpha = ks * .85; c.translate(560, 480); c.scale(2.0, 2.0); K.head(CAST.sam, K.EXPR.neutral, { time: t, turn: .2 }); c.restore(); }
          const kq = seg(u, q, q + .8); if (kq > 0) { c.save(); c.globalAlpha = kq * .9; c.translate(560, 480); c.scale(2.0, 2.0); K.head(CAST.quamino, u > bs ? K.EXPR.cold : K.EXPR.neutral, { time: t, turn: .2 }); c.restore(); }
          if (u > eng) { const kp = seg(u, eng, eng + .8); c.save(); c.globalAlpha = kp; c.translate(1400, 300); c.rotate(.05); K.rect(-220, -140, 440, 280, '#eee0bc', { lift: 8, key: 'pardsh' }); S.text('PARDON', 0, -70, { font: S.font(40), col: '#3a2010' }); S.text('for Englishmen', 0, 0, { font: S.font(34, 'italic'), col: '#3a2010' }); S.text('…and a man who was bought and sold?', 0, 70, { font: S.font(22, 'italic'), col: '#7a1c14', alpha: seg(u, bs - .4, bs + .4) }); c.restore(); } });
        S.label('SAM HATCH', 70, 106, seg(u, .2, .8) * (1 - seg(u, q - .4, q)), { size: 36 }); S.label('QUAMINO', 70, 106, seg(u, q + .2, q + .8), { size: 36 });
      } },
    // fifty names on a barrel; no home; the only place that treated them like men; they wait in the tavern
    { id: 'fifty', at: 'Fifty men who signed', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('Fifty men who signed'), vot = R('Who voted for you'), home = R('Some of them have no home'), only = R('That ship is the only place'), wait = R("They're waiting in the tavern"), without = R("And if you take the pardon");
        if (u < wait) { const cam = S.mv(u, wait, { x: 0, y: -40, z: 1.05 }, { x: 0, y: 60, z: 1.2 });
          S.fill('#3a2414'); S.layer(cam, 1, () => { E.parchment(960, 40, 1100, 960, 1, { title: 'ARTICLES OF THE DEFIANCE', titleSize: 40 });
            const names = ['Evan Price', 'Thomas Cole', 'Q', 'Saml. Hatch', 'J. Rowe', 'W. Tapp', 'X', 'Dd. Jones', 'X', 'R. Moss', 'Kofi', 'X', 'Jn. Pell', 'X', 'Geo. Kemp', 'X', 'Cudjoe', 'Wm. Fry', 'X', 'Ab. Lee', 'X', 'Js. Hart', 'Kwaku', 'X', 'Hy. Dunn', 'X', 'Ed. Bass', 'X', 'Th. Nye', 'X'];
            const more = ['Jo. Finch', 'X', 'Ol. Wade', 'Yaw', 'X', 'Pt. Grey', 'X', 'Mat. Cox', 'Ned Ash', 'X', 'Tim Ray', 'X', 'Kwame', 'Lu. Bell', 'X', 'Hal Sime', 'X', 'Dan Rook', 'Sy. Moor', 'X'], all = names.concat(more);
            const kn = seg(u, .2, vot + 1); for (let i = 0; i < 50; i++) { const k = clamp(kn * 50 - i); if (k <= 0) continue; const col = i % 5, row = Math.floor(i / 5); E.inkWrite(all[i], 620 + col * 170, 180 + row * 74, k, 30 + (i === 1 ? 8 : 0), i === 1 ? '#7a1c14' : '#2a1a10'); } });
          S.label('50 NAMES', 70, 106, seg(u, .3, .9) * (1 - seg(u, vot - .3, vot)), { size: 40 }); S.label('WHO VOTED FOR YOU', 70, 106, seg(u, vot, vot + .5) * (1 - seg(u, home - .3, home)), { size: 34 });
          S.label('NO HOME TO GO BACK TO', 70, 106, seg(u, home, home + .5) * (1 - seg(u, only - .3, only)), { size: 34 }); S.label('THE ONLY PLACE THAT TREATED THEM LIKE MEN', 960, 1010, seg(u, only, only + .6), { align: 'center', size: 28 }); }
        else { const cam = S.mv(u - wait, D - wait, { x: -60, y: 40, z: 1.05 }, { x: 60, y: 20, z: 1.15 });
          E.tavern(cam, t, { drift: true, table: false, front: () => { crew.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed, p.o), p.x, p.y, { time: t + i * .4, scale: sc, turn: Math.sin(i) * .3, expr: ['tired', 'worried', 'neutral'][i % 3], look: [Math.sin(i * 2) * .3, .1], pose: i % 4 === 0 ? sitP : undefined }); });
            const k = seg(u, without, without + 1.2); if (k > 0) S.fill(`rgba(20,16,12,${k * .35})`); } });
          S.label('WAITING FOR THEIR QUARTERMASTER', 70, 106, seg(u, .2, .8) * (1 - seg(u, without - .3, without)), { size: 30 });
          S.label('…OR THEY WON\'T SAIL AT ALL', 960, 1000, seg(u, R("or they won't sail at all"), R("or they won't sail at all") + .5), { align: 'center', size: 30 }); }
      } },
    // the sand until the stars go out; twice you stand, twice you stop
    { id: 'stars', at: 'You sit on the sand', tr: 'dip', draw(u, D, t) {
        const R = rel('You sit on the sand'), tw = R('Twice you stand up'), stop = R('Twice you stop'), dawn = seg(u, 0, D + 2);
        const cam = S.mv(u, D, { x: 0, y: 20, z: 1.05 }, { x: 0, y: 0, z: 1.0 });
        const sky = [lerp(12, 110, dawn), lerp(18, 90, dawn), lerp(36, 110, dawn)].map(Math.round);
        S.sky(`rgb(${sky})`, `rgb(${[lerp(28, 230, dawn), lerp(42, 170, dawn), lerp(68, 130, dawn)].map(Math.round)})`);
        S.layer(cam, .2, () => { const c = C(), r = K.rng(12); for (let i = 0; i < 140; i++) { const a = (.3 + r() * .7) * (1 - dawn * 1.2), sx = r() * 1920, sy = r() * 600; if (a > 0) { c.fillStyle = `rgba(255,255,240,${a})`; c.beginPath(); c.arc(sx, sy, 1 + r() * 2, 0, 7); c.fill(); } } });
        S.layer(cam, .6, () => { const c = C(); c.fillStyle = `rgb(${[lerp(20, 60, dawn), lerp(30, 110, dawn), lerp(50, 130, dawn)].map(Math.round)})`; c.fillRect(-400, 640, 2800, 300); E.ship(1400, 700, .4, t, { masts: 1, flag: 'jolly', col: '#1a1614', furl: 1, roll: .01 }); });
        S.layer(cam, 1, () => { K.rect(-400, 900, 2800, 400, `rgb(${[lerp(60, 200, dawn), lerp(60, 180, dawn), lerp(70, 140, dawn)].map(Math.round)})`, { lift: 0, shadow: 0, key: 'ssand' });
          const up = t0 => { const a = seg(u, t0, t0 + .8), b = seg(u, t0 + 1.4, t0 + 2.2); return a - b; }, s = Math.max(up(tw), up(tw + 1.4 > stop ? stop : tw + 1.4) * 0, up(stop - .2));
          K.character(tom, 760, s > .3 ? 1060 : 1120, { time: t, scale: 1.15, turn: s > .3 ? -.3 : .3, flip: s > .3, expr: s > .3 ? 'worried' : 'tired', look: s > .3 ? [-1, 0] : [1, -.2], pose: s > .3 ? undefined : { legs: 'sit', sh: [.9, .9], el: [1.6, 1.6] } });
          S.silhouette(() => { K.rect(-300, 500, 500, 420, '#000', { lift: 0, shadow: 0, key: 'shouse' }); K.poly([[-320, 500], [-50, 400], [220, 500]], '#000', { lift: 0, shadow: 0, key: 'shroof2' }); }, `rgba(20,16,20,${.9 - dawn * .3})`); });
        S.label('UNTIL THE STARS GO OUT', 70, 106, seg(u, .4, 1) * (1 - seg(u, tw - .3, tw))); S.label('TWICE YOU STAND UP', 70, 106, seg(u, tw, tw + .5) * (1 - seg(u, stop - .3, stop))); S.label('TWICE YOU STOP', 70, 106, seg(u, stop, stop + .5));
      } },
    // sunrise: into the tavern; fifty men fall silent; they look at you like you once looked at Price
    { id: 'enter', at: 'At sunrise, you walk into the tavern', tr: 'dip', draw(u, D, t) {
        const R = rel('At sunrise, you walk into the tavern'), sil = R('Fifty men fall silent'), look = R('Nobody pushes'), way = R('the way you once looked');
        const cam = u < way ? S.mv(u, way, { x: -300, y: 40, z: 1.1 }, { x: 60, y: 20, z: 1.05 }) : S.mv(u - way, D - way, { x: 60, y: -20, z: 1.4 }, { x: 80, y: -30, z: 1.5 });
        E.tavern(cam, t, { drift: true, table: false, front: () => { const f = seg(u, .2, 3);
          crew.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500, quiet = u > sil; K.character(E_person(p.seed, p.o), p.x + 200, p.y, { time: t + i * .4, scale: sc, turn: quiet ? -.35 : Math.sin(i) * .4, flip: quiet, expr: quiet ? 'neutral' : ['grin', 'shout', 'happy'][i % 3], talk: quiet ? 0 : Math.abs(Math.sin(t * 7 + i)) * .5, look: quiet ? [-1, 0] : [Math.sin(i) * .5, 0] }); });
          K.character(tom, lerp(-200, 300, f), 1080, { time: t, scale: 1.2, turn: .4, expr: 'cold', look: [1, 0], pose: f < 1 ? walkPose(t, 4) : undefined }); } });
        if (u > way) { const k = seg(u, way, way + .8) * (1 - seg(u, D - .8, D)); E.ghost(k * .4, () => K.character(CAST.price, 1500, 1200, { time: t, scale: 1.8, turn: -.35, flip: true, expr: 'neutral', look: [-1, 0] })); }
        S.label('SUNRISE', 70, 106, seg(u, .2, .8) * (1 - seg(u, sil - .3, sil))); S.label('50 MEN FALL SILENT', 70, 106, seg(u, sil + .3, sil + .9) * (1 - seg(u, way - .3, way)), { size: 34 });
      } },
    // the speech I: up onto the table
    { id: 'speech1', at: 'You climb up onto a table', tr: 'wipe', draw(u, D, t) {
        const R = rel('You climb up onto a table'), q = R('"My father kept'), talk = talkAny(S.T('You climb up onto a table') - .15 + u, ['"My father kept his head down for thirty years,"']);
        const up = seg(u, .3, 1.6), cam = S.mv(u, D, { x: 0, y: 160, z: 1.05 }, { x: 0, y: -40, z: 1.25 });
        E.tavern(cam, t, { drift: true, table: false, front: () => { K.rect(700, 880, 520, 30, '#6a5a40', { lift: 8, key: 'sptab' }); K.rect(730, 910, 24, 150, '#4a3a28', { lift: 3, key: 'sptl' }); K.rect(1166, 910, 24, 150, '#4a3a28', { lift: 3, key: 'sptr' });
          K.character(tom, 960, lerp(1080, 880, ease(up)), { time: t, scale: 1.25, turn: 0, expr: u > q ? 'cold' : 'neutral', talk, look: [0, -.1], pose: up < 1 ? { legs: 'walk', phase: up * 6, sh: [.6, 1.4], el: [.4, .4] } : undefined });
          crew.slice(20, 30).forEach((p, i) => { if (i === 4 || i === 5) return; K.character(E_person(p.seed, p.o), 40 + i * 205, 1140, { time: t + i, scale: 1.1, turn: i < 5 ? .3 : -.3, flip: i >= 5, expr: 'neutral', look: [i < 5 ? .5 : -.5, -.9] }); }); } });
      } },
    // the speech II: eleven shillings (the jar)
    { id: 'jar', at: '"He hauled the rope', tr: 'dip', grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        const R = rel('"He hauled the rope'), el = R('eleven shillings.'), talk = talkAny(S.T('"He hauled the rope') - .15 + u, ['"He hauled the rope, he never looked a captain in the eye, and when he died, they sent my mother eleven shillings.']);
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.25 });
        E.room(cam, t, { jar: 11, front: () => { const c = C(); c.save(); c.translate(1500, 620); c.scale(1.6, 1.6); K.head(tom, K.EXPR.cold, { time: t, talk, turn: -.2 }); c.restore();
          E.ghost(.55, () => K.character(CAST.father, 560, 1120, { time: t, scale: 1.4, turn: .25, expr: 'tired', look: [.3, .9], headTilt: .25, pose: { sh: [2.2, 2.0], el: [.3, .3] } })); } });
        S.label('HEAD DOWN  ·  30 YEARS', 70, 106, seg(u, .3, .9)); S.label('11 SHILLINGS', 70, 190, seg(u, el, el + .5), { size: 36, paper: '#e8c8b0' });
      } },
    // the speech III: an old sail to be buried in
    { id: 'shroud', at: "That's what the world thinks", tr: 'dip', grade: { vig: 'rgba(14,16,22,.6)' }, draw(u, D, t) {
        const R = rel("That's what the world thinks"), sail = R('and a piece of old sail'), talk = talkAny(S.T("That's what the world thinks") - .15 + u, ["That's what the world thinks a sailor is worth. Eleven shillings, and a piece of old sail to be buried in."]);
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 80, y: 40, z: 1.1 });
        E.sky(cam, t, 'grey', { seed: 81 }); E.seaBack(cam, t, 'grey', 620);
        S.layer(cam, 1, () => { if (u > sail - .5) { const k = seg(u, sail, sail + 2.5); const c = C(); c.save(); c.translate(960, lerp(700, 1100, k * k)); c.rotate(.1 + k * .4); c.globalAlpha = 1 - seg(u, D - 1, D); K.blob([[-140, -40], [140, -46], [160, 0], [140, 42], [-140, 40], [-160, 0]], '#d8ccb0', { lift: 6 }); K.line([[-100, -40], [-100, 40]], '#8a7a5a', 3); K.line([[0, -46], [0, 44]], '#8a7a5a', 3); K.line([[100, -44], [100, 40]], '#8a7a5a', 3); c.restore(); }
        });
        E.seaFront(cam, t, 'grey', 900, 1, { amp: 5 });
        S.layer(cam, 1.2, () => { K.rect(-300, 960, 1400, 200, '#3a3430', { lift: 8, key: 'shrail' }); K.rect(-300, 940, 1400, 26, '#2a2420', { lift: 4, key: 'shrail2' });
          if (u < sail) { const c = C(); c.save(); c.translate(760, 930); c.rotate(-.05); K.rect(-260, -10, 520, 20, '#6a5a48', { lift: 4, key: 'plank' }); K.blob([[-220, -14], [200, -20], [230, -60], [200, -100], [-220, -96], [-250, -56]], '#d8ccb0', { lift: 6 }); [-120, 0, 120].forEach(x => K.line([[x, -16], [x, -98]], '#8a7a5a', 3)); c.restore(); } });
        S.label('WHAT A SAILOR IS WORTH', 70, 106, seg(u, .3, .9)); S.label('A PIECE OF OLD SAIL', 1850, 980, seg(u, sail, sail + .5), { align: 'right', size: 32 });
      } },
    // the speech IV: on this ship we're worth more; I won't scratch mine out
    { id: 'speech2', at: "On this ship, we decided", tr: 'dip', draw(u, D, t) {
        const R = rel("On this ship, we decided"), sg = R('Every one of you signed'), scr = R("And I'm not going to scratch");
        const talk = talkAny(S.T("On this ship, we decided") - .15 + u, ["On this ship, we decided we're worth more.", 'Every one of you signed his name on that paper. So did I.', 'And I\'m not going to scratch mine out."']);
        const cam = S.mv(u, D, { x: 0, y: -60, z: 1.2 }, { x: 0, y: -120, z: 1.35 });
        E.tavern(cam, t, { drift: true, table: false, front: () => { K.rect(700, 880, 520, 30, '#6a5a40', { lift: 8, key: 'sptab' });
          K.character(tom, 960, 880, { time: t, scale: 1.25, turn: 0, expr: u > scr ? 'cold' : 'angry', talk, look: [Math.sin(t * .8) * .6, 0], pose: u > sg && u < scr ? { sh: [.3, 2.0], el: [.2, 1.0] } : u > scr ? { sh: [.4, .4], el: [1.7, 1.7] } : { sh: [.3, 1.6], el: [.2, .3] } }); } });
        if (u > sg) { const k = seg(u, sg, sg + .6) * (1 - seg(u, D - .5, D)); const c = C(); c.save(); c.globalAlpha = k; c.translate(1560, 360); c.rotate(.06); K.rect(-200, -160, 400, 320, '#eee0bc', { lift: 8, key: 'sp2art' }); S.text('ARTICLES', 0, -100, { font: S.font(34), col: '#3a2010' }); for (let i = 0; i < 12; i++) E.inkWrite(['Thomas Cole', 'Q', 'X', 'Saml. Hatch'][i % 4], -110 + (i % 3) * 110, -30 + Math.floor(i / 3) * 44, 1, 22, i === 0 ? '#7a1c14' : '#2a1a10'); c.restore(); }
        S.label("WE'RE WORTH MORE", 70, 106, seg(u, .4, 1) * (1 - seg(u, sg - .3, sg)), { size: 36 });
      } },
    // you look at Quamino, at Sam, at the empty place by the door
    { id: 'look', at: 'You look at Quamino', tr: 'wipe', draw(u, D, t) {
        const R = rel('You look at Quamino'), sm = R('At Sam.'), emp = R('At the empty place');
        const cam = u < sm ? S.mv(u, sm, { x: -300, y: 0, z: 1.5 }, { x: -320, y: 0, z: 1.6 }) : u < emp ? S.mv(u - sm, emp - sm, { x: 0, y: 0, z: 1.5 }, { x: 20, y: 0, z: 1.6 }) : S.mv(u - emp, D - emp, { x: 520, y: -20, z: 1.5 }, { x: 540, y: -20, z: 1.6 });
        E.tavern(cam, t, { drift: true, table: false, front: () => {
          K.character(CAST.quamino, 480, 1060, { time: t, scale: 1.15, turn: .2, expr: 'neutral', look: [.3, -.3] }); K.character(CAST.sam, 960, 1060, { time: t, scale: 1.15, turn: 0, expr: 'neutral', look: [0, -.3] });
          K.rect(1660, 380, 280, 700, '#2a1c12', { lift: 2, key: 'ldoor' }); S.glow(1800, 700, 380, 'rgba(255,230,180,A)', .45, 'screen'); if (u > emp + .6) E.ghost(.25 * seg(u, emp + .6, emp + 1.8), () => K.character(CAST.price, 1790, 1080, { time: t, scale: 1.25, turn: -.2, flip: true, expr: 'warm', look: [-.6, 0] })); } });
        S.label('QUAMINO', 70, 106, seg(u, .2, .6) * (1 - seg(u, sm - .3, sm)), { size: 34 }); S.label('SAM', 70, 106, seg(u, sm + .1, sm + .5) * (1 - seg(u, emp - .3, emp)), { size: 34 }); S.label('WHERE PRICE USED TO STAND', 70, 106, seg(u, emp + .3, emp + .9), { size: 30 });
      } },
    // the speech V: "Heads up, lads!" — every head comes up
    { id: 'headsup', at: '"I won\'t keep my head down', tr: 'dip', draw(u, D, t) {
        const R = rel('"I won\'t keep my head down'), hu = R('Heads up, lads!');
        const talk = talkAny(S.T('"I won\'t keep my head down') - .15 + u, ['"I won\'t keep my head down. Not any more. Not while one of you is still sailing.', 'Heads up, lads!"']);
        const cam = u < hu ? S.mv(u, hu, { x: 0, y: -20, z: 1.5 }, { x: 0, y: -80, z: 1.9 }) : S.mv(u - hu, D - hu, { x: 0, y: 40, z: 1.0 }, { x: 0, y: 20, z: 1.04 });
        E.tavern(cam, t, { drift: true, table: false, front: () => { const k = seg(u, hu + .1, hu + .6);
          crew.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed, p.o), p.x, p.y + 40, { time: t + i * .4, scale: sc, turn: Math.sin(i) * .3, expr: k > 0 ? (i % 3 ? 'grin' : 'shout') : 'neutral', headTilt: lerp(.25, -.08, k), look: [Math.sin(i * 2) * .2, lerp(.9, -.8, k)] }); });
          K.rect(700, 880, 520, 30, '#6a5a40', { lift: 8, key: 'sptab' });
          K.character(tom, 960, 880, { time: t, scale: 1.25, turn: 0, expr: u > hu ? 'shout' : 'angry', talk, look: [0, -.2], headTilt: u > hu ? -.12 : 0, pose: u > hu ? { sh: [.3, 2.9], el: [.2, .1] } : { sh: [.3, 1.4], el: [.2, 1.6] }, hold: u > hu ? [null, () => K.rect(-16, -50, 32, 50, '#8a8a7a', { lift: 3, key: 'hucup' })] : null }); } });
        S.label('NOT ANY MORE', 70, 106, seg(u, R('Not any more'), R('Not any more') + .4) * (1 - seg(u, hu - .3, hu)), { size: 34 });
      } },
    // nothing. Then Sam's cup. Then Quamino. Then fifty cups like a drumbeat.
    { id: 'cups', at: 'For a moment, nothing', tr: 'flash', draw(u, D, t) {
        const R = rel('For a moment, nothing'), sam = R('Then Sam Hatch bangs'), q = R('Then Quamino.'), all = R('Then all of them');
        const shake = bangAt(t, 2) * 10, cam0 = u < sam ? S.mv(u, sam, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.06 }) : u < all ? S.mv(u - sam, all - sam, { x: 0, y: 100, z: 1.5 }, { x: 0, y: 100, z: 1.6 }) : S.mv(u - all, D - all, { x: 0, y: 40, z: 1.1 }, { x: 0, y: 0, z: 1.0 });
        const cam = { ...cam0, x: cam0.x + Math.sin(t * 60) * shake, y: cam0.y + Math.cos(t * 47) * shake };
        E.tavern(cam, t, { drift: true, table: false, front: () => {
          const people = [[CAST.sam, 700, 0], [CAST.quamino, 1220, 1], ...crew.slice(0, 7).map((p, i) => [E_person(p.seed, p.o), [100, 340, 470, 1460, 1700, 1900, -80][i], 2])];
          people.forEach(([ch, x, who], i) => { const b = bangAt(t, who === 0 ? 0 : who === 1 ? 1 : 2) * (who === 2 && u < all ? 0 : 1) * (who === 1 && u < q ? 0 : 1);
            K.character(ch, x, 1040, { time: t + i, scale: 1.1, turn: x < 960 ? .25 : -.25, flip: x > 960, expr: u > all ? 'grin' : u > sam ? 'cold' : 'neutral', look: [x < 960 ? .5 : -.5, .3], pose: { sh: [.4, lerp(1.5, .9, b)], el: [.3, lerp(.9, .3, b)] } }); });
          K.rect(-300, 880, 2520, 34, '#6a5a40', { lift: 8, key: 'ctab' }); K.rect(-300, 914, 2520, 300, '#4a3a28', { lift: 4, key: 'ctab2' });
          people.forEach(([ch, x, who], i) => { const b = bangAt(t, who === 0 ? 0 : who === 1 ? 1 : 2) * (who === 2 && u < all ? 0 : 1) * (who === 1 && u < q ? 0 : 1);
            const cx = x + (x < 960 ? 110 : -110), cy = lerp(760, 880, b); const c0 = C(); c0.save(); c0.strokeStyle = '#6a6a5e'; c0.lineWidth = 9; c0.beginPath(); c0.arc(cx + 34, cy - 36, 18, -1.4, 1.4); c0.stroke(); c0.restore(); K.rect(cx - 34, cy - 74, 68, 74, '#9a9a8a', { lift: 3, key: 'cup' + i }); K.rect(cx - 34, cy - 74, 68, 10, '#b8b8a8', { lift: 0, shadow: 0, key: 'cupr' + i }); if (b > .85) { const c = C(); c.save(); c.strokeStyle = 'rgba(240,230,210,.7)'; c.lineWidth = 3; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(cx - 40 + j * 26, cy + 6); c.lineTo(cx - 50 + j * 34, cy + 24); c.stroke(); } c.restore(); } }); } });
        S.label('NOTHING', 70, 106, seg(u, .3, .8) * (1 - seg(u, sam - .3, sam)), { size: 34 });
        S.label('50 CUPS', 70, 106, seg(u, all + .4, all + 1), { size: 40 });
      } },
    // the vote: fifty hands; not one against
    { id: 'vote', at: 'The Defiance votes.', tr: 'flash', draw(u, D, t) {
        const R = rel('The Defiance votes.'), h = R('Fifty hands go up'), no = R('Not one against'), cam = S.mv(u, D, { x: 0, y: 60, z: 1.15 }, { x: 0, y: -20, z: 1.0 });
        E.tavern(cam, t, { drift: true, table: false, front: () => { crew.forEach((p, i) => { const v = seg(u, h - .3 + (i % 10) * .05, h + .3 + (i % 10) * .05), sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed, p.o), p.x + 40, p.y, { time: t + i * .4, scale: sc, turn: Math.sin(i) * .3, expr: 'grin', look: [0, -.4], pose: { sh: [lerp(.2, 2.85 + Math.sin(i) * .08, v), .2], el: [lerp(.2, .15, v), .2] } }); });
          K.character(tom, 960, 1100, { time: t, scale: 1.2, expr: u > no ? 'warm' : 'neutral', look: [0, -.2] }); } });
        const n = Math.round(50 * seg(u, h - .3, h + 1.2)); if (u > h - .3) { S.text(`${n} : 0`, 960, 230, { font: S.font(140), col: '#f4e8c8', alpha: seg(u, h - .3, h) }); S.label('FOR  ·  AGAINST', 960, 330, seg(u, h, h + .5), { size: 26, align: 'center' }); }
        S.label('NOT ONE AGAINST', 960, 1000, seg(u, no, no + .5), { size: 36, align: 'center' });
      } },
    // noon: anchor up, the flag climbs, fifty men cheer; the Governor's warships across the bay
    { id: 'sail', at: 'At noon, the Defiance weighs anchor', tr: 'wipe', draw(u, D, t) {
        const R = rel('At noon, the Defiance weighs anchor'), fl = R('The black flag climbs'), ch = R('and fifty men cheer'), war = R("on the Governor's warships");
        const cam = u < war ? S.mv(u, war, { x: 200, y: -80, z: 1.3 }, { x: 0, y: -40, z: 1.1 }) : S.mv(u - war, D - war, { x: 0, y: -40, z: 1.1 }, { x: -260, y: 0, z: 1.0 });
        E.nassau(cam, t, { ships: 2, harbour: () => { for (let i = 0; i < 3; i++) E.ship(-300 + i * 300, 700 + i * 8, .34, t, { masts: 3, guns: 10, flag: 'navy', flagAt: 'stern', col: '#2a2a30', stripe: '#c8a040', furl: .8, roll: .006, seed: 90 + i });
            const f = seg(u, .5, D); E.ship(lerp(1200, 1500, f), 700, .62, t, { masts: 1, flag: 'jolly', flagDrop: lerp(300, 0, ease(seg(u, fl, fl + 2.5))), col: '#2a2420', name: 'DEFIANCE', furl: lerp(1, 0, seg(u, 0, fl)), roll: .02, deckCrew: hh => { for (let i = 0; i < 12; i++) { const c = C(); c.save(); c.translate(-520 + i * 90, -hh - 20 - Math.abs(Math.sin(t * 7 + i)) * 14); S.silhouette(() => { K.ellipse(0, -70, 20, 22, '#000', { lift: 0, shadow: 0 }); K.rect(-16, -50, 32, 50, '#000', { lift: 0, shadow: 0, key: 'dc' + i }); K.line([[10, -40], [26, -100 - Math.sin(t * 9 + i) * 10]], '#000', 8); }, 'rgba(30,22,18,.95)'); c.restore(); } }, seed: 7 }); } });
        if (u > ch) { const k = seg(u, ch, ch + .5) * (1 - seg(u, D - 1, D)); for (let i = 0; i < 6; i++) S.text('!', 1100 + i * 90 + Math.sin(t * 9 + i) * 10, 420 - Math.abs(Math.sin(t * 6 + i)) * 30, { font: S.font(60), col: '#f4e8c8', alpha: k * .8 }); }
        S.label('NOON', 70, 106, seg(u, .2, .7) * (1 - seg(u, fl - .3, fl)), { size: 34 }); S.label("THE GOVERNOR'S WARSHIPS", 70, 106, seg(u, war, war + .5), { size: 30 });
      } },
    // Mary with Will on the beach: she doesn't wave — then lifts his small hand and waves it for him
    { id: 'wave', at: 'On the beach, Mary stands', tr: 'wipe', draw(u, D, t) {
        const R = rel('On the beach, Mary stands'), no = R("She doesn't wave."), lift = R("she lifts the boy's small hand");
        const cam = u < lift ? S.mv(u, lift, { x: 0, y: 40, z: 1.1 }, { x: 0, y: 60, z: 1.35 }) : S.mv(u - lift, D - lift, { x: 0, y: 60, z: 1.6 }, { x: 0, y: 70, z: 1.75 });
        E.nassau(cam, t, { ships: 0, harbour: () => E.ship(lerp(1300, 1900, seg(u, 0, D)), 680, .3, t, { masts: 1, flag: 'jolly', col: '#2a2420', roll: .02 }), front: () => {
          K.character(mary, 960, 1070, { time: t, scale: 1.25, turn: .05, expr: u > lift ? 'crying' : 'sad', look: [.6, -.2], pose: { sh: [.3, .3], el: [-1.9, -1.9] } });
          const wv = u > lift ? seg(u, lift + .3, lift + .8) : 0; E.baby(965, 830, 1.05, t, { hand: wv > 0 ? .6 + .4 * Math.sin(t * 5) * wv : 0, look: [.8, -.5] }); } });
        S.label("SHE DOESN'T WAVE", 70, 106, seg(u, no + .2, no + .7) * (1 - seg(u, lift - .5, lift)), { size: 32 });
      } },
    // you wave back until the beach is gone; the last time
    { id: 'gone', at: 'You wave back', tr: 'dip', draw(u, D, t) {
        const R = rel('You wave back'), last = R("That's the last time"), cam = S.mv(u, D, { x: 0, y: 0, z: 1.2 }, { x: 0, y: 0, z: 1.0 });
        E.sky(cam, t, 'carib', { seed: 85 }); E.seaBack(cam, t, 'carib', 600);
        S.layer(cam, .4, () => { const k = seg(u, 0, D); K.poly([[200, 610], [700, 600 - 30 * (1 - k)], [1300, 604], [1700, 612], [1700, 640], [200, 640]], '#e0cc98', { lift: 2, key: 'gbeach' }); E.palm(700, 612, .2 * (1 - k * .6), t, 2); E.palm(1100, 612, .16 * (1 - k * .6), t, 5); });
        E.seaFront(cam, t, 'carib', 800, 1, { amp: 6 });
        S.layer(cam, 1, () => { K.rect(-400, 860, 2720, 400, '#3a2a1c', { lift: 8, key: 'gstern' }); K.rect(-400, 846, 2720, 22, '#2a1c12', { lift: 4, key: 'gsrail' });
          K.character(tom, 1400, 1180, { time: t, scale: 1.45, turn: -.6, flip: true, expr: 'sad', look: [-1, -.1], pose: { sh: [.3, 2.7 + Math.sin(t * 5) * .25 * (1 - seg(u, last - .5, last))], el: [.2, .4] } }); });
        S.label('THE LAST TIME', 70, 106, seg(u, last + .4, last + 1.0), { size: 34 });
      } },
  ];
})();
