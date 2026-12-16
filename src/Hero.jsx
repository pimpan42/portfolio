import { useT } from './lang.js';
import { useEffect, useRef } from 'react';
import { drawHero } from './sprites.js';

export const HERO_AT = 0.5; // ตัวละครอยู่ตรงไหนของจอ (0 = ซ้ายสุด)

// ตัวละคร: ขยับด้วย requestAnimationFrame โดยแก้ DOM ตรง ๆ จะได้ไม่ต้อง re-render ทุกเฟรม
export default function Hero({ worldRef, trackRef, layout, onNear, city }) {
  const t = useT();
  const heroRef = useRef(null);
  const bubbleRef = useRef(null);
  const canvasRef = useRef(null);
  const state = useRef({ x: 40, facing: 'right', walked: 0 });

  useEffect(() => {
    if (!layout) return;
    const { width, shift, trackWidth, stops } = layout;
    const ctx = canvasRef.current.getContext('2d');
    let frameId, last = performance.now(), lastNear = null;

    const tick = (now) => {
      const s = state.current;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // เลื่อนลงไปเท่าไร ฉากก็เลื่อนซ้ายเท่านั้น
      const camera = Math.max(0, Math.min(shift, -worldRef.current.getBoundingClientRect().top));
      trackRef.current.style.transform = `translateX(${-camera}px)`;

      const target = Math.max(40, Math.min(trackWidth - 40, camera + width * HERO_AT));
      const diff = target - s.x;
      let step = Math.sign(diff) * Math.min(Math.abs(diff), 320 * dt); // ความเร็วเดิน (px/วินาที)
      if (Math.abs(diff) > width * 0.3) step = diff - Math.sign(diff) * width * 0.3; // เลื่อนไกลมาก ให้ตามมาทัน
      s.x += step;
      const moving = Math.abs(step) > 0.3;
      if (moving) {
        s.facing = step > 0 ? 'right' : 'left';
        s.walked += Math.abs(step);
      }
      heroRef.current.style.left = `${s.x - 32}px`;
      drawHero(ctx, s.facing, moving ? [1, 0, 2, 0][Math.floor(s.walked / 18) % 4] : 0, city);

      const near = stops.findIndex((stop) => Math.abs(stop.x - s.x) < 200);
      const bubble = bubbleRef.current;
      if (near !== lastNear) {
        lastNear = near;
        onNear(near);
        if (near >= 0) bubble.textContent = `${t('ผลงาน:', 'Project:')} ${stops[near].title}`;
        bubble.classList.toggle('on', near >= 0);
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [layout, worldRef, trackRef, onNear, city]);

  return (
    <div className="hero" ref={heroRef} aria-hidden="true">
      <div className="bubble" ref={bubbleRef} />
      <canvas ref={canvasRef} width="16" height="20" />
    </div>
  );
}
