// CHAPTER VII — NASSAU (1717–1718)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom21, pir = E.rows(7100, 2, 10, 1060, { x0: -60, dx: 220, dy: 50, kinds: ['pirate', 'pirate', 'town'] });
  const sitP = { legs: 'sit', sh: [.5, .6], el: [1.1, 1.0] };
  const mHale = { ...E_person(7301, { kind: 'town', female: false }), age: 58, hat: undefined, apron: '#e8dcc0' };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'VII', title: 'Nassau', year: '1717', place: 'Nassau', rank: 'Gunner', oldRank: 'Pirate', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate']], sub: 'Age twenty-one  ·  Gunner', remark: 'married' });
      } },
    // a pirate takes ships; a gunner decides how many die
    { id: 'gunner', at: 'A pirate takes ships', tr: 'wipe', draw(u, D, t) {
        const R = rel('A pirate takes ships'), g = R('A gunner decides'), cam = u < g ? S.mv(u, g, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.05 }) : S.mv(u - g, D - g, { x: -300, y: 60, z: 1.4 }, { x: -340, y: 80, z: 1.55 });
        E.sky(cam, t, 'carib', { seed: 72 }); E.seaBack(cam, t, 'carib', 600);
        S.layer(cam, .7, () => { E.ship(1450, 760, .45, t, { masts: 3, flag: u > R('takes ships') + 1 ? 'white' : 'union', col: '#6a4a2a', flip: true }); });
        S.layer(cam, 1, () => { K.rect(-400, 880, 2720, 400, '#4a3020', { lift: 8, key: 'gbul' }); E.cannon(560, 1000, 1.3, t, {}); K.character(tom, 260, 1120, { time: t, scale: 1.25, turn: .4, expr: u > g ? 'cold' : 'neutral', look: [1, -.1], pose: { sh: [1.2, 1.1], el: [.6, .5] } }); });
        E.seaFront(cam, t, 'carib', 990, 1, { amp: 4 });
        S.label('A PIRATE TAKES SHIPS', 70, 106, seg(u, .2, .8) * (1 - seg(u, g - .3, g))); S.label('A GUNNER DECIDES HOW MANY DIE', 70, 106, seg(u, g, g + .7));
      } },
    // 1717: into Nassau. Stories, all true. Ships, tents, a thousand pirates, no official.
    { id: 'harbour', at: 'In 1717, the Defiance', tr: 'wipe', draw(u, D, t) {
        const R = rel('In 1717, the Defiance'), ships = R('The harbour is full'), tents = R('The beach is covered'), k1000 = R('A thousand pirates');
        const cam = u < ships ? S.mv(u, ships, { x: 200, y: -120, z: 1.0 }, { x: 0, y: -60, z: 1.05 }) : u < tents ? S.mv(u - ships, tents - ships, { x: 0, y: -60, z: 1.05 }, { x: -200, y: -80, z: 1.2 }) : S.mv(u - tents, D - tents, { x: -200, y: 80, z: 1.2 }, { x: 160, y: 60, z: 1.1 });
        E.nassau(cam, t, { harbour: () => { const f = seg(u, .2, 6); E.ship(lerp(2200, 1200, ease(f)), 700, .4, t, { masts: 1, flag: 'jolly', col: '#2a2420', name: 'DEFIANCE', roll: .02, furl: f }); },
          front: () => { if (u > k1000 - 1) pir.forEach((p, i) => { const k = seg(u, k1000 - 1 + (i % 10) * .08, k1000 - .4 + (i % 10) * .08); if (k <= 0) return; ((f) => f())(() => K.character(E_person(p.seed, p.o), p.x, p.y + (1 - ease(k)) * 520, { time: t + i * .3, scale: .9 - (1060 - p.y) / 500, turn: Math.sin(i) * .5, expr: ['grin', 'happy', 'sly', 'neutral'][i % 4], look: [Math.sin(i * 3) * .6, 0], pose: i % 5 === 0 ? { sh: [.3, 2.6], el: [.2, .8] } : undefined, hold: i % 5 === 0 ? [null, () => K.rect(-14, -40, 28, 40, '#6a4a2a', { lift: 2, key: 'hmug' })] : null })); }); } });
        S.label('NASSAU  ·  1717', 70, 106, seg(u, .3, 1.0)); S.label('THE STORIES ARE ALL TRUE', 70, 190, seg(u, R("They're all true"), R("They're all true") + .5) * (1 - seg(u, ships - .3, ships)), { size: 28 });
        S.label('CAPTURED SHIPS', 70, 190, seg(u, ships + .3, ships + .8) * (1 - seg(u, tents - .3, tents)), { size: 28 }); S.label('TENTS OF OLD SAILS', 70, 190, seg(u, tents + .3, tents + .8) * (1 - seg(u, k1000 - .3, k1000)), { size: 28 });
        S.label('1,000+ PIRATES', 1850, 880, seg(u, k1000, k1000 + .5), { align: 'right', size: 36 }); S.label('0 OFFICIALS', 1850, 970, seg(u, R('and not a single official'), R('and not a single official') + .5), { align: 'right', size: 36, paper: '#e8c8b0' });
      } },
    // the names in the taverns: Hornigold, Teach, Bellamy — the Flying Gang
    { id: 'legends', at: 'Some of the names in the taverns', tr: 'wipe', draw(u, D, t) {
        const R = rel('Some of the names in the taverns'), h = R('Benjamin Hornigold'), te = R('A tall, quiet man'), b = R('Black Sam Bellamy'), fg = R('They call themselves the Flying Gang');
        const xs = [430, 960, 1500], keys = [[0, 960, 1.0, 0], [h, xs[0], 1.3, 60], [te, xs[1], 1.3, 60], [b, xs[2], 1.3, 60], [fg, 960, 1.05, 0]];
        let cur = keys[0]; for (let i = 1; i < keys.length; i++) { const [k0, x0, z0, y0] = keys[i], pv = cur, e = ease(seg(u, k0 - .2, k0 + .8)); if (u >= k0 - .2) cur = [k0, lerp(pv[1], x0, e), lerp(pv[2], z0, e), lerp(pv[3], y0, e)]; }
        const cc = { x: (cur[1] - 960) * .6 + Math.sin(t * .3) * 20, y: cur[3], z: cur[2] + u * .004, r: 0 };
        E.tavern(cc, t, { drift: true, table: false, front: () => {
          const bt = Math.abs(Math.sin(t * 7)) * .5 * (u > b && u < fg ? 1 : 0);
          K.character(CAST.hornigold, xs[0], 1060, { time: t, scale: 1.2, turn: .25, expr: 'smug', look: [.4, 0], pose: sitP });
          K.character(CAST.teach, xs[1], 1080, { time: t, scale: 1.3, turn: 0, expr: 'cold', look: [0, 0], pose: { sh: [.4, .4], el: [1.7, 1.7] } });
          K.character({ ...CAST.bellamy, hair: K.withBeard(K.HAIR.long, 'short', '#1c1410') }, xs[2], 1060, { time: t, scale: 1.2, turn: -.25, flip: true, expr: u > b ? 'shout' : 'neutral', talk: bt, look: [-.4, -.2], pose: u > b ? { sh: [.3, 2.2 + Math.sin(t * 3) * .3], el: [.2, .3] } : sitP });
          K.rect(xs[0] - 160, 900, 320, 24, '#7a6a4a', { lift: 4, key: 'lt1' }); K.rect(xs[2] - 160, 900, 320, 24, '#7a6a4a', { lift: 4, key: 'lt2' }); } });
        S.label('BENJAMIN HORNIGOLD  ·  THE OLD PRIVATEER', 70, 106, seg(u, h + .2, h + .8) * (1 - seg(u, te - .3, te)), { size: 30 });
        S.label('EDWARD TEACH', 70, 106, seg(u, R('who calls himself'), R('who calls himself') + .6) * (1 - seg(u, b - .3, b)), { size: 34 });
        S.label('BLACK SAM BELLAMY', 70, 106, seg(u, b + .2, b + .8) * (1 - seg(u, fg - .3, fg)), { size: 34 }); S.label('"UNDER THE COVER OF LAW"', 70, 190, seg(u, R('"under the cover of law"'), R('"under the cover of law"') + .5) * (1 - seg(u, fg - .3, fg)), { size: 28 });
        S.stamp('THE FLYING GANG', 960, 300, seg(u, fg + .4, fg + .8), { rot: -.05, size: 56 });
      } },
    // the freest place you have ever seen
    { id: 'free', at: 'And for one short year', tr: 'wipe', draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 40, z: 1.15 }, { x: 0, y: -40, z: 1.0 });
        E.nassau(cam, t, { pal: 'dusk', sun: true, front: () => { pir.slice(0, 10).forEach((p, i) => { const x = 80 + i * 190, jump = Math.abs(Math.sin(t * 5 + i)) * 20; K.character(E_person(p.seed, p.o), x, 1060 - jump, { time: t + i, scale: .95, turn: Math.sin(t * 2 + i) * .5, expr: i % 3 ? 'happy' : 'grin', look: [0, -.3], pose: { sh: [1.6 + Math.sin(t * 5 + i) * .8, 1.6 - Math.sin(t * 5 + i) * .8], el: [.5, .5], legs: 'walk', phase: t * 5 + i } }); });
            K.character(tom, 1000, 1080, { time: t, scale: 1.05, turn: .1, expr: 'grin', look: [0, -.4], pose: { sh: [2.4, 2.4], el: [.5, .5] } }); } });
        S.label('ONE SHORT YEAR', 70, 106, seg(u, .3, .9)); S.label('THE FREEST PLACE YOU HAVE EVER SEEN', 960, 1000, seg(u, 1.6, 2.4), { align: 'center', size: 30 });
      } },
    // voted gunner: powder, aim over a moving sea
    { id: 'technical', at: "You've been voted gunner", tr: 'wipe', grade: { vig: 'rgba(20,10,4,.5)' }, draw(u, D, t) {
        const R = rel("You've been voted gunner"), tech = R("It's the most technical"), pw = R('how much powder'), aim = R('how to aim'), one = R('and the one thing'), won = R('most battles are won');
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.08 });
        if (u < tech) { E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1700, front: () => { pir.slice(0, 6).forEach((p, i) => { const v = seg(u, .3 + i * .1, .7 + i * .1); K.character(E_person(p.seed, p.o), 150 + i * 330 + (i > 2 ? 160 : 0), 1060, { time: t + i, scale: 1.0, turn: i < 3 ? .3 : -.3, flip: i >= 3, expr: 'grin', look: [i < 3 ? .7 : -.7, 0], pose: { sh: [.2, lerp(.2, 2.9, v)], el: [.2, .1] } }); });
            K.character(tom, 1000, 1060, { time: t, scale: 1.1, turn: 0, expr: 'grin', look: [0, 0] }); } }); S.label('GUNNER', 70, 106, seg(u, .2, .7), { size: 40 }); }
        else { S.fill('#d8c8a0'); S.layer(cam, 1, () => { const c = C();
            c.save(); c.translate(760, 420); K.poly([[-500, -70], [340, -56], [360, 0], [340, 56], [-500, 70], [-540, 0]], '#4a4a50', { lift: 8, key: 'bigbar' }); K.poly([[-470, -40], [330, -30], [330, 30], [-470, 40]], '#24242a', { lift: 0, shadow: 0, key: 'bore' });
            const kp = seg(u, pw, pw + .8); if (kp > 0) { K.rect(-460, -34, 260 * kp, 68, '#3a3a3a', { lift: 0, shadow: 0, key: 'pcharge' }); for (let i = 0; i < 12 * kp; i++) K.ellipse(-440 + i * 20, -10 + (i % 3) * 10, 4, 4, '#6a6a6a', { lift: 0, shadow: 0, texture: false }); }
            if (kp >= 1) { K.rect(-196, -30, 30, 60, '#c8b890', { lift: 0, shadow: 0, key: 'wad' }); K.ellipse(-130, 0, 30, 30, '#1a1a1c', { lift: 3 }); } c.restore();
            S.label('POWDER', 500, 560, seg(u, pw, pw + .5), { size: 26, align: 'center' }); S.label('WAD · BALL', 700, 560, seg(u, pw + .8, pw + 1.2), { size: 26, align: 'center' });
            const ka = seg(u, aim, aim + 2.5); if (ka > 0) { c.save(); c.strokeStyle = '#2a5a7a'; c.lineWidth = 6; c.beginPath(); for (let x = 200; x < 1800; x += 20) c.lineTo(x, 880 + Math.sin(x * .01 + t * 2) * 30); c.stroke(); c.restore();
              const roll = Math.sin(t * 2) * .08; c.save(); c.translate(300, 840); c.rotate(roll); K.rect(-60, -20, 120, 40, '#4a4a50', { lift: 4, key: 'mini' }); c.restore(); c.save(); c.setLineDash([12, 10]); c.strokeStyle = '#8a1c14'; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 20 * ka; i++) { const x = 360 + i * 65, y = 820 - Math.sin(i / 20 * Math.PI) * 220 + roll * 300 * (i / 20); c.lineTo(x, y); } c.stroke(); c.restore(); S.label('AIM WITH THE ROLL', 1100, 620, seg(u, aim + .5, aim + 1), { size: 26, align: 'center' }); }
            if (u > one) { c.save(); c.fillStyle = `rgba(216,200,160,${seg(u, one, one + .6)})`; c.fillRect(-100, -100, 2200, 1400); c.restore(); S.text('most battles are won', 960, 460, { font: S.font(80, 'italic'), col: '#3a2010', alpha: seg(u, won, won + .6) }); S.text('before the first shot', 960, 600, { font: S.font(96), col: '#8a1c14', alpha: seg(u, won + 1.2, won + 1.8) }); } }); }
      } },
    // one cannon, the black flag, and the merchant captain imagines the rest
    { id: 'bluff', at: "Pirates don't want to fight", tr: 'wipe', draw(u, D, t) {
        const R = rel("Pirates don't want to fight"), one = R('So you fire one cannon'), img = R('let the merchant captain imagine'), nine = R('Nine ships out of ten');
        if (u < one) { const cam = S.mv(u, one, { z: 1.0 }, { z: 1.08 }); S.fill('#d8c8a0'); S.layer(cam, 1, () => { E.ship(600, 700, .6, t, { masts: 3, col: '#6a4a2a', flag: 'union', broken: u > R('Fighting damages') + .5 }); S.label('DAMAGED PRIZE', 600, 860, seg(u, R('Fighting damages'), R('Fighting damages') + .5), { size: 28, align: 'center' });
            const kd = seg(u, R('and dead pirates'), R('and dead pirates') + .6); if (kd > 0) { C().save(); C().globalAlpha = kd; E.coinPile(1350, 760, 16, 22, '#d8b04a'); K.line([[1180, 500], [1520, 800]], '#9a1c14', 10); C().restore(); S.label("DEAD MEN DON'T SPEND", 1350, 860, kd, { size: 28, align: 'center' }); } }); }
        else if (u < nine) { const cam = u < img ? S.mv(u - one, img - one, { x: -100, y: 0, z: 1.0 }, { x: 100, y: 0, z: 1.05 }) : S.mv(u - img, nine - img, { x: 380, y: -40, z: 1.8 }, { x: 400, y: -40, z: 2.0 });
          E.sky(cam, t, 'carib', { seed: 74 }); E.seaBack(cam, t, 'carib', 600);
          S.layer(cam, .8, () => { E.ship(520, 770, .55, t, { masts: 1, flag: u > R('and you fly the black flag') ? 'jolly' : null, col: '#2a2420', fire: [T('So you fire one cannon') + .4], roll: .02 });
            E.ship(1450, 760, .55, t, { masts: 3, flag: 'union', flagAt: 'stern', col: '#6a4a2a', flip: true });
          });
          E.seaFront(cam, t, 'carib', 900, 1, { amp: 5 });
          if (u > img) { const v = u - img, cam2 = S.mv(v, nine - img, { x: 0, y: 0, z: 1.0 }, { x: 40, y: -20, z: 1.06 }); S.sky('#8ab4cc', '#d8e6e8');
            S.layer(cam2, 1, () => { const c = C(); K.character(CAST.merchCap, 560, 1500, { time: t, scale: 2.4, turn: .35, expr: 'scared', look: [.9, -.6] });
              const kc = ease(seg(v, .2, .8)); if (kc > 0) { c.save(); c.globalAlpha = kc; [[900, 520, 22], [980, 450, 32]].forEach(([x, y, r]) => K.ellipse(x, y, r, r * .8, '#fbf6ea', { lift: 4 }));
                K.blob([[1040, 380], [1100, 220], [1280, 150], [1480, 170], [1640, 250], [1700, 400], [1620, 560], [1420, 610], [1200, 590], [1070, 500]], '#fbf6ea', { lift: 8 }); c.restore();
                for (let i = 0; i < 7; i++) { const kk = ease(clamp(seg(v, .6 + i * .22, 1.0 + i * .22))); if (kk <= 0) continue; c.save(); c.translate(1170 + (i % 4) * 135 + (Math.floor(i / 4) ? 68 : 0), 300 + Math.floor(i / 4) * 170); c.scale(.85 * kk, .85 * kk); K.head(E_person(7100 + i, { kind: 'pirate' }), K.EXPR.furious, { time: t + i, turn: (i % 2 - .5) * .5 }); c.restore(); } } }); }
          S.label('ONE SHOT', 70, 106, seg(u, one + .4, one + .9) * (1 - seg(u, img - .3, img))); S.label('THE BLACK FLAG', 70, 190, seg(u, R('and you fly the black flag'), R('and you fly the black flag') + .5) * (1 - seg(u, img - .3, img)), { size: 30 }); }
        else { const cam = S.mv(u - nine, D - nine, { z: 1.0 }, { z: 1.05 }); S.fill('#d8c8a0'); S.layer(cam, 1, () => { for (let i = 0; i < 10; i++) { const k = seg(u, nine + .2 + i * .12, nine + .5 + i * .12); if (k <= 0) continue; const x = 260 + i * 155; C().save(); C().globalAlpha = k; K.line([[x, 760], [x, 440]], '#4a3424', 5); E.flag(x, 440, 110, t + i, i === 9 ? 'spain' : 'white'); C().restore(); } });
          S.label('9 OUT OF 10 SURRENDER', 960, 900, seg(u, nine + .5, nine + 1.1), { align: 'center', size: 40 }); }
      } },
    // Mary Hale: driftwood tavern; she laughs at the feather hat; "thirty"
    { id: 'mary', at: 'In Nassau, you meet Mary Hale', tr: 'wipe', draw(u, D, t) {
        const R = rel('In Nassau, you meet Mary Hale'), dad = R('Her father runs a tavern'), runs = R('and she runs her father'), laugh = R('She laughs at'), thirty = R("She's the first person"), you = R("You tell her pirates"), stupid = R("She tells you that's");
        const cam = u < dad ? S.mv(u, dad, { x: 300, y: 60, z: 1.4 }, { x: 260, y: 60, z: 1.5 }) : u < laugh ? S.mv(u - dad, laugh - dad, { x: 0, y: 0, z: 1.0 }, { x: 80, y: 20, z: 1.08 }) : u < you ? S.mv(u - laugh, you - laugh, { x: -40, y: 40, z: 1.2 }, { x: 0, y: 40, z: 1.28 }) : S.mv(u - you, D - you, { x: 0, y: 40, z: 1.28 }, { x: 60, y: 40, z: 1.35 });
        E.tavern(cam, t, { drift: true, table: false, behind: () => {
            K.character(mHale, 560, 960, { time: t, scale: 1.1, turn: .35, expr: u > runs ? 'worried' : 'happy', look: [1, 0], hold: u > dad ? [null, () => K.rect(-18, -40, 36, 50, '#6a4a2a', { lift: 3, key: 'hmug2' })] : null });
            const mexpr = u > stupid ? 'smug' : u > you ? 'neutral' : u > thirty ? 'warm' : u > laugh ? 'grin' : u > runs ? 'sly' : 'happy';
            K.character(CAST.mary, 960, 960, { time: t, scale: 1.1, turn: u > laugh ? .3 : -.2, expr: mexpr, talk: (u > runs && u < runs + 1.2) || (u > stupid && u < stupid + 2.5) ? Math.abs(Math.sin(t * 8)) * .5 : 0, look: u > laugh ? [1, -.3] : [-.8, 0], pose: u > runs && u < laugh ? { sh: [.3, 1.6], el: [.2, .2] } : u > laugh && u < thirty ? { sh: [1.4, .4], el: [1.6, 1.7] } : undefined });
            K.rect(360, 800, 1200, 40, '#8a7a5a', { lift: 6, key: 'mbar' }); K.rect(360, 840, 1200, 240, '#7a6a4a', { lift: 4, key: 'mbar2' }); },
          front: () => {
            if (u > laugh - .5) K.character(tom, 1400, 1060, { time: t, scale: 1.15, turn: -.35, flip: true, expr: u > stupid ? 'grin' : u > you ? 'smug' : u > thirty ? 'shocked' : 'worried', talk: u > you && u < stupid ? Math.abs(Math.sin(t * 8)) * .4 : 0, look: [-1, 0] }); } });
        S.label('MARY HALE', 70, 106, seg(u, .4, 1.0) * (1 - seg(u, dad - .3, dad)), { size: 40 });
        S.label('"WHAT WILL YOU DO WHEN YOU\'RE THIRTY?"', 960, 180, seg(u, thirty + .5, thirty + 1.1) * (1 - seg(u, you - .3, you)), { align: 'center', size: 30 });
        S.label('"PIRATES DON\'T GET TO THIRTY"', 960, 180, seg(u, you + .3, you + .9) * (1 - seg(u, stupid - .3, stupid)), { align: 'center', size: 30 });
        S.label('"THAT\'S A STUPID THING TO BE PROUD OF"', 960, 180, seg(u, stupid + .3, stupid + .9), { align: 'center', size: 30, paper: '#f0d8c0' });
      } },
    // Christmas: a drunk chaplain, Quamino and Price as witnesses
    { id: 'wedding', at: "By Christmas, you're married", tr: 'wipe', draw(u, D, t) {
        const R = rel("By Christmas, you're married"), cam = S.mv(u, D, { x: 0, y: 60, z: 1.25 }, { x: 0, y: 20, z: 1.08 });
        E.nassau(cam, t, { pal: 'dusk', ships: 4, front: () => {
          K.character(CAST.chaplain, 960 + Math.sin(t * 1.5) * 20, 1020, { time: t, scale: 1.1, turn: Math.sin(t * 1.5) * .2, headTilt: Math.sin(t * 1.5) * .15, expr: 'happy', look: [Math.sin(t) * .5, .2], pose: { sh: [.6, 1.4], el: [1.6, .3] }, hold: [() => K.rect(-30, -20, 60, 40, '#2a1c12', { lift: 3, key: 'bible' }), () => K.poly([[-10, 0], [10, 0], [8, -60], [-8, -60]], '#3a5a3a', { lift: 3, key: 'cbott' })] });
          K.character(tom, 700, 1060, { time: t, scale: 1.1, turn: .3, expr: 'warm', look: [.8, 0] }); K.character(CAST.mary, 1220, 1060, { time: t, scale: 1.1, turn: -.3, flip: true, expr: 'happy', look: [-.8, 0] });
          K.character(CAST.quamino, 330, 1080, { time: t, scale: 1.1, turn: .3, expr: 'grin', look: [.6, 0] }); K.character(CAST.price, 1600, 1080, { time: t, scale: 1.2, turn: -.3, flip: true, expr: 'grin', look: [-.6, 0] }); } });
        S.label('CHRISTMAS  ·  1717', 70, 106, seg(u, .2, .8)); S.label('A DRUNK SHIP\'S CHAPLAIN', 70, 190, seg(u, R('by a drunk'), R('by a drunk') + .5), { size: 28 });
        S.label('WITNESSES', 1850, 980, seg(u, R('as witnesses'), R('as witnesses') + .5), { align: 'right', size: 28 });
      } },
    // summer 1718: Will. On the beach at sunset, the camera slowly pulls back.
    { id: 'will', at: 'In the summer of 1718', tr: 'dip', draw(u, D, t) {
        const R = rel('In the summer of 1718'), nm = R('You call him Will'), hold = R('You hold him on the beach');
        const cam = u < hold ? S.mv(u, hold, { x: -100, y: 120, z: 2.0 }, { x: -60, y: 140, z: 2.2 }) : S.mv(u - hold, D - hold, { x: -60, y: 120, z: 1.9 }, { x: 0, y: -30, z: 1.0 });
        E.nassau(cam, t, { pal: 'dusk', sun: true, ships: 5, front: () => {
          K.character(tom, 900, 1060, { time: t, scale: 1.15, turn: .15, expr: 'warm', look: [.3, .6], headTilt: .1, pose: { sh: [.3, .3], el: [-1.9, -1.9] } });
          E.baby(905, 850, 1.1, t, { hand: u > nm ? Math.max(0, Math.sin(t * 1.5)) : 0, look: [.5, -.8], sleep: u > hold + 3 });
          if (u > hold) K.character(CAST.mary, 1160, 1070, { time: t, scale: 1.05, turn: -.35, flip: true, expr: 'warm', look: [-.8, -.1] }); } });
        S.label('SUMMER 1718', 70, 106, seg(u, .2, .8) * (1 - seg(u, nm - .3, nm))); S.label('WILL', 70, 106, seg(u, nm + .3, nm + .8) * (1 - seg(u, hold - .3, hold)), { size: 44 });
      } },
  ];
})();
