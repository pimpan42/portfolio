import { useT } from './lang.js';
import { useRef } from 'react';

// หน้าสรุปสำหรับกรรมการที่มีเวลาน้อย
export default function Summary({ profile }) {
  const t = useT();
  const ref = useRef(null);
  return (
    <>
      <button type="button" className="btn quick" onClick={() => { ref.current.showModal(); ref.current.scrollTop = 0; }}>{t('⚡ สรุปใน 30 วินาที', '⚡ 30-sec summary')}</button>
      <dialog ref={ref} onClick={(e) => e.target === ref.current && ref.current.close()}>
        <div className="sheet">
          <h2>{profile.fullName}</h2>
          <p className="role">{profile.position}</p>
          <div className="tags">{profile.highlights.map((h) => <span key={h}>{h}</span>)}</div>
          <table>
            <tbody>
              {profile.experience.map(([year, place, role]) => (
                <tr key={place}><th>{year}</th><td><b>{place}</b><br />{role}</td></tr>
              ))}
            </tbody>
          </table>
          <a className="btn" href={`mailto:${profile.email}`}>✉ {profile.email}</a>{' '}
          <button type="button" className="btn" onClick={() => ref.current.close()}>{t('ปิด', 'Close')}</button>
        </div>
      </dialog>
    </>
  );
}
