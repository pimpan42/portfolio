import { useT } from './lang.js';
import { forwardRef, useEffect, useState } from 'react';
import Gallery from './Gallery.jsx';

const TABS = [['about', 'ภาพรวม', 'Overview'], ['did', 'สิ่งที่ทำ', 'What I did'], ['tech', 'เครื่องมือ', 'Tech']];

// ธีมเมือง: เปลี่ยนไอคอนฤดูหน้าป้ายเป็นไอคอนแบบเมือง
const CITY_ICONS = { '🌸': '🏢', '☀️': '🏥', '🍁': '📡', '❄️': '📱', '🌾': '⚡' };

const ProjectCard = forwardRef(function ProjectCard({ project, style, near, onPick, city }, ref) {
  const t = useT();
  const [show, setShow] = useState(false);
  const [tab, setTab] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  const { title, theme, season, role, desc, did = [], tags = [], image, images = image ? [image] : [], link } = project;
  return (
    <article ref={ref} style={style} onClick={() => onPick(theme)} className={`card${show ? ' show' : ''}${near ? ' near' : ''}`}>
      <span className="season">{city ? season.replace(/^\S+/, (icon) => CITY_ICONS[icon] ?? icon) : season}</span>
      <Gallery images={images} title={title} />
      <h2>{title}</h2>
      {role && <p className="role">{role}</p>}
      <div className="tabs">
        {TABS.filter(([id]) => (id !== 'did' || did.length) && (id !== 'tech' || tags.length)).map(([id, th, en]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{t(th, en)}</button>
        ))}
      </div>
      <div className="panel">
        {tab === 'about' && <p>{desc}</p>}
        {tab === 'did' && <ul>{did.map((d) => <li key={d}>{d}</li>)}</ul>}
        {tab === 'tech' && <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>}
      </div>
      {link && <a className="btn" href={link} target="_blank" rel="noopener noreferrer">{t('เข้าไปดู ➜', 'Visit ➜')}</a>}
    </article>
  );
});

export default ProjectCard;
