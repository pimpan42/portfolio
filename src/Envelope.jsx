// ซองจดหมายลูกไม้ ใช้ทั้งหน้าปกจอคอมและโทรศัพท์
// ลูกไม้: แถบจุดกลมเรียงเป็นขอบหยัก แล้วเจาะรูตรงกลาง
const Lace = ({ d }) => (
  <>
    <path className="lace" d={d} />
    <path className="lace-line" d={d} />
    <path className="lace-hole" d={d} />
  </>
);
export const Gem = ({ className }) => (
  <svg className={`gem ${className}`} viewBox="0 0 40 36" aria-hidden="true">
    <path className="body" d="M20 34C6 24 2 18 2 11 2 5 6 2 11 2c4 0 7 2 9 6 2-4 5-6 9-6 5 0 9 3 9 9 0 7-4 13-18 23Z" />
    <path className="facet" d="M20 27 9 13l5-5 6 5 6-5 5 5Z" />
    <circle className="shine" cx="10" cy="9" r="3" />
  </svg>
);
export const Pearl = ({ className }) => (
  <svg className={`pearl ${className}`} viewBox="-30 -30 60 60" aria-hidden="true">
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cy="-15" r="12" transform={`rotate(${a})`} />)}
    <circle className="eye" r="8" />
  </svg>
);
const Flourish = ({ className }) => (
  <svg className={`flourish ${className}`} viewBox="0 0 60 60" aria-hidden="true">
    <path d="M3 57V20C3 9 9 3 20 3h37M9 40c0-9 5-13 10-11s4 9-1 8M40 9c-9 0-13 5-11 10s9 4 8-1M9 24c1-9 6-14 15-15M14 14l7 7" />
  </svg>
);

// width = ความกว้างของพิกัดลายเส้น: ซองกว้างใช้ค่ามาก ลูกไม้จะได้ไม่ยืด
export default function Envelope({ opened, name, position, width = 340 }) {
  // เขียนพิกัดบนความกว้าง 340 แล้วขยายเฉพาะแกน x
  const at = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(x * width) / 340} ${y}`);
  return (
    <div className={`envelope ${opened ? 'open' : ''}`}>
      <svg className="flap" viewBox={`0 0 ${width} 250`} preserveAspectRatio="none" aria-hidden="true">
        <path className="paper-fill" d={at('M0 0 340 0 188 226Q170 246 152 226Z')} />
        <Lace d={at('M6 6 155 226Q170 242 185 226L334 6')} />
      </svg>
      <div className="slip">
        <div className="frame-in">
          <Flourish className="tl" /><Flourish className="tr" />
          <h1>{name}</h1>
          <em>portfolio</em>
          <span className="rule" aria-hidden="true">✦ ♡ ✦</span>
          <p>{position}</p>
        </div>
      </div>
      <svg className="pocket" viewBox={`0 0 ${width} 170`} preserveAspectRatio="none" aria-hidden="true">
        <path className="side" d={at('M0 0 170 98 0 170Z')} />
        <path className="side" d={at('M340 0 170 98 340 170Z')} />
        <path className="front" d={at('M0 170 148 72Q170 58 192 72L340 170Z')} />
        <Lace d={at('M0 4 170 101 340 4')} />
        <path className="stitch" d={at('M16 164 152 77Q170 67 188 77L324 164')} />
      </svg>
      <Gem className="seal" />
      <Gem className="g1" /><Gem className="g2" /><Pearl className="f1" /><Pearl className="f2" />
    </div>
  );
}
