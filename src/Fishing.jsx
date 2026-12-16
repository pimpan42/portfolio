import { useT } from './lang.js';
import { useEffect, useRef, useState } from 'react';
import { drawHero } from './sprites.js';

// ฉากตกปลา: ตกได้ 1 ตัว = เปิดข้อมูลส่วนตัว 1 หัวข้อ
function drawScene(g, hero, phase, t) {
  const r = (color, x, y, w = 1, h = 1) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); };
  r('#9bd8ff', 0, 0, 160, 34);
  r('#fff', 100, 8, 22, 6); r('#fff', 106, 4, 10, 4);
  r('#8fcf5a', 0, 30, 160, 14);
  [8, 34, 128, 148].forEach((x) => { r('#7a4a24', x + 3, 30, 3, 8); r('#3f9438', x - 2, 18, 13, 13); r('#4ea83c', x, 20, 9, 9); });
  r('#3f8fd0', 0, 44, 160, 56);
  for (let i = 0; i < 14; i++) r('#7cc0ee', ((i * 37 + t / 90) % 170) - 8, 50 + ((i * 23) % 46), 7, 1);
  // สะพานไม้
  r('#7a4a24', 8, 58, 3, 24); r('#7a4a24', 42, 58, 3, 24);
  r('#b9773f', 0, 54, 52, 6); r('#d99b5c', 0, 54, 52, 2);
  // ตัวละครนั่งห้อยขา
  g.drawImage(hero, 0, 0, 16, 14, 30, 40, 16, 14);
  r('#2f6fb0', 36, 53, 14, 4); r('#2f6fb0', 46, 56, 4, 7); r('#6b4226', 46, 63, 6, 3);
  // คันเบ็ด
  g.lineWidth = 1;
  g.strokeStyle = '#5a3418'; g.beginPath(); g.moveTo(43, 50); g.lineTo(78, 26); g.stroke();
  if (phase === 'idle' || phase === 'caught') {
    g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(78.5, 26); g.lineTo(78.5, 40); g.stroke();
    return;
  }
  const bite = phase === 'bite';
  const y = 68 + (bite ? Math.sin(t / 45) * 2 + 3 : Math.sin(t / 400));
  g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(78, 26); g.lineTo(112, y); g.stroke();
  r('#fff', 110, y, 5, 2); r('#d9482b', 110, y - 3, 5, 3);
  r('#cfeaff', 106, 72, 13, 1);
  if (bite) {
    r('#cfeaff', 101, 75, 23, 1);
    r('#3a2416', 108, y - 22, 9, 15); r('#ffe066', 109, y - 21, 7, 13);
    r('#d9482b', 111, y - 19, 3, 6); r('#d9482b', 111, y - 11, 3, 2);
  }
}

export default function Fishing({ profile }) {
  const t = useT();
  const dialogRef = useRef(null);
  const canvasRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle → waiting → bite → caught | missed
  const [count, setCount] = useState(0);
  const [shown, setShown] = useState(null);
  const [early, setEarly] = useState(false);
  const fishes = profile.about;

  useEffect(() => {
    if (phase === 'waiting') {
      const id = setTimeout(() => setPhase('bite'), 1200 + Math.random() * 2200);
      return () => clearTimeout(id);
    }
    if (phase === 'bite') {
      const id = setTimeout(() => { setEarly(false); setPhase('missed'); }, 1800);
      return () => clearTimeout(id);
    }
  }, [phase]);

  useEffect(() => {
    if (!open) return;
    const hero = document.createElement('canvas');
    hero.width = 16; hero.height = 20;
    drawHero(hero.getContext('2d'), 'right', 0);
    const g = canvasRef.current.getContext('2d');
    let id;
    const tick = (t) => {
      drawScene(g, hero, phase === 'missed' ? 'idle' : phase, t);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [open, phase]);

  const act = () => {
    if (phase === 'bite') {
      const i = count % fishes.length;
      setShown(i); setCount(count + 1); setPhase('caught');
    } else if (phase === 'waiting') {
      setEarly(true); setPhase('missed');
    } else {
      setShown(null); setPhase('waiting');
    }
  };

  const openScene = () => { setOpen(true); dialogRef.current.showModal(); dialogRef.current.scrollTop = 0; };
  const caught = Math.min(count, fishes.length);
  const message = {
    idle: t('กดเหวี่ยงเบ็ด แล้วรอให้มีเครื่องหมาย ! ค่อยกดดึง', 'Cast your line, wait for the ! mark, then pull'),
    waiting: t('รอปลากินเบ็ด...', 'Waiting for a bite...'),
    bite: t('ปลากินเบ็ดแล้ว! ดึงเลย!', 'A bite! Pull now!'),
    caught: t('ตกได้แล้ว!', 'You caught one!'),
    missed: early ? t('ดึงเร็วไปนิด ลองใหม่นะ', 'Too early, try again') : t('ปลาหนีไปแล้ว ลองใหม่นะ', 'It got away, try again'),
  }[phase];
  const button = phase === 'bite' || phase === 'waiting' ? t('💪 ดึง!', '💪 Pull!') : t('🎣 เหวี่ยงเบ็ด', '🎣 Cast');

  return (
    <>
      <button type="button" className="btn about" onClick={openScene}>{t('🎣 รู้จักฉัน', '🎣 About me')}</button>
      <dialog ref={dialogRef} className="pond" onClose={() => { setOpen(false); setPhase('idle'); }}>
        <div className="sheet">
          <div className="pond-head">
            <h2>{t('ตกปลา รู้จัก', 'Fish to meet')} {profile.fullName.split(' ')[0]}</h2>
            <button type="button" className="btn" onClick={() => dialogRef.current.close()}>{t('✕ ปิด', '✕ Close')}</button>
          </div>
          <canvas ref={canvasRef} width="160" height="100" onClick={act} />
          <p className="status" role="status">{message}</p>
          <button type="button" className="btn cast" onClick={act}>{button}</button>
          <div className="basket">
            {fishes.map((f, i) => (
              <button key={f.title} type="button" disabled={i >= caught} aria-pressed={shown === i} onClick={() => setShown(i)}>
                <span>{i < caught ? f.fish : '❔'}</span>{i < caught ? f.title : '???'}
              </button>
            ))}
          </div>
          {shown !== null && (
            <div className="catch">
              <h3>{fishes[shown].fish} {fishes[shown].title}</h3>
              {fishes[shown].lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          )}
          {caught < fishes.length && (
            <button type="button" className="skip" onClick={() => { setCount(fishes.length); setShown(0); setPhase('idle'); }}>
              {t('ไม่มีเวลาตก? เปิดดูข้อมูลทั้งหมด', 'No time to fish? Show everything')}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
