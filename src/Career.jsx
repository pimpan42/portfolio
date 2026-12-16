import { useState } from 'react';
import Garden from './Garden.jsx';
import Stack from './Stack.jsx';
import { useT } from './lang.js';

// ประวัติที่ทำงาน: ธีมเมืองเล่นต่อตึก ธีมฟาร์มเดินปลูกผัก
export default function Career({ careers, city }) {
  const t = useT();
  const [done, setDone] = useState(() => new Set());
  const [shown, setShown] = useState(null);
  const [round, setRound] = useState(0); // เปลี่ยนค่าเพื่อเริ่มเกมใหม่
  const [full, setFull] = useState(false); // จอมือถือ: รายการงานโชว์ 3 ข้อก่อน
  const all = done.size === careers.length;

  const open = (i) => {
    setDone((d) => new Set(d).add(i));
    setShown(i);
    setFull(false);
  };
  const openAll = () => {
    setDone(new Set(careers.map((_, i) => i)));
    setShown((s) => s ?? careers.length - 1);
  };
  const restart = () => {
    setDone(new Set());
    setShown(null);
    setRound((r) => r + 1);
  };
  const job = shown === null ? null : careers[shown];

  return (
    <section className="career board">
      <h2>{city ? t('ประวัติการทำงาน', 'Work experience') : t('ประวัติการทำงาน', 'Work experience')}</h2>
      {city ? <Stack key={round} careers={careers} done={done} onPlace={open} /> : <Garden key={round} careers={careers} done={done} onPlant={open} />}
      <div className="chips">
        {careers.map((c, i) => (
          <button key={i} type="button" disabled={!done.has(i)} aria-pressed={shown === i} onClick={() => { setShown(i); setFull(false); }}>
            {done.has(i) ? <><b>{c.place}</b><small>{c.years}</small></> : <b>???</b>}
          </button>
        ))}
      </div>
      {job && (
        <div className="catch" role="status">
          <h3>{job.place}</h3>
          <p className="role">{job.role} · {job.years}</p>
          <ul className={full ? '' : 'short'}>{job.works.map((w) => <li key={w}>{w}</li>)}</ul>
          {job.works.length > 3 && (
            <button type="button" className="more" aria-expanded={full} onClick={() => setFull(!full)}>
              {full ? t('ย่อ ▴', 'Show less ▴') : t(`ดูอีก ${job.works.length - 3} งาน ▾`, `${job.works.length - 3} more ▾`)}
            </button>
          )}
        </div>
      )}
      {done.size > 0 && (
        <button type="button" className="btn restart" onClick={restart}>{t('เริ่มใหม่', 'Start over')}</button>
      )}
      {all
        ? <p className="status">{city ? t('แสดงประวัติการทำงานครบแล้ว', 'All work experience shown') : t('แสดงประวัติการทำงานครบแล้ว', 'All work experience shown')}</p>
        : <button type="button" className="skip" onClick={openAll}>{t('แสดงข้อมูลทั้งหมด', 'Show all')}</button>}
    </section>
  );
}
