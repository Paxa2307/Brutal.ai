// CHAPTER X — THE HUNT (1721)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom24, ned = CAST.ned25, sitP = { legs: 'sit', sh: [.3, .5], el: [-1.2, -1.3] };
  const young = E.rows(10100, 2, 9, 1060, { x0: -40, dx: 230, dy: 60, kinds: ['pirate'] });
  const swift = (x, y, sc, t, o = {}) => E.ship(x, y, sc, t, { masts: 3, guns: 20, col: '#1c1e26', stripe: '#c8a040', flag: 'navy', flagAt: 'stern', name: 'SWIFT', roll: .01, seed: 66, ...o });
  const fortune = (x, y, sc, t, o = {}) => E.ship(x, y, sc, t, { masts: 3, guns: 15, col: '#5a3a24', stripe: '#c8a040', flag: 'jolly', name: 'FORTUNE', roll: .015, seed: 30, ...o });
  const merchant = i => ({ ...E.diplomat(10200 + i, ['#3a2a4a', '#2a3a2a', '#4a2a1a'][i % 3]) });
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'X', title: 'The Hunt', year: '1721', place: 'the Fortune', rank: 'Captain', oldRank: 'Captain', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate'], ['1717', 'Nassau', 'Gunner'], ['1718', 'the Defiance', 'Quartermaster'], ['1720', 'the Fortune', 'Captain']], sub: 'Age twenty-five  ·  Hunted', remark: 'wanted' });
      } },
    // a captain hunts ships; a famous captain gets hunted back (through someone else's spyglass)
    { id: 'glass', at: 'A captain hunts ships', tr: 'wipe', draw(u, D, t) {
        const R = rel('A captain hunts ships'), back = R('A famous captain gets hunted');
        if (u < back) { const cam = S.mv(u, back, { x: 0, y: 40, z: 1.2 }, { x: 60, y: 40, z: 1.3 });
          E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1760, front: () => K.character(tom, 760, 1060, { time: t, scale: 1.2, turn: .4, expr: 'sly', look: [1, -.1], pose: { sh: [1.6, 1.5], el: [.3, .6] }, hold: [null, () => { K.rect(-10, -120, 20, 130, '#8a6a3a', { lift: 4, key: 'sg' }); K.rect(-14, -130, 28, 20, '#c9a44a', { lift: 4, key: 'sgb' }); }] }) });
          S.label('THE HUNTER', 70, 106, seg(u, .2, .8)); }
        else { const cam = S.mv(u - back, D - back, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.2 }); E.sky(cam, t, 'carib', { seed: 101 }); E.seaBack(cam, t, 'carib', 600); S.layer(cam, .8, () => fortune(960, 790, .55, t)); E.seaFront(cam, t, 'carib', 940, 1, { amp: 5 });
          const c = C(), k = ease(seg(u, back, back + .8)), r = lerp(1400, 420, k); c.save(); c.fillStyle = '#0c0a08'; c.beginPath(); c.rect(0, 0, 1920, 1080); c.moveTo(960 + Math.sin(t * 1.3) * 20 + r, 560 + Math.cos(t) * 14); c.arc(960 + Math.sin(t * 1.3) * 20, 560 + Math.cos(t) * 14, r, 0, 7, true); c.fill('evenodd'); c.strokeStyle = 'rgba(200,170,110,.5)'; c.lineWidth = 10; c.beginPath(); c.arc(960 + Math.sin(t * 1.3) * 20, 560 + Math.cos(t) * 14, r, 0, 7); c.stroke(); c.restore();
          S.label('THE HUNTED', 70, 106, seg(u, back + .6, back + 1.2), { paper: '#e8c8b0' }); }
      } },
    // London is tired: merchants lose fortunes, insurance soars, sailors join faster than they hang
    { id: 'london', at: 'London is tired of pirates', tr: 'wipe', draw(u, D, t) {
        const R = rel('London is tired of pirates'), m = R('Merchants are losing'), ins = R('Insurance is soaring'), sail = R('Sailors are joining');
        const cam = S.mv(u, D, { x: 0, y: 20, z: 1.05 }, { x: 0, y: -20, z: 1.0 });
        if (u < ins) { E.hall(cam, t, { banner: 'LLOYD\'S', front: () => { for (let i = 0; i < 4; i++) K.character(merchant(i), 360 + i * 400, 1060, { time: t + i, scale: 1.15, turn: i < 2 ? .3 : -.3, flip: i >= 2, expr: ['furious', 'angry', 'shout', 'worried'][i], talk: Math.abs(Math.sin(t * 7 + i)) * .5, look: [i < 2 ? .6 : -.6, 0], pose: i % 2 ? { sh: [.3, 2.2 + Math.sin(t * 4) * .3], el: [.2, .8] } : undefined });
            if (u > m) { const k = seg(u, m, ins); for (let i = 0; i < 10; i++) { const y = ((t * 300 + i * 97) % 700) + 200; E.coin(300 + i * 150, y, 22, '#d8b04a', t * 3 + i); } } } });
          S.label('LONDON', 70, 106, seg(u, .2, .6)); S.label('MERCHANTS LOSING FORTUNES', 70, 190, seg(u, m, m + .5), { size: 30 }); }
        else if (u < sail) { S.fill('#e6d6b0'); S.layer(cam, 1, () => { const c = C(), k = seg(u, ins, sail - .3); c.save(); c.strokeStyle = '#3a2a1c'; c.lineWidth = 4; c.beginPath(); c.moveTo(300, 250); c.lineTo(300, 900); c.lineTo(1650, 900); c.stroke();
            c.strokeStyle = '#a8241c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); const N = 40; for (let i = 0; i <= N * k; i++) { const x = 300 + i * 1300 / N, y = 860 - Math.pow(i / N, 2.2) * 560 + Math.sin(i * 1.7) * 12; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore(); });
          S.text('INSURANCE', 960, 170, { font: S.font(80), col: '#3a2010', alpha: seg(u, ins, ins + .4) }); S.label('1716', 300, 960, 1, { size: 22, align: 'center' }); S.label('1721', 1600, 960, 1, { size: 22, align: 'center' }); }
        else { E.wapping(cam, t, { front: () => { for (let i = 0; i < 9; i++) { const x = ((i * 240 + t * 160) % 2200) - 200; K.character(E_person(10300 + i, { kind: 'sailor' }), x, 1060, { time: t + i, scale: 1.0, turn: .4, expr: 'grin', look: [1, 0], pose: walkPose(t, 6, i) }); } } });
          S.layer({ x: 0, y: 0, z: 1 }, 1, () => { const c = C(); c.save(); c.translate(1700, 300); K.line([[0, 0], [0, 240]], '#4a3424', 6); E.flag(0, 0, 160, t, 'jolly'); c.restore(); });
          S.label('JOINING THE PIRATES', 70, 106, seg(u, sail, sail + .5), { size: 32 }); S.label('FASTER THAN THE NAVY CAN HANG THEM', 70, 190, seg(u, R('faster than the Navy'), R('faster than the Navy') + .5), { size: 28 }); }
      } },
    // Parliament: the harder law; no jury; trade with a pirate, hang as one; real warships after real names
    { id: 'law', at: 'So Parliament makes the laws harder', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('So Parliament makes the laws harder'), jury = R('Pirates have been tried without a jury'), now = R('Now anyone who even trades'), navy = R('And the Navy starts sending'), yours = R('Yours is one of them');
        if (u < navy) { const cam = S.mv(u, navy, { x: 0, y: -60, z: 1.0 }, { x: 0, y: 60, z: 1.15 }); S.fill('#2a1c14');
          S.layer(cam, 1, () => { E.parchment(960, 40, 1000, 900, seg(u, .1, 1.2), { title: 'AN ACT', titleSize: 60, lines: [['for the more effectual Suppression of Piracy  ·  1721', 1, { y: 150, size: 30, kind: 'italic' }],
              ['Trial without jury, in the colonies', seg(u, jury, jury + 1.5), { y: 300, size: 38 }], ['Whoever trades with a pirate', seg(u, now, now + 1.2), { y: 420, size: 38 }], ['shall hang as a pirate', seg(u, R('can be hanged as one'), R('can be hanged as one') + 1), { y: 490, size: 44, col: '#7a1c14' }]] }); E.seal(1250, 800, 1.0, seg(u, .8, 1.4)); });
          S.stamp('NO JURY', 1500, 380, seg(u, R('without a jury'), R('without a jury') + .4), { rot: .08, size: 48 }); S.label('PARLIAMENT', 70, 106, seg(u, .2, .8)); }
        else if (u < yours) { const cam = S.mv(u - navy, yours - navy, { x: -200, y: 0, z: 1.0 }, { x: 100, y: 0, z: 1.08 }); E.sky(cam, t, 'grey', { seed: 102 }); E.seaBack(cam, t, 'grey', 600);
          S.layer(cam, .8, () => { for (let i = 0; i < 3; i++) swift(lerp(-300, 700, seg(u, navy, yours)) + i * 520, 760 + i * 20, .4 + i * .05, t, { name: null, seed: 70 + i }); }); E.seaFront(cam, t, 'grey', 940, 1, { amp: 5 });
          S.label('REAL WARSHIPS', 70, 106, seg(u, navy + .3, navy + .8)); S.label('REAL NAMES', 70, 190, seg(u, R('after the real names'), R('after the real names') + .5), { size: 34 }); }
        else { const cam = S.mv(u - yours, D - yours, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.25 }); S.fill('#2a1c14');
          S.layer(cam, 1, () => { E.parchment(960, 100, 800, 820, 1, { title: 'WANTED', titleSize: 60 }); ['Bartholomew Roberts', 'Edward England', 'John Taylor', 'Thomas Cole', 'Olivier Levasseur', 'George Lowther'].forEach((n, i) => E.inkWrite(n, 960, 330 + i * 90, 1, 44, '#2a1a10', 'script'));
            const k = seg(u, yours + .3, yours + 1.2), c = C(); if (k > 0) { c.save(); c.strokeStyle = '#a8241c'; c.lineWidth = 7; c.beginPath(); c.ellipse(960, 600, 250, 56, -.03, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); c.stroke(); c.restore(); } }); }
      } },
    // HMS Swift: forty guns, two hundred and fifty men
    { id: 'swift', at: 'HMS Swift.', tr: 'flash', grade: { vig: 'rgba(8,6,10,.6)' }, draw(u, D, t) {
        const R = rel('HMS Swift.'), cam = S.mv(u, D, { x: 200, y: 60, z: 1.3 }, { x: -60, y: 0, z: 1.0 });
        E.sky(cam, t, 'storm', { seed: 103 }); E.seaBack(cam, t, 'storm', 600); S.layer(cam, .8, () => swift(960, 800, .9, t, { flip: true })); E.seaFront(cam, t, 'storm', 960, 1, { amp: 8 });
        S.label('HMS SWIFT', 70, 106, seg(u, .2, .7), { size: 44 }); S.label('40 GUNS', 70, 200, seg(u, R('Forty guns'), R('Forty guns') + .4), { size: 34 }); S.label('250 MEN', 70, 280, seg(u, R('Two hundred and fifty'), R('Two hundred and fifty') + .4), { size: 34 });
      } },
    // seven months across the Atlantic; every port, she's been there a week before
    { id: 'chase', at: 'She follows you across the Atlantic', tr: 'wipe', draw(u, D, t) {
        const R = rel('She follows you across the Atlantic'), port = R('Every port you enter'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: -100, y: 40, z: 1.12 });
        const route = [[1120, 880], [1000, 820], [700, 700], [420, 620], [300, 560], [230, 470], [420, 380], [800, 300], [1030, 760]];
        E.atlas(cam, t, { routes: [{ pts: route, k: seg(u, .2, D), ship: true, flag: 'jolly' }, { pts: route, k: seg(u, 1.4, D + 1), ship: true, flag: 'navy', col: '#1c2a5a' }],
          marks: [[420, 620, 'PORT ROYAL'], [230, 470, 'CHARLES TOWN'], [300, 560, 'NASSAU'], [1000, 820, 'CAPE CORSO']].map(([x, y, l], i) => ({ x, y, label: l + ' · SWIFT WAS HERE', k: seg(u, port + i * .6, port + i * .6 + .4), size: 14, col: '#1c2a5a' })) });
        const mo = Math.min(7, 1 + Math.floor(seg(u, .2, D) * 7)); S.text(`${mo}`, 1720, 230, { font: S.font(140), col: '#1c2a5a' }); S.label(mo > 1 ? 'MONTHS' : 'MONTH', 1720, 320, 1, { size: 26, align: 'center' });
      } },
    // careening the Fortune on a beach; lookouts on the hills; you don't sleep
    { id: 'careen', at: 'Every time you careen', tr: 'dip', grade: { vig: 'rgba(4,6,14,.6)' }, draw(u, D, t) {
        const R = rel('Every time you careen'), look = R('you post lookouts'), sl = R("and don't sleep"), night = seg(u, look - .5, look + 1);
        const cam = u < look ? S.mv(u, look, { x: 0, y: 40, z: 1.1 }, { x: 0, y: 20, z: 1.0 }) : S.mv(u - look, D - look, { x: 0, y: 0, z: 1.0 }, { x: 160, y: 60, z: 1.25 });
        E.sky(cam, t, night > .5 ? 'night' : 'carib', { seed: 104 }); E.seaBack(cam, t, night > .5 ? 'night' : 'carib', 620);
        S.layer(cam, .5, () => { K.blob([[-300, 700], [200, 420], [600, 380], [900, 560], [1200, 480], [1600, 330], [2100, 520], [2400, 700]], night > .5 ? '#1c2a22' : '#4a7a4a', { lift: 4 }); if (u > look) for (const [x, y] of [[560, 380], [1600, 330]]) { K.character(E_person(10400 + x, { kind: 'pirate' }), x, y + 150, { time: t, scale: .35, turn: .3, expr: 'worried' }); S.glow(x + 20, y + 100, 60, 'rgba(255,180,90,A)', .6, 'screen'); } });
        S.layer(cam, .85, () => { K.poly([[-300, 780], [2400, 760], [2400, 1300], [-300, 1300]], night > .5 ? '#5a5448' : '#e8d8a8', { lift: 4, key: 'cbeach' }); const c = C(); c.save(); c.translate(900, 870); c.rotate(-.45); fortune(0, 0, .6, t, { roll: 0, furl: 1, flag: null }); c.restore();
          for (let i = 0; i < 4; i++) K.character(E_person(10500 + i, { kind: 'pirate' }), 700 + i * 120, 960, { time: t + i, scale: .5, turn: .5, expr: 'tired', pose: { sh: [1.8 + Math.sin(t * 6 + i) * .4, .4], el: [.4, .3] } }); });
        S.layer(cam, 1, () => { if (u > look) K.character(tom, 1500, 1080, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'tired', look: [-.6, -.6], pose: sitP }); });
        S.label('CAREENING THE HULL', 70, 106, seg(u, .3, .9) * (1 - seg(u, look - .3, look))); S.label('LOOKOUTS ON THE HILLS', 70, 106, seg(u, look + .2, look + .7) * (1 - seg(u, sl - .3, sl)), { size: 32 }); S.label('NO SLEEP', 70, 106, seg(u, sl + .2, sl + .7), { size: 36 });
      } },
    // her boatswain: blue jacket, silver whistle, a man from Wapping — Ned Barlow
    { id: 'ned', at: 'And her boatswain', tr: 'dip', draw(u, D, t) {
        const R = rel('And her boatswain'), nm = R('Ned Barlow.'), still = R('Still careful'), yrs = R('Thirteen years in the Navy'), read = R("He's read your name"), nine = R('at nine years old');
        if (u < read) { const cam = u < nm ? S.mv(u, nm, { x: 0, y: -40, z: 1.7 }, { x: 0, y: 0, z: 1.5 }) : S.mv(u - nm, read - nm, { x: 0, y: 40, z: 1.25 }, { x: 0, y: 20, z: 1.15 });
          E.deck(cam, t, { pal: 'grey', guns: true, mastX: 1760, deckCol: '#6a5a48', front: () => { K.character(ned, 960, 1060, { time: t, scale: 1.25, turn: .1, expr: u > still ? 'neutral' : 'cold', look: [0, u > still ? .7 : 0], headTilt: u > still ? .22 : 0, pose: u < nm ? { sh: [.4, 1.8], el: [.2, 2.4] } : { sh: [.2, .2], el: [.3, .3] } }); } });
          S.label('BLUE JACKET  ·  SILVER WHISTLE', 70, 106, seg(u, .5, 1.1) * (1 - seg(u, nm - .3, nm)), { size: 30 }); S.label('NED BARLOW', 70, 106, seg(u, nm + .1, nm + .6), { size: 44 });
          S.label('STILL HEAD DOWN', 70, 200, seg(u, R('Still head down'), R('Still head down') + .5) * (1 - seg(u, yrs - .3, yrs)), { size: 30 });
          S.label('13 YEARS  ·  NEVER FLOGGED  ·  NEVER PROMOTED MUCH', 70, 200, seg(u, yrs + .3, yrs + 1), { size: 28 }); }
        else if (u < nine) { const cam = S.mv(u - read, nine - read, { x: 0, y: 40, z: 1.2 }, { x: 60, y: 40, z: 1.4 });
          E.tavern(cam, t, { table: true, front: () => { K.character(ned, 800, 1060, { time: t, scale: 1.2, turn: .3, expr: u > R('"The Wapping Pirate"') ? 'shocked' : 'neutral', look: [.8, .6], pose: { legs: 'sit', sh: [1.2, 1.2], el: [1.4, 1.4] }, hold: [() => K.rect(-70, -100, 140, 180, '#ece4cc', { lift: 4, key: 'npap2' }), null] }); } });
          S.label('A TAVERN IN PLYMOUTH', 70, 106, seg(u, R('in a tavern in Plymouth'), R('in a tavern in Plymouth') + .5), { size: 32 }); S.label('"THE WAPPING PIRATE"', 70, 190, seg(u, R('"The Wapping Pirate"'), R('"The Wapping Pirate"') + .5), { size: 32, paper: '#e8c8b0' }); }
        else { const cam = S.mv(u - nine, D - nine, { x: 0, y: 60, z: 1.3 }, { x: 0, y: 60, z: 1.4 });
          E.thames(cam, t, { pal: 'thames', tide: .05, stairsX: 240, front: () => { K.character(CAST.tom9, 900, 1060, { time: t, scale: 1.2, turn: .2, expr: 'grin', look: [.5, -.2], pose: { sh: [.6, 1.6], el: [.5, .5] } }); E.ghost(.5, () => K.character(CAST.ned9, 1200, 1060, { time: t, scale: 1.2, turn: -.3, flip: true, expr: 'happy', look: [-.8, 0] })); } });
          const c = C(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(200,170,120,.35)'; c.fillRect(0, 0, 1920, 1080); c.restore(); S.label('WAPPING  ·  1705', 70, 106, seg(u, .2, .7), { size: 32 }); }
      } },
    // the crew is changing: younger, angrier, drinking from waking; fights; two men shot on shore
    { id: 'crew', at: 'Your crew is changing', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your crew is changing'), old = R('The old men who signed'), nw = R('The new ones are younger'), fights = R('There are fights below deck'), shot = R('Two men are shot'), vote = R('The vote that made you captain');
        if (u < nw) { const cam = S.mv(u, nw, { z: 1.0 }, { z: 1.08 }); S.fill('#3a2414'); S.layer(cam, 1, () => { E.parchment(960, 60, 1000, 880, 1, { title: 'ARTICLES · 1716', titleSize: 44 });
            const names = ['Evan Price', 'Thomas Cole', 'Q', 'Saml. Hatch', 'J. Rowe', 'W. Tapp', 'X', 'Dd. Jones', 'R. Moss', 'Kofi', 'Jn. Pell', 'Geo. Kemp', 'Cudjoe', 'Wm. Fry', 'Ab. Lee'], fate = ['dead', '', '', 'rich', 'dead', 'gone', 'dead', 'rich', 'gone', 'dead', 'gone', 'dead', 'rich', 'dead', 'gone'];
            names.forEach((n, i) => { const x = 700 + (i % 3) * 270, y = 260 + Math.floor(i / 3) * 110; E.inkWrite(n, x, y, 1, 32); const k = seg(u, old + .3 + i * .12, old + .6 + i * .12); if (fate[i] && k > 0) { K.line([[x - 100, y], [x - 100 + 200 * k, y - 4]], '#7a1c14', 4); S.text(fate[i], x, y + 36, { font: S.font(22, 'italic'), col: '#7a1c14', alpha: k }); } }); });
          S.label('THE CREW IS CHANGING', 70, 106, seg(u, .2, .8)); }
        else if (u < vote) { const cam = u < shot ? S.mv(u - nw, shot - nw, { x: 0, y: 40, z: 1.05 }, { x: 0, y: 20, z: 1.15 }) : S.mv(u - shot, vote - shot, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 });
          if (u < shot) { E.gunDeck(cam, t, { pal: 'night', front: () => { young.forEach((p, i) => { const fight = u > fights && i % 4 === 1, sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed, { ...p.o, extra: { age: 18 } }), p.x + (fight ? Math.sin(t * 9 + i) * 20 : 0), p.y, { time: t + i, scale: sc, turn: Math.sin(i) * .5, expr: fight ? 'furious' : ['angry', 'grin', 'sly'][i % 3], talk: fight ? Math.abs(Math.sin(t * 9 + i)) * .6 : 0, look: [Math.sin(i * 3) * .7, 0], pose: fight ? { sh: [1.6 + Math.sin(t * 9 + i) * .6, 1.4], el: [.6, 1.2] } : i % 3 === 0 ? { sh: [.4, 2.4], el: [.2, 1.8] } : undefined, hold: i % 3 === 0 ? [null, () => K.poly([[-10, 0], [10, 0], [8, -60], [-8, -60]], '#2a4a2a', { lift: 3, key: 'yb' + i })] : null }); }); } });
            S.label('YOUNGER  ·  ANGRIER', 70, 106, seg(u, .2, .8) * (1 - seg(u, fights - .3, fights)), { size: 34 }); S.label('FIGHTS EVERY NIGHT', 70, 106, seg(u, fights + .2, fights + .7), { size: 34 }); }
          else { S.sky('#c86a3a', '#f0c890'); S.layer(cam, .8, () => { K.rect(-300, 760, 2520, 600, '#d8c490', { lift: 0, shadow: 0, key: 'sbeach' }); });
            S.layer(cam, 1, () => S.silhouette(() => { for (let d = 0; d < 2; d++) { const x0 = 500 + d * 900, f1 = T('Two men are shot') + .8 + d * 1.5 + .15 - T('Your crew is changing'), down = seg(u, f1, f1 + .6);
              K.character(E_person(10600 + d, { kind: 'pirate' }), x0, 1040, { time: t, scale: 1.1, turn: .4, pose: { sh: [1.5, .3], el: [.1, .2] } });
              const c = C(); c.save(); c.translate(x0 + 380, 1040); c.rotate(down * 1.4); K.character(E_person(10700 + d, { kind: 'pirate' }), 0, 0, { time: t, scale: 1.1, turn: -.4, flip: true }); c.restore();
              if (u > f1 && u < f1 + .15) S.glow(x0 + 160, 820, 120, 'rgba(255,240,200,A)', .9, 'screen'); } }, 'rgba(30,14,8,.95)'));
            S.label('TWO MEN SHOT ON SHORE', 70, 106, seg(u, shot + .2, shot + .7), { size: 32 }); S.label('AS THE ARTICLES SAY', 70, 190, seg(u, R('exactly as the articles say'), R('exactly as the articles say') + .5), { size: 28 }); } }
        else { const cam = S.mv(u - vote, D - vote, { x: 0, y: 40, z: 1.1 }, { x: 0, y: -20, z: 1.2 });
          E.deck(cam, t, { pal: 'dusk', guns: false, mastX: 1760, front: () => { K.character(tom, 960, 1000, { time: t, scale: 1.15, expr: 'worried', look: [Math.sin(t * 1.1), 0] });
            young.forEach((p, i) => { const sc = .9 - (1060 - p.y) / 500; K.character(E_person(p.seed, { ...p.o, extra: { age: 18 } }), p.x, p.y + 80, { time: t + i, scale: sc, turn: Math.sin(i) * .3, expr: 'cold', look: [0, -.4], pose: i % 4 === 0 ? { sh: [lerp(.2, 1.6, .5 + .5 * Math.sin(t * 1.5 + i)), .2], el: [.2, .2] } : undefined }); }); } });
          S.label('THE VOTE COULD UNMAKE YOU', 70, 106, seg(u, .2, .8), { size: 34 }); }
      } },
    // so you keep them busy: more ships, more rum, more prizes. A merry life.
    { id: 'busy', at: 'So you keep them busy', tr: 'wipe', draw(u, D, t) {
        const R = rel('So you keep them busy'), sh = R('More ships.'), rum = R('More rum.'), pr = R('More prizes.'), mer = R('A merry life.');
        const beat = u < sh ? 0 : u < rum ? 1 : u < pr ? 2 : u < mer ? 3 : 4, lu = u - [0, sh, rum, pr, mer][beat], cam = { x: Math.sin(t * 2) * 30, y: 0, z: 1.05 + lu * .05, r: Math.sin(t * 3) * .01 };
        if (beat === 0 || beat === 1) { E.sky(cam, t, 'carib', { seed: 105 }); E.seaBack(cam, t, 'carib', 600); S.layer(cam, .8, () => { fortune(600, 790, .5, t, { fire: [T('More ships.') + .3] }); if (beat === 1) E.ship(1400, 780, .5, t, { masts: 3, col: '#6a4a2a', flag: 'white', flagAt: 'stern', flip: true, seed: 55 }); }); E.seaFront(cam, t, 'carib', 940, 1, { amp: 5 }); }
        else if (beat === 2) { S.fill('#2a1c14'); S.layer(cam, 1, () => { for (let i = 0; i < 9; i++) E.barrel(200 + (i % 5) * 380 + (i > 4 ? 190 : 0), 820 - (i > 4 ? 260 : 0), 1.1, { label: 'RUM' }); S.glow(960, 540, 800, 'rgba(255,200,120,A)', .25, 'screen'); }); }
        else if (beat === 3) { S.fill('#2a1c14'); S.layer(cam, 1, () => { E.chest(960, 900, 1.6, 1); E.coinPile(960, 960, 30, 24, '#d8b04a'); E.sack(560, 980, 1.0, '#a88a5a', 'SILK'); E.sack(1360, 980, 1.0, '#8a6a4a', 'SUGAR'); }); }
        else { E.deck(cam, t, { pal: 'night', guns: false, mastX: 1760, front: () => { young.slice(0, 9).forEach((p, i) => K.character(E_person(p.seed, { ...p.o, extra: { age: 18 } }), 100 + i * 220, 1080, { time: t + i, scale: 1.0, turn: Math.sin(t * 3 + i) * .4, expr: 'grin', look: [0, -.3], pose: { sh: [1.6 + Math.sin(t * 6 + i) * .7, 1.6 - Math.sin(t * 6 + i) * .7], el: [.5, .5], legs: 'walk', phase: t * 6 + i } })); K.character(tom, 960, 1060, { time: t, scale: 1.2, expr: 'tired', look: [0, .3] }); } }); }
        S.text(['', 'MORE SHIPS', 'MORE RUM', 'MORE PRIZES', ''][beat], 960, 200, { font: S.font(110), col: '#f4e8c8', alpha: beat ? seg(lu, 0, .2) : 0 });
        S.text('a merry life', 960, 200, { font: S.font(80, 'italic'), col: '#e8d0a0', alpha: beat === 4 ? seg(lu, .4, 1.0) : 0 });
      } },
  ];
})();
