import { useT } from './lang.js';
import { useRef, useState } from 'react';

// รูปผลงานในป้าย: กดรูปเพื่อขยาย ถ้ามีหลายรูปจะมีรูปย่อให้เลือก
export default function Gallery({ images, title, icon }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState(false);
  const dialogRef = useRef(null);
  const many = images.length > 1;
  const src = images[index];
  const move = (step) => setIndex((i) => (i + step + images.length) % images.length);

  if (!src) return <div className="photo empty" aria-hidden="true"><span>{icon}</span></div>;
  if (broken) {
    return <div className="photo"><span>{src ? `${t('ไม่พบรูป', 'Image not found')}: ${src}` : t('🖼️ รอใส่รูปผลงาน', '🖼️ Screenshot coming soon')}</span></div>;
  }
  return (
    <>
      <button type="button" className={`photo zoom${many ? ' many' : ''}`} onClick={() => dialogRef.current.showModal()} aria-label={`${t('ขยายรูป', 'Enlarge')} ${title}`}>
        <img src={src} alt={`${title} ${t('รูปที่', 'image')} ${index + 1}`} onError={() => setBroken(true)} />
        <i>🔍</i>
      </button>
      {!many && <div className="thumbs" />}
      {many && (
        <div className="thumbs">
          {images.map((s, i) => (
            <button key={s} type="button" aria-pressed={i === index} aria-label={`${t('รูปที่', 'Image')} ${i + 1}`} onClick={() => setIndex(i)}>
              <img src={s} alt="" />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}
      >
        <img src={src} alt={`${title} ${t('รูปที่', 'image')} ${index + 1}`} />
        <div className="lightbar">
          {many && <button type="button" className="btn" onClick={() => move(-1)}>{t('‹ ก่อนหน้า', '‹ Previous')}</button>}
          {many && <b>{index + 1}/{images.length}</b>}
          {many && <button type="button" className="btn" onClick={() => move(1)}>{t('ถัดไป ›', 'Next ›')}</button>}
          <button type="button" className="btn" onClick={() => dialogRef.current.close()}>{t('✕ ปิด', '✕ Close')}</button>
        </div>
      </dialog>
    </>
  );
}
