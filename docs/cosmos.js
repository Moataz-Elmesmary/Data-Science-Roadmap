/* Cosmos: animated starfield, nebulae, supernova explosions, mouse parallax, card tilt and scroll reveal.
   Pure canvas + DOM, no libraries. Exposes window.COSMOS.burst(x, y, palette) for the app. */
{
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cv = document.getElementById("cosmos");
  const ctx = cv.getContext("2d");
  const PAL = [[34, 211, 238], [167, 139, 250], [255, 61, 154], [255, 209, 102], [124, 242, 156]];

  let W = 0, H = 0, DPR = 1, t0 = performance.now();
  let mx = 0, my = 0, tmx = 0, tmy = 0;          // eased and target mouse, -1..1
  let layers = [], nebula = null, bursts = [], meteors = [];
  let nextBurst = 1800, nextMeteor = 2500, running = true;

  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const rand = (a, b) => a + Math.random() * (b - a);

  function buildNebula() {
    const c = document.createElement("canvas");
    const s = 0.5;                                 // render at half size, it is soft anyway
    c.width = Math.ceil(W * s * 1.3); c.height = Math.ceil(H * s * 1.3);
    const g = c.getContext("2d");
    g.globalCompositeOperation = "lighter";
    const blobs = [
      [0.18, 0.22, 0.55, [124, 58, 237], 0.34],
      [0.82, 0.18, 0.45, [255, 61, 154], 0.26],
      [0.70, 0.75, 0.60, [34, 211, 238], 0.18],
      [0.25, 0.85, 0.50, [255, 61, 154], 0.16],
      [0.50, 0.45, 0.35, [167, 139, 250], 0.14],
      [0.92, 0.55, 0.30, [255, 209, 102], 0.08]
    ];
    for (const [x, y, r, col, a] of blobs) {
      const R = r * Math.max(c.width, c.height);
      const gr = g.createRadialGradient(x * c.width, y * c.height, 0, x * c.width, y * c.height, R);
      gr.addColorStop(0, `rgba(${col},${a})`);
      gr.addColorStop(0.45, `rgba(${col},${a * 0.35})`);
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, c.width, c.height);
    }
    nebula = c;
  }

  function buildStars() {
    seed = 7;
    const area = W * H / (1440 * 900);
    const spec = [[260, 0.5, 0.06, 0.55], [140, 0.9, 0.18, 0.75], [55, 1.5, 0.4, 0.95]];
    layers = spec.map(([n, size, depth, alpha]) => ({
      depth, stars: Array.from({ length: Math.round(n * Math.max(0.45, area)) }, () => {
        const tint = rnd();
        return {
          x: rnd() * W, y: rnd() * H, r: size * (0.6 + rnd() * 0.9), a: alpha * (0.5 + rnd() * 0.5),
          tw: 0.6 + rnd() * 2.2, ph: rnd() * 6.28,
          col: tint < 0.12 ? "180,230,255" : tint < 0.2 ? "255,200,230" : tint < 0.25 ? "255,230,170" : "255,255,255"
        };
      })
    }));
  }

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildStars();
    buildNebula();
    if (reduced) frame(performance.now());
  }

  /* a supernova: flash, two shockwave rings, sparks with drag, and slow embers */
  function burst(x, y, palette) {
    const col = palette || PAL[Math.floor(Math.random() * PAL.length)];
    const col2 = PAL[Math.floor(Math.random() * PAL.length)];
    const n = W < 600 ? 70 : 130;
    const parts = [];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = rand(1.5, 9) * (Math.random() < 0.15 ? 1.7 : 1);
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rand(0.8, 2.6), c: Math.random() < 0.7 ? col : col2, life: rand(0.9, 2.2) });
    }
    bursts.push({ x, y, born: performance.now(), col, col2, parts, R: rand(140, 260) });
    if (bursts.length > 6) bursts.shift();
  }

  function drawBursts(now, dt) {
    ctx.globalCompositeOperation = "lighter";
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      const age = (now - b.born) / 1000;
      if (age > 2.6) { bursts.splice(i, 1); continue; }
      // flash
      if (age < 0.5) {
        const k = 1 - age / 0.5, fr = 30 + age * 260;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, fr);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * k})`);
        g.addColorStop(0.25, `rgba(${b.col},${0.6 * k})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(b.x, b.y, fr, 0, 6.2832); ctx.fill();
      }
      // shockwaves
      for (const [delay, colr, w] of [[0, b.col, 3], [0.18, b.col2, 1.5]]) {
        const a2 = age - delay;
        if (a2 <= 0 || a2 > 1.8) continue;
        const e = 1 - (1 - a2 / 1.8) ** 3;
        ctx.strokeStyle = `rgba(${colr},${0.75 * (1 - a2 / 1.8)})`;
        ctx.lineWidth = w * (1 - a2 / 1.8) + 0.5;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, b.R * e, b.R * e * 0.92, 0, 0, 6.2832); ctx.stroke();
      }
      // sparks
      const f = Math.min(dt, 50) / 16.7;
      for (const p of b.parts) {
        if (age > p.life) continue;
        p.vx *= 0.965 ** f; p.vy *= 0.965 ** f;
        p.x += p.vx * f; p.y += p.vy * f;
        const al = 1 - age / p.life;
        ctx.fillStyle = `rgba(${p.c},${al})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.6 + al), 0, 6.2832); ctx.fill();
        if (al > 0.5) {
          ctx.strokeStyle = `rgba(${p.c},${(al - 0.5) * 0.8})`;
          ctx.lineWidth = p.r * 0.8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); ctx.stroke();
        }
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function drawMeteors(dt) {
    const f = Math.min(dt, 50) / 16.7;
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx * f; m.y += m.vy * f; m.life -= dt;
      if (m.life <= 0) { meteors.splice(i, 1); continue; }
      const al = Math.min(1, m.life / 400);
      const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
      g.addColorStop(0, `rgba(255,255,255,${al})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
    }
  }

  let last = performance.now();
  function frame(now) {
    const dt = now - last; last = now;
    const t = (now - t0) / 1000;
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    const sy = scrollY;

    ctx.clearRect(0, 0, W, H);
    // nebula drifts slowly and follows the mouse a little
    if (nebula) {
      const ox = -W * 0.15 + Math.sin(t * 0.05) * 30 - mx * 25;
      const oy = -H * 0.15 + Math.cos(t * 0.04) * 24 - my * 18 - (sy * 0.04) % (H * 0.3);
      ctx.globalAlpha = 0.95;
      ctx.drawImage(nebula, ox, oy, W * 1.3, H * 1.3);
      ctx.globalAlpha = 1;
    }
    // star layers with parallax
    for (const L of layers) {
      const px = -mx * 60 * L.depth, py = -my * 40 * L.depth - sy * L.depth * 0.35;
      for (const s of L.stars) {
        let x = (s.x + px) % W; if (x < 0) x += W;
        let y = (s.y + py) % H; if (y < 0) y += H;
        const a = reduced ? s.a : s.a * (0.55 + 0.45 * Math.sin(t * s.tw + s.ph));
        ctx.fillStyle = `rgba(${s.col},${a})`;
        if (s.r < 1.1) ctx.fillRect(x, y, s.r * 1.6, s.r * 1.6);
        else {
          ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.2832); ctx.fill();
          if (s.r > 1.7) { ctx.fillStyle = `rgba(${s.col},${a * 0.15})`; ctx.beginPath(); ctx.arc(x, y, s.r * 4, 0, 6.2832); ctx.fill(); }
        }
      }
    }
    if (reduced) return;

    nextMeteor -= dt;
    if (nextMeteor <= 0) {
      nextMeteor = rand(2500, 6000);
      const ang = rand(0.35, 0.7) * (Math.random() < 0.5 ? 1 : -1);
      const sp = rand(10, 16);
      meteors.push({ x: rand(0.1, 0.9) * W, y: rand(-0.05, 0.4) * H, vx: Math.sin(ang) * sp, vy: Math.cos(ang) * sp, life: rand(700, 1100) });
    }
    drawMeteors(dt);

    nextBurst -= dt;
    if (nextBurst <= 0) {
      nextBurst = rand(3200, 6500);
      const side = Math.random() < 0.5;
      burst(side ? rand(0.05, 0.35) * W : rand(0.65, 0.95) * W, rand(0.1, 0.9) * H);
    }
    drawBursts(now, dt);

    if (running) requestAnimationFrame(frame);
  }

  /* ---------- DOM effects ---------- */
  const glow = document.getElementById("glow");
  const depthEls = [...document.querySelectorAll("[data-depth]")];
  let raf = 0, px = 0, py = 0;
  function onMove(e) {
    px = e.clientX; py = e.clientY;
    tmx = px / W * 2 - 1; tmy = py / H * 2 - 1;
    if (!raf) raf = requestAnimationFrame(applyMove);
  }
  function applyMove() {
    raf = 0;
    if (glow) glow.style.transform = `translate3d(${px}px,${py}px,0)`;
    if (scrollY < innerHeight * 1.2) {
      for (const el of depthEls) {
        const d = parseFloat(el.dataset.depth) || 0;
        el.style.transform = `translate3d(${(-tmx * 26 * d).toFixed(1)}px,${(-tmy * 20 * d).toFixed(1)}px,0)`;
      }
    }
  }

  // 3D tilt for cards (delegated, works on cards rendered later)
  let tiltEl = null;
  function tilt(e) {
    const el = e.target.closest && e.target.closest("[data-tilt]");
    if (tiltEl && tiltEl !== el) { tiltEl.style.transform = ""; tiltEl.classList.remove("tilting"); }
    tiltEl = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const max = el.offsetHeight > 360 ? 3 : 9;
    el.classList.add("tilting");
    el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  }

  // click on empty space: make a supernova
  function onClick(e) {
    if (reduced) return;
    if (e.target.closest("a,button,input,select,label,summary,dialog,.st,.topic,.card,.mk,.sheet,.tools,.news article,.hstats")) return;
    burst(e.clientX, e.clientY);
  }

  // scroll reveal
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal(root) {
    (root || document).querySelectorAll(".rv:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  }

  // avatar fallback to the monogram
  for (const id of ["avatar", "avatar2"]) {
    const img = document.getElementById(id);
    if (!img) continue;
    const hide = () => { img.style.display = "none"; };
    img.addEventListener("error", hide);
    if (img.complete && !img.naturalWidth) hide();
  }

  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    const vis = document.visibilityState === "visible";
    if (vis && !running && !reduced) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    running = vis;
  });
  if (!reduced) {
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onClick);
    if (finePointer) document.addEventListener("pointermove", tilt, { passive: true });
  }
  resize();
  reveal();
  if (!reduced) requestAnimationFrame(frame);
  setTimeout(() => { if (!reduced) burst(W * (document.dir === "rtl" ? 0.2 : 0.78), H * 0.38, PAL[2]); }, 700);

  window.COSMOS = { burst: (x, y, c) => { if (!reduced) burst(x, y, c); }, reveal, PAL };
}
