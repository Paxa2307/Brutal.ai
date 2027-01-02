// CHAPTER XII — EXECUTION DOCK (1723). Tasteful: no body is ever shown; the key beat is "Head up".
(function () {
  const T = S.T, C = () => K.ctx(), clamp = E.clamp;
  const rel = at => ph => T(ph) - T(at) + .15;
  const walkPose = (t, sp = 6, ph = 0) => ({ legs: 'walk', phase: t * sp + ph, sh: [Math.sin(t * sp + ph) * .3, -Math.sin(t * sp + ph) * .3], el: [.2, .2] });
  const tom = CAST.tom27, mar = CAST.marshal, chap = CAST.chaplain, mom = CAST.motherOld, boy = CAST.boy12;
  const ned40 = { ...CAST.ned25, name: 'Ned, 43', age: 43, hairCol: '#a8a090', browCol: '#8a8278', stubble: 1 };
  const crowdRows = E.rows(12200, 3, 12, 1060, { x0: -120, dx: 190, dy: 52, kinds: ['sailor', 'town', 'town'] });
  const crowd = (t, o = {}) => crowdRows.forEach((p, i) => { const sc = (o.s || .9) - (1060 - p.y) / 500; K.character(E_person(p.seed, p.o), p.x + (o.dx || 0), p.y + (o.dy || 0), { time: t + i * .37, scale: sc, turn: Math.sin(i * 1.3) * .4, expr: o.expr || ['neutral', 'worried', 'grin', 'shout', 'neutral'][i % 5], talk: o.quiet ? 0 : Math.abs(Math.sin(t * 6 + i)) * .35, look: o.look || [Math.sin(i * 2.1) * .6, -.2] }); });
  window.SB = [
    { id: 'card', t0: 0, grade: { vig: 'rgba(20,10,4,.65)' }, draw(u, D, t) {
        E.logCard(u, t, { num: 'XII', title: 'Execution Dock', year: '1723', place: 'Wapping', rank: '', oldRank: 'Prisoner', history: [['1705', 'Wapping', 'Mudlark'], ['1708', 'the Hannah', 'Boy'], ['1711', 'the Dragon', 'Privateer'], ['1713', 'merchant ships', 'Able Seaman'], ['1716', 'the Defiance', 'Pirate'], ['1717', 'Nassau', 'Gunner'], ['1718', 'the Defiance', 'Quartermaster'], ['1720', 'the Fortune', 'Captain'], ['1722', 'the Old Bailey', 'Prisoner']], sub: 'Age twenty-seven', remark: '', titleSize: 64 });
      } },
    // a prisoner waits / one last procession: the Marshalsea, the cart, the silver oar
    { id: 'cart', at: 'A prisoner waits.', tr: 'wipe', grade: { vig: 'rgba(14,12,10,.55)' }, draw(u, D, t) {
        const R = rel('A prisoner waits.'), proc = R('A pirate in London gets'), morn = R('On the morning of the hanging'), oar = R('In front of it walks'), know = R("That's how everyone knows");
        if (u < morn) { const cam = S.mv(u, morn, { x: 0, y: 0, z: 1.2 }, { x: 0, y: 0, z: 1.3 }); S.fill('#1c1a18'); S.layer(cam, 1, () => { const c = C(); S.glow(760, 300, 300, 'rgba(220,220,230,A)', .35, 'screen'); K.rect(660, 200, 200, 200, '#9aa4ac', { lift: 0, shadow: 0, key: 'mwin' }); for (let i = 0; i < 4; i++) K.rect(680 + i * 50, 200, 10, 200, '#2a2a2a', { lift: 2, key: 'mbar' + i });
            K.rect(-300, 960, 2520, 400, '#2e2a26', { lift: 0, shadow: 0, key: 'mfl' }); for (let i = 0; i < 9; i++) K.rect(-200 + i * 300, 160, 6, 800, 'rgba(0,0,0,.25)', { lift: 0, shadow: 0, key: 'mst' + i }); K.rect(640, 900, 560, 40, '#4a3a2c', { lift: 5, key: 'mbench' }); K.rect(670, 930, 24, 80, '#3a2c20', { lift: 3, key: 'mbl' }); K.rect(1150, 930, 24, 80, '#3a2c20', { lift: 3, key: 'mbr' });
            K.character(tom, 900, 1060, { time: t, scale: 1.25, turn: -.2, expr: 'tired', look: [-.6, -.6], pose: { legs: 'sit', sh: [.3, .3], el: [-1.2, -1.2] } }); });
          S.label('THE MARSHALSEA', 70, 106, seg(u, .3, .9)); S.label('ONE LAST PROCESSION', 70, 190, seg(u, proc, proc + .5), { size: 30 }); }
        else { const cam = S.mv(u - morn, D - morn, { x: -200, y: 40, z: 1.15 }, { x: 160, y: 20, z: 1.0 });
          E.wapping(cam, t, { front: () => { const x = lerp(300, 1100, seg(u, morn, D));
            E.cart(x, 1060, 1.0, t, { riders: () => { K.character(tom, 0, -150, { time: t, scale: .95, expr: 'tired', look: [.4, 0], pose: { sh: [.3, .3], el: [-1.2, -1.2] } }); K.character(chap, -160, -150, { time: t, scale: .9, expr: 'sad', look: [.6, .3] }); } });
            if (u > oar - .5) { const mx = x + 560; E.oar(mx + 95, 900, 1.0, .12); K.character(mar, mx, 1060, { time: t, scale: 1.1, turn: .4, expr: 'cold', look: [1, 0], pose: { ...walkPose(t, 4), sh: [.2, .9], el: [.2, 1.3] } }); } } });
          S.label('THE HANGMAN\'S CART', 70, 106, seg(u, .2, .8) * (1 - seg(u, oar - .3, oar)), { size: 32 }); S.label('THE SILVER OAR', 70, 106, seg(u, oar + .5, oar + 1), { size: 36 }); S.label('THE SIGN OF THE ADMIRALTY', 70, 190, seg(u, know, know + .5), { size: 28 }); }
      } },
    // across London Bridge; the crowd; ten thousand
    { id: 'bridge', at: 'The cart rolls across London Bridge', tr: 'wipe', draw(u, D, t) {
        const R = rel('The cart rolls across London Bridge'), big = R('The crowd is enormous'), kinds = R('Sailors, fishwives'), ten = R('Ten thousand people');
        if (u < big) { const cam = S.mv(u, big, { x: -300, y: 20, z: 1.05 }, { x: 200, y: 20, z: 1.1 });
          E.bridge(cam, t, { front: () => { const x = lerp(200, 1300, seg(u, 0, big)); E.cart(x, 1080, 1.0, t, { riders: () => K.character(tom, 0, -150, { time: t, scale: .95, expr: 'tired', look: [-.4, -.5] }) }); E.oar(x + 655, 920, 1.0, .12); K.character(mar, x + 560, 1080, { time: t, scale: 1.1, turn: .4, expr: 'cold', pose: { ...walkPose(t, 4), sh: [.2, .9], el: [.2, 1.3] } }); } });
          S.label('LONDON BRIDGE', 70, 106, seg(u, .3, .9)); }
        else { const cam = u < ten ? S.mv(u - big, ten - big, { x: 0, y: 80, z: 1.3 }, { x: 0, y: 40, z: 1.1 }) : S.mv(u - ten, D - ten, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -40, z: .78 });
          E.wapping(cam, t, { front: () => { crowd(t, { s: 1.0 }); for (let i = 0; i < 4; i++) { const x = 200 + i * 520; E.barrel(x, 900, .8); K.character(E_person(12300 + i, { kind: 'town', extra: { age: 10, headR: 60, scale: .7, bodyH: 146, legH: 98, hat: null } }), x, 800, { time: t + i, scale: .7, expr: 'grin', look: [Math.sin(i) * .6, -.3] }); } } });
          ['SAILORS', 'FISHWIVES', 'APPRENTICES', 'PICKPOCKETS', 'CHILDREN ON BARRELS'].forEach((w, i) => { const a = R(['Sailors,', 'fishwives,', 'apprentices,', 'pickpockets,', 'children standing on barrels'][i]); S.label(w, 70 + (i % 3) * 330, 106 + Math.floor(i / 3) * 80, seg(u, a, a + .3) * (1 - seg(u, ten - .3, ten)), { size: 26 }); });
          S.text('10,000', 960, 250, { font: S.font(180), col: '#f4ecd8', alpha: seg(u, ten, ten + .6) }); }
      } },
    // boys sell the broadside: The Last Dying Words of Captain Thomas Cole. Your name, printed.
    { id: 'words', at: 'Boys run alongside the cart', tr: 'wipe', draw(u, D, t) {
        const R = rel('Boys run alongside the cart'), tl = R('The Last Dying Words'), didnt = R("You didn't write them"), there = R('But there it is'), name = R('Your name, printed');
        if (u < tl) { const cam = S.mv(u, tl, { x: 0, y: 40, z: 1.15 }, { x: 80, y: 40, z: 1.2 }); E.wapping(cam, t, { front: () => { for (let i = 0; i < 3; i++) K.character(E_person(12400 + i, { kind: 'town', extra: { age: 11, headR: 60, scale: .72, bodyH: 150, legH: 100, hat: 'knit' } }), 400 + i * 420 + Math.sin(t * 2 + i) * 30, 1060, { time: t + i, scale: .8, turn: .4, expr: 'shout', talk: Math.abs(Math.sin(t * 8 + i)), look: [1, -.2], pose: { ...walkPose(t, 9, i), sh: [.3, 2.4], el: [.2, .6] }, hold: [null, () => K.rect(-40, -60, 80, 100, '#ece2c8', { lift: 3, key: 'bs' + i })] }); } }); S.label('A PENNY', 70, 106, seg(u, .4, 1), { size: 34 }); }
        else { const cam = u < there ? S.mv(u - tl, there - tl, { x: 0, y: -80, z: 1.0 }, { x: 0, y: -40, z: 1.05 }) : S.mv(u - there, D - there, { x: 0, y: 40, z: 1.3 }, { x: 0, y: 40, z: 1.6 }); S.fill('#2a241c');
          S.layer(cam, 1, () => { E.broadside(960, 560, 1.05, { name: 'THOMAS COLE', k: seg(u, R('Captain Thomas Cole'), R('Captain Thomas Cole') + 1.2) }); });
          S.label('"THE WAPPING PIRATE"', 960, 1010, seg(u, R('the Wapping Pirate'), R('the Wapping Pirate') + .5) * (1 - seg(u, didnt - .3, didnt)), { align: 'center', size: 30 });
          S.label("HE CAN'T READ IT", 70, 106, seg(u, didnt + .5, didnt + 1) * (1 - seg(u, name - .3, name)), { size: 30 }); S.label('PRINTED  ·  FOR THE FIRST TIME', 70, 106, seg(u, name + .3, name + .9), { size: 30 }); }
      } },
    // Execution Dock: a gallows on the mud at low water; three tides; a short rope
    { id: 'dock', at: "Execution Dock isn't really a dock", tr: 'dip', grade: { vig: 'rgba(14,12,10,.6)' }, draw(u, D, t) {
        const R = rel("Execution Dock isn't really a dock"), mud = R("It's a wooden gallows"), tides = R('They hang pirates at low water'), three = R('until three tides'), rope = R('The rope for pirates is short'), drop = R("There's no drop"), dance = R('The crowd calls what happens next');
        if (u < rope) { const cam = S.mv(u, rope, { x: 200, y: 60, z: 1.2 }, { x: -60, y: 20, z: 1.0 }); const tide = u < three ? .04 : lerp(.04, .8, (Math.sin((u - three) * 1.5 - 1.57) + 1) / 2);
          E.thames(cam, t, { pal: 'grey', tide, stairsX: 240, front: () => { E.gallows(1200, 1040, 1.0, t, { rope: u > rope - .5 }); } });
          const c = C(); if (u > tides) { c.save(); c.setLineDash([14, 10]); c.strokeStyle = 'rgba(160,30,20,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(200, 880); c.lineTo(1800, 880); c.stroke(); c.restore(); S.label('LOW-TIDE MARK', 1800, 840, seg(u, tides, tides + .5), { size: 22, align: 'right' }); }
          S.label('ON THE MUD', 70, 106, seg(u, mud, mud + .5) * (1 - seg(u, three - .3, three)), { size: 34 }); if (u > three) S.text(((n) => n === 1 ? '1 TIDE' : n + ' TIDES')(Math.min(3, 1 + Math.floor((u - three) / 1.2))), 960, 220, { font: S.font(110), col: '#f4ecd8', alpha: seg(u, three, three + .4) }); }
        else { const cam = S.mv(u - rope, D - rope, { x: 0, y: -100, z: 1.6 }, { x: 0, y: -160, z: 1.9 }); S.sky('#8a8c8a', '#c0c2bc');
          S.layer(cam, 1, () => { E.gallows(960, 1200, 1.4, t, {}); }); S.fill('rgba(20,18,16,.2)');
          S.label('A SHORT ROPE', 70, 106, seg(u, .2, .7) * (1 - seg(u, drop - .3, drop)), { size: 34 }); S.label('NO DROP', 70, 106, seg(u, drop + .2, drop + .6) * (1 - seg(u, dance - .3, dance)), { size: 36 });
          S.label('"THE MARSHAL\'S DANCE"', 70, 106, seg(u, R('"the Marshal\'s dance"'), R('"the Marshal\'s dance"') + .5), { size: 34, paper: '#e8c8b0' }); }
      } },
    // you look at the river: children in the mud looking for nails; your mother in the crowd. She didn't wave.
    { id: 'river', at: 'You look at the river', tr: 'dip', draw(u, D, t) {
        const R = rel('You look at the river'), kids = R('There are children down in the mud'), mum = R('Somewhere behind you'), wave = R("She didn't wave");
        if (u < mum) { const cam = S.mv(u, mum, { x: 0, y: -60, z: 1.0 }, { x: 60, y: 60, z: 1.3 }); E.thames(cam, t, { pal: 'grey', tide: .04, stairsX: 240, front: () => { for (let i = 0; i < 4; i++) K.character(E_person(12500 + i, { extra: { age: 9, headR: 60, scale: .7, bodyH: 146, legH: 98, hat: null, outfit: 'rags', shirt: '#a89a80', shoes: '#d8ac8a' } }), 600 + i * 260, 1060, { time: t + i, scale: .75, turn: Math.sin(i) * .4, expr: 'neutral', look: [0, .9], pose: { legs: 'kneel', sh: [.9 + Math.sin(t * 3 + i) * .2, .7], el: [.4, .6] } }); } });
          S.label('CHILDREN IN THE MUD', 70, 106, seg(u, kids + .3, kids + .9), { size: 32 }); S.label('LOOKING FOR NAILS', 70, 190, seg(u, R('looking for nails'), R('looking for nails') + .5), { size: 28 }); }
        else { const cam = S.mv(u - mum, D - mum, { x: 0, y: 40, z: 1.2 }, { x: 80, y: 20, z: 1.45 }); E.wapping(cam, t, { front: () => { crowd(t, { quiet: true, expr: 'neutral', look: [0, -.2] }); C().save(); C().fillStyle = 'rgba(20,16,14,.45)'; C().fillRect(-600, 0, 3200, 1400); C().restore(); S.glow(1040, 800, 320, 'rgba(255,240,210,A)', .35, 'screen'); K.character(mom, 1040, 1100, { time: t, scale: 1.05, turn: .1, expr: u > wave ? 'crying' : 'sad', look: [.2, -.2], pose: { sh: [.3, .3], el: [-1.4, -1.4] } }); } });
          S.label('YOUR MOTHER', 70, 106, seg(u, .4, 1), { size: 34 }); }
      } },
    // the chaplain asks; you think: the jar, the barrel, the cups, the beach, the small hand
    { id: 'think', at: 'The chaplain asks', tr: 'dip', grade: { vig: 'rgba(14,12,10,.55)' }, draw(u, D, t) {
        const R = rel('The chaplain asks'), th = R('You think about eleven'), jar = R('eleven shillings in a jar'), bar = R('About the paper on a barrel'), cups = R('About fifty cups'), beach = R('About a beach in Nassau'), hand = R('and a small hand waving'), five = R('and a boy who is five'), sea = R('That\'s what they say'), tru = R("It's even true");
        if (u < th) { const cam = S.mv(u, th, { x: 0, y: -40, z: 1.4 }, { x: 0, y: -60, z: 1.55 }); S.sky('#8a8c8a', '#c0c2bc'); S.layer(cam, 1, () => { S.silhouette(() => E.gallows(1500, 1100, 1.2, t, {}), 'rgba(60,56,52,.55)'); const cc = C(); cc.fillStyle = 'rgba(70,66,62,.5)'; for (let i = 0; i < 30; i++) { const x = -200 + i * 80; cc.beginPath(); cc.ellipse(x, 830 + (i % 3) * 8, 26, 30, 0, 0, 7); cc.fill(); cc.beginPath(); cc.ellipse(x, 930 + (i % 3) * 8, 44, 70, 0, 0, 7); cc.fill(); } K.rect(-300, 1000, 2500, 300, '#5a544a', { lift: 0, shadow: 0, key: 'sgr' }); K.character(chap, 700, 1060, { time: t, scale: 1.1, turn: .3, expr: 'sad', talk: u < R('if you have anything') + 1.2 ? Math.abs(Math.sin(t * 7)) * .35 : 0, look: [1, -.1], hold: [() => K.rect(-30, -20, 60, 40, '#2a1c12', { lift: 3, key: 'cbib' }), null] }); K.character(tom, 1140, 1060, { time: t, scale: 1.15, turn: -.3, flip: true, expr: 'tired', look: [-.3, .7], headTilt: .2, pose: { sh: [.15, .15], el: [.2, .2] } }); }); }
        else { const beats = [[jar, 0], [bar, 1], [cups, 2], [beach, 3], [hand, 4], [five, 5], [sea, 6]].filter(([a]) => u >= a - .2), b = beats.length ? beats[beats.length - 1][1] : -1, st = b >= 0 ? [jar, bar, cups, beach, hand, five, sea][b] : th, lu = u - st;
          const cam = { x: Math.sin(t * .5) * 20, y: 0, z: 1.05 + lu * .04, r: 0 };
          if (b <= 0) { S.fill('#2a2018'); S.layer(cam, 1, () => { K.rect(-300, 820, 2520, 400, '#5a4430', { lift: 6, key: 'jtab' }); S.glow(760, 300, 500, 'rgba(255,220,160,A)', .3, 'screen'); E.jar(960, 820, 2.6, 11); }); }
          else if (b === 1) { S.fill('#3a2414'); S.layer(cam, 1, () => { E.barrel(960, 1000, 2.6); const c = C(); c.save(); c.translate(960, 640); c.rotate(-.05); K.rect(-260, -170, 520, 340, '#eee0bc', { lift: 6, key: 'bpap' }); ['Evan Price', 'Thomas Cole', 'Q', 'Saml. Hatch', 'X', 'J. Rowe'].forEach((n, i) => E.inkWrite(n, -140 + (i % 2) * 280, -100 + Math.floor(i / 2) * 90, 1, 34, i === 1 ? '#7a1c14' : '#2a1a10')); c.restore(); }); }
          else if (b === 2) { S.fill('#2a1c12'); S.layer(cam, 1, () => { const bt = Math.abs(Math.sin(t * Math.PI * 2)); S.glow(960, 300, 700, 'rgba(255,200,120,A)', .25, 'screen'); K.rect(-300, 760, 2520, 50, '#6a5a40', { lift: 8, key: 'ctab' }); K.rect(-300, 810, 2520, 400, '#4a3a28', { lift: 0, shadow: 0, key: 'ctab2' });
            const cc = C(); cc.fillStyle = '#1c120c'; for (let i = 0; i < 11; i++) { const x = 60 + i * 180; cc.beginPath(); cc.ellipse(x, 470, 46, 54, 0, 0, 7); cc.fill(); cc.beginPath(); cc.moveTo(x - 110, 780); cc.quadraticCurveTo(x - 100, 540, x, 530); cc.quadraticCurveTo(x + 100, 540, x + 110, 780); cc.fill(); }
            K.rect(-300, 760, 2520, 50, '#6a5a40', { lift: 8, key: 'ctab3' });
            for (let i = 0; i < 9; i++) { const x = 160 + i * 200, ph = i % 2 ? bt : 1 - bt, up = ph * 110; K.rect(x - 50, 650 - up, 100, 110, '#a8a898', { lift: 4, key: 'tc' + i }); K.rect(x - 50, 650 - up, 100, 14, '#c8c8b8', { lift: 1, key: 'tcr' + i }); cc.save(); cc.strokeStyle = '#8a8a7a'; cc.lineWidth = 12; cc.beginPath(); cc.arc(x + 52, 705 - up, 26, -1.3, 1.3); cc.stroke(); cc.restore();
              if (ph < .15) { cc.save(); cc.strokeStyle = 'rgba(255,230,180,.8)'; cc.lineWidth = 5; cc.lineCap = 'round'; for (const [dx, dy, ex, ey] of [[-70, 740, -100, 720], [-66, 700, -104, 690], [70, 740, 100, 720], [74, 700, 108, 690]]) { cc.beginPath(); cc.moveTo(x + dx, dy); cc.lineTo(x + ex, ey); cc.stroke(); } cc.restore(); } } }); }
          else if (b === 3) { E.nassau(cam, t, { pal: 'dusk', sun: true, ships: 4 }); }
          else if (b === 4) { E.nassau(cam, t, { ships: 0, front: () => { K.character(CAST.mary22, 960, 1070, { time: t, scale: 1.3, expr: 'crying', look: [.5, -.2], pose: { sh: [.3, .3], el: [-1.9, -1.9] } }); E.baby(965, 820, 1.1, t, { hand: .6 + .4 * Math.sin(t * 5), look: [.8, -.5] }); } }); }
          else if (b === 5) { E.nassau(cam, t, { ships: 2, front: () => { K.character({ ...CAST.boy12, hairCol: '#a8582a', hat: undefined, skin: CAST.will.skin, iris: CAST.will.iris, name: 'Will, 5' }, 960, 1080, { time: t, scale: 1.05, expr: 'happy', look: [.3, -.3], pose: { sh: [.2, 2.6], el: [.2, .4 + Math.sin(t * 6) * .3] } }); } }); }
          else { E.sky(cam, t, 'grey', { seed: 125 }); E.seaBack(cam, t, 'grey', 600); E.seaFront(cam, t, 'grey', 900, 1, { amp: 8 }); }
          const c = C(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(210,190,150,.4)'; c.fillRect(0, 0, 1920, 1080); c.restore();
          S.label(['11 SHILLINGS', 'THE ARTICLES', '50 CUPS', 'NASSAU', 'A SMALL HAND', 'WILL  ·  AGE FIVE', 'DIED AT SEA'][Math.max(0, b)], 70, 106, seg(lu, .1, .5), { size: 32 });
          if (b === 6) S.text("it's even true", 960, 240, { font: S.font(70, 'italic'), col: '#2a2420', alpha: seg(u, tru + .2, tru + .9) }); }
      } },
    // HEAD UP. Camera from below; dawn behind; wind.
    { id: 'headup', at: 'You lift your head', tr: 'dip', draw(u, D, t) {
        const R = rel('You lift your head'), hu = R('"Head up,"'), rope = R('And they put the rope'), talk = S.talk(S.T('You lift your head') - .15 + u, '"Head up,"');
        const lift = ease(seg(u, .2, 2.5)), cam = u < hu ? S.mv(u, hu, { x: 0, y: 260, z: 1.6 }, { x: 0, y: 140, z: 1.35 }) : S.mv(u - hu, rope - hu + 1, { x: 0, y: 120, z: 1.35 }, { x: 0, y: 60, z: 1.2 });
        S.sky('#e8a070', '#fbe4b8'); S.layer(cam, .3, () => { K.ellipse(960, 760, 180, 180, '#fff2d0', { lift: 0, shadow: 0 }); S.glow(960, 760, 900, 'rgba(255,220,160,A)', .6, 'screen'); const c = C(); c.fillStyle = '#c8a890'; c.fillRect(-400, 780, 2800, 80); });
        S.layer(cam, .7, () => { const cc = C(); for (let r = 0; r < 2; r++) { cc.fillStyle = r ? '#3a2a24' : '#5a4034'; for (let i = 0; i < 24; i++) { const x = -300 + i * 110 + (r ? 55 : 0) + Math.sin(i * 7) * 14, y = 880 + r * 60 + Math.sin(i * 3) * 10, hs = 1 + Math.sin(i * 5) * .1; cc.beginPath(); cc.ellipse(x, y, 30 * hs, 36 * hs, 0, 0, 7); cc.fill(); cc.beginPath(); cc.moveTo(x - 70, y + 200); cc.quadraticCurveTo(x - 66, y + 46, x, y + 40); cc.quadraticCurveTo(x + 66, y + 46, x + 70, y + 200); cc.fill(); } } });
        S.layer(cam, 1, () => { K.character(tom, 960, 1260, { time: t, scale: 1.55, expr: u > hu + .6 ? 'warm' : u > R('and look out') ? 'neutral' : 'tired', talk, look: [0, lerp(.9, -.3, lift)], headTilt: lerp(.35, -.12, lift), pose: { sh: [.2, .2], el: [.2, .2], lean: -.03 * lift } });
          const c = C(); c.save(); c.strokeStyle = 'rgba(255,250,235,.35)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const y = 200 + i * 110, x = ((t * 700 + i * 260) % 2600) - 400; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 120, y - 20, x + 260, y); c.stroke(); } c.restore(); });
        if (u > hu + .3) S.text('head up', 960, 180, { font: S.font(110, 'italic'), col: '#fff6e0', alpha: seg(u, hu + .5, hu + 1.2) * (1 - seg(u, rope - .4, rope)) });
        if (u > rope - .2) { const k = seg(u, rope - .2, rope + 1.2); S.fill(`rgba(8,6,6,${k})`); }
      } },
    // afterwards: tar, the iron cage on a post, where the river smells of the sea (distant, in fog)
    { id: 'cage', at: 'Afterwards, they cover your body', tr: 'dip', grade: { vig: 'rgba(8,8,10,.6)' }, draw(u, D, t) {
        const cam = S.mv(u, D, { x: 0, y: 0, z: 1.0 }, { x: 0, y: 20, z: 1.12 }); E.sky(cam, t, 'grey', { seed: 126 }); E.seaBack(cam, t, 'grey', 640);
        S.layer(cam, .8, () => { S.silhouette(() => E.cage(1250, 860, .55, t, { gulls: false }), 'rgba(40,42,44,.75)'); });
        E.seaFront(cam, t, 'grey', 930, 1, { amp: 4 }); const c = C(); c.save(); c.filter = 'blur(40px)'; c.fillStyle = 'rgba(200,204,200,.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(((t * (14 + i * 6) + i * 480) % 2800) - 500, 560 + (i % 3) * 90, 420, 70, 0, 0, 7); c.fill(); } c.restore();
        S.label('TILBURY  ·  WHERE THE RIVER MEETS THE SEA', 70, 106, seg(u, S.T('where it starts to smell') - S.T('Afterwards, they cover your body'), S.T('where it starts to smell') - S.T('Afterwards, they cover your body') + .6), { size: 26 });
      } },
    // that spring: a Navy ship; grey Ned with his whistle points it out to the new ship's boy
    { id: 'spring', at: 'That spring, a Navy ship', tr: 'dip', draw(u, D, t) {
        const R = rel('That spring, a Navy ship'), nd = R('On deck, the boatswain'), by = R('The boy is twelve'), book = R('In the ship\'s book'), q = R('"That\'s a pirate,"'), looks = R('The boy looks.'), scared = R("And he isn't scared"), think = R("He's thinking");
        const talk = Math.max(S.talk(S.T('That spring, a Navy ship') - .15 + u, '"That\'s a pirate,"'), S.talk(S.T('That spring, a Navy ship') - .15 + u, '"Look at him. That\'s where it ends."'));
        if (u < nd) { const cam = S.mv(u, nd, { x: -200, y: 0, z: 1.0 }, { x: 0, y: 0, z: 1.08 }); E.sky(cam, t, 'atlantic', { seed: 127 }); E.seaBack(cam, t, 'atlantic', 620);
          S.layer(cam, .8, () => E.ship(lerp(300, 900, seg(u, 0, nd)), 790, .5, t, { masts: 3, guns: 10, col: '#2a2a30', stripe: '#c8a040', flag: 'navy', flagAt: 'stern', roll: .008, seed: 90 })); E.seaFront(cam, t, 'atlantic', 940, 1, { amp: 4 }); S.label('SPRING', 70, 106, seg(u, .3, .9), { size: 36 }); }
        else if (u < book) { const cam = S.mv(u - nd, book - nd, { x: 0, y: 40, z: 1.15 }, { x: 0, y: 20, z: 1.2 });
          E.deck(cam, t, { pal: 'atlantic', guns: false, mastX: 1760, front: () => { K.character(ned40, 760, 1060, { time: t, scale: 1.2, turn: .3, expr: 'neutral', look: [1, 0], pose: { sh: [.3, 1.9], el: [.2, .3] } }); K.character(boy, 1160, 1060, { time: t, scale: .9, turn: .3, expr: 'neutral', look: [1, -.1] }); } });
          S.label('NED BARLOW  ·  BOATSWAIN', 70, 106, seg(u, R('a careful man'), R('a careful man') + .5) * (1 - seg(u, by - .3, by)), { size: 30 }); S.label('THE NEW SHIP\'S BOY  ·  12', 70, 106, seg(u, by, by + .5), { size: 30 }); }
        else if (u < q) { const cam = S.mv(u - book, q - book, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -20, z: 1.2 }); E.book(cam, t, [['Jn. Shore', 'Master'], ['Rd. Vane', 'Mate'], ['Ned Barlow', 'Boatswain'], ['Wm. Keel', 'Able'], ['Th. Rook', 'Able'], ['', 'boy', seg(u, book + .5, book + 1.6)]], { title: "1724  ·  A List of the Ship's Company" }); }
        else { const cam = u < looks ? S.mv(u - q, looks - q, { x: -60, y: 0, z: 1.0 }, { x: -40, y: -10, z: 1.06 }) : S.mv(u - looks, D - looks, { x: 180, y: -20, z: 1.12 }, { x: 220, y: -40, z: 1.3 });
          E.sky(cam, t, 'atlantic', { seed: 128 }); E.seaBack(cam, t, 'atlantic', 600); S.layer(cam, .6, () => S.silhouette(() => E.cage(1650, 760, .4, t, { gulls: false }), 'rgba(60,70,80,.7)'));
          S.layer(cam, 1, () => { K.character(ned40, 640, 1020, { time: t, scale: 1.1, turn: .3, expr: 'cold', talk, look: [1, -.1], pose: { sh: [.3, 2.0], el: [.2, .2] } }); K.character(boy, 1080, 930, { time: t, scale: .95, turn: .5, expr: u > think ? 'warm' : u > scared ? 'neutral' : 'worried', look: [1, -.2] });
            K.rect(-400, 860, 2800, 40, '#5a4430', { lift: 8, key: 'srail' }); K.rect(-400, 900, 2800, 400, '#6a5038', { lift: 6, key: 'sbul' }); for (let i = 0; i < 16; i++) K.rect(-380 + i * 180, 900, 8, 400, '#4a3828', { lift: 0, shadow: 0, key: 'sbp' + i }); });
          S.label('HE ISN\'T SCARED', 70, 106, seg(u, scared + .3, scared + .8) * (1 - seg(u, think - .3, think)), { size: 34 });
          if (u > think) { const k = seg(u, think + .5, D); for (let i = 0; i < 4; i++) S.text('THOMAS COLE', 960 + (i - 1.5) * 40 * k, 220 + i * 70, { font: S.font(80 - i * 12, 'type'), col: '#f4ecd8', alpha: seg(u, think + .3 + i * .5, think + .8 + i * .5) * (1 - i * .22) }); } }
      } },
  ];
})();
