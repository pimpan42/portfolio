import { useEffect, useRef, useState } from 'react';
import { drawHero } from './sprites.js';
import { useT } from './lang.js';

// ฟาร์ม: เดินไปที่แปลงแล้วกดปลูก 1 แปลง = 1 ที่ทำงาน
const PLOTS = [[50, 52], [170, 52], [50, 112], [170, 112]];
const KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] };
const plotAt = (p) => PLOTS.findIndex(([x, y]) => Math.abs(p.x - x) < 24 && Math.abs(p.y - y) < 20);

function draw(g, hero, me, done, t) {
  const r = (color, x, y, w = 1, h = 1) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), w, h); };
  r('#8fcf5a', 0, 0, 220, 150);
  for (let i = 0; i < 40; i++) r('#7ab848', (i * 53) % 216, (i * 31) % 146, 3, 2);
  for (let x = 0; x < 220; x += 14) { r('#b9773f', x + 3, 4, 3, 12); r('#d99b5c', x, 8, 14, 2); }
  PLOTS.forEach(([x, y], i) => {
    r('#7a4a24', x - 24, y - 16, 48, 34); r('#8f5a2e', x - 22, y - 14, 44, 30);
    for (let k = -8; k <= 10; k += 9) r('#6b4226', x - 20, y + k, 40, 2);
    if (!done.has(i)) { r('#fff4d6', x - 3, y - 6, 6, 6); r('#7a4a24', x - 1, y, 2, 6); return; }
    [-12, 0, 12].forEach((dx) => {
      const bob = Math.floor(t / 400 + dx) % 2;
      r('#3f8a2f', x + dx - 1, y - 8 + bob, 2, 12); r('#4ea83c', x + dx - 5, y - 6 + bob, 4, 3); r('#4ea83c', x + dx + 1, y - 9 + bob, 4, 3);
      r(['#e8772e', '#ffe066', '#ff7096', '#b98cff'][i % 4], x + dx - 3, y - 13 + bob, 6, 6);
    });
  });
  g.drawImage(hero, Math.round(me.x - 8), Math.round(me.y - 16));
}

export default function Garden({ careers, done, onPlant }) {
  const t = useT();
  const canvasRef = useRef(null);
  const game = useRef({ x: 110, y: 82, goal: null, held: new Set(), facing: 'down', walked: 0, near: -1 });
  const doneRef = useRef(done);
  doneRef.current = done;
  const [near, setNear] = useState(-1);

  useEffect(() => {
    const hero = document.createElement('canvas');
    hero.width = 16; hero.height = 20;
    const hg = hero.getContext('2d');
    const g = canvasRef.current.getContext('2d');
    let id, last = performance.now();
    const tick = (now) => {
      const s = game.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let dx = 0, dy = 0;
      s.held.forEach((k) => { dx += KEYS[k][0]; dy += KEYS[k][1]; });
      if (!dx && !dy && s.goal) {
        const gx = s.goal.x - s.x, gy = s.goal.y - s.y;
        if (Math.hypot(gx, gy) < 2) s.goal = null;
        else { dx = gx / Math.hypot(gx, gy); dy = gy / Math.hypot(gx, gy); }
      }
      const moving = dx !== 0 || dy !== 0;
      if (moving) {
        s.x = Math.max(8, Math.min(212, s.x + dx * 75 * dt));
        s.y = Math.max(28, Math.min(146, s.y + dy * 75 * dt));
        s.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy > 0 ? 'down' : 'up';
        s.walked += 75 * dt;
      }
      const at = plotAt(s);
      if (at !== s.near) { s.near = at; setNear(at); }
      drawHero(hg, s.facing, moving ? [1, 0, 2, 0][Math.floor(s.walked / 5) % 4] : 0);
      draw(g, hero, s, doneRef.current, now);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const plant = () => { if (game.current.near >= 0) onPlant(game.current.near); };
  const walkTo = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    game.current.goal = { x: ((e.clientX - box.left) / box.width) * 220, y: ((e.clientY - box.top) / box.height) * 150 + 6 };
    e.currentTarget.focus({ preventScroll: true });
  };
  const onKey = (e) => {
    if (KEYS[e.key]) { e.preventDefault(); game.current.held.add(e.key); game.current.goal = null; }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); plant(); }
  };

  return (
    <>
      <p>{t('แตะจุดที่อยากเดินไป หรือใช้ปุ่มลูกศร พอถึงแปลงแล้วกดปลูก', 'Tap where to walk, or use the arrow keys. Plant when you reach a plot')}</p>
      <canvas ref={canvasRef} className="field" width="220" height="150" tabIndex="0" aria-label={t('แปลงผัก', 'Vegetable field')}
        onPointerDown={walkTo} onKeyDown={onKey} onKeyUp={(e) => game.current.held.delete(e.key)} onBlur={() => game.current.held.clear()} />
      <button type="button" className="btn cast" disabled={near < 0} onClick={plant}>
        {near < 0 ? t('🚶 เดินไปที่แปลง', '🚶 Walk to a plot')
          : done.has(near) ? `🌻 ${careers[near].short}` : t('🌱 ปลูก', '🌱 Plant')}
      </button>
    </>
  );
}
