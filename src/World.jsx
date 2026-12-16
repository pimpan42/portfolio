import { createRef, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import Hero from './Hero.jsx';
import { DECOS, CITY_DECOS } from './sprites.js';
import { pathD, pathX } from './path.js';

// วางการ์ดสลับซ้าย-ขวา แล้วคำนวณจุดที่ทางเดินต้องผ่าน
function computeLayout(width, cards, projects) {
  const mobile = width <= 700;
  const center = width / 2;
  const pts = [{ x: mobile ? 48 : center, y: 0 }];
  const positions = [], stops = [];
  let y = 120;

  cards.forEach((card, i) => {
    const left = !mobile && i % 2 === 0;
    const { offsetWidth: w, offsetHeight: h } = card;
    const x = mobile ? 98 : left ? center - w - 80 : center + 80;
    positions.push({ left: Math.max(10, x), top: y });
    const mid = y + h / 2;
    pts.push({ x: mobile ? 48 : center + (left ? -28 : 28), y: mid });
    stops.push({ y: mid, title: projects[i].title });
    y += h + (mobile ? 90 : 120);
  });

  const height = y + 160;
  pts.push({ x: mobile ? 48 : center, y: height });
  return { width, height, pts, positions, stops };
}

function makeDecos({ width, height, pts }, sprites) {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const list = [];
  for (let i = 0; i < height / 22; i++) {
    const [src, size] = sprites[Math.floor(rand() * sprites.length)];
    const x = rand() * (width - size), y = rand() * (height - 100);
    if (Math.abs(x + size / 2 - pathX(pts, y)) >= 75) list.push({ src, size, x, y }); // ไม่วางทับทางเดิน
  }
  return list;
}

const ROAD = {
  farm: ['#c4954f', '#e9c98a', '#cfa766'],
  city: ['#8b90b5', '#2b2e45', '#ffd76a'],
};

export default function World({ projects, onVisit, onPick, city }) {
  const worldRef = useRef(null);
  const cardRefs = useMemo(() => projects.map(() => createRef()), [projects]);
  const [layout, setLayout] = useState(null);
  const [near, setNear] = useState(-1);
  const handleNear = useCallback((i) => {
    setNear(i);
    if (i >= 0) onVisit(i);
  }, [onVisit]);

  useLayoutEffect(() => {
    const update = () =>
      setLayout(computeLayout(worldRef.current.clientWidth, cardRefs.map((r) => r.current), projects));
    const observer = new ResizeObserver(update);
    observer.observe(worldRef.current);
    cardRefs.forEach((r) => observer.observe(r.current));
    update();
    return () => observer.disconnect();
  }, [cardRefs, projects]);

  const decos = useMemo(() => (layout ? makeDecos(layout, city ? CITY_DECOS : DECOS) : []), [layout, city]);
  const [edge, road, line] = ROAD[city ? 'city' : 'farm'];
  const d = layout ? pathD(layout.pts) : '';

  return (
    <main className="world" ref={worldRef} style={{ height: layout?.height }}>
      {decos.map((deco, i) => (
        <img key={i} className="deco px" src={deco.src} alt="" style={{ left: deco.x, top: deco.y, width: deco.size }} />
      ))}
      {layout && (
        <svg className="path" viewBox={`0 0 ${layout.width} ${layout.height}`} fill="none" aria-hidden="true">
          <path d={d} stroke={edge} strokeWidth="66" />
          <path d={d} stroke={road} strokeWidth="54" />
          <path d={d} stroke={line} strokeWidth={city ? 4 : 8} strokeDasharray={city ? '16 18' : '4 30'} strokeLinecap="round" />
        </svg>
      )}
      {projects.map((p, i) => (
        <ProjectCard key={i} ref={cardRefs[i]} project={p} style={layout?.positions[i]} near={near === i} onPick={onPick} city={city} />
      ))}
      <Hero worldRef={worldRef} layout={layout} onNear={handleNear} city={city} />
    </main>
  );
}
