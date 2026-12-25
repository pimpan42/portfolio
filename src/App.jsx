import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS } from './projects.js';
import { Lang } from './lang.js';
import Letters from './Letters.jsx';

const firstLang = () => new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'th';
const localize = (item, en) => (en ? { ...item, ...item.en } : item);
// ตัดอีโมจิหน้าข้อความออก เพื่อให้ดูเรียบหรู (ข้อความที่เหลือเหมือนเดิม)
const plain = (s = '') => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();
const pad = (n) => String(n).padStart(2, '0');
const PHONE = '(max-width: 860px)';

const Daisy = ({ className = '' }) => (
  <svg className={`deco daisy ${className}`} viewBox="-50 -50 100 100" aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} r="17" cx="0" cy="-29" transform={`rotate(${a})`} />)}
    <circle r="27" /><circle className="eye" r="15" />
  </svg>
);
const Star = ({ className = '' }) => <i className={`deco star ${className}`} aria-hidden="true" />;
const Clip = ({ className = '' }) => <i className={`deco clip ${className}`} aria-hidden="true" />;
const Tape = ({ className = '' }) => <i className={`deco tape ${className}`} aria-hidden="true" />;

const Title = ({ children }) => (
  <h2 className="title pop"><span>{children}</span></h2>
);

export default function App() {
  const [lang, setLang] = useState(firstLang);
  const en = lang === 'en';
  const t = (th, english) => (en ? english : th);
  const profile = useMemo(() => localize(PROFILE, en), [en]);
  const projects = useMemo(() => PROJECTS.map((p) => localize(p, en)), [en]);
  const [box, setBox] = useState(null);
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const onChange = () => setPhone(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  const about = profile.about;
  const positions = profile.position.split(' · ');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = profile.fullName;
    localStorage.setItem('lang', lang);
  }, [lang, profile]);

  // ของที่แปะจะเด้งเข้ามาเมื่อเลื่อนถึง
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.pop:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang, phone]);

  useEffect(() => {
    if (!box) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setBox(null);
      if (e.key === 'ArrowRight') setBox((b) => ({ ...b, i: (b.i + 1) % b.images.length }));
      if (e.key === 'ArrowLeft') setBox((b) => ({ ...b, i: (b.i - 1 + b.images.length) % b.images.length }));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [box]);

  const lightbox = useCallback((images, i, title) => setBox({ images, i, title }), []);

  return (
    <Lang.Provider value={lang}>
      {phone ? (
        <Letters profile={profile} projects={projects} en={en} toggleLang={() => setLang(en ? 'th' : 'en')} lightbox={lightbox} />
      ) : (<>
      <header className="top">
        <a className="brand" href="#cover">{profile.fullName}</a>
        <nav>
          <a href="#about">{t('เกี่ยวกับ', 'About')}</a>
          <a href="#experience">{t('ประวัติ', 'History')}</a>
          <a href="#work">{t('ผลงาน', 'Work')}</a>
          <a href="#contact">{t('ติดต่อ', 'Contact')}</a>
          <button type="button" onClick={() => setLang(en ? 'th' : 'en')} aria-label={t('Switch to English', 'เปลี่ยนเป็นภาษาไทย')}>{en ? 'TH' : 'EN'}</button>
        </nav>
      </header>

      <main>
        {/* ปก */}
        <section id="cover" className="cover">
          <div className="news deco" aria-hidden="true"><b>The Developer Daily</b>{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
          <div className="letter deco" aria-hidden="true">dear recruiter,</div>
          <div className="folder pop">
            <Clip className="c1" />
            <h1>{profile.fullName}<em>portfolio</em></h1>
            <p>{profile.tagline}</p>
            <span className="badge">2★26</span>
          </div>
          <ul className="roles">
            {positions.map((x) => <li key={x} className="sticker pop">{x}</li>)}
          </ul>
          <Daisy className="d1" /><Daisy className="d2" /><Star className="s1" /><Star className="s2" /><Star className="s3" />
          <a className="hint" href="#about">{t('เลื่อนลงเพื่อดูผลงาน', 'Scroll down to view my work')} ↓</a>
        </section>

        {/* เกี่ยวกับฉัน */}
        <section id="about" className="block about">
          <div>
            <Title>{about[0].title}</Title>
            <div className="note pop"><Tape /><p>{about[0].lines[1]}</p><p>{about[0].lines[2]}</p></div>
            <ul className="stickers">{profile.highlights.map((h) => <li key={h} className="sticker pop">{h}</li>)}</ul>
          </div>
          <div className="id pop">
            <i className="strap" aria-hidden="true" />
            <h3>Employee card ★</h3>
            <img className="face" src="images/profile.jpg" alt={profile.fullName} />
            <dl>
              <dt>Name</dt><dd>{profile.fullName}</dd>
              <dt>Position</dt><dd>{positions[0]}</dd>
              <dt>Base</dt><dd>{plain(about[5].lines[1])}</dd>
              <dt>Status</dt><dd>{plain(about[5].lines[2])}</dd>
            </dl>
          </div>
          <Daisy className="d3" /><Star className="s4" />
        </section>

        {/* การศึกษาและทักษะ */}
        <section className="block skills">
          <div className="memo pop">
            <Clip className="c2" />
            <Title>{about[1].title}</Title>
            {about[1].lines.map((l) => <p key={l}>{l}</p>)}
          </div>
          <div className="board pop">
            <Tape />
            <Title>{t('ทักษะและเครื่องมือ', 'Skills & tools')}</Title>
            {about.slice(2, 5).map((a) => (
              <div key={a.title}>
                <h3>{a.title}</h3>
                <ul className="stickers">{a.lines.join(', ').split(', ').map((x) => <li key={x} className="sticker">{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <Daisy className="d4" />
        </section>

        {/* ประวัติ */}
        <section id="experience" className="block">
          <div className="book pop">
            <div className="page">
              <Title>{t('สรุปประวัติโดยย่อ', 'Profile summary')}</Title>
              <ol className="timeline">
                {profile.experience.map(([year, place, role]) => (
                  <li key={place + year}><span>{year}</span><b>{place}</b><em>{role}</em></li>
                ))}
              </ol>
            </div>
            <div className="page">
              <Title>{t('ประวัติการทำงาน', 'Work history')}</Title>
              {[...profile.careers].sort((x, y) => (x.short === 'FREELANCE') - (y.short === 'FREELANCE') || parseInt(y.years, 10) - parseInt(x.years, 10)).map((c) => (
                <div key={c.place} className="job">
                  <h3>{c.place}</h3>
                  <p className="when">{c.years} — {c.role}</p>
                  <ul>{c.works.map((w) => <li key={w}>{w}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <Clip className="c3" /><Star className="s5" />
        </section>

        {/* ผลงาน: การ์ดซ้อนทับกันตอนเลื่อน */}
        <section id="work" className="block work">
          <Title>{t('ผลงาน', 'My work')}</Title>
          {projects.map((p, i) => {
            const images = p.images || (p.image ? [p.image] : []);
            return (
              <article key={p.title} className={`card tone${i % 3}`} style={{ '--n': i % 4 }}>
                <Tape />
                <span className="tab">{pad(i + 1)} / {pad(projects.length)}</span>
                <div className="copy">
                  <p className="when">{plain(p.season)}{p.role ? ` — ${p.role}` : ''}</p>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  {p.did?.length > 0 && <ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul>}
                  <div className="tags">{p.tags?.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
                <div className={`shots n${Math.min(images.length, 4)}`}>
                  {images.slice(0, 4).map((src, k) => (
                    <button key={src} type="button" onClick={() => lightbox(images, k, p.title)} aria-label={`${p.title} ${k + 1}`}>
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  ))}
                  {!images.length && <Daisy className="blank" />}
                </div>
              </article>
            );
          })}
        </section>

        {/* ติดต่อ */}
        <section id="contact" className="block contact">
          <div className="postcard pop">
            <Tape />
            <Title>{profile.contact}</Title>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <p>{plain(about[5].lines[1])} · {plain(about[5].lines[2])}</p>
            <span className="badge">thank you ★</span>
          </div>
          <Daisy className="d5" /><Daisy className="d6" /><Star className="s6" />
        </section>
      </main>
      </>)}

      {box && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setBox(null)}>
          <img src={box.images[box.i]} alt={box.title} onClick={(e) => e.stopPropagation()} />
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            {box.images.length > 1 && <button type="button" onClick={() => setBox({ ...box, i: (box.i - 1 + box.images.length) % box.images.length })}>←</button>}
            <span>{box.i + 1} / {box.images.length}</span>
            {box.images.length > 1 && <button type="button" onClick={() => setBox({ ...box, i: (box.i + 1) % box.images.length })}>→</button>}
            <button type="button" onClick={() => setBox(null)}>{t('ปิด', 'Close')}</button>
          </div>
        </div>
      )}
    </Lang.Provider>
  );
}
