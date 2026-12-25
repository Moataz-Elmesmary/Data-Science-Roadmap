/* Page logic: routes, progress, job posts and library. Content lives in data.js, job posts in market.js, the 3D scene in space.js. No build step. */
{
  const D = window.ROADMAP, M = window.MARKET;
  const T = Object.fromEntries(D.topics.map(t => [t.id, t]));
  const $ = s => document.querySelector(s);
  const KIND = { v: ["Video", "فيديو"], c: ["Course", "كورس"], b: ["Book", "كتاب"], a: ["Article", "مقال"], x: ["Practice", "تمرين"], t: ["Tool", "أداة"] };

  const S = {
    en: {
      skip: "Skip to the roadmap", name: "Moataz Elmesmary", navJourney: "Roadmap", navCheck: "Job posts", navLib: "Resources", lang: "عربي", langAria: "التبديل إلى العربية",
      h1a: "Data Science", h1b: "Roadmap 2026",
      lede: "From zero to your first data job. Six career routes, the best free resources in English and Arabic, and real job posts for work in Egypt, company by company.",
      start: "Start the journey", cont: "Continue: {t}", quizCta: "Help me choose a route", by: "Curated by",
      wk: n => n + (n === 1 ? " week" : " weeks"), mo: n => `about ${n} months`, ph: ["", "Foundations", "Core", "Advanced"], stop: "Stop {i} of {n}",
      first: "Start with this", build: "Project", more: "Other resources ({n})", mark: "I finished this", marked: "Finished. Undo", prev: "Previous stop", next: "Next stop",
      prog: "<b>{d}</b> of {n} finished", hours: "Hours a week", finish: "Finish around <b>{m}</b>", allDone: "Route complete", reset: "Reset progress", sure: "Reset everything?",
      toast: "{t} finished", undo: "Undo", tRoute: "You finished the whole route",
      checkT: "Every company asks for something different", checkL: "These are {p} real job posts from {c} companies hiring in Egypt, read in full from their own hiring pages and dated {a} to {b}. Tick what you know and see where you stand with each one.",
      named: "What the posts name", namedL: "{n} posts from {c} companies. The number is how many companies name each tool, whether required, a plus or one option of several.", of: "{k} of {n}", cos: (k, n) => `${k} of ${n} companies`, fewer: "Named by fewer companies", names: "You know {k} of the {n} tools it names", noTools: "Names no specific tool", yrs: "{y} years", noYrs: "Years not stated",
      remote: "Remote", rec: "Recruiter", anon: "Company not named", open: "Open the post", all: "Show all {n} posts", less: "Show fewer", go: "Open this route",
      limit: "What this sample is not: LinkedIn, Wuzzuf and Bayt block automated reading, so their posts are missing, along with most banks and telecoms. Senior roles are over-represented. Use it to see the range, then read the posts for the company you want.",
      libT: "Every resource, one place", libL: "{r} resources across {t} topics, plus projects, competitions, interview prep and CV help.", search: "Search", ph_q: "Search: Spark, DAX, interview…",
      fAr: "Arabic", fFree: "Free only", fNew: "New in 2026", topic: "Topic", kit: "Career kit", none: "Nothing matches. Remove a filter or try another word.",
      paid: "Paid", fresh: "New", ar: "Arabic", aBy: "The person behind this roadmap",
      aTxt: "The roadmap is free and open source under the MIT licence. If it helped you, star it so it reaches someone else who is just starting.",
      star: "Star on GitHub", video: "Roadmap video", suggest: "Suggest a resource", close: "Close",
      quiz: [
        ["What sounds most like you?", ["Turning numbers into decisions for a business", "Building systems that move and store data", "Maths, patterns and predictions", "Building products powered by AI"]],
        ["How do you feel about writing code?", ["As little as possible", "Happy to learn it", "I love it"]],
        ["How soon do you want to be applying?", ["In about half a year", "I can give it a year"]]
      ],
      fit: "Your best fit: {t}", second: "Close second: {t}", take: "Take this route", again: "Start over"
    },
    ar: {
      skip: "انتقل للخارطة", name: "معتز المسماري", navJourney: "الخارطة", navCheck: "إعلانات الشغل", navLib: "المصادر", lang: "English", langAria: "Switch to English",
      h1a: "خارطة طريق", h1b: "علم البيانات 2026",
      lede: "من الصفر لحد أول شغلانة في الداتا. ستة مسارات وظيفية، وأحسن المصادر المجانية بالعربي والإنجليزي، وإعلانات شغل حقيقية في مصر، شركة شركة.",
      start: "ابدأ الرحلة", cont: "كمّل: {t}", quizCta: "ساعدني أختار مسار", by: "إعداد",
      wk: n => n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعين" : n <= 10 ? n + " أسابيع" : n + " أسبوع", mo: n => `حوالي ${n} ${n <= 10 ? "شهور" : "شهر"}`, ph: ["", "الأساسيات", "المتوسط", "المتقدم"], stop: "المحطة {i} من {n}",
      first: "ابدأ بده", build: "المشروع", more: "مصادر تانية ({n})", mark: "خلصت المحطة دي", marked: "خلصتها. تراجع", prev: "المحطة السابقة", next: "المحطة التالية",
      prog: "خلصت <b>{d}</b> من {n}", hours: "ساعات في الأسبوع", finish: "هتخلص تقريبًا في <b>{m}</b>", allDone: "خلصت المسار", reset: "امسح التقدم", sure: "تمسح كل حاجة؟",
      toast: "خلصت {t}", undo: "تراجع", tRoute: "خلصت المسار كله",
      checkT: "كل شركة بتطلب حاجة مختلفة", checkL: "دول {p} إعلان شغل حقيقي من {c} شركة بتوظف في مصر، مقريين بالكامل من صفحات التوظيف بتاعتهم، بتاريخ {a} لحد {b}. علّم على اللي بتعرفه وشوف موقفك مع كل شركة.",
      named: "الإعلانات ذاكرة إيه", namedL: "{n} إعلان من {c} شركة. الرقم هو عدد الشركات اللي ذكرت الأداة، سواء مطلوبة أو ميزة إضافية أو اختيار من كذا أداة.", of: "{k} من {n}", cos: (k, n) => `${k} من ${n} ${n <= 10 ? "شركات" : "شركة"}`, fewer: "ذكرتها شركات أقل", names: "بتعرف {k} من {n} أداة مذكورة", noTools: "مش ذاكر أداة بعينها", yrs: "خبرة {y} سنين", noYrs: "سنين الخبرة مش مكتوبة",
      remote: "ريموت", rec: "شركة توظيف", anon: "شركة من غير اسم", open: "افتح الإعلان", all: "اعرض كل الـ {n} إعلان", less: "اعرض أقل", go: "افتح المسار ده",
      limit: "حدود العينة: LinkedIn و Wuzzuf و Bayt بيمنعوا القراءة الآلية، فإعلاناتهم مش هنا، ومعاهم أغلب البنوك وشركات الاتصالات. والوظايف السينيور واخدة مساحة أكبر من حجمها. استخدمها عشان تشوف التنوع، وبعدين اقرا إعلانات الشركة اللي عايزها.",
      libT: "كل المصادر في مكان واحد", libL: "{r} مصدر في {t} موضوع، ومعاهم مشاريع ومسابقات وتحضير للانترفيو والسي في.", search: "ابحث", ph_q: "ابحث: Spark، DAX، انترفيو…",
      fAr: "عربي", fFree: "المجاني بس", fNew: "جديد في 2026", topic: "الموضوع", kit: "عدّة الشغل", none: "مفيش نتايج. شيل فلتر أو جرّب كلمة تانية.",
      paid: "مدفوع", fresh: "جديد", ar: "عربي", aBy: "صاحب الخارطة",
      aTxt: "الخارطة مجانية ومفتوحة المصدر برخصة MIT. لو فادتك، اعملها Star عشان توصل لحد تاني لسه بيبدأ.",
      star: "Star على GitHub", video: "فيديو شرح الخارطة", suggest: "اقترح مصدر", close: "إغلاق",
      quiz: [
        ["إيه أقرب حاجة ليك؟", ["أحوّل الأرقام لقرارات تفيد الشغل", "أبني أنظمة بتنقل الداتا وتخزنها", "رياضيات وأنماط وتوقعات", "أبني منتجات شغالة بالـ AI"]],
        ["علاقتك بالكود إيه؟", ["أقل كود ممكن", "معنديش مانع أتعلمه", "بحبه"]],
        ["عايز تبدأ تقدّم على شغل إمتى؟", ["بعد حوالي نص سنة", "أقدر أديها سنة"]]
      ],
      fit: "أنسب مسار ليك: {t}", second: "وقريب منه: {t}", take: "اختار المسار ده", again: "من الأول"
    }
  };
  // points each quiz answer gives to a route
  const PTS = [
    [{ da: 3, bi: 2.5 }, { de: 3, bi: 1 }, { ds: 3, mle: 2 }, { aie: 3, mle: 2 }],
    [{ da: 1.5, bi: 2 }, { ds: 1, da: 1, bi: .5, de: .5 }, { de: 1.5, mle: 1.5, aie: 1.5, ds: .5 }],
    [{ da: 1.5, bi: 1, de: .5 }, { ds: 1, mle: 1, aie: 1, de: .5 }]
  ];
  const ROLES = [["da", "da"], ["bi", "bi"], ["de", "de"], ["ds", "ds"], ["ai", "aie"]];   // role in market.js -> route in data.js

  const store = {
    get(k, d) { try { const v = localStorage.getItem("dsr26." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("dsr26." + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  if (!S[lang]) lang = "en";
  let trackId = store.get("track", "ds");
  if (!D.tracks.some(t => t.id === trackId)) trackId = "ds";
  const done = new Set(store.get("done", []).filter(id => T[id]));
  const known = new Set(store.get("skills", []));
  let hours = store.get("hours", 10);
  let cur = 0, libId = "python";
  const filt = { q: "", ar: false, free: false, fresh: false };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tr = (k, v) => { let s = S[lang][k]; for (const x in v || {}) s = s.replace(`{${x}}`, v[x]); return s; };
  const ar = () => lang === "ar";
  const nm = o => ar() ? o.ar : o.en, desc = o => ar() ? o.dar : o.den;
  const track = id => D.tracks.find(t => t.id === (id || trackId));
  const has = (r, f) => (r[3] || "").split(" ").includes(f);
  const weeksOf = t => t.route.reduce((s, id) => s + T[id].weeks, 0);
  const firstOpen = () => { const i = track().route.findIndex(id => !done.has(id)); return i < 0 ? track().route.length - 1 : i; };
  const ICON = { out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>' };

  const kindOf = r => esc(KIND[r[0]][ar() ? 1 : 0]);
  const list = rs => `<ol class="res">${rs.map(r => `<li><a href="${esc(r[2])}" target="_blank" rel="noopener"><b dir="auto">${esc(r[1])}</b><span>${[kindOf(r), has(r, "ar") && esc(tr("ar")), has(r, "p") && `<i class="pd">${esc(tr("paid"))}</i>`, has(r, "n") && `<i>${esc(tr("fresh"))}</i>`].filter(Boolean).join(ar() ? "، " : ", ")}</span></a></li>`).join("")}</ol>`;
  // one clear starting point: free, and in the reader's language when there is one
  const starter = t => (ar() && t.res.find(r => has(r, "ar") && !has(r, "p"))) || t.res.find(r => !has(r, "p") && !has(r, "ar")) || t.res[0];

  /* ---------- text ---------- */
  function text() {
    const root = document.documentElement;
    root.lang = lang; root.dir = ar() ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = tr(e.dataset.i18n); });
    $("#lang").textContent = tr("lang"); $("#lang").setAttribute("aria-label", tr("langAria"));
    $("#q").placeholder = tr("ph_q");
    const all = [...D.topics, ...D.kit].reduce((s, t) => s + t.res.length, 0);
    $("#libL").textContent = tr("libL", { r: all, t: D.topics.length });
    $("#prev").innerHTML = ICON.prev; $("#next").innerHTML = ICON.next;
    $("#prev").setAttribute("aria-label", tr("prev")); $("#next").setAttribute("aria-label", tr("next"));
    $("#hours").querySelectorAll("label").forEach(l => l.remove());
    $("#hours").insertAdjacentHTML("beforeend", [5, 10, 15, 20].map(h => `<label><input type="radio" name="hours" id="h${h}" value="${h}"${h === hours ? " checked" : ""}><span>${h}</span></label>`).join(""));
  }

  /* ---------- road ---------- */
  function routes() {
    $("#routes").innerHTML = D.tracks.map(t => `<button type="button" data-t="${t.id}" aria-pressed="${t.id === trackId}">${esc(nm(t))}<small>${tr("mo")(Math.round(weeksOf(t) / 4.33))}</small></button>`).join("");
  }
  function rail() {
    const r = track().route;
    $("#rail").innerHTML = r.map((id, i) => `<li class="${i && done.has(r[i - 1]) ? "lit" : ""}"><button type="button" data-i="${i}" class="${done.has(id) ? "ok" : ""}"${i === cur ? ' aria-current="step"' : ""} title="${esc(nm(T[id]))}" aria-label="${esc(tr("stop", { i: i + 1, n: r.length }) + ": " + nm(T[id]))}"><i>${done.has(id) ? "✓" : i + 1}</i></button></li>`).join("");
    const b = $("#rail [aria-current]"), box = $("#rail");
    if (b) box.scrollLeft += b.getBoundingClientRect().left - box.getBoundingClientRect().left - box.clientWidth / 2 + 22;
    const d = r.filter(id => done.has(id)).length, left = r.reduce((s, id) => s + (done.has(id) ? 0 : T[id].weeks), 0) * 10 / hours;
    $("#prog").innerHTML = tr("prog", { d, n: r.length });
    const when = new Date(); when.setDate(when.getDate() + Math.round(left * 7));
    $("#finish").innerHTML = left ? tr("finish", { m: new Intl.DateTimeFormat(ar() ? "ar-EG-u-nu-latn" : "en", { month: "long", year: "numeric" }).format(when) }) : `<b>${tr("allDone")}</b>`;
    const next = T[r[firstOpen()]];
    $("#start").textContent = d && left ? tr("cont", { t: nm(next) }) : tr("start");
  }
  function panel(fresh) {
    const r = track().route, t = T[r[cur]], f = starter(t), rest = t.res.filter(x => x !== f), ok = done.has(t.id);
    $("#pMeta").textContent = [tr("stop", { i: cur + 1, n: r.length }), tr("ph")[t.phase], tr("wk")(t.weeks)].join(ar() ? "، " : ", ");
    $("#pName").textContent = nm(t); $("#pDesc").textContent = desc(t); $("#pBuild").textContent = ar() ? t.bar : t.ben;
    const a = $("#pFirst"); a.href = f[2]; a.innerHTML = `<small>${esc(tr("first"))} (${kindOf(f)})</small><b dir="auto">${esc(f[1])}</b>${ICON.out}`;
    $("#pMoreT").textContent = tr("more", { n: rest.length }); $("#pMore").innerHTML = list(rest);
    const b = $("#done"); b.textContent = tr(ok ? "marked" : "mark"); b.classList.toggle("on", ok);
    $("#prev").disabled = cur === 0; $("#next").disabled = cur === r.length - 1;
    if (fresh) { const p = $("#panelIn"); p.scrollTop = 0; [...p.children].forEach(c => { c.style.animation = "none"; c.offsetWidth; c.style.animation = ""; }); }
  }
  let auto = 0;
  function go(i, keep) {
    clearTimeout(auto);
    const n = track().route.length; i = Math.max(0, Math.min(n - 1, i));
    const moved = i !== cur; cur = i;
    rail(); panel(moved);
    if (window.SPACE && !keep) SPACE.go(cur);
  }
  function sendRoute() {
    if (!window.SPACE) return;
    SPACE.mirror(ar());
    SPACE.setRoute(track().route.map(id => ({ id, n: D.topics.indexOf(T[id]), phase: T[id].phase, done: done.has(id) })), cur);
    $("#labels").innerHTML = track().route.map((id, i) => `<button type="button" tabindex="-1" data-i="${i}">${esc(nm(T[id]))}</button>`).join("");
    layout();
  }
  function setTrack(id, i) {
    clearTimeout(auto);
    const change = id !== trackId; trackId = id; store.set("track", id);
    cur = i == null ? firstOpen() : i;
    routes(); rail(); panel(true); library();
    if (change) { role = roleOf(id); allPosts = false; market(); }
    const on = $("#routes [aria-pressed=true]"), box = $("#routes");
    box.scrollTo({ left: box.scrollLeft + on.getBoundingClientRect().left - box.getBoundingClientRect().left - 20 });
    if (change) sendRoute(); else if (window.SPACE) SPACE.go(cur);
  }
  function setDone(id, v) {
    if (v) done.add(id); else done.delete(id);
    store.set("done", [...done]);
    const i = track().route.indexOf(id);
    if (window.SPACE && i >= 0) SPACE.setDone(i, v, v);
    rail(); panel(false); market(); library();
  }
  function toast(msg, undo) {
    const t = $("#toast"); t.textContent = msg;
    if (undo) { const b = document.createElement("button"); b.type = "button"; b.textContent = tr("undo"); b.onclick = () => { t.classList.remove("show"); undo(); }; t.append(b); }
    t.classList.add("show"); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove("show"), 6000);
  }

  /* ---------- job posts ---------- */
  // finishing a topic counts as knowing its tools
  const knows = i => { const [n, t] = M.tools[i]; return known.has(n) || (done.has(t) && !known.has("-" + n)); };
  const roleOf = id => id === "mle" ? "ai" : (ROLES.find(r => r[1] === id) || ROLES[2])[0];
  let role = roleOf(trackId), allPosts = false;
  const companies = ps => new Set(ps.map(p => p.c)).size;
  const when = d => new Intl.DateTimeFormat(ar() ? "ar-EG-u-nu-latn" : "en-GB", { month: "long", year: "numeric" }).format(new Date(d + "T12:00"));
  function counts(ps) {
    const by = new Map();
    ps.forEach(p => p.k.forEach(i => by.set(i, (by.get(i) || new Set()).add(p.c))));
    return [...by].map(([i, c]) => [i, c.size]).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  }
  function noteOf(r) {
    const ps = M.posts.filter(p => p.r === r), n = companies(ps), cs = new Map(counts(ps).map(([i, k]) => [M.tools[i][0], k]));
    return M.notes[r][lang].replace(/\{(.+?)\}/g, (_, k) => k === "n" ? n : S[lang].cos(cs.get(k) || 0, n));
  }
  function market() {
    const ds = M.posts.map(p => p.d).sort();
    $("#checkL").textContent = tr("checkL", { p: M.posts.length, c: companies(M.posts), a: when(ds[0]), b: when(ds[ds.length - 1]) });
    $("#jobs").innerHTML = ROLES.map(([r, t]) => `<button type="button" data-r="${r}" aria-pressed="${r === role}">${esc(r === "ai" ? "AI / ML" : nm(track(t)))}</button>`).join("");
    skills(); roles();
  }
  function skills() {
    const ps = M.posts.filter(p => p.r === role), n = companies(ps), cs = counts(ps);
    const row = ([i, k], small) => `<label class="${small ? "one" : "tool"}"${small ? "" : ` style="--w:${k / n * 100}%"`}><input type="checkbox" data-s="${i}"${knows(i) ? " checked" : ""}><span><bdi>${esc(M.tools[i][0])}</bdi><b>${small ? k : esc(tr("of", { k, n }))}</b></span></label>`;
    const min = Math.max(2, Math.ceil(n * .3)), few = cs.filter(c => c[1] < min);   // widely named tools get a bar, the rest a small tag
    $("#skills").innerHTML = `<h3>${esc(tr("named"))}</h3><p>${esc(tr("namedL", { n: ps.length, c: n }))}</p>${cs.filter(c => c[1] >= min).map(c => row(c)).join("")}${few.length ? `<h4>${esc(tr("fewer"))}</h4><div class="ones">${few.map(c => row(c, true)).join("")}</div>` : ""}`;
  }
  function roles() {
    const ps = M.posts.filter(p => p.r === role).map(p => ({ p, y: p.k.filter(knows).length }));
    if (ps.some(x => x.y)) ps.sort((a, b) => b.y / (b.p.k.length || 1) - a.y / (a.p.k.length || 1));
    const card = ({ p, y }) => `<li><div class="ro"><h3><bdi>${esc(p.c || tr("anon"))}</bdi></h3><span>${esc(when(p.d))}</span></div>
      <p class="ti"><bdi>${esc(p.t)}</bdi></p>
      <p class="me">${[p.y ? tr("yrs", { y: `\u2066${p.y}\u2069` }) : tr("noYrs"), p.remote && tr("remote"), p.rec && tr("rec")].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</p>
      <div class="ks">${[...p.k].sort((a, b) => knows(b) - knows(a)).map(i => `<bdi${knows(i) ? ' class="y"' : ""}>${esc(M.tools[i][0])}</bdi>`).join("")}</div>
      <div class="fo"><b>${esc(p.k.length ? tr("names", { k: y, n: p.k.length }) : tr("noTools"))}</b><a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(tr("open"))}</a></div></li>`;
    $("#note").textContent = noteOf(role);
    $("#roles").innerHTML = (allPosts ? ps : ps.slice(0, 5)).map(card).join("");
    $("#morePosts").hidden = ps.length <= 5; $("#morePosts").textContent = tr(allPosts ? "less" : "all", { n: ps.length });
  }

  /* ---------- library ---------- */
  function library() {
    const sets = [...D.phases.map(p => [tr("ph")[p.id], D.topics.filter(t => t.phase === p.id)]), [tr("kit"), D.kit]];
    const item = t => `<button type="button" data-l="${t.id}" class="${done.has(t.id) ? "ok" : ""}"${t.id === libId ? ' aria-current="true"' : ""}>${esc(nm(t))}</button>`;
    $("#index").innerHTML = sets.map(([h, ts]) => `<h3>${esc(h)}</h3>${ts.map(item).join("")}`).join("");
    $("#topicSel").innerHTML = sets.map(([h, ts]) => `<optgroup label="${esc(h)}">${ts.map(t => `<option value="${t.id}"${t.id === libId ? " selected" : ""}>${esc(nm(t))}</option>`).join("")}</optgroup>`).join("");
    shelf();
  }
  function shelf() {
    const words = filt.q.toLowerCase().split(/\s+/).filter(Boolean), active = words.length || filt.ar || filt.free || filt.fresh, wide = words.length > 0;
    const ok = t => r => !(filt.ar && !has(r, "ar")) && !(filt.free && has(r, "p")) && !(filt.fresh && !has(r, "n")) && words.every(w => `${r[1]} ${t.en} ${t.ar} ${KIND[r[0]].join(" ")}`.toLowerCase().includes(w));
    const all = [...D.topics, ...D.kit], src = active && (wide || !all.find(t => t.id === libId).res.some(ok(all.find(t => t.id === libId)))) ? all : all.filter(t => t.id === libId);
    const hits = src.map(t => [t, t.res.filter(ok(t))]).filter(x => x[1].length);
    $("#library").classList.toggle("many", hits.length > 1);
    $("#shelf").innerHTML = hits.map(([t, rs]) => `<section class="shelf"><header><h3>${esc(nm(t))}</h3>${T[t.id] ? `<button type="button" class="btn${done.has(t.id) ? " main on" : ""}" data-d="${t.id}">${esc(tr(done.has(t.id) ? "marked" : "mark"))}</button>` : ""}</header>${hits.length > 1 ? "" : `<p>${esc(desc(t))}</p>`}${list(rs)}</section>`).join("") || `<p class="none">${esc(tr("none"))}</p>`;
  }

  /* ---------- quiz ---------- */
  let ans = [];
  function quiz() {
    const q = S[lang].quiz, box = $("#qz"), i = ans.length;
    const head = `<button type="button" class="x" data-x aria-label="${esc(tr("close"))}">×</button><div class="bar"><i style="width:${i / q.length * 100}%"></i></div>`;
    if (i < q.length) box.innerHTML = `${head}<h2 id="qzT">${esc(q[i][0])}</h2>${q[i][1].map((o, k) => `<button type="button" class="opt" data-o="${k}">${esc(o)}</button>`).join("")}`;
    else {
      const sc = {}; ans.forEach((a, k) => { for (const t in PTS[k][a]) sc[t] = (sc[t] || 0) + PTS[k][a][t]; });
      const [a, b] = Object.keys(sc).sort((x, y) => sc[y] - sc[x]).map(track);
      box.innerHTML = `${head}<h2 id="qzT">${esc(tr("fit", { t: nm(a) }))}</h2><p>${esc(noteOf(roleOf(a.id)))}</p><p>${esc(tr("second", { t: nm(b) }))}</p><div class="ctas"><button type="button" class="btn main" data-take="${a.id}">${esc(tr("take"))}</button><button type="button" class="btn" data-again>${esc(tr("again"))}</button></div>`;
    }
    const f = box.querySelector(".opt,.btn"); if (f) f.focus();
  }

  /* ---------- events ---------- */
  const near = s => { const e = $(s); e.scrollIntoView(); };
  $("#lang").onclick = () => { lang = ar() ? "en" : "ar"; store.set("lang", lang); render(); };
  $("#routes").onclick = e => { const b = e.target.closest("[data-t]"); if (b) setTrack(b.dataset.t); };
  $("#rail").onclick = e => { const b = e.target.closest("[data-i]"); if (b) { go(+b.dataset.i); $("#rail [aria-current]").focus({ preventScroll: true }); } };
  $("#labels").onclick = e => { const b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); };
  $("#prev").onclick = () => go(cur - 1); $("#next").onclick = () => go(cur + 1);
  $("#start").addEventListener("click", () => go(firstOpen()));
  $("#done").onclick = () => {
    const r = track().route, id = r[cur], v = !done.has(id), at = cur;
    clearTimeout(auto); setDone(id, v);
    if (!v) return;
    const all = r.every(x => done.has(x));
    toast(all ? tr("tRoute") : tr("toast", { t: nm(T[id]) }), () => { clearTimeout(auto); setDone(id, false); if (track().route[at] === id) go(at); });
    // let the supernova play, then travel to the next unfinished stop
    if (!all) auto = setTimeout(() => { let k = r.findIndex((x, i) => i > at && !done.has(x)); if (k < 0) k = firstOpen(); go(k); }, 2300);
  };
  $("#hours").onchange = e => { hours = +e.target.value; store.set("hours", hours); rail(); };
  let armed = 0;
  $("#reset").onclick = e => {
    const b = e.currentTarget;
    if (!armed) { b.textContent = tr("sure"); armed = setTimeout(() => { armed = 0; b.textContent = tr("reset"); }, 3500); return; }
    clearTimeout(armed); armed = 0; b.textContent = tr("reset"); done.clear(); store.set("done", []); cur = 0; rail(); panel(true); market(); library(); sendRoute();
  };
  $("#journey").addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key) || e.target.closest("input,select")) return;
    e.preventDefault(); go(cur + ((e.key === "ArrowRight") !== ar() ? 1 : -1));
    const f = $("#rail [aria-current]"); if (document.activeElement.closest("#rail") || document.activeElement === document.body) f.focus({ preventScroll: true });
  });
  $("#skills").onchange = e => {
    const [n, t] = M.tools[+e.target.dataset.s], v = e.target.checked;
    known.delete(n); known.delete("-" + n);
    if (v) known.add(n); else if (done.has(t)) known.add("-" + n);
    store.set("skills", [...known]); roles();
  };
  $("#jobs").onclick = e => { const b = e.target.closest("[data-r]"); if (!b) return; role = b.dataset.r; allPosts = false; market(); $(`#jobs [data-r="${role}"]`).focus({ preventScroll: true }); };
  $("#morePosts").onclick = () => { allPosts = !allPosts; roles(); if (!allPosts) $("#note").scrollIntoView({ block: "center" }); };
  $("#goRoute").onclick = () => { setTrack(ROLES.find(r => r[0] === role)[1]); near("#journey"); };
  const openLib = id => { libId = id; filt.q = $("#q").value = ""; library(); };
  $("#index").onclick = e => { const b = e.target.closest("[data-l]"); if (b) { openLib(b.dataset.l); $("#index [aria-current]").focus({ preventScroll: true }); if ($("#shelf").getBoundingClientRect().top < 0) near("#library .split"); } };
  $("#topicSel").onchange = e => openLib(e.target.value);
  $("#shelf").onclick = e => { const b = e.target.closest("[data-d]"); if (b) { const id = b.dataset.d; setDone(id, !done.has(id)); $(`#shelf [data-d="${id}"]`).focus({ preventScroll: true }); } };
  let qk = 0;
  $("#q").oninput = e => { clearTimeout(qk); qk = setTimeout(() => { filt.q = e.target.value.trim(); shelf(); }, 120); };
  [["ar", "ar"], ["free", "free"], ["new", "fresh"]].forEach(([id, k]) => { $("#f-" + id).onchange = e => { filt[k] = e.target.checked; shelf(); }; });
  addEventListener("keydown", e => { if (e.key === "/" && !e.target.closest("input,select,dialog")) { e.preventDefault(); near("#library"); $("#q").focus({ preventScroll: true }); } });
  const dlg = $("#quiz");
  $("#quizOpen").onclick = () => { ans = []; dlg.showModal(); quiz(); };
  dlg.onclick = e => {
    const o = e.target.closest("[data-o]"), t = e.target.closest("[data-take]");
    if (e.target === dlg || e.target.closest("[data-x]")) dlg.close();
    else if (o) { ans.push(+o.dataset.o); quiz(); }
    else if (e.target.closest("[data-again]")) { ans = []; quiz(); }
    else if (t) { dlg.close(); setTrack(t.dataset.take); near("#journey"); }
  };

  /* ---------- the scene follows the page ---------- */
  const journey = $("#journey"), about = $("#about"), stage = $("#stage"), topBar = $("#top");
  let spots = [];
  function layout() {
    if (!window.SPACE) return;
    const vw = innerWidth, vh = innerHeight, r = stage.getBoundingClientRect(), small = vw <= 1000, x = v => ar() ? 1 - v : v;
    SPACE.view({
      free: { x: (r.left + r.width / 2) / vw, y: (stage.offsetTop + r.height / 2) / vh },
      heroC: small ? [vw > 700 ? x(.62) : .5, .3] : [x(.67), .43], endC: small ? [.5, .3] : [x(.82), .5]
    });
    scroll();
  }
  function scroll() {
    const vh = innerHeight, j = journey.getBoundingClientRect(), a = about.getBoundingClientRect();
    topBar.classList.toggle("solid", j.top < -vh * .4 && a.top > vh * .4);
    const at = j.top < vh / 2 && j.bottom > vh / 2 ? "#journey" : ["#check", "#library"].find(s => { const b = $(s).getBoundingClientRect(); return b.top < vh / 2 && b.bottom > vh / 2; });
    document.querySelectorAll(".top nav a").forEach(l => l.classList.toggle("at", l.getAttribute("href") === at));
    if (window.SPACE) SPACE.view({ hero: Math.max(0, Math.min(1, 1 - j.top / vh)), end: j.bottom <= 0, on: j.bottom > 0 || a.top < vh });
  }
  addEventListener("scroll", scroll, { passive: true });
  addEventListener("resize", layout);
  function labels(ps, k) {
    spots = ps;
    const bs = $("#labels").children, r = stage.getBoundingClientRect(), used = [];
    ps.forEach((p, i) => {
      const b = bs[i]; if (!b) return;
      const y = p.y + p.r + 8, w = b.offsetWidth / 2, x = p.x - w;
      let show = k > .9 && p.ok && i > cur && i <= cur + 4 && p.d < 24 && x > r.left - 6 && x + 2 * w < r.right + 20 && y > r.top && y < r.bottom - 26;
      if (show && ps[cur] && Math.hypot(ps[cur].x - p.x, ps[cur].y - y - 12) < ps[cur].r) show = false;
      if (show && used.some(u => Math.abs(u[0] - p.x) < w + u[2] + 6 && Math.abs(u[1] - y) < 34)) show = false;
      if (show) used.push([p.x, y, w]);
      b.style.visibility = show ? "visible" : "hidden"; b.style.opacity = show ? 1 : 0;
      if (show) b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }
  const hitPlanet = (x, y) => { let best = -1; spots.forEach((p, i) => { if (p.ok && Math.hypot(p.x - x, p.y - y) < Math.max(p.r, 24) && (best < 0 || p.d < spots[best].d)) best = i; }); return best; };
  let down = null;
  stage.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
  stage.addEventListener("pointermove", e => { if (e.pointerType === "mouse") { const i = hitPlanet(e.clientX, e.clientY); stage.classList.toggle("hot", i >= 0 && i !== cur); } });
  stage.addEventListener("pointerup", e => {
    if (!down) return;
    const dx = e.clientX - down[0], dy = e.clientY - down[1]; down = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) return go(cur + ((dx < 0) !== ar() ? 1 : -1));
    if (Math.hypot(dx, dy) > 8) return;
    const i = hitPlanet(e.clientX, e.clientY);
    if (i >= 0 && i !== cur) go(i); else if (window.SPACE) SPACE.burst(e.clientX, e.clientY);
  });
  [$("#hero"), about].forEach(s => s.addEventListener("click", e => { if (window.SPACE && !e.target.closest("a,button,img")) SPACE.burst(e.clientX, e.clientY); }));
  $("#photo").addEventListener("pointermove", e => { const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style; s.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 26 + "deg"); s.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 26 + "deg"); });
  $("#photo").addEventListener("pointerleave", e => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); });

  function render() { text(); routes(); rail(); panel(false); market(); library(); sendRoute(); scroll(); }
  cur = firstOpen();
  render();
  const boot = () => { SPACE.labels(labels); sendRoute(); };
  if (window.SPACE) boot(); else addEventListener("space-ready", boot);
}
