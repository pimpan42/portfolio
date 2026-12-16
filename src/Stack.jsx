import { useEffect, useRef, useState } from 'react';
import { useT } from './lang.js';

// เมือง: ต่อตึกให้ตรง 1 ชั้น = 1 ที่ทำงาน (เรียงจากเก่าไปใหม่)
const W = 90, H = 30, GROUND = 164, CENTER = 110, MARGIN = 30;
const swingX = (t) => CENTER + Math.sin(t / 650) * 62;
const floorY = (n) => GROUND - H * (n + 1);

function draw(g, careers, floors, moving) {
  const r = (color, x, y, w = 1, h = 1) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); };
  r('#141735', 0, 0, 220, 180);
  for (let i = 0; i < 30; i++) r('#cfd3ee', (i * 67) % 218, (i * 29) % 90);
  [[0, 120, 26], [30, 136, 20], [166, 128, 22], [192, 110, 28]].forEach(([x, y, w]) => r('#232747', x, y, w, GROUND - y));
  r('#2b2e45', 0, GROUND, 220, 16);
  const block = (i, x, y) => {
    r('#6c5ce7', x - W / 2, y, W, H); r('#1f2238', x - W / 2 + 2, y + 2, W - 4, H - 3);
    for (let wx = 6; wx < W - 8; wx += 12) r('#ffd76a', x - W / 2 + wx, y + 5, 6, 7);
    g.fillStyle = '#e8eaff'; g.font = 'bold 10px monospace'; g.textAlign = 'center';
    g.fillText(careers[i].short, Math.round(x), Math.round(y) + 24);
  };
  floors.forEach((f, level) => block(f.i, f.x, floorY(level)));
  if (moving) block(moving.i, moving.x, moving.y);
}

export default function Stack({ careers, done, onPlace }) {
  const t = useT();
  const canvasRef = useRef(null);
  const next = careers.findIndex((_, i) => !done.has(i));
  const game = useRef({ offsets: {}, drop: null, x: CENTER });
  const props = useRef({});
  props.current = { careers, done, next, onPlace };
  const [message, setMessage] = useState('ready'); // ready | hit | miss

  useEffect(() => {
    const g = canvasRef.current.getContext('2d');
    let id, last = performance.now();
    const tick = (now) => {
      const s = game.current, { careers, done, next, onPlace } = props.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const floors = careers.map((_, i) => i).filter((i) => done.has(i)).map((i) => ({ i, x: s.offsets[i] ?? CENTER }));
      let moving = null;
      if (next >= 0) {
        const level = floors.length;
        const hover = Math.max(2, floorY(level) - 34);
        if (s.drop) {
          s.drop.y += 220 * dt;
          const under = floors.at(-1)?.x ?? CENTER;
          const lined = Math.abs(s.drop.x - under) <= MARGIN;
          if (lined && s.drop.y >= floorY(level)) {
            s.offsets[next] = s.drop.x; s.drop = null;
            setMessage('hit'); onPlace(next);
          } else if (s.drop.y > 180) {
            s.drop = null; setMessage('miss');
          }
          if (s.drop) moving = { i: next, ...s.drop };
        } else {
          s.x = swingX(now);
          moving = { i: next, x: s.x, y: hover };
        }
      }
      draw(g, careers, floors, moving);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const drop = () => {
    const s = game.current;
    if (next < 0 || s.drop) return;
    s.drop = { x: s.x, y: Math.max(2, floorY(done.size) - 34) };
  };

  return (
    <>
      <p>{t('วางอาคารให้ตรงกันเพื่อแสดงประวัติการทำงานแต่ละแห่ง', 'Align and place each floor to reveal a position')}</p>
      <canvas ref={canvasRef} className="field" width="220" height="180" onPointerDown={drop} aria-label={t('เกมต่อตึก', 'Tower stacking game')} />
      <p className="status" role="status">
        {next < 0 ? t('ครบทุกชั้นแล้ว', 'Tower complete') : {
          ready: t('เรียงจากที่ทำงานแรกขึ้นไป', 'Ordered from the first position upwards'),
          hit: t('วางสำเร็จ สามารถวางชั้นถัดไปได้', 'Placed. Continue with the next floor'),
          miss: t('ตำแหน่งยังไม่ตรง กรุณาลองอีกครั้ง', 'Not aligned. Please try again'),
        }[message]}
      </p>
      <button type="button" className="btn cast" disabled={next < 0} onClick={drop}>{t('วางชั้น', 'Place floor')}</button>
    </>
  );
}
