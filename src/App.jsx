import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS } from './projects.js';
import { Lang } from './lang.js';
import Letters from './Letters.jsx';

const firstLang = () => new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'th';
const localize = (item, en) => (en ? { ...item, ...item.en } : item);
// ตัดอีโมจิหน้าข้อความออก เพื่อให้ดูเรียบหรู (ข้อความที่เหลือเหมือนเดิม)
const plain = (s = '') => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();
const PHONE = '(max-width: 860px)';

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

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = profile.fullName;
    localStorage.setItem('lang', lang);
  }, [lang, profile]);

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
      <Letters wide={!phone} blocked={!!box} profile={profile} projects={projects} en={en} toggleLang={() => setLang(en ? 'th' : 'en')} lightbox={lightbox} />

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
