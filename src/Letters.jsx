// หน้าจออยู่กับที่ เลื่อนทีละจังหวะ: เปิดซอง แล้วดูจดหมายทีละใบ
// โทรศัพท์: ใบบนลอยออกไป / จอคอม (wide): ใบใหม่ขึ้นมาจากด้านล่าง ซองค้างเป็นฉากหลัง
import { useEffect, useRef, useState } from 'react';
import Envelope from './Envelope.jsx';
import Scrapbook, { Bow, Stamp, Postmark, Wax } from './Deco.jsx';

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
      <div className={`inside ${long ? 'clipped' : ''}`} ref={box}>{children}</div>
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
        </>
      ) : <Envelope opened={opened} name={profile.fullName} position={profile.position} />
    ) },
    { id: 'about', group: 'about', title: about[0].title, body: (
      <>
        <figure className="holder">
          <i className="hook" aria-hidden="true" />
          <img src="images/profile.jpg" alt={profile.fullName} />
          <figcaption><b>{profile.fullName}</b><small>{profile.position.split(' · ')[0]}</small></figcaption>
        </figure>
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
      <div className="invite">
        <div className="inv-env" aria-hidden="true">
          <i className="creases" />
          <div className="inv-flap">
            {/* ฝาพับลงจากขอบบน ปลายมน */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0H100L97 17 64 93Q60 100 53 100H47Q40 100 36 93L3 17Z" /></svg>
            <b>Pimpan<br />Portfolio</b>
          </div>
        </div>
        <div className="inv-card">
          <h2>{profile.contact}</h2>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="where">{plain(about[5].lines[1])}</p>
          <figure className="inv-stamp">
            <img src="images/profile.jpg" alt={profile.fullName} />
            <figcaption>{plain(about[5].lines[2])}</figcaption>
          </figure>
        </div>
        <svg className="aster a" viewBox="-20 -20 40 40" aria-hidden="true"><path d="M0-15V15M-13-7.5 13 7.5M-13 7.5 13-7.5" /></svg>
        <svg className="plane" viewBox="0 0 120 60" aria-hidden="true">
          <path className="trail" d="M2 52C24 60 40 44 34 36s-16 6-2 12 36-4 50-18" />
          <path className="paper" d="M76 26 118 4 100 46 92 32Z" />
          <path className="fold" d="M118 4 92 32" />
        </svg>
        {['h1', 'h2', 'h3', 'h4'].map((h) => <i key={h} className={`float-heart ${h}`} aria-hidden="true">♥</i>)}
        <Bow className="swing" />
        <svg className="aster b" viewBox="-20 -20 40 40" aria-hidden="true"><path d="M0-15V15M-13-7.5 13 7.5M-13 7.5 13-7.5" /></svg>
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
    let size = 0;
    let armed = false;
    const onWheel = (e) => {
      // ปัดซ้ายขวาปล่อยให้รูปผลงานเลื่อนเอง
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = Date.now();
      const gap = now - last;
      const mag = Math.abs(e.deltaY);
      // นับเป็นการปัดครั้งใหม่เมื่อ: หยุดไปแล้วครู่หนึ่ง / หมุนล้อเมาส์อีกคลิก / แรงพุ่งขึ้นอีกรอบ
      // (แรงเฉื่อยของทัชแพดจะส่งถี่ ๆ และค่อย ๆ เบาลง จึงไม่เข้าเงื่อนไข)
      if (gap > 200 || (now - turned > 500 && ((gap > 60 && mag >= 50) || (mag > 20 && mag > size * 2)))) armed = true;
      last = now;
      size = mag;
      if (!armed || mag < 8) return;
      armed = false;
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
          <Scrapbook t={t} email={profile.email}
            skills={about[2].lines.join(', ').split(', ').slice(0, 7)}
            images={projects.map((p) => p.images?.[0] || p.image).filter(Boolean).slice(0, 3)} />
          {letters.map((l, i) => {
            const d = i - cur;
            const place = !wide ? (d < 0 ? 'gone' : d > 2 ? 'deep' : `d${d}`)
              : d > 0 ? (i === 0 ? 'd0' : 'wait') : d < -2 && i ? 'deep' : `d${-d > 2 ? 'x' : -d}`;
            return (
              <article key={l.id} className={`letter-card ${l.group} ${l.id === 'about' ? 'profile' : ''} tone${i % 3} ${place}`} inert={d !== 0}>
                {!['cover', 'about', 'contact'].includes(l.id) && <i className="deco tape" aria-hidden="true" />}
                {l.id === 'about' && (
                  <div className="file-deco" aria-hidden="true">
                    <span className="file-tab">personal file</span>
                    <span className="binder" />
                    <span className="bulldog" />
                    <span className="sticky"><i /><Bow className="sticky-bow" /></span>
                    <span className="approved">{plain(about[5].lines[2])}<small>available now</small></span>
                    <i className="spark a" /><i className="spark b" /><i className="spark c" />
                    <svg className="heart-clip" viewBox="0 0 60 54"><path d="M30 50C10 36 4 28 4 17 4 9 10 4 17 4c6 0 10 4 13 9 3-5 7-9 13-9 7 0 13 5 13 13 0 8-5 15-18 25-8-7-14-13-14-20 0-4 3-7 6-7s6 3 6 6" /></svg>
                  </div>
                )}
                {l.tab && <span className="tab">{l.tab}</span>}
                {!['cover', 'about', 'contact'].includes(l.id) && [
                  <Bow key="bow" className="pin" />,
                  <span key="stamp" className="pin mailed"><Postmark /><Stamp /></span>,
                  <Wax key="wax" className="pin" />,
                ][i % 3]}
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
