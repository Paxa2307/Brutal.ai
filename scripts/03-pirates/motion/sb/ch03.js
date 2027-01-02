// CHAPTER III — THE LETTER OF MARQUE (1711)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tomPlain = { ...CAST.tom15, hat: 'knit', hatCol: '#8a2a22', feather: undefined };
  const crew = E.rows(3100, 1, 8, 1000, { x0: 80, dx: 250, kinds: ['sailor'] });
  const bucket = () => K.poly([[-26, 10], [26, 10], [20, 70], [-20, 70]], '#5a3a22', { lift: 4, key: 'lbkt' });
  const panel = (x, w, col) => { K.rect(x, -100, w, 1300, col, { lift: 0, shadow: 0, key: 'pan' + x + col }); };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'III', title: 'The Letter of Marque', year: '1711', place: 'the Dragon', rank: 'Privateer', oldRank: 'Boy', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy']], sub: 'Age fifteen  ·  Privateer', remark: 'works for the King', titleSize: 64 });
      } },
    // boy works for the captain / privateer works for the King
    { id: 'boss', at: "A ship's boy works", tr: 'wipe', draw(u, D, t) {
        const R = rel("A ship's boy works"), k2 = R('A privateer works'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.04 }, { x: 0, y: -20, z: 1.1 });
        S.fill('#2a1c14'); S.layer(cam, 1, () => { panel(-200, 1160, '#c8b896'); panel(960, 1200, '#d8c8a0'); K.line([[960, -100], [960, 1200]], '#3a2818', 8);
          K.character(CAST.pike, 330, 1000, { time: t, scale: 1.1, expr: 'cold', turn: .3, look: [1, .4], pose: { sh: [.2, 1.2], el: [.3, 1.2] } });
          K.character(CAST.tom12, 660, 1010, { time: t, scale: 1.0, expr: 'tired', turn: -.2, look: [-1, -.3], hold: [null, bucket] });
          const k = seg(u, k2 - .2, k2 + .6); if (k > 0) { C().save(); C().globalAlpha = k; E.crown(1440, 340 - (1 - ease(k)) * 60, 1.1); C().restore();
            K.character(CAST.tom15, 1300, 1000, { time: t, scale: 1.1, expr: u > R('and keeps a share') ? 'grin' : 'happy', turn: .3, look: [.4, -.6] });
            if (u > R('and keeps a share')) E.coinPile(1620, 980, Math.min(20, Math.floor((u - R('and keeps a share')) * 18)), 20, '#d8b04a'); } });
        S.label('BOY  →  THE CAPTAIN', 80, 106, seg(u, .2, .8));
        S.label('PRIVATEER  →  THE KING  +  A SHARE', 1040, 106, seg(u, k2, k2 + .7));
      } },
    // at war with France and Spain, nine years
    { id: 'war', at: 'England is at war', tr: 'wipe', draw(u, D, t) {
        const R = rel('England is at war'), idea = R('And the Crown'), why = R('Why build more warships');
        const cam = u < idea ? S.mv(u, idea, { x: 80, y: -290, z: 1.6 }, { x: 70, y: -270, z: 1.7 }) : S.mv(u - idea, D - idea, { x: 70, y: -270, z: 1.7 }, { x: -200, y: -60, z: 1.2 });
        E.atlas(cam, t, { extra: () => { const fl = [['union', 1040, 120, R('England')], ['france', 1120, 240, R('France')], ['spain', 1040, 350, R('and Spain')]];
            fl.forEach(([kind, x, y, at]) => { const k = seg(u, at - .2, at + .4); if (k <= 0) return; const c = C(); c.save(); c.translate(x, y - (1 - ease(k)) * 80); K.line([[0, 0], [0, -70]], '#3a2818', 4); E.flag(0, -70, 60, t, kind); c.restore(); });
            const kw = seg(u, R('at war with') - .1, R('at war with') + .6); if (kw > 0) { K.line([[1040, 130], [1110, 230]], `rgba(160,30,20,${kw})`, 6); K.line([[1040, 130], [1030, 340]], `rgba(160,30,20,${kw})`, 6); }
            if (u > why) { const kk = seg(u, why, why + .6); C().save(); C().globalAlpha = kk; E.ship(700, 330, .3, t, { masts: 3, guns: 10, flag: 'navy', col: '#3a2a20' }); S.label('WARSHIP  ·  EXPENSIVE', 700, 140, kk, { size: 24, align: 'center' }); C().restore();
              const ks = seg(u, why + .9, why + 1.3); if (ks > 0) K.line([[560, 120], [lerp(560, 840, ks), 340]], '#9a1c14', 10);
              const kp = seg(u, R('let private captains'), R('let private captains') + 2.5); for (let i = 0; i < 4; i++) { const f = clamp(kp * 1.4 - i * .12); if (f > 0) E.ship(lerp(1000, 420 + i * 70, f), 420 + i * 70, .16, t, { masts: 1, flag: 'union', col: '#5a3a24', seed: i }); } } } });
        S.label('AT WAR  ·  9 YEARS', 70, 106, seg(u, R('for nine years'), R('for nine years') + .6) * (1 - seg(u, idea - .3, idea)));
        S.label('A CLEVER IDEA', 70, 106, seg(u, idea + .1, idea + .6));
      } },
    // the letter of marque: seal and ribbon; what it lets you do
    { id: 'marque', at: 'The King signs a paper', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('The King signs a paper'), w = R('With it, a private ship'), items = [R('attack any enemy'), R('take everything'), R('and keep the profit')];
        const cam = u < w ? S.mv(u, w, { x: 0, y: -80, z: 1.2 }, { x: 0, y: 0, z: 1.05 }) : S.mv(u - w, D - w, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 60, z: 1.12 });
        S.fill('#3a2414'); S.layer(cam, 1, () => {
          E.parchment(960, 60, 900, 880, seg(u, .1, 1.6), { title: 'LETTER OF MARQUE', lines: [['and Reprisal', seg(u, .8, 1.6), { y: 150, size: 36, kind: 'italic' }],
              ['to attack any enemy ship', seg(u, items[0], items[0] + 1), { y: 330, size: 44 }], ['to take everything aboard', seg(u, items[1], items[1] + 1), { y: 430, size: 44 }], ['and to keep the profit', seg(u, items[2], items[2] + 1), { y: 530, size: 44 }]] });
          E.seal(960, 760, 1.1, seg(u, R('called a letter') - .3, R('called a letter') + .2));
          const kh = seg(u, 1.4, 2.4) * (1 - seg(u, R('called a letter'), R('called a letter') + .6)); if (kh > 0) { K.bigHand(lerp(1500, 1200, kh), 700, 1.3, -.5, { pose: 'pinch', sleeve: '#f4efe6', skin: '#f0d8c0' }); E.quill(lerp(1440, 1140, kh), 600, 1); } });
        S.label('SIGNED BY THE CROWN', 70, 106, seg(u, .3, 1.0));
      } },
    // without the paper: piracy, the rope. With it: patriotism, a medal.
    { id: 'split', at: 'Without that paper', tr: 'wipe', draw(u, D, t) {
        const R = rel('Without that paper'), w = R('With it, it\'s called'), cam = S.mv(u, D, { z: 1.02 }, { z: 1.08 });
        S.fill('#2a1c14'); S.layer(cam, 1, () => { panel(-200, 1160, '#8a8a88'); const kw = seg(u, w - .2, w + .5); if (kw > 0) { C().save(); C().globalAlpha = kw; panel(960, 1200, '#d8c090'); C().restore(); } else panel(960, 1200, '#3a3028'); K.line([[960, -100], [960, 1200]], '#2a1c10', 8);
          E.gallows(620, 1000, .9, t, { rope: 1 }); E.ship(250, 900, .36, t, { masts: 2, flag: 'jolly', col: '#3a2a20' });
          if (kw > 0) { C().save(); C().globalAlpha = kw; E.ship(1440, 800, .5, t, { masts: 2, flag: 'union', col: '#5a3a24' });
            const c = C(); c.save(); c.translate(1440, 330 + Math.sin(t * 2) * 6); K.poly([[-40, -120], [40, -120], [20, -20], [-20, -20]], '#2a4a8a', { lift: 3, key: 'medrib' }); K.ellipse(0, 40, 70, 70, '#d8b04a', { lift: 7 }); K.ellipse(0, 40, 50, 50, '#e8c860', { lift: 2 }); E.crown(0, 48, .22, '#a8802a'); c.restore(); C().restore(); }
          E.seal(1440 + 300, 960, .55, kw); });
        S.stamp('PIRACY', 470, 170, seg(u, R("it's called piracy"), R("it's called piracy") + .4), { rot: -.08 });
        S.label('YOU HANG', 470, 1010, seg(u, R('and you hang'), R('and you hang') + .5), { size: 36, align: 'center', paper: '#e8c8b0' });
        S.stamp('PATRIOTISM', 1440, 170, seg(u, R('patriotism'), R('patriotism') + .4), { rot: .06, col: '#2a5a2a' });
      } },
    // Kingston: the Dragon, eighty men, fourteen guns; the clerk's cross
    { id: 'kingston', at: 'In Kingston, Jamaica', tr: 'wipe', draw(u, D, t) {
        const R = rel('In Kingston, Jamaica'), cross = R("Well, you don't sign"), cam = u < cross ? S.mv(u, cross, { x: -260, y: -80, z: 1.0 }, { x: 120, y: 40, z: 1.15 }) : S.mv(u - cross, D - cross, { x: 360, y: 180, z: 1.7 }, { x: 380, y: 200, z: 1.85 });
        E.kingston(cam, t, { ship: () => E.ship(1350, 760, .9, t, { masts: 2, guns: 7, name: 'DRAGON', flag: 'union', flagAt: 'stern', col: '#4a2a1e', stripe: '#a8322a', furl: .5, roll: .01 }),
          front: () => { crew.slice(0, 5).forEach((p, i) => K.character(E_person(p.seed, p.o), 40 + i * 150, 1000 + (i % 2) * 14, { time: t + i, scale: .95, turn: .3, expr: 'neutral', look: [.6, 0] }));
            K.character(CAST.clerk, 1400, 930, { time: t, scale: 1.0, turn: -.3, flip: true, expr: u > R("He says there isn't time") ? 'cold' : 'neutral', look: [-.6, .4], pose: { legs: 'sit', sh: [.6, .9], el: [1.2, 1.0] } });
            K.rect(1060, 880, 420, 26, '#5a4030', { lift: 6, key: 'ktab' }); K.rect(1060, 906, 420, 110, '#4a3424', { lift: 4, key: 'ktfront' }); K.rect(1080, 900, 18, 120, '#4a3424', { lift: 3, key: 'ktl' }); K.rect(1440, 900, 18, 120, '#4a3424', { lift: 3, key: 'ktr' });
            K.rect(1150, 850, 200, 36, '#eadcb8', { lift: 3, key: 'kbook' });
            const ck = seg(u, cross + .6, cross + 1.6); if (ck > 0) { K.line([[1210, 858], [lerp(1210, 1260, ck), lerp(858, 878, ck)]], '#1a1008', 5); if (ck > .5) K.line([[1260, 858], [lerp(1260, 1210, (ck - .5) * 2), lerp(858, 878, (ck - .5) * 2)]], '#1a1008', 5); }
            const f = clamp((u - 1.5) / 4); K.character(tomPlain, lerp(700, 1000, f), 1010, { time: t, scale: 1.0, turn: .4, expr: u > R("He says there isn't time") ? 'worried' : u > R('You tell him') ? 'shout' : 'happy', look: [1, .3], pose: f < 1 ? walkPose(t, 5) : u > R('You tell him') && u < R("He says there isn't time") ? { sh: [.3, 1.9], el: [.2, 1.4] } : undefined }); } });
        S.label('THE DRAGON  ·  80 MEN  ·  14 GUNS', 70, 106, seg(u, R('the Dragon'), R('the Dragon') + .7) * (1 - seg(u, cross - .3, cross)));
        S.label('"I CAN WRITE MY NAME"', 70, 106, seg(u, R('You tell him'), R('You tell him') + .5) * (1 - seg(u, R("He says there"), R("He says there") + .2)));
        S.label('"NO TIME"', 70, 106, seg(u, R("He says there"), R("He says there") + .5));
      } },
    // no wages: a share
    { id: 'share', at: 'For the first time in your life', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.55)' }, draw(u, D, t) {
        const R = rel('For the first time in your life'), sh = R("Instead, there's a share"), sold = R('Everything you capture'), own = R('The owners take half'), cap = R('The captain takes'), rest = R('The rest is split');
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 40, z: 1.1 });
        S.fill('#d8c8a0'); S.layer(cam, 1, () => {
          if (u < sold) { S.text('WAGES', 960, 420, { font: S.font(150), col: '#4a3020', alpha: 1 - seg(u, sh + 1, sold) }); const ks = seg(u, R('nobody pays you') , R('nobody pays you') + .5); if (ks > 0) K.line([[640, 440], [lerp(640, 1280, ks), 380]], '#9a1c14', 14);
            S.text('A SHARE', 960, 700, { font: S.font(120), col: '#8a1c14', alpha: seg(u, sh, sh + .5) * (1 - seg(u, sold - .3, sold)) }); }
          else { const k = seg(u, own - .2, rest + 1.8); E.pie(960, 560, 330, 1, [[.5, '#8a6a4a', 'OWNERS  ½', seg(u, own, own + .5), u > own ? 40 : 0], [.2, '#c9a44a', 'CAPTAIN', seg(u, cap, cap + .5), u > cap ? 40 : 0], [.3, '#e8dcc0', 'CREW', seg(u, rest, rest + .5), 0]]);
            if (u > rest) { const kk = seg(u, rest + .3, rest + 1.8); for (let i = 0; i < 40; i++) { const a = -Math.PI / 2 + Math.PI * 2 * (.7 + .3 * (i + .5) / 40), rr = 330 + 60 + kk * 140; C().save(); C().globalAlpha = kk; K.ellipse(960 + Math.cos(a) * rr, 560 + Math.sin(a) * rr, 9, 9, '#4a3a2a', { lift: 1 }); C().restore(); } }
            S.text('THE PRIZE', 960, 130, { font: S.font(48), col: '#4a3020', alpha: seg(u, sold, sold + .5) }); } });
      } },
    // "No prey, no pay"
    { id: 'noprey', at: '"No prey, no pay,"', tr: 'wipe', draw(u, D, t) {
        const talk = S.talk(S.T('"No prey, no pay,"') - .15 + u, '"No prey, no pay,"'), cam = S.mv(u, D, { x: -100, y: 60, z: 1.15 }, { x: 60, y: 30, z: 1.25 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1500, front: () => crew.slice(0, 5).forEach((p, i) => K.character(E_person(p.seed, p.o), 280 + i * 330, 1060 + (i % 2) * 18, { time: t + i, scale: 1.15, turn: (2 - i) * .15, expr: i === 2 ? 'grin' : 'sly', talk: i % 2 === 0 ? talk : 0, look: [(2 - i) * .3, -.1] })) });
        S.stamp('NO PREY, NO PAY', 960, 200, seg(u, .2, .6), { rot: -.04 });
      } },
    // six weeks out: off Cuba, a Spanish merchantman
    { id: 'route', at: 'Six weeks out of Jamaica', tr: 'wipe', draw(u, D, t) {
        const R = rel('Six weeks out of Jamaica'), cam = S.mv(u, D, { x: -760, y: 120, z: 2.4 }, { x: -820, y: 60, z: 2.8 });
        E.atlas(cam, t, { routes: [{ pts: [[170, 660], [110, 700], [40, 660], [20, 620]], k: seg(u, .2, 3), col: '#8a1c14', w: 5, dash: [12, 10], ship: 1, flag: 'union' }],
          marks: [{ x: 170, y: 660, label: 'KINGSTON', k: 1, size: 18 }, { x: 110, y: 595, label: 'CUBA', k: seg(u, R('off the coast of Cuba'), R('off the coast of Cuba') + .5), size: 18 }],
          extra: () => { const k = seg(u, R('a Spanish merchant'), R('a Spanish merchant') + .6); if (k > 0) { C().save(); C().globalAlpha = k; E.ship(-20, 650, .06, t, { masts: 3, flag: 'spain', col: '#6a4a2a' }); C().restore(); } } });
        S.label('6 WEEKS OUT', 70, 106, seg(u, .3, 1.0));
      } },
    // the cannon fired at you: the sky tears
    { id: 'fire', at: "It's the first time you hear a cannon", tr: 'wipe', draw(u, D, t) {
        const R = rel("It's the first time you hear a cannon"), shot = R('fired at you'), tear = R('It sounds like the sky');
        const sh = t - (T('fired at you') + .1), shake = sh > 0 && sh < .6 ? (1 - sh / .6) * 14 : 0, cam = { ...S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 60, y: -30, z: 1.12 }) }; cam.x += Math.sin(t * 60) * shake; cam.y += Math.cos(t * 53) * shake;
        E.sky(cam, t, 'carib', { seed: 27 }); E.seaBack(cam, t, 'carib', 600);
        S.layer(cam, .6, () => E.ship(1380, 740, .62, t, { masts: 3, guns: 8, flag: 'spain', flagAt: 'stern', col: '#6a4a2a', stripe: '#c8a040', fire: [T('fired at you') - .25, T('It sounds like the sky') - .1], flip: true, roll: .012 }));
        S.layer(cam, 1, () => { K.rect(-400, 860, 2720, 400, '#6a4a30', { lift: 8, key: 'fbul' }); K.rect(-400, 846, 2720, 22, '#4a3020', { lift: 4, key: 'frail' });
          K.character(CAST.tom15, 560, 1180, { time: t, scale: 1.5, turn: .5, expr: u > shot ? 'scared' : 'worried', look: [1, -.2], pose: u > shot ? { sh: [2.4, 2.4], el: [2.2, 2.2] } : undefined });
          crew.slice(5, 7).forEach((p, i) => K.character(E_person(p.seed, p.o), 160 + i * 1500, 1170, { time: t + i, scale: 1.4, turn: .4, expr: 'shout', look: [1, 0] })); });
        E.seaFront(cam, t, 'carib', 990, 1, { amp: 4 });
        E.tear(seg(u, tear + .2, tear + 1.4)); const fl = seg(u, tear + .2, tear + .35) * (1 - seg(u, tear + .35, tear + .9)); if (fl > 0) S.fill(`rgba(255,252,240,${fl * .7})`);
      } },
    // handing up powder on the gun deck; deaf for an hour
    { id: 'powder', at: "You're fifteen, and you're handing", tr: 'wipe', draw(u, D, t) {
        const R = rel("You're fifteen, and you're handing"), deaf = R("and you can't hear anything"), cam = S.mv(u, D, { x: -300, y: 40, z: 1.1 }, { x: 300, y: 0, z: 1.2 });
        const fires = [T('handing up gunpowder'), T('in leather buckets') + .3, T("you can't hear") - .2];
        E.gunDeck(cam, t, { fires, recoil: i => { const dt = t - fires[i % 3]; return dt > 0 && dt < 1 ? Math.sin(Math.min(1, dt * 4) * Math.PI / 2) * (1 - dt) : 0; }, front: () => {
          const x = lerp(-100, 1800, seg(u, .3, D - .5)); K.character(CAST.tom15, x, 1080, { time: t, scale: 1.2, turn: .4, expr: u > deaf ? 'shocked' : 'worried', look: [1, .2], pose: walkPose(t, 6), hold: [bucket, bucket] });
          crew.slice(2, 4).forEach((p, i) => K.character(E_person(p.seed, p.o), 500 + i * 900, 1060, { time: t + i, scale: 1.15, turn: -.3, expr: 'shout', look: [-.5, 0], pose: { sh: [.5, 1.6], el: [.5, .8] } })); } });
        const kd = seg(u, deaf, deaf + 1.2); if (kd > 0) { S.fill(`rgba(230,226,214,${kd * .35})`); const c = C(); c.save(); c.strokeStyle = `rgba(40,30,20,${.5 * kd})`; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const r = ((t * 80 + i * 60) % 240) + 30; c.beginPath(); c.arc(1500, 300, r, 0, 7); c.stroke(); } c.restore(); S.label('EEEEEEEEEEE', 1500, 300, kd, { size: 30, align: 'center' }); }
        S.label('AGE 15', 70, 106, seg(u, .2, .8)); S.label('POWDER IN LEATHER BUCKETS', 70, 190, seg(u, R('in leather buckets'), R('in leather buckets') + .6), { size: 28 });
      } },
    // three broadsides; the Spanish flag comes down; 0 and 2
    { id: 'surrender', at: 'The Spanish captain surrenders', tr: 'wipe', draw(u, D, t) {
        const R = rel('The Spanish captain surrenders'), b3 = R('after three broadsides'), tally = R('Nobody on your side dies'), cam = S.mv(u, D, { x: -100, y: -40, z: 1.0 }, { x: 80, y: 0, z: 1.08 });
        const s0 = T('after three broadsides'), fires = [s0 - .2, s0 + .5, s0 + 1.2];
        E.sky(cam, t, 'carib', { seed: 29 }); E.seaBack(cam, t, 'carib', 600);
        S.layer(cam, .8, () => { E.ship(520, 770, .62, t, { masts: 2, guns: 7, flag: 'union', flagAt: 'stern', col: '#4a2a1e', stripe: '#a8322a', fire: fires, roll: .01 });
          E.ship(1400, 760, .62, t, { masts: 3, guns: 8, flag: 'spain', flagAt: 'stern', col: '#6a4a2a', stripe: '#c8a040', flip: true, flagDrop: lerp(0, 160, seg(u, b3 + 2.2, b3 + 3.4)), roll: .02 }); });
        E.seaFront(cam, t, 'carib', 900, 1, { amp: 5 });
        for (let i = 0; i < 3; i++) S.label(String(i + 1), 840 + i * 90, 300, seg(u, fires[i] - T('The Spanish captain surrenders') + .15, fires[i] - T('The Spanish captain surrenders') + .45), { size: 60, align: 'center' });
        S.label('OUR DEAD: 0', 70, 106, seg(u, tally, tally + .5), { size: 32 }); S.label('THEIRS: 2', 70, 190, seg(u, R('Two of theirs'), R('Two of theirs') + .5), { size: 32, paper: '#e8c8b0' });
      } },
    // the hold: cocoa, indigo, silver
    { id: 'loot', at: 'The ship is full of cocoa', tr: 'wipe', draw(u, D, t) {
        const R = rel('The ship is full of cocoa'), cam = S.mv(u, D, { x: -200, y: 40, z: 1.15 }, { x: 160, y: 0, z: 1.2 });
        E.gunDeck(cam, t, { front: () => { const it = [R('cocoa'), R('indigo'), R('and silver coins')];
          if (u > it[0] - .2) for (let i = 0; i < 4; i++) E.sack(120 + i * 130, 1000 - (i % 2) * 30, 1.1, '#a88a5a', 'CACAO');
          if (u > it[1] - .2) for (let i = 0; i < 3; i++) K.rect(700 + i * 125, 880 - (i % 2) * 110, 120, 110, '#2a3a7a', { lift: 6, key: 'indigo' + i });
          if (u > it[2] - .2) { E.chest(1550, 1000, 1.0, seg(u, it[2], it[2] + .8), { inside: () => E.coinPile(0, -150, 24, 14) }); S.glow(1550, 840, 400, 'rgba(255,255,230,A)', .4 * seg(u, it[2], it[2] + .8), 'screen'); }
          K.character(CAST.tom15, 1200, 1080, { time: t, scale: 1.1, turn: .2, expr: u > it[2] ? 'grin' : 'happy', look: [.8, .2] }); } });
        [['COCOA', R('cocoa')], ['INDIGO', R('indigo')], ['SILVER', R('and silver coins')]].forEach(([w, at], i) => S.label(w, [380, 960, 1550][i], 640, seg(u, at, at + .5), { size: 32, align: 'center' }));
      } },
    // your share: £11. Father: 11 shillings for ten years.
    { id: 'eleven', at: "When it's all sold in Kingston", tr: 'wipe', grade: { vig: 'rgba(20,10,4,.5)' }, draw(u, D, t) {
        const R = rel("When it's all sold in Kingston"), pd = R('In one afternoon'), cmp = R('more than your father'), cam = S.mv(u, D, { x: 0, y: 0, z: 1.05 }, { x: 0, y: 20, z: 1.0 });
        S.fill('#d8c8a0'); S.layer(cam, 1, () => { const n = Math.floor(44 * seg(u, R('your share is'), R('eleven pounds') + 1)); const fx = u > cmp ? lerp(960, 1380, seg(u, cmp, cmp + .8)) : 960;
          E.coinPile(fx, 820, n, 24, '#d8b04a'); S.text('£ 11', fx, 380, { font: S.font(140), col: '#5a3a10', alpha: seg(u, R('eleven pounds'), R('eleven pounds') + .4) });
          const kf = seg(u, cmp, cmp + .8); if (kf > 0) { C().save(); C().globalAlpha = kf; E.jar(540, 840, .9, 11); S.text('11s', 540, 400, { font: S.font(110), col: '#5a4a3a' }); S.text('your father', 540, 500, { font: S.font(40, 'italic'), col: '#5a4a3a' }); C().restore();
            S.label('30 YEARS AT SEA', 540, 960, seg(u, R('in ten years') - .2, R('in ten years') + .4), { size: 28, align: 'center' }); S.label('ONE AFTERNOON', 1380, 960, seg(u, R('in ten years') + .2, R('in ten years') + .7), { size: 28, align: 'center', paper: '#e8d8a0' }); }
          S.label('KINGSTON  ·  THE PRIZE IS SOLD', 960, 160, seg(u, .2, .8) * (1 - seg(u, R('eleven pounds'), R('eleven pounds') + .3)), { size: 32, align: 'center' });
          if (u > pd && u < cmp) S.label('ONE AFTERNOON  ·  ONE BUCKET', 960, 960, seg(u, pd, pd + .5), { size: 30, align: 'center' }); });
      } },
    // new shoes, a knife, a hat with a feather
    { id: 'hat', at: 'You buy new shoes', tr: 'wipe', draw(u, D, t) {
        const R = rel('You buy new shoes'), kn = R('a knife'), ht = R('and a hat with a feather'), cam = S.mv(u, D, { x: 0, y: 160, z: 1.35 }, { x: 0, y: -60, z: 1.5 });
        E.kingston(cam, t, { front: () => { const hk = seg(u, ht + .2, ht + 1.0), ch = hk >= 1 ? CAST.tom15 : { ...tomPlain, shoes: u > .5 ? '#3a2418' : tomPlain.shoes };
          K.character(ch, 960, 1060, { time: t, scale: 1.2, turn: .1, expr: u > R('because you can') ? 'grin' : 'happy', look: [0, u < kn ? .9 : -.2], pose: u > kn ? { sh: [.2, 1.5], el: [.2, 1.2] } : undefined, hold: u > kn ? [null, () => { K.rect(-4, -10, 10, 50, '#3a2a1c', { lift: 2, key: 'knh' }); K.poly([[-6, 40], [6, 40], [2, 110], [-2, 110]], '#c8ccd0', { lift: 3, key: 'knb' }); }] : null });
          if (hk > 0 && hk < 1) { const c = C(); c.save(); c.translate(960, lerp(300, 660, ease(hk))); c.rotate((1 - hk) * .5 + Math.sin(hk * 9) * .12); K.poly([[-40, -20], [-30, -70], [30, -70], [40, -20]], '#3a2a1c', { lift: 4, key: 'flycrown' }); K.poly([[-110, -10], [-70, -60], [0, -34], [70, -60], [110, -10], [0, 16]], '#4a3424', { lift: 6, key: 'flyhat' }); K.poly([[20, -60], [70, -140], [140, -160], [90, -100], [40, -50]], '#efe4c8', { smooth: true, lift: 3 }); c.restore(); }
          if (u > .4 && u < ht + 2) S.glow(960, 1380, 160, 'rgba(255,240,200,A)', .3 * seg(u, .4, .9) * (1 - seg(u, 1.6, 2.4)), 'screen'); } });
        ['SHOES', 'A KNIFE', 'A HAT WITH A FEATHER'].forEach((w, i) => S.label(w, 80, 110 + i * 86, seg(u, [.2, kn, ht][i], [.2, kn, ht][i] + .5), { size: 30 }));
        S.label('BECAUSE YOU CAN', 1850, 980, seg(u, R('because you can'), R('because you can') + .5), { align: 'right', size: 32 });
      } },
    // "going on account" — with a wink
    { id: 'account', at: 'You also learn a word', tr: 'wipe', grade: { vig: 'rgba(10,8,14,.6)' }, draw(u, D, t) {
        const R = rel('You also learn a word'), acc = R('they call it'), wink = R('They say it with a wink');
        const cam = u < wink ? S.mv(u, wink, { x: -100, y: 60, z: 1.05 }, { x: 60, y: 20, z: 1.2 }) : S.mv(u - wink, D - wink, { x: 300, y: 60, z: 1.6 }, { x: 320, y: 40, z: 1.75 });
        E.deck(cam, t, { pal: 'night', guns: false, mastX: 1600, roll: .015, front: () => {
          const lantern = () => { K.rect(-24, -40, 48, 64, '#5a4020', { lift: 4, key: 'dlan' }); K.ellipse(0, -8, 12, 18, '#ffd890', { lift: 0, shadow: 0 }); };
          K.rect(760, 900, 400, 30, '#5a4030', { lift: 5, key: 'dcrate' }); S.glow(960, 860, 700, 'rgba(255,190,110,A)', .55, 'screen');
          const olds = [E_person(3301, { kind: 'sailor', extra: { age: 55 } }), E_person(3302, { kind: 'sailor', extra: { age: 60 } }), CAST.harris];
          [[560, -.2], [1360, .2]].forEach(([x, tn], i) => K.character(olds[i], x, 1060, { time: t + i, scale: 1.2, turn: i ? -.35 : .35, flip: !!i, expr: 'sly', wink: i === 1 ? seg(u, wink + .2, wink + .4) * (1 - seg(u, wink + 1.1, wink + 1.3)) : 0, look: [i ? -.6 : .6, 0], pose: { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] } }));
          K.character(CAST.tom15, 960, 1100, { time: t, scale: 1.15, turn: 0, expr: u > wink ? 'sly' : 'neutral', look: [u % 4 < 2 ? -.6 : .6, 0], pose: { legs: 'sit', sh: [.5, .5], el: [1.2, 1.2] } });
          const c = C(); c.save(); c.translate(960, 880); lantern(); c.restore(); } });
        const k = seg(u, acc + .6, acc + 2.2); if (k > 0) { S.layer({ z: 1 }, 1, () => E.inkWrite('going on account', 960, 220, k, 96, '#f4e8c8')); }
        S.label('THE WAR IS OVER  ·  THEY DON\'T GO HOME', 960, 1010, seg(u, R('and the war is over'), R('and the war is over') + .7) * (1 - seg(u, wink - .3, wink)), { size: 28, align: 'center' });
      } },
  ];
})();
