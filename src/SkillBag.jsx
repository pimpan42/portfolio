import { useT } from './lang.js';
import { useState } from 'react';

// แท็กที่ไม่นับในทักษะรวม (การ์ดผลงานยังแสดงตามเดิม)
const HIDDEN = new Set(['Swift', 'iOS']);
const skillsOf = (list) => [...new Set(list.flatMap((p) => p.tags))].filter((s) => !HIDDEN.has(s));

// กระเป๋าทักษะ: เก็บได้เมื่อเดินถึงโปรเจค
export default function SkillBag({ projects, visited }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const all = skillsOf(projects);
  const got = skillsOf(projects.filter((_, i) => visited.has(i)));
  return (
    <div className="bag">
      {open && (
        <div className="bag-list tags">
          {got.length ? got.map((s) => <span key={s}>{s}</span>) : t('เลื่อนชมผลงานเพื่อแสดงทักษะที่ใช้', 'Scroll through the projects to list the skills used')}
        </div>
      )}
      <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t('ทักษะ', 'Skills')} <b key={got.length} className="pop">{got.length}/{all.length}</b>
      </button>
    </div>
  );
}
