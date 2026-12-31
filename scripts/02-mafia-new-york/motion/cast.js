// Cast of "So You Were Born Poor in 1920s New York": one spec per character and age.
const HR = K.HAIR;
const SKIN = { olive: '#e2b48c', light: '#f0c9a4', ruddy: '#eebc9c', pale: '#f3d3b5' };
window.CAST = {
  nino9:   { name: 'Nino, 9', age: 9, skin: SKIN.olive, headR: 60, scale: .72, bodyW: 60, bodyH: 150, legH: 100, armL: 70, hair: HR.messy, hairCol: '#2b1d15', hat: 'newsboy', hatCol: '#4a3b30', outfit: 'coat', coat: '#4a5a6a', scarf: '#b8322a', trousers: '#33302f', blush: .35, eyeSize: 1.15, iris: '#4a2f1c', blinkOff: .3 },
  nino17:  { name: 'Nino, 17', age: 17, skin: SKIN.olive, headR: 56, scale: .92, bodyW: 64, bodyH: 175, legH: 125, hair: HR.messy, hairCol: '#2b1d15', hat: 'newsboy', hatCol: '#3d3630', outfit: 'coat', coat: '#5a4636', trousers: '#2e2a28', iris: '#4a2f1c', blinkOff: 1.1 },
  nino25:  { name: 'Nino, 25', age: 25, skin: SKIN.olive, headR: 56, bodyW: 66, bodyH: 180, legH: 128, hair: HR.slick, hairCol: '#1f1510', hat: 'fedora', hatCol: '#34363d', outfit: 'suit', coat: '#2f3440', tie: '#8c1c1c', pocket: 1, trousers: '#2a2e38', iris: '#4a2f1c', jaw: 1.05, blinkOff: 2.2 },
  nino45:  { name: 'Nino, 45 (boss)', age: 47, skin: SKIN.olive, headR: 58, bodyW: 72, bodyH: 182, legH: 126, hair: HR.slick, hairCol: '#6f6a66', browCol: '#3a332f', outfit: 'suit', coat: '#23262d', tie: '#5c1515', shirt: '#f4efe4', pocket: 1, trousers: '#1f2228', iris: '#4a2f1c', jaw: 1.1, moustache: 1, moustacheCol: '#5f5853', blinkOff: .7 },
  sal:     { name: 'Sal (patrolman)', age: 24, skin: SKIN.light, headR: 56, bodyW: 68, bodyH: 178, legH: 126, hair: HR.messy, hairCol: '#3a281c', hat: 'police', outfit: 'uniform', trousers: '#1f2c4a', sleeve: '#1f2c4a', iris: '#3c5a74', eyeSize: 1.05, blinkOff: 1.7 },
  carmine: { name: 'Carmine Basso', age: 55, skin: SKIN.ruddy, headR: 60, bodyW: 76, bodyH: 176, legH: 120, hair: HR.bald, hairCol: '#8c8480', outfit: 'suit', coat: '#7d7f84', tie: '#3d3d3d', shirt: '#f2eee4', pocket: 1, trousers: '#6f7176', nose: 'hook', jaw: 1.15, long: 1.05, iris: '#3d2a1c', eyeSize: .9, stubble: 0, blinkOff: 2.9 },
  father:  { name: 'Father (baker)', age: 40, skin: SKIN.olive, headR: 58, bodyW: 74, bodyH: 176, legH: 122, hair: HR.messy, hairCol: '#2a1d15', outfit: 'apron', coat: '#efe7d6', shirt: '#cfc4ad', sleeve: '#d9d0bc', trousers: '#4a4038', moustache: 1, stubble: 1, nose: 'long', iris: '#4a2f1c', blinkOff: .9 },
  mother:  { name: 'Mother', age: 38, skin: SKIN.olive, headR: 54, bodyW: 62, bodyH: 160, legH: 112, hair: HR.bun, hairCol: '#2b1d15', outfit: 'dress', coat: '#3b3a4a', collar: '#e9e1cf', sleeve: '#3b3a4a', trousers: '#2a2830', iris: '#4a2f1c', blinkOff: 2.5 },
  lucia:   { name: 'Lucia', age: 24, skin: SKIN.light, headR: 54, bodyW: 60, bodyH: 160, legH: 116, hair: HR.wavy, hairCol: '#4a2a18', outfit: 'dress', coat: '#7a2f3a', collar: '#f1e6d4', sleeve: '#7a2f3a', trousers: '#2a2830', iris: '#3f6a4a', blush: .45, eyeSize: 1.08, blinkOff: 3.3 },
  joe:     { name: 'Joe Lombardo', age: 30, skin: SKIN.pale, headR: 55, bodyW: 64, bodyH: 176, legH: 126, hair: HR.slick, hairCol: '#2c2520', hat: 'fedora', hatCol: '#5b4a3a', outfit: 'suit', coat: '#4a3d33', tie: '#262626', trousers: '#3d332b', long: 1.12, jaw: .92, scar: 1, iris: '#2e2620', eyeSize: .9, blinkOff: 1.4 },
};
CAST.nino12 = { ...CAST.nino9, name: 'Nino, 12', age: 12, headR: 58, scale: .8, bodyW: 62, bodyH: 160, legH: 110, armL: 74, coat: '#5a4a3c', scarf: '#b8322a', blush: .2, eyeSize: 1.1 };
// the ten boys of the corner, 1915 (Nino is the tenth)
Object.assign(CAST, {
  sal9:    { name: 'Sal', age: 9, skin: '#f0c9a4', headR: 60, scale: .74, bodyW: 60, bodyH: 150, legH: 102, armL: 70, hair: K.HAIR.messy, hairCol: '#3a281c', hat: 'newsboy', hatCol: '#5b6a7a', outfit: 'coat', coat: '#6a5a44', trousers: '#3a332b', iris: '#3c5a74', eyeSize: 1.15, blush: .3, blinkOff: 1.7 },
  benny9:  { name: 'Benny', age: 9, skin: '#f3d3b5', headR: 58, scale: .7, bodyW: 56, bodyH: 146, legH: 98, armL: 68, hair: K.HAIR.slick, hairCol: '#2c2018', hat: 'newsboy', hatCol: '#2f2f36', outfit: 'coat', coat: '#4a4a5a', trousers: '#2a2a30', iris: '#2e2620', glasses: 1, eyeSize: 1.0, blinkOff: 2.4 },
  nicky9:  { name: 'Nicky', age: 9, skin: '#f3d3b5', headR: 59, scale: .73, bodyW: 60, bodyH: 150, legH: 102, armL: 70, hair: K.HAIR.messy, hairCol: '#2c2520', hat: 'newsboy', hatCol: '#5b4a3a', outfit: 'coat', coat: '#4a3d33', scarf: '#3a6a4a', trousers: '#3d332b', long: 1.1, iris: '#2e2620', blinkOff: .4 },
  joe9:    { name: 'Joe', age: 9, skin: '#f3d3b5', headR: 59, scale: .73, bodyW: 60, bodyH: 150, legH: 102, armL: 70, hair: K.HAIR.messy, hairCol: '#2c2520', hat: 'newsboy', hatCol: '#5b4a3a', outfit: 'coat', coat: '#4a3d33', scarf: '#6a3a6a', trousers: '#3d332b', long: 1.1, iris: '#2e2620', blinkOff: 2.9 },
  patsy9:  { name: 'Patsy', age: 9, skin: '#eebc9c', headR: 62, scale: .7, bodyW: 66, bodyH: 140, legH: 96, armL: 68, hair: K.HAIR.wavy, hairCol: '#5a3a22', outfit: 'coat', coat: '#7a5a3a', trousers: '#3a332b', iris: '#4a2f1c', blush: .6, jaw: 1.15, blinkOff: 1.1 },
  dutch9:  { name: 'Dutch', age: 10, skin: '#f3d3b5', headR: 56, scale: .8, bodyW: 62, bodyH: 160, legH: 112, armL: 74, hair: K.HAIR.slick, hairCol: '#c9a45a', browCol: '#8a6a3a', hat: 'newsboy', hatCol: '#3a3a40', outfit: 'coat', coat: '#3a3a4a', trousers: '#2a2a30', iris: '#3c5a74', eyeSize: .85, jaw: 1.1, blinkOff: 3.3 },
  mikey9:  { name: 'Mikey', age: 9, skin: '#f6dcc4', headR: 59, scale: .72, bodyW: 58, bodyH: 148, legH: 102, armL: 70, hair: K.HAIR.messy, hairCol: '#b5562a', browCol: '#9a4a24', outfit: 'coat', coat: '#4a6a4a', scarf: '#d9c36a', trousers: '#3a332b', iris: '#3f6a4a', freckles: 1, eyeSize: 1.1, blinkOff: 2.0 },
  russoA:  { name: 'Russo', age: 6, skin: '#e2b48c', headR: 62, scale: .58, bodyW: 56, bodyH: 130, legH: 86, armL: 60, hair: K.HAIR.messy, hairCol: '#2b1d15', hat: 'newsboy', hatCol: '#6a5a4a', outfit: 'coat', coat: '#6a4a4a', trousers: '#3a332b', iris: '#4a2f1c', eyeSize: 1.2, blush: .4, blinkOff: .8 },
  russoB:  { name: 'Russo', age: 5, skin: '#e2b48c', headR: 62, scale: .52, bodyW: 56, bodyH: 126, legH: 82, armL: 58, hair: K.HAIR.messy, hairCol: '#2b1d15', outfit: 'coat', coat: '#5a5a6a', trousers: '#3a332b', iris: '#4a2f1c', eyeSize: 1.25, blush: .5, blinkOff: 1.9 },
  rosa4:   { name: 'Rosa', age: 4, skin: '#e2b48c', headR: 60, scale: .5, bodyW: 54, bodyH: 120, legH: 70, armL: 54, hair: K.HAIR.wavy, hairCol: '#2b1d15', outfit: 'dress', coat: '#a8423a', collar: '#efe8da', sleeve: '#a8423a', trousers: '#2a2830', iris: '#4a2f1c', eyeSize: 1.25, blush: .6, blinkOff: 2.2 },
});
CAST.fatherY = { ...CAST.father, name: 'Father 1904', age: 30, stubble: 0, outfit: 'coat', coat: '#4a4038', sleeve: '#4a4038', hat: 'newsboy', hatCol: '#3a3028' };
CAST.motherY = { ...CAST.mother, name: 'Mother 1904', age: 26, coat: '#5a4a5a', sleeve: '#5a4a5a' };
CAST.sal12 = { ...CAST.sal9, name: 'Sal, 12', age: 12, headR: 58, scale: .8, bodyW: 62, bodyH: 160, legH: 110, armL: 74, coat: '#5a4a3a' };
CAST.rosa7 = { ...CAST.rosa4, name: 'Rosa, 7', age: 7, scale: .6, bodyH: 135, legH: 84, armL: 60 };
CAST.nino14 = { ...CAST.nino12, name: 'Nino, 14', age: 14, headR: 57, scale: .86, bodyW: 63, bodyH: 168, legH: 118, armL: 78, coat: '#4a4038', scarf: null, hatCol: '#3d3630', blush: .1 };
CAST.sal14 = { ...CAST.sal12, name: 'Sal, 14', age: 14, headR: 57, scale: .86, bodyW: 63, bodyH: 168, legH: 118, armL: 78, coat: '#5a4a3a' };
CAST.mikey17 = { ...CAST.mikey9, name: 'Mikey, 17', age: 17, headR: 56, scale: .92, bodyW: 64, bodyH: 175, legH: 125, armL: 82, coat: '#4a5a3a', scarf: null, blush: .15, eyeSize: 1 };
CAST.detective = { name: 'Detective', age: 45, skin: '#e0b494', headR: 56, bodyW: 72, bodyH: 178, legH: 122, hair: K.HAIR.slick, hairCol: '#4a3a2a', outfit: 'suit', coat: '#5a5448', shirt: '#efe8da', tie: '#5a2a2a', trousers: '#4a4438', moustache: 1, stubble: 1, nose: 'long', jaw: 1.2, iris: '#3a2a1c', eyeSize: .9, blinkOff: .7 };
CAST.nino21 = { ...CAST.nino25, name: 'Nino, 21', age: 21, hat: null, jaw: 1, blush: .08, tie: '#5a2a2a', coat: '#33363e' };
CAST.oldman1 = { name: 'Old man 1', age: 70, skin: '#e0b090', headR: 58, bodyW: 74, bodyH: 170, legH: 118, hair: K.HAIR.bald, hairCol: '#d8d4cc', outfit: 'suit', coat: '#3a3a3e', tie: '#2a2a2a', shirt: '#efe8da', trousers: '#2e2e32', moustache: 1, nose: 'hook', jaw: 1.1, iris: '#3a2a1c', eyeSize: .85, blinkOff: .4 };
CAST.oldman2 = { ...CAST.oldman1, name: 'Old man 2', skin: '#d9a77f', hair: K.HAIR.slick, hairCol: '#8a8480', moustache: 0, nose: 'long', coat: '#4a3e34', tie: '#6a2a2a', blinkOff: 1.9 };
CAST.masseria = { name: 'Joe Masseria', age: 44, skin: '#e2b08a', headR: 64, bodyW: 118, bodyH: 178, legH: 110, hair: K.HAIR.slick, hairCol: '#2a2018', hat: 'fedora', hatCol: '#2a2a2e', outfit: 'suit', coat: '#2e2e34', tie: '#7a6a2a', shirt: '#efe8da', trousers: '#2a2a30', jaw: 1.3, nose: 'hook', iris: '#2a1a10', eyeSize: .8, stubble: 1, blinkOff: 1.3 };
CAST.maranzano = { name: 'Salvatore Maranzano', age: 44, skin: '#ecc8a6', headR: 56, bodyW: 68, bodyH: 192, legH: 136, hair: K.HAIR.slick, hairCol: '#5a5048', outfit: 'suit', coat: '#3a3a44', tie: '#2a2a3a', shirt: '#f2eee4', trousers: '#33333c', glasses: 1, long: 1.15, nose: 'long', iris: '#3a2a1c', eyeSize: .9, blinkOff: 2.2 };
CAST.luciano = { name: 'Charlie Luciano', age: 33, skin: '#dcb08c', headR: 56, bodyW: 68, bodyH: 180, legH: 128, hair: K.HAIR.slick, hairCol: '#1a1410', hat: 'fedora', hatCol: '#5a5048', outfit: 'suit', coat: '#4a4640', tie: '#2a4a6a', shirt: '#efe8da', trousers: '#3a3630', iris: '#2a1a10', jaw: 1.1, blinkOff: .8 };
CAST.nicky25 = { ...CAST.nicky9, name: 'Nicky, 24', age: 24, headR: 56, scale: 1, bodyW: 66, bodyH: 180, legH: 128, armL: 86, hat: 'fedora', hatCol: '#4a3d33', outfit: 'suit', coat: '#4a3d33', tie: '#3a6a4a', shirt: '#efe8da', scarf: null };
CAST.joe25 = { ...CAST.nicky25, name: 'Joe, 24', hatCol: '#2a2a2e', coat: '#2a2a2e', tie: '#6a2a2a' };
CAST.benny25 = { ...CAST.benny9, name: 'Benny, 24', age: 24, headR: 56, scale: 1, bodyW: 64, bodyH: 178, legH: 126, armL: 86, hat: 'fedora', hatCol: '#2f2f36', outfit: 'suit', coat: '#3a3a46', tie: '#a8241c', shirt: '#efe8da' };
CAST.nino24 = { ...CAST.nino25, name: 'Nino, 24', age: 24 };
CAST.rosa20 = { ...CAST.rosa4, name: 'Rosa, 20', age: 20, headR: 54, scale: 1, bodyW: 58, bodyH: 160, legH: 116, armL: 80, coat: '#a8423a', blush: .35, eyeSize: 1.05 };
CAST.motherOld = { ...CAST.mother, name: 'Mother, 54', age: 54, hairCol: '#8a8480', coat: '#3a3440', sleeve: '#3a3440' };
CAST.nino27 = { ...CAST.nino25, name: 'Nino, 27', age: 27 };
CAST.salBaker = { ...CAST.sal, name: 'Sal, 35, baker', age: 35, hat: null, outfit: 'apron', coat: '#efe7d6', shirt: '#f2efe8', sleeve: '#f4f1ea', moustache: 1 };
CAST.sal35 = { ...CAST.sal, name: 'Sal, 35', age: 35, moustache: 1 };
CAST.rosa22 = { ...CAST.rosa20, name: 'Rosa, 22', coat: '#7a4a5a', sleeve: '#7a4a5a', outfit: 'dress' };
CAST.lucia25 = { ...CAST.lucia, name: 'Lucia, 25' };
CAST.baby = { name: 'Joey, baby', age: 0, skin: CAST.lucia.skin, headR: 46, hair: K.HAIR.messy, hairCol: '#3a2a1c', iris: '#4a2f1c', eyeSize: 1.2, blush: .5, jaw: .9 };
CAST.nino33 = { ...CAST.nino25, name: 'Nino, 33', age: 33, moustache: 0, jaw: 1.06, coat: '#26292f', sleeve: '#26292f', tie: '#6a1a1a' };
CAST.nino33b = { ...CAST.nino33, hat: null };
CAST.dewey = { name: 'Thomas Dewey', age: 34, skin: '#eac4a4', headR: 54, bodyW: 64, bodyH: 176, legH: 124, hair: K.HAIR.slick, hairCol: '#2a1d15', moustache: 1, outfit: 'suit', coat: '#5a5e66', sleeve: '#5a5e66', shirt: '#efe8da', tie: '#2a3a5a', trousers: '#4a4e56', iris: '#3c5a74', blinkOff: .4 };
CAST.judge = { name: 'Judge', age: 62, skin: '#e8c0a0', headR: 56, bodyW: 76, bodyH: 176, legH: 120, hair: K.HAIR.grey, hairCol: '#c9c4bc', outfit: 'coat', coat: '#151418', sleeve: '#151418', shirt: '#efe8da', trousers: '#151418', iris: '#4a2f1c', blinkOff: 1.1 };
CAST.officer = { name: 'Naval Intelligence officer', age: 40, skin: '#eac4a4', headR: 54, bodyW: 68, bodyH: 180, legH: 128, hair: K.HAIR.slick, hairCol: '#5a4a3a', outfit: 'suit', coat: '#1a2440', sleeve: '#1a2440', shirt: '#efe8da', tie: '#111111', trousers: '#1a2440', iris: '#3c5a74', blinkOff: 2.3 };
CAST.joey8 = { ...CAST.nino9, name: 'Joey, 8', age: 8, hat: null, hair: K.HAIR.messy, coat: '#4a6a8a', sleeve: '#4a6a8a', scarf: null, outfit: 'coat', skin: CAST.lucia.skin, iris: '#3f6a4a' };
CAST.anna5 = { ...CAST.rosa4, name: 'Anna, 5', age: 5, coat: '#c97a8a', sleeve: '#c97a8a', iris: '#3f6a4a' };
CAST.nino45h = { ...CAST.nino45, hat: 'fedora', hatCol: '#2a2a30', coat: '#2a2c34', sleeve: '#2a2c34' };
CAST.lucia42 = { ...CAST.lucia, name: 'Lucia, 42', age: 42, hairCol: '#3a2418', coat: '#4a3a5a', sleeve: '#4a3a5a', blush: .3 };
CAST.joey17 = { ...CAST.joey8, name: 'Joey, 17', age: 17, headR: 54, scale: 1, bodyW: 64, bodyH: 176, legH: 124, armL: 84, hair: K.HAIR.slick, coat: '#3a4a5a', sleeve: '#3a4a5a', outfit: 'suit', tie: '#2a3a5a', blush: .1, eyeSize: 1.02 };
CAST.anna14 = { ...CAST.anna5, name: 'Anna, 14', age: 14, headR: 54, scale: .88, bodyW: 56, bodyH: 154, legH: 112, armL: 76, hair: K.HAIR.wavy, hairCol: '#3a2418', coat: '#5a7a9a', sleeve: '#5a7a9a', outfit: 'dress', collar: '#f4efe4' };
CAST.salOld = { ...CAST.salBaker, name: 'Sal, 52', age: 52, hairCol: '#9a948c', moustacheCol: '#a8a29a', moustache: 1, coat: '#efe7d6' };
CAST.rosa40 = { ...CAST.rosa22, name: 'Rosa, 40', age: 40, hairCol: '#4a3a30', coat: '#5a4a5a', sleeve: '#5a4a5a' };
CAST.salSon = { ...CAST.sal, name: 'Sal & Rosa\'s son', age: 15, hat: 'newsboy', hatCol: '#5a4a3a', headR: 56, scale: .9, outfit: 'coat', coat: '#6a5a48', sleeve: '#6a5a48', trousers: '#3a332b', moustache: 0, blush: .2 };
CAST.joe50 = { ...CAST.joe25, name: 'Joe, 50', age: 50, hairCol: '#7a746e', moustache: 1, jaw: 1.1 };
CAST.benny50 = { ...CAST.benny25, name: 'Benny, 50', age: 50, hat: 'fedora', hatCol: '#e8dcc0', coat: '#e8e0cc', sleeve: '#e8e0cc' };
CAST.senator = { ...CAST.judge, name: 'Senator', hair: K.HAIR.bald, coat: '#3a3a40', sleeve: '#3a3a40', outfit: 'suit', tie: '#5a2a2a' };
CAST.nino51 = { ...CAST.nino45, name: 'Nino, 51', age: 51, hairCol: '#8a8480', moustacheCol: '#7a746e' };
CAST.nino51h = { ...CAST.nino51, hat: 'fedora', hatCol: '#2a2a30', coat: '#2a2c34', sleeve: '#2a2c34' };
CAST.joey23 = { ...CAST.joey17, name: 'Joey, 23', age: 23, hat: 'fedora', hatCol: '#2a2a30', coat: '#2a2c34', sleeve: '#2a2c34', tie: '#5c1515', jaw: 1.04 };
CAST.anna20 = { ...CAST.anna14, name: 'Anna, 20', age: 20, scale: 1, bodyH: 160, legH: 116, armL: 80, coat: '#3a5a7a', sleeve: '#3a5a7a' };
CAST.lucia48 = { ...CAST.lucia42, name: 'Lucia, 48', hairCol: '#5a4a40', coat: '#3a3440', sleeve: '#3a3440', hat: null };
CAST.trooper = { name: 'State trooper', age: 30, skin: '#eac4a4', headR: 54, bodyW: 68, bodyH: 178, legH: 128, hair: K.HAIR.slick, hairCol: '#6a4a2a', hat: 'police', hatCol: '#5a4a2a', outfit: 'uniform', coat: '#8a7a5a', sleeve: '#8a7a5a', trousers: '#5a4a2a', iris: '#3c5a74', blinkOff: .9 };
CAST.pros1 = { name: 'Federal prosecutor', age: 38, skin: '#eac4a4', headR: 54, bodyW: 66, bodyH: 178, legH: 126, hair: K.HAIR.slick, hairCol: '#3a2a1c', outfit: 'suit', coat: '#4a4e56', sleeve: '#4a4e56', shirt: '#efe8da', tie: '#2a2a2a', trousers: '#3a3e46', iris: '#3c5a74', glasses: 1, blinkOff: 1.3 };
CAST.pros2 = { ...CAST.pros1, name: 'Federal prosecutor 2', skin: '#d9b08c', hairCol: '#7a6a5a', glasses: 0, coat: '#3a3a40', sleeve: '#3a3a40', jaw: 1.12, moustache: 1, blinkOff: 2.1 };
CAST.fbi = { name: 'FBI director', age: 62, skin: '#e8bea0', headR: 60, bodyW: 78, bodyH: 176, legH: 120, hair: K.HAIR.slick, hairCol: '#2a2420', outfit: 'suit', coat: '#3a3a40', sleeve: '#3a3a40', shirt: '#efe8da', tie: '#2a2a3a', trousers: '#2a2a30', iris: '#2e2620', jaw: 1.25, blinkOff: .6 };
// shirtsleeves with suspenders (chapter XII)
K.OUTFITS.shirt = (ch, w, h) => { const c = ch.coat || '#ece6d8', d = K.shade(c, -.18);
  K.blob([[-w * .64, -h], [w * .64, -h], [w * .72, -h * .3], [w * .68, 0], [-w * .68, 0], [-w * .72, -h * .3]], c, { lift: 6 });
  K.poly([[-w * .24, -h], [0, -h * .9], [-w * .14, -h * .8]], d, { lift: 2 }); K.poly([[w * .24, -h], [0, -h * .9], [w * .14, -h * .8]], d, { lift: 2 });
  K.line([[0, -h * .9], [0, -h * .02]], d, 2, { alpha: .6 }); for (let k = 0; k < 4; k++) K.ellipse(0, -h * .78 + k * h * .2, 3.5, 3.5, d, { lift: 1, texture: false });
  K.line([[-w * .36, -h * .98], [-w * .3, 0]], ch.braces || '#5a2a22', 7); K.line([[w * .36, -h * .98], [w * .3, 0]], ch.braces || '#5a2a22', 7);
  K.rect(-w * .7, -h * .06, w * 1.4, h * .06, '#2a2220', { lift: 1 }); };
CAST.ferris = { ...CAST.nino51, name: 'Anthony Ferris', hat: null, outfit: 'shirt', coat: '#ece6d8', sleeve: '#ece6d8', trousers: '#5a5a62' };
CAST.ferrisSuit = { ...CAST.nino51, name: 'Ferris (suit)', hat: null, coat: '#6a6a5a', sleeve: '#6a6a5a', tie: '#3a4a5a' };
CAST.joey25 = { ...CAST.joey23, name: 'Joey, 25', hat: null, outfit: 'shirt', coat: '#8a3a2a', sleeve: '#8a3a2a', braces: '#3a3a40', trousers: '#3a4a6a' };
CAST.lucia50 = { ...CAST.lucia48, name: 'Lucia, 50', coat: '#2a2a30', sleeve: '#2a2a30', hat: null };
CAST.hit1 = { name: 'Young man 1', age: 25, skin: '#eac4a4', headR: 54, bodyW: 64, bodyH: 178, legH: 128, hair: K.HAIR.slick, hairCol: '#2a1e16', hat: 'fedora', hatCol: '#3a3a42', outfit: 'suit', coat: '#3a3e4a', sleeve: '#3a3e4a', shirt: '#efe8da', tie: '#1e1e24', trousers: '#33363f', iris: '#3a2a1c', jaw: 1.02, blinkOff: .5 };
CAST.hit2 = { ...CAST.hit1, name: 'Young man 2', skin: '#e0b494', hairCol: '#6a4a2a', hatCol: '#4a3e34', coat: '#4a4038', sleeve: '#4a4038', tie: '#6a1a1a', trousers: '#3e3630', iris: '#4a6a7a', jaw: .96, blinkOff: 1.4 };
CAST.boy60 = { ...CAST.nino9, name: 'Newsboy 1960', skin: '#f0c8a8', hairCol: '#b88a4a', hatCol: '#5a6a7a', coat: '#7a5a3a', scarf: null, iris: '#3a6a8a', blinkOff: .8 };
