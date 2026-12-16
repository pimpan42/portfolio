import { useT } from './lang.js';
import { useEffect, useRef, useState } from 'react';

// ปุ่มเลื่อนหน้าให้อัตโนมัติ ตัวละครจะเดินลงมาเอง
export default function AutoWalk() {
  const t = useT();
  const [on, setOn] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!on) return;
    let y = scrollY, last = performance.now(), frameId;
    const tick = (now) => {
      y += 110 * Math.min(0.05, (now - last) / 1000);
      last = now;
      scrollTo(0, y);
      if (y >= document.documentElement.scrollHeight - innerHeight) setOn(false);
      else frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    const stop = (e) => { if (e.target !== buttonRef.current) setOn(false); };
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((ev) => addEventListener(ev, stop, { passive: true }));
    return () => {
      cancelAnimationFrame(frameId);
      events.forEach((ev) => removeEventListener(ev, stop));
    };
  }, [on]);

  return (
    <button ref={buttonRef} className="btn auto" onClick={() => setOn(!on)}>
      {on ? t('⏸ หยุดเดิน', '⏸ Stop') : t('▶ เดินอัตโนมัติ', '▶ Auto walk')}
    </button>
  );
}
