// Shared geometry + colours of the Ink stickman (rig v17): used by ink.tsx (body) and ink-wear.tsx (clothes)
type P = [number, number];
const lp = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const f1 = (v: number) => v.toFixed(2);
export const INKC = { ink: "#1E1E1E", far: "#5F5A52", paper: "#FCF9F2", shade: "#E6DDCD", scarf: "#D7263D" };
// ---------- ink line: a tapered brush stroke through points ----------
export const stroke = (pts: P[], w: (s: number) => number, flat = false) => {
  const n = pts.length - 1, L: P[] = [], R: P[] = [];
  pts.forEach((p, i) => { const q = pts[Math.min(i + 1, n)], o = pts[Math.max(i - 1, 0)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, k = w(i / n) / 2 / l;
    L.push([p[0] - dy * k, p[1] + dx * k]); R.push([p[0] + dy * k, p[1] - dx * k]); });
  if (flat) return `M${[...L, ...[...R].reverse()].map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L")}Z`;
  const r0 = f1(w(0) / 2), r1 = f1(w(1) / 2), j = (a: P[]) => a.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L");
  return `M${j(L)}A${r1} ${r1} 0 0 0 ${f1(R[n][0])} ${f1(R[n][1])}L${j([...R].reverse())}A${r0} ${r0} 0 0 0 ${f1(L[0][0])} ${f1(L[0][1])}Z`;
};
// a limb: straight upper and lower bone with a small rounded joint (reads as an elbow / knee, never as a noodle)
export const limbPts = (a: P, b: P, c: P, r = 0.17): P[] => {
  const p = lp(b, a, r), q = lp(b, c, r), out: P[] = [];
  for (let i = 0; i <= 6; i++) out.push(lp(a, p, i / 6));
  for (let i = 1; i < 10; i++) { const k = i / 10; out.push(lp(lp(p, b, k), lp(b, q, k), k)); }
  for (let i = 0; i <= 6; i++) out.push(lp(q, c, i / 6));
  return out;
};
