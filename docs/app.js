/* Data Science Roadmap 2026: routes map, market, curriculum and progress tracking. No build step, no dependencies. */
{
  const D = window.ROADMAP;
  const T = Object.fromEntries(D.topics.map(t => [t.id, t]));
  const $ = s => document.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COS = window.COSMOS || { burst() {}, reveal() {}, PAL: [] };

  const KIND = {
    v: ["Video", "فيديو"], c: ["Course", "كورس"], b: ["Book", "كتاب"],
    a: ["Article / docs", "مقال / دوكس"], x: ["Practice", "تمرين"], t: ["Tool", "أداة"]
  };

  const S = {
    en: {
      skip: "Skip to the roadmap", name: "Moataz Elmesmary", brand: "Data Science Roadmap 2026",
      navRoutes: "Routes", navMarket: "Job market", navLearn: "Curriculum", navKit: "Career kit",
      langBtn: "عربي", langAria: "التبديل إلى العربية", title: "Data Science Roadmap 2026 · Moataz Elmesmary",
      badge: "2026 edition · built on what Egyptian companies hire for",
      h1a: "Data Science", h1b: "Roadmap 2026",
      lede: "From zero to your first data job. Six career routes, real hiring requirements from the Egyptian market, and the best free English and Arabic resources.",
      ctaStart: "Start your route", ctaStar: "Star on GitHub", by: "curated by",
      hRes: "resources", hTopics: "topics", hRoutes: "career routes", hAr: "in Arabic",
      routesTitle: "Pick your route through the data universe",
      routesLede: "Each route is a constellation of stops in the order to learn them. Select a star to open its resources and tick it off when you are done. Progress stays in this browser.",
      fStops: "stops", fWeeks: "weeks at ~10 h/week", fDone: "complete",
      ph1: "Foundations", ph2: "Core", ph3: "Advanced", legendDone: "Done",
      reset: "Reset progress", resetSure: "Click again to reset", here: "You are here",
      marketTitle: "What Egyptian companies actually hire for",
      marketLede: "A snapshot of public job posts in Egypt (Wuzzuf, Glassdoor, Bayt, Indeed), December 2026. Must-haves first, then what gives you the edge.",
      marketNote: "Requirements change fast: always read the latest posts for the exact role and company you want.",
      must: "Must have", plus: "Gives you the edge",
      learnTitle: "The full curriculum", learnLede: "Every topic and every resource. Search, filter, and tick topics off as you finish them.",
      searchL: "Search resources", search: "Search: Spark, DAX, PyTorch, Arabic…", allTypes: "All types",
      fAr: "Arabic", fFree: "Free only", fNew: "New in 2026", fMine: "Only my route",
      showing: "Showing {n} of {m} resources", none: "Nothing matches. Try removing a filter.",
      build: "Build", wk: "wk", weeks: "weeks", res: "resources", markDone: "Mark as done", isDone: "Done, undo",
      prev: "Previous", next: "Next", close: "Close", tagPaid: "Paid", tagNew: "New", stop: "Stop", of: "of",
      newTitle: "What's new in the 2026 edition", newLede: "The field moved fast. Here is what changed since the last big update.",
      kitTitle: "Career kit", kitLede: "Projects, competitions, interviews, CVs and podcasts: everything around the learning itself.",
      footBy: "Curator of the Data Science Roadmap. MIT licensed, free forever.",
      footBig: "Found it useful? Star the repo so more people find it.",
      fVideo: "Roadmap video", fSuggest: "Suggest a resource",
      news: [
        ["BI Developer & Data Engineer routes rebuilt", "DAX, Power Query, SSIS, SSAS and Fabric for BI; Azure Data Factory, Spark, Databricks, Airflow, dbt, Kafka and Docker for data engineering, matching Egyptian job posts."],
        ["An AI engineer route", "LLMs from scratch, fine-tuning, RAG, embeddings and vector search, agents with tool calling and MCP, and evaluating LLM apps."],
        ["Real market requirements", "Each role shows what companies in Egypt list as must-have and nice-to-have, so you learn what gets interviews."],
        ["Modern tooling & experiments", "VS Code, uv, Polars, DuckDB, cloud certificates, A/B testing and causal inference. Atom was retired in 2022."]
      ]
    },
    ar: {
      skip: "انتقل للخريطة", name: "معتز المسماري", brand: "خارطة علم البيانات 2026",
      navRoutes: "المسارات", navMarket: "سوق الشغل", navLearn: "المنهج", navKit: "عدّة الشغل",
      langBtn: "English", langAria: "Switch to English", title: "خارطة طريق علم البيانات 2026 · معتز المسماري",
      badge: "نسخة 2026 · مبنية على اللي الشركات في مصر بتطلبه",
      h1a: "خارطة طريق", h1b: "علم البيانات 2026",
      lede: "من الصفر لحد أول شغلانة في الداتا. ستة مسارات وظيفية، ومتطلبات توظيف حقيقية من السوق المصري، وأحسن المصادر المجانية بالعربي والإنجليزي.",
      ctaStart: "ابدأ مسارك", ctaStar: "Star على GitHub", by: "إعداد",
      hRes: "مصدر", hTopics: "موضوع", hRoutes: "مسارات وظيفية", hAr: "بالعربي",
      routesTitle: "اختار مسارك في كون الداتا",
      routesLede: "كل مسار عبارة عن كوكبة محطات بالترتيب اللي تتعلمها بيه. دوس على أي نجمة تفتح مصادرها، وعلّم عليها لما تخلصها. تقدّمك بيتحفظ على المتصفح ده.",
      fStops: "محطة", fWeeks: "أسبوع (١٠ ساعات أسبوعيًا)", fDone: "خلصت",
      ph1: "الأساسيات", ph2: "المتوسط", ph3: "المتقدم", legendDone: "خلصت",
      reset: "امسح التقدم", resetSure: "دوس تاني للتأكيد", here: "إنت هنا",
      marketTitle: "الشركات في مصر بتوظف على إيه فعلًا",
      marketLede: "لقطة من إعلانات الشغل المنشورة في مصر (Wuzzuf و Glassdoor و Bayt و Indeed)، ديسمبر 2026. الأساسيات الأول، وبعدها اللي يميزك.",
      marketNote: "المتطلبات بتتغير بسرعة: اقرا دايمًا أحدث الإعلانات للوظيفة والشركة اللي عايزها.",
      must: "لازم", plus: "يميزك",
      learnTitle: "المنهج كامل", learnLede: "كل موضوع وكل مصدر. ابحث، فلتر، وعلّم على المواضيع اللي بتخلصها.",
      searchL: "ابحث في المصادر", search: "ابحث: Spark، DAX، PyTorch، عربي…", allTypes: "كل الأنواع",
      fAr: "عربي", fFree: "المجاني بس", fNew: "جديد 2026", fMine: "مساري بس",
      showing: "معروض {n} من {m} مصدر", none: "مفيش نتايج. جرّب تشيل فلتر.",
      build: "ابني", wk: "أسبوع", weeks: "أسابيع", res: "مصادر", markDone: "علّم إنك خلصته", isDone: "خلصته، تراجع",
      prev: "السابق", next: "التالي", close: "إغلاق", tagPaid: "مدفوع", tagNew: "جديد", stop: "محطة", of: "من",
      newTitle: "الجديد في نسخة 2026", newLede: "المجال بيجري. ده اللي اتغير من آخر تحديث كبير.",
      kitTitle: "عدّة الشغل", kitLede: "مشاريع ومسابقات وانترفيوهات وسي في وبودكاستات: كل اللي حوالين التعلّم نفسه.",
      footBy: "صاحب خارطة طريق علم البيانات. رخصة MIT، ومجانية على طول.",
      footBig: "لو استفدت، اعمل Star للريبو عشان يوصل لناس أكتر.",
      fVideo: "فيديو شرح الخارطة", fSuggest: "اقترح مصدر",
      news: [
        ["مسارات BI Developer و Data Engineer اتبنت من جديد", "DAX و Power Query و SSIS و SSAS و Fabric للـ BI، و Azure Data Factory و Spark و Databricks و Airflow و dbt و Kafka و Docker لهندسة البيانات، على حسب إعلانات الشغل في مصر."],
        ["مسار مهندس ذكاء اصطناعي", "الـ LLMs من الصفر، الـ Fine-tuning، و RAG، والـ Embeddings والبحث المتجهي، والـ Agents و MCP، وتقييم تطبيقات الـ LLM."],
        ["متطلبات السوق الحقيقية", "كل وظيفة موضح فيها الشركات في مصر بتطلب إيه كأساسي وإيه كميزة، عشان تتعلم اللي بيجيب انترفيوهات."],
        ["أدوات حديثة وتجارب", "VS Code و uv و Polars و DuckDB وشهادات الكلاود و A/B Testing والاستدلال السببي. محرر Atom اتقفل سنة 2022."]
      ]
    }
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem("dsr26." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("dsr26." + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  let trackId = store.get("track", "ds");
  if (!D.tracks.some(t => t.id === trackId)) trackId = D.tracks[0].id;
  const done = new Set(store.get("done", []).filter(id => T[id]));
  const openSet = new Set();
  const filt = { q: "", ar: false, free: false, fresh: false, mine: false, kind: "" };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tr = k => (S[lang][k] ?? S.en[k]);
  const nm = o => (lang === "ar" ? o.ar : o.en);
  const desc = t => (lang === "ar" ? t.dar : t.den);
  const bld = t => (lang === "ar" ? t.bar : t.ben);
  const flags = r => (r[3] || "").split(" ").filter(Boolean);
  const track = () => D.tracks.find(t => t.id === trackId);
  const phaseName = p => tr("ph" + p);
  const saveDone = () => store.set("done", [...done]);
  const SEP = " · ";

  /* ---------- count-up numbers ---------- */
  function countUp(el, to, suffix) {
    const from = parseInt(el.dataset.v || "0", 10) || 0;
    el.dataset.v = to;
    if (reduced || from === to) { el.textContent = to + (suffix || ""); return; }
    const t0 = performance.now(), dur = 1100;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = Math.round(from + (to - from) * e) + (suffix || "");
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- static text ---------- */
  function renderText() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = tr("title");
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = tr(el.dataset.i18n); });
    const lb = $("#lang");
    lb.textContent = tr("langBtn");
    lb.setAttribute("aria-label", tr("langAria"));
    $("#q").placeholder = tr("search");
    $("#dlg-x").setAttribute("aria-label", tr("close"));
    const kinds = [["", tr("allTypes")], ...Object.entries(KIND).map(([k, v]) => [k, lang === "ar" ? v[1] : v[0]])];
    $("#kind").innerHTML = kinds.map(([k, v]) => `<option value="${k}"${filt.kind === k ? " selected" : ""}>${esc(v)}</option>`).join("");
    $("#news").innerHTML = tr("news").map(([h, p], i) =>
      `<article data-tilt><div class="n">0${i + 1}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  }

  function renderHero() {
    const all = D.topics.flatMap(t => t.res).concat(D.kit.flatMap(k => k.res));
    const arN = all.filter(r => flags(r).includes("ar")).length;
    const items = [[all.length, "hRes", "+"], [D.topics.length, "hTopics", ""], [D.tracks.length, "hRoutes", ""], [arN, "hAr", "+"]];
    const box = $("#hstats");
    if (!box.children.length) box.innerHTML = items.map(() => `<div><dd>0</dd><dt></dt></div>`).join("");
    items.forEach(([n, k, suf], i) => {
      const d = box.children[i];
      d.querySelector("dt").textContent = tr(k);
      countUp(d.querySelector("dd"), n, suf);
    });
  }

  /* ---------- track picker + figures ---------- */
  function renderTracks() {
    $("#tracks").innerHTML = D.tracks.map(t =>
      `<button type="button" data-track="${t.id}" aria-pressed="${t.id === trackId}">${esc(nm(t))}<span>${t.route.length}</span></button>`
    ).join("");
  }

  function renderFigs() {
    const r = track().route;
    const weeks = r.reduce((s, id) => s + T[id].weeks, 0);
    const d = r.filter(id => done.has(id)).length;
    const pct = Math.round(d / r.length * 100);
    const box = $("#figs");
    if (!box.children.length) {
      box.innerHTML = `<div><dd>0</dd><dt></dt></div><div><dd>0</dd><dt></dt></div><div><dd>0</dd><dt></dt><span class="bar"><i></i></span></div>`;
    }
    const [a, b, c] = box.children;
    a.querySelector("dt").textContent = tr("fStops");
    b.querySelector("dt").textContent = tr("fWeeks");
    c.querySelector("dt").textContent = tr("fDone");
    countUp(a.querySelector("dd"), r.length);
    countUp(b.querySelector("dd"), weeks);
    countUp(c.querySelector("dd"), pct, "%");
    c.querySelector(".bar i").style.width = pct + "%";
  }

  /* ---------- the constellation map ---------- */
  const svg = $("#mapsvg");
  const fig = $("#fig");
  let lastW = 0, anim = 0, pts = [];

  function wrap(str, max, maxLines) {
    const lines = [];
    let cur = "";
    for (const w of str.split(" ")) {
      const next = cur ? cur + " " + w : w;
      if (next.length > max && cur) { lines.push(cur); cur = w; } else cur = next;
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      const kept = lines.slice(0, maxLines);
      kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s,:&]*$/, "") + "…";
      return kept;
    }
    return lines;
  }

  function layout(W, n) {
    const rtl = lang === "ar";
    const out = [];
    if (W < 640) {
      const step = 84, top = 56, x = rtl ? W - 56 : 56;
      for (let i = 0; i < n; i++) out.push({ x, y: top + i * step });
      return { pts: out, H: top + (n - 1) * step + 64, vertical: true, dx: W - 122 };
    }
    const mx = 150, bulge = 132;
    const k = Math.max(3, Math.min(7, Math.floor((W - 2 * mx) / 170) + 1));
    const dx = (W - 2 * mx) / (k - 1), rowH = 168, top = 64;
    let s = 3;
    const jit = () => ((s = s * 16807 % 2147483647) / 2147483647 - 0.5) * 22;   // gentle constellation wobble
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / k), j = i % k;
      let fwd = r % 2 === 0;
      if (rtl) fwd = !fwd;
      const edge = j === 0 || j === k - 1;
      out.push({ x: fwd ? mx + j * dx : W - mx - j * dx, y: top + r * rowH + (edge ? 0 : jit()), row: r });
    }
    return { pts: out, H: top + (Math.ceil(n / k) - 1) * rowH + 124, vertical: false, dx, bulge };
  }

  function pathThrough(P, L, W, upto) {
    let d = `M${P[0].x.toFixed(1)},${P[0].y.toFixed(1)}`;
    for (let i = 1; i <= upto; i++) {
      const a = P[i - 1], b = P[i];
      if (L.vertical || a.row === b.row) d += ` L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
      else {
        const bx = a.x + (a.x > W / 2 ? 1 : -1) * L.bulge;
        d += ` C${bx.toFixed(1)},${a.y.toFixed(1)} ${bx.toFixed(1)},${b.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
      }
    }
    return d;
  }

  const PC = { 1: "#22d3ee", 2: "#a78bfa", 3: "#ff3d9a" };

  function drawMap(animate) {
    const W = Math.round(fig.clientWidth);
    if (!W) return;
    lastW = W;
    cancelAnimationFrame(anim);
    const route = track().route;
    const n = route.length;
    const L = layout(W, n);
    pts = L.pts;
    const H = L.H;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("height", H);
    svg.setAttribute("aria-label", `${tr("brand")}: ${nm(track())}`);

    let out = `<defs>
      <linearGradient id="gWalk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient>
      ${[1, 2, 3].map(p => `<radialGradient id="gS${p}"><stop offset="0" stop-color="${PC[p]}" stop-opacity=".55"/><stop offset="1" stop-color="${PC[p]}" stop-opacity="0"/></radialGradient>`).join("")}
      <radialGradient id="gDone"><stop offset="0" stop-color="#ffd166" stop-opacity=".75"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
      <radialGradient id="gTok"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd166"/><stop offset="1" stop-color="#ff3d9a" stop-opacity="0"/></radialGradient>
    </defs>`;

    // star dust
    let seed = 19;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const dn = Math.round(W * H / 5200);
    for (let i = 0; i < dn; i++) out += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(0.4 + rnd() * 1.1).toFixed(2)}" fill="#fff" opacity="${(0.15 + rnd() * 0.5).toFixed(2)}"/>`;

    // route
    let cur = route.findIndex(id => !done.has(id));
    const complete = cur === -1;
    if (complete) cur = n - 1;
    const full = pathThrough(pts, L, W, n - 1);
    out += `<path class="trail-glow" stroke="url(#gWalk)" d="${full}"/><path class="ahead" d="${full}"/>`;
    if (cur > 0) out += `<path class="walked" id="walked" stroke="url(#gWalk)" d="${pathThrough(pts, L, W, cur)}"/>`;

    // stars
    route.forEach((id, i) => {
      const t = T[id], p = pts[i];
      const isDone = done.has(id), isCur = i === cur && !complete;
      const name = nm(t);
      const meta = `${phaseName(t.phase)}${SEP}${t.weeks} ${tr("wk")}`;
      const X = p.x.toFixed(1), Y = p.y.toFixed(1);
      let lab;
      if (L.vertical) {
        const ax = lang === "ar" ? p.x - 34 : p.x + 34, anc = lang === "ar" ? "end" : "start";
        const lines = wrap(name, Math.max(14, Math.floor(L.dx / 8.4)), 2);
        lab = `<text class="lab" x="${ax}" y="${p.y - 3}" text-anchor="${anc}">` +
          lines.map((l, li) => `<tspan x="${ax}" dy="${li ? 18 : 0}">${esc(l)}</tspan>`).join("") + `</text>` +
          `<text class="meta" x="${ax}" y="${p.y + 16 + (lines.length - 1) * 18}" text-anchor="${anc}">${esc(meta)}</text>`;
      } else {
        const lines = wrap(name, Math.max(11, Math.floor((L.dx - 18) / 8.4)), 3);
        const y0 = p.y + 42;
        lab = `<text class="lab" x="${X}" y="${y0.toFixed(1)}" text-anchor="middle">` +
          lines.map((l, li) => `<tspan x="${X}" dy="${li ? 18 : 0}">${esc(l)}</tspan>`).join("") + `</text>` +
          `<text class="meta" x="${X}" y="${(y0 + lines.length * 18 + 1).toFixed(1)}" text-anchor="middle">${esc(meta)}</text>`;
      }
      const here = isCur ? `<text class="here" x="${X}" y="${(p.y - 34).toFixed(1)}" text-anchor="middle">${esc(tr("here"))}</text>` : "";
      out += `<g class="st p${t.phase}${isDone ? " done" : ""}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(`${tr("stop")} ${i + 1}: ${name}${isDone ? " (" + tr("legendDone") + ")" : ""}`)}">` +
        `<circle cx="${X}" cy="${Y}" r="${t.phase === 3 ? 40 : 32}" fill="url(#${isDone ? "gDone" : "gS" + t.phase})"/>` +
        `<circle class="hit" cx="${X}" cy="${Y}" r="28"/>` +
        (isCur ? `<circle class="cur" cx="${X}" cy="${Y}" r="17"/>` : "") +
        `<circle class="core" cx="${X}" cy="${Y}" r="15"/>` +
        (isDone ? `<path class="tick" d="M${(p.x - 6).toFixed(1)},${Y} l4,4.5 l8,-9.5"/>`
                : `<text class="num" x="${X}" y="${(p.y + 5).toFixed(1)}" text-anchor="middle">${i + 1}</text>`) +
        here + lab + `</g>`;
    });
    out += `<circle id="token" r="12" fill="url(#gTok)" cx="${pts[cur].x.toFixed(1)}" cy="${pts[cur].y.toFixed(1)}" pointer-events="none"/>`;
    svg.innerHTML = out;

    const walked = svg.querySelector("#walked");
    const token = svg.querySelector("#token");
    if (animate && !reduced && walked && walked.getTotalLength) {
      const len = walked.getTotalLength();
      const t0 = performance.now(), dur = Math.min(1800, 600 + len * 0.9);
      walked.style.strokeDasharray = `${len} ${len}`;
      walked.style.strokeDashoffset = String(len);
      const step = now => {
        const k = Math.min(1, (now - t0) / dur);
        const l = len * (1 - (1 - k) ** 3);
        walked.style.strokeDashoffset = String(len - l);
        const pt = walked.getPointAtLength(l);
        token.setAttribute("cx", pt.x.toFixed(1));
        token.setAttribute("cy", pt.y.toFixed(1));
        if (k < 1) anim = requestAnimationFrame(step);
        else walked.style.strokeDasharray = "";
      };
      anim = requestAnimationFrame(step);
    }
  }

  function starScreenPos(id) {
    const i = track().route.indexOf(id);
    if (i < 0 || !pts[i]) return null;
    const r = svg.getBoundingClientRect();
    const k = r.width / lastW;
    const x = r.left + pts[i].x * k, y = r.top + pts[i].y * k;
    return (y > 0 && y < innerHeight) ? { x, y } : null;
  }

  /* ---------- market ---------- */
  function renderMarket() {
    $("#marketCards").innerHTML = D.market.map(m =>
      `<article class="mk" data-tilt><h3>${esc(lang === "ar" ? m.ar : m.role)}${lang === "ar" ? `<small>${esc(m.role)}</small>` : ""}</h3>` +
      `<div class="lbl">${esc(tr("must"))}</div><div class="pills">${m.must.map(x => `<span class="pill must">${esc(x)}</span>`).join("")}</div>` +
      `<div class="lbl">${esc(tr("plus"))}</div><div class="pills">${m.plus.map(x => `<span class="pill plus">${esc(x)}</span>`).join("")}</div>` +
      `<p>${esc(lang === "ar" ? m.arn : m.en)}</p></article>`
    ).join("");
  }

  /* ---------- curriculum ---------- */
  const activeFilter = () => !!(filt.q || filt.ar || filt.free || filt.fresh || filt.kind);

  function matcher(t) {
    const words = filt.q.toLowerCase().split(/\s+/).filter(Boolean);
    return r => {
      const f = flags(r);
      if (filt.ar && !f.includes("ar")) return false;
      if (filt.free && f.includes("p")) return false;
      if (filt.fresh && !f.includes("n")) return false;
      if (filt.kind && r[0] !== filt.kind) return false;
      if (!words.length) return true;
      const hay = [r[1], t.en, t.ar, t.den, KIND[r[0]].join(" "), f.includes("ar") ? "arabic عربي" : "", f.includes("n") ? "new 2026 جديد" : ""].join(" ").toLowerCase();
      return words.every(w => hay.includes(w));
    };
  }

  function resList(rs) {
    return `<ul class="res">` + rs.map(r => {
      const f = flags(r);
      return `<li><a href="${esc(r[2])}" target="_blank" rel="noopener" dir="auto">${esc(r[1])}</a><span class="tags">` +
        `<span class="k">${esc(KIND[r[0]][lang === "ar" ? 1 : 0])}</span>` +
        (f.includes("ar") ? `<span class="tag t-ar">عربي</span>` : "") +
        (f.includes("p") ? `<span class="tag t-p">${esc(tr("tagPaid"))}</span>` : "") +
        (f.includes("n") ? `<span class="tag t-n">${esc(tr("tagNew"))}</span>` : "") +
        `</span></li>`;
    }).join("") + `</ul>`;
  }

  function renderLearn() {
    const mine = new Set(track().route);
    const act = activeFilter();
    let shown = 0, total = 0, html = "";
    for (const ph of D.phases) {
      const items = D.topics.filter(t => t.phase === ph.id && (!filt.mine || mine.has(t.id)));
      let block = "", wk = 0;
      for (const t of items) {
        total += t.res.length;
        const vis = t.res.filter(matcher(t));
        shown += vis.length;
        if (act && !vis.length) continue;
        wk += t.weeks;
        const isDone = done.has(t.id);
        const open = act || openSet.has(t.id);
        block += `<details class="topic${isDone ? " done" : ""}${mine.has(t.id) ? " mine" : ""}" data-topic="${t.id}"${open ? " open" : ""}>` +
          `<summary><span class="ck" aria-hidden="true"></span><span class="tn">${esc(nm(t))}</span>` +
          `<span class="tm">${vis.length} ${esc(tr("res"))}${SEP}${t.weeks} ${esc(tr("wk"))}</span></summary>` +
          `<div class="tb"><p>${esc(desc(t))}</p><p class="build"><b>${esc(tr("build"))}:</b> ${esc(bld(t))}</p>` +
          resList(vis) +
          `<button type="button" class="btn${isDone ? " on" : ""}" data-done="${t.id}" aria-pressed="${isDone}">${esc(isDone ? tr("isDone") : tr("markDone"))}</button></div></details>`;
      }
      if (block) html += `<section class="phase ph${ph.id}"><h3>${esc(phaseName(ph.id))}<small>≈${wk} ${esc(tr("weeks"))}</small></h3><div class="topics">${block}</div></section>`;
    }
    $("#phases").innerHTML = html || `<p class="empty">${esc(tr("none"))}</p>`;
    $("#count").textContent = tr("showing").replace("{n}", shown).replace("{m}", total);
  }

  function renderKit() {
    $("#cards").innerHTML = D.kit.map(c =>
      `<article class="card"><h3>${esc(nm(c))}</h3><p>${esc(lang === "ar" ? c.dar : c.den)}</p>${resList(c.res)}</article>`
    ).join("");
  }

  /* ---------- station dialog ---------- */
  const dlg = $("#dlg");
  let dlgId = null;

  function openStation(id) {
    const t = T[id];
    if (!t) return;
    dlgId = id;
    const route = track().route;
    const i = route.indexOf(id);
    const ph = $("#dlg-ph");
    ph.textContent = [i >= 0 ? `${tr("stop")} ${i + 1} ${tr("of")} ${route.length}` : "", phaseName(t.phase), `${t.weeks} ${tr("wk")}`].filter(Boolean).join(SEP);
    ph.className = `pchip ph${t.phase}`;
    $("#dlg-t").textContent = nm(t);
    $("#dlg-d").textContent = desc(t);
    $("#dlg-b").innerHTML = `<b>${esc(tr("build"))}:</b> ${esc(bld(t))}`;
    $("#dlg-r").innerHTML = resList(t.res);
    const isDone = done.has(id);
    const db = $("#dlg-done");
    db.textContent = isDone ? tr("isDone") : tr("markDone");
    db.classList.toggle("on", isDone);
    db.setAttribute("aria-pressed", String(isDone));
    const back = lang === "ar" ? "→" : "←", fwd = lang === "ar" ? "←" : "→";
    const pv = $("#dlg-prev"), nx = $("#dlg-next");
    pv.textContent = `${back} ${tr("prev")}`;
    nx.textContent = `${tr("next")} ${fwd}`;
    pv.disabled = i <= 0;
    nx.disabled = i < 0 || i >= route.length - 1;
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    $(".dlg-in").scrollTop = 0;
  }

  function toggleDone(id, srcEl) {
    const wasDone = done.has(id);
    if (wasDone) done.delete(id); else done.add(id);
    saveDone();
    renderFigs();
    drawMap(false);
    renderLearn();
    if (dlg.open && dlgId) openStation(dlgId);
    if (!wasDone) {
      let pos = dlg.open ? null : starScreenPos(id);
      if (!pos && srcEl && srcEl.isConnected) { const r = srcEl.getBoundingClientRect(); pos = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
      if (pos) COS.burst(pos.x, pos.y, [255, 209, 102]);
    }
  }

  /* ---------- events ---------- */
  $("#lang").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    store.set("lang", lang);
    renderAll(false);
  });

  $("#tracks").addEventListener("click", e => {
    const b = e.target.closest("[data-track]");
    if (!b || b.dataset.track === trackId) return;
    const r = b.getBoundingClientRect();
    trackId = b.dataset.track;
    store.set("track", trackId);
    renderTracks();
    renderFigs();
    drawMap(true);
    renderLearn();
    COS.burst(r.left + r.width / 2, r.top + r.height / 2);
  });

  svg.addEventListener("click", e => {
    const g = e.target.closest(".st");
    if (g) openStation(g.dataset.id);
  });
  svg.addEventListener("keydown", e => {
    const g = e.target.closest(".st");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openStation(g.dataset.id); }
  });

  $("#dlg-x").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => {
    const g = dlgId && svg.querySelector(`.st[data-id="${dlgId}"]`);
    if (g) g.focus({ preventScroll: true });
  });
  $("#dlg-done").addEventListener("click", e => dlgId && toggleDone(dlgId, e.currentTarget));
  const stepTo = d => {
    const r = track().route, i = r.indexOf(dlgId) + d;
    if (i >= 0 && i < r.length) openStation(r[i]);
  };
  $("#dlg-prev").addEventListener("click", () => stepTo(-1));
  $("#dlg-next").addEventListener("click", () => stepTo(1));
  dlg.addEventListener("keydown", e => {
    if (e.target.closest("a,input")) return;
    const ahead = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    const behind = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === ahead) stepTo(1);
    if (e.key === behind) stepTo(-1);
  });

  let resetArmed = 0;
  $("#reset").addEventListener("click", e => {
    const b = e.currentTarget;
    if (!resetArmed) {
      b.textContent = tr("resetSure");
      b.classList.add("warn");
      resetArmed = setTimeout(() => { resetArmed = 0; b.textContent = tr("reset"); b.classList.remove("warn"); }, 3500);
      return;
    }
    clearTimeout(resetArmed);
    resetArmed = 0;
    b.textContent = tr("reset");
    b.classList.remove("warn");
    done.clear();
    saveDone();
    renderFigs();
    drawMap(true);
    renderLearn();
  });

  $("#phases").addEventListener("click", e => {
    const b = e.target.closest("[data-done]");
    if (b) {
      const r = b.getBoundingClientRect();
      const was = done.has(b.dataset.done);
      toggleDone(b.dataset.done, null);
      if (!was) COS.burst(r.left + r.width / 2, r.top + r.height / 2, [255, 209, 102]);
    }
  });
  $("#phases").addEventListener("toggle", e => {
    const d = e.target;
    if (!d.dataset || !d.dataset.topic || activeFilter()) return;
    if (d.open) openSet.add(d.dataset.topic); else openSet.delete(d.dataset.topic);
  }, true);

  let qTimer = 0;
  $("#q").addEventListener("input", e => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { filt.q = e.target.value.trim(); renderLearn(); }, 120);
  });
  $("#kind").addEventListener("change", e => { filt.kind = e.target.value; renderLearn(); });
  [["#f-ar", "ar"], ["#f-free", "free"], ["#f-new", "fresh"], ["#f-mine", "mine"]].forEach(([sel, key]) => {
    $(sel).addEventListener("change", e => { filt[key] = e.target.checked; renderLearn(); });
  });

  const ro = new ResizeObserver(() => {
    if (Math.round(fig.clientWidth) !== lastW) drawMap(false);
  });
  ro.observe(fig);

  // draw the route in when the map first scrolls into view
  let mapSeen = false;
  const mapIO = "IntersectionObserver" in window ? new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting) && !mapSeen) { mapSeen = true; drawMap(true); mapIO.disconnect(); }
  }, { threshold: 0.2 }) : null;
  if (mapIO) mapIO.observe(fig);

  function renderAll(animate) {
    renderText();
    renderHero();
    renderTracks();
    renderFigs();
    drawMap(animate);
    renderMarket();
    renderLearn();
    renderKit();
    if (dlg.open && dlgId) openStation(dlgId);
  }

  renderAll(false);
}
