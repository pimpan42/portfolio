import { useT } from './lang.js';
import { useEffect, useRef } from 'react';
import { drawHero } from './sprites.js';
import { pathX } from './path.js';

// ตัวละคร: ขยับด้วย requestAnimationFrame โดยแก้ DOM ตรง ๆ จะได้ไม่ต้อง re-render ทุกเฟรม
export default function Hero({ worldRef, layout, onNear, city }) {
  const t = useT();
  const heroRef = useRef(null);
  const bubbleRef = useRef(null);
  const canvasRef = useRef(null);
  const state = useRef({ y: 40, facing: 'down', walked: 0 });

  useEffect(() => {
    if (!layout) return;
    const { pts, stops, height } = layout;
    const ctx = canvasRef.current.getContext('2d');
    let frameId, last = performance.now(), lastNear = null;

    const tick = (now) => {
      const s = state.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = Math.max(40, Math.min(height - 60, innerHeight * 0.55 - worldRef.current.getBoundingClientRect().top));
      const diff = target - s.y;
      let step = Math.sign(diff) * Math.min(Math.abs(diff), 320 * dt); // ความเร็วเดิน (px/วินาที)
      if (Math.abs(diff) > innerHeight) step = diff - Math.sign(diff) * innerHeight; // เลื่อนไกลมาก ให้ตามมาทัน

      const prevX = pathX(pts, s.y);
      s.y += step;
      const x = pathX(pts, s.y);
      const moving = Math.abs(step) > 0.3;
      if (moving) {
        const dx = x - prevX;
        s.facing = Math.abs(dx) > Math.abs(step) * 0.8 ? (dx < 0 ? 'left' : 'right') : step > 0 ? 'down' : 'up';
        s.walked += Math.abs(step);
      }
      heroRef.current.style.left = `${x - 32}px`;
      heroRef.current.style.top = `${s.y - 70}px`;
      drawHero(ctx, s.facing, moving ? [1, 0, 2, 0][Math.floor(s.walked / 18) % 4] : 0, city);

      const near = stops.findIndex((stop) => Math.abs(stop.y - s.y) < 110);
      const bubble = bubbleRef.current;
      if (near !== lastNear) {
        lastNear = near;
        onNear(near);
        if (near >= 0) bubble.textContent = `${t('! เจอ', '! Found')} ${stops[near].title}`;
        bubble.classList.toggle('on', near >= 0);
      }
      bubble.style.marginLeft = `${Math.max(0, bubble.offsetWidth / 2 + 6 - x)}px`; // กันล้นขอบจอ
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [layout, worldRef, onNear, city]);

  return (
    <div className="hero" ref={heroRef} aria-hidden="true">
      <div className="bubble" ref={bubbleRef} />
      <canvas ref={canvasRef} width="16" height="20" />
    </div>
  );
}
