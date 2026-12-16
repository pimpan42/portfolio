import { useT } from './lang.js';
import { useEffect, useRef, useState } from 'react';
import { drawHero } from './sprites.js';

// ฉากยิงบั๊ก (ธีมเมือง): ยิงโดน 1 ตัว = เปิดข้อมูลส่วนตัว 1 หัวข้อ
const HERO_X = 80; // ตำแหน่งปืนอยู่กลางจอ
const HIT_RANGE = 11;

const bugX = (t) => 80 + Math.sin(t / 900) * 66;
const bugY = (t) => 22 + Math.sin(t / 260) * 4;

function drawScene(g, hero, game, t) {
  const r = (color, x, y, w = 1, h = 1) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); };
  r('#141735', 0, 0, 160, 100);
  r('#3b2a6b', 0, 46, 160, 40);
  [[0, 40, 18], [20, 56, 14], [36, 48, 22], [104, 52, 16], [122, 36, 20], [144, 50, 16]].forEach(([x, y, w]) => {
    r('#1f2342', x, y, w, 86 - y);
    for (let wy = y + 4; wy < 80; wy += 7) for (let wx = x + 3; wx < x + w - 3; wx += 6) r((wx + wy) % 3 ? '#ffd76a' : '#3a3f6b', wx, wy, 2, 2);
  });
  r('#2b2e45', 0, 86, 160, 14);
  for (let x = 4; x < 160; x += 18) r('#ffd76a', x, 93, 9, 1);
  g.drawImage(hero, HERO_X - 8, 74);
  r('#cfd3ee', HERO_X - 1, 68, 3, 8); // ปืนเลเซอร์

  if (game.shot) r('#35e0c2', HERO_X - 1, game.shot.y, 3, 7);

  const x = bugX(game.clock), y = bugY(game.clock);
  if (t < game.boomUntil) {
    [[-9, 0], [9, 0], [0, -9], [0, 9], [-6, -6], [6, 6], [-6, 6], [6, -6]].forEach(([dx, dy]) => r('#ffd76a', game.boomX + dx, game.boomY + dy, 3, 3));
    return;
  }
  const flap = Math.floor(t / 120) % 2;
  r('#bdeeffaa', x - 9, y - 5 + flap * 2, 6, 4); r('#bdeeffaa', x + 4, y - 5 + flap * 2, 6, 4);
  r('#ff6b81', x - 4, y - 4, 9, 9);
  r('#151829', x, y - 4, 1, 9); r('#151829', x - 3, y - 6, 1, 2); r('#151829', x + 3, y - 6, 1, 2);
  r('#fff', x - 2, y - 2, 2, 2); r('#fff', x + 2, y - 2, 2, 2);
}

export default function Shooter({ profile }) {
  const t = useT();
  const dialogRef = useRef(null);
  const canvasRef = useRef(null);
  const game = useRef({ clock: 0, shot: null, boomUntil: 0, boomX: 0, boomY: 0 });
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [shown, setShown] = useState(null);
  const [message, setMessage] = useState('ready') // ready | hit | miss;
  const topics = profile.about;
  const got = Math.min(count, topics.length);

  useEffect(() => {
    if (!open) return;
    const hero = document.createElement('canvas');
    hero.width = 16; hero.height = 20;
    drawHero(hero.getContext('2d'), 'up', 0, true);
    const g = canvasRef.current.getContext('2d');
    let id, last = performance.now();
    const tick = (now) => {
      const s = game.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now >= s.boomUntil) s.clock += dt * 1000;
      if (s.shot) {
        s.shot.y -= 170 * dt;
        const x = bugX(s.clock), y = bugY(s.clock);
        if (Math.abs(x - HERO_X) <= HIT_RANGE && s.shot.y <= y + 5) {
          s.shot = null; s.boomUntil = now + 500; s.boomX = x; s.boomY = y;
          setCount((c) => c + 1);
          setMessage('hit');
        } else if (s.shot.y < -8) {
          s.shot = null;
          setMessage('miss');
        }
      }
      drawScene(g, hero, s, now);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [open]);

  // ยิงโดนแล้วเปิดหัวข้อล่าสุดให้อ่าน
  useEffect(() => {
    if (count) setShown((count - 1) % topics.length);
  }, [count, topics.length]);

  const fire = () => {
    const s = game.current;
    if (!s.shot && performance.now() >= s.boomUntil) s.shot = { y: 66 };
  };
  const openScene = () => { setOpen(true); dialogRef.current.showModal(); dialogRef.current.scrollTop = 0; };

  return (
    <>
      <button type="button" className="btn about" onClick={openScene}>{t('🎯 รู้จักฉัน', '🎯 About me')}</button>
      <dialog ref={dialogRef} className="pond" onClose={() => { setOpen(false); game.current.shot = null; }}>
        <div className="sheet">
          <div className="pond-head">
            <h2>{t('ยิงบั๊ก รู้จัก', 'Squash bugs to meet')} {profile.fullName.split(' ')[0]}</h2>
            <button type="button" className="btn" onClick={() => dialogRef.current.close()}>{t('✕ ปิด', '✕ Close')}</button>
          </div>
          <canvas ref={canvasRef} width="160" height="100" onPointerDown={fire} />
          <p className="status" role="status">
            {{
              ready: t('รอให้บั๊กบินมาตรงกลาง แล้วกดยิง', 'Wait for the bug to reach the middle, then shoot'),
              hit: t('โดนแล้ว! บั๊กถูกแก้เรียบร้อย', 'Hit! Bug fixed'),
              miss: t('พลาดไปนิด ลองใหม่นะ', 'Just missed, try again'),
            }[message]}
          </p>
          <button type="button" className="btn cast" onClick={fire}>{t('🔫 ยิง!', '🔫 Shoot!')}</button>
          <div className="basket">
            {topics.map((f, i) => (
              <button key={f.title} type="button" disabled={i >= got} aria-pressed={shown === i} onClick={() => setShown(i)}>
                <span>{i < got ? '✅' : '🐞'}</span>{i < got ? f.title : '???'}
              </button>
            ))}
          </div>
          {shown !== null && (
            <div className="catch">
              <h3>{topics[shown].title}</h3>
              {topics[shown].lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          )}
          {got < topics.length && (
            <button type="button" className="skip" onClick={() => { setCount(topics.length); setShown(0); }}>
              {t('ไม่มีเวลาเล่น? เปิดดูข้อมูลทั้งหมด', 'No time to play? Show everything')}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
