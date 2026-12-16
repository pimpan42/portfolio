import { useCallback, useEffect, useMemo, useState } from 'react';
import World from './World.jsx';
import AutoWalk from './AutoWalk.jsx';
import Weather from './Weather.jsx';
import SkillBag from './SkillBag.jsx';
import Summary from './Summary.jsx';
import Fishing from './Fishing.jsx';
import Shooter from './Shooter.jsx';
import { PROFILE, PROJECTS } from './projects.js';
import './city.css';
import Career from './Career.jsx';
import './career.css';
import './mobile.css';
import { Lang } from './lang.js';

const firstLang = () => new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'th';
const localize = (item, en) => (en ? { ...item, ...item.en } : item);

// เปิดมาเป็นธีมเมืองเสมอ ยกเว้นลิงก์ที่มี ?mode=farm
const firstMode = () => new URLSearchParams(location.search).get('mode') || 'city';

export default function App() {
  const [theme, setTheme] = useState('spring');
  const [visited, setVisited] = useState(() => new Set());
  const done = visited.size === PROJECTS.length;
  const [mode, setMode] = useState(firstMode);
  const city = mode === 'city';
  const [lang, setLang] = useState(firstLang);
  const en = lang === 'en';
  const t = (th, english) => (en ? english : th);
  const profile = useMemo(() => localize(PROFILE, en), [en]);
  const projects = useMemo(() => PROJECTS.map((p) => localize(p, en)), [en]);
  const title = profile.name;

  useEffect(() => {
    document.body.dataset.mode = mode;
    document.title = title;
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [mode, lang, title]);

  useEffect(() => { document.body.dataset.theme = theme; }, [theme]);

  const visit = useCallback((i) => {
    setTheme(PROJECTS[i].theme);
    setVisited((v) => (v.has(i) ? v : new Set(v).add(i)));
  }, []);

  return (
    <Lang.Provider value={lang}>
      <Weather theme={theme} city={city} />
      <nav className="topbar">
        <Summary profile={profile} />
        {city ? <Shooter profile={profile} /> : <Fishing profile={profile} />}
        <div className="toggles">
          <button type="button" className="btn" onClick={() => setLang(en ? 'th' : 'en')} aria-label={t('Switch to English', 'เปลี่ยนเป็นภาษาไทย')}>
            🌐 {en ? 'ไทย' : 'EN'}
          </button>
          <button type="button" className="btn" onClick={() => setMode(city ? 'farm' : 'city')}>
            {city ? t('🌾 ธีมฟาร์ม', '🌾 Farm') : t('🏙️ ธีมเมือง', '🏙️ City')}
          </button>
        </div>
      </nav>
      <header>
        <div className="cloud" style={{ top: '6%' }} />
        <div className="cloud" style={{ top: '30%', animationDelay: '-35s', scale: '.7' }} />
        <div className="board">
          <h1>{title}</h1>
          <p><b>{profile.position}</b></p>
          <p>{city ? profile.tagline.replace('🌱', '🏙️') : profile.tagline}</p>
        </div>
        <p className="hint">{t('⬇ เลื่อนลง', '⬇ Scroll down')}</p>
      </header>
      <World projects={projects} onVisit={visit} onPick={setTheme} city={city} />
      <Career careers={profile.careers} city={city} />
      <footer>
        <div className="board">
          {done && <p className="quest">{t(`🏆 Quest Complete! คุณเดินชมครบ ${PROJECTS.length} ผลงานแล้ว`, `🏆 Quest Complete! You have seen all ${PROJECTS.length} projects`)}</p>}
          <h2>{profile.contact}</h2>
          <a className="btn" href={`mailto:${PROFILE.email}`}>✉ {PROFILE.email}</a>
          {PROFILE.phone && <p>📞 {PROFILE.phone}</p>}
        </div>
      </footer>
      <SkillBag projects={projects} visited={visited} />
      <AutoWalk />
    </Lang.Provider>
  );
}
