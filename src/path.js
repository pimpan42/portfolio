// ทางเดินเป็นเส้นโค้ง Bezier ต่อกันระหว่างจุดแวะ
export function pathD(pts) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2;
    d += ` C ${a.x} ${m}, ${b.x} ${m}, ${b.x} ${b.y}`;
  }
  return d;
}

// หาตำแหน่ง x บนทางเดินที่ความสูง y
export function pathX(pts, y) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    if (y <= b.y) {
      let lo = 0, hi = 1;
      for (let k = 0; k < 20; k++) {
        const t = (lo + hi) / 2, u = 1 - t, m = (a.y + b.y) / 2;
        const by = u * u * u * a.y + 3 * u * t * m + t * t * t * b.y;
        if (by < y) lo = t; else hi = t;
      }
      return a.x + (b.x - a.x) * lo * lo * (3 - 2 * lo);
    }
  }
  return pts.at(-1)?.x ?? 0;
}
