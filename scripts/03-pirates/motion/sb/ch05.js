// CHAPTER V — THE BLACK FLAG (1715–1716)
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tomS = { ...CAST.tom17, name: 'Tom, 20 (seaman)', age: 20, stubble: 1 };
  const crewP = E.rows(1500, 1, 6, 1000, { x0: 120, dx: 250, kinds: ['sailor'] });
  const pir = E.rows(5100, 1, 8, 1000, { x0: 80, dx: 240, kinds: ['pirate'] });
  const pistol = () => { K.rect(-6, 0, 14, 40, '#4a3424', { lift: 2, key: 'pgrip' }); K.rect(-4, -70, 10, 74, '#3a3a40', { lift: 3, key: 'pbarrel' }); };
  const cutlass = () => { K.rect(-5, -10, 12, 40, '#4a3424', { lift: 2, key: 'cgrip' }); K.poly([[-6, -10], [8, -10], [30, -180], [4, -200]], '#c8ccd0', { lift: 3, key: 'cblade' }); };
  const rain = (t, a = 1) => { const c = C(); c.save(); c.strokeStyle = `rgba(210,220,230,${.35 * a})`; c.lineWidth = 2; const r = K.rng(77); for (let i = 0; i < 160; i++) { const x = r() * 2200 - 100, y = ((r() * 1200 + t * 1400) % 1300) - 100; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30, y + 60); c.stroke(); } c.restore(); };
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'V', title: 'The Black Flag', year: '1716', place: 'the Prosperity', rank: 'Pirate', oldRank: 'Able Seaman', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman']], sub: 'Age twenty  ·  Pirate', remark: 'stepped forward' });
      } },
    // seaman obeys; pirate votes him out
    { id: 'obey', at: 'An able seaman obeys', tr: 'wipe', draw(u, D, t) {
        const R = rel('An able seaman obeys'), vt = R('A pirate votes him out'), cam = S.mv(u, D, { x: 0, y: 30, z: 1.05 }, { x: 0, y: 0, z: 1.12 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1660, front: () => { const out = seg(u, vt + .8, vt + 2.2);
          K.character(CAST.merchCap, lerp(960, 2300, ease(out)), 1040, { time: t, scale: 1.2, turn: 0, expr: u > vt + .5 ? 'shocked' : 'smug', look: [0, 0], pose: out > 0 ? walkPose(t, 9) : { sh: [.3, .9], el: [.2, 1.5] } });
          const who = u < vt ? crewP : pir; who.slice(0, 6).forEach((p, i) => { if (i === 2 || i === 3) return; const x = [200, 480, 0, 0, 1440, 1720][i], up = u > vt + .3 ? seg(u, vt + .3 + i * .08, vt + .7 + i * .08) : 0;
            K.character(E_person(p.seed, p.o), x, 1060, { time: t + i, scale: 1.1, turn: x < 960 ? .3 : -.3, flip: x > 960, expr: u < vt ? 'tired' : 'grin', look: [x < 960 ? .7 : -.7, u < vt ? .5 : 0], pose: up > 0 ? { sh: [.3, lerp(.3, 2.9, up)], el: [.2, .1] } : u < vt ? { sh: [.1, .1], el: [.2, .2] } : undefined, headTilt: u < vt ? .12 : 0 }); }); } });
        S.label('A SEAMAN OBEYS', 70, 106, seg(u, .2, .8) * (1 - seg(u, vt - .3, vt))); S.label('A PIRATE VOTES', 70, 106, seg(u, vt, vt + .6));
        S.stamp('VOTED OUT', 1420, 300, seg(u, vt + 1.2, vt + 1.6), { rot: -.08 });
      } },
    // the hurricane of July 1715: the treasure fleet on the Florida coast
    { id: 'hurricane', at: 'In July 1715', tr: 'flash', grade: { vig: 'rgba(8,10,16,.6)' }, draw(u, D, t) {
        const R = rel('In July 1715'), down = R('Eleven ships go down'), cam = S.mv(u, D, { x: -80, y: -40, z: 1.0 }, { x: 120, y: 40, z: 1.15 });
        const sh = Math.sin(t * 2.1) * 8, c0 = { ...cam, r: Math.sin(t * .9) * .03, x: cam.x + sh };
        E.sky(c0, t, 'storm', { seed: 41 }); E.seaBack(c0, t, 'storm', 560);
        S.layer(c0, .5, () => { K.poly([[1300, 700], [1500, 640], [1800, 620], [2400, 600], [2400, 820], [1300, 820]], '#c8b890', { lift: 4, key: 'flshore' }); for (let i = 0; i < 4; i++) E.palm(1650 + i * 160, 650, .35, t * 3, i); });
        S.layer(c0, .8, () => { for (let i = 0; i < 4; i++) { const f = seg(u, 1 + i * 1.5, 6 + i * 1.5), x = -150 + i * 440 + ease(f) * 260, y = 740 + (i % 2) * 60;
            E.ship(x, y + f * f * 60, .5 - i * .05, t, { masts: 3, flag: 'spain', flagAt: 'stern', col: '#6a4a2a', stripe: '#c8a040', heel: Math.sin(t * 1.4 + i) * .12 + f * .3, broken: f > .6, roll: .04, seed: i * 9 }); }
          const kc = seg(u, down + .5, down + 3); if (kc > 0) { const r = K.rng(5); for (let i = 0; i < 40; i++) { const x = 1000 + r() * 500, y = 760 + (r() * 300) * kc; if (kc * 40 > i) E.coin(x, y, 12, '#d8dce0', i); } } });
        E.seaFront(c0, t, 'storm', 880, 1, { amp: 22 }); rain(t);
        const lt = (t * .37) % 1; if (lt < .04) S.fill('rgba(240,245,255,.35)');
        S.label('FLORIDA  ·  JULY 1715', 70, 106, seg(u, .3, 1.0)); S.label('THE SPANISH TREASURE FLEET', 70, 190, seg(u, R('a whole Spanish'), R('a whole Spanish') + .6), { size: 28 });
        S.label('11 SHIPS  ·  MILLIONS IN SILVER', 1850, 980, seg(u, down, down + .6), { align: 'right', size: 32 });
      } },
    // every rogue in the Caribbean sails for the wrecks
    { id: 'rogues', at: 'Within weeks', tr: 'wipe', draw(u, D, t) {
        const R = rel('Within weeks'), cam = S.mv(u, D, { x: -620, y: 60, z: 2.2 }, { x: -640, y: 40, z: 2.4 });
        const src = [[170, 660], [90, 600], [300, 620], [40, 700], [250, 560], [420, 700]];
        E.atlas(cam, t, { marks: [{ x: 250, y: 455, label: 'THE WRECKS', k: seg(u, .2, .8), size: 18, col: '#8a1c14' }],
          extra: () => { src.forEach(([x, y], i) => { const f = seg(u, .4 + i * .3, 3.6 + i * .3); if (f <= 0) return; const tx = 246 + (i % 3) * 6, ty = 462 + (i % 2) * 6; E.ship(lerp(x, tx, ease(f)), lerp(y, ty, ease(f)), .04, t, { masts: 1, flag: i % 2 ? 'jolly' : 'union', col: '#4a3424', seed: i }); }); } });
        S.label('EVERY ROGUE IN THE CARIBBEAN', 70, 106, seg(u, R('every rogue'), R('every rogue') + .6));
      } },
    // diving for silver; robbing the divers
    { id: 'divers', at: 'Some of them dive', tr: 'wipe', draw(u, D, t) {
        const R = rel('Some of them dive'), rob = R('Some of them just rob'), never = R('Those men never go back');
        if (u < rob) { const cam = S.mv(u, rob, { x: 0, y: -60, z: 1.05 }, { x: 80, y: 60, z: 1.18 });
          S.sky('#1a6a7a', '#0a3040'); S.layer(cam, .6, () => { const c = C(); c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(180,240,240,.06)'; c.beginPath(); c.moveTo(200 + i * 330 + Math.sin(t * .5 + i) * 30, -100); c.lineTo(300 + i * 330, -100); c.lineTo(500 + i * 330, 1200); c.lineTo(250 + i * 330, 1200); c.fill(); } c.restore();
              E.ship(1200, 980, .6, t, { masts: 3, col: '#3a3024', broken: true, heel: .4, furl: 1, flag: null }); });
          S.layer(cam, 1, () => { K.poly([[-400, 960], [400, 930], [1200, 970], [2400, 940], [2400, 1300], [-400, 1300]], '#c8b890', { lift: 6, key: 'seabed' });
            E.chest(760, 1000, .8, 1, { inside: () => E.coinPile(0, -150, 20, 14) }); S.glow(760, 860, 300, 'rgba(255,255,230,A)', .35, 'screen');
            const d = seg(u, .2, rob - .5), c = C(); c.save(); c.translate(lerp(300, 700, d), lerp(200, 760, d)); c.rotate(-1.2); K.character(E_person(5201, { kind: 'pirate' }), 0, 0, { time: t, scale: 1.0, expr: 'neutral', look: [0, 1], pose: { sh: [2.6 + Math.sin(t * 4) * .3, 2.6 - Math.sin(t * 4) * .3], el: [.3, .3], legs: 'walk', phase: t * 4 } }); c.restore();
            for (let i = 0; i < 6; i++) { const bt = (t * .8 + i / 6) % 1; K.ellipse(lerp(300, 700, d) - 40 + Math.sin(bt * 9 + i) * 8, lerp(200, 760, d) - 80 - bt * 500, 8 + i % 3 * 3, 8 + i % 3 * 3, 'rgba(220,250,255,.5)', { lift: 0, shadow: 0, texture: false }); } }); }
        else { const cam = S.mv(u - rob, D - rob, { x: -120, y: 0, z: 1.0 }, { x: 80, y: 20, z: 1.1 });
          E.sky(cam, t, 'carib', { seed: 44 }); E.seaBack(cam, t, 'carib', 600);
          S.layer(cam, .8, () => { E.ship(1400, 760, .5, t, { masts: 1, flag: 'spain', col: '#6a4a2a' }); E.barge(560, 860, .9, t, { crew: () => pir.slice(0, 3).forEach((p, i) => K.character(E_person(p.seed, p.o), -180 + i * 160, -118, { time: t + i, scale: .8, turn: .4, expr: 'grin', look: [1, 0], hold: i === 1 ? [null, pistol] : null, pose: i === 1 ? { sh: [.2, 1.6], el: [.2, .1] } : undefined })) });
            { const c = C(); c.save(); c.beginPath(); c.rect(900, -600, 500, 1340 + Math.sin(t * 2) * 4); c.clip(); for (let i = 0; i < 2; i++) { const p = E_person(5300 + i, { kind: 'sailor' }); K.character({ ...p, hat: 'round', hatCol: '#6a5a3a' }, 1050 + i * 140, 860, { time: t + i, scale: .8, turn: -.4, flip: true, expr: 'scared', pose: { sh: [2.7, 2.7], el: [.2, .2] } }); } c.restore(); for (let i = 0; i < 2; i++) K.ellipse(1050 + i * 140, 742, 70, 10, 'rgba(240,250,250,.55)', { lift: 0, shadow: 0, texture: false }); } });
          E.seaFront(cam, t, 'carib', 880, 1, { amp: 6 });
          S.label('NEVER BACK TO HONEST WORK', 960, 1000, seg(u, never, never + .6), { align: 'center', size: 30 }); }
        S.label('DIVING FOR SILVER', 70, 106, seg(u, .3, .9) * (1 - seg(u, rob - .3, rob))); S.label('…OR ROBBING THE DIVERS', 70, 106, seg(u, rob, rob + .6) * (1 - seg(u, never - .3, never)));
      } },
    // Nassau: no governor, no law
    { id: 'nassau', at: 'They set up camp', tr: 'wipe', draw(u, D, t) {
        const R = rel('They set up camp'), nm = R('A place called Nassau'), cam = u < nm ? S.mv(u, nm, { x: -600, y: -20, z: 2.0 }, { x: -690, y: 0, z: 3.0 }) : S.mv(u - nm, D - nm, { x: -690, y: 0, z: 3.0 }, { x: -690, y: 0, z: 3.4 });
        E.atlas(cam, t, { marks: [{ x: 270, y: 540, label: 'NASSAU', k: seg(u, nm, nm + .5), size: 14, col: '#8a1c14' }, { x: 300, y: 500, label: 'THE BAHAMAS', k: seg(u, R('in the Bahamas'), R('in the Bahamas') + .5) * (1 - seg(u, nm - .3, nm)), size: 12 }],
          extra: () => { const k = seg(u, nm, nm + .8); if (k > 0) { C().save(); C().globalAlpha = k; E.flag(270, 526, 14, t, 'jolly'); C().restore(); } } });
        S.label('NO GOVERNOR', 70, 106, seg(u, R('no governor'), R('no governor') + .5), { size: 34 }); S.label('NO LAW', 70, 190, seg(u, R('and no law'), R('and no law') + .5), { size: 34, paper: '#e8c8b0' });
      } },
    // spring 1716: a sloop comes over the horizon
    { id: 'sloop', at: 'In the spring of 1716', tr: 'wipe', draw(u, D, t) {
        const R = rel('In the spring of 1716'), fast = R('Fast, low'), cam = S.mv(u, D, { x: 0, y: -40, z: 1.0 }, { x: 120, y: 20, z: 1.15 });
        E.deck(cam, t, { pal: 'carib', guns: false, props: false, mastX: 200, far: () => { const f = seg(u, .3, D); E.ship(lerp(1500, 1250, f), 600 + f * 60, lerp(.08, .42, ease(f)), t, { masts: 1, col: '#2a2420', flag: null, deckCrew: f > .5 ? 8 : 0, roll: .03, seed: 51 }); },
          front: () => { K.character(tomS, 1500, 1080, { time: t, scale: 1.15, turn: -.5, flip: true, expr: u > fast ? 'worried' : 'neutral', look: [-.4, -.6] }); K.character(E_person(1502, { kind: 'sailor' }), 1750, 1090, { time: t + 1, scale: 1.1, turn: -.5, flip: true, expr: 'worried', look: [-.5, -.5], pose: { sh: [.2, 2.5], el: [.2, 1.8] } }); } });
        S.label('SPRING 1716', 70, 106, seg(u, .3, 1.0)); S.label('FAST  ·  LOW  ·  CROWDED', 70, 190, seg(u, fast, fast + .6), { size: 28 });
      } },
    // the flag runs up: black, with a white skull
    { id: 'flag', at: 'It runs up a flag', tr: 'wipe', grade: { vig: 'rgba(10,8,6,.55)' }, draw(u, D, t) {
        const R = rel('It runs up a flag'), bl = R('Black. With'), jr = R('The crew call it'), cam = S.mv(u, D, { x: 0, y: 80, z: 1.0 }, { x: 0, y: -40, z: 1.2 });
        E.sky(cam, t, 'carib', { seed: 52, nClouds: 5 });
        S.layer(cam, 1, () => { K.rect(1040, -200, 26, 1500, '#4a3424', { lift: 6, key: 'fmast' }); const up = ease(seg(u, .2, bl + .3)); const c = C(); c.save(); c.translate(1053, lerp(1100, 200, up));
          if (u < bl - .3) { K.poly([[0, 0], [60, -10], [50, 30], [0, 24]], '#1a1a1a', { lift: 4, key: 'fbund' }); } else { c.save(); c.translate(0, 0); E.flag(0, 0, lerp(80, 620, ease(seg(u, bl - .3, bl + .5))), t * 1.5, 'jolly'); c.restore(); } c.restore();
          K.line([[1070, -200], [1070, 1300]], '#c8b890', 3); });
        S.label('BLACK', 70, 106, seg(u, bl, bl + .4), { size: 40 }); S.label('A WHITE SKULL', 70, 190, seg(u, R('With a white skull'), R('With a white skull') + .4), { size: 32 });
        S.label('THE JOLLY ROGER', 1850, 980, seg(u, jr + .8, jr + 1.4), { align: 'right', size: 40 });
      } },
    // the captain wants to fight; the crew looks at the deck; nobody moves; the colours come down
    { id: 'nobody', at: 'Your captain wants to fight', tr: 'wipe', draw(u, D, t) {
        const R = rel('Your captain wants to fight'), look = [R('The crew looks at him'), R('and then at the flag'), R('and then at the deck')], nm = R('Nobody moves'), sur = R('The Prosperity surrenders');
        const cam = u < nm ? S.mv(u, nm, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.12 }) : u < sur ? S.mv(u - nm, sur - nm, { x: 0, y: 30, z: 1.12 }, { x: 0, y: 40, z: 1.16 }) : S.mv(u - sur, D - sur, { x: 300, y: -200, z: 1.5 }, { x: 320, y: -140, z: 1.6 });
        const lk = u < look[0] ? 0 : u < look[1] ? 1 : u < look[2] ? 2 : 3;
        E.deck(cam, t, { pal: 'carib', guns: true, mastX: 1560, front: () => {
          const fd = seg(u, sur + .3, sur + 2.5); C().save(); C().translate(1600, -40 + fd * 420); E.flag(0, 0, 200, t, 'union'); C().restore();
          K.character(CAST.merchCap, 960, 1040, { time: t, scale: 1.2, expr: u > nm + 1 ? 'shocked' : 'shout', talk: u < look[0] ? Math.abs(Math.sin(t * 9)) * .7 : 0, look: [u > look[0] ? Math.sin(t) * .5 : 0, 0], pose: u < nm ? { sh: [.3, 2.5], el: [.2, .2] } : { sh: [.2, .2], el: [.2, .2] }, hold: u < nm ? [null, cutlass] : null });
          crewP.slice(0, 6).forEach((p, i) => { if (i === 2 || i === 3) return; const x = [180, 460, 0, 0, 1440, 1720][i], dir = x < 960 ? 1 : -1;
            K.character(i === 1 ? tomS : i === 4 ? CAST.sam : E_person(p.seed, p.o), x, 1060, { time: t + i, scale: 1.1, turn: dir * .3, flip: dir < 0, expr: lk === 3 ? 'tired' : 'worried', look: lk === 0 ? [0, 0] : lk === 1 ? [dir * .8, 0] : lk === 2 ? [dir * .4, -1] : [dir * .2, 1], headTilt: lk === 3 ? .15 : 0 }); }); } });
        S.label('NOBODY MOVES', 960, 1000, seg(u, nm, nm + .4) * (1 - seg(u, sur - .3, sur)), { align: 'center', size: 36 });
        S.label('SURRENDERS WITHOUT A SHOT', 70, 106, seg(u, sur + .3, sur + 1), { size: 32 });
      } },
    // boarding: pistols, cutlasses; nobody killed
    { id: 'board', at: 'The pirates come aboard', tr: 'wipe', draw(u, D, t) {
        const R = rel('The pirates come aboard'), nk = R("But they don't kill"), cam = S.mv(u, D, { x: 200, y: 60, z: 1.15 }, { x: -100, y: 20, z: 1.05 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1700, front: () => { pir.slice(0, 6).forEach((p, i) => { const a = .2 + i * .45, f = seg(u, a, a + .9), x = 300 + i * 260, y = lerp(760, 1060, ease(f));
            if (f <= 0) return; K.character(E_person(p.seed, p.o), x, y, { time: t + i, scale: 1.1, turn: (i % 2 ? -.3 : .3), flip: i % 2 === 1, expr: u > nk ? 'grin' : 'shout', talk: u < nk ? Math.abs(Math.sin(t * 8 + i)) * .6 : 0, look: [0, 0], pose: { sh: [.3, 1.8 + Math.sin(t * 5 + i) * .3], el: [.2, .3] }, hold: [null, i % 2 ? pistol : cutlass] }); }); } });
        S.label('PISTOLS  ·  CUTLASSES', 70, 106, seg(u, R('with pistols'), R('with pistols') + .5) * (1 - seg(u, nk - .3, nk)));
        S.label("…BUT THEY DON'T KILL ANYONE", 960, 1000, seg(u, nk, nk + .6), { align: 'center', size: 32 });
      } },
    // Evan Price: "How does your captain treat you?"; silence; Sam steps forward
    { id: 'price', at: 'Their quartermaster', tr: 'wipe', draw(u, D, t) {
        const R = rel('Their quartermaster'), q = R('"How does your captain'), sil = R('Silence.'), sam = R('Then Sam Hatch steps');
        const talk = S.talk(S.T('Their quartermaster') - .15 + u, '"How does your captain treat you?"');
        const cam = u < q ? S.mv(u, q, { x: -200, y: 20, z: 1.05 }, { x: 100, y: 0, z: 1.12 }) : u < sil ? S.mv(u - q, sil - q, { x: 420, y: -120, z: 1.6 }, { x: 440, y: -110, z: 1.7 }) : S.mv(u - sil, D - sil, { x: -140, y: 20, z: 1.15 }, { x: -60, y: 20, z: 1.2 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1500, front: () => {
          const line = [E_person(crewP[0].seed, crewP[0].o), tomS, CAST.sam, E_person(crewP[3].seed, crewP[3].o), E_person(crewP[5].seed, crewP[5].o)];
          line.forEach((ch, i) => { const step = i === 2 ? seg(u, sam, sam + 1) : 0; K.character(ch, 200 + i * 190, 1050 + step * 30, { time: t + i, scale: 1.0, turn: .2 + step * .2, expr: i === 2 && u > sam ? 'angry' : 'worried', look: [.8, u > sil && u < sam ? .4 : 0], pose: step > 0 && step < 1 ? walkPose(t, 5) : undefined }); });
          K.character(CAST.price, 1400, 1060, { time: t, scale: 1.35, turn: -.35, flip: true, expr: u > sam ? 'cold' : 'neutral', talk, look: [-1, 0], pose: { sh: [.4, .4], el: [1.7, 1.7] } }); } });
        S.label('QUARTERMASTER  ·  EVAN PRICE', 70, 106, seg(u, R('a big Welshman'), R('a big Welshman') + .7) * (1 - seg(u, q - .3, q)));
        S.label('SILENCE', 960, 1000, seg(u, sil, sil + .4) * (1 - seg(u, sam - .3, sam)), { align: 'center', size: 36 });
        S.label('HIS BROKEN JAW', 70, 106, seg(u, R('with his broken jaw'), R('with his broken jaw') + .5), { size: 30 });
      } },
    // the captain at the mainmast; Sam counts
    { id: 'lashes', at: 'The pirates listen', tr: 'wipe', grade: { vig: 'rgba(20,10,4,.6)' }, draw(u, D, t) {
        const R = rel('The pirates listen'), tie = R('Then they tie your captain'), cnt = R('Sam counts out loud');
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.1 });
        S.sky('#5a4a40', '#a88a6a'); S.layer(cam, 1, () => { K.rect(1250, -100, 90, 1300, '#1a120c', { lift: 0, shadow: 0, key: 'lmast' });
          if (u > tie) { const hit = (u * 1.3) % 1; S.silhouette(() => { K.character(CAST.merchCap, 1295, 1060, { time: t, scale: 1.2, pose: { sh: [2.9, 2.9], el: [0, 0] } }); K.character(CAST.price, 1700, 1080, { time: t, scale: 1.25, flip: true, pose: { sh: [.2, lerp(2.8, .6, Math.min(1, hit * 3))], el: [.1, .1] } }); }, 'rgba(14,8,6,.92)'); }
          else S.silhouette(() => pir.slice(0, 5).forEach((p, i) => K.character(E_person(p.seed, p.o), 400 + i * 260, 1060, { time: t + i, scale: 1.1, turn: .3 })), 'rgba(14,8,6,.92)');
          const c = C(); c.save(); c.translate(520, 600); c.scale(2.4, 2.4); K.head(CAST.sam, u > cnt ? K.EXPR.cold : K.EXPR.angry, { time: t, turn: .4, look: [1, 0], talk: u > cnt ? Math.abs(Math.sin(t * 5)) * .6 : 0 }); c.restore(); });
        if (u > cnt) { const n = Math.floor((u - cnt) * 2.4) + 1; S.text(String(n), 1560, 240, { font: S.font(160), col: '#f2e6cc', alpha: .9 }); }
        S.label('THE SAME NUMBER OF LASHES', 960, 1000, seg(u, R('exactly the same number'), R('exactly the same number') + .6), { align: 'center', size: 30 });
      } },
    // Price turns to you: "a vote, and an equal share"
    { id: 'offer', at: 'Then Price turns to you', tr: 'wipe', draw(u, D, t) {
        const R = rel('Then Price turns to you'), q = R('"We\'re short of hands,"'), vote = R('gets a vote');
        const talk = S.talk(S.T('Then Price turns to you') - .15 + u, '"We\'re short of hands," he says. "Nobody\'s forced. But whoever comes with us gets a vote, and an equal share."');
        const cam = u < q ? S.mv(u, q, { x: 0, y: 0, z: 1.05 }, { x: 200, y: -60, z: 1.35 }) : S.mv(u - q, D - q, { x: 200, y: -60, z: 1.35 }, { x: 280, y: -100, z: 1.55 });
        E.deck(cam, t, { pal: 'carib', guns: false, mastX: 300, front: () => {
          K.character(CAST.price, 1240, 1060, { time: t, scale: 1.35, turn: lerp(.3, -.35, seg(u, 0, 1)), flip: u > .5, expr: u > vote ? 'warm' : 'neutral', talk, look: [-1, .1], pose: u > vote ? { sh: [.3, 1.4], el: [.2, .3] } : { sh: [.4, .4], el: [1.7, 1.7] } });
          K.character(tomS, 760, 1060, { time: t, scale: 1.15, turn: .35, expr: u > vote ? 'shocked' : 'worried', look: [1, -.3] }); } });
        S.label('NOBODY IS FORCED', 70, 106, seg(u, R('"Nobody\'s forced.'), R('"Nobody\'s forced.') + .5) * (1 - seg(u, vote - .3, vote)));
        S.label('A VOTE', 70, 106, seg(u, vote, vote + .4), { size: 40 }); S.label('AN EQUAL SHARE', 70, 190, seg(u, R('and an equal share'), R('and an equal share') + .4), { size: 32 });
      } },
    // the choice: a vote; seven years; father's voice; the flag; step forward
    { id: 'choice', at: 'A vote.', tr: 'dip', draw(u, D, t) {
        const R = rel('A vote.'), yrs = R("You've been at sea"), dad = R("Your father's voice"), fl = R("You look past Price's"), step = R('And you step forward');
        const kDad = seg(u, dad, dad + .8) * (1 - seg(u, fl, fl + .6));
        if (u < fl) { const cam = S.mv(u, fl, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 30, z: 1.25 });
          S.fill('#1e1812'); S.layer(cam, 1, () => { if (kDad > 0) E.ghost(kDad * .5, () => K.character(CAST.father, 1450, 1250, { time: t, scale: 2.0, turn: -.3, flip: true, expr: 'tired', look: [-1, 0] }));
            const c = C(); c.save(); c.translate(860, 560); c.scale(2.8, 2.8); K.head(tomS, u > dad ? K.EXPR.worried : K.EXPR.neutral, { time: t, turn: .1, look: u > dad ? [.2, .9] : [0, 0] }); c.restore(); S.glow(860, 560, 500, 'rgba(255,220,170,A)', .25, 'screen'); });
          if (kDad > 0) { S.text('Head down.', 1400, 260, { font: S.font(64, 'italic'), col: '#d8ccb0', alpha: kDad * seg(u, R('Head down.'), R('Head down.') + .4) }); S.text('Hands on the rope.', 1400, 360, { font: S.font(64, 'italic'), col: '#d8ccb0', alpha: kDad * seg(u, R('Hands on the rope.'), R('Hands on the rope.') + .4) }); }
          S.label('A VOTE', 70, 106, seg(u, .1, .5) * (1 - seg(u, yrs - .3, yrs)), { size: 40 }); S.label('7 YEARS AT SEA  ·  NOBODY EVER ASKED', 70, 106, seg(u, yrs, yrs + .6) * (1 - seg(u, dad - .3, dad)), { size: 30 }); }
        else if (u < step) { const cam = S.mv(u - fl, step - fl, { x: 0, y: 60, z: 1.0 }, { x: 0, y: -80, z: 1.2 });
          E.sky(cam, t, 'carib', { seed: 53 }); S.layer(cam, 1, () => { C().save(); C().translate(1150, 240); E.flag(0, 0, 620, t * 1.6, 'jolly'); C().restore(); K.rect(1130, 180, 22, 1200, '#4a3424', { lift: 6, key: 'fpole' });
            const c = C(); c.save(); c.translate(560, 1100); c.scale(3.2, 3.2); K.head(CAST.price, K.EXPR.neutral, { time: t, turn: -.5, look: [-.2, 0] }); c.restore(); }); }
        else { const cam = S.mv(u - step, D - step, { x: 0, y: 40, z: 1.15 }, { x: 0, y: 0, z: 1.0 });
          E.deck(cam, t, { pal: 'carib', guns: false, mastX: 1700, front: () => { const f = seg(u, step + .2, step + 1.4);
            [[300, crewP[0]], [540, null], [780, crewP[3]], [1020, crewP[5]]].forEach(([x, p], i) => K.character(p ? E_person(p.seed, p.o) : tomS, x + (p ? 0 : f * 200), 1040 + (p ? 0 : f * 40), { time: t + i, scale: p ? 1.0 : 1.05 + f * .1, turn: .3, expr: p ? 'shocked' : 'cold', look: p ? [.6, 0] : [1, -.3], pose: !p && f > 0 && f < 1 ? walkPose(t, 5) : undefined }));
            K.character(CAST.price, 1400, 1060, { time: t, scale: 1.35, turn: -.35, flip: true, expr: f > .8 ? 'grin' : 'neutral', look: [-1, 0] }); } }); }
      } },
  ];
})();
