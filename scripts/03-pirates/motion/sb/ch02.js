// CHAPTER II — THE SHIP'S BOY (1708)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const crew = E.rows(1200, 1, 6, 1000, { x0: 80, dx: 330, kinds: ['sailor'] });
  const bundle = () => { K.ellipse(0, 50, 34, 28, '#b8a888', { lift: 4 }); K.line([[0, 20], [0, 0]], '#6a5a3a', 4); };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'II', title: "The Ship's Boy", year: '1708', place: 'the Hannah', rank: 'Boy', oldRank: 'Mudlark', history: [['1705', 'Wapping', 'Mudlark']], sub: 'Age twelve  ·  Ship\'s boy', remark: 'name not asked' });
      } },
    // what the river drops / what the river takes
    { id: 'riddle', at: 'A scavenger takes', tr: 'wipe', draw(u, D, t) {
        const R = rel('A scavenger takes'), tk = R("A ship's boy is what"), cam = S.mv(u, D, { x: -60, y: 0, z: 1.05 }, { x: 80, y: -40, z: 1.18 });
        E.thames(cam, t, { tide: lerp(.1, .9, seg(u, tk, D)), stairsX: 240, front: () => {
          E.ghost(1 - seg(u, tk - .4, tk + .3), () => K.character(CAST.tom9, 960, 1040, { time: t, scale: 1.2, turn: .2, expr: 'neutral', pose: { legs: 'kneel', sh: [1.1 + Math.sin(t * 5) * .2, .9], el: [.6, .8] }, look: [0, .6] }));
          E.ghost(seg(u, tk - .2, tk + .5), () => K.character(CAST.tom12, 960, 1030, { time: t, scale: 1.2, turn: .4, expr: 'worried', look: [1, -.5], hold: [null, bundle] })); } });
        S.label('WHAT THE RIVER DROPS', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, tk - .4, tk)));
        S.label('WHAT THE RIVER TAKES', 70, 106, seg(u, tk, tk + .7));
      } },
    // 1708: the ship comes back without him
    { id: 'return', at: 'In 1708', tr: 'wipe', draw(u, D, t) {
        const R = rel('In 1708'), cam = S.mv(u, D, { x: -200, y: -60, z: 1.0 }, { x: -60, y: -20, z: 1.1 });
        E.thames(cam, t, { tide: .6, stairsX: 240, ships: false, barge: () => E.ship(lerp(1900, 1250, ease(seg(u, 0, D))), 700, .7, t, { masts: 3, furl: seg(u, 1, 4), flag: 'union', flagAt: 'stern', flagW: 120, col: '#4a3424' }),
          front: () => { K.character(CAST.mother, 520, 1050, { time: t, scale: 1.05, expr: u > R('without him') ? 'sad' : 'worried', turn: .4, look: [1, .2] }); K.character(CAST.tom12, 690, 1050, { time: t, scale: 1.05, expr: u > R('without him') ? 'sad' : 'neutral', turn: .4, look: [1, .2] }); } });
        S.label('FROM JAMAICA  ·  1708', 70, 106, seg(u, .3, 1.2));
        S.label('WITHOUT HIM', 1850, 980, seg(u, R('without him'), R('without him') + .6), { align: 'right', size: 40 });
      } },
    // the sea chest
    { id: 'chest', at: 'The captain sends your mother', tr: 'wipe', draw(u, D, t) {
        const R = rel('The captain sends your mother'), cam = S.mv(u, D, { x: -80, y: 20, z: 1.05 }, { x: 60, y: 60, z: 1.25 });
        E.room(cam, t, { front: () => { E.chest(960, 1000, 1.2, seg(u, 1.2, 2.6), { name: 'W. COLE', inside: () => { K.rect(-150, -150, 140, 40, '#2c3040', { lift: 3, key: 'jkt' }); K.rect(0, -150, 140, 30, '#6a2a22', { lift: 3, key: 'cap' }); } });
          K.character(CAST.mother, 600, 1040, { time: t, scale: 1.3, expr: 'sad', turn: .4, look: [.6, .7], pose: { legs: 'kneel', sh: [.9, .7], el: [.6, .6] } });
          K.character(CAST.tom12, 1380, 1040, { time: t, scale: 1.3, expr: 'sad', turn: -.3, flip: true, look: [-.6, .6] }); } });
        S.label('HIS SEA CHEST', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, R('and his wages') - .3, R('and his wages'))));
        S.label('AND HIS WAGES', 70, 106, seg(u, R('and his wages'), R('and his wages') + .6));
      } },
    // the account: thirty years, fourteen months, deductions → eleven shillings
    { id: 'bill', at: 'Thirty years at sea', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        const R = rel('Thirty years at sea'), tot = R('your mother gets');
        const cam = S.mv(u, D, { x: 0, y: -60, z: 1.0 }, { x: 0, y: 120, z: 1.12 });
        E.bill(cam, t, u, [['Thirty years at sea', '', R('Thirty years')], ['Voyage: 14 months', '£ 21  0s', R('Fourteen months'), R('After the deductions') + .3],
          ['for his food', '£ 9  2s', R('for his food')], ['for his bedding', '£ 3  10s', R('for his bedding')], ['for the doctor', '£ 4  4s', R('for the doctor')], ['for the sailcloth', '£ 3  13s', R('for the cloth')]],
          { total: ['11 shillings', tot] });
      } },
    // she holds them; "Head down. Hands on the rope."; the jar
    { id: 'coins', at: 'She holds them', tr: 'wipe', draw(u, D, t) {
        const R = rel('She holds them'), q = R('"Head down,"'), jar = R('Then she puts the coins');
        const talk = S.talk(S.T('She holds them') - .15 + u, '"Head down," she says quietly. "Hands on the rope."');
        const cam = u < q ? S.mv(u, q, { z: 1.6, x: 260, y: 200 }, { z: 1.5, x: 220, y: 160 }) : u < jar ? S.mv(u - q, jar - q, { z: 1.5, x: 220, y: 160 }, { z: 1.25, x: -120, y: -20 }) : S.mv(u - jar, D - jar, { z: 1.25, x: -120, y: -20 }, { z: 1.4, x: 400, y: 40 });
        const inJar = Math.floor(11 * seg(u, jar + .4, D - .5));
        E.room(cam, t, { jar: inJar, front: () => {
          K.character(CAST.mother, 900, 1150, { time: t, scale: 1.5, expr: 'tired', talk, turn: .25, look: u < q ? [.2, .9] : [.1, .2], pose: { sh: [.6, 1.2], el: [1.3, .9] } });
          if (inJar < 11) { const c = C(); c.save(); c.translate(1180, 760); for (let i = inJar; i < 11; i++) E.coin(-40 + (i % 4) * 26, (Math.floor(i / 4)) * 16 - 20, 18, '#b8bcc0', i); c.restore(); } } });
        S.label('11 SHILLINGS', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, q - .3, q)));
      } },
    // a month later: the Hannah at the quay
    { id: 'hannah', at: 'A month later', tr: 'wipe', draw(u, D, t) {
        const R = rel('A month later'), cam = S.mv(u, D, { x: -200, y: -80, z: 1.0 }, { x: 180, y: 0, z: 1.12 });
        E.sky(cam, t, 'thames', { seed: 5 }); E.seaBack(cam, t, 'thames', 640);
        S.layer(cam, .8, () => { E.ship(1100, 800, 1.0, t, { masts: 3, name: 'HANNAH', flag: 'union', col: '#5a3a24', furl: .6, roll: .01 });
          K.poly([[-600, 840], [700, 840], [700, 1400], [-600, 1400]], '#6a5a44', { lift: 8, key: 'quay' }); E.barrel(200, 860, .9); E.coil(420, 870, .9);
          const f = clamp((u - 1) / 5); K.poly([[560, 820], [820, 700], [830, 716], [570, 840]], '#7a5a3a', { lift: 4, key: 'plankg' });
          K.character(CAST.tom12, lerp(300, 760, f), lerp(850, 720, clamp((f - .55) / .45)), { time: t, scale: .95, turn: .35, expr: 'worried', pose: f < 1 ? walkPose(t, 5) : undefined, hold: [null, bundle] }); });
        E.seaFront(cam, t, 'thames', 900, 1, { amp: 5 });
        S.label('THE HANNAH  ·  FOR BARBADOS', 70, 106, seg(u, R('A merchant ship'), R('A merchant ship') + .8));
        S.label('OUT: CLOTH, NAILS  ·  HOME: SUGAR, RUM', 1850, 980, seg(u, R('with cloth'), R('with cloth') + .8), { align: 'right', size: 28 });
        S.label('AGE 12', 1850, 160, seg(u, R("You're twelve"), R("You're twelve") + .5), { align: 'right', size: 40 });
      } },
    // the ship's book: he writes "boy"
    { id: 'book', at: "In the ship's book", tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel("In the ship's book"), boy = R('He writes');
        const cam = u < boy ? S.mv(u, boy, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 140, z: 1.15 }) : S.mv(u - boy, D - boy, { x: 0, y: 140, z: 1.15 }, { x: 180, y: 300, z: 1.6 });
        E.book(cam, t, [['Josiah Pike', 'Master'], ['Saml. Webb', 'Mate'], ['Jn. Harris', 'Able'], ['Wm. Tapp', 'Sailmaker'], ['Rd. Moss', 'Able'], ['Geo. Kemp', 'Cook'], ['', 'boy', seg(u, boy + .3, boy + 1.2)]],
          { title: "The Hannah  ·  A List of the Ship's Company", after: () => { if (u < boy + 1.3) E.quill(lerp(900, 1180, seg(u, boy + .3, boy + 1.2)), 540, .9); } });
        S.label("HE DOESN'T ASK YOUR NAME", 70, 1000, seg(u, R("he doesn't ask"), R("he doesn't ask") + .8) * (1 - seg(u, boy - .2, boy)));
      } },
    // chores on deck
    { id: 'chores', at: 'At sea, the boy does everything', tr: 'wipe', draw(u, D, t) {
        const R = rel('At sea, the boy does everything'), a = R('You scrub'), b = R('You carry'), c2 = R('You empty');
        const cam = S.mv(u, D, { x: -200, y: 40, z: 1.05 }, { x: 200, y: 20, z: 1.12 });
        E.deck(cam, t, { front: () => {
          crew.slice(0, 3).forEach((p, i) => K.character(E_person(p.seed, p.o), [180, 1500, 1780][i], 1060, { time: t + i, scale: 1.05, turn: (i - 1) * .4, expr: 'neutral', look: [.8 - i * .6, .2] }));
          const pose = u < b ? { legs: 'kneel', sh: [1.3 + Math.sin(t * 7) * .3, 1.0], el: [.4, .8] } : walkPose(t, 5);
          const x = u < b ? 900 + Math.sin(t * 3.5) * 60 : u < c2 ? lerp(500, 1300, seg(u, b, c2)) : lerp(1300, 700, seg(u, c2, D));
          K.character(CAST.tom12, x, 1050, { time: t, scale: 1.1, turn: u < c2 ? .4 : -.4, flip: u > c2, expr: 'tired', pose, hold: u > b ? [null, u < c2 ? () => K.ellipse(0, 40, 40, 30, '#3a3430', { lift: 4 }) : () => K.rect(-24, 10, 48, 60, '#6a5a3a', { lift: 4, key: 'bkt' })] : null });
          if (u < b) { C().save(); C().globalAlpha = .5; K.ellipse(900, 1060, 160, 18, '#d8ceb0', { shadow: 0, texture: false }); C().restore(); } } });
        [['SCRUB THE DECKS', a], ['CARRY THE FOOD', b], ['EMPTY THE BUCKETS', c2]].forEach(([w, at], i) => S.label(w, 80, 110 + i * 86, seg(u, at, at + .6), { size: 30 }));
      } },
    // salt beef like buttons, biscuit with worms; eat in the dark
    { id: 'food', at: 'The food is salt beef', tr: 'wipe', draw(u, D, t) {
        const R = rel('The food is salt beef'), dark = R('You learn to eat in the dark');
        const cam = S.mv(u, D, { z: 1.0 }, { z: 1.18, x: 40 });
        S.fill('#3a2c20'); S.layer(cam, 1, () => { const c = C(); K.ellipse(960, 640, 620, 300, '#8a7a5a', { lift: 10 }); K.ellipse(960, 630, 560, 250, '#9a8a68', { lift: 0, shadow: 0 });
          K.poly([[560, 560], [860, 520], [900, 700], [600, 740]], '#7a3a2a', { lift: 8, key: 'beef' }); for (let i = 0; i < 4; i++) K.line([[600, 600 + i * 30], [870, 570 + i * 30]], 'rgba(230,200,170,.5)', 3);
          const kb = seg(u, R('into buttons'), R('into buttons') + 1); for (let i = 0; i < 4; i++) if (kb > i / 4) { K.ellipse(620 + i * 70, 800, 24, 24, '#6a2a1c', { lift: 4 }); for (const d of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) K.ellipse(620 + i * 70 + d[0], 800 + d[1], 3, 3, '#2a1410', { lift: 0, shadow: 0, texture: false }); }
          K.ellipse(1260, 620, 170, 150, '#c8a870', { lift: 8 }); for (let i = 0; i < 16; i++) K.ellipse(1180 + (i % 4) * 50, 540 + Math.floor(i / 4) * 50, 6, 6, '#8a6a3a', { lift: 0, shadow: 0, texture: false });
          const kw = seg(u, R('small white worms'), R('small white worms') + .8); for (let i = 0; i < 4; i++) if (kw > i / 4) { c.save(); c.translate(1200 + i * 40, 580 + (i % 2) * 70 + Math.sin(t * 4 + i) * 4); c.rotate(Math.sin(t * 3 + i) * .4); K.limb(-14, 0, 14, 0, 9, '#f4efe0', { lift: 2 }); c.restore(); } });
        const kd = seg(u, dark, dark + 1.2); if (kd > 0) { S.fill(`rgba(8,6,4,${.9 * kd})`); if (kd > .6) { const c = C(); for (const ex of [860, 1060]) { c.fillStyle = '#f4efe0'; c.beginPath(); c.ellipse(ex, 520, 20, 12, 0, 0, 7); c.fill(); c.fillStyle = '#1a1410'; c.beginPath(); c.arc(ex + 4, 522, 6, 0, 7); c.fill(); } } }
        S.label('SALT BEEF', 560, 420, seg(u, .3, 1.0) * (1 - kd), { size: 30 }); S.label('BISCUIT', 1160, 420, seg(u, R('and biscuit'), R('and biscuit') + .6) * (1 - kd), { size: 30 });
      } },
    // the ropes: every one has a name
    { id: 'ropes', at: 'You learn the ropes', tr: 'wipe', draw(u, D, t) {
        const R = rel('You learn the ropes'), storm = R('in a storm'), cam = S.mv(u, D, { x: 0, y: -160, z: 1.0 }, { x: 60, y: -80, z: 1.12 });
        E.deck(cam, t, { pal: u > storm ? 'storm' : 'atlantic', roll: u > storm ? .06 : .02, guns: false, props: false, mastX: 960, front: () => {
          const names = ['HALYARD', 'SHEET', 'BRACE', 'BUNTLINE', 'CLEWLINE', 'LIFT', 'DOWNHAUL', 'REEF TACKLE', 'BOWLINE', 'TACK', 'GASKET', 'PAINTER'];
          const kn = seg(u, R('There are hundreds'), R('each one has a name') + 1.6);
          names.forEach((n, i) => { if (kn * names.length < i) return; const a = (i / names.length) * Math.PI * 2, x = 960 + Math.cos(a) * 600, y = 360 + Math.sin(a) * 300; K.line([[960, 360 + (i - 6) * 20], [x, y]], 'rgba(50,34,20,.7)', 3); S.label(n, x, y, 1, { size: 22, align: 'center', rot: (i % 3 - 1) * .05 }); });
          K.character(CAST.tom12, 760, 1060, { time: t, scale: 1.1, turn: .3, expr: u > storm ? 'scared' : 'worried', look: [.4, -1], pose: { sh: [.3, 2.8], el: [.2, .2] } }); } });
        const kf = u > storm + .2 && u < storm + .5 ? 1 - Math.abs(u - storm - .35) / .15 : 0; if (kf > 0) S.fill(`rgba(255,255,240,${kf * .8})`);
        S.label('MEN DIE', 1850, 980, seg(u, R('men die'), R('men die') + .5), { align: 'right', size: 44, paper: '#e8c8b0' });
      } },
    // up the rigging, a hundred feet above a rolling deck
    { id: 'climb', at: 'You learn to climb', tr: 'wipe', draw(u, D, t) {
        const R = rel('You learn to climb'), sick = R('The first time'), second = R('The second time');
        const roll = Math.sin(t * .9) * .12;
        S.sky('#86aac4', '#e2e6dc');
        S.layer({ x: 0, y: 0, z: 1, r: roll }, 1, () => { const c = C(); // deck far below, seen from above
          c.fillStyle = '#4a7892'; c.fillRect(-600, -600, 3200, 2400); for (let k = 0; k < 30; k++) { c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 3; c.beginPath(); for (let x = -600; x < 2600; x += 40) c.lineTo(x, -400 + k * 70 + Math.sin(x * .01 + t + k) * 8); c.stroke(); }
          K.poly([[760, 1400], [700, 500], [960, 260], [1220, 500], [1160, 1400]], '#a8865a', { lift: 12, key: 'deckTop' }); c.save(); c.strokeStyle = 'rgba(60,40,20,.35)'; c.lineWidth = 3; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(740 + k * 60, 1400); c.lineTo(930 + k * 10, 300); c.stroke(); } c.restore();
          for (let i = 0; i < 6; i++) { const p = crew[i % crew.length]; c.save(); c.translate(820 + (i % 3) * 110, 620 + Math.floor(i / 3) * 260); c.scale(.32, .32); K.head(E_person(p.seed, p.o), K.EXPR.neutral, { time: t, look: [0, -1] }); c.restore(); }
          if (u > sick && u < second) { c.save(); c.translate(960, 760); c.scale(.42, .42); K.head(E_person(1207, { kind: 'sailor' }), K.EXPR.furious, { time: t, look: [0, -1] }); c.restore(); S.label('THE SAILMAKER', 1040, 700, seg(u, sick + .6, sick + 1.2), { size: 26 }); } });
        // the shrouds in front, Tom climbing
        const c = C(); c.save(); c.strokeStyle = '#2a1c10'; c.lineWidth = 9; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(500 + k * 140, -40); c.lineTo(760 + k * 110, 1120); c.stroke(); } c.lineWidth = 5; for (let j = 0; j < 10; j++) { c.beginPath(); c.moveTo(520 + j * 26, j * 120); c.lineTo(960 + j * 50, j * 120); c.stroke(); } c.restore();
        const cy = lerp(900, 420, seg(u, .3, D)) + Math.sin(t * 6) * 10;
        K.character(CAST.tom12, 800 + (cy - 420) * .2, cy + 300, { time: t, scale: 1.3, turn: .4, headTilt: .2, expr: u > sick && u < second ? 'shocked' : u > second ? 'grin' : 'scared', look: [.2, 1], pose: { sh: [2.7 + Math.sin(t * 6) * .2, 2.5 - Math.sin(t * 6) * .2], el: [.3, .3], legs: 'walk', phase: t * 3 } });
        S.label('100 FEET', 70, 106, seg(u, R('a hundred feet'), R('a hundred feet') + .6) * (1 - seg(u, sick - .3, sick)));
        S.label('THE SECOND TIME: NOBODY NOTICES', 1850, 980, seg(u, second, second + .8), { align: 'right', size: 28 });
      } },
    // the captain is a king
    { id: 'pike', at: "You also learn who's in charge", tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel("You also learn who's in charge"), king = R('a captain is a king'), pw = [R('cut your food'), R('stop your pay'), R('tied to the mast'), R('flogged with')], why = R('Nobody on land');
        const cam = u < king ? S.mv(u, king, { x: 0, y: 160, z: 1.2 }, { x: 0, y: 0, z: 1.0 }) : S.mv(u - king, D - king, { x: 0, y: 0, z: 1.0 }, { x: -140, y: -40, z: 1.15 });
        E.deck(cam, t, { guns: false, props: false, mastX: 1560, mid: () => { // a throne of barrels and crates
            for (let i = 0; i < 3; i++) E.barrel(800 + i * 110, 900, 1.0, { col: '#6a4a2a' }); K.rect(800, 420, 320, 400, '#7a1f1f', { lift: 8, key: 'thr' }); K.rect(790, 410, 340, 26, '#5a1414', { lift: 4, key: 'thr2' }); K.poly([[820, 420], [860, 330], [910, 380], [960, 300], [1010, 380], [1060, 330], [1100, 420]], '#c9a44a', { lift: 6, key: 'crown' }); },
          front: () => { K.character(CAST.pike, 960, 900, { time: t, scale: 1.15, expr: u > why ? 'cold' : 'smug', turn: .1, pose: { legs: 'sit', sh: [.4, .5], el: [.5, .4] } });
            if (u > pw[3]) { const c = C(); c.save(); c.translate(1400, 560); c.rotate(Math.sin(t * 2) * .05); K.rect(-10, 0, 20, 120, '#5a3a22', { lift: 4, key: 'catH' }); for (let k = 0; k < 9; k++) K.line([[0, 120], [-50 + k * 12, 300 + (k % 3) * 20]], '#3a2a1c', 3); c.restore(); } } });
        S.label('NAME: JOSIAH PIKE', 70, 106, seg(u, R('Josiah Pike'), R('Josiah Pike') + .6) * (1 - seg(u, king - .3, king)));
        S.label('A KING', 70, 106, seg(u, king + .3, king + .9));
        ['CUT YOUR FOOD', 'STOP YOUR PAY', 'TIE YOU TO THE MAST', "THE CAT-O'-NINE-TAILS"].forEach((w, i) => S.label(w, 80, 240 + i * 86, seg(u, pw[i], pw[i] + .5), { size: 30, paper: i === 3 ? '#e8c8b0' : undefined }));
        S.label('NOBODY ON LAND WILL EVER ASK WHY', 960, 1000, seg(u, why, why + .8), { align: 'center', size: 30 });
      } },
    // Harris: too slow; thirty-six lashes (only shadows, and Tom's face)
    { id: 'harris', at: 'On the way home', tr: 'wipe', draw(u, D, t) {
        const R = rel('On the way home'), flog = R('Pike has him flogged'), down = R("Harris doesn't complain");
        const cam = u < flog ? S.mv(u, flog, { x: -100, y: 20, z: 1.05 }, { x: 60, y: 0, z: 1.12 }) : { x: 0, y: 0, z: 1 };
        if (u < flog) { E.deck(cam, t, { guns: false, mastX: 1100, front: () => { const c = C();
            K.line([[120, 900], [1100, 200]], '#b8a070', 8);
            K.character(CAST.harris, 520, 1060, { time: t, scale: 1.15, turn: .4, expr: 'tired', pose: { sh: [2.2 + Math.sin(t * 2) * .1, 2.0], el: [.3, .3], lean: .12 } });
            K.character(CAST.pike, 1500, 1060, { time: t, scale: 1.15, turn: -.4, flip: true, expr: 'angry', pose: { sh: [.1, 1.6], el: [.2, .1] } }); } }); }
        else { // the mast in silhouette against a red-grey sky, Tom's face watching
          S.sky('#4a3a38', '#8a6a5a'); S.layer({ z: 1 }, 1, () => { K.rect(1250, -100, 90, 1300, '#1a120c', { lift: 0, shadow: 0, key: 'smast' }); const hit = (u * 1.4) % 1; S.silhouette(() => { K.character(CAST.harris, 1295, 1060, { time: t, scale: 1.2, turn: 0, pose: { sh: [2.9, 2.9], el: [0, 0] } }); K.character(CAST.sam, 1660, 1080, { time: t, scale: 1.2, flip: true, pose: { sh: [.2, lerp(2.8, .6, Math.min(1, hit * 3))], el: [.1, .1] } }); }, 'rgba(14,8,6,.92)');
            const c = C(); c.save(); c.translate(560, 560); c.scale(2.5, 2.5); K.head(CAST.tom12, u > down ? K.EXPR.sad : K.EXPR.scared, { time: t, turn: .45, look: [1, -.1], blink: (u * 1.4) % 1 < .08 ? 1 : 0 }); c.restore(); });
          const n = Math.min(36, Math.floor(seg(u, R('Thirty-six lashes') - .2, down - .3) * 36)); if (n > 0) S.text(String(n), 1560, 240, { font: S.font(160), col: '#f2e6cc', alpha: .9 }); }
        S.label('TOO SLOW', 70, 106, seg(u, R('too slow'), R('too slow') + .6) * (1 - seg(u, flog - .3, flog)));
        S.label('HARRIS KEEPS HIS HEAD DOWN', 960, 1000, seg(u, R('Harris keeps'), R('Harris keeps') + .8), { align: 'center', size: 30 });
      } },
    // four days later: over the side
    { id: 'burial', at: 'Four days later', tr: 'dip', grade: { vig: 'rgba(14,16,22,.6)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 80, y: 60, z: 1.1 });
        E.sky(cam, t, 'dusk', { seed: 14 }); E.seaBack(cam, t, 'dusk', 640);
        S.layer(cam, 1, () => { E.ship(700, 820, 1.1, t, { masts: 3, col: '#3a2a1e', furl: .3, roll: .008, guns: 0 });
          const k = seg(u, 1.2, 3.2), c = C(); c.save(); c.translate(lerp(1020, 1160, k), lerp(600, 880, k * k)); c.rotate(lerp(.1, 1.2, k)); if (k < 1) K.blob([[-80, -24], [80, -28], [92, 0], [80, 26], [-80, 24], [-92, 0]], '#d8ccb0', { lift: 5 }); c.restore();
          if (u > 3.2) { const s2 = seg(u, 3.2, 4.4); c.save(); c.globalAlpha = 1 - s2; for (let i = 0; i < 7; i++) K.ellipse(1160 + (i - 3) * 20 * s2 * 3, 860 - Math.sin(i / 6 * Math.PI) * 90 * s2, 10, 16, '#e8eef0', { lift: 2 }); c.restore(); } });
        E.seaFront(cam, t, 'dusk', 880, 1);
        S.label('SEWN INTO HIS HAMMOCK', 70, 106, seg(u, .6, 1.4));
      } },
    // the ship's book: "Died."
    { id: 'died', at: "In the ship's book, the clerk writes", tr: 'wipe', grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        const R = rel("In the ship's book, the clerk writes"), d = R('"Died."'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.2 }, { x: 260, y: -40, z: 1.5 });
        E.book(cam, t, [['Josiah Pike', 'Master'], ['Saml. Webb', 'Mate'], ['Jn. Harris', 'Able', 1, ['Died.', seg(u, d - .1, d + .7)]], ['Wm. Tapp', 'Sailmaker'], ['Rd. Moss', 'Able'], ['Geo. Kemp', 'Cook'], ['', 'boy']], { title: "The Hannah  ·  A List of the Ship's Company" });
        S.label('D = DIED', 1850, 980, seg(u, d + .4, d + 1.0), { align: 'right', size: 30 });
      } },
  ];
})();
