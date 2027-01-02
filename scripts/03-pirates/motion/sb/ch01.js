// CHAPTER I — THE FORESHORE (1705)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;           // phrase time inside a shot that starts at `at`
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const digPose = t => ({ legs: 'kneel', sh: [1.1 + Math.sin(t * 5) * .25, .9], el: [.6, .8] });
  const kids = [CAST.tom9, CAST.ned9, E_person(31, { extra: { age: 9, headR: 60, scale: .7, bodyH: 146, legH: 98, hat: null, outfit: 'rags', shirt: '#a89a80', shoes: '#d8ac8a' } }), E_person(44, { female: true, extra: { age: 8, headR: 60, scale: .66, bodyH: 140, legH: 90, hat: null, shoes: '#d8ac8a' } })];
  const sailors = E.rows(900, 1, 9, 1000, { x0: -200, dx: 330, kinds: ['sailor', 'sailor', 'town'] });
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'I', title: 'The Foreshore', year: '1705', place: 'Wapping', rank: 'Mudlark', sub: 'Age nine  ·  River scavenger', remark: 'cannot write his name' });
      } },
    // London map: Wapping, north bank, east of the Tower
    { id: 'map', at: 'Congratulations', tr: 'wipe', grade: { vig: 'rgba(40,20,6,.5)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: -120, y: 40, z: 1 }, { x: 180, y: -110, z: 1.75 });
        E.londonMap(cam, t, { hl: seg(u, 1.4, 2.6), dot: [1100, 450], dotLabel: 'YOU', dotK: seg(u, 3.0, 3.8) });
        S.label('NORTH BANK OF THE THAMES', 70, 106, seg(u, 2.0, 3.0));
        S.label('THE POOREST, WETTEST, LOUDEST PARISH IN LONDON', 960, 980, seg(u, 4.6, 5.8), { align: 'center', size: 30 });
      } },
    // the riverside street: wharves, ropewalks, taverns, timber yards; every second man a sailor
    { id: 'street', at: 'A mile of wharves', tr: 'wipe', draw(u, D, t) {
        const R = rel('A mile of wharves'), cam = S.mv(u, D, { x: -420, y: -60, z: 1.05 }, { x: 520, y: 20, z: 1.12 }, K.ease);
        E.wapping(cam, t, { front: () => { sailors.forEach((p, i) => { const ch = E_person(p.seed, p.o), x = ((p.x + t * (i % 2 ? 90 : -70)) % 3400 + 3400) % 3400 - 700;
            K.character(ch, x, 1010 + (i % 3) * 20, { time: t + i, scale: .95, flip: i % 2 === 0, turn: i % 2 ? .3 : -.3, pose: walkPose(t, 6, i) }); }); } });
        [['WHARVES', 'A mile of wharves'], ['ROPEWALKS', 'ropewalks'], ['TAVERNS', 'taverns'], ['TIMBER YARDS', 'timber yards']].forEach(([w, ph], i) => S.label(w, 80 + i * 330, 110 + (i % 2) * 70, seg(u, R(ph), R(ph) + .5), { size: 30 }));
        S.label('EVERY SECOND MAN IS A SAILOR', 1850, 980, seg(u, R('every second man'), R('every second man') + .8), { align: 'right', size: 30 });
      } },
    // your name, which you cannot write
    { id: 'name', at: 'Your name is Thomas', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your name is Thomas'), cam = S.mv(u, D, { z: 1.05, x: -30 }, { z: 1.2, x: 50 });
        S.fill('#4a3a2c'); S.layer(cam, .6, () => { for (let i = 0; i < 16; i++) K.rect(-300 + i * 160, -100, 150, 1300, i % 2 ? '#5a4634' : '#54412f', { lift: 2, shadow: .2, key: 'plank' + i }); });
        const cant = R("You can't write");
        S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(600, 600); c.scale(2.7, 2.7); K.head(CAST.tom9, u > cant ? K.EXPR.worried : u > R('Everybody calls') ? K.EXPR.grin : K.EXPR.neutral, { time: t, turn: .25, look: u > cant ? [.6, -.3] : [.3, 0] }); c.restore(); });
        S.layer(cam, 1.1, () => { const c = C(); c.save(); c.translate(1300, 420); c.rotate(-.04); K.rect(-330, -120, 660, 240, '#efe3c8', { lift: 8, key: 'namepaper' });
          const smear = seg(u, cant + .3, cant + 1.4);
          if (smear < 1) { c.save(); c.globalAlpha = 1 - smear; E.inkWrite('Thomas Cole', 0, -10, seg(u, .5, 2.2), 96, '#1e140c'); c.restore(); }
          if (smear > 0) { c.save(); c.globalAlpha = smear; K.blob([[-220, -30], [-100, -60], [40, -40], [200, -56], [240, 10], [120, 40], [-40, 30], [-200, 46]], '#1a120c', { lift: 1, shadow: .1 }); c.restore(); S.text('?', 0, 0, { font: S.font(110), col: '#efe3c8', alpha: smear }); }
          c.restore();
          S.text('TOM', 1300, 640, { font: S.font(120), col: '#a8241c', alpha: seg(u, R('Tom.'), R('Tom.') + .4) * (1 - seg(u, cant, cant + .5)), rot: -.06 });
          S.label('ALMOST NOBODY YOU KNOW CAN', 1000, 900, seg(u, R('Almost nobody'), R('Almost nobody') + .8), { size: 30 }); });
      } },
    // the richest port on earth floats past; none of it is for you
    { id: 'port', at: 'London is the richest', tr: 'wipe', draw(u, D, t) {
        const R = rel('London is the richest'), none = R('None of it'), mud = R("What's for you");
        const cam = u < none ? S.mv(u, none, { x: -100, y: -220, z: 1.0 }, { x: 60, y: -200, z: 1.05 }) : u < mud ? S.mv(u - none, mud - none, { x: 60, y: -200, z: 1.05 }, { x: 0, y: 140, z: 1.3 }) : S.mv(u - mud, D - mud, { x: 0, y: 140, z: 1.3 }, { x: 20, y: 300, z: 1.9 });
        const cargo = [['SUGAR  ·  JAMAICA', 'Sugar from', 0], ['TOBACCO  ·  VIRGINIA', 'tobacco', 1], ['TEA  ·  CHINA', 'tea from', 2]];
        E.thames(cam, t, { pal: 'thames', tide: .05, stairs: false, ships: false, barge: () => {
          const pos = [[250, 700, .55], [880, 650, .4], [1420, 730, .62]];
          [1, 0, 2].forEach(i => { const [lab, ph] = cargo[i], [x0, y0, sc] = pos[i], x = x0 + u * 25;
            E.ship(x, y0, sc, t, { masts: 3, col: ['#5a3a24', '#4a3424', '#6a4a2a'][i], flag: 'union', flagAt: 'stern', flagW: 110, guns: 6, seed: i * 50 }); });
          [0, 1, 2].forEach(i => { const [lab, ph] = cargo[i], [x0, y0, sc] = pos[i]; S.label(lab, x0 + u * 25, y0 - 760 * sc, seg(u, R(ph) - .2, R(ph) + .4), { size: 30, align: 'center' }); }); },
          front: () => K.character(CAST.tom9, 980, 1000, { time: t, scale: .9, expr: u > none ? 'sad' : 'neutral', turn: .2, look: u > none ? [0, .8] : [.4, -1], pose: u > mud ? digPose(t) : undefined }) });
        S.label('THE RICHEST PORT ON EARTH', 70, 106, seg(u, .4, 1.2) * (1 - seg(u, none - .4, none)));
        S.label('NONE OF IT IS FOR YOU', 1850, 980, seg(u, none, none + .8) * (1 - seg(u, mud - .3, mud)), { align: 'right' });
      } },
    // low tide: a wide grey shore, children go down the stairs
    { id: 'tideout', at: 'Twice a day', tr: 'wipe', draw(u, D, t) {
        const R = rel('Twice a day'), down = R('Children go down'), cam = S.mv(u, D, { x: -80, y: -40, z: .95 }, { x: -160, y: 40, z: 1.08 });
        const tide = lerp(1.2, 0, ease(seg(u, .4, down)));
        E.thames(cam, t, { pal: 'thames', tide, stairsX: 240, front: () => { kids.forEach((ch, i) => { const f = clamp((u - down - i * .9) / 3.2); const onStairs = f < 1;
            const x = onStairs ? 250 + f * 450 : 700 + (u - down - i * .9 - 3.2) * 70 + i * 60, y = onStairs ? 340 + f * 760 + 30 : 1100 + i * 6;
            if (f <= 0) return; K.character(ch, Math.min(x, 1500 + i * 90), y, { time: t + i, scale: 1.0, turn: .35, expr: i === 1 ? 'worried' : 'neutral', pose: x < 1500 + i * 90 ? walkPose(t, 5, i) : digPose(t + i) }); }); } });
        S.label('TWICE A DAY THE TIDE GOES OUT', 70, 106, seg(u, .3, 1.2) * (1 - seg(u, down - .3, down)));
        S.label('BAREFOOT', 1850, 980, seg(u, R('barefoot'), R('barefoot') + .6), { align: 'right' });
      } },
    // what the ships have dropped
    { id: 'finds', at: 'Lumps of coal', draw(u, D, t) {
        const R = rel('Lumps of coal'), cam = S.mv(u, D, { x: -60, y: 0, z: 1.0 }, { x: 80, y: 30, z: 1.15 });
        const it = [['coal', 'Lumps of coal', 420, 360], ['nail', 'Copper nails', 1000, 300], ['rope', 'Bits of rope', 1460, 620], ['coin', 'Sometimes a coin', 820, 760]];
        E.mudMacro(cam, t, { items: it.map(([k, ph, x, y]) => [k, x, y, seg(u, R(ph) - .2, R(ph) + .5)]), front: () => {
          const kc = seg(u, R('Sometimes a coin') + .6, D); if (kc > 0) K.bigHand(lerp(1200, 900, ease(kc)), lerp(1300, 900, ease(kc)), 1.5, -.5, { skin: CAST.tom9.skin, pose: 'pinch', sleeve: '#b8ab8e' }); } });
        it.forEach(([k, ph, x, y]) => S.label({ coal: 'COAL', nail: 'COPPER NAILS', rope: 'ROPE', coin: 'A COIN' }[k], x + 90, y - 90, seg(u, R(ph), R(ph) + .5), { size: 30 }));
      } },
    // the tide comes back fast
    { id: 'tidein', at: 'Then the tide comes back', tr: 'flash', grade: { vig: 'rgba(10,14,20,.6)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 40, z: 1.0 }, { x: -120, y: -20, z: 1.12 }), tide = lerp(0, 1.25, ease(seg(u, .2, D - .4)));
        E.thames(cam, t, { pal: 'storm', tide, stairsX: 240, front: () => kids.forEach((ch, i) => { const f = clamp((u - i * .4) / (D - .6)); const x = lerp(1300 + i * 150, 420 + i * 40, ease(f)), y = lerp(1060, 1040, f) + i * 8;
            K.character(ch, x, y, { time: t + i, scale: 1.0, turn: -.4, flip: true, expr: 'scared', pose: walkPose(t, 11, i) }); }) });
        S.label('FAST', 1850, 980, seg(u, .8, 1.3), { align: 'right', size: 44 });
        S.label("THE SLOW ONES DON'T COME HOME", 70, 106, seg(u, rel('Then the tide comes back')('slow'), rel('Then the tide comes back')('slow') + .8), { size: 32 });
      } },
    // Ned, a minute too early; you, a minute too late
    { id: 'ned', at: 'Your best friend', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your best friend'), early = R('Ned always goes back'), late = R('You always stay');
        const cam = S.mv(u, D, { x: -120, y: 60, z: 1.15 }, { x: 120, y: 40, z: 1.22 });
        E.thames(cam, t, { pal: 'thames', tide: lerp(.1, .55, seg(u, early, D)), stairsX: 240, front: () => {
          const f = clamp((u - early) / 3.5), nx = f <= 0 ? 760 : lerp(700, 330, ease(f)), ny = f <= 0 ? 1020 : lerp(1040, 460, ease(f));
          K.character(CAST.ned9, nx, ny, { time: t, scale: 1.15, turn: f > 0 ? -.4 : .3, flip: f > 0, expr: 'worried', look: [-.5, .2], pose: f > 0 && f < 1 ? walkPose(t, 5) : undefined });
          const found = u > late + 1.2; K.character(CAST.tom9, 1120, 1030, { time: t, scale: 1.15, turn: .2, expr: found ? 'grin' : 'neutral', pose: found ? { legs: 'kneel', sh: [.2, 2.6], el: [.2, .3] } : digPose(t), hold: found ? [null, () => E.coin(0, 30, 16, '#c9a44a')] : null, look: [0, .6] }); } });
        S.label('NED BARLOW', 70, 106, seg(u, .3, 1.0) * (1 - seg(u, late - .5, late)));
        S.label('1 MINUTE TOO EARLY', 240, 240, seg(u, early + .6, early + 1.4) * (1 - seg(u, D - .5, D)), { size: 30 });
        S.label('1 MINUTE TOO LATE', 1200, 240, seg(u, late, late + .8), { size: 30 });
      } },
    // your father: thirty years at sea, one rule
    { id: 'father', at: 'Your father is a sailor', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your father is a sailor'), rule = R('Head down'), home = R("He's home four");
        const cam = S.mv(u, D, { x: -60, y: 30, z: 1.0 }, { x: 80, y: -10, z: 1.1 });
        E.wapping(cam, t, { timber: false, front: () => {
          const talk = S.talk(u + S.T('Your father is a sailor') - .15, 'Head down, hands on the rope');
          K.character(CAST.father, 700, 1210, { time: t, scale: 1.55, expr: u > home ? 'warm' : u > rule - .3 ? 'cold' : 'tired', talk, turn: .3, headTilt: u > rule - .2 && u < rule + 2.6 ? .12 : 0, look: u > rule && u < home ? [.2, .9] : [.6, .2] });
          K.character(CAST.tom9, 1180, 1130, { time: t, scale: 1.55, expr: u > home ? 'happy' : 'neutral', turn: -.35, flip: true, look: [-.7, -.6] }); } });
        S.label('30 YEARS AT SEA', 70, 106, seg(u, R("He's been at sea"), R("He's been at sea") + .8) * (1 - seg(u, rule - .3, rule)));
        [["DON'T ARGUE WITH THE OFFICERS", "Don't argue"], ["DON'T STEAL FROM THE CARGO", "Don't steal"], ["DON'T LOOK ANYONE IN THE EYE", "Don't look"], ['AND YOU WILL LIVE LONG', 'Do that']].forEach(([w, ph], i) =>
          S.label(w, 1860, 150 + i * 90, seg(u, R(ph), R(ph) + .6) * (1 - seg(u, home - .4, home)), { align: 'right', size: 28, paper: i === 3 ? '#e8d4a0' : undefined }));
        S.label('HOME 4 WEEKS A YEAR', 70, 106, seg(u, home, home + .8));
      } },
    // down the river on a coal barge, past the shipyards, to Tilbury
    { id: 'barge', at: 'The last time', tr: 'wipe', draw(u, D, t) {
        const R = rel('The last time'), tilb = R('all the way to Tilbury'), k = seg(u, tilb - 1, D);
        const pal = k < .5 ? 'thames' : 'grey', scroll = u * 160;
        const cam = { x: 0, y: -40, z: 1.0 };
        E.sky(cam, t, pal, { seed: 3 });
        S.layer({ x: scroll * .15, y: 0, z: 1 }, 1, () => { const r = K.rng(4); for (let i = 0; i < 30; i++) { const x = i * 260 - 400; if (x < scroll * .15 - 600 || x > scroll * .15 + 2600) continue; const h = 50 + r() * 60, far = x > 2600 ? .3 : 1; C().save(); C().globalAlpha = far; K.rect(x, 600 - h, 200, h + 20, K.shade('#a8aca4', -.15 - r() * .1), { lift: 1, shadow: .08, key: 'bk' + i }); C().restore(); } });
        E.seaBack(cam, t, pal, 600);
        S.layer({ x: scroll * .5, y: 0, z: 1 }, 1, () => { const sy = R('past the shipyards'); for (let i = 0; i < 3; i++) E.shipyard(1400 + i * 900 + (sy - 2) * 80, 700, .8, 1); });
        E.barge(900, 900, 1.2, t, { crew: () => { K.character(CAST.father, -230, -118, { time: t, scale: .8, expr: 'tired', turn: .3, pose: { legs: 'sit', sh: [.3, .2], el: [.5, .4] } }); K.character(CAST.tom9, -40, -124, { time: t, scale: .8, expr: u > tilb ? 'worried' : 'happy', turn: .4, look: [1, -.2], pose: { legs: 'sit', sh: [.2, .4], el: [.3, .5] } }); } });
        E.seaFront(cam, t, pal, 900, 1, { amp: 6 });
        S.label('DOWN THE RIVER', 70, 106, seg(u, .4, 1.2) * (1 - seg(u, tilb - .5, tilb)));
        S.label('SHIPYARDS', 1850, 200, seg(u, R('past the shipyards'), R('past the shipyards') + .6) * (1 - seg(u, tilb - .5, tilb)), { align: 'right' });
        S.label('TILBURY', 70, 106, seg(u, tilb, tilb + .8)); S.label('IT STARTS TO SMELL OF THE SEA', 1850, 980, seg(u, R('smell of the sea'), R('smell of the sea') + .8), { align: 'right', size: 28 });
      } },
    // the iron cage at Tilbury
    { id: 'cage', at: 'And there, on a tall', tr: 'dip', grade: { vig: 'rgba(14,16,20,.6)' }, draw(u, D, t) {
        const R = rel('And there, on a tall'), ins = R('Inside it was');
        const cam = u < ins ? S.mv(u, ins, { x: 240, y: 360, z: 1.3 }, { x: 240, y: -260, z: 1.3 }) : S.mv(u - ins, D - ins, { x: 240, y: -260, z: 1.3 }, { x: 380, y: -320, z: 2.0 });
        E.sky(cam, t, 'grey', { seed: 8 }); E.seaBack(cam, t, 'grey', 640);
        S.layer(cam, .8, () => { K.poly([[-600, 880], [2600, 860], [2600, 1500], [-600, 1500]], '#6a6456', { lift: 0, shadow: 0, key: 'tmud' }); });
        S.layer(cam, 1, () => E.cage(1200, 940, 1.1, t));
      } },
    // "A pirate. Captain Kidd."
    { id: 'kidd', at: 'A pirate,', tr: 'wipe', grade: { vig: 'rgba(14,16,20,.55)' }, draw(u, D, t) {
        const R = rel('A pirate,'), cam = S.mv(u, D, { x: -100, y: 20, z: 1.0 }, { x: 60, y: -20, z: 1.1 });
        const at = t => S.T('A pirate,') - .15 + t;
        const talk = Math.max(S.talk(at(u), '"A pirate,"'), S.talk(at(u), '"Captain Kidd. They hang them at Wapping, and then they bring them out here, so every sailor coming into London sees him."'));
        E.sky(cam, t, 'grey', { seed: 8 }); E.seaBack(cam, t, 'grey', 640);
        S.layer(cam, .7, () => { K.poly([[-600, 880], [2600, 860], [2600, 1500], [-600, 1500]], '#6a6456', { lift: 0, shadow: 0, key: 'tmud' }); E.cage(1500, 900, .8, t); });
        S.layer(cam, 1, () => { K.character(CAST.father, 560, 1180, { time: t, scale: 1.45, expr: 'cold', talk, turn: .35, look: [.8, -.1] }); K.character(CAST.tom9, 940, 1180, { time: t, scale: 1.45, expr: 'worried', turn: .45, look: [1, -.8] }); });
        S.label('CAPTAIN WILLIAM KIDD  ·  HANGED 1701', 70, 106, seg(u, R('Captain Kidd'), R('Captain Kidd') + .8), { size: 30 });
        S.label('HANGED AT WAPPING', 1850, 860, seg(u, R('They hang them'), R('They hang them') + .6), { align: 'right', size: 28 });
        S.label('SHOWN TO EVERY SAILOR COMING INTO LONDON', 1850, 960, seg(u, R('so every sailor'), R('so every sailor') + .8), { align: 'right', size: 28 });
      } },
    // he turned your face towards the cage
    { id: 'turn', at: 'He turned your face', tr: 'wipe', grade: { vig: 'rgba(14,16,20,.6)' }, draw(u, D, t) {
        const R = rel('He turned your face'), k = ease(seg(u, .6, 2.6));
        const talk = S.talk(S.T('He turned your face') - .15 + u, '"Look at him, Tom. [pause] That\'s where it ends."');
        const cam = S.mv(u, D, { z: 1.0 }, { z: 1.12, x: 30 });
        E.sky(cam, t, 'grey', { seed: 8, clouds: true }); E.seaBack(cam, t, 'grey', 700);
        S.layer(cam, .5, () => E.cage(1650, 1020, .55, t, { gulls: false }));
        S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(860, 560); c.scale(2.6, 2.6); K.head(CAST.tom9, u > R('Look at him') ? K.EXPR.worried : K.EXPR.neutral, { time: t, turn: lerp(-.55, .45, k), look: [lerp(-.8, 1, k), -.3] }); c.restore();
          K.bigHand(lerp(560, 680, k), lerp(760, 700, k), 1.3, lerp(-.7, -.45, k), { skin: CAST.father.skin, pose: 'flat', sleeve: '#2c3040', curl: .2 }); });
        S.label('"LOOK AT HIM, TOM."', 1850, 900, seg(u, R('Look at him'), R('Look at him') + .6), { align: 'right', size: 34 });
        S.label('"THAT\'S WHERE IT ENDS."', 1850, 990, seg(u, R("That's where it ends"), R("That's where it ends") + .6), { align: 'right', size: 34, paper: '#e8d4a0' });
      } },
    // you looked; you weren't scared; everybody knows his name
    { id: 'looked', at: 'You looked', tr: 'wipe', grade: { vig: 'rgba(14,16,20,.55)' }, draw(u, D, t) {
        const R = rel('You looked'), str = R('And the strange'), thk = R('You were thinking');
        const cam = S.mv(u, D, { z: 1.2, x: -40 }, { z: 1.45, x: 60, y: -40 });
        E.sky(cam, t, 'grey', { seed: 8 }); E.seaBack(cam, t, 'grey', 700);
        S.layer(cam, .5, () => E.cage(1500, 1000, .6, t));
        S.layer(cam, 1, () => { const c = C(); c.save(); c.translate(700, 600); c.scale(2.4, 2.4); K.head(CAST.tom9, u > thk ? K.EXPR.sly : u > str ? K.EXPR.neutral : K.EXPR.worried, { time: t, turn: .45, look: [1, -.4] }); c.restore(); });
        // the name spreads along the river
        const kn = seg(u, thk + .8, D); if (kn > 0) { const r = K.rng(77); for (let i = 0; i < 14; i++) { const a = seg(kn, i / 18, i / 18 + .2); if (a <= 0) continue; S.text('Captain Kidd', 1040 + r() * 760, 120 + r() * 800, { font: S.font(30 + r() * 34, 'italic'), col: '#fbf7ec', alpha: a * (.65 + r() * .35), rot: (r() - .5) * .3 }); } }
        S.label("YOU WEREN'T SCARED", 70, 106, seg(u, str + .8, str + 1.6) * (1 - seg(u, thk, thk + .4)));
      } },
    // winter, St John's: letters for free on Thursday afternoons; it's warm
    { id: 'church', at: 'That winter', tr: 'dip', grade: { vig: 'rgba(30,20,12,.55)' }, draw(u, D, t) {
        const R = rel('That winter'), warm = R('You go for one');
        const cam = u < warm ? S.mv(u, warm, { x: -200, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 }) : S.mv(u - warm, D - warm, { x: 0, y: 0, z: 1.05 }, { x: 420, y: 60, z: 1.35 });
        E.church(cam, t, { front: () => {
          C().save(); K.rect(140, 940, 760, 26, '#5a4030', { lift: 5, key: 'bench' }); K.rect(170, 960, 20, 70, '#4a3426', { lift: 3, key: 'bl1' }); K.rect(850, 960, 20, 70, '#4a3426', { lift: 3, key: 'bl2' }); C().restore();
          K.character(CAST.parson, 1040, 1010, { time: t, scale: 1.2, expr: 'warm', turn: .25, pose: { sh: [.2, 2.2 + Math.sin(t * 2) * .1], el: [.3, .4] }, talk: u < warm ? Math.abs(Math.sin(t * 7)) * .4 : 0 });
          kids.slice(1).forEach((ch, i) => K.character(ch, 260 + i * 210, 1000, { time: t + i, scale: 1.0, turn: .35, expr: 'neutral', look: [.6, -.4], pose: { legs: 'sit', sh: [.9, .9], el: [1.2, 1.2] } }));
          K.character(CAST.tom9, 1400, 1040, { time: t, scale: 1.1, turn: .4, expr: u > warm + .6 ? 'happy' : 'neutral', pose: u > warm ? { sh: [1.6, 1.6], el: [.7, .7] } : undefined, look: [.8, 0] }); } });
        S.label("ST JOHN'S, WAPPING  ·  THURSDAYS  ·  FREE", 70, 106, seg(u, .8, 1.6) * (1 - seg(u, warm - .4, warm)), { size: 30 });
        S.label("IT'S WARM", 1850, 980, seg(u, R("it's warm"), R("it's warm") + .6), { align: 'right', size: 40 });
      } },
    // ten letters on a slate
    { id: 'slate', at: 'By spring', tr: 'wipe', grade: { vig: 'rgba(20,14,10,.55)' }, draw(u, D, t) {
        const R = rel('By spring'), own = R("It's the first thing"), lt = E.letterTimes('T-H-O-M-A-S. C-O-L-E.').map(x => x - T('By spring') + .15);
        const n = lt.filter(x => u >= x - .05).length, k = n / 10;
        const cam = u < own ? S.mv(u, own, { z: 1.25, y: -30 }, { z: 1.32, y: -10 }) : S.mv(u - own, D - own, { z: 1.32, y: -10 }, { z: 1.0, y: 0 });
        S.fill('#3a3430'); S.layer(cam, .6, () => { for (let i = 0; i < 16; i++) K.rect(-300 + i * 160, -100, 150, 1300, i % 2 ? '#4a4038' : '#443a32', { lift: 2, shadow: .2, key: 'cpl' + i }); });
        S.layer(cam, 1, () => { E.ghost(seg(u, own - .6, own + .4), () => K.character(CAST.tom9, 460, 1180, { time: t, scale: 1.8, expr: 'happy', turn: .3, look: [.8, -.4] }));
          E.slate(1040, 500, 1.0, 'THOMAS\nCOLE', k, t, { chalk: true, size: 104 }); });
        S.label('10 LETTERS', 70, 106, seg(u, R('ten letters'), R('ten letters') + .6) * (1 - seg(u, own - .4, own)));
      } },
  ];
})();
