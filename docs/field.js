/*
  The data cloud: one set of points that takes a new shape for every topic. Plain WebGL2, no library.
  Every shape is a list of [weight, function returning [x, y, z, colour]] in a box of about -1..1.
  colour: 0 teal · 0.5 sand · 1 orange · 2 magenta · 3 grey
*/
{
  const cv = document.getElementById("field");
  const gl = cv.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "high-performance" });
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const R = Math.random, PI = Math.PI, TAU = PI * 2, rr = (a, b) => a + (b - a) * R();
  const G = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(TAU * R());
  const pick = a => a[Math.floor(R() * a.length)];

  /* ---------- drawing kit ---------- */
  const line = (x0, y0, x1, y1, c, th = .008, z0 = 0, z1 = z0) => () => { const t = R(); return [x0 + (x1 - x0) * t + G() * th, y0 + (y1 - y0) * t + G() * th, z0 + (z1 - z0) * t + G() * th, typeof c === "function" ? c(t) : c]; };
  const rect = (x0, y0, x1, y1, c, z = 0) => () => [rr(x0, x1), rr(y0, y1), z + G() * .012, c];
  const ring = (cx, cy, r, c, th = .01, z = 0) => () => { const a = R() * TAU; return [cx + Math.cos(a) * r + G() * th, cy + Math.sin(a) * r + G() * th, z + G() * th, c]; };
  const disc = (cx, cy, r, c, z = 0) => () => { const a = R() * TAU, q = Math.sqrt(R()) * r; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q, z + G() * .015, c]; };
  const ball = (cx, cy, cz, r, c) => () => { const u = R() * 2 - 1, a = R() * TAU, s = Math.sqrt(1 - u * u); return [cx + s * Math.cos(a) * r, cy + u * r, cz + s * Math.sin(a) * r, c]; };
  const frame = (x0, y0, x1, y1, c, z = 0) => () => { const w = x1 - x0, h = y1 - y0, t = R() * 2 * (w + h); const p = t < w ? [x0 + t, y0] : t < 2 * w ? [x0 + t - w, y1] : t < 2 * w + h ? [x0, y0 + t - 2 * w] : [x1, y0 + t - 2 * w - h]; return [p[0] + G() * .006, p[1] + G() * .006, z + G() * .006, c]; };
  const box = (cx, cy, cz, w, h, d, c, edge = .55) => () => {
    const p = [R() * 2 - 1, R() * 2 - 1, R() * 2 - 1], k = Math.floor(R() * 3); p[k] = Math.sign(p[k]);
    if (R() < edge) { const j = (k + 1 + Math.floor(R() * 2)) % 3; p[j] = Math.sign(p[j]); }
    return [cx + p[0] * w / 2, cy + p[1] * h / 2, cz + p[2] * d / 2, c];
  };
  const curve = (f, x0, x1, c, th = .01) => () => { const x = rr(x0, x1); return [x, f(x) + G() * th, G() * th, typeof c === "function" ? c(x) : c]; };
  const under = (f, x0, x1, y0, c) => () => { for (let i = 0; i < 40; i++) { const x = rr(x0, x1), y = rr(y0, 1); if (y < f(x)) return [x, y, G() * .05, typeof c === "function" ? c(x) : c]; } return [rr(x0, x1), y0, 0, 3]; };
  const arrow = (x0, y0, x1, y1, c, s = .07) => { const a = Math.atan2(y1 - y0, x1 - x0), h = d => line(x1, y1, x1 - Math.cos(a + d) * s, y1 - Math.sin(a + d) * s, c); const b = line(x0, y0, x1, y1, c), l = h(.55), r = h(-.55); return () => { const t = R(); return t < .6 ? b() : t < .8 ? l() : r(); }; };
  const text = (s, w, c, font = "800 110px Alexandria,Arial,sans-serif") => {
    const k = document.createElement("canvas"); k.width = 420; k.height = 170; const x = k.getContext("2d", { willReadFrequently: true });
    x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 210, 90);
    const d = x.getImageData(0, 0, 420, 170).data, pts = []; let lo = 420, hi = 0;
    for (let j = 0; j < 170; j += 2) for (let i = 0; i < 420; i += 2) if (d[(j * 420 + i) * 4 + 3] > 120) { pts.push([i, j]); lo = Math.min(lo, i); hi = Math.max(hi, i); }
    const q = w / Math.max(1, hi - lo);
    return () => { const p = pts.length ? pick(pts) : [210, 90]; return [(p[0] - 210 + R() * 2) * q, (90 - p[1] - R() * 2) * q, rr(-.05, .05), typeof c === "function" ? c((p[0] - lo) / (hi - lo)) : c]; };
  };
  const at = (f, dx, dy, s = 1, dz = 0) => () => { const p = f(); return [p[0] * s + dx, p[1] * s + dy, p[2] * s + dz, p[3]]; };
  const bell = (m, s, h, y0) => x => y0 + h * Math.exp(-((x - m) ** 2) / (2 * s * s));
  const surf = (f, c, n = 34, s = 1) => () => { let x = rr(-1, 1), z = rr(-1, 1); if (R() < .82) { if (R() < .5) x = Math.round(x * n / 2) / (n / 2); else z = Math.round(z * n / 2) / (n / 2); } const y = f(x, z); return [x * s, y, z * s, c(y, x, z)]; };
  const mix = parts => { const sum = parts.reduce((s, p) => s + p[0], 0), acc = []; let k = 0; for (const p of parts) acc.push([k += p[0] / sum, p[1]]); return () => { const t = R(); for (const p of acc) if (t <= p[0]) return p[1](); return acc[acc.length - 1][1](); }; };
  const cl = v => Math.max(0, Math.min(1, v));

  /* ---------- one shape for each topic. [tilt, sway, builder, resting turn] ---------- */
  const SHAPES = {
    setup: [.05, .3, () => mix([[3, frame(-.95, -.62, .95, .62, 0)], [1, line(-.95, .42, .95, .42, 0)], [.5, disc(-.84, .52, .035, 1)], [.5, disc(-.74, .52, .035, .5)], [.5, disc(-.64, .52, .035, 0)], [2.4, at(text(">_", .62, 1), -.45, .02)], [1.2, rect(-.05, .1, .6, .15, 3)], [1, rect(-.05, -.05, .42, 0, 3)], [1, rect(-.78, -.3, .2, -.25, 0)], [.8, rect(-.78, -.45, -.1, -.4, 3)]]), 0.12],
    linux: [.42, .6, () => mix([[-.55, 0], [0, .45], [.55, 1]].flatMap(([y, c], i) => [[3, box(0, y * .8, 0, 1.25 - i * .12, .34, .8, c, .75)], ...[-.4, -.2, 0, .2, .4].map(x => [.35, line(x, y * .8 - .15, x, y * .8 + .15, c, .006, .4)])])), 0.45],
    python: [.1, .9, () => () => { const t = rr(-1, 1), s = R() < .5 ? 0 : PI, a = t * 5.2 + s, r = .42; if (R() < .16) { const q = rr(-1, 1), k = Math.round(t * 9) / 9, b = k * 5.2; return [Math.cos(b) * r * q, k * .95, Math.sin(b) * r * q, 3]; } const u = R() * TAU, w = .055; return [Math.cos(a) * r + Math.cos(u) * w, t * .95 + Math.sin(u) * w, Math.sin(a) * r + G() * .03, s ? 1 : 0]; }],
    excel: [.05, .3, () => { const p = [], hot = [.35, .55, .45, .75, .95]; for (let i = 0; i <= 5; i++) p.push([.8, line(-.9 + i * .36, -.65, -.9 + i * .36, .65, 0, .004)]); for (let j = 0; j <= 7; j++) p.push([1.1, line(-.9, -.65 + j * .186, .9, -.65 + j * .186, 0, .004)]); p.push([2, rect(-.9, .47, .9, .65, 0)]); hot.forEach((h, j) => p.push([h * 1.6, rect(.2, .33 - j * .186, .2 + .66 * h, .43 - j * .186, 1)])); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) p.push([.25, rect(-.83 + i * .36, .35 - j * .186, -.83 + i * .36 + rr(.1, .25), .38 - j * .186, 3)]); return mix(p); }],
    stats: [.05, .35, () => { const f = bell(0, .34, 1.05, -.55), c = x => cl(Math.abs(x) / .75); return mix([[5, under(f, -1, 1, -.55, c)], [2.4, curve(f, -1.05, 1.05, .5)], [1, line(-1.05, -.55, 1.05, -.55, 3)], ...[-.68, -.34, 0, .34, .68].map(x => [.35, line(x, -.55, x, f(x), x ? .5 : 1, .004)])]); }],
    prob: [.45, 1.1, () => { const die = (cx, cy, cz, s, c, k) => { const pip = (f, u, v) => { const h = s / 2 + .004, a = u * s * .27, b = v * s * .27; return f === 0 ? [a, b, h] : f === 1 ? [h, b, a] : f === 2 ? [a, h, b] : f === 3 ? [a, b, -h] : f === 4 ? [-h, b, a] : [a, -h, b]; }, P = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]]]; const b = box(0, 0, 0, s, s, s, c, .8); return () => { let p; if (R() < .55) p = b(); else { const f = Math.floor(R() * 6), q = pick(P[(f + k) % 6]), o = pip(f, q[0], q[1]); p = [o[0] + G() * .02, o[1] + G() * .02, o[2] + G() * .02, .5]; } const a = k * .5, x = p[0] * Math.cos(a) - p[2] * Math.sin(a), z = p[0] * Math.sin(a) + p[2] * Math.cos(a); return [cx + x, cy + p[1], cz + z, p[3]]; }; }; return mix([[1, die(-.42, .1, 0, .72, 0, 1)], [1, die(.5, -.18, .1, .6, 1, 4)]]); }],
    sql: [.05, .35, () => { const a = [-.32, 0], b = [.32, 0], r = .6, inn = (x, y, c) => (x - c[0]) ** 2 + (y - c[1]) ** 2 < r * r; const fill = () => { const c = R() < .5 ? a : b, p = disc(c[0], c[1], r, 0)(); const both = inn(p[0], p[1], a) && inn(p[0], p[1], b); return [p[0], p[1], p[2], both ? 1 : c === a ? 0 : 2]; }; const mid = () => { for (;;) { const x = rr(-.3, .3), y = rr(-.55, .55); if (inn(x, y, a) && inn(x, y, b)) return [x, y, G() * .04, 1]; } }; return mix([[1.6, ring(a[0], a[1], r, 0)], [1.6, ring(b[0], b[1], r, 2)], [2, fill], [2.6, mid]]); }],
    pandas: [.22, .55, () => { const p = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) p.push([j ? 1 : 1.5, box(-.72 + i * .36, .6 - j * .2, i === 3 ? .16 : 0, .31, .15, .06, j === 0 ? 0 : i === 0 ? 3 : i === 3 ? 1 : .15 + .1 * i, .7)]); return mix(p); }, 0.3],
    cleaning: [.05, .4, () => () => { const t = R(); if (t < .42) return [rr(-1.05, -.05), rr(-.72, .72) + G() * .06, G() * .3, pick([0, 1, 2, 3])]; const i = Math.floor(R() * 8), j = Math.floor(R() * 11); return [.12 + i * .125 + G() * .012, -.65 + j * .13 + G() * .012, G() * .012, i / 14]; }],
    viz: [.05, .35, () => { const pts = Array.from({ length: 26 }, () => { const x = rr(-.75, .85); return [x, x * .55 + G() * .17, rr(.025, .075)]; }); return mix([[1.4, line(-.92, -.7, -.92, .75, 3)], [1.4, line(-.92, -.7, 1, -.7, 3)], [1.4, line(-.8, -.45, .95, .53, 1)], ...pts.map(p => [p[2] * 7, disc(p[0], p[1], p[2], p[1] > p[0] * .55 ? 0 : 2)])]); }],
    bi: [.05, .4, () => mix([[2.4, frame(-1, -.68, 1, .68, 0)], [1.1, frame(-.92, .02, -.06, .58, 3)], [1.1, frame(.06, .02, .92, .58, 3)], [1.6, frame(-.92, -.58, .92, -.1, 3)], ...[.18, .32, .26, .42, .5].map((h, i) => [h * 2.4, rect(-.82 + i * .15, .06, -.73 + i * .15, .06 + h, i / 4)]), [1.8, () => { const a = R() * TAU, r = rr(.14, .24); return [.49 + Math.cos(a) * r, .3 + Math.sin(a) * r, G() * .01, a < 3.4 ? 0 : a < 5 ? 1 : 2]; }], [1.6, curve(x => -.36 + Math.sin(x * 5) * .08 + x * .1, -.84, .84, .5)], [1.6, under(x => -.36 + Math.sin(x * 5) * .08 + x * .1, -.84, .84, -.55, 0)]])],
    dwh: [.35, .7, () => { const s = [[0, .68], [.82, .22], [.52, -.62], [-.52, -.62], [-.82, .22]]; return mix([[4, box(0, 0, 0, .46, .34, .3, 1, .7)], ...s.flatMap(([x, y], i) => [[1.8, box(x, y, 0, .34, .24, .22, i % 2 ? 0 : .15, .75)], [.7, line(x * .38, y * .38, x * .78, y * .78, .5)]])]); }, 0.2],
    math: [.5, .7, () => surf((x, z) => (x * x - z * z) * .55, y => cl(y + .5), 26), 0.4],
    ml: [.12, .7, () => { const bnd = x => .28 * Math.sin(x * 3) + x * .5; return mix([[2.6, () => { const p = [-.45 + G() * .2, .35 + G() * .17, G() * .2]; return [...p, 0]; }], [2.6, () => [.42 + G() * .2, -.38 + G() * .17, G() * .2, 1]], [2.2, () => { const x = rr(-1, 1); return [x, bnd(x) * .8, rr(-.45, .45), .5]; }], [1, () => { const x = rr(-1, 1); return [x, bnd(x) * .8, pick([-.45, .45]), 3]; }]]); }],
    features: [.05, .3, () => mix([[1, line(-.05, -.75, -.05, .75, 3, .005)], ...[.85, .62, -.55, .4, -.34, .22, -.14].map((v, i) => [Math.abs(v) * 2, rect(Math.min(-.05, v - .05), .56 - i * .2, Math.max(-.05, v - .05), .69 - i * .2, v > 0 ? 1 : 0)])])],
    stats2: [.05, .35, () => { const f = bell(-.38, .3, .75, -.55), g = bell(.28, .16, 1.15, -.55); return mix([[2.6, under(f, -1, 1, -.55, 0)], [1.7, curve(f, -1.05, 1.05, 0)], [2.6, under(g, -1, 1, -.55, 1)], [1.7, curve(g, -.6, 1.05, 1)], [1, line(-1.05, -.55, 1.05, -.55, 3)]]); }],
    experiments: [.05, .35, () => mix([[3, at(text("A", .52, 0), -.55, .22)], [3, at(text("B", .46, 1), .55, .22)], [1.2, line(0, -.72, 0, .72, 3, .005)], [1.2, rect(-.85, -.62, -.25, -.44, 0)], [1.8, rect(.25, -.62, 1.02, -.44, 1)]])],
    ts: [.05, .3, () => { const f = x => -.12 + x * .28 + Math.sin(x * 11) * .15 + Math.sin(x * 27) * .035; return mix([[3, curve(f, -1, .3, 0, .008)], [1.6, under(f, -1, .3, -.7, 0)], [2, curve(f, .3, 1.02, 1, .008)], [2.6, () => { const x = rr(.3, 1.02), w = (x - .3) * .5; return [x, f(x) + rr(-w, w), G() * .02, 1]; }], [1, line(-1, -.7, 1.02, -.7, 3)], [.6, line(.3, -.7, .3, .55, .5, .004)]]); }],
    bidev: [.5, .8, () => { const p = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) p.push([1, box(i * .42, j * .42, k * .42, .34, .34, .34, i === 1 ? 1 : j === 1 ? .5 : k === 1 ? 0 : .12, .85)]); return mix(p); }, 0.6],
    cloud: [.08, .45, () => { const cs = [[-.48, -.12, .3], [-.12, .16, .42], [.36, .04, .34], [.66, -.18, .22]], inn = (x, y) => y > -.42 && (cs.some(c => (x - c[0]) ** 2 + (y - c[1]) ** 2 < c[2] ** 2) || (x > -.48 && x < .66 && y < -.1)); return mix([[3, () => { for (;;) { const x = rr(-.85, .95), y = rr(-.42, .62); if (inn(x, y)) return [x, y, G() * .09, cl((x + .8) / 1.6)]; } }], [3, () => { for (let i = 0; i < 60; i++) { const c = pick(cs), a = R() * TAU, x = c[0] + Math.cos(a) * (c[2] + .006), y = c[1] + Math.sin(a) * (c[2] + .006); if (!inn(x, y) && y > -.42) return [x, y, G() * .02, .5]; } return [rr(-.48, .66), -.42, 0, .5]; }], ...[-.35, .05, .45].map((x, i) => [.6, arrow(x, i % 2 ? -.86 : -.5, x, i % 2 ? -.5 : -.86, i % 2 ? 1 : 0)])]); }],
    spark: [.3, .9, () => { const p = [[2, box(0, 0, 0, .3, .3, .3, 1, .7)]]; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, y = (i % 3 - 1) * .5, r = .92 - Math.abs(y) * .4, x = Math.cos(a) * r, z = Math.sin(a) * r; p.push([.7, box(x, y, z, .17, .17, .17, i % 3 / 2, .8)], [.45, line(0, 0, x * .88, y * .88, t => 1 - t, .006, 0, z * .88)]); } return mix(p); }, 0.3],
    scraping: [.1, .5, () => { const p = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; p.push([.8, line(0, 0, Math.cos(a) * .85, Math.sin(a) * .85, 0, .004)]); for (let k = 1; k < 6; k++) { const b = (i + 1) / 10 * TAU, r = k * .155; p.push([.14 * k, () => { const t = R(), s = 1 - .13 * Math.sin(t * PI); return [(Math.cos(a) * (1 - t) + Math.cos(b) * t) * r * s, (Math.sin(a) * (1 - t) + Math.sin(b) * t) * r * s, G() * .006, k / 5]; }]); } } p.push([.8, ball(.33, .2, 0, .07, 1)]); return mix(p); }],
    dl: [.12, .75, () => { const L = [4, 7, 7, 5, 2], pos = L.map((n, i) => Array.from({ length: n }, (_, j) => [-.92 + i * .46, (j - (n - 1) / 2) * .23, Math.sin(j * 2 + i) * .14])), p = []; pos.forEach((l, i) => l.forEach(a => { p.push([.55, ball(a[0], a[1], a[2], .05, i / 4)]); if (pos[i + 1]) pos[i + 1].forEach(b => p.push([.13, line(a[0], a[1], b[0], b[1], (i + .5) / 4, .003, a[2], b[2])])); })); return mix(p); }],
    frameworks: [.45, .8, () => mix([-.6, -.2, .2, .6].flatMap((z, i) => [[1.6, () => { const u = Math.floor(R() * 8), v = Math.floor(R() * 8); return [-.56 + u * .16 + rr(-.055, .055), -.56 + v * .16 + rr(-.055, .055), z, (Math.sin(u * 1.7 + v * 2.3 + i) + 1) / 2 * .5 + i / 6]; }], [.6, frame(-.66, -.66, .66, .66, i / 3, z)]])), 0.75],
    nlp: [.05, .35, () => { const xs = [-.86, -.5, -.12, .28, .64, .92], w = [.2, .14, .22, .18, .14, .1], arc = (i, j, c) => () => { const t = R() * PI, m = (xs[i] + xs[j]) / 2, r = (xs[j] - xs[i]) / 2; return [m - Math.cos(t) * r, -.36 + Math.sin(t) * r * .95 + G() * .007, G() * .007, c]; }; return mix([...xs.map((x, i) => [w[i] * 7, rect(x - w[i] / 2, -.6, x + w[i] / 2, -.42, i === 3 ? 1 : 0)]), [1.1, arc(0, 3, 1)], [.8, arc(1, 3, 1)], [.5, arc(2, 3, 1)], [.8, arc(3, 5, 1)], [1.2, arc(0, 5, 3)], [.6, arc(0, 2, .2)], [.5, arc(1, 2, .2)]]); }],
    llm: [.05, .4, () => { const r = .16, X = .92, Y = .58, bub = () => { const t = R(); if (t < .1) return line(-.5, -Y + .12, -.68, -.86, 0)(); if (t < .17) return line(-.68, -.86, -.22, -Y + .12, 0)(); const s = R() * 4 | 0, u = R(); if (R() < .16) { const a = R() * PI / 2 + s * PI / 2, cx = (s === 0 || s === 3 ? 1 : -1) * (X - r), cy = (s < 2 ? 1 : -1) * (Y - r); return [cx + Math.cos(a) * r, cy + .12 + Math.sin(a) * r, G() * .01, 0]; } return s < 2 ? [rr(-X + r, X - r), (s ? 1 : -1) * Y + .12 + G() * .006, G() * .01, 0] : [(s === 2 ? 1 : -1) * X + G() * .006, rr(-Y + r, Y - r) + .12, G() * .01, 0]; }; const w = [[-.72, .4, .5], [-.14, .4, .36], [.3, .4, .42], [-.72, .16, .3], [-.34, .16, .6], [.34, .16, .3], [-.72, -.08, .48]]; return mix([[4, bub], ...w.map((q, i) => [q[2] * 2.4, rect(q[0], q[1], q[0] + q[2], q[1] + .1, i === 4 ? 1 : 3)]), [1.4, rect(-.16, -.1, -.1, .04, 1)], ...[.5, .3, .16].map((h, i) => [h * 1.4, rect(.05 + i * .24, -.12, .05 + i * .24 + h * .4, -.04, 1 - i * .4)])]); }],
    aieng: [.2, .6, () => { const n = [[0, .72], [.72, 0], [0, -.72], [-.72, 0]]; return mix([[2.6, ball(0, 0, 0, .24, 1)], ...n.flatMap(([x, y], i) => { const a = Math.atan2(y, x), arcs = () => { const t = a - .32 - R() * .95; return [Math.cos(t) * .72, Math.sin(t) * .72, G() * .008, i / 3]; }, h = a - 1.27, tip = [Math.cos(h) * .72, Math.sin(h) * .72]; return [[1.5, box(x, y, 0, .28, .28, .28, i % 2 ? 0 : 2, .7)], [1, arcs], [.35, line(tip[0], tip[1], tip[0] + Math.cos(h + PI / 2 + .6) * .1, tip[1] + Math.sin(h + PI / 2 + .6) * .1, .5)], [.35, line(tip[0], tip[1], tip[0] + Math.cos(h + PI / 2 - .6) * .1, tip[1] + Math.sin(h + PI / 2 - .6) * .1, .5)], [.5, line(x * .36, y * .36, x * .78, y * .78, 3)]]; })]); }],
    deploy: [.12, .5, () => mix([[3, box(0, -.5, 0, .86, .42, .5, 0, .75)], [2.2, line(0, -.3, 0, .74, 1, .022)], [1, line(0, .78, -.24, .5, 1, .02)], [1, line(0, .78, .24, .5, 1, .02)], ...[-.62, .62].map(x => [.8, line(x, -.1, x, .34, .5, .012)]), ...[-.62, .62].flatMap(x => [-1, 1].map(s => [.4, line(x, .36, x + s * .1, .24, .5, .01)]))]), 0.4],
    mlops: [.1, .7, () => () => { const t = R() * TAU, d = 1 + Math.sin(t) ** 2, a = R() * TAU, w = .055 + .02 * Math.sin(t * 6), x = Math.cos(t) / d, y = Math.sin(t) * Math.cos(t) / d; return [x * 1.02 + Math.cos(a) * w, y * 1.25 + Math.sin(a) * w, Math.sin(t) * .16 + G() * .02, cl((x + .9) / 1.8)]; }],
    pipelines: [.12, .5, () => { const n = { a: [-.9, .42], b: [-.9, -.42], c: [-.34, 0], d: [.2, .48], e: [.2, -.48], f: [.2, 0], g: [.82, 0] }, e = ["ac", "bc", "cd", "ce", "cf", "dg", "eg", "fg"]; return mix([...Object.entries(n).map(([k, p]) => [1.5, box(p[0], p[1], 0, .27, .22, .22, cl((p[0] + .9) / 1.7), .7)]), ...e.map(k => { const p = n[k[0]], q = n[k[1]], u = [p[0] + .15, p[1]], v = [q[0] - .15, q[1]]; return [.8, () => { const t = R(), s = t * t * (3 - 2 * t); return [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * s + G() * .007, G() * .007, cl((u[0] + (v[0] - u[0]) * t + .9) / 1.7)]; }]; })]); }],
    streaming: [.15, .45, () => () => { const l = Math.floor(R() * 7), x = rr(-1.15, 1.15), dash = R() < .75; const q = dash ? (Math.round(x * 7) + (l % 2) * .5) / 7 + rr(-.045, .045) : x; return [q, (l - 3) * .19 + Math.sin(q * 3 + l * .5) * .1 + (dash ? rr(-.026, .026) : 0), Math.cos(q * 2 + l) * .16, dash ? l / 6 : 3]; }],
    advml: [.62, .7, () => { const f = (x, z) => .42 * (x * x + z * z) - .3 * Math.exp(-((x - .3) ** 2 + (z - .2) ** 2) * 9) + .16 * Math.sin(x * 5) * Math.cos(z * 4) - .15; return mix([[6, surf(f, y => cl(y * 1.3 + .3), 26)], [1, () => { const t = R(), x = -.85 + t * 1.15 + Math.sin(t * 9) * .07 * (1 - t), z = -.75 + t * .95; return [x, f(x, z) + .05, z, 2]; }], [.3, () => { const p = ball(.3, f(.3, .2) + .06, .2, .05, 2)(); return p; }]]); }],
    // the whole route is finished
    party: [.1, .6, () => { const s = Array.from({ length: 9 }, () => [rr(-.8, .8), rr(-.45, .7), rr(-.3, .3), rr(.25, .5), pick([0, 1, 2, .5])]); return () => { const b = pick(s), u = R() * 2 - 1, a = R() * TAU, q = Math.sqrt(1 - u * u), r = b[3] * (R() < .7 ? 1 : R()); return [b[0] + q * Math.cos(a) * r, b[1] + u * r, b[2] + q * Math.sin(a) * r, b[4]]; }; }],
    star: [.08, .7, () => { const v = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i % 2 ? .4 : .95; return [Math.cos(a) * r, Math.sin(a) * r]; }); return () => { const i = Math.floor(R() * 10), p = v[i], q = v[(i + 1) % 10], t = R(), k = R() < .45 ? 1 : Math.sqrt(R()), z = (1 - k) * .3 * (R() < .5 ? 1 : -1), x = (p[0] + (q[0] - p[0]) * t) * k, y = (p[1] + (q[1] - p[1]) * t) * k; return [x + G() * .006, y + G() * .006, z, cl(.5 - y * .55)]; }; }]
  };

  const API = window.FIELD = { ok: false, shapes: Object.keys(SHAPES) };
  for (const k of ["to", "view", "boom", "ripple", "warm"]) API[k] = () => {};
  if (gl) {
    const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a;layout(location=1) in vec4 b;layout(location=2) in vec4 r;
uniform float T,K,boom,px,sw,tl,dim;uniform vec2 res,ms;uniform vec3 view,rip;uniform float push,yw;
out vec4 col;
vec3 pal(float c){vec3 t=vec3(.16,.72,.78),s=vec3(.97,.86,.68),o=vec3(1.,.34,.11);
 if(c>2.5)return vec3(.42,.5,.56);if(c>1.5)return vec3(.88,.2,.78);return c<.5?mix(t,s,c*2.):mix(s,o,c*2.-1.);}
void main(){
 float asp=res.x/res.y,al;vec2 q;float per;vec3 c;
 if(r.w>.93){ // loose data drifting across the whole screen
  vec3 h=fract(r.xyz*vec3(91.7,57.3,33.1));
  q=vec2(fract(h.x+T*.004*(1.+h.z*3.)),fract(h.y+T*.002*(h.z+.3)))*2.2-1.1;
  q+=ms*(.01+h.z*.03);per=.5+h.z;al=.10+.3*h.z;c=pal(r.x<.5?0.:1.)*.8;
  q+=normalize(q-view.xy+.001)*boom*.2;
 }else{
  float d=r.x*.42,k=clamp((K-d)/.58,0.,1.);k=k*k*(3.-2.*k);
  vec3 p=mix(a.xyz,b.xyz,k);float m=4.*k*(1.-k);
  p+=m*(.16+.5*r.y*r.y)*vec3(sin(p.y*3.1+r.z*6.3+T*.7),cos(p.x*2.7+r.x*6.3-T*.6),sin(p.x*2.+p.y*2.+r.y*6.3));
  p+=.007*sin(T*(.5+r.xyz)+r.zxy*40.);
  p+=normalize(p+(r.xyz-.5)*1.4+.001)*boom*(.4+2.2*r.y*r.y);
  float ya=yw+sin(T*.32)*sw*.55+ms.x*.32,pi=tl+sin(T*.23)*.05-ms.y*.18;
  p.xz=mat2(cos(ya),-sin(ya),sin(ya),cos(ya))*p.xz;p.yz=mat2(cos(pi),sin(pi),-sin(pi),cos(pi))*p.yz;
  per=3.6/(3.6-p.z);q=p.xy*per*view.z;q.x/=asp;q+=view.xy;
  c=mix(pal(a.w),pal(b.w),k);
  float wave=pow(max(0.,sin(p.x*2.4-T*1.5+p.y*.6)),14.);
  al=(.34+.5*r.z)*(.82+.18*sin(T*2.+r.x*60.))+wave*.45;c+=wave*.22;
 }
 vec2 e=(q-ms)*vec2(asp,1.);float f=push*exp(-dot(e,e)*26.);q+=normalize(e+.0001)*f*.13/vec2(asp,1.);
 vec2 g=(q-rip.xy)*vec2(asp,1.);float dd=length(g),w=exp(-pow((dd-rip.z*1.5)*7.,2.))*exp(-rip.z*2.);q+=g/(dd+.001)*w*.22/vec2(asp,1.);
 c+=vec3(.9,.45,.2)*min(boom,1.)*.35;
 gl_Position=vec4(q,0.,1.);gl_PointSize=max(1.4,px*(.75+1.5*r.y*r.y)*per);
 col=vec4(c,al*dim);}`;
    const FS = `#version 300 es
precision mediump float;in vec4 col;out vec4 o;
void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;o=vec4(col.rgb*col.a*(1.-d*.75),1.);}`;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (gl.getProgramParameter(pr, gl.LINK_STATUS)) start(pr); else console.warn(gl.getProgramInfoLog(pr));
  }
  if (!API.ok) document.documentElement.classList.add("no-gl");

  function start(pr) {
    API.ok = true;
    const small = Math.min(innerWidth, innerHeight) < 600, N = small ? 13000 : 30000;
    const A = new Float32Array(N * 4), B = new Float32Array(N * 4), Q = new Float32Array(N * 4), cache = {};
    for (let i = 0; i < Q.length; i++) Q[i] = R();
    for (let i = 0; i < N; i++) { A[i * 4] = G() * 1.6; A[i * 4 + 1] = G() * 1.2; A[i * 4 + 2] = G(); A[i * 4 + 3] = R() < .5 ? 0 : 1; }
    const make = n => { if (cache[n]) return cache[n]; const f = SHAPES[n][2](), o = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const p = f(); o[i * 4] = p[0]; o[i * 4 + 1] = p[1]; o[i * 4 + 2] = p[2]; o[i * 4 + 3] = p[3]; } return cache[n] = o; };
    const U = {}; for (const u of ["T", "K", "boom", "px", "sw", "tl", "dim", "res", "ms", "view", "rip", "push", "yw"]) U[u] = gl.getUniformLocation(pr, u);
    const buf = [A, B, Q].map((d, i) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, i < 2 ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0); return b; });
    gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(.016, .031, .055, 1);
    const up = (i, d) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[i]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d); };

    let name = null, K = 1, T = 0, last = 0, raf = 0, on = true, boomT = 9, ripT = 9, rip = [0, 0], push = 0, tier = 1, slow = 0, seen = 0;
    const m = [0, 0], ms = [0, 0], want = { x: 0, y: 0, s: .7, dim: 1, sw: .5, tl: .2, yw: 0 }, now = { ...want };
    let vis = false;
    const ease = k => k * k * (3 - 2 * k);
    API.to = n => {
      if (!SHAPES[n]) n = "dl"; if (n === name) return;
      const t = make(n);
      // freeze the points where they are now, then send them to the new shape
      if (name) { for (let i = 0; i < N; i++) { const k = ease(Math.max(0, Math.min(1, (K - Q[i * 4] * .42) / .58))), j = i * 4; A[j] += (B[j] - A[j]) * k; A[j + 1] += (B[j + 1] - A[j + 1]) * k; A[j + 2] += (B[j + 2] - A[j + 2]) * k; if (k > .5) A[j + 3] = B[j + 3]; } }
      B.set(t); up(0, A); up(1, B); K = calm.matches ? 1 : 0; name = n; API.now = n; want.tl = SHAPES[n][0]; want.sw = SHAPES[n][1]; want.yw = SHAPES[n][3] || 0; wake();
    };
    API.view = v => { Object.assign(want, v); if ("on" in v) on = v.on; if (!vis) { Object.assign(now, want); vis = true; } wake(); };
    API.boom = () => { if (!calm.matches) { boomT = 0; wake(); } };
    API.ripple = (x, y) => { if (!calm.matches) { rip = [x / innerWidth * 2 - 1, 1 - y / innerHeight * 2]; ripT = 0; wake(); } };
    API.warm = ns => { const go = () => { const n = ns.find(x => !cache[x]); if (!n) return; make(n); (window.requestIdleCallback || (f => setTimeout(f, 60)))(go); }; go(); };
    addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; m[0] = e.clientX / innerWidth * 2 - 1; m[1] = 1 - e.clientY / innerHeight * 2; push = 1; }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { push = 0; });
    let W = 0, H = 0, D = 1;
    const size = () => { D = Math.min(devicePixelRatio || 1, small ? 2 : 1.75) * tier; const w = Math.round(cv.clientWidth * D), h = Math.round(cv.clientHeight * D); if (w && (w !== W || h !== H)) { cv.width = W = w; cv.height = H = h; gl.viewport(0, 0, W, H); } wake(); };
    new ResizeObserver(size).observe(cv);
    function wake() { if (!raf && on && !document.hidden) { last = 0; raf = requestAnimationFrame(draw); } }
    document.addEventListener("visibilitychange", wake);
    function draw(t) {
      raf = 0; const raw = last ? t - last : 16, dt = Math.min(raw, 50) / 1000; last = t;
      if (!W) size();
      T += calm.matches ? 0 : dt; K = Math.min(1, K + dt / 1.5); boomT += dt; ripT += dt;
      const f = calm.matches ? 1 : 1 - Math.exp(-dt * 5); for (const k in now) now[k] += (want[k] - now[k]) * f;
      ms[0] += (m[0] - ms[0]) * Math.min(1, dt * 7); ms[1] += (m[1] - ms[1]) * Math.min(1, dt * 7);
      const bm = boomT < 2.6 ? Math.exp(-boomT * 1.7) * (1 - Math.exp(-boomT * 16)) * 1.7 : 0;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.T, T); gl.uniform1f(U.K, K); gl.uniform1f(U.boom, bm); gl.uniform1f(U.px, Math.max(1.5, H / 900 * (small ? 1.9 : 2.35))); gl.uniform1f(U.sw, now.sw); gl.uniform1f(U.tl, now.tl); gl.uniform1f(U.yw, now.yw); gl.uniform1f(U.dim, now.dim);
      gl.uniform2f(U.res, W, H); gl.uniform2f(U.ms, ms[0], ms[1]); gl.uniform3f(U.view, now.x, now.y, now.s); gl.uniform3f(U.rip, rip[0], rip[1], Math.min(ripT, 9)); gl.uniform1f(U.push, calm.matches ? 0 : push);
      gl.drawArrays(gl.POINTS, 0, Math.round(N * (tier < .7 ? .6 : 1)));
      // slow device: draw fewer pixels, then fewer points
      if (raw < 400 && ++seen > 20) { slow = slow * .95 + raw * .05; if (seen > 70 && slow > 27 && tier > .5) { tier = tier > .8 ? .75 : .5; seen = 0; slow = 0; size(); } }
      const still = calm.matches && K >= 1 && Object.keys(now).every(k => Math.abs(want[k] - now[k]) < .001);
      if (on && !document.hidden && !still) raf = requestAnimationFrame(draw);
    }
    API.stat = () => ({ tier, slow, N, name, K, W, H });
  }
}
