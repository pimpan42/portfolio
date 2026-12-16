// พิกเซลอาร์ตวาดเองทั้งหมด: ตัวละครและของตกแต่งฟาร์ม
const PAL = { k:'#3a2416', h:'#e8b64c', r:'#d9482b', b:'#7a3f1d', s:'#ffd2a8', e:'#2b1a10', p:'#f08a7a', g:'#3f9e8c', o:'#2f6fb0', w:'#fff', f:'#6b4226' };
const HEAD = {
  down: ['.....kkkkkk.....','....khhhhhhk....','...khhhhhhhhk...','...krrrrrrrrk...','.kkhhhhhhhhhhkk.','..kkkkkkkkkkkk..','...kbssssssbk...','...kbsessesbk...','...kspssssspk...','....ksssssssk...'],
  up:   ['.....kkkkkk.....','....khhhhhhk....','...khhhhhhhhk...','...krrrrrrrrk...','.kkhhhhhhhhhhkk.','..kkkkkkkkkkkk..','...kbbbbbbbbk...','...kbbbbbbbbk...','...kbbbbbbbbk...','....kbbbbbbk....'],
  side: ['.....kkkkkk.....','....khhhhhhk....','...khhhhhhhhk...','...krrrrrrrrk...','..khhhhhhhhhhkk.','...kkkkkkkkkkk..','...kbbbssssk....','...kbbssseask...','...kbbsssspsk...','....kksssssk....'],
};
const BODY = ['...kggwggwggk...','..kgkgoggogkgk..','..kskooooookskk.','...kkooooooookk.'];
const LEGS = [
  ['....kooookoook..','....kook..kook..','....kffk..kffk..','....kkkk..kkkk..'],
  ['....kooookoook..','....kffk..kook..','....kkkk..kffk..','..........kkkk..'],
  ['....kooookoook..','....kook..kffk..','....kffk..kkkk..','....kkkk........'],
];

// ชุดธีมเมือง: ผมสั้น ใส่หูฟัง สวมฮู้ด
const CITY_PAL = { ...PAL, g:'#6c5ce7', o:'#3b3f63', f:'#e8eaf6', c:'#35e0c2' };
const CITY_HEAD = {
  down: ['................','.....kkkkkk.....','....kbbbbbbk....','...kcccccccck...','..kcbbbbbbbbck..','..ccbbssssbbcc..','..cckssssssbcc..','...kbsessesbk...','...kspssssspk...','....ksssssssk...'],
  up:   ['................','.....kkkkkk.....','....kbbbbbbk....','...kcccccccck...','..kcbbbbbbbbck..','..ccbbbbbbbbcc..','..cckbbbbbbkcc..','...kbbbbbbbbk...','...kbbbbbbbbk...','....kbbbbbbk....'],
  side: ['................','.....kkkkkk.....','....kbbbbbbk....','...kbbcccbbbk...','...kbbcbbbbbbk..','...kbcccbsssk...','...kbcccssssk...','...kbbbsseask...','...kbbsssspsk...','....kksssssk....'],
};

export function drawHero(ctx, dir, frame, city = false) {
  const pal = city ? CITY_PAL : PAL, head = city ? CITY_HEAD : HEAD;
  const side = dir === 'left' || dir === 'right';
  ctx.clearRect(0, 0, 16, 20);
  ctx.save();
  if (dir === 'left') { ctx.translate(16, 0); ctx.scale(-1, 1); }
  [...head[side ? 'side' : dir], ...BODY, ...LEGS[frame]].forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (pal[c]) { ctx.fillStyle = pal[c]; ctx.fillRect(x, y + (frame ? 1 : 0), 1, 1); }
    }));
  ctx.restore();
}

function make(w, h, paint) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  paint((color, x, y, rw = 1, rh = 1) => { g.fillStyle = color; g.fillRect(x, y, rw, rh); });
  return c.toDataURL();
}
const tree = (leaf) => make(16, 20, (r) => { r('#7a4a24',6,12,4,8); r('#2f6b2c',3,1,10,13); r('#2f6b2c',1,4,14,7); r(leaf,4,2,8,11); r(leaf,2,5,12,5); r('#ffffff55',5,3,3,2); });
const flower = (petal) => make(5, 6, (r) => { r('#3f8a2f',2,3,1,3); r(petal,1,0,3,3); r(petal,0,1,5,1); r('#ffe066',2,1); });

export const DECOS = [
  [tree('#4ea83c'), 64], [tree('#3f9438'), 80], [tree('#f49ac0'), 72], [tree('#e8963a'), 68],
  [flower('#fff'), 18], [flower('#ff7096'), 18], [flower('#b98cff'), 18],
  // ไก่
  [make(12, 10, (r) => { r('#fff',2,3,8,5); r('#fff',7,1,4,4); r('#d9482b',8,0,2,1); r('#f2a71b',11,3,1,2); r('#3a2416',9,2); r('#f2a71b',4,8,1,2); r('#f2a71b',7,8,1,2); r('#e5dccb',3,4,4,2); }), 34],
  // รั้ว
  [make(16, 10, (r) => { r('#7a4a24',0,3,16,2); r('#7a4a24',0,6,16,1); [1,7,13].forEach((x) => { r('#b9773f',x,1,2,9); r('#d99b5c',x,0,2,1); }); }), 64],
  // แปลงแครอท
  [make(14, 9, (r) => { r('#6b4226',0,7,14,2); [2,7,12].forEach((x) => { r('#e8772e',x-1,4,3,3); r('#e8772e',x,7); r('#3f8a2f',x,1,1,3); r('#3f8a2f',x-1,2); r('#3f8a2f',x+1,2); }); }), 56],
];

// ของตกแต่งธีมเมือง
const building = (wall, h) => make(16, h, (r) => {
  r(wall,1,2,14,h-2); r('#ffffff22',1,2,14,1); r('#ff6b81',7,0,1,2);
  for (let y = 4; y < h - 4; y += 3) [3,7,11].forEach((x) => r((x * 7 + y * 3) % 5 < 3 ? '#ffd76a' : '#4a5080',x,y,2,2));
  r('#151829',6,h-3,4,3);
});

export const CITY_DECOS = [
  [building('#2e3359', 24), 64], [building('#3a2f5e', 30), 72], [building('#24415c', 20), 60],
  // เสาไฟ
  [make(8, 18, (r) => { r('#8b90b5',3,4,1,14); r('#8b90b5',2,17,3,1); r('#8b90b5',3,3,3,1); r('#fff3a8',5,4,2,2); r('#fff3a833',4,6,4,4); }), 28],
  // เซิร์ฟเวอร์
  [make(10, 14, (r) => { r('#151829',0,0,10,14); [1,5,9].forEach((y) => { r('#4a5080',1,y,8,3); r('#35e0c2',2,y+1); r('#ffd76a',4,y+1); }); }), 34],
  // แก้วกาแฟ
  [make(10, 10, (r) => { r('#cfd3ee',3,0,1,2); r('#cfd3ee',5,1,1,2); r('#fff',1,4,7,6); r('#fff',8,5,2,1); r('#fff',9,6,1,1); r('#fff',8,7,2,1); r('#8a5a2b',2,4,5,1); r('#6c5ce7',1,6,7,2); }), 26],
  // รถ
  [make(18, 9, (r) => { r('#ff6b81',4,0,9,3); r('#ff6b81',1,3,16,4); r('#bdeeff',5,1,3,2); r('#bdeeff',9,1,3,2); r('#fff3a8',16,4,1,2); r('#151829',3,6,3,3); r('#151829',12,6,3,3); }), 48],
  // พุ่มไม้กระถาง
  [make(10, 12, (r) => { r('#2f9e7a',2,0,6,7); r('#2f9e7a',1,2,8,4); r('#46c79c',3,1,3,3); r('#b96a4a',2,8,6,4); r('#d98a66',1,7,8,2); }), 30],
];
