export type P<T = number> = [T, T];

export const block = (x: number, y: number, w: number, h: number, n = 4) =>
  `M${x + n},${y}H${x + w - n}V${y + n}H${x + w}V${y + h - n}H${x + w - n}V${y + h}H${x + n}V${y + h - n}H${x}V${y + n}H${x + n}Z`;

export const corners = (x: number, y: number, w: number, h: number, l = 14) =>
  `M${x},${y + l}V${y}H${x + l}M${x + w - l},${y}H${x + w}V${y + l}M${x + w},${y + h - l}V${y + h}H${x + w - l}M${x + l},${y + h}H${x}V${y + h - l}`;

export function stairs(pts: P[], u = 4) {
  const same = (a: P, b: P) => Math.abs(a[0] - b[0]) < 1 && Math.abs(a[1] - b[1]) < 1;
  const p = pts.filter((q, i) => !i || !same(q, pts[i - 1]));
  const dir = (a: P, b: P): P => [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])];
  const len = (a: P, b: P) => Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
  const out: P[] = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const a = dir(p[i - 1], p[i]), b = dir(p[i], p[i + 1]), [x, y] = p[i];
    if ((a[0] === b[0] && a[1] === b[1]) || Math.min(len(p[i - 1], p[i]), len(p[i], p[i + 1])) < 4 * u) { out.push([x, y]); continue; }
    const at = (m: number, n: number): P => [x - a[0] * m * u + b[0] * n * u, y - a[1] * m * u + b[1] * n * u];
    out.push(at(2, 0), at(2, 1), at(1, 1), at(1, 2), at(0, 2));
  }
  out.push(p[p.length - 1]);
  return 'M' + out.map((q) => q.join(',')).join('L');
}
