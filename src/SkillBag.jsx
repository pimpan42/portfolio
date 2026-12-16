import { useT } from './lang.js';
import { useState } from 'react';

// กระเป๋าทักษะ: เก็บได้เมื่อเดินถึงโปรเจค
export default function SkillBag({ projects, visited }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const all = new Set(projects.flatMap((p) => p.tags));
  const got = [...new Set(projects.filter((_, i) => visited.has(i)).flatMap((p) => p.tags))];
  return (
    <div className="bag">
      {open && (
        <div className="bag-list tags">
          {got.length ? got.map((s) => <span key={s}>{s}</span>) : t('เลื่อนชมผลงานเพื่อแสดงทักษะที่ใช้', 'Scroll through the projects to list the skills used')}
        </div>
      )}
      <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t('ทักษะ', 'Skills')} <b key={got.length} className="pop">{got.length}/{all.size}</b>
      </button>
    </div>
  );
}
