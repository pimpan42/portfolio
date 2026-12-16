import { createRef, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import Hero, { HERO_AT } from './Hero.jsx';
import { DECOS, CITY_DECOS } from './sprites.js';

// เลื่อนลง = ฉากเลื่อนไปทางขวา: การ์ดเรียงแนวนอนเหนือถนน
function computeLayout(width, height, cards, projects) {
  // ทำให้การ์ดสูงเท่ากันทุกใบ: วัดความสูงจริงก่อน แล้วยืดให้เท่าใบที่สูงสุด
  cards.forEach((card) => { card.style.minHeight = ''; });
  const cardH = Math.max(...cards.map((card) => card.offsetHeight));
  cards.forEach((card) => { card.style.minHeight = `${cardH}px`; });
  const cardW = cards[0].offsetWidth;
  const space = cardW + (width <= 700 ? 48 : 110);
  const first = Math.max(cardW / 2 + 16, width * 0.5);
  const positions = [], stops = [];
  let tallest = 0;

  cards.forEach((card, i) => {
    const x = first + i * space;
    // ย่อการ์ดให้พอดีกับจอเตี้ย
    const scale = Math.max(0.5, Math.min(1, (height - 250) / cardH));
    tallest = Math.max(tallest, cardH * scale);
    positions.push({ left: x - cardW / 2, bottom: 180, scale, transformOrigin: 'bottom center' });
    stops.push({ x, title: projects[i].title });
  });

  // ดึงฉากขึ้นเท่ากับที่ว่างเหนือการ์ด การ์ดใบแรกจะอยู่ใต้ "เลื่อนลง" พอดี
  const lift = Math.max(0, height - 180 - tallest - 24);
  const trackWidth = stops.at(-1).x + width * (1 - HERO_AT);
  return { width, height, lift, trackWidth, shift: Math.max(0, trackWidth - width), positions, stops };
}

function makeDecos({ trackWidth }, sprites) {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const list = [];
  for (let x = 10; x < trackWidth; x += 70 + rand() * 60) {
    const [src, size] = sprites[Math.floor(rand() * sprites.length)];
    list.push({ src, size, x, bottom: 92 + rand() * 22 });
  }
  return list;
}

const ROAD = {
  farm: ['#c4954f', '#e9c98a', '#cfa766'],
  city: ['#8b90b5', '#2b2e45', '#ffd76a'],
};

export default function World({ projects, onVisit, onPick, city }) {
  const worldRef = useRef(null);
  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useMemo(() => projects.map(() => createRef()), [projects]);
  const [layout, setLayout] = useState(null);
  const [near, setNear] = useState(-1);
  const handleNear = useCallback((i) => {
    setNear(i);
    if (i >= 0) onVisit(i);
  }, [onVisit]);

  useLayoutEffect(() => {
    const update = () =>
      setLayout(computeLayout(viewRef.current.clientWidth, viewRef.current.clientHeight, cardRefs.map((r) => r.current), projects));
    const observer = new ResizeObserver(update);
    observer.observe(viewRef.current);
    cardRefs.forEach((r) => { observer.observe(r.current); observer.observe(r.current.querySelector('.panel')); });
    update();
    return () => observer.disconnect();
  }, [cardRefs, projects]);

  // ใช้คีย์บอร์ดเลือกการ์ดที่อยู่นอกจอ ให้เลื่อนหน้าตามไป
  const follow = (e) => {
    const i = cardRefs.findIndex((r) => r.current.contains(e.target));
    if (i < 0 || !e.target.matches(':focus-visible')) return;
    const top = worldRef.current.getBoundingClientRect().top + scrollY;
    scrollTo(0, top + Math.min(layout.shift, Math.max(0, layout.stops[i].x - layout.width * HERO_AT)));
  };

  const decos = useMemo(() => (layout ? makeDecos(layout, city ? CITY_DECOS : DECOS) : []), [layout, city]);
  const [edge, road, line] = ROAD[city ? 'city' : 'farm'];

  return (
    <main className="world" ref={worldRef} style={{ height: layout ? layout.height + layout.shift : undefined, marginTop: layout ? -layout.lift : undefined }}>
      <div className="view" ref={viewRef} onScroll={(e) => { e.currentTarget.scrollLeft = 0; }}>
        <div className="track" ref={trackRef} style={{ width: layout?.trackWidth }} onFocus={follow}>
          {decos.map((deco, i) => (
            <img key={i} className="deco px" src={deco.src} alt="" style={{ left: deco.x, bottom: deco.bottom, width: deco.size }} />
          ))}
          <div className="road" style={{ background: road, borderColor: edge, '--line': line }} />
          {projects.map((p, i) => (
            <ProjectCard key={i} ref={cardRefs[i]} project={p} style={layout?.positions[i]} near={near === i} onPick={onPick} city={city} />
          ))}
          <Hero worldRef={worldRef} trackRef={trackRef} layout={layout} onNear={handleNear} city={city} />
        </div>
      </div>
    </main>
  );
}
