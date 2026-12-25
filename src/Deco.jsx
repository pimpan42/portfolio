// ของตัดแปะตกแต่ง (ไม่มีผลกับการใช้งาน จึงซ่อนจากโปรแกรมอ่านหน้าจอ)
export const Bow = ({ className = '' }) => (
  <svg className={`cut bow ${className}`} viewBox="0 0 100 84" aria-hidden="true">
    <path d="M46 36 34 80l10-7 8 9 2-44ZM54 36l12 44-10-7-8 9-2-44Z" />
    <path d="M48 32C34 8 8 4 5 20s2 34 16 30 19-10 27-14ZM52 32C66 8 92 4 95 20s-2 34-16 30-19-10-27-14Z" />
    <path className="fold" d="M44 31C30 26 20 22 14 24M56 31c14-5 24-9 30-7M44 37c-9 3-16 6-21 7M56 37c9 3 16 6 21 7" />
    <rect x="41" y="25" width="18" height="18" rx="7" />
  </svg>
);

const teeth = [8, 20, 32, 44, 56];
export const Stamp = ({ className = '', label = '2026' }) => (
  <svg className={`cut stamp ${className}`} viewBox="0 0 64 80" aria-hidden="true">
    <rect className="edge" x="2" y="2" width="60" height="76" />
    {teeth.map((x) => <g key={x} className="hole"><circle cx={x} cy="2" r="3.6" /><circle cx={x} cy="78" r="3.6" /></g>)}
    {[...teeth, 68].map((y) => <g key={y} className="hole"><circle cx="2" cy={y + 2} r="3.6" /><circle cx="62" cy={y + 2} r="3.6" /></g>)}
    <rect className="art" x="9" y="9" width="46" height="62" />
    <path className="leaf" d="M32 62V36M32 50c-8 0-12-4-13-9 7 0 12 3 13 9ZM32 56c7 0 11-4 12-9-7 0-11 3-12 9Z" />
    <path className="bloom" d="M32 38c-9 0-11-7-9-14 3 2 5 3 6 4 0-3 1-6 3-8 2 2 3 5 3 8 1-1 3-2 6-4 2 7 0 14-9 14Z" />
    <text x="32" y="69">{label}</text>
  </svg>
);

export const Postmark = ({ className = '' }) => (
  <svg className={`cut postmark ${className}`} viewBox="0 0 120 64" aria-hidden="true">
    <circle cx="32" cy="32" r="28" /><circle cx="32" cy="32" r="21" />
    <text x="32" y="29">BANGKOK</text><text x="32" y="42">2026</text>
    {[18, 28, 38, 48].map((y) => <path key={y} d={`M62 ${y}q7-7 14 0t14 0 14 0 14 0`} />)}
  </svg>
);

export const Wax = ({ className = '' }) => (
  <svg className={`cut wax ${className}`} viewBox="0 0 80 80" aria-hidden="true">
    <path className="blob" d="M40 4c11 0 13 6 21 9s14 9 13 18c-1 8 4 13-1 22s-12 7-18 14-17 10-25 6-16-2-21-10-3-14-6-22 1-16 7-21 6-11 14-13S32 4 40 4Z" />
    <circle cx="40" cy="40" r="24" />
    <path className="mono" d="M40 53C28 45 26 39 26 34c0-4 3-7 7-7 3 0 5 2 7 5 2-3 4-5 7-5 4 0 7 3 7 7 0 5-2 11-14 19Z" />
  </svg>
);

const Barcode = () => <span className="barcode" />;

export default function Scrapbook({ t, skills, images, email }) {
  return (
    <div className="scrapbook" aria-hidden="true">
      <div className="postcard-cut">
        <b>Portfolio</b>
        <div><p className="lines">{email}<br />Bangkok, Thailand</p></div>
        <Stamp />
      </div>
      <div className="receipt">
        <b>Skills receipt</b>
        <ul>{skills.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')} {s}</span><span>✓</span></li>)}</ul>
        <Barcode />
      </div>
      {images.map((src, i) => (
        <figure key={src} className={`snapshot s${i + 1}`}><img src={src} alt="" loading="lazy" /><figcaption>work no.{i + 1}</figcaption></figure>
      ))}
      <div className="ticket-cut"><span>{t('เปิดดูผลงาน', 'Admit one')}<small>portfolio 2026</small></span><Barcode /></div>
      <Bow className="b1" /><Bow className="b2" />
      <Stamp className="t1" label="React" /><Stamp className="t2" label="UX/UI" />
      <Postmark className="m1" /><Wax className="w1" />
    </div>
  );
}
