// หน้าจออยู่กับที่ เลื่อนทีละจังหวะ: เปิดซอง แล้วดูจดหมายทีละใบ
// โทรศัพท์: ใบบนลอยออกไป / จอคอม (wide): ใบใหม่ขึ้นมาจากด้านล่าง ซองค้างเป็นฉากหลัง
import { useEffect, useRef, useState } from 'react';
import Envelope, { Gem, Pearl } from './Envelope.jsx';

const plain = (s = '') => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();

// เนื้อหาที่ยาวเกินการ์ดจะถูกตัด แล้วมีปุ่มให้กดอ่าน (ไม่เลื่อนในการ์ด จะได้ปัดรอบเดียวไปใบถัดไป)
function Inside({ children, label, onMore }) {
  const box = useRef(null);
  const [long, setLong] = useState(false);
  useEffect(() => {
    const el = box.current;
    const check = () => setLong(el.scrollHeight - el.clientHeight > 2);
    const watch = new ResizeObserver(check);
    watch.observe(el);
    document.fonts?.ready.then(check);
    check();
    return () => watch.disconnect();
  }, [children]);
  return (
    <>
      <div className={`inside ${long ? 'cut' : ''}`} ref={box}>{children}</div>
      {long && <button type="button" className="more" onClick={onMore}>{label}</button>}
    </>
  );
}


export default function Letters({ wide, blocked, profile, projects, en, toggleLang, lightbox }) {
  const t = (th, english) => (en ? english : th);
  const about = profile.about;
  const deck = useRef(null);
  // จังหวะเลื่อนแรกคือการเปิดซอง จังหวะถัดไปจึงเป็นจดหมายใบต่อ ๆ ไป
  const [step, setStep] = useState(0);
  const cur = Math.max(0, step - 1);
  const opened = step > 0;
  const [full, setFull] = useState(null); // การ์ดที่กำลังเปิดอ่านเต็ม
  const jobs = [...profile.careers].sort((x, y) => (x.short === 'FREELANCE') - (y.short === 'FREELANCE') || parseInt(y.years, 10) - parseInt(x.years, 10));

  const letters = [
    { id: 'cover', group: 'cover', body: (
      wide ? (
        <>
          <div className="env-box"><Envelope opened={opened} name={profile.fullName} position={profile.position} width={500} /></div>
          <Pearl className="c-p1" /><Pearl className="c-p2" /><Gem className="c-g1" /><Gem className="c-g2" />
        </>
      ) : <Envelope opened={opened} name={profile.fullName} position={profile.position} />
    ) },
    { id: 'about', group: 'about', title: about[0].title, body: (
      <>
        <img className="avatar" src="images/profile.jpg" alt={profile.fullName} />
        <p>{about[0].lines[1]}</p>
        <p>{about[0].lines[2]}</p>
        <h3>{about[1].title}</h3>
        {about[1].lines.map((l) => <p key={l}>{l}</p>)}
        <ul className="stickers">{profile.highlights.map((h) => <li key={h} className="sticker">{h}</li>)}</ul>
      </>
    ) },
    { id: 'skills', group: 'about', title: t('ทักษะและเครื่องมือ', 'Skills & tools'), body: (
      <>
        {about.slice(2, 5).map((a) => (
          <div key={a.title}>
            <h3>{a.title}</h3>
            <ul className="stickers">{a.lines.join(', ').split(', ').map((x) => <li key={x} className="sticker">{x}</li>)}</ul>
          </div>
        ))}
      </>
    ) },
    { id: 'summary', group: 'history', title: t('สรุปประวัติโดยย่อ', 'Profile summary'), body: (
      <ol className="mini">
        {profile.experience.map(([year, place, role]) => (
          <li key={place + year}><span>{year}</span><b>{place}</b><em>{role}</em></li>
        ))}
      </ol>
    ) },
    { id: 'jobs', group: 'history', title: t('ประวัติการทำงาน', 'Work history'), body: jobs.map((c) => (
      <div key={c.place} className="job">
        <h3>{c.place}</h3>
        <p className="when">{c.years} — {c.role}</p>
        <ul>{c.works.map((w) => <li key={w}>{w}</li>)}</ul>
      </div>
    )) },
    ...projects.map((p, i) => {
      const images = p.images || (p.image ? [p.image] : []);
      return { id: p.title, group: 'work', tab: `${i + 1} / ${projects.length}`, images, title: p.title, body: (
        <>
          <p className="when">{plain(p.season)}{p.role ? ` — ${p.role}` : ''}</p>
          <p>{p.desc}</p>
          {p.did?.length > 0 && <ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul>}
          <div className="tags">{p.tags?.map((x) => <span key={x}>{x}</span>)}</div>
        </>
      ) };
    }),
    { id: 'contact', group: 'contact', title: profile.contact, body: (
      <div className="bye">
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <p>{plain(about[5].lines[1])} · {plain(about[5].lines[2])}</p>
        <span className="badge">thank you ★</span>
      </div>
    ) },
  ];

  const onScroll = () => {
    const el = deck.current;
    setStep(Math.round(el.scrollTop / el.clientHeight));
  };
  const go = (i) => deck.current.scrollTo({ top: (i && i + 1) * deck.current.clientHeight, behavior: 'smooth' });
  useEffect(onScroll, []);

  // จอคอม: หมุนเมาส์หรือปัดทัชแพดหนึ่งครั้ง = หนึ่งใบ (ไม่ปล่อยให้ snap ดีดกลับเมื่อเลื่อนเบา ๆ)
  useEffect(() => {
    const el = deck.current;
    if (!wide) return undefined;
    let last = 0;
    let turned = 0;
    const onWheel = (e) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const now = Date.now();
      const quiet = now - last > 180;
      last = now;
      if (Math.abs(e.deltaY) < 8 || (!quiet && now - turned < 700)) return;
      turned = now;
      const at = Math.round(el.scrollTop / el.clientHeight);
      el.scrollTo({ top: (at + Math.sign(e.deltaY)) * el.clientHeight, behavior: 'smooth' });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [wide]);

  // ปุ่มลูกศร / PageUp / PageDown / เว้นวรรค เลื่อนทีละใบ
  useEffect(() => {
    if (blocked || full !== null) return undefined;
    const onKey = (e) => {
      const d = ['ArrowDown', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) ? -1 : 0;
      if (!d || (e.key === ' ' && e.target.closest('button, a'))) return;
      e.preventDefault();
      deck.current.scrollBy({ top: d * deck.current.clientHeight, behavior: 'smooth' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [blocked, full]);
  const open = full === null ? null : letters[full];

  const tabs = [['about', t('เกี่ยวกับ', 'About'), '♡'], ['history', t('ประวัติ', 'History'), '✎'], ['work', t('ผลงาน', 'Work'), '✿'], ['contact', t('ติดต่อ', 'Contact'), '✉']];

  return (
    <div className={`letters ${wide ? 'wide' : ''}`}>
      <header>
        <button type="button" className="brand" onClick={() => go(0)}>{profile.fullName}</button>
        <button type="button" className="lang" onClick={toggleLang} aria-label={t('Switch to English', 'เปลี่ยนเป็นภาษาไทย')}>{en ? 'TH' : 'EN'}</button>
      </header>

      <main className="scroll" ref={deck} onScroll={onScroll}>
        <div className="stage">
          {letters.map((l, i) => {
            const d = i - cur;
            const place = !wide ? (d < 0 ? 'gone' : d > 2 ? 'deep' : `d${d}`)
              : d > 0 ? (i === 0 ? 'd0' : 'wait') : d < -2 && i ? 'deep' : `d${-d > 2 ? 'x' : -d}`;
            return (
              <article key={l.id} className={`letter-card ${l.group} tone${i % 3} ${place}`} inert={d !== 0}>
                {l.id !== 'cover' && <i className="deco tape" aria-hidden="true" />}
                {l.tab && <span className="tab">{l.tab}</span>}
                {l.images?.length > 0 && Math.abs(d) < 3 && (
                  <div className="swipe">
                    {l.images.map((src, k) => (
                      <button key={src} type="button" onClick={() => lightbox(l.images, k, l.title)} aria-label={`${l.title} ${k + 1}`}>
                        <img src={src} alt="" />
                        {l.images.length > 1 && <small>{k + 1}/{l.images.length}</small>}
                      </button>
                    ))}
                  </div>
                )}
                {l.title && <h2>{l.title}</h2>}
                {l.id === 'cover'
                  ? <div className="inside">{l.body}</div>
                  : <Inside label={t('ดูทั้งหมด', 'Read all')} onMore={() => setFull(i)}>{l.body}</Inside>}
              </article>
            );
          })}
          <p className={`swipe-hint ${cur ? 'off' : ''}`}>{wide ? `${t('เลื่อนลงเพื่อดูผลงาน', 'Scroll down to view my work')} ↓` : `${t('เลื่อนขึ้นเปิดดูผลงาน', 'Swipe up to view my work')} ↑`}</p>
        </div>
        <i className="snap" />
        {letters.map((l) => <i key={l.id} className="snap" />)}
      </main>

      <nav>
        {tabs.map(([group, label, icon]) => (
          <button key={group} type="button" aria-current={letters[cur]?.group === group} onClick={() => go(letters.findIndex((l) => l.group === group))}>
            <span aria-hidden="true">{icon}</span>{label}
          </button>
        ))}
      </nav>

      {open && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label={open.title}>
          <article>
            <h2>{open.title}</h2>
            <div className="inside">{open.body}</div>
            <button type="button" className="close" onClick={() => setFull(null)}>{t('ปิด', 'Close')} ✕</button>
          </article>
        </div>
      )}
    </div>
  );
}
